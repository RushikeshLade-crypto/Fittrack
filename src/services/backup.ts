import { isMatch } from 'date-fns'
import { File, Paths } from 'expo-file-system'
import * as Sharing from 'expo-sharing'
import * as Picker from 'expo-document-picker'
import { Alert } from 'react-native'
import { tables, migrations } from '../db/schema'
import {
  all,
  add,
  reset,
  write,
  pref,
  setPref,
  store,
  toast,
  fail,
  dismissToast,
  val,
  type Row,
} from '../db'
import { date } from './math'
import { rest, syncReminders } from './alerts'
const version = migrations.length
const csvCell = (v: unknown) => {
  let s = String(v ?? '')
  if (typeof v === 'string' && /^[=+@\-\t\r]/.test(s)) s = "'" + s
  return '"' + s.replaceAll('"', '""') + '"'
}
export function csv() {
  const fields = [
    'workout_id',
    'date',
    'workout',
    'started_at',
    'ended_at',
    'notes',
    'perceived_effort',
    'exercise',
    'set_number',
    'weight_kg',
    'reps',
    'distance_m',
    'duration_seconds',
    'set_type',
    'rpe',
    'is_completed',
    'pr_reason',
  ]
  const rows = all(
    'SELECT s.*,w.id workout_id,w.name workout,w.started_at,w.ended_at,w.date,w.notes,w.perceived_effort,e.name exercise FROM workouts w LEFT JOIN workout_exercises x ON x.workout_id=w.id LEFT JOIN exercises e ON e.id=x.exercise_id LEFT JOIN sets s ON x.id=s.workout_exercise_id ORDER BY w.started_at,x.order_index,s.set_number',
  )
  return [fields.join(','), ...rows.map((r) => fields.map((k) => csvCell(r[k])).join(','))].join(
    '\r\n',
  )
}
export async function exportData(kind: 'csv' | 'json') {
  if (!(await Sharing.isAvailableAsync())) throw Error('Sharing is unavailable on this device.')
  const f = new File(Paths.cache, 'FitTrack-' + date() + '-' + Date.now() + '.' + kind)
  try {
    if (kind === 'csv') await f.write(csv())
    else {
      const data = Object.fromEntries(tables.map((t) => [t, all('SELECT * FROM ' + t)]))
      for (const p of data.progress_photos) p.uri = await new File(p.uri).base64()
      await f.write(JSON.stringify({ app: 'FitTrack', version, data }))
    }
    await Sharing.shareAsync(f.uri, {
      mimeType: kind === 'csv' ? 'text/csv' : 'application/json',
      dialogTitle: 'Save a private copy',
    })
  } finally {
    if (f.exists) f.delete()
  }
}
const oldPhotos = () => all('SELECT uri FROM progress_photos').map((r) => new File(r.uri))
function cleanup(files: File[]) {
  for (const f of files)
    try {
      if (f.exists && f.uri.startsWith(Paths.document.uri) && f.name.startsWith('progress-'))
        f.delete()
    } catch {
      toast('Some local photo files could not be removed.')
    }
}
export function checkBackup(obj: Row) {
  if (
    obj.app !== 'FitTrack' ||
    obj.version !== version ||
    !obj.data ||
    obj.data.user_profile?.length !== 1
  )
    throw Error('Select a compatible FitTrack JSON backup.')
  for (const t of tables) {
    const cols = all('PRAGMA table_info(' + t + ')').map((c) => c.name)
    if (
      !Array.isArray(obj.data[t]) ||
      obj.data[t].some(
        (r: Row) =>
          !r ||
          Object.keys(r).length !== cols.length ||
          cols.some(
            (k) =>
              !Object.hasOwn(r, k) ||
              (r[k] !== null && typeof r[k] !== 'string' && !Number.isFinite(r[k])),
          ),
      )
    )
      throw Error('Invalid backup data for ' + t)
  }
  const invalid = () => {
    throw Error('Some dates or profile values in this backup are invalid.')
  }
  const profile = obj.data.user_profile[0]
  if (
    typeof profile.name !== 'string' ||
    !profile.name.trim() ||
    !isMatch(profile.date_of_birth, 'yyyy-MM-dd') ||
    profile.id !== 1
  )
    invalid()
  for (const t of tables)
    for (const r of obj.data[t]) {
      if (
        'date' in r &&
        (typeof r.date !== 'string' ||
          r.date.length !== 10 ||
          !isMatch(r.date, 'yyyy-MM-dd') ||
          r.date < '1900-01-01')
      )
        invalid()
      if ('name' in r && typeof r.name !== 'string') invalid()
    }
  return obj.data as Record<string, Row[]>
}
export function restoreRows(data: Record<string, Row[]>) {
  const lock = pref('lock', '0')
  write(() => {
    reset(false)
    for (const t of tables) for (const row of data[t]) add(t, row)
    if (val('PRAGMA foreign_key_check')) throw Error('Broken links in this backup.')
    setPref('lock', lock)
    setPref('restUntil', 0)
  }, true)
}
async function restore(data: Record<string, Row[]>) {
  const old = oldPhotos(),
    fresh: File[] = []
  try {
    for (const p of data.progress_photos) {
      if (typeof p.uri !== 'string' || !p.uri || !/^[a-zA-Z0-9+/]+={0,2}$/.test(p.uri))
        throw Error('Invalid image data.')
      const dest = new File(Paths.document, 'progress-' + Date.now() + '-' + fresh.length + '.jpg')
      fresh.push(dest)
      await dest.write(p.uri, { encoding: 'base64' })
      p.uri = dest.uri
    }
    restoreRows(data)
  } catch (e) {
    cleanup(fresh)
    throw e
  }
  cleanup(old)
  dismissToast()
  rest(0)
  await syncReminders()
  toast('Backup restored')
}
export async function importData() {
  const result = await Picker.getDocumentAsync({
    type: ['application/json', 'text/plain', 'application/octet-stream'],
    copyToCacheDirectory: true,
  })
  if (result.canceled) return
  const f = new File(result.assets[0].uri)
  try {
    const data = checkBackup(JSON.parse(await f.text()))
    Alert.alert(
      'Replace all current data?',
      data.workouts.length +
        ' workouts and ' +
        data.progress_photos.length +
        ' photos will be restored. This replaces your log.',
      [
        { text: 'Cancel' },
        { text: 'Replace', style: 'destructive', onPress: () => void restore(data).catch(fail) },
      ],
    )
  } finally {
    if (f.exists && f.uri.startsWith(Paths.cache.uri)) f.delete()
  }
}
export function wipe() {
  const photos = oldPhotos()
  write(() => reset())
  cleanup(photos)
  rest(0)
  void syncReminders()
  store.setState({ toast: '', undo: undefined })
}
