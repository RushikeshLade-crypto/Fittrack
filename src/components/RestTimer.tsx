import { useEffect, useState } from 'react'
import { Vibration } from 'react-native'
import { clock } from '../services/math'
import { RowBox, T, Btn, useC } from './ui'
export function Timer({ start }: { start: number }) {
  const [now, tick] = useState(Date.now)
  useEffect(() => {
    const id = setInterval(() => tick(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return <T b>{clock(Math.max(0, Math.floor((now - start) / 1000)))}</T>
}
export function RestTimer({ until, set }: { until: number; set: (sec: number) => void }) {
  const c = useC(),
    [now, tick] = useState(Date.now)
  useEffect(() => {
    if (!until) return
    const timer = setInterval(() => {
      const n = Date.now()
      tick(n)
      if (n >= until) {
        clearInterval(timer)
        if (n - until < 3000) Vibration.vibrate(400)
        set(0)
      }
    }, 250)
    return () => clearInterval(timer)
  }, [until, set])
  const left = Math.max(0, Math.ceil((until - now) / 1000))
  return until > 0 ? (
    <RowBox
      style={{
        backgroundColor: c.card,
        borderRadius: 20,
        padding: 10,
        elevation: 8,
        borderWidth: 1,
        borderColor: c.line,
      }}
    >
      <T b>Rest {clock(left)}</T>
      <Btn text="−15" on={() => set(Math.max(0, left - 15))} />
      <Btn text="+15" on={() => set(left + 15)} />
      <Btn text="Skip" main on={() => set(0)} />
    </RowBox>
  ) : null
}
