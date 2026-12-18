import { useContext, createContext, useState, useEffect, type ReactNode } from 'react'
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Modal,
  StyleSheet,
  type ViewStyle,
} from 'react-native'
import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { isMatch, format, parseISO } from 'date-fns'
import Animated, {
  FadeInDown,
  useSharedValue,
  withTiming,
  useAnimatedProps,
} from 'react-native-reanimated'
import Svg, { Circle } from 'react-native-svg'
import { LineChart, PieChart } from 'react-native-gifted-charts'
import { ChevronLeft, ChevronRight, Check } from '../icons'
import { store, fail, type Row } from '../db'
import { date, shift, round, ranges, type Point } from '../services/math'
export const scale = {
  spacing: [4, 8, 12, 16, 20, 28, 40],
  font: [12, 14, 16, 20, 24, 32, 40],
  radii: [10, 16, 24, 50],
}
export const light = {
  bg: '#F3F4F0',
  card: '#FFFFFF',
  ink: '#162923',
  muted: '#576760',
  line: '#DDE4DF',
  soft: '#E8EFEB',
  accent: '#076950',
  on: '#FFFFFF',
  danger: '#AD302E',
  other: '#B35D17',
  dark: false,
}
export const dark = {
  bg: '#0F1715',
  card: '#192520',
  ink: '#F2F8F4',
  muted: '#ADC0B8',
  line: '#34453E',
  soft: '#263831',
  accent: '#A9F5CC',
  on: '#103427',
  danger: '#FFABA8',
  other: '#FFBC79',
  dark: true,
}
export const Palette = createContext(light),
  useC = () => useContext(Palette)
export function usePage() {
  const nav = useNavigation<any>(),
    route = useRoute<any>(),
    focused = useIsFocused()
  const rev = store((s) => (focused ? s.rev : -1))
  return {
    nav,
    rev,
    params: (route.params || {}) as Row,
    go: (key: string, params: Row = {}) => nav.navigate(key, params),
    back: () => nav.goBack(),
  }
}
type Kids = { children?: ReactNode; style?: ViewStyle }
export function T({
  children,
  size = 16,
  b = false,
  m = false,
  color,
  center = false,
  style,
}: Kids & { size?: number; b?: boolean; m?: boolean; color?: string; center?: boolean }) {
  const c = useC()
  return (
    <Text
      style={[
        {
          color: color || (m ? c.muted : c.ink),
          fontSize: size,
          fontWeight: b ? '700' : '400',
          letterSpacing: size >= 24 ? -0.9 : 0,
          textAlign: center ? 'center' : 'left',
          fontVariant: ['tabular-nums'],
        },
        style,
      ]}
    >
      {children}
    </Text>
  )
}
export const RowBox = ({ children, style }: Kids) => (
  <View
    style={[
      { flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'space-between' },
      style,
    ]}
  >
    {children}
  </View>
)
export const Flex = ({ children, style }: Kids) => (
  <View style={[{ flex: 1, gap: 4 }, style]}>{children}</View>
)
export function Card({ children, style }: Kids) {
  const c = useC()
  return (
    <View
      style={[
        {
          padding: 16,
          borderRadius: scale.radii[2],
          gap: 12,
          backgroundColor: c.card,
          borderColor: c.line,
          borderWidth: StyleSheet.hairlineWidth,
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}
export function Title({ children, action, on }: Kids & { action?: string; on?: () => void }) {
  return (
    <RowBox style={{ marginTop: 6 }}>
      <Flex>
        <T size={20} b>
          {children}
        </T>
      </Flex>
      {action && on ? <Btn text={action} flat on={on} /> : null}
    </RowBox>
  )
}
export function ask(title: string, message: string, fn: () => void, label = 'Delete') {
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    {
      text: label,
      style: 'destructive',
      onPress: () => {
        try {
          fn()
        } catch (e) {
          fail(e)
        }
      },
    },
  ])
}
export function Btn({
  text,
  on,
  main,
  flat,
  danger,
  icon,
  style,
  label,
  disabled,
  long,
}: {
  text?: string
  on: () => unknown
  main?: boolean
  flat?: boolean
  danger?: boolean
  icon?: ReactNode
  style?: ViewStyle
  label?: string
  disabled?: boolean
  long?: () => void
}) {
  const c = useC()
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label || text}
      disabled={disabled}
      onLongPress={long}
      onPress={() => {
        try {
          Promise.resolve(on()).catch(fail)
        } catch (e) {
          fail(e)
        }
      }}
      style={({ pressed }) => [
        {
          minHeight: 48,
          minWidth: 48,
          paddingHorizontal: flat ? 6 : 14,
          paddingVertical: 9,
          borderRadius: 16,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: main ? c.accent : flat ? 'transparent' : c.soft,
          flexDirection: 'row',
          gap: 6,
          opacity: disabled ? 0.45 : pressed ? 0.65 : 1,
        },
        style,
      ]}
    >
      {icon}
      {text ? (
        <T
          b
          center
          size={15}
          style={{ flexShrink: 1 }}
          color={danger ? c.danger : main ? c.on : c.accent}
        >
          {text}
        </T>
      ) : null}
    </Pressable>
  )
}
export function Link({
  title,
  sub,
  on,
  right,
  icon,
}: {
  title: string
  sub?: string
  on: () => void
  right?: ReactNode
  icon?: ReactNode
}) {
  const c = useC()
  return (
    <Pressable
      accessibilityRole="button"
      onPress={on}
      style={({ pressed }) => ({
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        minHeight: 58,
        paddingVertical: 6,
        opacity: pressed ? 0.6 : 1,
      })}
    >
      {icon}
      <Flex>
        <T b>{title}</T>
        {sub ? (
          <T m size={14}>
            {sub}
          </T>
        ) : null}
      </Flex>
      {right || <ChevronRight size={20} color={c.muted} />}
    </Pressable>
  )
}
export function Page({
  children,
  title,
  kicker,
  action,
  back = false,
  fixed,
  plain = false,
}: Kids & {
  title?: string
  kicker?: string
  action?: ReactNode
  back?: boolean
  fixed?: ReactNode
  plain?: boolean
}) {
  const c = useC(),
    nav = useNavigation<any>(),
    safe = useSafeAreaInsets()
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: c.bg, paddingTop: safe.top }}
    >
      {(title || action || back) && (
        <RowBox style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
          {back && (
            <Btn
              label="Go back"
              flat
              on={() => nav.goBack()}
              icon={<ChevronLeft color={c.ink} />}
            />
          )}
          <Flex>
            {kicker && (
              <T size={12} b color={c.accent}>
                {kicker.toUpperCase()}
              </T>
            )}
            <T b size={back ? 24 : 32}>
              {title}
            </T>
          </Flex>
          {action}
        </RowBox>
      )}
      {fixed}
      {plain ? (
        children
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 6,
            paddingBottom: safe.bottom + 120,
            gap: 14,
          }}
        >
          <Animated.View entering={FadeInDown.duration(180)} style={{ gap: 14 }}>
            {children}
          </Animated.View>
        </ScrollView>
      )}
    </KeyboardAvoidingView>
  )
}
export function Sheet({
  open,
  close,
  children,
  title,
}: Kids & { open: boolean; close: () => void; title: string }) {
  const c = useC()
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#07191288' }}
      >
        <Pressable accessibilityLabel="Close sheet" style={{ flex: 1 }} onPress={close} />
        <View
          style={{
            maxHeight: '90%',
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            backgroundColor: c.card,
            paddingHorizontal: 20,
            paddingBottom: 30,
          }}
        >
          <Title action="Close" on={close}>
            {title}
          </Title>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ gap: 12, paddingVertical: 10 }}
          >
            {open ? children : null}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}
export function Input({
  value,
  set,
  label,
  num,
  style,
  multi,
  blur,
  placeholder,
}: {
  value: string
  set: (s: string) => void
  label: string
  num?: boolean
  style?: ViewStyle
  multi?: boolean
  blur?: () => void
  placeholder?: string
}) {
  const c = useC()
  return (
    <TextInput
      value={value}
      accessibilityLabel={label}
      placeholder={placeholder ?? label}
      placeholderTextColor={c.muted}
      multiline={multi}
      onBlur={blur}
      keyboardType={num ? 'decimal-pad' : 'default'}
      onChangeText={(s) => set(num ? s.replace(',', '.') : s)}
      style={[
        {
          backgroundColor: c.soft,
          color: c.ink,
          minHeight: multi ? 90 : 48,
          borderRadius: 12,
          paddingHorizontal: 12,
          fontSize: 16,
          paddingVertical: 10,
        },
        style,
      ]}
    />
  )
}
export function Chips({
  items,
  value,
  set,
  wrap = false,
}: {
  items: readonly string[]
  value: string
  set: (s: string) => void
  wrap?: boolean
}) {
  const checkColor = useC().on
  const child = items.map((i) => (
    <Btn
      key={i}
      text={i.replaceAll('_', ' ')}
      main={value === i}
      icon={value === i ? <Check size={14} color={checkColor} /> : undefined}
      on={() => set(i)}
    />
  ))
  return wrap ? (
    <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>{child}</View>
  ) : (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 6 }}
    >
      {child}
    </ScrollView>
  )
}
export function Range({ value, set }: { value: string; set: (s: string) => void }) {
  return <Chips items={ranges} value={value} set={set} />
}
export function Day({ value, set }: { value: string; set: (v: string) => void }) {
  const c = useC()
  const [edit, show] = useState(false)
  return (
    <>
      <RowBox>
        <Btn
          label="Previous day"
          icon={<ChevronLeft color={c.ink} />}
          on={() => set(shift(value, -1))}
        />
        <Btn
          text={value === date() ? 'Today' : format(parseISO(value), 'EEE, d MMM yyyy')}
          flat
          on={() => show(true)}
        />
        <Btn
          label="Next day"
          disabled={value >= date()}
          icon={<ChevronRight color={c.ink} />}
          on={() => set(shift(value, 1))}
        />
      </RowBox>
      <Sheet open={edit} close={() => show(false)} title="Go to date">
        <Form
          fields={[dayField()]}
          defaults={{ date: value }}
          submit="Go"
          save={(v) => {
            set(v.date)
            show(false)
          }}
        />
        <Btn
          text="Today"
          on={() => {
            set(date())
            show(false)
          }}
        />
      </Sheet>
    </>
  )
}
export type Field = {
  k: string
  l: string
  optional?: boolean
  range?: [number, number]
  whole?: boolean
  items?: readonly string[]
  date?: boolean
  time?: boolean
  future?: boolean
  multi?: boolean
}
export const field = (k: string, l: string, optional = false): Field => ({ k, l, optional })
export const num = (
  k: string,
  l: string,
  min = 0,
  max = 100000,
  optional = false,
  whole = false,
): Field => ({ k, l, range: [min, max], optional, whole })
export const choice = (k: string, l: string, items: readonly string[]): Field => ({ k, l, items })
export const dayField = (k = 'date', l = 'Date', optional = false, future = false): Field => ({
  k,
  l,
  date: true,
  optional,
  future,
})
export const notes: Field = { k: 'notes', l: 'Notes', optional: true, multi: true }
export function validate(f: Field, s: string) {
  if (!s) return f.optional ? true : 'Please enter ' + f.l.toLowerCase()
  if (f.range) {
    const [a, b] = f.range
    if (!z.coerce.number().min(a).max(b).safeParse(s).success || (f.whole && !Number.isInteger(+s)))
      return 'Enter ' + (f.whole ? 'a whole number ' : '') + 'from ' + a + ' to ' + b
  }
  if (
    f.date &&
    (!/^\d{4}-\d\d-\d\d$/.test(s) ||
      !isMatch(s, 'yyyy-MM-dd') ||
      s < '1900-01-01' ||
      (!f.future && s > date()))
  )
    return 'Use YYYY-MM-DD' + (f.future ? '' : ' on or before today')
  if (f.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) return 'Use 24-hour time, HH:mm'
  if (f.items && !f.items.includes(s)) return 'Pick one option'
  return (
    z
      .string()
      .max(f.multi ? 3000 : 150)
      .safeParse(s).success || 'Shorten this entry'
  )
}
export function Form({
  fields,
  defaults = {},
  save,
  submit = 'Save',
  children,
  watchChange,
}: Kids & {
  fields: Field[]
  defaults?: Row
  save: (data: Row) => unknown
  submit?: string
  watchChange?: (k: string, v: string) => void
}) {
  const c = useC(),
    [error, err] = useState('')
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<Record<string, string>>({
    defaultValues: Object.fromEntries(
      fields.map((f) => [f.k, String(defaults[f.k] ?? f.items?.[0] ?? '')]),
    ),
  })
  return (
    <View style={{ gap: 14 }}>
      {fields.map((f) => (
        <Controller
          key={f.k}
          control={control}
          name={f.k}
          rules={{ validate: (v) => validate(f, (v || '').trim()) }}
          render={({ field: { value, onChange }, fieldState }) => {
            const update = (s: string) => {
              onChange(s)
              watchChange?.(f.k, s)
            }
            return (
              <View style={{ gap: 6 }}>
                <T b size={14}>
                  {f.l}
                  {f.optional ? '  ·  optional' : ''}
                </T>
                {f.items ? (
                  <Chips value={value} set={update} items={f.items} wrap={f.items.length < 7} />
                ) : (
                  <Input
                    label={f.l}
                    value={value || ''}
                    set={update}
                    num={!!f.range}
                    multi={f.multi}
                    placeholder={f.date ? 'YYYY-MM-DD' : f.time ? 'HH:mm' : f.l}
                  />
                )}
                {fieldState.error && <T color={c.danger}>{fieldState.error.message}</T>}
              </View>
            )
          }}
        />
      ))}
      {children}
      {!!error && <T color={c.danger}>{error}</T>}
      <Btn
        main
        disabled={isSubmitting}
        text={submit}
        on={handleSubmit(async (v) => {
          err('')
          try {
            await save(
              Object.fromEntries(
                fields.map((f) => {
                  const s = v[f.k]?.trim()
                  return [f.k, !s ? null : f.range ? Number(s) : s]
                }),
              ),
            )
          } catch (e) {
            err(e instanceof Error ? e.message : String(e))
          }
        })}
      />
    </View>
  )
}
export function Bar({
  label,
  value,
  max,
  unit = '',
  digits = 0,
}: {
  label: string
  value: number
  max: number
  unit?: string
  digits?: number
}) {
  const c = useC()
  return (
    <View style={{ gap: 8 }}>
      <RowBox>
        <Flex>
          <T b size={14}>
            {label}
          </T>
        </Flex>
        <T m size={14}>
          {round(value, digits)} / {round(max, digits)} {unit}
        </T>
      </RowBox>
      <View style={{ height: 9, borderRadius: 8, backgroundColor: c.line }}>
        <View
          style={{
            backgroundColor: c.accent,
            height: 9,
            width: (Math.min(100, Math.max(0, (value / (max || 1)) * 100)) + '%') as any,
            borderRadius: 8,
          }}
        />
      </View>
    </View>
  )
}
const Arc = Animated.createAnimatedComponent(Circle)
export function Ring({ value, max }: { value: number; max: number }) {
  const c = useC(),
    v = useSharedValue(0)
  useEffect(() => {
    v.value = withTiming(Math.min(1, value / max), { duration: 500 })
  }, [value, max])
  const a = useAnimatedProps(() => ({ strokeDashoffset: 264 * (1 - v.value) }))
  return (
    <View
      accessible
      accessibilityLabel={value + ' of ' + max + ' workouts'}
      style={{ width: 100, height: 100, alignItems: 'center', justifyContent: 'center' }}
    >
      <Svg width={100} height={100} style={{ position: 'absolute' }}>
        <Circle cx={50} cy={50} r={42} stroke={c.line} strokeWidth={10} fill="none" />
        <Arc
          cx={50}
          cy={50}
          r={42}
          stroke={c.accent}
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={[264, 264]}
          transform="rotate(-90 50 50)"
          animatedProps={a}
        />
      </Svg>
      <T b size={22}>
        {value}/{max}
      </T>
    </View>
  )
}
export function Chart({
  points,
  other,
  label,
  second,
  unit = '',
  empty = 'Log an entry to start this chart.',
}: {
  points: Point[]
  other?: Point[]
  label: string
  second?: string
  unit?: string
  empty?: string
}) {
  const c = useC(),
    [w, width] = useState(0)
  const step = Math.max(1, Math.ceil(points.length / 120)),
    subset = (p: Point[]) =>
      p
        .filter((_, i) => i % step === 0 || i === p.length - 1)
        .map((p) => ({ value: round(p.value, 2) }))
  const data = subset(points),
    last = points.at(-1)
  return (
    <View
      onLayout={(e) => width(e.nativeEvent.layout.width)}
      style={{ gap: 8, overflow: 'hidden' }}
    >
      <T b>
        {label}
        {last ? '  ·  ' + round(last.value, 2) + ' ' + unit : ''}
      </T>
      {second && other?.length ? (
        <T size={14} color={c.other}>
          Dashed line · {second} · {round(other.at(-1)!.value, 2)}
        </T>
      ) : null}
      {!last ? (
        <T m>{empty}</T>
      ) : (
        <>
          {w > 100 && (
            <LineChart
              key={w + '-' + label + '-' + points.length}
              width={w - 65}
              height={138}
              initialSpacing={8}
              endSpacing={10}
              data={data}
              data2={other?.length ? subset(other) : undefined}
              color={c.accent}
              color2={c.other}
              strokeDashArray2={[5, 4]}
              thickness={2.5}
              hideDataPoints={data.length > 25}
              dataPointsRadius={3}
              dataPointsColor={c.accent}
              dataPointsColor2={c.other}
              adjustToWidth
              disableScroll
              noOfSections={4}
              yAxisLabelWidth={50}
              yAxisTextStyle={{ color: c.muted, fontSize: 11 }}
              hideRules={false}
              rulesColor={c.line}
              xAxisColor={c.line}
              yAxisThickness={0}
              hideAxesAndRules={false}
              xAxisLabelsHeight={1}
              maxValue={Math.max(
                1,
                Math.ceil(
                  Math.max(
                    ...data.map((d) => d.value),
                    ...subset(other || []).map((d) => d.value),
                  ) * 1.1,
                ),
              )}
              roundToDigits={1}
            />
          )}
          <RowBox>
            <T m size={12}>
              {points[0].date}
            </T>
            <T m size={12}>
              {last.date}
            </T>
          </RowBox>
        </>
      )}
    </View>
  )
}
export function Donut({ items }: { items: [string, number][] }) {
  const c = useC(),
    colors = [c.accent, c.other, '#7F87DE', '#D86887', '#4598B7', '#A28045', '#688553', '#B582BD']
  const data = items
    .map(([text, value], i) => ({ text, value, color: colors[i % colors.length] }))
    .filter((r) => r.value > 0)
  return data.length ? (
    <RowBox>
      <PieChart data={data} donut radius={57} innerRadius={39} innerCircleColor={c.card} />
      <Flex>
        {data.map((i) => (
          <T key={i.text} size={14}>
            <Text style={{ color: i.color }}>● </Text>
            {i.text} · {round(i.value)}
          </T>
        ))}
      </Flex>
    </RowBox>
  ) : (
    <T m>Add entries to see the breakdown.</T>
  )
}
