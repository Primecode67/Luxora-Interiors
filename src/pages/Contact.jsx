import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projects'
import usePageAnimations from '../animations/usePageAnimations'
import '../styles/contact.css'

const phoneHref = '+2349036306466'
const whatsappUrl = 'https://wa.me/2349036306466?text=Hello%20LUXORA%2C%20I%27d%20like%20to%20discuss%20a%20project.'

export default function Contact() {
  const pageRef = usePageAnimations()

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="page-hero contact-hero">
          <img src={projects[0].image} alt="Illustrative interior photograph" />
          <div className="page-hero-overlay" />
          <div className="page-hero-content contact-hero-content">
            <span className="eyebrow eyebrow--light">Start a Conversation</span>
            <h1>Let's create a space that feels entirely yours.</h1>
            <p>Share a little about your project and choose the best way to reach the studio.</p>
          </div>
          <span className="contact-image-note">ILLUSTRATIVE PHOTOGRAPHY</span>
        </section>

        <section className="contact-section section-pad">
          <div className="contact-layout">
            <aside className="contact-panel">
              <SectionHeading eyebrow="Contact" title="Speak with the studio." text="Reach out directly, or send a project enquiry using the form." />
              <div className="contact-details">
                <div><span>Phone</span><a href={`tel:${phoneHref}`}>09036306466</a></div>
                <div><span>WhatsApp</span><a href={whatsappUrl} target="_blank" rel="noreferrer">+234 903 630 6466</a></div>
                <div><span>Email</span><a href="mailto:udochukwukulume2007@gmail.com">udochukwukulume2007@gmail.com</a></div>
              </div>
              <a className="whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">Start a WhatsApp conversation <span aria-hidden="true">↗</span></a>
            </aside>
            <div className="contact-form-wrap"><ContactForm /></div>
          </div>
        </section>

        <section className="page-cta contact-cta">
          <div>
            <span className="eyebrow eyebrow--light">A Good Place to Begin</span>
            <h2>Tell us what you are imagining.</h2>
          </div>
          <a className="button button--outline-light" href={whatsappUrl} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
        </section>
      </main>
      <Footer />
    </>
  )
}
