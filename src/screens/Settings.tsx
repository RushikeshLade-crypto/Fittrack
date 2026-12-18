import { useState, useEffect } from 'react'
import { View } from 'react-native'
import * as Auth from 'expo-local-authentication'
import {
  Page,
  Title,
  T,
  Card,
  Link,
  Btn,
  Form,
  Sheet,
  Chips,
  RowBox,
  choice,
  num,
  field,
  dayField,
  usePage,
  ask,
} from '../components/ui'
import {
  all,
  add,
  patch,
  run,
  write,
  profile,
  pref,
  setPref,
  converter,
  toast,
  fail,
  type Row,
} from '../db'
import { date, measure, round } from '../services/math'
import { permission, syncReminders } from '../services/alerts'
import { exportData, importData, wipe } from '../services/backup'
import { targets } from './Daily'
import { days } from './Planner'
const goalFields = [
  choice('primary_goal', 'Primary goal', [
    'Build muscle',
    'Lose fat',
    'Improve endurance',
    'Stay active',
  ]),
  num('weekly_target', 'Weekly workouts', 1, 7, false, true),
]
function ProfileForm({ p = {}, save }: { p?: Row; save: (v: Row) => void }) {
  const [draft, update] = useState<Row>({}),
    [system, select] = useState(p.unit_system || 'metric'),
    m = measure('cm', system === 'imperial')
  return (
    <>
      <T b>Display units</T>
      <Chips value={system} items={['metric', 'imperial']} set={select} />
      <Form
        fields={[
          field('name', 'Name'),
          dayField('date_of_birth', 'Date of birth'),
          choice('gender', 'Gender · optional', ['Unspecified', 'Male', 'Female']),
          num('height', 'Height · ' + m.label, round(m.display(60), 1), round(m.display(260), 1)),
        ]}
        defaults={{ ...p, ...draft, height: p.height_cm ? round(m.display(p.height_cm), 2) : null }}
        watchChange={(k, v) => {
          if (k !== 'height') update((old) => ({ ...old, [k]: v }))
        }}
        submit={p.id ? 'Save profile' : 'Continue'}
        key={system}
        save={({ height, ...v }) => {
          if (v.date_of_birth >= date()) throw Error('Enter a date of birth before today.')
          save({ ...v, height_cm: round(m.store(height), 2), unit_system: system })
        }}
      />
    </>
  )
}
export function Onboarding() {
  const [step, next] = useState(1),
    [data, set] = useState<Row>({ primary_goal: 'Stay active', weekly_target: 3 })
  const w = measure('kg', data.unit_system === 'imperial')
  function done() {
    const { weight, target, ...p } = data
    write(() => {
      add('user_profile', { id: 1, ...p })
      if (weight) add('body_metrics', { date: date(), weight_kg: weight })
      if (weight && target && weight !== target)
        add('goals', {
          type: 'body_weight',
          title: 'Goal weight',
          unit: 'kg',
          target_value: target,
          start_value: weight,
          current_value: weight,
        })
    }, true)
  }
  return (
    <Page title="FitTrack" kicker={'Welcome  /  ' + step + ' of 4'}>
      <Card>
        <T size={27} b>
          {
            [
              '',
              'Let’s set up your log',
              'Where are you starting?',
              'What’s your focus?',
              'A little reminder',
            ][step]
          }
        </T>
        {step === 1 && (
          <>
            <T m>Your log is private and stored on this device.</T>
            <ProfileForm
              save={(v) => {
                set({ ...data, ...v })
                next(2)
              }}
            />
          </>
        )}
        {step === 2 && (
          <Form
            fields={[
              num(
                'weight',
                'Current weight · ' + w.label,
                round(w.display(20), 2),
                round(w.display(400), 2),
              ),
              num(
                'target',
                'Goal weight · ' + w.label,
                round(w.display(20), 2),
                round(w.display(400), 2),
                true,
              ),
            ]}
            submit="Continue"
            save={(v) => {
              set({
                ...data,
                weight: round(w.store(v.weight), 2),
                target: v.target ? round(w.store(v.target), 2) : null,
              })
              next(3)
            }}
          />
        )}
        {step === 3 && (
          <Form
            fields={goalFields}
            defaults={data}
            submit="Continue"
            save={(v) => {
              set({ ...data, ...v })
              next(4)
            }}
          />
        )}
        {step === 4 && (
          <>
            <T>
              Allow local alerts for rest timers and the reminders you choose. No account is needed.
            </T>
            <Btn
              main
              text="Enable notifications"
              on={async () => {
                await permission()
                done()
              }}
            />
            <Btn text="Maybe later" on={done} />
          </>
        )}
        {(step === 2 || step === 3) && <Btn text="Skip" flat on={() => next(step + 1)} />}
      </Card>
    </Page>
  )
}
export function Settings() {
  const { go } = usePage(),
    [open, show] = useState(''),
    p = profile(),
    t = targets(),
    u = converter()('ml'),
    b = t.computed,
    lock = pref('lock') === '1',
    close = () => show('')
  const levels = [
    '1.2 · Sedentary',
    '1.375 · Light',
    '1.55 · Moderate',
    '1.725 · Very active',
    '1.9 · Extra active',
  ]
  function savePrefs(data: Row) {
    write(() => Object.entries(data).forEach(([k, v]) => setPref(k, v ?? '')), true)
    close()
    toast('Preferences saved')
  }
  return (
    <Page back title="Settings">
      <Card>
        <Link
          title={p.name}
          sub={p.unit_system + ' · ' + p.primary_goal}
          on={() => show('Profile')}
        />
        <Link
          title="Training & appearance"
          sub={p.theme + ' · ' + pref('rest', '90') + ' s rest'}
          on={() => show('Preferences')}
        />
        <Link
          title="Nutrition & water targets"
          sub={t.kcal + ' kcal · ' + t.protein + ' g protein'}
          on={() => show('Targets')}
        />
        <Link title="Reminders" on={() => go('Reminders')} />
      </Card>
      <Title>Privacy & data</Title>
      <Card>
        <Btn
          text={lock ? 'Disable app lock' : 'Enable biometric app lock'}
          on={async () => {
            if (!lock && !(await Auth.isEnrolledAsync()))
              throw Error('Set up fingerprint or face authentication on your device first.')
            if (
              (await Auth.authenticateAsync({ promptMessage: 'Confirm app lock change' })).success
            )
              savePrefs({ lock: lock ? 0 : 1 })
          }}
        />
        <T m>
          Exports contain private, unencrypted data. JSON includes photos. Share only with a
          destination you trust.
        </T>
        <Btn text="Export JSON backup" on={() => exportData('json')} />
        <Btn text="Share workouts CSV" on={() => exportData('csv')} />
        <Btn text="Restore JSON backup" on={importData} />
        <Btn
          text="Delete all data"
          danger
          flat
          on={() =>
            ask(
              'Erase your log?',
              'This includes all photos and preferences.',
              () =>
                ask(
                  'Permanently delete everything?',
                  'This cannot be undone.',
                  wipe,
                  'Erase everything',
                ),
              'Continue',
            )
          }
        />
      </Card>
      <Btn flat text="About FitTrack" on={() => show('About')} />
      <Sheet title={open} open={!!open} close={close}>
        {open === 'Profile' && (
          <ProfileForm
            p={p}
            save={(v) => {
              write(() => patch('user_profile', 1, v))
              close()
            }}
          />
        )}
        {open === 'Preferences' && (
          <Form
            fields={[
              choice('theme', 'Theme', ['system', 'light', 'dark']),
              ...goalFields,
              num('rest', 'Default rest seconds', 0, 3600, false, true),
              choice('rpe', 'Show set RPE', ['On', 'Off']),
              choice('week', 'Week starts', ['Mon', 'Sun']),
            ]}
            defaults={{
              ...p,
              rest: pref('rest', '90'),
              rpe: pref('rpe') === '1' ? 'On' : 'Off',
              week: pref('week', 'Mon'),
            }}
            save={({ theme, weekly_target, primary_goal, rpe, rest, week }) => {
              write(() => {
                patch('user_profile', 1, { theme, weekly_target, primary_goal })
                setPref('week', week)
                setPref('rest', rest)
                setPref('rpe', +(rpe === 'On'))
              }, true)
              close()
            }}
          />
        )}
        {open === 'Targets' && (
          <>
            <T b>Automatic estimate</T>
            <T>
              {b
                ? 'Mifflin–St Jeor · BMR ' +
                  round(b.bmr) +
                  ' × ' +
                  p.activity_level +
                  ' = ' +
                  round(b.tdee) +
                  ' kcal. Goal adjustment ' +
                  b.adjust +
                  ' → ' +
                  b.kcal +
                  ' kcal. Protein ' +
                  b.protein +
                  ' g (1.8 g/kg).'
                : 'Log your weight to calculate targets. Until then defaults are 2,000 kcal and 100 g protein.'}
            </T>
            {p.gender === 'Unspecified' && (
              <T m>
                Without a sex selection, the estimate uses the midpoint of both formula constants.
              </T>
            )}
            <T m>
              Leave overrides empty to recalculate from your profile. These estimates are for
              general adult fitness.
            </T>
            <Form
              fields={[
                choice('activity', 'Activity multiplier', levels),
                ...['calories', 'protein', 'carbs', 'fat'].map((k) =>
                  num(k, k + ' override · ' + (k === 'calories' ? 'kcal' : 'g'), 1, 20000, true),
                ),
                num('water', 'Daily water · ' + u.label, 1, round(u.display(20000))),
              ]}
              defaults={{
                activity: levels.find((l) => parseFloat(l) === p.activity_level),
                calories: pref('calories'),
                protein: pref('protein'),
                carbs: pref('carbs'),
                fat: pref('fat'),
                water: round(u.display(t.water), 2),
              }}
              save={({ activity, water, ...v }) => {
                write(() => {
                  patch('user_profile', 1, { activity_level: parseFloat(activity) })
                  setPref('water', round(u.store(water)))
                  Object.entries(v).forEach(([k, n]) => setPref(k, n ?? ''))
                })
                close()
              }}
            />
          </>
        )}
        {open === 'About' && (
          <>
            <T b size={24}>
              FitTrack 1.0.0
            </T>
            <T>
              Your data stays in the app’s local database and photo folder. FitTrack has no
              accounts, tracking, backend or cloud sync. Sharing and system device backups are under
              your control. App lock hides the interface and does not encrypt the database.
            </T>
          </>
        )}
      </Sheet>
    </Page>
  )
}
export function Reminders() {
  const { rev } = usePage(),
    [edit, show] = useState<Row | null>(null),
    [type, set] = useState('workout'),
    [selected, pick] = useState<number[]>([]),
    [allowed, allow] = useState(false)
  useEffect(() => {
    permission(false).then(allow).catch(fail)
  }, [rev])
  const rows = all('SELECT * FROM reminders ORDER BY id DESC')
  function open(r: Row) {
    set(r.type)
    pick(r.days_of_week?.split(',').filter(Boolean).map(Number) || [1])
    show(r)
  }
  async function toggle(r: Row) {
    if (!r.is_enabled && !(await permission())) return
    write(() => patch('reminders', r.id, { is_enabled: +!r.is_enabled }))
    await syncReminders()
  }
  return (
    <Page
      back
      title="Reminders"
      action={
        <Btn
          main
          text="+ Add"
          on={() => open({ type: 'workout', time: '08:00', end_time: '20:00', interval_hours: 2 })}
        />
      }
    >
      {!allowed && (
        <Card>
          <T>Local alerts are off. Your saved reminders will stay here.</T>
          <Btn
            text="Enable notifications"
            on={async () => {
              allow(await permission())
              await syncReminders()
            }}
          />
        </Card>
      )}
      {!rows.length && <T m>Use Add to schedule a workout, drink, weigh-in or custom reminder.</T>}
      {rows.map((r) => (
        <Card key={r.id}>
          <Link
            title={r.title}
            sub={
              r.time +
              ' · ' +
              (r.type === 'water'
                ? 'every ' + r.interval_hours + 'h until ' + r.end_time
                : r.type === 'workout'
                  ? 'active program'
                  : r.days_of_week
                      .split(',')
                      .map((n: string) => days[+n])
                      .join(' '))
            }
            on={() => open(r)}
          />
          <RowBox>
            <Btn text={r.is_enabled ? 'On' : 'Off'} main={!!r.is_enabled} on={() => toggle(r)} />
            <Btn
              danger
              flat
              text="Delete"
              on={() =>
                ask('Delete reminder?', 'Future alerts will be cancelled.', () => {
                  write(() => run('DELETE FROM reminders WHERE id=?', r.id))
                  void syncReminders()
                })
              }
            />
          </RowBox>
        </Card>
      ))}
      <Sheet open={!!edit} close={() => show(null)} title="Reminder">
        {edit && (
          <>
            <Chips
              value={type}
              items={['workout', 'water', 'weigh_in', 'custom']}
              set={(s) => {
                set(s)
                pick([1])
              }}
            />
            {type === 'workout' ? (
              <T m>Follows your active program. Activate a plan to receive these alerts.</T>
            ) : (
              type !== 'water' && (
                <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                  {days.map((d, i) => (
                    <Btn
                      key={d}
                      text={d}
                      main={selected.includes(i)}
                      on={() =>
                        pick(
                          type === 'weigh_in'
                            ? [i]
                            : selected.includes(i)
                              ? selected.filter((n) => i !== n)
                              : [...selected, i],
                        )
                      }
                    />
                  ))}
                </View>
              )
            )}
            <Form
              key={type}
              fields={[
                field('title', 'Title'),
                { k: 'time', l: 'Time', time: true },
                ...(type === 'water'
                  ? [
                      { k: 'end_time', l: 'End time', time: true },
                      num('interval_hours', 'Every N hours', 1, 23, false, true),
                    ]
                  : []),
              ]}
              defaults={{
                ...edit,
                title:
                  edit.title ||
                  (
                    {
                      water: 'Time for a drink',
                      workout: 'Ready to move?',
                      weigh_in: 'Weekly weigh-in',
                      custom: 'A moment for you',
                    } as Row
                  )[type],
                end_time: edit.end_time || '20:00',
                interval_hours: edit.interval_hours || 2,
              }}
              save={async (v) => {
                if (type === 'water' && v.time > v.end_time)
                  throw Error('End time must follow the start.')
                if (!['water', 'workout'].includes(type) && !selected.length)
                  throw Error('Choose a day.')
                const data = {
                  ...v,
                  type,
                  days_of_week: selected.join(','),
                  is_enabled: +(await permission()),
                }
                write(() => (edit.id ? patch('reminders', edit.id, data) : add('reminders', data)))
                show(null)
                await syncReminders()
              }}
            />
          </>
        )}
      </Sheet>
    </Page>
  )
}
