import { useState } from 'react'
import { Alert, FlatList, View, Share } from 'react-native'
import { useKeepAwake } from 'expo-keep-awake'
import * as Haptics from 'expo-haptics'
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable'
import { Dumbbell, Ellipsis, Plus, BookOpen, CalendarDays } from '../icons'
import {
  Page,
  Title,
  Card,
  T,
  RowBox,
  Flex,
  Link,
  Btn,
  Sheet,
  Form,
  Input,
  notes,
  num,
  choice,
  useC,
  usePage,
  ask,
} from '../components/ui'
import {
  all,
  one,
  run,
  patch,
  add,
  val,
  write,
  active,
  converter,
  profile,
  pref,
  toast,
  store,
  recalc,
  type Row,
} from '../db'
import {
  members,
  start,
  appendSet,
  setsFor,
  pretty,
  finish,
  eraseWorkout,
  fieldsFor,
} from '../services/training'
import { rest } from '../services/alerts'
import { clock } from '../services/math'
import { Timer, RestTimer } from '../components/RestTimer'
import { SetRow, labels, checkSet } from '../components/SetRow'
import { removeTemplate, duplicate } from './Planner'
export function Train() {
  const { go } = usePage(),
    c = useC(),
    w = active(),
    last = one('SELECT * FROM workouts WHERE ended_at IS NOT NULL ORDER BY started_at DESC LIMIT 1')
  const templates = all(
    'SELECT t.*,count(x.id) total FROM workout_templates t LEFT JOIN template_exercises x ON t.id=x.template_id GROUP BY t.id ORDER BY t.id DESC',
  )
  const launch = (template?: number, repeat?: number) =>
    go('Session', { id: start(template, repeat) })
  const [pick, show] = useState(false),
    [menu, select] = useState<Row>({})
  return (
    <Page title="Train" kicker="FitTrack" plain>
      <FlatList
        contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 120 }}
        data={templates}
        keyExtractor={(t) => String(t.id)}
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            {w.id ? (
              <Btn text="Resume workout in progress" main on={() => launch()} />
            ) : (
              <>
                <Btn
                  text="Start empty workout"
                  icon={<Plus color={c.on} />}
                  main
                  on={() => launch()}
                />
                <Btn text="Start from template" on={() => show(true)} />
                <Btn
                  text="Repeat last workout"
                  disabled={!last.id}
                  on={() => launch(undefined, last.id)}
                />
              </>
            )}
            <Card>
              <Link
                icon={<BookOpen color={c.accent} />}
                title="Exercise library"
                sub="Browse, save or create movements"
                on={() => go('Library')}
              />
              <Link
                icon={<CalendarDays color={c.accent} />}
                title="Programs"
                sub="Plan your training week"
                on={() => go('Programs')}
              />
            </Card>
            <Title action="+ New" on={() => go('Template')}>
              Templates
            </Title>
          </View>
        }
        ListEmptyComponent={<T m>Create a routine with the New button.</T>}
        renderItem={({ item: t }) => (
          <Swipeable
            renderRightActions={() => (
              <RowBox>
                <Btn text="Edit" on={() => go('Template', { id: t.id })} />
                <Btn text="Delete" danger on={() => removeTemplate(t.id)} />
              </RowBox>
            )}
          >
            <Card style={{ paddingVertical: 6 }}>
              <RowBox>
                <Flex>
                  <Link
                    title={t.name}
                    sub={t.total + ' exercises'}
                    on={() => go('Template', { id: t.id })}
                    right={<></>}
                  />
                </Flex>
                <Btn
                  flat
                  icon={<Ellipsis color={c.ink} />}
                  label="Template options"
                  on={() => select(t)}
                />
                <Btn text="Start" disabled={!!w.id || !t.total} on={() => launch(t.id)} />
              </RowBox>
            </Card>
          </Swipeable>
        )}
      />
      <Sheet open={pick} close={() => show(false)} title="Start from template">
        {!templates.length && <T>Create a template first.</T>}
        {templates.map((t) => (
          <Btn
            key={t.id}
            text={t.name}
            disabled={!t.total}
            on={() => {
              show(false)
              launch(t.id)
            }}
          />
        ))}
      </Sheet>
      <Sheet open={!!menu.id} close={() => select({})} title={menu.name}>
        <Btn
          text="Edit"
          on={() => {
            select({})
            go('Template', { id: menu.id })
          }}
        />
        <Btn
          text="Duplicate"
          on={() => {
            duplicate(menu)
            select({})
          }}
        />
        <Btn
          text="Delete"
          danger
          on={() => {
            select({})
            removeTemplate(menu.id)
          }}
        />
      </Sheet>
    </Page>
  )
}
function ExerciseBlock({
  x,
  list,
  past,
  open,
}: {
  x: Row
  list: Row[]
  past: boolean
  open: (m: Row) => void
}) {
  const c = useC(),
    sets = setsFor(x.id),
    imperial = profile().unit_system === 'imperial',
    rpe = pref('rpe') === '1'
  const prev = all(
    `SELECT * FROM sets WHERE is_completed=1 AND workout_exercise_id=(SELECT a.id FROM workout_exercises a JOIN workouts w ON w.id=a.workout_id WHERE a.exercise_id=? AND w.ended_at IS NOT NULL AND w.started_at < (SELECT started_at FROM workouts WHERE id=?) ORDER BY w.started_at DESC LIMIT 1)`,
    x.exercise_id,
    x.workout_id,
  )
  const update = (s: Row, data: Row, done = false) => {
    const completed = done
      ? !s.is_completed
      : !!s.is_completed && !checkSet({ ...s, ...data }, x.tracking_type)
    write(
      () => {
        patch('sets', s.id, {
          ...data,
          is_completed: +completed,
          completed_at: completed ? s.completed_at || Date.now() : null,
          is_pr: 0,
          pr_reason: null,
        })
        if (s.is_completed || completed) recalc(x.exercise_id)
      },
      past && !!(s.is_completed || completed),
    )
    if (completed && done) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {})
      if (!past) rest(x.rest_seconds ?? x.rest ?? +pref('rest', '90'))
      const pr = val('SELECT pr_reason FROM sets WHERE id=?', s.id)
      if (pr) toast('Personal record · ' + pr)
    }
  }
  function remove(s: Row) {
    const renumber = () =>
      setsFor(x.id).forEach((v, i) => patch('sets', v.id, { set_number: i + 1 }))
    write(() => {
      run('DELETE FROM sets WHERE id=?', s.id)
      renumber()
      recalc(x.exercise_id)
    }, past)
    toast('Set removed', () => {
      if (!val('SELECT id FROM workout_exercises WHERE id=?', x.id)) return
      write(() => {
        run(
          'UPDATE sets SET set_number=set_number+1 WHERE workout_exercise_id=? AND set_number>=?',
          x.id,
          s.set_number,
        )
        add('sets', s)
        renumber()
        recalc(x.exercise_id)
      }, past)
    })
  }
  return (
    <Card
      style={{
        paddingHorizontal: 8,
        borderLeftWidth: x.group_key ? 4 : 0,
        borderLeftColor: c.accent,
      }}
    >
      <RowBox style={{ paddingLeft: 6 }}>
        <Flex>
          {!!x.group_key && (
            <T size={12} b color={c.accent}>
              SUPERSET {list.findIndex((a) => a.group_key === x.group_key) + 1}
            </T>
          )}
          <T b size={19}>
            {x.name}
          </T>
          {!!x.notes && <T m>{x.notes}</T>}
        </Flex>
        <Btn
          icon={<Ellipsis color={c.ink} />}
          flat
          label="Exercise options"
          on={() => open({ x })}
        />
      </RowBox>
      <RowBox style={{ gap: 3 }}>
        {[
          'Set',
          'Last',
          ...fieldsFor(x.tracking_type).map((k) => labels(imperial)[k]),
          ...(rpe ? ['RPE'] : []),
          'Done',
        ].map((l, i, a) => (
          <View
            key={l}
            style={i === 0 || i === a.length - 1 ? { width: 48 } : { flex: i === 1 ? 1.3 : 1 }}
          >
            <T m size={12} center>
              {l}
            </T>
          </View>
        ))}
      </RowBox>
      {sets.map((s) => (
        <SetRow
          key={s.id}
          s={s}
          previous={prev.find((v) => v.set_number === s.set_number)}
          tracking={x.tracking_type}
          imperial={imperial}
          rpe={rpe}
          onEdit={(data) => update(s, data)}
          toggle={() => update(s, {}, true)}
          options={() => open({ x, s })}
          remove={() => remove(s)}
        />
      ))}
      <Btn text="+ Add set" on={() => write(() => appendSet(x.id, sets.at(-1)))} />
    </Card>
  )
}
export function Session() {
  useKeepAwake()
  const { params, go, nav, back } = usePage(),
    id = params.id,
    w = one('SELECT * FROM workouts WHERE id=?', id),
    past = !!w.ended_at,
    list = members(id),
    until = store((s) => s.rest),
    c = useC()
  const [menu, open] = useState<Row>({}),
    { x, s } = menu,
    close = () => open({})
  const [name, rename] = useState<string>(w.name || '')
  if (!w.id) return <Page back title="Workout closed" />
  function move(delta: number) {
    const pos = list.findIndex((a) => a.id === x.id),
      other = list[pos + delta]
    if (!other) return
    write(() => {
      patch('workout_exercises', x.id, { order_index: other.order_index })
      patch('workout_exercises', other.id, { order_index: x.order_index })
    })
    close()
  }
  function link(a: Row) {
    write(() => {
      const key = x.group_key || a.group_key || x.id
      for (const item of list)
        if (
          [x.id, a.id].includes(item.id) ||
          (item.group_key && [x.group_key, a.group_key].includes(item.group_key))
        )
          patch('workout_exercises', item.id, { group_key: key })
    })
    close()
  }
  const incomplete = val(
    'SELECT count(*) FROM sets s JOIN workout_exercises x ON x.id=s.workout_exercise_id WHERE workout_id=? AND is_completed=0',
    id,
  )
  return (
    <Page
      plain
      back
      title={past ? 'Edit workout' : 'Training'}
      action={
        <RowBox>
          {!past && <Timer start={w.started_at} />}
          <Btn
            main
            text={past ? 'Save' : 'Finish'}
            on={() => {
              if (!val('SELECT count(*) FROM performances WHERE workout_id=?', id))
                return Alert.alert('Complete a set first', 'Tap the check mark on a filled set.')
              open({ finish: true })
            }}
          />
        </RowBox>
      }
      fixed={
        <View style={{ marginHorizontal: 16, marginBottom: 8 }}>
          <Input
            label="Workout name"
            value={name}
            set={(v) => {
              rename(v)
              run('UPDATE workouts SET name=? WHERE id=?', v, id)
            }}
          />
        </View>
      }
    >
      <FlatList
        keyboardShouldPersistTaps="handled"
        data={list}
        contentContainerStyle={{ padding: 12, paddingBottom: 190, gap: 12 }}
        keyExtractor={(a) => String(a.id)}
        renderItem={({ item }) => <ExerciseBlock x={item} list={list} past={past} open={open} />}
        ListEmptyComponent={
          <Card>
            <Dumbbell color={c.accent} size={36} />
            <T b size={22}>
              Start with one movement
            </T>
            <T m>
              Select an exercise, fill a set, then tap the check mark. Tap a set number for more
              options.
            </T>
          </Card>
        }
        ListFooterComponent={
          <View style={{ gap: 14 }}>
            <Btn main text="+ Add exercise" on={() => go('Library', { workout: id })} />
            {!past && (
              <Btn
                danger
                flat
                text="Discard workout"
                on={() =>
                  ask(
                    'Discard this workout?',
                    'All its sets will be removed.',
                    () => {
                      rest(0)
                      eraseWorkout(id)
                      back()
                    },
                    'Discard',
                  )
                }
              />
            )}
          </View>
        }
      />
      {!past && !!until && (
        <View style={{ position: 'absolute', bottom: 34, left: 12, right: 12 }}>
          <RestTimer until={until} set={rest} />
        </View>
      )}
      <Sheet
        open={!!x || !!menu.finish}
        close={close}
        title={menu.finish ? 'Review workout' : s ? 'Set ' + s.set_number : x?.name || ''}
      >
        {menu.finish ? (
          <>
            <T>
              {incomplete
                ? incomplete +
                  ' incomplete sets and empty exercises will be removed. Close to keep editing.'
                : 'All sets complete. Ready to save?'}
            </T>
            <Form
              fields={[
                num('perceived_effort', 'Effort · 1 to 10', 1, 10, true, true),
                notes,
                choice('save', 'Save as template', ['No', 'Yes']),
              ]}
              defaults={w}
              submit={incomplete ? 'Remove incomplete & finish' : 'Confirm & finish'}
              save={({ save, ...v }) => {
                finish(id, v, save === 'Yes')
                if (!past) rest(0)
                close()
                if (past) back()
                else nav.replace('Summary', { id })
              }}
            />
          </>
        ) : s ? (
          <>
            {['normal', 'warmup', 'dropset', 'failure'].map((set_type) => (
              <Btn
                key={set_type}
                text={set_type}
                main={s.set_type === set_type}
                on={() => {
                  write(() => {
                    patch('sets', s.id, { set_type })
                    recalc(x.exercise_id)
                  }, past)
                  close()
                }}
              />
            ))}
          </>
        ) : x ? (
          <>
            <Form
              fields={[
                notes,
                num('rest_seconds', 'Rest in seconds · 0 to disable', 0, 3600, true, true),
              ]}
              defaults={x}
              submit="Save note & rest"
              save={(v) => {
                write(() => patch('workout_exercises', x.id, v))
                close()
              }}
            />
            <RowBox>
              <Btn text="Move up" on={() => move(-1)} />
              <Btn text="Move down" on={() => move(1)} />
            </RowBox>
            <Btn
              text="View history"
              on={() => {
                close()
                go('Exercise', { id: x.exercise_id })
              }}
            />
            <Btn
              text="Replace exercise"
              on={() =>
                ask(
                  'Replace this movement?',
                  'Its existing sets will be cleared.',
                  () => {
                    close()
                    go('Library', { workout: id, replace: x.id })
                  },
                  'Choose',
                )
              }
            />
            {list.length > 1 && <Title>Link as superset</Title>}
            {list
              .filter((a) => a.id !== x.id && (!a.group_key || a.group_key !== x.group_key))
              .map((a) => (
                <Btn key={a.id} text={a.name} on={() => link(a)} />
              ))}
            {!!x.group_key && (
              <Btn
                text="Unlink group"
                on={() => {
                  write(() =>
                    run(
                      'UPDATE workout_exercises SET group_key=NULL WHERE workout_id=? AND group_key=?',
                      id,
                      x.group_key,
                    ),
                  )
                  close()
                }}
              />
            )}
            <Btn
              danger
              text="Delete exercise"
              on={() =>
                ask('Delete exercise?', 'This removes its sets.', () => {
                  write(() => {
                    run('DELETE FROM workout_exercises WHERE id=?', x.id)
                    recalc(x.exercise_id)
                  }, past)
                  close()
                })
              }
            />
          </>
        ) : null}
      </Sheet>
    </Page>
  )
}
export function Summary() {
  const { params, go, back } = usePage(),
    id = params.id,
    w = one('SELECT * FROM workouts WHERE id=?', id),
    u = converter(),
    c = useC()
  if (!w.id) return <Page back title="Workout removed" />
  const sets = all(
      'SELECT * FROM performances WHERE workout_id=? ORDER BY workout_exercise_id,set_number',
      id,
    ),
    prs = sets.filter((s) => s.is_pr),
    list = members(id)
  const stats = [
    clock(Math.floor((w.ended_at - w.started_at) / 1000)),
    u('kg').fmt(sets.reduce((a, s) => a + s.volume, 0)) + ' volume',
    sets.length + ' sets',
    sets.reduce((a, s) => a + (s.reps || 0), 0) + ' reps',
    list.length + ' exercises',
    prs.length + ' records',
  ]
  return (
    <Page
      back
      title="Session summary"
      action={<Btn text="Edit" on={() => go('Session', { id })} />}
    >
      <Card>
        <T m>{w.date}</T>
        <T size={28} b>
          {w.name}
        </T>
        <T b color={c.accent}>
          {stats.join('  ·  ')}
        </T>
        {!!w.perceived_effort && <T>Effort {w.perceived_effort}/10</T>}
        {!!w.notes && <T>{w.notes}</T>}
      </Card>
      <Btn
        main
        text="Share summary"
        on={() =>
          Share.share({
            message: [
              w.name + ' · ' + w.date,
              stats.join(' · '),
              ...list.map(
                (x) =>
                  x.name +
                  ' — ' +
                  sets
                    .filter((s) => s.workout_exercise_id === x.id)
                    .map((s) => pretty(s, u))
                    .join(', '),
              ),
              'FitTrack',
            ].join('\n'),
          })
        }
      />
      {list.map((x) => (
        <Card key={x.id}>
          <T b size={18}>
            {x.name}
          </T>
          {!!x.notes && <T m>{x.notes}</T>}
          {sets
            .filter((s) => s.workout_exercise_id === x.id)
            .map((s) => (
              <View key={s.id}>
                <T>
                  {s.set_number} · {pretty(s, u)}
                  {s.set_type !== 'normal' ? ' · ' + s.set_type : ''}
                  {s.rpe ? ' · RPE ' + s.rpe : ''}
                </T>
                {!!s.is_pr && (
                  <T size={14} b color={c.other}>
                    ★ {s.pr_reason}
                  </T>
                )}
              </View>
            ))}
        </Card>
      ))}
      <Btn
        danger
        flat
        text="Delete workout"
        on={() =>
          ask('Delete workout?', 'Your records and goals will be recalculated.', () => {
            eraseWorkout(id)
            back()
          })
        }
      />
    </Page>
  )
}
