import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  to: number
  duration?: number
  suffix?: string
  /** Insert thin spaces as thousand separators (ru-RU). */
  group?: boolean
}

/** Adapted from React Bits "Count Up". Starts when scrolled into view. */
export function CountUp({ to, duration = 1600, suffix = '', group = true }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return
    }
    let raf = 0
    let started = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        const tick = (now: number) => {
          if (!started) started = now
          const p = Math.min((now - started) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setValue(Math.round(to * eased))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(node)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration])

  const text = group ? value.toLocaleString('ru-RU') : String(value)

  return (
    <span ref={ref}>
      {text}
      {suffix}
    </span>
  )
}
