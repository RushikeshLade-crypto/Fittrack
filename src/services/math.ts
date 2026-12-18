import {
  format,
  parseISO,
  addDays,
  differenceInCalendarDays,
  eachDayOfInterval,
  startOfWeek,
  subMonths,
} from 'date-fns'
export type Point = { date: string; value: number }
export const date = (d = new Date()) => format(d, 'yyyy-MM-dd')
export const shift = (s: string, n: number) => date(addDays(parseISO(s), n))
export const ranges = ['1W', '1M', '3M', '6M', '1Y', 'All']
export const since = (range: string, end = date()) =>
  range === 'All'
    ? '0001-01-01'
    : range === '1W'
      ? shift(end, -6)
      : date(subMonths(parseISO(end), range === '1Y' ? 12 : parseInt(range)))
export const week = (d: string, sun = false) =>
  date(startOfWeek(parseISO(d), { weekStartsOn: sun ? 0 : 1 }))
export const round = (n: number, p = 1) => Number(n.toFixed(p))
export const clock = (s: number) =>
  [Math.floor(s / 3600), Math.floor(s / 60) % 60, Math.floor(s % 60)]
    .slice(s >= 3600 ? 0 : 1)
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
export const units = {
  kg: ['lb', 2.20462262185],
  cm: ['in', 1 / 2.54],
  km: ['mi', 1 / 1.609344],
  ml: ['fl oz', 1 / 29.5735295625],
  L: ['fl oz', 1000 / 29.5735295625],
} as const
export function measure(u: string, imperial: boolean) {
  const pair = imperial ? units[u as keyof typeof units] : undefined
  const factor = pair?.[1] ?? 1
  return {
    label: pair?.[0] ?? u,
    display: (n: number) => n * factor,
    store: (n: number) => n / factor,
  }
}
export const epley = (weight: number, reps: number) => weight * (1 + reps / 30)
export type SetData = {
  weight_kg?: number | null
  reps?: number | null
  set_type?: string
  is_completed?: number
}
export const volume = (s: SetData) =>
  s.is_completed && s.set_type !== 'warmup' ? (s.weight_kg || 0) * (s.reps || 0) : 0
export const totalVolume = (sets: SetData[]) => sets.reduce((a, s) => a + volume(s), 0)
export function bmi(kg: number, cm: number) {
  const value = kg / (cm / 100) ** 2
  return {
    value,
    category:
      value < 18.5 ? 'Underweight' : value < 25 ? 'Normal' : value < 30 ? 'Overweight' : 'Obesity',
  }
}
export const lean = (kg: number, fat: number) => kg * (1 - fat / 100)
export function energy(
  kg: number,
  cm: number,
  age: number,
  sex: string,
  factor: number,
  goal: string,
) {
  const base = 10 * kg + 6.25 * cm - 5 * age
  const bmr = base + (sex === 'Male' ? 5 : sex === 'Female' ? -161 : -78),
    tdee = bmr * factor,
    adjust = goal === 'Lose fat' ? -500 : goal === 'Build muscle' ? 300 : 0
  return { bmr, tdee, adjust, kcal: Math.round(tdee + adjust), protein: Math.round(kg * 1.8) }
}
export function moving(points: Point[]) {
  let sum = 0,
    left = 0
  return points.map(({ date, value }, i) => {
    sum += value
    const min = shift(date, -6)
    while (points[left].date < min) sum -= points[left++].value
    return { date, value: sum / (i - left + 1) }
  })
}
export function streak(
  days: string[],
  plans: { date: string; rest_days: string }[],
  today = date(),
) {
  const completed = new Set(days)
  let current = 0,
    longest = 0,
    i = 0,
    rest = ''
  const start = [...days.map(String), ...plans.map((p) => p.date)].sort()[0]
  if (!start || start > today) return { current, longest }
  for (const d of eachDayOfInterval({ start: parseISO(start), end: parseISO(today) })) {
    const key = date(d)
    while (i < plans.length && plans[i].date <= key) rest = plans[i++].rest_days
    if (completed.has(key) || rest.includes(String(d.getDay()))) current++
    else if (key !== today) current = 0
    longest = Math.max(current, longest)
  }
  return { current, longest }
}
export function progress(start: number, target: number, now: number) {
  const ratio = (now - start) / (target - start)
  return {
    fraction: Math.min(1, Math.max(0, ratio)),
    remaining: ratio >= 1 ? 0 : Math.abs(now - target),
    achieved: ratio >= 1,
  }
}
export function forecast(points: Point[], target: number, today = date()) {
  const values = points.filter((p) => p.date >= shift(today, -29) && p.date <= today)
  const n = values.length
  if (n < 2) return null
  let x = 0,
    y = 0,
    xx = 0,
    xy = 0
  for (const p of values) {
    const t = differenceInCalendarDays(parseISO(p.date), parseISO(today))
    x += t
    y += p.value
    xx += t * t
    xy += t * p.value
  }
  const slope = (n * xy - x * y) / (n * xx - x * x),
    days = (target - (y - slope * x) / n) / slope
  return Number.isFinite(days) && days > 0 && days < 36500 ? shift(today, Math.ceil(days)) : null
}
export type Performance = SetData & {
  id: number
  workout_id: number
  distance_m?: number
  duration_seconds?: number
}
// Input is ordered by workout start and completion time for one exercise.
export function records(sets: Performance[]) {
  let heavy = 0,
    max = 0,
    bestVolume = 0,
    session = 0,
    workout = -1,
    reps = 0,
    longest = 0,
    farthest = 0
  const byWeight = new Map<number, number>(),
    badges = new Map<number, string[]>()
  for (const s of sets) {
    if (!s.is_completed || s.set_type === 'warmup') continue
    if (workout !== s.workout_id) {
      session = 0
      workout = s.workout_id
    }
    const w = s.weight_kg ?? 0,
      r = s.reps ?? 0,
      rm = epley(w, r),
      reasons: string[] = []
    if (w > heavy) {
      heavy = w
      reasons.push('Heaviest')
    }
    if (rm > max) {
      max = rm
      reasons.push('Estimated 1RM')
    }
    if (r > (byWeight.get(w) ?? 0)) {
      byWeight.set(w, r)
      reasons.push('Reps at load')
    }
    reps = Math.max(reps, r)
    session += volume(s)
    if (session > bestVolume) {
      bestVolume = session
      reasons.push('Session volume')
    }
    if ((s.duration_seconds ?? 0) > longest) {
      longest = s.duration_seconds!
      reasons.push('Duration')
    }
    if ((s.distance_m ?? 0) > farthest) {
      farthest = s.distance_m!
      reasons.push('Distance')
    }
    if (reasons.length) badges.set(s.id, reasons)
  }
  return { badges, heavy, max, bestVolume, reps, longest, farthest }
}
export function sleepHours(start: number, end: number) {
  return (end - start) / 3600000
}
