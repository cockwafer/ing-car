import { site } from '../data/site'
import { SectionHead } from './SectionHead'

export function Contacts() {
  return (
    <section className="contacts section section--dark" id="contacts" aria-labelledby="contacts-title">
      <div className="page">
        <SectionHead
          index="06"
          label="Контакты"
          dark
          title={<span id="contacts-title">На связи <em>в Ингушетии</em></span>}
          lead="Позвоните или напишите в WhatsApp — подскажем по свободным датам, подаче и условиям."
        />

        <div className="contacts__grid">
          <div className="contacts__main">
            <a className="contacts__phone" href={site.phoneHref}>
              {site.phoneDisplay}
            </a>
            <a className="contacts__phone contacts__phone--alt" href={site.phoneAltHref}>
              {site.phoneAltDisplay}
            </a>

            <div className="contacts__actions">
              <a
                className="btn btn--primary btn--lg"
                href={site.whatsapp()}
                target="_blank"
                rel="noreferrer"
              >
                Написать в WhatsApp
                <span aria-hidden="true">↗</span>
              </a>
              <a
                className="btn btn--ghost btn--lg"
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
              >
                {site.instagramHandle}
              </a>
            </div>

            <div className="contacts__coverage">
              <p className="contacts__label">Подача автомобиля</p>
              <ul>
                {site.coverage.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            </div>

            <p className="contacts__note">
              Работаем с частными клиентами, гостями республики и мероприятиями.
              Точный адрес выдачи и время согласуем при подтверждении брони.
            </p>
          </div>

          <div className="contacts__map">
            <iframe
              title="Магас на карте"
              src="https://www.openstreetmap.org/export/embed.html?bbox=44.7800%2C43.2000%2C44.8500%2C43.2450&amp;layer=mapnik&amp;marker=43.2226%2C44.8086"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="contacts__map-tag">Магас · Республика Ингушетия</span>
          </div>
        </div>
      </div>
    </section>
  )
}
