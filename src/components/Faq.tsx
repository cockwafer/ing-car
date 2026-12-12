import { useState } from 'react'
import { faq } from '../data/faq'
import { SectionHead } from './SectionHead'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="faq section" id="faq" aria-labelledby="faq-title">
      <div className="page faq__grid">
        <SectionHead
          index="05"
          label="Вопросы"
          title={<span id="faq-title">Коротко о <em>главном</em></span>}
          lead="Если чего-то нет в списке — спросите в WhatsApp, ответим по вашему случаю."
        />

        <div className="accordion">
          {faq.map((item, i) => {
            const isOpen = open === i
            const panelId = `faq-panel-${i}`
            const buttonId = `faq-button-${i}`
            return (
              <div className={`accordion__item${isOpen ? ' is-open' : ''}`} key={item.q}>
                <h3 className="accordion__heading">
                  <button
                    id={buttonId}
                    className="accordion__trigger"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span className="accordion__icon" aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="accordion__panel"
                  hidden={!isOpen}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
