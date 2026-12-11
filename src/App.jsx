import BotonWhatsApp from './components/BotonWhatsApp.jsx'
import ChatWidget from './components/ChatWidget.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Profile from './components/Profile.jsx'
import Services from './components/Services.jsx'
import Solutions from './components/Solutions.jsx'
import Trajectory from './components/Trajectory.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <Services />
        <Profile />
        <Trajectory />
        <Education />
        <Solutions />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <BotonWhatsApp />
    </>
  )
}
