import { useState, useMemo } from 'react'
import { Image, View, FlatList, Pressable } from 'react-native'
import * as Picker from 'expo-image-picker'
import { File, Paths } from 'expo-file-system'
import {
  Page,
  Title,
  T,
  Card,
  Btn,
  Sheet,
  Form,
  Chips,
  RowBox,
  Flex,
  Link,
  Chart,
  Range,
  Bar,
  field,
  num,
  choice,
  dayField,
  notes,
  usePage,
  useC,
  ask,
} from '../components/ui'
import {
  one,
  all,
  add,
  patch,
  run,
  write,
  converter,
  profile,
  goalNow,
  goalPoints,
  type Row,
} from '../db'
import { round, date, shift, since, bmi, lean, moving, progress, forecast } from '../services/math'
const parts = ['Waist', 'Chest', 'Hips', 'Thigh', 'Arm', 'Neck']
const labels = ['Weight', 'Body fat', ...parts]
const keys = ['weight_kg', 'body_fat_percent', ...parts.map((p) => p.toLowerCase() + '_cm')]
const unit = (i: number) => (i === 0 ? 'kg' : i === 1 ? '%' : 'cm')
export function Body() {
  const { go, rev } = usePage(),
    u = converter(),
    [range, set] = useState('3M'),
    [metric, choose] = useState('Weight'),
    [item, edit] = useState<Row | null>(null)
  const rows = useMemo(() => all('SELECT * FROM body_metrics ORDER BY date DESC,id DESC'), [rev])
  const i = labels.indexOf(metric),
    m = u(unit(i)),
    w = u('kg'),
    weights = rows.filter((r) => r.weight_kg),
    kg = weights[0]?.weight_kg,
    old = weights.find((r) => r.date <= shift(date(), -30)),
    fat = rows.find((r) => r.body_fat_percent != null)
  const data = rows
      .slice()
      .reverse()
      .filter((r) => r[keys[i]] != null)
      .map((r) => ({ date: r.date, value: m.display(r[keys[i]]) })),
    from = since(range)
  const stat = bmi(kg, profile().height_cm)
  return (
    <Page
      title="Body"
      kicker="Measurements"
      action={<Btn main text="+ Entry" on={() => edit({ date: date() })} />}
      plain
    >
      <FlatList
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 110 }}
        data={rows}
        keyExtractor={(r) => String(r.id)}
        ListHeaderComponent={
          <View style={{ gap: 14 }}>
            {kg ? (
              <Card>
                <T m>Latest weight · {weights[0].date}</T>
                <T b size={36}>
                  {w.fmt(kg, 2)}
                </T>
                <T>
                  Since start {w.fmt(kg - weights.at(-1)!.weight_kg)} · 30 days{' '}
                  {old ? w.fmt(kg - old.weight_kg) : '—'}
                </T>
                <T>
                  BMI {round(stat.value)} · {stat.category}
                </T>
                {fat && <T>Estimated lean mass {w.fmt(lean(kg, fat.body_fat_percent))}</T>}
              </Card>
            ) : (
              <Card>
                <T b>Add your first weigh-in</T>
                <T m>Use + Entry to log any measurement.</T>
              </Card>
            )}
            <Chips items={labels} value={metric} set={choose} />
            <Range value={range} set={set} />
            <Card>
              <Chart
                points={data.filter((p) => p.date >= from)}
                label={metric}
                unit={m.label}
                other={!i ? moving(data).filter((p) => p.date >= from) : undefined}
                second="7-day average"
              />
            </Card>
            <Card>
              <Link
                title="Progress photos"
                sub="Private gallery & side by side"
                on={() => go('Photos')}
              />
              <Link title="Goals" on={() => go('Goals')} />
              <Link title="Sleep & recovery" on={() => go('Recovery')} />
            </Card>
            <Title>Measurement log</Title>
          </View>
        }
        ListEmptyComponent={<T m>Your entries will appear here.</T>}
        renderItem={({ item: r }) => (
          <Card>
            <Link
              title={r.date}
              sub={keys
                .map((k, i) => (r[k] != null ? labels[i] + ' ' + u(unit(i)).fmt(r[k], 2) : ''))
                .filter(Boolean)
                .join(' · ')}
              on={() => edit(r)}
            />
          </Card>
        )}
      />
      <Sheet open={!!item} close={() => edit(null)} title="Measurements">
        {item && (
          <>
            <Form
              fields={[
                dayField(),
                ...keys.map((k, i) => {
                  const m = u(unit(i))
                  return num(
                    k,
                    labels[i] + ' · ' + m.label,
                    Math.floor(m.display(i ? 0 : 20) * 100) / 100,
                    Math.ceil(m.display(i === 1 ? 100 : 400) * 100) / 100,
                    true,
                  )
                }),
                notes,
              ]}
              defaults={{
                ...item,
                ...Object.fromEntries(
                  keys.map((k, i) => [
                    k,
                    item[k] != null ? round(u(unit(i)).display(item[k]), 3) : null,
                  ]),
                ),
              }}
              save={(v) => {
                if (keys.every((k) => v[k] == null)) throw Error('Add at least one measurement.')
                keys.forEach((k, i) => {
                  if (v[k] != null)
                    v[k] =
                      item[k] != null && v[k] === round(u(unit(i)).display(item[k]), 3)
                        ? item[k]
                        : round(u(unit(i)).store(v[k]), 2)
                })
                write(
                  () => (item.id ? patch('body_metrics', item.id, v) : add('body_metrics', v)),
                  true,
                )
                edit(null)
              }}
            />
            {!!item.id && (
              <Btn
                danger
                text="Delete measurement"
                on={() =>
                  ask('Remove measurement?', 'This also updates goals.', () => {
                    write(() => run('DELETE FROM body_metrics WHERE id=?', item.id), true)
                    edit(null)
                  })
                }
              />
            )}
          </>
        )}
      </Sheet>
    </Page>
  )
}
export function Photos() {
  const { rev } = usePage(),
    c = useC(),
    [ids, pick] = useState<number[]>([]),
    [open, show] = useState(false),
    [compare, side] = useState(false)
  const rows = useMemo(() => all('SELECT * FROM progress_photos ORDER BY date DESC,id DESC'), [rev])
  const chosen = ids.map((id) => rows.find((r) => r.id === id)!)
  async function save({ source, ...v }: Row) {
    const camera = source === 'Camera'
    if (camera && !(await Picker.requestCameraPermissionsAsync()).granted)
      throw Error('Enable camera access or use the gallery.')
    const result = await (camera ? Picker.launchCameraAsync : Picker.launchImageLibraryAsync)({
      mediaTypes: ['images'],
      quality: 0.65,
      allowsEditing: true,
    })
    if (result.canceled) return
    const dest = new File(Paths.document, 'progress-' + Date.now() + '.jpg')
    await new File(result.assets[0].uri).copy(dest)
    try {
      write(() => add('progress_photos', { ...v, uri: dest.uri }))
    } catch (e) {
      dest.delete()
      throw e
    }
    show(false)
  }
  return (
    <Page plain back title="Photos" action={<Btn main text="+ Photo" on={() => show(true)} />}>
      <FlatList
        data={rows}
        numColumns={2}
        keyExtractor={(r) => String(r.id)}
        contentContainerStyle={{ padding: 14, paddingBottom: 100, gap: 10 }}
        columnWrapperStyle={{ gap: 10 }}
        ListHeaderComponent={
          <View style={{ gap: 8 }}>
            <T m>Choose any two photos to compare.</T>
            <Btn
              text={'Compare · ' + ids.length + '/2'}
              disabled={ids.length !== 2}
              on={() => side(true)}
            />
            {ids.length === 1 && (
              <Btn
                danger
                text="Delete selected photo"
                on={() =>
                  ask('Delete private photo?', 'The original in your gallery stays there.', () => {
                    const f = new File(chosen[0].uri)
                    if (f.exists) f.delete()
                    write(() => run('DELETE FROM progress_photos WHERE id=?', ids[0]))
                    pick([])
                  })
                }
              />
            )}
          </View>
        }
        ListEmptyComponent={<T m>Add a front, side or back photo to begin.</T>}
        renderItem={({ item: r }) => (
          <Pressable
            style={{ flex: 1, maxWidth: '50%', gap: 5 }}
            onPress={() =>
              pick(ids.includes(r.id) ? ids.filter((i) => i !== r.id) : [...ids.slice(-1), r.id])
            }
          >
            <Image
              accessibilityLabel={r.pose + ' ' + r.date}
              source={{ uri: r.uri }}
              style={{
                width: '100%',
                aspectRatio: 0.78,
                borderRadius: 16,
                borderWidth: ids.includes(r.id) ? 4 : 0,
                borderColor: c.accent,
              }}
            />
            <T b>
              {ids.includes(r.id) ? '✓ ' : ''}
              {r.date}
            </T>
            <T m>
              {r.pose} {r.notes}
            </T>
          </Pressable>
        )}
      />
      <Sheet open={open} close={() => show(false)} title="Add private photo">
        <Form
          fields={[
            choice('source', 'Source', ['Gallery', 'Camera']),
            choice('pose', 'Pose', ['front', 'side', 'back']),
            dayField(),
            notes,
          ]}
          defaults={{ date: date() }}
          submit="Open picker"
          save={save}
        />
      </Sheet>
      <Sheet open={compare} title="Compare" close={() => side(false)}>
        <RowBox>
          {chosen.map((r) => (
            <Flex key={r.id}>
              <Image
                resizeMode="contain"
                source={{ uri: r.uri }}
                style={{ width: '100%', height: 360 }}
              />
              <T b>{r.date}</T>
              <T>{r.pose}</T>
            </Flex>
          ))}
        </RowBox>
      </Sheet>
    </Page>
  )
}
export function GoalCard({
  g,
  detail = false,
  edit,
}: {
  g: Row
  detail?: boolean
  edit?: () => void
}) {
  const u = converter()(g.type === 'custom' ? '' : g.unit),
    m = (n: number) => (g.type === 'custom' ? round(n, 2) + ' ' + g.unit : u.fmt(n, 2))
  const p = progress(g.start_value, g.target_value, g.current_value),
    pts = detail ? goalPoints(g) : [],
    eta = forecast(pts, g.target_value)
  return (
    <Card>
      <Bar label={g.title} max={100} value={p.fraction * 100} unit="%" />
      <T>
        {m(g.current_value)} of {m(g.target_value)} · {m(p.remaining)} left
      </T>
      {detail && (
        <>
          <T m>
            {g.status === 'active'
              ? 'Projection ' + (eta || 'needs a consistent trend')
              : g.status + ' ' + (g.achieved_at || '')}
            {g.deadline ? ' · Due ' + g.deadline : ''}
          </T>
          <Chart
            points={pts.map((p) => ({ ...p, value: u.display(p.value) }))}
            label="Logged values"
            unit={u.label || g.unit}
          />
          {g.type === 'custom' && g.status === 'active' && (
            <Form
              fields={[num('value', 'Current ' + g.unit, 0, 1000000)]}
              submit="Log progress"
              save={(v) =>
                write(() => add('goal_entries', { goal_id: g.id, date: date(), ...v }), true)
              }
            />
          )}
          {edit && <Btn text="Edit goal" on={edit} />}
        </>
      )}
    </Card>
  )
}
const types = ['body_weight', 'exercise_weight', 'exercise_reps', 'distance', 'frequency', 'custom']
export function Goals() {
  usePage()
  const [goal, edit] = useState<Row | null>(null),
    [type, change] = useState('body_weight'),
    [ex, choose] = useState<Row>({})
  const unit = (
      {
        body_weight: 'kg',
        exercise_weight: 'kg',
        exercise_reps: 'reps',
        distance: 'km',
        frequency: 'workouts/week',
        custom: '',
      } as Record<string, string>
    )[type],
    m = converter()(unit)
  const exercise = type.startsWith('exercise'),
    list = all("SELECT * FROM goals ORDER BY status='active' DESC,id DESC")
  const exercises = exercise
    ? all(
        "SELECT * FROM exercises WHERE is_archived=0 AND (tracking_type='weight_reps' OR (tracking_type='reps_only' AND ?='exercise_reps')) ORDER BY name",
        type,
      )
    : []
  const start = goal?.start_value ?? goalNow({ type, exercise_id: ex.id ?? -1, start_value: 0 })
  return (
    <Page
      back
      title="Goals"
      action={
        <Btn
          main
          text="+ Goal"
          on={() => {
            change('body_weight')
            choose({})
            edit({})
          }}
        />
      }
    >
      {!list.length && (
        <Card>
          <T b>What would you like to achieve?</T>
          <T m>Add a goal to track changes automatically.</T>
        </Card>
      )}
      {list.map((g) => (
        <GoalCard
          key={g.id}
          detail
          g={g}
          edit={() => {
            edit(g)
            change(g.type)
            choose(one('SELECT * FROM exercises WHERE id=?', g.exercise_id || -1))
          }}
        />
      ))}
      <Sheet open={!!goal} title="Your target" close={() => edit(null)}>
        {goal && (
          <>
            {!goal.id && (
              <Chips
                items={types}
                value={type}
                set={(t) => {
                  change(t)
                  choose({})
                }}
                wrap
              />
            )}
            {exercise && (
              <>
                <T b>Exercise</T>
                <Chips
                  items={exercises.map((e) => e.name)}
                  value={ex.name}
                  set={(n) => choose(exercises.find((e) => e.name === n)!)}
                />
              </>
            )}
            <T m>
              {type === 'distance'
                ? 'Longest single distance'
                : type === 'frequency'
                  ? 'Sessions in one calendar week'
                  : type === 'custom'
                    ? 'Update this goal manually'
                    : 'Progress follows your log.'}
            </T>
            <Form
              key={type + ex.id}
              fields={[
                field('title', 'Goal title'),
                num('start_value', 'Start · ' + m.label, 0, 1000000),
                num('target_value', 'Target · ' + m.label, 0, 1000000),
                ...(type === 'custom' ? [field('unit', 'Unit')] : []),
                dayField('deadline', 'Deadline', true, true),
              ]}
              defaults={{
                ...goal,
                start_value: round(m.display(start), 2),
                target_value: goal.id ? round(m.display(goal.target_value), 2) : null,
              }}
              save={(v) => {
                if (exercise && !ex.id) throw Error('Select an exercise.')
                if (v.start_value === v.target_value) throw Error('Target and start must differ.')
                if (type !== 'body_weight' && type !== 'custom' && v.target_value < v.start_value)
                  throw Error('Choose a higher target.')
                const data = {
                  ...v,
                  type,
                  unit: unit || v.unit,
                  start_value: m.store(v.start_value),
                  target_value: m.store(v.target_value),
                  exercise_id: exercise ? ex.id : null,
                  current_value: m.store(v.start_value),
                  status: 'active',
                  seen: 0,
                  achieved_at: null,
                }
                write(() => (goal.id ? patch('goals', goal.id, data) : add('goals', data)), true)
                edit(null)
              }}
            />
            {!!goal.id && (
              <Btn
                text="Abandon goal"
                danger
                on={() =>
                  ask(
                    'Abandon goal?',
                    'You can reactivate it by editing.',
                    () => {
                      write(() => patch('goals', goal.id, { status: 'abandoned' }))
                      edit(null)
                    },
                    'Abandon',
                  )
                }
              />
            )}
          </>
        )}
      </Sheet>
    </Page>
  )
}
