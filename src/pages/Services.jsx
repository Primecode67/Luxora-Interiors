import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import usePageAnimations from '../animations/usePageAnimations'
import { services } from '../data/services'
import '../styles/services.css'

export default function Services() {
  const pageRef = usePageAnimations()

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="page-hero services-hero">
          <img src="https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=2000&q=90" alt="Elegant contemporary kitchen" />
          <div className="page-hero-overlay" />
          <div className="page-hero-content"><span className="eyebrow eyebrow--light">Our Services</span><h1>From first sketch to<br />final detail.</h1></div>
        </section>

        <section className="services-intro section-pad">
          <SectionHeading eyebrow="What We Create" title="Complete interior design for every kind of space." />
          <p className="reveal">Whether you are transforming one room or a complete property, our team brings clarity, imagination and technical rigour to every stage.</p>
        </section>

        <section className="services-list section-pad">
          {services.map((service, index) => (
            <article className="service-row reveal" key={service.title}>
              <div className="service-row-image image-reveal"><img src={service.image} alt={service.title} /></div>
              <div className="service-row-copy">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h2>{service.title}</h2>
                <p>{service.short} We develop the concept, spatial planning, materials, finishes and furnishings into one cohesive and highly resolved interior.</p>
                <Button to="/contact" variant="dark">Enquire About This Service</Button>
              </div>
            </article>
          ))}
        </section>

        <section className="process-band">
          <SectionHeading eyebrow="The Process" title="Clear at every stage." align="center" />
          <div className="process-grid">
            {[
              ['01', 'Consultation', 'We define your brief, priorities and the possibilities of your space.'],
              ['02', 'Concept', 'We establish the creative direction, layout and material palette.'],
              ['03', 'Development', 'We resolve every detail, specification and custom element.'],
              ['04', 'Installation', 'We manage delivery and finishing for a seamless reveal.'],
            ].map(([number, title, text]) => <div key={title} className="process-item reveal"><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </section>

        <section className="page-cta">
          <div><span className="eyebrow">Begin a Project</span><h2>Tell us what you have in mind.</h2></div>
          <Button to="/contact" variant="light">Start a Conversation</Button>
        </section>
      </main>
      <Footer />
    </>
  )
}
