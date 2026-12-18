import { useState } from 'react'

import { parseISO, differenceInYears, format } from 'date-fns'
import { Star } from '../icons'
import {
  Page,
  T,
  Title,
  Btn,
  Card,
  Link,
  RowBox,
  Flex,
  Bar,
  Day,
  Form,
  num,
  field,
  notes,
  choice,
  Chips,
  Sheet,
  Range,
  Chart,
  Donut,
  dayField,
  Input,
  useC,
  usePage,
  ask,
} from '../components/ui'
import {
  all,
  one,
  add,
  run,
  val,
  patch,
  write,
  profile,
  pref,
  converter,
  latestWeight,
  toast,
  type Row,
} from '../db'
import { date, shift, round, energy, sleepHours, since, clock } from '../services/math'
export const meals = ['breakfast', 'lunch', 'dinner', 'snack']
export const nutrients = ['calories', 'protein_g', 'carbs_g', 'fat_g']
export function targets() {
  const p = profile(),
    weight = latestWeight()
  const computed = weight
    ? energy(
        weight,
        p.height_cm,
        differenceInYears(new Date(), parseISO(p.date_of_birth)),
        p.gender,
        p.activity_level,
        p.primary_goal,
      )
    : null
  const kcal = Number(pref('calories')) || computed?.kcal || 2000,
    protein = Number(pref('protein')) || computed?.protein || 100,
    fat = Number(pref('fat')) || Math.round((kcal * 0.3) / 9)
  return {
    computed,
    kcal,
    protein,
    fat,
    carbs: Number(pref('carbs')) || Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4)),
    water: Number(pref('water')) || 3000,
  }
}
export function totals(d: string) {
  return one(
    'SELECT coalesce(sum(calories),0) kcal,coalesce(sum(protein_g),0) protein,coalesce(sum(carbs_g),0) carbs,coalesce(sum(fat_g),0) fat FROM food_entries WHERE date=?',
    d,
  )
}
export const water = (d: string) =>
  Number(val('SELECT sum(amount_ml) FROM water_logs WHERE date=?', d) || 0)
export function Water({ d, full = false }: { d: string; full?: boolean }) {
  const [modal, show] = useState(false),
    u = converter()('ml'),
    litres = converter()('L'),
    target = targets().water,
    logs = full ? all('SELECT * FROM water_logs WHERE date=? ORDER BY id DESC', d) : []
  function log(amount_ml: number) {
    let id = 0
    write(() => {
      id = add('water_logs', { date: d, amount_ml, logged_at: Date.now() })
    })
    toast('Added ' + u.fmt(amount_ml), () =>
      write(() => run('DELETE FROM water_logs WHERE id=?', id)),
    )
  }
  return (
    <Card>
      <Bar
        label="Water"
        value={litres.display(water(d) / 1000)}
        max={litres.display(target / 1000)}
        unit={litres.label}
        digits={2}
      />
      <RowBox>
        {[250, 500].map((n) => (
          <Btn key={n} style={{ flex: 1 }} text={'+' + u.fmt(n)} on={() => log(n)} />
        ))}
        <Btn text="+" label="Custom amount" on={() => show(true)} />
      </RowBox>
      {full &&
        logs.map((r) => (
          <RowBox key={r.id}>
            <T>
              {format(new Date(r.logged_at), 'HH:mm')} · {u.fmt(r.amount_ml)}
            </T>
            <Btn
              text="Remove"
              flat
              danger
              on={() =>
                ask('Remove drink?', 'This changes your daily total.', () =>
                  write(() => run('DELETE FROM water_logs WHERE id=?', r.id)),
                )
              }
            />
          </RowBox>
        ))}
      <Sheet open={modal} close={() => show(false)} title="Add water">
        <Form
          fields={[num('amount', 'Amount · ' + u.label, 0.1, round(u.display(5000)))]}
          save={(v) => {
            log(u.store(v.amount))
            show(false)
          }}
        />
      </Sheet>
    </Card>
  )
}
function foodData(f: Row, q: number) {
  const ratio = q / f.serving_size
  return {
    name: f.name,
    quantity: q,
    serving_unit: f.serving_unit,
    ...Object.fromEntries(nutrients.map((k) => [k, round(f[k] * ratio, 3)])),
  }
}
export function Nutrition() {
  const { go } = usePage(),
    c = useC(),
    [d, day] = useState(date()),
    [tab, show] = useState(''),
    [meal, select] = useState('breakfast'),
    [food, pick] = useState<Row | null>(null),
    [fav, filter] = useState(false),
    [q, search] = useState('')
  const entries = all('SELECT * FROM food_entries WHERE date=? ORDER BY id', d),
    foods = all('SELECT * FROM saved_foods ORDER BY is_favorite DESC,name').filter(
      (f) => (!fav || f.is_favorite) && f.name.toLowerCase().includes(q.toLowerCase()),
    )
  const t = targets(),
    a = totals(d),
    week = Array.from({ length: 7 }, (_, i) => shift(d, i - 6)),
    u = converter()('L')
  const close = () => {
    show('')
    pick(null)
  }
  function log(data: Row, save = false) {
    write(() => {
      add('food_entries', { ...data, date: d, meal_type: meal })
      if (save) {
        const { quantity, ...rest } = data
        add('saved_foods', { ...rest, serving_size: quantity })
      }
    })
    close()
  }
  return (
    <Page back title="Nutrition" action={<Btn text="Targets" on={() => go('Settings')} />}>
      <Day value={d} set={day} />
      <Card>
        <Bar label="Calories" value={a.kcal} max={t.kcal} unit="kcal" />
        <Donut
          items={[
            ['Protein kcal', a.protein * 4],
            ['Carb kcal', a.carbs * 4],
            ['Fat kcal', a.fat * 9],
          ]}
        />
        {(['protein', 'carbs', 'fat'] as const).map((k) => (
          <Bar key={k} label={k} value={a[k]} max={t[k]} unit="g" />
        ))}
      </Card>
      {meals.map((m) => {
        const rows = entries.filter((r) => r.meal_type === m)
        return (
          <Card key={m}>
            <RowBox>
              <Flex>
                <T b size={19}>
                  {m[0].toUpperCase() + m.slice(1)}
                </T>
                <T m>{round(rows.reduce((n, r) => n + r.calories, 0))} kcal</T>
              </Flex>
              <Btn
                text="+ Add"
                on={() => {
                  select(m)
                  show('Manual')
                }}
              />
            </RowBox>
            {rows.map((r) => (
              <Link
                key={r.id}
                title={r.name + ' · ' + round(r.calories) + ' kcal'}
                sub={
                  r.quantity +
                  ' ' +
                  r.serving_unit +
                  ' · P ' +
                  round(r.protein_g) +
                  ' · C ' +
                  round(r.carbs_g) +
                  ' · F ' +
                  round(r.fat_g) +
                  ' g'
                }
                on={() =>
                  ask('Remove ' + r.name + '?', 'Saved foods are kept.', () =>
                    write(() => run('DELETE FROM food_entries WHERE id=?', r.id)),
                  )
                }
              />
            ))}
          </Card>
        )
      })}
      <Water d={d} full />
      <Title>Last 7 days</Title>
      <Card>
        <Chart
          label="Calories"
          points={week.map((date) => ({ date, value: totals(date).kcal }))}
          other={week.map((date) => ({ date, value: t.kcal }))}
          second="Daily target"
        />
        <Chart
          label="Water"
          unit={u.label}
          points={week.map((date) => ({ date, value: u.display(water(date) / 1000) }))}
        />
      </Card>
      <Sheet open={!!tab} title={'Add to ' + meal} close={close}>
        <Chips
          items={['Manual', 'Saved', 'Quick', 'Copy']}
          value={tab}
          set={(s) => {
            pick(null)
            show(s)
          }}
        />
        {tab === 'Manual' && (
          <>
            <T m>Enter nutrition totals for the full quantity below.</T>
            <Form
              fields={[
                field('name', 'Food'),
                num('quantity', 'Quantity', 0.01, 100000),
                field('serving_unit', 'Unit'),
                num('calories', 'Calories · kcal', 0, 50000),
                ...nutrients.slice(1).map((k) => num(k, k.replace('_', ' · '), 0, 5000)),
                choice('save', 'Save for later', ['Yes', 'No']),
              ]}
              defaults={{
                quantity: 1,
                serving_unit: 'serving',
                protein_g: 0,
                carbs_g: 0,
                fat_g: 0,
              }}
              submit="Log food"
              save={({ save, ...v }) => log(v, save === 'Yes')}
            />
          </>
        )}
        {tab === 'Saved' &&
          (food ? (
            <Form
              fields={[num('q', 'Quantity · ' + food.serving_unit, 0.01, 100000)]}
              defaults={{ q: food.serving_size }}
              submit={'Log ' + food.name}
              save={(v) => log(foodData(food, v.q))}
            >
              <Btn flat text="Choose another" on={() => pick(null)} />
            </Form>
          ) : (
            <>
              <Input label="Search saved foods" value={q} set={search} />
              <Btn text="Favorites" main={fav} on={() => filter(!fav)} />
              {!foods.length && <T m>Save a food in Manual or change your filter.</T>}
              {foods.map((f) => (
                <RowBox key={f.id}>
                  <Flex>
                    <Link
                      title={f.name}
                      sub={f.calories + ' kcal per ' + f.serving_size + ' ' + f.serving_unit}
                      on={() => pick(f)}
                    />
                  </Flex>
                  <Btn
                    label="Toggle favorite"
                    icon={<Star color={c.accent} fill={f.is_favorite ? c.accent : 'transparent'} />}
                    on={() =>
                      write(() => patch('saved_foods', f.id, { is_favorite: +!f.is_favorite }))
                    }
                  />
                  <Btn
                    danger
                    text="×"
                    label="Remove saved food"
                    on={() =>
                      ask('Remove saved food?', 'Past meals stay in your log.', () =>
                        write(() => run('DELETE FROM saved_foods WHERE id=?', f.id)),
                      )
                    }
                  />
                </RowBox>
              ))}
            </>
          ))}
        {tab === 'Quick' && (
          <Form
            fields={[num('calories', 'Calories · kcal', 1, 50000)]}
            submit="Log calories"
            save={(v) => log({ ...v, name: 'Quick calories', quantity: 1, serving_unit: 'entry' })}
          />
        )}
        {tab === 'Copy' && (
          <Form
            fields={[dayField(), choice('from', 'Meal', meals)]}
            defaults={{ date: shift(d, -1), from: meal }}
            submit="Copy meal"
            save={(v) => {
              if (v.date >= d) throw Error('Pick an earlier day.')
              const rows = all(
                'SELECT * FROM food_entries WHERE date=? AND meal_type=?',
                v.date,
                v.from,
              )
              if (!rows.length) throw Error('No entries for this meal.')
              write(() =>
                rows.forEach(({ id, ...r }) =>
                  add('food_entries', { ...r, date: d, meal_type: meal }),
                ),
              )
              close()
            }}
          />
        )}
      </Sheet>
    </Page>
  )
}
const feelings = ['energy_level', 'soreness_level', 'mood', 'stress_level']
const faces = ['😞 1', '🙁 2', '😐 3', '🙂 4', '😁 5']
export function Recovery() {
  usePage()
  const [d, day] = useState(date()),
    [tab, show] = useState(''),
    [range, set] = useState('1M')
  const r = one('SELECT * FROM recovery_logs WHERE date=?', d),
    s = one('SELECT * FROM sleep_logs WHERE date=?', d)
  const sleep = all(
      'SELECT s.*,r.energy_level energy FROM sleep_logs s LEFT JOIN recovery_logs r ON r.date=s.date ORDER BY s.date',
    ),
    matched = sleep.filter((a) => a.energy != null),
    hours = (r: Row) => sleepHours(r.sleep_start, r.sleep_end),
    pts = sleep.filter((a) => a.date >= since(range)),
    paired = pts.filter((r) => r.energy != null)
  const long = matched.filter((a) => hours(a) >= 7),
    short = matched.filter((a) => hours(a) < 7),
    avg = (arr: Row[]) => round(arr.reduce((n, a) => n + a.energy, 0) / arr.length)
  const time = (v: number, otherwise: string) => (v ? format(new Date(v), 'HH:mm') : otherwise)
  return (
    <Page back title="Recovery">
      <Day value={d} set={day} />
      <Card>
        <Title action={s.id ? 'Edit' : '+ Log'} on={() => show('Sleep')}>
          Sleep
        </Title>
        {s.id ? (
          <>
            <T b size={28}>
              {clock((s.sleep_end - s.sleep_start) / 1000)} hrs
            </T>
            <T>
              {time(s.sleep_start, '')} – {time(s.sleep_end, '')} · Quality {s.quality}/5
            </T>
            {!!s.notes && <T m>{s.notes}</T>}
          </>
        ) : (
          <T m>Log last night under the day you woke up.</T>
        )}
      </Card>
      <Card>
        <Title action={r.id ? 'Edit' : '+ Log'} on={() => show('Check-in')}>
          Daily check-in
        </Title>
        {r.id ? (
          <>
            {feelings.map((k) => (
              <RowBox key={k}>
                <T>{k.replace('_level', '')}</T>
                <T b>{r[k]}/5</T>
              </RowBox>
            ))}
            {!!r.notes && <T m>{r.notes}</T>}
          </>
        ) : (
          <T m>How are you feeling today?</T>
        )}
      </Card>
      <Range value={range} set={set} />
      <Card>
        <Chart points={pts.map((a) => ({ date: a.date, value: hours(a) }))} label="Sleep hours" />
        <Chart
          points={paired.map((a) => ({ date: a.date, value: hours(a) }))}
          other={paired.map((a) => ({ date: a.date, value: a.energy }))}
          label="Hours before wake-up"
          second="Wake-day energy / 5"
          empty="Add sleep and energy for the same wake date."
        />
      </Card>
      {matched.length >= 14 && long.length >= 3 && short.length >= 3 && (
        <Card>
          <T b>Sleep & energy · {matched.length} paired days</T>
          <T>
            Your average energy was {avg(long)}/5 after at least 7 hours and {avg(short)}/5 after
            shorter nights.
          </T>
        </Card>
      )}
      <Sheet open={!!tab} title={tab} close={() => show('')}>
        {tab === 'Sleep' ? (
          <Form
            fields={[
              { k: 'bed', l: 'Bedtime', time: true },
              { k: 'wake', l: 'Wake time', time: true },
              choice('quality', 'Quality', ['1', '2', '3', '4', '5']),
              notes,
            ]}
            defaults={{
              bed: time(s.sleep_start, '23:00'),
              wake: time(s.sleep_end, '07:00'),
              quality: s.quality || 3,
              notes: s.notes,
            }}
            save={({ bed, wake, quality, notes }) => {
              const sleep_start = parseISO((bed > wake ? shift(d, -1) : d) + 'T' + bed).getTime(),
                sleep_end = parseISO(d + 'T' + wake).getTime()
              if (sleep_start >= sleep_end || sleep_end > Date.now())
                throw Error('Check the times. Wake time must be in the past.')
              const v = { sleep_start, sleep_end, quality: +quality, notes, date: d }
              write(() => (s.id ? patch('sleep_logs', s.id, v) : add('sleep_logs', v)))
              show('')
            }}
          />
        ) : (
          <Form
            fields={[
              ...feelings.map((k) =>
                choice(
                  k,
                  k.replace('_level', '') + ' · 1 low to 5 high',
                  ['soreness_level', 'stress_level'].includes(k)
                    ? faces.map((_, i) => faces[4 - i].split(' ')[0] + ' ' + (i + 1))
                    : faces,
                ),
              ),
              notes,
            ]}
            defaults={{
              notes: r.notes,
              ...Object.fromEntries(
                feelings.map((k) => [
                  k,
                  (['soreness_level', 'stress_level'].includes(k)
                    ? faces[5 - (r[k] || 3)]
                    : faces[(r[k] || 3) - 1]
                  ).split(' ')[0] +
                    ' ' +
                    (r[k] || 3),
                ]),
              ),
            }}
            save={(v) => {
              feelings.forEach((k) => (v[k] = Number(v[k].slice(-1))))
              write(() =>
                r.id ? patch('recovery_logs', r.id, v) : add('recovery_logs', { ...v, date: d }),
              )
              show('')
            }}
          />
        )}
      </Sheet>
    </Page>
  )
}
