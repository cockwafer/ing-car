import type { MouseEvent, ReactNode } from 'react'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  /** Spotlight tint; defaults to the brand green. */
  color?: string
}

/**
 * Adapted from React Bits "Spotlight Card": a pointer-tracked radial highlight
 * on a hairline card. Pure CSS variables, no layout shift on hover.
 */
export function SpotlightCard({ children, className, color = '1, 151, 51' }: SpotlightCardProps) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      className={`spotlight${className ? ` ${className}` : ''}`}
      onMouseMove={onMove}
      style={{ '--spotlight-rgb': color } as React.CSSProperties}
    >
      <span className="spotlight__glow" aria-hidden="true" />
      {children}
    </div>
  )
}
