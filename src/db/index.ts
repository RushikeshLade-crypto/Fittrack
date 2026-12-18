import { openDatabaseSync, type SQLiteDatabase, type SQLiteBindValue } from 'expo-sqlite'
import { create } from 'zustand'
import { seed } from './seed'
import { migrate, tables } from './schema'
import {
  date,
  measure,
  records,
  progress,
  week,
  round,
  type Performance,
  type Point,
} from '../services/math'
import { Alert } from 'react-native'
export type Row = Record<string, any>
let db: SQLiteDatabase
export const store = create<{
  rev: number
  rest: number
  toast: string
  undo?: () => void
  award?: string
  active: boolean
}>(() => ({ rev: 0, rest: 0, toast: '', active: false }))
let toastTimer: ReturnType<typeof setTimeout>
export function dismissToast() {
  clearTimeout(toastTimer)
  store.setState({ toast: '', undo: undefined })
}
export function toast(message: string, undo?: () => void) {
  clearTimeout(toastTimer)
  store.setState({ toast: message, undo })
  toastTimer = setTimeout(dismissToast, 4500)
}
export function fail(e: unknown) {
  Alert.alert(
    'Could not complete that',
    String(e instanceof Error ? e.message : e).includes('UNIQUE')
      ? 'That name or entry already exists. Try another.'
      : String(e instanceof Error ? e.message : e),
  )
}
export const all = <T = Row>(sql: string, ...args: SQLiteBindValue[]) => db.getAllSync<T>(sql, args)
export const one = (sql: string, ...args: SQLiteBindValue[]): Row =>
  db.getFirstSync<Row>(sql, args) ?? {}
export const run = (sql: string, ...args: SQLiteBindValue[]) => db.runSync(sql, args)
export const val = (sql: string, ...args: SQLiteBindValue[]) => Object.values(one(sql, ...args))[0]
export function add(t: string, data: Row) {
  const keys = Object.keys(data)
  return run(
    'INSERT INTO ' + t + ' (' + keys.join(',') + ') VALUES (' + keys.map(() => '?').join(',') + ')',
    ...Object.values(data),
  ).lastInsertRowId
}
export function patch(t: string, id: number, data: Row) {
  run(
    'UPDATE ' +
      t +
      ' SET ' +
      Object.keys(data)
        .map((k) => k + '=?')
        .join(',') +
      ' WHERE id=?',
    ...Object.values(data),
    id,
  )
}
export const profile = () => one('SELECT * FROM user_profile')
export const active = () => one('SELECT * FROM workouts WHERE ended_at IS NULL')
export const pref = (k: string, d = '') =>
  String(val('SELECT value FROM settings WHERE key=?', k) ?? d)
export const setPref = (k: string, v: string | number) =>
  run('INSERT OR REPLACE INTO settings(key,value) VALUES(?,?)', k, String(v))
export function converter() {
  const imperial = profile().unit_system === 'imperial'
  return (u: string) => {
    const m = measure(u, imperial)
    return { ...m, fmt: (n: number, p = 1) => round(m.display(n), p) + ' ' + m.label }
  }
}
export const latestWeight = () =>
  val(
    'SELECT weight_kg FROM body_metrics WHERE weight_kg IS NOT NULL ORDER BY date DESC,id DESC LIMIT 1',
  ) as number | undefined
export function recalc(ex: number) {
  const sets = all<Performance & { pr_reason: string | null }>(
    'SELECT * FROM performances WHERE exercise_id=? ORDER BY started_at,workout_id,completed_at,id',
    ex,
  )
  const { badges } = records(sets)
  for (const s of sets) {
    const reason = badges.get(s.id)?.join(' · ') ?? null
    if (s.pr_reason !== reason) patch('sets', s.id, { pr_reason: reason, is_pr: +!!reason })
  }
}
export function goalPoints(g: Row): Point[] {
  const today = date(),
    id = g.exercise_id
  switch (g.type) {
    case 'body_weight':
      return all(
        'SELECT date,weight_kg value FROM body_metrics WHERE weight_kg IS NOT NULL ORDER BY date,id',
      )
    case 'exercise_weight':
    case 'exercise_reps':
      return all(
        'SELECT date,max(' +
          (g.type === 'exercise_weight' ? 'weight_kg' : 'reps') +
          ") value FROM performances WHERE exercise_id=? AND ended_at IS NOT NULL AND set_type!='warmup' GROUP BY date ORDER BY date",
        id,
      )
    case 'distance':
      return all(
        'SELECT date,max(distance_m)/1000 value FROM performances WHERE ended_at IS NOT NULL AND distance_m>0 GROUP BY date ORDER BY date',
      )
    case 'frequency': {
      const counts = new Map<string, number>()
      const sun = pref('week') === 'Sun'
      for (const r of all('SELECT date FROM workouts WHERE ended_at IS NOT NULL ORDER BY date')) {
        const k = week(r.date, sun)
        counts.set(k, (counts.get(k) || 0) + 1)
      }
      if (!counts.has(week(today, sun))) counts.set(week(today, sun), 0)
      return [...counts].map(([date, value]) => ({ date, value }))
    }
    default:
      return all('SELECT date,value FROM goal_entries WHERE goal_id=? ORDER BY date,id', g.id ?? -1)
  }
}
export function goalNow(g: Row) {
  const pts = goalPoints(g)
  return ['exercise_weight', 'exercise_reps', 'distance'].includes(g.type) && pts.length
    ? pts.reduce((m, p) => Math.max(m, p.value), 0)
    : (pts.at(-1)?.value ?? g.start_value)
}
function refreshGoals() {
  for (const g of all("SELECT * FROM goals WHERE status!='abandoned'")) {
    const current_value = goalNow(g),
      won = progress(g.start_value, g.target_value, current_value).achieved
    if (g.status === 'achieved' && g.type === 'frequency') continue
    if (current_value !== g.current_value || won !== (g.status === 'achieved'))
      patch('goals', g.id, {
        current_value,
        status: won ? 'achieved' : 'active',
        achieved_at: won ? g.achieved_at || date() : null,
        seen: won ? g.seen : 0,
      })
  }
}
export function refresh() {
  store.setState((s) => ({
    rev: s.rev + 1,
    active: !!active().id,
    award: val("SELECT title FROM goals WHERE status='achieved' AND seen=0 LIMIT 1"),
  }))
}
export function write(fn: () => void, goals = false) {
  db.withTransactionSync(() => {
    fn()
    if (goals) refreshGoals()
  })
  refresh()
}
export function reset(reseed = true) {
  for (const t of [...tables].reverse()) run('DELETE FROM ' + t)
  if (reseed) seed(add)
}
export function init() {
  db = openDatabaseSync('fittrack.db')
  db.execSync('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;')
  migrate(db, () => seed(add))
  store.setState({ rest: +pref('restUntil', '0') })
  write(() => {}, true)
}
export function trackPlan() {
  const days = all(
    'SELECT day_of_week FROM program_days d JOIN programs p ON d.program_id=p.id WHERE p.is_active=1 AND d.template_id IS NULL',
  )
  run(
    'INSERT OR REPLACE INTO schedule_history(date,rest_days) VALUES(?,?)',
    date(),
    days.map((d) => d.day_of_week).join(','),
  )
}
export const planned = (day = new Date().getDay()) =>
  one(
    'SELECT d.*,t.name FROM program_days d JOIN programs p ON p.id=d.program_id LEFT JOIN workout_templates t ON d.template_id=t.id WHERE is_active=1 AND day_of_week=?',
    day,
  )
