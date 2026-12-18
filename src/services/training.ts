import { add, all, one, run, val, write, patch, active, recalc, type Row } from '../db'
import { date, clock } from './math'
export const fieldsFor = (t: string) =>
  t === 'duration'
    ? ['duration_seconds']
    : t === 'distance_duration'
      ? ['distance_m', 'duration_seconds']
      : t === 'reps_only'
        ? ['reps']
        : ['weight_kg', 'reps']
export const setValues = (s: Row) => ({
  weight_kg: s.weight_kg ?? null,
  reps: s.reps ?? null,
  distance_m: s.distance_m ?? null,
  duration_seconds: s.duration_seconds ?? null,
  rpe: s.rpe ?? null,
})
export function pretty(s: Row, u: (unit: string) => { fmt: (x: number, n?: number) => string }) {
  return (
    [
      s.weight_kg != null ? u('kg').fmt(s.weight_kg, 2) : '',
      s.reps != null ? s.reps + ' reps' : '',
      s.distance_m ? u('km').fmt(s.distance_m / 1000, 2) : '',
      s.duration_seconds ? clock(s.duration_seconds) : '',
    ]
      .filter(Boolean)
      .join(' × ') || '—'
  )
}
export const members = (id: number) =>
  all(
    'SELECT x.*,e.name,e.tracking_type,e.rest_seconds rest FROM workout_exercises x JOIN exercises e ON x.exercise_id=e.id WHERE workout_id=? ORDER BY order_index,x.id',
    id,
  )
export const setsFor = (id: number) =>
  all('SELECT * FROM sets WHERE workout_exercise_id=? ORDER BY set_number,id', id)
export function appendSet(id: number, s: Row = {}) {
  add('sets', {
    workout_exercise_id: id,
    set_number: val(
      'SELECT coalesce(max(set_number),0)+1 FROM sets WHERE workout_exercise_id=?',
      id,
    ),
    ...setValues(s),
    set_type: s.set_type || 'normal',
  })
}
export function start(template?: number, repeat?: number) {
  const existing = active()
  if (existing.id) return existing.id
  let id = 0
  write(() => {
    const source = repeat
      ? one('SELECT * FROM workouts WHERE id=?', repeat)
      : one('SELECT * FROM workout_templates WHERE id=?', template ?? -1)
    id = add('workouts', {
      name: source.name || 'Open workout',
      started_at: Date.now(),
      date: date(),
      template_id: template ?? source.template_id ?? null,
    })
    const list = repeat
      ? members(repeat)
      : all(
          'SELECT * FROM template_exercises WHERE template_id=? ORDER BY order_index',
          template ?? -1,
        )
    list.forEach((x, i) => {
      const xid = add('workout_exercises', {
        workout_id: id,
        exercise_id: x.exercise_id,
        order_index: i,
        group_key: x.group_key,
        rest_seconds: x.rest_seconds,
        notes: x.notes ?? null,
      })
      if (repeat)
        setsFor(x.id)
          .filter((s) => s.is_completed)
          .forEach((s) => appendSet(xid, s))
      else
        for (let n = 0; n < x.default_sets; n++)
          appendSet(xid, {
            weight_kg: x.default_weight_kg,
            reps: x.default_reps,
            distance_m: x.metres,
            duration_seconds: x.seconds,
          })
    })
  })
  return id
}
export function eraseWorkout(id: number) {
  write(() => {
    const ex = members(id)
    run('DELETE FROM workouts WHERE id=?', id)
    ex.forEach((x) => recalc(x.exercise_id))
  }, true)
}
export function finish(id: number, v: Row, template: boolean) {
  write(() => {
    run(
      'DELETE FROM sets WHERE is_completed=0 AND workout_exercise_id IN (SELECT id FROM workout_exercises WHERE workout_id=?)',
      id,
    )
    run(
      'DELETE FROM workout_exercises WHERE workout_id=? AND NOT EXISTS (SELECT 1 FROM sets WHERE workout_exercise_id=workout_exercises.id)',
      id,
    )
    const list = members(id)
    if (!list.length) throw Error('Complete at least one set before finishing.')
    const w = one('SELECT * FROM workouts WHERE id=?', id)
    patch('workouts', id, {
      ...v,
      name: w.name.trim() || 'Workout',
      ended_at: w.ended_at || Date.now(),
    })
    if (template) {
      const tid = add('workout_templates', { name: w.name || 'Workout', notes: v.notes })
      for (const x of list) {
        const sets = setsFor(x.id),
          s = sets.find((r) => r.set_type === 'normal') || sets[0]
        add('template_exercises', {
          template_id: tid,
          exercise_id: x.exercise_id,
          order_index: x.order_index,
          default_sets: Math.min(100, sets.length),
          default_reps: s.reps,
          default_weight_kg: s.weight_kg,
          seconds: s.duration_seconds,
          metres: s.distance_m,
          rest_seconds: x.rest_seconds,
          group_key: x.group_key,
        })
      }
    }
    list.forEach((x) => recalc(x.exercise_id))
  }, true)
}
