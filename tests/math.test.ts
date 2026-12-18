import {
  epley,
  volume,
  totalVolume,
  energy,
  bmi,
  lean,
  measure,
  records,
  sleepHours,
  streak,
  forecast,
  moving,
  progress,
  week,
  shift,
  since,
  clock,
} from '../src/services/math'
import { scheduleInputs } from '../src/services/alerts'
test('Epley, set volume and excluded sets', () => {
  expect(epley(90, 10)).toBe(120)
  const s = { weight_kg: 60, reps: 8, is_completed: 1 }
  expect(volume(s)).toBe(480)
  expect(totalVolume([s, { ...s, set_type: 'warmup' }, { ...s, is_completed: 0 }])).toBe(480)
})
test.each([
  [17, 'Underweight'],
  [18.5, 'Normal'],
  [25, 'Overweight'],
  [30, 'Obesity'],
] as const)('BMI %s', (n, name) => expect(bmi(n * 4, 200).category).toBe(name))
test('nutrition and lean mass', () => {
  expect(lean(80, 25)).toBe(60)
  expect(energy(80, 180, 30, 'Male', 1.2, 'Lose fat')).toMatchObject({
    bmr: 1780,
    tdee: 2136,
    kcal: 1636,
    protein: 144,
  })
  expect(energy(80, 180, 30, 'Female', 1.2, 'Build muscle')).toMatchObject({
    bmr: 1614,
    kcal: 2237,
  })
  expect(energy(80, 180, 30, 'Unspecified', 1.2, 'Stay active').adjust).toBe(0)
})
test.each([
  ['kg', 2.20462262],
  ['cm', 0.393700787],
  ['km', 0.62137119],
  ['ml', 0.03381402],
  ['L', 33.81402],
] as const)('converts %s and round-trips', (unit, factor) => {
  const m = measure(unit, true)
  expect(m.display(1)).toBeCloseTo(factor, 5)
  expect(m.store(m.display(78.55))).toBeCloseTo(78.55, 9)
  expect(measure(unit, false).display(10)).toBe(10)
})
const pts = [
  { date: '2026-01-01', value: 80 },
  { date: '2026-01-07', value: 74 },
  { date: '2026-01-08', value: 73 },
]
test('moving average uses dates rather than sample count', () =>
  expect(moving(pts).map((p) => p.value)).toEqual([80, 77, 73.5]))
test('descending and increasing goals, sparse forecasts', () => {
  expect(progress(80, 70, 75)).toEqual({ fraction: 0.5, remaining: 5, achieved: false })
  expect(progress(10, 15, 16).achieved).toBe(true)
  expect(forecast(pts, 70, '2026-01-08')).toBe('2026-01-11')
  expect(forecast(pts, 85, '2026-01-08')).toBeNull()
  expect(forecast(pts, 70, '2026-03-01')).toBeNull()
})
test('streak respects changing plans and allows today to remain open', () => {
  expect(
    streak(['2026-01-02', '2026-01-05'], [{ date: '2026-01-03', rest_days: '6,0' }], '2026-01-06'),
  ).toEqual({ current: 4, longest: 4 })
  expect(streak(['2026-01-02', '2026-01-05'], [], '2026-01-07')).toEqual({ current: 0, longest: 1 })
})
test('records recalculate after deleting a stronger session', () => {
  const s = { weight_kg: 50, reps: 8, is_completed: 1, id: 1, workout_id: 1 },
    second = { ...s, id: 2, reps: 9 },
    third = { ...s, id: 3, weight_kg: 60, workout_id: 2 }
  const a = records([s, second, third, { ...s, id: 4, weight_kg: 200, set_type: 'warmup' }])
  expect(a.badges.get(2)).toEqual(['Estimated 1RM', 'Reps at load', 'Session volume'])
  expect(a.badges.get(3)).toContain('Heaviest')
  expect(a.bestVolume).toBe(850)
  expect(a.heavy).toBe(60)
  expect(records([third]).badges.get(3)).toContain('Session volume')
  expect(records([s, second]).heavy).toBe(50)
})
test('clock, sleep, date boundaries', () => {
  expect(sleepHours(0, 27000000)).toBe(7.5)
  expect(clock(3661)).toBe('01:01:01')
  expect(shift('2024-03-01', -1)).toBe('2024-02-29')
  expect(week('2026-01-04')).toBe('2025-12-29')
  expect(week('2026-01-04', true)).toBe('2026-01-04')
  expect(since('1W', '2026-01-04')).toBe('2025-12-29')
})
test('local water interval and program weekdays', () => {
  expect(
    scheduleInputs({ type: 'water', time: '08:30', end_time: '12:30', interval_hours: 2 }, []),
  ).toHaveLength(3)
  expect(scheduleInputs({ type: 'workout', time: '09:00' }, [0, 3])).toMatchObject([
    { weekday: 1 },
    { weekday: 4 },
  ])
})
