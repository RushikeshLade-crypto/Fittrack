import { useState, useMemo } from 'react'
import { FlatList, View, Pressable } from 'react-native'
import { Settings2, ArrowUpRight, Flame, MoonStar, Trophy } from '../icons'
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, addMonths } from 'date-fns'
import {
  T,
  Page,
  Title,
  Card,
  Btn,
  Link,
  RowBox,
  Flex,
  Ring,
  Bar,
  Input,
  Chart,
  Donut,
  Range,
  Chips,
  usePage,
  useC,
} from '../components/ui'
import { all, one, pref, profile, planned, active, converter, type Row } from '../db'
import { date, shift, week, clock, streak, since } from '../services/math'
import { pretty, start } from '../services/training'
import { Water, totals, targets } from './Daily'
import { GoalCard } from './Body'
import { days } from './Planner'
export function Home() {
  const { go, rev } = usePage(),
    c = useC(),
    p = profile(),
    today = date(),
    plan = planned(),
    w = active(),
    u = converter(),
    from = week(today, pref('week') === 'Sun')
  const stats = one(
    'SELECT count(*) sessions,coalesce(sum(ended_at-started_at),0)/60000 minutes FROM workouts WHERE ended_at IS NOT NULL AND date>=?',
    from,
  )
  const load = one(
    'SELECT coalesce(sum(volume),0) total FROM performances WHERE ended_at IS NOT NULL AND date>=?',
    from,
  )
  const run = useMemo(
    () =>
      streak(
        all('SELECT DISTINCT date FROM workouts WHERE ended_at IS NOT NULL').map((a) => a.date),
        all('SELECT * FROM schedule_history ORDER BY date'),
      ),
    [rev, today],
  )
  const t = targets(),
    a = totals(today),
    weights = all(
      'SELECT weight_kg kg FROM body_metrics WHERE weight_kg IS NOT NULL ORDER BY date DESC,id DESC LIMIT 2',
    )
  const prs = all(
      'SELECT * FROM performances WHERE is_pr=1 AND ended_at IS NOT NULL ORDER BY completed_at DESC LIMIT 3',
    ),
    goals = all("SELECT * FROM goals WHERE status='active'")
  const launch = (id?: number) => go('Session', { id: start(id) })
  return (
    <Page
      kicker={format(new Date(), 'EEEE · d MMMM')}
      title={'Hi, ' + p.name.split(' ')[0]}
      action={<Btn label="Settings" icon={<Settings2 color={c.ink} />} on={() => go('Settings')} />}
    >
      <Card style={{ backgroundColor: '#123D32', padding: 21, borderWidth: 0, gap: 16 }}>
        <RowBox>
          <T size={12} b color="#B5E7CC">
            {w.id ? 'IN PROGRESS' : 'TODAY’S TRAINING'}
          </T>
          <ArrowUpRight size={21} color="#C4F5B5" />
        </RowBox>
        <T size={32} b color="white">
          {w.id ? w.name : plan.name || (plan.id ? 'Rest day' : 'Open training')}
        </T>
        <T color="#D2E9E0">
          {w.id
            ? 'Your sets are saved on this device.'
            : plan.name
              ? 'Your scheduled routine is ready.'
              : plan.id
                ? 'Take a gentle walk or make time for sleep.'
                : 'Choose your own session or set up a weekly plan.'}
        </T>
        <Pressable
          accessibilityRole="button"
          onPress={() => launch(plan.template_id || undefined)}
          style={{
            minHeight: 54,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#CBF5A4',
            borderRadius: 16,
          }}
        >
          <T b color="#163D30">
            {w.id
              ? 'Resume workout in progress'
              : plan.name
                ? 'Start workout'
                : 'Quick start empty workout'}
          </T>
        </Pressable>
      </Card>
      {!w.id && !!plan.name && <Btn text="Quick start empty workout" on={() => launch()} />}
      <Title action="Programs" on={() => go('Programs')}>
        This week
      </Title>
      <Card>
        <RowBox>
          <Ring value={stats.sessions} max={p.weekly_target} />
          <Flex style={{ paddingLeft: 12 }}>
            <T size={20} b>
              {u('kg').fmt(load.total, 0)}
            </T>
            <T m>Training volume</T>
            <T b>{stats.minutes} active minutes</T>
          </Flex>
        </RowBox>
        <RowBox>
          <Flame color={c.other} />
          <Flex>
            <T b>{run.current} day streak</T>
          </Flex>
          <T m>Best · {run.longest}</T>
        </RowBox>
      </Card>
      <Title action="Log food" on={() => go('Nutrition')}>
        Daily fuel
      </Title>
      <Card>
        <Bar label="Calories" value={a.kcal} max={t.kcal} unit="kcal" />
        <Bar label="Protein" value={a.protein} max={t.protein} unit="g" />
      </Card>
      <Water d={today} />
      <Card>
        <Link
          icon={<MoonStar color={c.accent} />}
          title="Sleep & recovery"
          on={() => go('Recovery')}
        />
        <Link
          title={weights.length ? 'Weight · ' + u('kg').fmt(weights[0].kg, 2) : 'Log your weight'}
          sub={
            weights.length === 2
              ? u('kg').fmt(weights[0].kg - weights[1].kg, 2) + ' since previous entry'
              : undefined
          }
          on={() => go('Body')}
        />
        <Link title="Reminders" on={() => go('Reminders')} />
      </Card>
      <Title action="View all" on={() => go('Progress')}>
        Recent records
      </Title>
      <Card>
        {prs.length ? (
          prs.map((s) => (
            <Link
              key={s.id}
              title={s.name}
              icon={<Trophy color={c.other} />}
              sub={pretty(s, u) + ' · ' + s.date}
              on={() => go('Summary', { id: s.workout_id })}
            />
          ))
        ) : (
          <T m>Complete a working set to establish your first record.</T>
        )}
      </Card>
      <Title action="Manage" on={() => go('Goals')}>
        Active goals
      </Title>
      {goals.length ? (
        goals.map((g) => <GoalCard key={g.id} g={g} />)
      ) : (
        <Btn text="Add a goal" on={() => go('Goals')} />
      )}
    </Page>
  )
}
function Calendar({
  rows,
  select,
  sun,
}: {
  rows: Row[]
  select: (v: string) => void
  sun: boolean
}) {
  const c = useC(),
    [month, set] = useState(() => startOfMonth(new Date())),
    [width, size] = useState(0)
  const counts: Record<string, number> = {}
  rows.forEach((r) => (counts[r.date] = (counts[r.date] || 0) + 1))
  const dates = eachDayOfInterval({ start: month, end: endOfMonth(month) }),
    offset = (month.getDay() + (sun ? 0 : 6)) % 7
  const cols = Math.max(1, Math.min(7, Math.floor(width / 48))),
    cell = Math.floor(width / cols)
  return (
    <Card style={{ padding: 10 }}>
      <RowBox>
        <Btn text="‹" label="Previous month" on={() => set(addMonths(month, -1))} />
        <T b>{format(month, 'MMMM yyyy')}</T>
        <Btn
          text="›"
          label="Next month"
          disabled={format(month, 'yyyy-MM') >= date().slice(0, 7)}
          on={() => set(addMonths(month, 1))}
        />
      </RowBox>
      <View
        onLayout={(e) => size(e.nativeEvent.layout.width)}
        style={{ flexDirection: 'row', flexWrap: 'wrap' }}
      >
        {cols === 7 &&
          [...Array(7)].map((_, i) => (
            <View key={i} style={{ width: cell }}>
              <T center m size={12}>
                {days[(i + (sun ? 0 : 1)) % 7]}
              </T>
            </View>
          ))}
        {cols === 7 && offset > 0 && <View style={{ width: cell * offset }} />}
        {width > 0 &&
          dates.map((d) => {
            const key = date(d),
              n = counts[key] || 0
            return (
              <Pressable
                key={key}
                accessibilityLabel={key + ' · ' + n + ' workouts'}
                style={{ width: cell, height: 52, padding: 2 }}
                onPress={() => select(key)}
              >
                <View
                  style={{
                    flex: 1,
                    borderRadius: 10,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: n > 1 ? c.accent : n ? c.soft : c.bg,
                  }}
                >
                  <T b={n > 0} color={n > 1 ? c.on : c.ink}>
                    {d.getDate()}
                  </T>
                  {n > 0 && (
                    <T size={11} color={n > 1 ? c.on : c.accent}>
                      {n}×
                    </T>
                  )}
                </View>
              </Pressable>
            )
          })}
      </View>
      <T m size={13}>
        Tap a date to see sessions. Counts show workouts per day.
      </T>
    </Card>
  )
}
export function Progress() {
  const { go, rev } = usePage(),
    u = converter(),
    sun = pref('week') === 'Sun'
  const [range, set] = useState('3M'),
    [tab, change] = useState('Trends'),
    [q, search] = useState(''),
    [filter, choose] = useState('All exercises'),
    [day, pick] = useState(''),
    from = since(range)
  const rows = useMemo(
    () =>
      all(
        `SELECT w.*,coalesce(sum(p.volume),0) total,group_concat(DISTINCT p.name) moves FROM workouts w LEFT JOIN performances p ON p.workout_id=w.id WHERE w.ended_at IS NOT NULL GROUP BY w.id ORDER BY w.started_at DESC`,
      ),
    [rev],
  )
  const exercises = useMemo(
    () =>
      all(
        'SELECT DISTINCT e.name,e.id FROM exercises e JOIN workout_exercises x ON e.id=x.exercise_id JOIN workouts w ON w.id=x.workout_id WHERE w.ended_at IS NOT NULL ORDER BY e.name',
      ),
    [rev],
  )
  const byPeriod = useMemo(() => {
    const weekly = new Map<string, { count: number; volume: number }>(),
      monthly = new Map<string, number>()
    for (const r of rows.slice().reverse())
      if (r.date >= from) {
        const d = week(r.date, sun),
          m = r.date.slice(0, 7),
          a = weekly.get(d) || { count: 0, volume: 0 }
        a.count++
        a.volume += r.total
        weekly.set(d, a)
        monthly.set(m, (monthly.get(m) || 0) + r.total)
      }
    const first = from === '0001-01-01' ? rows.at(-1)?.date : from
    if (rows.some((r) => r.date >= from) && first) {
      for (let d = week(first, sun); d <= date(); d = shift(d, 7))
        if (!weekly.has(d)) weekly.set(d, { count: 0, volume: 0 })
      for (let d = startOfMonth(parseISO(first)); d <= new Date(); d = addMonths(d, 1)) {
        const key = format(d, 'yyyy-MM')
        if (!monthly.has(key)) monthly.set(key, 0)
      }
    }
    const ordered = [...weekly].sort(([a], [b]) => a.localeCompare(b))
    return {
      counts: ordered.map(([date, a]) => ({ date, value: a.count })),
      weekly: ordered.map(([date, a]) => ({ date, value: u('kg').display(a.volume) })),
      monthly: [...monthly]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([date, n]) => ({ date, value: u('kg').display(n) })),
    }
  }, [rows, from, sun])
  const groups = all(
    "SELECT primary_muscle m,count(*) n FROM performances WHERE date>=? AND set_type!='warmup' AND ended_at IS NOT NULL GROUP BY primary_muscle ORDER BY n DESC",
    shift(date(), -29),
  )
  const records = useMemo(
    () =>
      tab === 'Records'
        ? all(
            'SELECT * FROM performances WHERE is_pr=1 AND ended_at IS NOT NULL AND date>=? ORDER BY date DESC,completed_at DESC',
            from,
          )
        : [],
    [rev, tab, from],
  )
  const data =
    tab === 'Trends'
      ? []
      : tab === 'Records'
        ? records.filter((s) => filter === 'All exercises' || s.name === filter)
        : rows.filter(
            (r) =>
              (day ? r.date === day : r.date >= from) &&
              (r.name + ' ' + r.moves).toLowerCase().includes(q.toLowerCase()) &&
              (filter === 'All exercises' || r.moves?.split(',').includes(filter)),
          )
  function switchTab(s: string) {
    change(s)
    pick('')
    choose('All exercises')
    search('')
  }
  return (
    <Page
      plain
      title="Progress"
      kicker="Training log"
      fixed={
        <View style={{ paddingHorizontal: 16, gap: 6, paddingBottom: 8 }}>
          <Chips items={['Trends', 'History', 'Records']} value={tab} set={switchTab} />
          {day ? (
            <Btn text={day + ' · Clear date'} on={() => pick('')} />
          ) : (
            <Range value={range} set={set} />
          )}
          {tab !== 'Trends' && (
            <Chips
              items={['All exercises', ...exercises.map((e) => e.name)]}
              value={filter}
              set={choose}
            />
          )}
          {tab === 'History' && <Input label="Search workout or exercise" value={q} set={search} />}
        </View>
      }
    >
      <FlatList
        key={tab}
        data={data}
        keyExtractor={(r) => String(r.id)}
        contentContainerStyle={{ padding: 16, paddingBottom: 130, gap: 10 }}
        ListHeaderComponent={
          tab === 'Trends' ? (
            <View style={{ gap: 14 }}>
              <Calendar
                rows={rows}
                sun={sun}
                select={(d) => {
                  const sessions = rows.filter((r) => r.date === d)
                  if (sessions.length === 1) go('Summary', { id: sessions[0].id })
                  else {
                    switchTab('History')
                    pick(d)
                  }
                }}
              />
              <Card>
                <Chart label="Weekly volume" points={byPeriod.weekly} unit={u('kg').label} />
                <Chart label="Monthly volume" points={byPeriod.monthly} unit={u('kg').label} />
                <Chart label="Workouts per week" points={byPeriod.counts} />
              </Card>
              <Card>
                <T b>Working sets · last 30 days</T>
                <Donut items={groups.map((g) => [g.m, g.n])} />
              </Card>
              <Btn text="Strength by exercise · estimated 1RM" main on={() => go('Library')} />
              <Btn text="Goals" on={() => go('Goals')} />
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          tab !== 'Trends' ? (
            <Card>
              <T m>No sessions here. Change the filters or start training.</T>
              <Btn text="Open training" on={() => go('Train')} />
            </Card>
          ) : undefined
        }
        renderItem={({ item: r }) => (
          <Card>
            <Link
              title={r.name}
              sub={
                r.date +
                ' · ' +
                (tab === 'Records'
                  ? pretty(r, u) + ' · ' + r.pr_reason
                  : clock(Math.floor((r.ended_at - r.started_at) / 1000)) +
                    ' · ' +
                    u('kg').fmt(r.total))
              }
              on={() => go('Summary', { id: r.workout_id || r.id })}
            />
          </Card>
        )}
      />
    </Page>
  )
}
