import { SplitText } from './SplitText'
import { CountUp } from './CountUp'
import { site } from '../data/site'

const stats = [
  { to: 27, suffix: ' тыс.', label: 'подписчиков в Instagram', group: false },
  { to: 6, suffix: '+', label: 'марок в автопарке', group: false },
  { to: 2, suffix: '', label: 'класса: люкс и эконом', group: false },
]

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Прокат автомобилей в Ингушетии">
      <div className="hero__media" aria-hidden="true">
        <img
          src="./cars/w222.webp"
          alt=""
          fetchPriority="high"
          decoding="async"
          width={1600}
          height={1067}
        />
        <span className="hero__shade" />
      </div>

      <span className="hero__vertical" aria-hidden="true">
        INGUSHETIA · CAR RENTAL
      </span>

      <div className="hero__inner page">
        <p className="hero__eyebrow">
          <span className="dot" aria-hidden="true" />
          Магас · Назрань · Аэропорт Магас
        </p>

        <h1 className="hero__title">
          <SplitText delay={120}>Прокат авто</SplitText>
          <span className="hero__title-line">
            <SplitText delay={260} className="hero__title-em">в Ингушетии</SplitText>
          </span>
        </h1>

        <div className="hero__bottom">
          <div className="hero__lead">
            <p>
              Люксовый и эконом-класс: посуточно, на свадьбу, с водителем.
              Подберём автомобиль под поездку и подтвердим бронь в WhatsApp.
            </p>
            <div className="hero__cta">
              <a className="btn btn--primary btn--lg" href="#booking">
                Забронировать авто
                <Arrow />
              </a>
              <a className="btn btn--ghost btn--lg" href="#fleet">
                Смотреть автопарк
              </a>
            </div>
          </div>

          <dl className="hero__stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <dt className="stat__label">{s.label}</dt>
                <dd className="stat__value">
                  <CountUp to={s.to} group={s.group} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="hero__foot page">
        <a className="hero__scroll" href="#fleet">
          <span className="hero__scroll-line" aria-hidden="true" />
          Листайте
        </a>
        <a
          className="hero__insta"
          href={site.instagram}
          target="_blank"
          rel="noreferrer"
        >
          {site.instagramHandle} · 27K
        </a>
      </div>
    </section>
  )
}

function Arrow() {
  return (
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
  )
}
