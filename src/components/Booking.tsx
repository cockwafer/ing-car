import { useId, useState, type FormEvent } from 'react'
import { carClasses } from '../data/cars'
import { site } from '../data/site'
import { SectionHead } from './SectionHead'

type Status = 'idle' | 'sending' | 'sent' | 'error'

type Errors = Partial<Record<'name' | 'phone' | 'date' | 'consent', string>>

function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('8')) return `+7${digits.slice(1)}`
  if (digits.length === 11 && digits.startsWith('7')) return `+${digits}`
  if (digits.length === 10) return `+7${digits}`
  return digits ? `+${digits}` : ''
}

export function Booking() {
  const uid = useId()
  const today = new Date().toISOString().slice(0, 10)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState('')
  const [sentName, setSentName] = useState('')
  const [staticMode, setStaticMode] = useState(false)
  const [waHref, setWaHref] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const phoneRaw = String(data.get('phone') ?? '').trim()
    const phone = normalizePhone(phoneRaw)
    const date = String(data.get('date') ?? '')
    const consent = data.get('consent') === 'on'

    const next: Errors = {}
    if (name.length < 2) next.name = 'Напишите, как к вам обращаться.'
    if (phone.replace(/\D/g, '').length < 11)
      next.phone = 'Нужен номер из 11 цифр — например, +7 928 000-00-00.'
    if (!date) next.date = 'Укажите дату начала аренды.'
    if (!consent) next.consent = 'Без согласия мы не сможем связаться с вами.'

    setErrors(next)
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0]
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    setFormError('')

    const carClass = String(data.get('carClass') ?? 'Любой')
    const comment = String(data.get('comment') ?? '').trim()

    // On static hosting (GitHub Pages) there is no API: hand the request to WhatsApp.
    if (/\.(github\.io|pages\.dev)$/.test(window.location.hostname)) {
      const lines = [
        'Здравствуйте! Хочу забронировать авто в ING CAR.',
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        `Класс: ${carClass}`,
        `Дата начала: ${date}`,
      ]
      if (comment) lines.push(`Комментарий: ${comment}`)
      const href = site.whatsapp(lines.join('\n'))
      window.open(href, '_blank', 'noopener')
      setWaHref(href)
      setStaticMode(true)
      setSentName(name)
      setStatus('sent')
      form.reset()
      return
    }

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          carClass,
          date,
          comment,
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setSentName(name)
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
      setFormError(
        'Не получилось отправить заявку. Проверьте связь и попробуйте ещё раз — или напишите нам в WhatsApp.',
      )
    }
  }

  return (
    <section className="booking section section--dark" id="booking" aria-labelledby="booking-title">
      <div className="page booking__grid">
        <div className="booking__intro">
          <SectionHead
            index="04"
            label="Бронирование"
            dark
            title={<span id="booking-title">Оставьте заявку — <em>мы на связи</em></span>}
            lead="Проверим свободные даты и вернёмся с подтверждением, стоимостью и условиями. Заявка ни к чему не обязывает."
          />

          <ul className="booking__points">
            <li>
              <Check /> Отвечаем в WhatsApp — без звонков в неудобное время
            </li>
            <li>
              <Check /> Подбираем авто под маршрут, гостей и бюджет
            </li>
            <li>
              <Check /> Подача в Магасе, Назрани и аэропорту
            </li>
          </ul>

          <div className="booking__direct">
            <p>Удобнее сразу написать?</p>
            <div className="booking__direct-actions">
              <a className="btn btn--primary" href={site.whatsapp()} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a className="booking__phone" href={site.phoneHref}>
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="booking__panel">
          {status === 'sent' ? (
            <div className="booking__success" role="status" aria-live="polite">
              <span className="booking__success-icon" aria-hidden="true">
                <Check />
              </span>
              <h3>{sentName ? `${sentName}, заявка готова` : 'Заявка готова'}</h3>
              <p>
                {staticMode
                  ? 'Мы открыли WhatsApp с вашими данными — проверьте текст и нажмите «Отправить». Если окно не открылось, используйте кнопку ниже.'
                  : 'Свяжемся с вами в WhatsApp, чтобы подтвердить даты и стоимость. Если удобнее написать первым — мы на связи.'}
              </p>
              <div className="booking__success-actions">
                <a
                  className="btn btn--primary"
                  href={staticMode && waHref ? waHref : site.whatsapp()}
                  target="_blank"
                  rel="noreferrer"
                >
                  Открыть WhatsApp
                </a>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    setStatus('idle')
                    setStaticMode(false)
                  }}
                >
                  Новая заявка
                </button>
              </div>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__row">
                <Field
                  id={`${uid}-name`}
                  name="name"
                  label="Имя"
                  placeholder="Как к вам обращаться"
                  autoComplete="name"
                  error={errors.name}
                  required
                />
                <Field
                  id={`${uid}-phone`}
                  name="phone"
                  label="Телефон"
                  placeholder="+7 928 000-00-00"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  error={errors.phone}
                  required
                />
              </div>

              <div className="form__row">
                <div className="field">
                  <label className="field__label" htmlFor={`${uid}-class`}>
                    Класс авто
                  </label>
                  <div className="field__control field__control--select">
                    <select id={`${uid}-class`} name="carClass" defaultValue="Любой">
                      <option value="Любой">Любой — подскажите</option>
                      {carClasses
                        .filter((c) => c !== 'Все')
                        .map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                    </select>
                    <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
                      <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </div>
                </div>
                <Field
                  id={`${uid}-date`}
                  name="date"
                  label="Дата начала"
                  type="date"
                  min={today}
                  error={errors.date}
                  required
                />
              </div>

              <div className="field">
                <label className="field__label" htmlFor={`${uid}-comment`}>
                  Комментарий <span className="field__opt">— необязательно</span>
                </label>
                <textarea
                  id={`${uid}-comment`}
                  name="comment"
                  rows={3}
                  placeholder="Например: свадьба 14 июня, нужен водитель и подача в Назрань"
                />
              </div>

              <label className={`check${errors.consent ? ' has-error' : ''}`}>
                <input type="checkbox" name="consent" aria-describedby={errors.consent ? `${uid}-consent` : undefined} />
                <span>
                  Согласен на обработку персональных данных и связь в WhatsApp.
                </span>
              </label>
              {errors.consent ? (
                <p className="field__error" id={`${uid}-consent`}>
                  {errors.consent}
                </p>
              ) : null}

              {status === 'error' ? (
                <p className="form__error" role="alert">
                  {formError}
                </p>
              ) : null}

              <button
                className="btn btn--primary btn--lg form__submit"
                type="submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
                {status !== 'sending' ? (
                  <svg className="btn__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path
                      d="M5 12h13m0 0-5-5m5 5-5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}
              </button>

              <p className="form__hint">
                Нажимая кнопку, вы соглашаетесь с обработкой данных. Мы не рассылаем
                рекламу и не передаём номер третьим лицам.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  name,
  label,
  error,
  required,
  ...rest
}: {
  id: string
  name: string
  label: string
  error?: string
  required?: boolean
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const errId = `${id}-error`
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        {...rest}
      />
      {error ? (
        <p className="field__error" id={errId}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path
        d="M4 10.5 8 14.5 16 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
