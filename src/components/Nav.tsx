import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'

const links = [
  { href: '#fleet', label: 'Автопарк' },
  { href: '#how', label: 'Как это работает' },
  { href: '#faq', label: 'Вопросы' },
  { href: '#contacts', label: 'Контакты' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const burgerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        burgerRef.current?.focus()
      }
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav__inner page">
        <a className="brand" href="#top" aria-label="ING CAR — на главную">
          <img
            className="brand__mark"
            src="./brand/logo-ingcar.jpg"
            alt="Логотип ING CAR"
            width={44}
            height={44}
          />
          <span className="brand__text">
            <span className="brand__name">ING CAR</span>
            <span className="brand__sub">прокат авто · Ингушетия</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Основная навигация">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__phone" href={site.phoneHref}>
            {site.phoneDisplay}
          </a>
          <a className="btn btn--primary btn--sm" href="#booking">
            Забронировать
          </a>
          <button
            ref={burgerRef}
            className={`burger${open ? ' is-open' : ''}`}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-menu${open ? ' is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="mobile-menu__link"
              style={{ transitionDelay: `${80 + i * 45}ms` }}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-menu__num">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--primary" href="#booking" onClick={() => setOpen(false)}>
            Забронировать
          </a>
          <a className="mobile-menu__phone" href={site.phoneHref}>
            {site.phoneDisplay}
          </a>
          <a
            className="mobile-menu__wa"
            href={site.whatsapp()}
            target="_blank"
            rel="noreferrer"
          >
            Написать в WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
