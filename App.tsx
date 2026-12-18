import { useEffect, useState, useRef } from 'react'
import { AppState, View, StatusBar, useColorScheme, ActivityIndicator, Modal } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { House, Dumbbell, Scale, ChartNoAxesCombined, Trophy, LockKeyhole } from './src/icons'
import * as Auth from 'expo-local-authentication'
import Animated, { ZoomIn } from 'react-native-reanimated'
import { Palette, light, dark, Btn, T, RowBox, Flex, Card, useC } from './src/components/ui'
import { init, dismissToast, store, profile, pref, run, write } from './src/db'
import { syncReminders } from './src/services/alerts'
import { date } from './src/services/math'
import { Home, Progress } from './src/screens/Overview'
import { Train, Session, Summary } from './src/screens/Training'
import { Body, Goals, Photos } from './src/screens/Body'
import { Programs, Template } from './src/screens/Planner'
import { Exercise, Library } from './src/screens/Library'
import { Recovery, Nutrition } from './src/screens/Daily'
import { Onboarding, Settings, Reminders } from './src/screens/Settings'
const Stack = createNativeStackNavigator(),
  Tab = createBottomTabNavigator()
function Tabs() {
  const c = useC(),
    safe = useSafeAreaInsets()
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: c.card,
          borderTopColor: c.line,
          height: 64 + safe.bottom,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.muted,
        tabBarHideOnKeyboard: true,
        tabBarIcon: ({ color, size }) => {
          const Icon = (
            { Home: House, Train: Dumbbell, Body: Scale, Progress: ChartNoAxesCombined } as Record<
              string,
              typeof House
            >
          )[route.name]
          return <Icon color={color} size={size} />
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Train" component={Train} />
      <Tab.Screen name="Body" component={Body} />
      <Tab.Screen name="Progress" component={Progress} />
    </Tab.Navigator>
  )
}
function Notices() {
  const c = useC(),
    text = store((s) => s.toast),
    undo = store((s) => s.undo),
    award = store((s) => s.award),
    safe = useSafeAreaInsets()
  const clear = dismissToast,
    dismiss = () =>
      write(() =>
        run(
          "UPDATE goals SET seen=1 WHERE id=(SELECT id FROM goals WHERE status='achieved' AND seen=0 LIMIT 1)",
        ),
      )
  return (
    <>
      {!!text && (
        <View
          style={{
            position: 'absolute',
            top: safe.top + 6,
            left: 14,
            right: 14,
            backgroundColor: c.ink,
            borderRadius: 20,
            paddingHorizontal: 14,
            elevation: 15,
          }}
        >
          <RowBox>
            <Flex>
              <T color={c.bg} size={14}>
                {text}
              </T>
            </Flex>
            <Btn
              text={undo ? 'Undo' : 'Got it'}
              on={() => {
                clear()
                undo?.()
              }}
            />
          </RowBox>
        </View>
      )}
      <Modal visible={!!award} transparent onRequestClose={dismiss}>
        <View
          style={{ flex: 1, backgroundColor: '#081D18CC', justifyContent: 'center', padding: 28 }}
        >
          <Animated.View entering={ZoomIn.springify()}>
            <Card>
              <Trophy color={c.other} size={56} />
              <T b size={30}>
                Goal achieved!
              </T>
              <T>{award}</T>
              <Btn main text="Keep going" on={dismiss} />
            </Card>
          </Animated.View>
        </View>
      </Modal>
    </>
  )
}
function Root() {
  const scheme = useColorScheme(),
    [ready, set] = useState(false),
    [error, err] = useState(''),
    [locked, lock] = useState(false),
    busy = useRef(false),
    last = useRef(date())
  store((s) => s.rev)
  function boot() {
    err('')
    try {
      init()
      lock(pref('lock') === '1')
      set(true)
      void syncReminders()
    } catch (e) {
      err(String(e))
    }
  }
  useEffect(() => {
    const timer = setTimeout(boot, 30)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (!ready) return
    function check() {
      if (last.current !== date()) {
        last.current = date()
        write(() => {}, true)
      }
    }
    const interval = setInterval(check, 60000)
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background' && !busy.current && pref('lock') === '1') lock(true)
      if (state === 'active') check()
    })
    return () => {
      sub.remove()
      clearInterval(interval)
    }
  }, [ready])
  const p = ready ? profile() : {},
    c = p.theme === 'dark' || (p.theme !== 'light' && scheme === 'dark') ? dark : light,
    base = c.dark ? DarkTheme : DefaultTheme
  return (
    <Palette.Provider value={c}>
      <StatusBar barStyle={c.dark ? 'light-content' : 'dark-content'} />
      {!ready ? (
        <View
          style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: c.bg, gap: 16 }}
        >
          <T b size={32}>
            FitTrack
          </T>
          {error ? (
            <>
              <T>{error}</T>
              <Btn text="Retry" on={boot} />
            </>
          ) : (
            <>
              <ActivityIndicator color={c.accent} />
              {[145, 92, 92].map((h, i) => (
                <View key={i} style={{ height: h, borderRadius: 20, backgroundColor: c.soft }} />
              ))}
            </>
          )}
        </View>
      ) : (
        <>
          <NavigationContainer
            theme={{
              ...base,
              colors: {
                ...base.colors,
                background: c.bg,
                card: c.card,
                text: c.ink,
                primary: c.accent,
                border: c.line,
              },
            }}
          >
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
              {!p.id ? (
                <Stack.Screen name="Welcome" component={Onboarding} />
              ) : (
                <>
                  <Stack.Screen name="Main" component={Tabs} />
                  {Object.entries({
                    Settings,
                    Reminders,
                    Session,
                    Summary,
                    Programs,
                    Template,
                    Exercise,
                    Library,
                    Photos,
                    Goals,
                    Nutrition,
                    Recovery,
                  }).map(([name, component]) => (
                    <Stack.Screen key={name} name={name} component={component} />
                  ))}
                </>
              )}
            </Stack.Navigator>
          </NavigationContainer>
          {!locked && <Notices />}
          <Modal visible={locked} animationType="none" onRequestClose={() => {}}>
            <View
              style={{
                flex: 1,
                backgroundColor: c.bg,
                padding: 30,
                justifyContent: 'center',
                gap: 20,
              }}
            >
              <LockKeyhole color={c.accent} size={48} />
              <T b size={32}>
                FitTrack is locked
              </T>
              <Btn
                main
                text="Unlock"
                on={async () => {
                  if (busy.current) return
                  busy.current = true
                  try {
                    const result = await Auth.authenticateAsync({
                      promptMessage: 'Unlock FitTrack',
                    })
                    if (result.success) lock(false)
                  } finally {
                    busy.current = false
                  }
                }}
              />
            </View>
          </Modal>
        </>
      )}
    </Palette.Provider>
  )
}
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Root />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
