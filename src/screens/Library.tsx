import { useState, useMemo } from 'react'
import { FlatList, View } from 'react-native'
import { Star, SlidersHorizontal } from '../icons'
import {
  Page,
  Card,
  T,
  Title,
  Btn,
  Input,
  RowBox,
  Flex,
  Link,
  Sheet,
  Form,
  choice,
  num,
  field,
  Chips,
  Range,
  Chart,
  ask,
  useC,
  usePage,
} from '../components/ui'
import { one, all, run, write, patch, add, recalc, converter, type Row } from '../db'
import { records, epley, since, clock, type Performance, type Point } from '../services/math'
import { appendSet, pretty } from '../services/training'
export const selection: { pick?: (x: Row) => void } = {}
const categories = ['strength', 'bodyweight', 'cardio', 'flexibility'],
  tracking = ['weight_reps', 'reps_only', 'duration', 'distance_duration']
function Editor({ item, close }: { item?: Row; close: () => void }) {
  return (
    <Form
      fields={[
        field('name', 'Exercise name'),
        choice('category', 'Category', categories),
        field('primary_muscle', 'Primary muscle'),
        field('secondary_muscles', 'Secondary muscles', true),
        field('equipment', 'Equipment'),
        ...(!item ? [choice('tracking_type', 'Track', tracking)] : []),
        { ...field('instructions', 'Instructions'), multi: true },
        num('rest_seconds', 'Rest seconds', 0, 3600, true, true),
      ]}
      defaults={item}
      save={(v) => {
        write(() =>
          item ? patch('exercises', item.id, v) : add('exercises', { ...v, is_custom: 1 }),
        )
        close()
      }}
    />
  )
}
export function Library() {
  const { go, params, back, rev } = usePage(),
    c = useC()
  const [query, search] = useState(''),
    [filter, set] = useState<Row>({}),
    [modal, show] = useState('')
  const data = useMemo(
    () =>
      all(
        'SELECT e.*,a.recent FROM exercises e LEFT JOIN (SELECT x.exercise_id,max(w.started_at) recent FROM workout_exercises x JOIN workouts w ON x.workout_id=w.id WHERE w.ended_at IS NOT NULL GROUP BY exercise_id) a ON a.exercise_id=e.id ORDER BY a.recent DESC,e.is_favorite DESC,e.name',
      ),
    [rev],
  )
  const rows = data.filter(
    (r) =>
      r.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      Object.keys(filter).every((k) => !filter[k] || filter[k] === 'All' || filter[k] === r[k]) &&
      (!r.is_archived || filter.is_archived),
  )
  function choose(r: Row) {
    if (params.picking) {
      selection.pick?.(r)
      selection.pick = undefined
      back()
      return
    }
    if (!params.workout) return go('Exercise', { id: r.id })
    write(() => {
      let xid = params.replace
      if (xid) {
        const old = one('SELECT * FROM workout_exercises WHERE id=?', xid)
        run('DELETE FROM sets WHERE workout_exercise_id=?', xid)
        patch('workout_exercises', xid, { exercise_id: r.id, notes: null, rest_seconds: null })
        recalc(old.exercise_id)
      } else
        xid = add('workout_exercises', {
          exercise_id: r.id,
          workout_id: params.workout,
          order_index: one(
            'SELECT coalesce(max(order_index),-1)+1 pos FROM workout_exercises WHERE workout_id=?',
            params.workout,
          ).pos,
        })
      appendSet(xid)
    }, true)
    back()
  }
  return (
    <Page back plain title="Exercises" action={<Btn text="+ New" on={() => show('new')} />}>
      <View style={{ paddingHorizontal: 16, gap: 10, paddingBottom: 8 }}>
        <RowBox>
          <Flex>
            <Input label="Find an exercise" value={query} set={search} />
          </Flex>
          <Btn
            label="Filters"
            icon={<SlidersHorizontal color={c.accent} />}
            on={() => show('filters')}
          />
        </RowBox>
        <RowBox>
          <Btn
            text="Favorites"
            main={!!filter.is_favorite}
            on={() => set({ ...filter, is_favorite: filter.is_favorite ? 0 : 1 })}
          />
          <T m size={13}>
            {rows.length} · Recent first
          </T>
          <Btn
            text="Reset"
            flat
            on={() => {
              set({})
              search('')
            }}
          />
        </RowBox>
      </View>
      <FlatList
        data={rows}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 90 }}
        keyExtractor={(r) => String(r.id)}
        ListEmptyComponent={<T m>No matches. Reset the filters or create an exercise.</T>}
        renderItem={({ item: r }) => (
          <RowBox style={{ borderBottomColor: c.line, borderBottomWidth: 1 }}>
            <Flex>
              <Link
                title={r.name}
                sub={r.primary_muscle + ' · ' + r.equipment}
                on={() => choose(r)}
                right={<></>}
              />
            </Flex>
            <Btn
              flat
              label={'Favorite ' + r.name}
              icon={<Star color={c.accent} fill={r.is_favorite ? c.accent : 'transparent'} />}
              on={() => write(() => patch('exercises', r.id, { is_favorite: +!r.is_favorite }))}
            />
          </RowBox>
        )}
      />
      <Sheet
        open={!!modal}
        title={modal === 'new' ? 'Custom exercise' : 'Filters'}
        close={() => show('')}
      >
        {modal === 'new' ? (
          <Editor
            close={() => {
              set({})
              search('')
              show('')
            }}
          />
        ) : (
          <>
            {['category', 'primary_muscle', 'equipment'].map((k) => (
              <View key={k} style={{ gap: 6 }}>
                <T b>{k.replace('_', ' ')}</T>
                <Chips
                  items={['All', ...new Set<string>(data.map((r) => r[k]))]}
                  value={filter[k] || 'All'}
                  set={(s) => set({ ...filter, [k]: s })}
                />
              </View>
            ))}
            {!params.picking && !params.workout && (
              <Btn
                main={!!filter.is_archived}
                text="Archived"
                on={() => set({ ...filter, is_archived: +!filter.is_archived })}
              />
            )}
            <Btn main text="Apply filters" on={() => show('')} />
          </>
        )}
      </Sheet>
    </Page>
  )
}
export function Exercise() {
  const { params, go, back, rev } = usePage(),
    id = params.id,
    u = converter(),
    [edit, show] = useState(false),
    [range, set] = useState('3M')
  const e = one('SELECT * FROM exercises WHERE id=?', id),
    sets = useMemo(
      () =>
        all<Performance & Row>(
          'SELECT * FROM performances WHERE ended_at IS NOT NULL AND exercise_id=? ORDER BY started_at,workout_id,completed_at,id',
          id,
        ),
      [id, rev],
    ),
    pr = records(sets)
  const groups = new Map<string, Row[]>(),
    from = since(range)
  for (const s of sets)
    if (s.date >= from) {
      if (!groups.has(s.date)) groups.set(s.date, [])
      groups.get(s.date)!.push(s)
    }
  const strength = e.tracking_type === 'weight_reps',
    dist = e.tracking_type === 'distance_duration'
  const points = (fn: (r: Row) => number): Point[] =>
    [...groups].map(([date, list]) => ({
      date,
      value: Math.max(0, ...list.filter((s) => s.set_type !== 'warmup').map(fn)),
    }))
  return (
    <Page back title="Exercise" plain>
      <FlatList
        data={[...groups].reverse()}
        keyExtractor={(r) => r[0]}
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 100 }}
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            <T size={28} b>
              {e.name}
            </T>
            <T m>
              {[e.primary_muscle, e.secondary_muscles, e.equipment].filter(Boolean).join(' · ')}
            </T>
            <Card>
              <T>{e.instructions}</T>
              {e.is_custom ? (
                <RowBox>
                  <Btn text="Edit" on={() => show(true)} />
                  <Btn
                    text={e.is_archived ? 'Restore' : 'Archive'}
                    on={() =>
                      ask(
                        'Change library visibility?',
                        'Your history is kept.',
                        () => {
                          write(() => patch('exercises', id, { is_archived: +!e.is_archived }))
                          back()
                        },
                        'Confirm',
                      )
                    }
                  />
                </RowBox>
              ) : (
                <Form
                  fields={[
                    num('rest_seconds', 'Rest seconds · blank uses global', 0, 3600, true, true),
                  ]}
                  defaults={e}
                  save={(v) => write(() => patch('exercises', id, v))}
                  submit="Set rest time"
                />
              )}
            </Card>
            <Card>
              <T b>Lifetime records</T>
              {strength && (
                <T>
                  Heaviest {u('kg').fmt(pr.heavy)} · Estimated 1RM {u('kg').fmt(pr.max)} · Session
                  volume {u('kg').fmt(pr.bestVolume)}
                </T>
              )}
              <T>
                {pr.longest ? 'Duration ' + clock(pr.longest) : 'Most reps ' + pr.reps}
                {dist ? ' · ' + u('km').fmt(pr.farthest / 1000) : ''}
              </T>
            </Card>
            <Range value={range} set={set} />
            <Card>
              <Chart
                label={
                  strength
                    ? 'Estimated 1RM'
                    : dist
                      ? 'Distance'
                      : e.tracking_type === 'duration'
                        ? 'Seconds'
                        : 'Reps'
                }
                points={points((s) =>
                  strength
                    ? u('kg').display(epley(s.weight_kg, s.reps))
                    : dist
                      ? u('km').display(s.distance_m / 1000)
                      : s.duration_seconds || s.reps,
                )}
                other={strength ? points((s) => u('kg').display(s.weight_kg)) : undefined}
                second="Max load"
                unit={strength ? u('kg').label : dist ? u('km').label : ''}
              />
            </Card>
            <Title>History</Title>
          </View>
        }
        ListEmptyComponent={<T m>Complete a workout or widen the range to see sets.</T>}
        renderItem={({ item: [d, list] }) => (
          <Card>
            <T b>{d}</T>
            {list.map((s) => (
              <Link
                key={s.id}
                title={pretty(s, u)}
                sub={s.pr_reason || s.set_type}
                on={() => go('Summary', { id: s.workout_id })}
              />
            ))}
          </Card>
        )}
      />
      <Sheet open={edit} close={() => show(false)} title="Edit exercise">
        <Editor item={e} close={() => show(false)} />
      </Sheet>
    </Page>
  )
}
