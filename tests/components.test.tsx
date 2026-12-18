import { render, fireEvent, act } from '@testing-library/react-native'
import { SetRow } from '../src/components/SetRow'
import { RestTimer } from '../src/components/RestTimer'
jest.mock('react-native-gesture-handler/ReanimatedSwipeable', () => require('react-native').View)
jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: { View: require('react-native').View, createAnimatedComponent: (v: unknown) => v },
  ZoomIn: { springify: () => undefined },
  FadeInDown: { duration: () => undefined },
}))
jest.mock('react-native-gifted-charts', () => ({}))
jest.mock('@react-navigation/native', () => ({
  useRoute: () => ({ params: { id: 1 } }),
  useIsFocused: () => true,
  useNavigation: () => ({ replace: jest.fn() }),
}))
test('set copies previous values and completes in a tap', async () => {
  const onEdit = jest.fn(),
    toggle = jest.fn()
  const view = await render(
    <SetRow
      s={{ id: 1, set_number: 1, weight_kg: 60, reps: 8, set_type: 'normal' }}
      tracking="weight_reps"
      imperial={false}
      rpe={false}
      previous={{ weight_kg: 55, reps: 7 }}
      onEdit={onEdit}
      toggle={toggle}
      options={jest.fn()}
      remove={jest.fn()}
    />,
  )
  await fireEvent.press(view.getByLabelText('Copy previous set'))
  expect(onEdit).toHaveBeenCalledWith(expect.objectContaining({ weight_kg: 55, reps: 7 }))
  await fireEvent.press(view.getByLabelText('Complete set 1'))
  expect(toggle).toHaveBeenCalledTimes(1)
})
test('timer adds, subtracts, skips and expires using wall time', async () => {
  jest.useFakeTimers()
  try {
    const set = jest.fn(),
      view = await render(<RestTimer until={Date.now() + 30000} set={set} />)
    await fireEvent.press(view.getByText('+15'))
    expect(set).toHaveBeenCalledWith(45)
    await fireEvent.press(view.getByText('−15'))
    expect(set).toHaveBeenCalledWith(15)
    await fireEvent.press(view.getByText('Skip'))
    expect(set).toHaveBeenCalledWith(0)
    set.mockClear()
    await act(async () => {
      jest.advanceTimersByTime(31000)
    })
    expect(set).toHaveBeenCalledWith(0)
  } finally {
    jest.useRealTimers()
  }
})

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}))
jest.mock('expo-local-authentication', () => ({}))
import { Onboarding } from '../src/screens/Settings'
import { init, profile, latestWeight, all } from '../src/db'
test('complete onboarding and create the starting weight goal', async () => {
  init()
  const v = await render(<Onboarding />)
  await fireEvent.changeText(v.getByLabelText('Name'), 'Riya')
  await fireEvent.changeText(v.getByLabelText('Date of birth'), '2001-02-23')
  await fireEvent.changeText(v.getByLabelText('Height · cm'), '165')
  await fireEvent.press(v.getByText('Continue'))
  await fireEvent.changeText(v.getByLabelText('Current weight · kg'), '70')
  await fireEvent.changeText(v.getByLabelText('Goal weight · kg'), '65')
  await fireEvent.press(v.getByText('Continue'))
  await fireEvent.press(v.getByText('Skip'))
  await fireEvent.press(v.getByText('Maybe later'))
  expect(profile().name).toBe('Riya')
  expect(latestWeight()).toBe(70)
  expect(all('SELECT * FROM goals')[0].target_value).toBe(65)
})
jest.mock('expo-keep-awake', () => ({ useKeepAwake: () => {} }))
jest.mock('expo-haptics', () => ({
  notificationAsync: async () => {},
  NotificationFeedbackType: { Success: 1 },
}))
jest.mock('../src/services/alerts', () => ({ rest: jest.fn(), syncReminders: jest.fn() }))
import { Session, Summary } from '../src/screens/Training'
import { start } from '../src/services/training'
import { add, write, one, dismissToast } from '../src/db'
import { rest } from '../src/services/alerts'
test('log a working set, finish, remove unused sets and view the summary', async () => {
  init()
  write(() =>
    add('user_profile', {
      name: 'Sam',
      unit_system: 'metric',
      height_cm: 172,
      date_of_birth: '2000-01-01',
    }),
  )
  start(1)
  const screen = await render(<Session />)
  await fireEvent.changeText(screen.getAllByLabelText('kg set 1')[0], '60')
  await fireEvent.press(screen.getAllByLabelText('Complete set 1')[0])
  expect(rest).toHaveBeenCalledWith(90)
  expect(one('SELECT * FROM performances')).toMatchObject({ volume: 480, is_pr: 1 })
  await fireEvent.press(screen.getByText('Finish'))
  await fireEvent.press(screen.getByText('Remove incomplete & finish'))
  expect(one('SELECT count(*) n FROM sets').n).toEqual(1)
  dismissToast()
  await screen.unmount()
  const summary = await render(<Summary />)
  expect(summary.getByText(/480 kg volume/)).toBeTruthy()
  expect(summary.getByText(/Heaviest/)).toBeTruthy()
})
