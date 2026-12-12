import { useMemo, useState } from 'react'
import { cars, carClasses, type CarFilter } from '../data/cars'
import { site } from '../data/site'
import { SpotlightCard } from './SpotlightCard'
import { SectionHead } from './SectionHead'
import { Reveal } from './SplitText'

export function Fleet() {
  const [filter, setFilter] = useState<CarFilter>('Все')

  const visible = useMemo(
    () => (filter === 'Все' ? cars : cars.filter((c) => c.carClass === filter)),
    [filter],
  )

  return (
    <section className="fleet section" id="fleet" aria-labelledby="fleet-title">
      <div className="page">
        <SectionHead
          index="01"
          label="Автопарк"
          title={
            <span id="fleet-title">
              Люкс и эконом — <em>под задачу</em>
            </span>
          }
          lead="От тихой S-Class для встречи гостей до практичной Lada для горных маршрутов. Класс, срок и водителя согласуем в переписке."
          action={
            <div className="filters" role="group" aria-label="Фильтр по классу автомобиля">
              {carClasses.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`filter${filter === c ? ' is-active' : ''}`}
                  aria-pressed={filter === c}
                  onClick={() => setFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          }
        />

        <ul className="fleet__grid">
          {visible.map((car, i) => (
            <li key={car.id}>
              <Reveal delay={i * 60}>
                <SpotlightCard className="car">
                  <figure className="car__media">
                    <img
                      src={car.image}
                      alt={`${car.name} ${car.subtitle} — ${car.carClass.toLowerCase()}-класс`}
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={600}
                    />
                    <figcaption className="car__class">{car.carClass}</figcaption>
                  </figure>

                  <div className="car__body">
                    <h3 className="car__name">
                      {car.name}
                      <span>{car.subtitle}</span>
                    </h3>
                    <p className="car__note">{car.note}</p>

                    <dl className="car__specs">
                      <div>
                        <dt>Мест</dt>
                        <dd>{car.seats}</dd>
                      </div>
                      <div>
                        <dt>КПП</dt>
                        <dd>{car.transmission}</dd>
                      </div>
                      <div>
                        <dt>Город</dt>
                        <dd>Ингушетия</dd>
                      </div>
                    </dl>

                    <ul className="car__tags" aria-label="Опции">
                      {car.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>

                    <a
                      className="car__cta"
                      href={site.whatsapp(`Здравствуйте! Интересует ${car.name} ${car.subtitle}. Подскажите свободные даты и стоимость.`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Узнать стоимость
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="fleet__note">
          Фотографии показывают класс автомобиля. Точную модель, год и комплектацию
          подтверждаем в переписке перед бронью.
        </p>
      </div>
    </section>
  )
}
