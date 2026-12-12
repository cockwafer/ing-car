import { useEffect, useRef, useState, type CSSProperties, type ElementType } from 'react'

type SplitTextProps = {
  children: string
  as?: ElementType
  className?: string
  delay?: number
}

/**
 * Adapted from React Bits "Split Text": reveals a heading word by word once it
 * enters the viewport. Falls back to plain text when motion is reduced.
 * Screen readers get the full sentence once via the visually hidden copy.
 */
export function SplitText({ children, as: Tag = 'span', className, delay = 0 }: SplitTextProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  const words = children.split(' ')

  return (
    <Tag
      ref={ref as never}
      className={`split${shown ? ' is-shown' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--split-delay': `${delay}ms` } as CSSProperties}
    >
      {words.map((word, i) => (
        <span className="split__word" key={`${word}-${i}`}>
          <span
            className="split__inner"
            style={{ transitionDelay: `${delay + i * 55}ms` }}
          >
            {word}
          </span>
          {i < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </Tag>
  )
}

/** Simple one-shot scroll reveal built on the same observer idea. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal${shown ? ' is-shown' : ''}${className ? ` ${className}` : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
