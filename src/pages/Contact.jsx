import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'
import SectionHeading from '../components/SectionHeading'
import usePageAnimations from '../animations/usePageAnimations'
import '../styles/contact.css'

export default function Contact() {
  const pageRef = usePageAnimations()

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="contact-page section-pad">
          <div className="contact-hero-copy">
            <span className="eyebrow">Start a Conversation</span>
            <h1>Let's create a space that feels entirely yours.</h1>
            <p>Tell us a little about your project and the LUXORA team will be in touch.</p>
          </div>
          <div className="contact-layout">
            <aside className="contact-panel">
              <SectionHeading eyebrow="Contact" title="Visit or speak with our studio." />
              <div className="contact-details">
                <div><span>Studio</span><p>18 Berkeley Square<br />London, W1J 6BD</p></div>
                <div><span>Telephone</span><a href="tel:+442079460185">+44 (0)20 7946 0185</a></div>
                <div><span>Email</span><a href="mailto:studio@luxora-interiors.com">studio@luxora-interiors.com</a></div>
                <div><span>Hours</span><p>Monday - Friday<br />9:00 - 18:00</p></div>
              </div>
              <a className="whatsapp-button" href="https://wa.me/442079460185" target="_blank" rel="noreferrer">WhatsApp Our Studio</a>
            </aside>
            <div className="contact-form-wrap"><ContactForm /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
