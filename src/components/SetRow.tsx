import { useState, useEffect } from 'react'
import { View, Pressable, TextInput } from 'react-native'
import { Check, Trophy } from '../icons'
import Animated, { ZoomIn } from 'react-native-reanimated'
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable'
import { useC, T, Btn, RowBox } from './ui'
import { measure, round } from '../services/math'
import { fieldsFor, pretty, setValues } from '../services/training'
import type { Row } from '../db'
export const labels = (imperial: boolean): Record<string, string> => ({
  weight_kg: imperial ? 'lb' : 'kg',
  distance_m: imperial ? 'mi' : 'km',
  duration_seconds: 'sec',
  reps: 'reps',
  rpe: 'RPE',
})
export function checkSet(s: Row, t: string) {
  for (const k of fieldsFor(t)) {
    const v = s[k]
    if (
      v == null ||
      !Number.isFinite(v) ||
      v < (k === 'weight_kg' ? 0 : 0.00001) ||
      v > ({ weight_kg: 2000, reps: 999, duration_seconds: 86400, distance_m: 2000000 }[k] || 0) ||
      (['duration_seconds', 'reps'].includes(k) && !Number.isInteger(v))
    )
      return 'Check ' + k.replace('_', ' ') + '. Use a positive value within range.'
  }
  return ''
}
export function SetRow({
  s,
  previous,
  tracking,
  imperial,
  rpe,
  onEdit,
  toggle,
  options,
  remove,
}: {
  s: Row
  previous?: Row
  tracking: string
  imperial: boolean
  rpe: boolean
  onEdit: (v: Row) => void
  toggle: () => void
  options: () => void
  remove: () => void
}) {
  const c = useC(),
    u = (k: string) => {
      const m = measure(k, imperial)
      return { ...m, fmt: (v: number, p = 1) => round(m.display(v), p) + m.label }
    }
  const keys = [...fieldsFor(tracking), ...(rpe ? ['rpe'] : [])],
    asText = (k: string) =>
      s[k] == null
        ? ''
        : String(
            k === 'weight_kg'
              ? round(u('kg').display(s[k]), 2)
              : k === 'distance_m'
                ? round(u('km').display(s[k] / 1000), 3)
                : s[k],
          )
  const [local, set] = useState<Row>({}),
    [error, err] = useState('')
  useEffect(() => {
    set({})
    err('')
  }, [s.id, imperial, s.is_completed])
  const change = (k: string, input: string) => {
    const str = input.replace(',', '.'),
      n =
        k === 'weight_kg'
          ? u('kg').store(+str)
          : k === 'distance_m'
            ? u('km').store(+str) * 1000
            : +str
    if (
      str &&
      (!/^\d*\.?\d*$/.test(str) ||
        !Number.isFinite(n) ||
        n < 0 ||
        (k === 'rpe' && (n < 1 || n > 10)) ||
        (k === 'reps' && (n > 999 || !Number.isInteger(n))) ||
        (k === 'weight_kg' && n > 2000) ||
        (k === 'duration_seconds' && (!Number.isInteger(n) || n > 86400)) ||
        (k === 'distance_m' && n > 2000000))
    ) {
      err('Out of range · ' + labels(imperial)[k])
      return
    }
    err('')
    set({ ...local, [k]: str })
    onEdit({ [k]: str && str !== '.' ? round(n, k === 'weight_kg' ? 3 : 5) : null })
  }
  return (
    <Swipeable renderRightActions={() => <Btn text="Delete" danger on={remove} />}>
      <View
        style={{
          backgroundColor: s.is_completed ? c.soft : c.card,
          borderRadius: 12,
          paddingVertical: 3,
        }}
      >
        <RowBox style={{ gap: 3 }}>
          <Pressable
            accessibilityLabel={'Set ' + s.set_number + ' options'}
            onPress={options}
            onLongPress={options}
            style={{ width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}
          >
            <T b size={14}>
              {s.set_type === 'normal' ? '' : s.set_type[0].toUpperCase()}
              {s.set_number}
            </T>
            {!!s.is_pr && (
              <Animated.View entering={ZoomIn.springify()}>
                <Trophy size={16} color={c.other} />
              </Animated.View>
            )}
          </Pressable>
          <Pressable
            accessibilityLabel="Copy previous set"
            disabled={!previous}
            onPress={() => {
              if (previous) {
                set({})
                err('')
                onEdit(setValues(previous))
              }
            }}
            style={{ minWidth: 48, flex: 1.3, minHeight: 48, justifyContent: 'center' }}
          >
            <T center m size={12}>
              {previous ? pretty(previous, u) : '—'}
            </T>
          </Pressable>
          {keys.map((k) => (
            <TextInput
              key={k}
              accessibilityLabel={labels(imperial)[k] + ' set ' + s.set_number}
              value={local[k] ?? asText(k)}
              onChangeText={(v) => change(k, v)}
              onBlur={() => set((old) => ({ ...old, [k]: undefined }))}
              selectTextOnFocus
              keyboardType={['reps', 'duration_seconds'].includes(k) ? 'number-pad' : 'decimal-pad'}
              placeholder={labels(imperial)[k]}
              placeholderTextColor={c.muted}
              style={{
                flex: 1,
                minHeight: 48,
                paddingHorizontal: 0,
                textAlign: 'center',
                fontSize: 15,
                color: c.ink,
                backgroundColor: s.is_completed ? c.card : c.soft,
                borderRadius: 10,
              }}
            />
          ))}
          <Pressable
            accessibilityLabel={'Complete set ' + s.set_number}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: !!s.is_completed }}
            onPress={() => {
              const msg = s.is_completed ? '' : checkSet(s, tracking)
              err(msg)
              if (!msg) toggle()
            }}
            style={{
              width: 48,
              height: 48,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 12,
              backgroundColor: s.is_completed ? c.accent : c.line,
            }}
          >
            <Check color={s.is_completed ? c.on : c.muted} />
          </Pressable>
        </RowBox>
        {!!error && (
          <T size={13} color={c.danger}>
            {error}
          </T>
        )}
      </View>
    </Swipeable>
  )
}
