import { init, all, add, run, val, write, active, patch, recalc, profile, goalNow } from '../src/db'
import { tables, migrations, migrate } from '../src/db/schema'
import { library } from '../src/db/seed'
import { start, finish, eraseWorkout, members, setsFor } from '../src/services/training'
import { checkBackup, restoreRows, csv } from '../src/services/backup'
import { date } from '../src/services/math'
import { openDatabaseSync } from 'expo-sqlite'
beforeEach(() => {
  init()
  write(() =>
    add('user_profile', {
      name: 'Sam',
      unit_system: 'metric',
      height_cm: 172,
      date_of_birth: '2000-01-01',
    }),
  )
})
test('migrations seed exactly once with FK integrity', () => {
  expect(val('PRAGMA user_version')).toBe(migrations.length)
  expect(library.length).toBeGreaterThanOrEqual(120)
  expect(val('SELECT count(*) FROM exercises')).toBe(library.length)
  expect(val('SELECT count(*) FROM programs')).toBe(3)
  expect(val('SELECT count(*) FROM program_days')).toBe(21)
  expect(all('PRAGMA foreign_key_check')).toEqual([])
  const db = openDatabaseSync('test'),
    fn = jest.fn()
  migrate(db, fn)
  migrate(db, fn)
  expect(fn).toHaveBeenCalledTimes(1)
  expect(() => run('INSERT INTO sets(workout_exercise_id,set_number) VALUES(999,1)')).toThrow()
})
function session(weight: number) {
  const id = start(1)
  expect(start()).toBe(id)
  expect(active().id).toBe(id)
  const x = members(id)[0],
    s = setsFor(x.id)[0]
  write(() => {
    patch('sets', s.id, { weight_kg: weight, is_completed: 1, completed_at: Date.now() })
    recalc(x.exercise_id)
  })
  finish(id, { notes: 'test', perceived_effort: 7 }, false)
  return { id, x, s }
}
test('finish trims sets, repeat and deletion repair records and goals', () => {
  const a = session(80)
  expect(val('SELECT count(*) FROM sets')).toBe(1)
  expect(val('SELECT volume FROM performances')).toBe(640)
  const id = start(undefined, a.id)
  expect(setsFor(members(id)[0].id)[0]).toMatchObject({ weight_kg: 80, is_completed: 0 })
  eraseWorkout(id)
  const b = session(60)
  expect(val('SELECT pr_reason FROM sets WHERE id=?', b.s.id)).not.toContain('Heaviest')
  eraseWorkout(a.id)
  expect(val('SELECT pr_reason FROM sets WHERE id=?', b.s.id)).toContain('Heaviest')
  expect(goalNow({ type: 'exercise_weight', exercise_id: b.x.exercise_id })).toBe(60)
  expect(goalNow({ type: 'exercise_reps', exercise_id: b.x.exercise_id })).toBe(8)
  expect(goalNow({ type: 'frequency' })).toBe(1)
  expect(csv()).toContain('"Bench press"')
})
test('JSON rows round trip and failed import rolls back', () => {
  session(75)
  const data = JSON.parse(
    JSON.stringify(Object.fromEntries(tables.map((t) => [t, all('SELECT * FROM ' + t)]))),
  )
  const backup = { app: 'FitTrack', version: migrations.length, data }
  write(() => run("UPDATE user_profile SET name='Changed'"))
  restoreRows(checkBackup(backup))
  expect(profile().name).toBe('Sam')
  data.sets[0].workout_exercise_id = 888
  expect(() => restoreRows(checkBackup(backup))).toThrow()
  expect(val('SELECT volume FROM performances')).toBe(600)
  data.sets[0]['illegal column'] = 1
  expect(() => checkBackup(backup)).toThrow()
})
test('invalid entry rolls back all related writes', () => {
  expect(() =>
    write(() => {
      add('water_logs', { amount_ml: 250, date: date(), logged_at: 1 })
      add('body_metrics', { weight_kg: 5, date: date() })
    }),
  ).toThrow()
  expect(val('SELECT count(*) FROM water_logs')).toBe(0)
})

test('five-year scale history, indexed queries and record rebuild', () => {
  const ex = val('SELECT min(id) FROM exercises')
  write(() => {
    for (let i = 0; i < 2000; i++) {
      const workout_id = add('workouts', {
        name: 'Training',
        date: date(new Date(2020, 0, i + 1)),
        started_at: 100000 * i,
        ended_at: 100000 * i + 60000,
      })
      const workout_exercise_id = add('workout_exercises', {
        workout_id,
        exercise_id: ex,
        order_index: 0,
      })
      for (let j = 1; j <= 3; j++)
        add('sets', {
          workout_exercise_id,
          set_number: j,
          weight_kg: 50 + (i % 20),
          reps: 8,
          is_completed: 1,
          completed_at: 100000 * i + j,
        })
    }
    recalc(ex)
  })
  expect(val('SELECT count(*) FROM performances')).toBe(6000)
  expect(val('SELECT sum(volume) FROM performances')).toBe(2000 * 3 * 59.5 * 8)
  expect(val('SELECT count(*) FROM sets WHERE is_pr=1')).toBeGreaterThan(0)
  expect(
    all("EXPLAIN QUERY PLAN SELECT date FROM workouts WHERE date>'2024-01-01'")[0].detail,
  ).toContain('workouts_date')
}, 20000)
