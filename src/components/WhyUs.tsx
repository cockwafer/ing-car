import { Marquee } from './Marquee'
import { brands, site } from '../data/site'
import { SectionHead } from './SectionHead'
import { CountUp } from './CountUp'

const features = [
  {
    title: 'Люкс и эконом в одном парке',
    text: 'Не нужно искать разных подрядчиков: от бюджетной поездки по республике до представительского авто на вечер.',
    icon: (
      <>
        <path d="M4 15V11l2-5h12l2 5v4" />
        <path d="M3 15h18v4H3z" />
        <circle cx="7.5" cy="19" r="1.4" />
        <circle cx="16.5" cy="19" r="1.4" />
      </>
    ),
  },
  {
    title: 'С водителем и без',
    text: 'Берёте ключи сами или доверяете дорогу водителю — на свадьбу, встречу гостей, деловую поездку.',
    icon: (
      <>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
      </>
    ),
  },
  {
    title: 'Свадьбы и мероприятия',
    text: 'Премиум-класс для торжеств: чистый салон, декор по договорённости, водитель в форме и подача вовремя.',
    icon: (
      <>
        <path d="M12 3l2.4 5.4 5.6.6-4.2 3.9 1.2 5.7L12 15.8 7 18.6l1.2-5.7L4 9l5.6-.6z" />
      </>
    ),
  },
  {
    title: 'Подача по Ингушетии',
    text: 'Магас, Назрань, аэропорт Магас — и другие точки республики по согласованию. Встретим с рейса.',
    icon: (
      <>
        <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z" />
        <circle cx="12" cy="10" r="2.3" />
      </>
    ),
  },
]

export function WhyUs() {
  return (
    <section className="why section" aria-labelledby="why-title">
      <div className="page">
        <div className="why__top">
          <SectionHead
            index="03"
            label="Почему мы"
            title={<span id="why-title">Спокойная аренда — <em>без сюрпризов</em></span>}
            lead="Машина, документы, подача и связь — в одних руках. Поэтому нас выбирают повторно."
          />

          <aside className="why__proof">
            <p className="why__proof-label">Нас читают в Instagram</p>
            <p className="why__proof-value">
              <CountUp to={27} group={false} /> тыс.
            </p>
            <a
              className="why__proof-link"
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
            >
              {site.instagramHandle} <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>

        <ul className="features">
          {features.map((f) => (
            <li className="feature" key={f.title}>
              <span className="feature__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  {f.icon}
                </svg>
              </span>
              <h3 className="feature__title">{f.title}</h3>
              <p className="feature__text">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="why__marquee">
        <Marquee items={brands} />
      </div>
    </section>
  )
}
