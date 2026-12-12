/**
 * Adapted from React Bits "Marquee": seamless infinite strip.
 * The track is duplicated once; animation pauses on hover and stops when the
 * visitor prefers reduced motion.
 */
export function Marquee({ items }: { items: readonly string[] }) {
  const row = (copy: string) => (
    <ul className="marquee__row" aria-hidden={copy === 'b' ? true : undefined}>
      {items.map((item) => (
        <li key={`${copy}-${item}`} className="marquee__item">
          <span>{item}</span>
          <svg viewBox="0 0 8 8" aria-hidden="true">
            <circle cx="4" cy="4" r="2.5" />
          </svg>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="marquee">
      <div className="marquee__track">
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}
