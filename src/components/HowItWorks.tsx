import { SectionHead } from './SectionHead'
import { Reveal } from './SplitText'
import { site } from '../data/site'

const steps = [
  {
    title: 'Выбираете авто',
    text: 'Смотрите автопарк и пишете нам в WhatsApp: даты, класс, нужен ли водитель. Если сомневаетесь — подскажем под маршрут.',
  },
  {
    title: 'Подтверждаем бронь',
    text: 'Проверяем свободные даты, называем стоимость, залог и условия. Бронь действует после нашего подтверждения.',
  },
  {
    title: 'Забираете ключи',
    text: 'Встречаемся в Магасе, Назрани или в аэропорту. Проверяем документы, показываем авто — и вы в дороге.',
  },
]

export function HowItWorks() {
  return (
    <section className="how section section--dark" id="how" aria-labelledby="how-title">
      <div className="page how__grid">
        <div className="how__head">
          <SectionHead
            index="02"
            label="Порядок"
            dark
            title={<span id="how-title">Три шага до <em>дороги</em></span>}
            lead="Без анкет на десять страниц и звонков в никуда. Всё решается в переписке."
          />

          <div className="how__aside">
            <span className="how__aside-label">Свободные даты</span>
            <a className="how__aside-link" href={site.whatsapp()} target="_blank" rel="noreferrer">
              Уточнить в WhatsApp
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <Reveal delay={i * 90}>
                <span className="step__num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__text">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <figure className="how__media">
          <img
            src="./cars/interior.webp"
            alt="Салон автомобиля премиум-класса"
            loading="lazy"
            decoding="async"
            width={1200}
            height={800}
          />
          <figcaption>Подача по Магасу, Назрани и аэропорту</figcaption>
        </figure>
      </div>
    </section>
  )
}
