import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Fleet } from './components/Fleet'
import { HowItWorks } from './components/HowItWorks'
import { WhyUs } from './components/WhyUs'
import { Booking } from './components/Booking'
import { Faq } from './components/Faq'
import { Contacts } from './components/Contacts'
import { Footer } from './components/Footer'
import { site } from './data/site'

export function App() {
  return (
    <>
      <a className="skip" href="#main">
        Перейти к содержанию
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <Fleet />
        <HowItWorks />
        <WhyUs />
        <Booking />
        <Faq />
        <Contacts />
      </main>

      <Footer />

      <div className="mobile-bar">
        <a className="mobile-bar__wa" href={site.whatsapp()} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        <a className="mobile-bar__book" href="#booking">
          Забронировать
        </a>
      </div>
    </>
  )
}
