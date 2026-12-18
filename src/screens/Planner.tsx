import { useState, useRef } from 'react'
import { PanResponder, View, Animated, Alert } from 'react-native'
import { GripVertical } from '../icons'
import {
  Page,
  T,
  Card,
  Btn,
  Input,
  Sheet,
  Form,
  Link,
  RowBox,
  Flex,
  Chips,
  num,
  field,
  usePage,
  useC,
  ask,
} from '../components/ui'
import { one, all, add, patch, run, write, converter, toast, trackPlan, type Row } from '../db'
import { date, round } from '../services/math'
import { selection } from './Library'
import { syncReminders } from '../services/alerts'
export const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export function removeTemplate(id: number) {
  ask('Delete template?', 'Any linked program days will become rest days.', () => {
    write(() => {
      run('DELETE FROM workout_templates WHERE id=?', id)
      trackPlan()
    })
    void syncReminders()
  })
}
export function duplicate(t: Row) {
  write(() => {
    const template_id = add('workout_templates', { name: t.name + ' copy', notes: t.notes })
    for (const { id, ...v } of all('SELECT * FROM template_exercises WHERE template_id=?', t.id))
      add('template_exercises', { ...v, template_id })
  })
  toast('Template copied')
}
function Handle({ move }: { move: (delta: number) => void }) {
  const c = useC(),
    y = useRef(new Animated.Value(0)).current
  const pan = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => y.setValue(g.dy),
    onPanResponderRelease: (_, g) => {
      y.setValue(0)
      move(Math.round(g.dy / 85))
    },
    onPanResponderTerminate: () => y.setValue(0),
  })
  return (
    <Animated.View
      accessible
      accessibilityLabel="Drag to reorder"
      {...pan.panHandlers}
      style={{
        width: 48,
        height: 54,
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ translateY: y }],
      }}
    >
      <GripVertical color={c.muted} />
    </Animated.View>
  )
}
export function Template() {
  const { params, go, back } = usePage(),
    id = params.id || 0,
    u = converter(),
    t = one('SELECT * FROM workout_templates WHERE id=?', id)
  const [name, setName] = useState<string>(t.name || ''),
    [memo, note] = useState<string>(t.notes || ''),
    [index, edit] = useState(-1)
  const [list, set] = useState<Row[]>(() =>
    all(
      'SELECT x.*,e.name,e.tracking_type FROM template_exercises x JOIN exercises e ON e.id=x.exercise_id WHERE template_id=? ORDER BY order_index',
      id,
    ),
  )
  const r = list[index],
    weighted = r?.tracking_type === 'weight_reps',
    timed = ['duration', 'distance_duration'].includes(r?.tracking_type)
  function move(i: number, delta: number) {
    const a = list.slice()
    a.splice(Math.max(0, i + delta), 0, ...a.splice(i, 1))
    set(a)
    edit(-1)
  }
  function save() {
    if (!name.trim() || !list.length) return Alert.alert('Add a name and at least one exercise.')
    write(() => {
      const data = { name: name.trim(), notes: memo },
        tid = id || add('workout_templates', data)
      if (id) {
        patch('workout_templates', id, data)
        run('DELETE FROM template_exercises WHERE template_id=?', id)
      }
      list.forEach(({ name, id, tracking_type, ...v }, i) =>
        add('template_exercises', { ...v, order_index: i, template_id: tid }),
      )
    })
    back()
  }
  return (
    <Page back title="Template" action={<Btn main text="Save" on={save} />}>
      <Input label="Routine name" value={name} set={setName} />
      <Input label="Notes" value={memo} set={note} />
      <T m>Drag a handle to reorder. Tap an exercise to change its targets.</T>
      {list.map((x, i) => (
        <Card key={i} style={{ padding: 8 }}>
          <RowBox>
            <Handle move={(d) => move(i, d)} />
            <Flex>
              <Link
                title={x.name}
                sub={
                  x.default_sets +
                  ' sets · ' +
                  (x.seconds ? x.seconds + ' sec' : (x.default_reps || 'Open') + ' reps') +
                  (x.default_weight_kg ? ' · ' + u('kg').fmt(x.default_weight_kg) : '')
                }
                on={() => edit(i)}
              />
            </Flex>
          </RowBox>
        </Card>
      ))}
      <Btn
        text="+ Add exercise"
        on={() => {
          selection.pick = (e) =>
            set((old) => [
              ...old,
              {
                exercise_id: e.id,
                name: e.name,
                tracking_type: e.tracking_type,
                default_sets: 3,
                default_reps: e.tracking_type.endsWith('reps') ? 8 : null,
                seconds: e.tracking_type.includes('duration') ? 30 : null,
                rest_seconds: e.rest_seconds,
              },
            ])
          go('Library', { picking: true })
        }}
      />
      <Sheet open={!!r} title={r?.name || ''} close={() => edit(-1)}>
        {r && (
          <>
            <Form
              fields={[
                num('default_sets', 'Sets', 1, 100, false, true),
                timed
                  ? num('seconds', 'Seconds', 1, 86400, true, true)
                  : num('default_reps', 'Reps', 1, 999, true, true),
                ...(weighted
                  ? [num('load', 'Load · ' + u('kg').label, 0, u('kg').display(2000), true)]
                  : []),
                ...(r.tracking_type === 'distance_duration'
                  ? [num('distance', 'Distance · ' + u('km').label, 0, 1000, true)]
                  : []),
                num('rest_seconds', 'Rest seconds', 0, 3600, true, true),
              ]}
              defaults={{
                ...r,
                load:
                  r.default_weight_kg != null
                    ? round(u('kg').display(r.default_weight_kg), 2)
                    : null,
                distance: r.metres ? round(u('km').display(r.metres / 1000), 3) : null,
              }}
              save={({ load, distance, ...v }) => {
                set(
                  list.map((x, i) =>
                    i === index
                      ? {
                          ...x,
                          ...v,
                          metres: distance ? u('km').store(distance) * 1000 : null,
                          default_weight_kg: load != null ? u('kg').store(load) : null,
                        }
                      : x,
                  ),
                )
                edit(-1)
              }}
            />
            <RowBox>
              <Btn text="Up" on={() => move(index, -1)} />
              <Btn text="Down" on={() => move(index, 1)} />
              <Btn
                danger
                text="Remove"
                on={() => {
                  set(list.filter((_, i) => i !== index))
                  edit(-1)
                }}
              />
            </RowBox>
          </>
        )}
      </Sheet>
    </Page>
  )
}
export function Programs() {
  const { go } = usePage(),
    [p, open] = useState<Row | null>(null),
    [map, set] = useState<Record<number, number>>({})
  const choices = all('SELECT * FROM workout_templates ORDER BY name'),
    plans = all('SELECT * FROM programs ORDER BY is_active DESC,id')
  function activate(id: number) {
    run('UPDATE programs SET is_active=0')
    if (id) patch('programs', id, { is_active: 1, starts: date() })
    trackPlan()
  }
  return (
    <Page
      back
      title="Programs"
      action={
        <Btn
          text="+ New"
          on={() => {
            open({ weeks: 4 })
            set({})
          }}
        />
      }
    >
      <T m>
        Choose a repeating week. Activate a plan to show it on Home and use planned rest days for
        your streak.
      </T>
      {!plans.length && <T>Create your first program with New.</T>}
      {plans.map((a) => {
        const schedule = all(
          'SELECT d.*,t.name FROM program_days d LEFT JOIN workout_templates t ON t.id=d.template_id WHERE program_id=? ORDER BY (day_of_week+6)%7',
          a.id,
        )
        return (
          <Card key={a.id}>
            <T b size={19}>
              {a.is_active ? '✓ ' : ''}
              {a.name}
            </T>
            <T m>
              {a.weeks} weeks per block · {a.description}
            </T>
            {schedule.map((s) => (
              <RowBox key={s.id}>
                <T m>{days[s.day_of_week]}</T>
                <T b>{s.name || 'Rest day'}</T>
              </RowBox>
            ))}
            <RowBox>
              <Btn
                text={a.is_active ? 'Pause' : 'Activate'}
                main={!a.is_active}
                on={() => {
                  write(() => activate(a.is_active ? 0 : a.id))
                  void syncReminders()
                }}
              />
              <Btn
                text="Edit"
                on={() => {
                  set(Object.fromEntries(schedule.map((s) => [s.day_of_week, s.template_id || 0])))
                  open(a)
                }}
              />
              <Btn
                flat
                danger
                text="Delete"
                on={() =>
                  ask('Delete plan?', 'Your workout logs will stay.', () => {
                    write(() => {
                      run('DELETE FROM programs WHERE id=?', a.id)
                      trackPlan()
                    })
                    void syncReminders()
                  })
                }
              />
            </RowBox>
          </Card>
        )
      })}
      <Btn text="Create a template" on={() => go('Template')} />
      <Sheet open={!!p} title="Weekly plan" close={() => open(null)}>
        {p && (
          <Form
            fields={[
              field('name', 'Name'),
              field('description', 'Description', true),
              num('weeks', 'Block length in weeks', 1, 104, false, true),
            ]}
            defaults={p}
            save={(v) => {
              if (!Object.values(map).some(Boolean))
                throw Error('Choose at least one training day.')
              write(() => {
                const id = p.id || add('programs', v)
                if (p.id) {
                  patch('programs', id, v)
                  run('DELETE FROM program_days WHERE program_id=?', id)
                }
                days.forEach((_, i) =>
                  add('program_days', {
                    program_id: id,
                    day_of_week: i,
                    template_id: map[i] || null,
                  }),
                )
                if (p.is_active) trackPlan()
              })
              open(null)
              void syncReminders()
            }}
          >
            {[1, 2, 3, 4, 5, 6, 0].map((i) => (
              <View key={i}>
                <T b>{days[i]}</T>
                <Chips
                  items={['Rest', ...choices.map((t) => t.id + ' · ' + t.name)]}
                  value={
                    map[i] ? map[i] + ' · ' + choices.find((t) => t.id === map[i])?.name : 'Rest'
                  }
                  set={(s) => set({ ...map, [i]: parseInt(s) || 0 })}
                />
              </View>
            ))}
          </Form>
        )}
      </Sheet>
    </Page>
  )
}
