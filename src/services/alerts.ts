import * as N from 'expo-notifications'
import { Platform, Alert, Linking } from 'react-native'
import { all, store, setPref, toast, type Row } from '../db'
const channelId = 'training'
N.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
})
export async function permission(request = true) {
  if (Platform.OS === 'android')
    await N.setNotificationChannelAsync(channelId, {
      name: 'Training and daily reminders',
      importance: N.AndroidImportance.HIGH,
      vibrationPattern: [0, 300, 150, 300],
      sound: 'default',
    })
  let p = await N.getPermissionsAsync()
  if (request && !p.granted && p.canAskAgain) p = await N.requestPermissionsAsync()
  if (request && !p.granted)
    Alert.alert(
      'Notifications are off',
      'You can still log everything. Enable notifications in device settings for background alerts.',
      [{ text: 'Later' }, { text: 'Settings', onPress: () => void Linking.openSettings() }],
    )
  return p.granted
}
let pending = Promise.resolve()
export function rest(seconds: number) {
  const until = seconds > 0 ? Date.now() + seconds * 1000 : 0
  setPref('restUntil', until)
  store.setState({ rest: until })
  pending = pending
    .then(async () => {
      await N.cancelScheduledNotificationAsync('fit-rest')
      if (until > Date.now() && (await permission(false)) && store.getState().rest === until)
        await N.scheduleNotificationAsync({
          identifier: 'fit-rest',
          content: {
            title: 'Rest complete',
            body: 'Ready when you are.',
            sound: 'default',
            vibrate: [0, 400, 200, 400],
          },
          trigger: { type: N.SchedulableTriggerInputTypes.DATE, channelId, date: new Date(until) },
        })
    })
    .catch(() => toast('Background timer unavailable. Keep FitTrack open.'))
}
export function scheduleInputs(r: Row, workoutDays: number[]) {
  const [h, m] = r.time.split(':').map(Number),
    [eh, em] = (r.end_time || r.time).split(':').map(Number)
  const result: N.NotificationTriggerInput[] = []
  if (r.type === 'water') {
    for (
      let t = h * 60 + m;
      t <= eh * 60 + em;
      t += Math.max(1, Number(r.interval_hours) || 1) * 60
    )
      result.push({
        type: N.SchedulableTriggerInputTypes.DAILY,
        channelId,
        hour: Math.floor(t / 60),
        minute: t % 60,
      })
  } else
    for (const d of r.type === 'workout'
      ? workoutDays
      : r.days_of_week.split(',').filter(Boolean).map(Number))
      result.push({
        type: N.SchedulableTriggerInputTypes.WEEKLY,
        channelId,
        weekday: d + 1,
        hour: h,
        minute: m,
      })
  return result
}
let queue = Promise.resolve()
export function syncReminders() {
  queue = queue
    .then(async () => {
      const days = all(
        'SELECT day_of_week FROM program_days d JOIN programs p ON p.id=d.program_id WHERE is_active=1 AND template_id IS NOT NULL',
      ).map((r) => r.day_of_week)
      const enabled = all('SELECT * FROM reminders WHERE is_enabled=1')
      const jobs = enabled.flatMap((r) =>
        scheduleInputs(r, days).map((trigger, i) => ({
          identifier: 'fit-daily-' + r.id + '-' + i,
          trigger,
          content: {
            title: r.title,
            body: 'Take a moment for yourself when you’re ready.',
            sound: 'default',
          },
        })),
      )
      for (const n of await N.getAllScheduledNotificationsAsync())
        if (n.identifier.startsWith('fit-daily-'))
          await N.cancelScheduledNotificationAsync(n.identifier)
      if (!jobs.length || !(await permission(false))) return
      if (jobs.length > 60) toast('Only the first 60 reminder times can run. Reduce the schedule.')
      for (const job of jobs.slice(0, 60)) await N.scheduleNotificationAsync(job)
    })
    .catch(() => toast('Could not schedule all alerts. Check notification settings.'))
  return queue
}
