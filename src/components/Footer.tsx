import { site } from '../data/site'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="page">
        <div className="footer__top">
          <a className="footer__brand" href="#top" aria-label="ING CAR — наверх">
            <img src="./brand/logo-ingcar.jpg" alt="" width={40} height={40} />
            <span>ING CAR</span>
          </a>

          <nav className="footer__nav" aria-label="Навигация в подвале">
            <a href="#fleet">Автопарк</a>
            <a href="#how">Как это работает</a>
            <a href="#booking">Бронирование</a>
            <a href="#faq">Вопросы</a>
            <a href="#contacts">Контакты</a>
          </nav>
        </div>

        <div className="footer__word" aria-hidden="true">
          ING CAR
        </div>

        <div className="footer__bottom">
          <p>© {year} ING CAR · Прокат авто в Ингушетии</p>
          <p className="footer__links">
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <a href={site.whatsapp()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </p>
        </div>

        <p className="footer__fine">
          Фотографии моделей — демонстрационные, с Wikimedia Commons. Hyundai Sonata —
          Mr.choppers (CC BY-SA 3.0), Kia Rio — SsmIntrigue (CC BY-SA 4.0), остальные —
          CC0. Замените их на реальные фото парка перед публикацией. Сайт не является
          публичной офертой: стоимость и условия подтверждаются при бронировании.
        </p>
      </div>
    </footer>
  )
}
