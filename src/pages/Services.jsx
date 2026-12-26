import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import ServiceShowcase from '../components/ServiceShowcase'
import ServiceProcess from '../components/services/ServiceProcess'
import ServicesTestimonials from '../components/services/ServicesTestimonials'
import ServicesFAQ from '../components/services/ServicesFAQ'
import usePageAnimations from '../animations/usePageAnimations'
import { services } from '../data/services'
import { projects } from '../data/projects'
import '../styles/services.css'

const strengths = [
  ['01', 'Thoughtful design', 'A considered balance of architecture, function and emotion.'],
  ['02', 'Attention to detail', 'Every junction, texture and object is considered.'],
  ['03', 'Quality materials', 'Materials chosen for beauty and longevity.'],
  ['04', 'Personal service', 'A collaborative journey tailored to each client.'],
]

export default function Services() {
  const pageRef = usePageAnimations()

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="page-hero services-hero">
          <img
            src="https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=2000&q=90"
            alt="Contemporary kitchen interior, illustrative photography"
            fetchPriority="high"
          />
          <div className="page-hero-overlay" />
          <div className="page-hero-content">
            <span className="eyebrow eyebrow--light">Our Services</span>
            <h1>From first sketch<br />to final detail.</h1>
            <p>Whether you are transforming one room or a complete property, our team brings clarity, imagination and technical rigour to every stage.</p>
            <a className="button button--light" href="#services">DISCOVER OUR SERVICES <span aria-hidden="true">↘</span></a>
          </div>
          <span className="services-image-note">ILLUSTRATIVE PHOTOGRAPHY</span>
        </section>

        <section className="services-interactive section-pad" id="services">
          <div className="services-interactive-heading" data-services-reveal>
            <SectionHeading
              eyebrow="Explore the Collection"
              title="A space for the way you live."
              text="Choose a service to preview its imagery and description. Photographs are illustrative and are not verified project documentation."
            />
          </div>
          <div className="services-interactive-showcase">
            <ServiceShowcase services={services} />
          </div>
          <p className="services-interactive-note">Select a service by hovering, focusing or tapping its name.</p>
        </section>

        <section className="services-list section-pad" id="service-details">
          <div className="services-list-heading" data-services-reveal>
            <SectionHeading
              eyebrow="Service Details"
              title="Thoughtful work, at every scale."
              text="Explore the services currently listed by LUXORA. Project scope and deliverables are discussed individually."
            />
          </div>
          <div className="services-list-items">
            {services.map((service, index) => (
              <article className="service-row reveal" key={service.title}>
                <div className="service-row-image image-reveal">
                  <img src={service.image} alt={`${service.title}, illustrative photography`} loading="lazy" />
                  <span className="services-image-note">ILLUSTRATIVE IMAGE</span>
                </div>
                <div className="service-row-copy">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h2>{service.title}</h2>
                  <p>{service.short} We develop the concept, spatial planning, materials, finishes and furnishings into one cohesive and highly resolved interior.</p>
                  <Button to="/contact" variant="dark">Enquire About This Service</Button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ServiceProcess />

        <section className="services-featured section-pad">
          <div className="services-featured-heading" data-services-reveal>
            <SectionHeading
              eyebrow="Selected Projects"
              title="A study in considered living."
              text="Project names use the existing portfolio records. The photographs are illustrative stock imagery, not verified photographs of those projects."
            />
            <Button to="/projects" variant="text">EXPLORE ALL PROJECTS</Button>
          </div>
          <div className="services-featured-grid">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section className="services-strengths section-pad">
          <div className="services-strengths-heading" data-services-reveal>
            <SectionHeading
              eyebrow="Why LUXORA"
              title="Care in every consideration."
              text="These principles are drawn from the approach already described across the existing website."
            />
          </div>
          <div className="services-strengths-grid">
            {strengths.map(([number, title, text]) => (
              <article className="services-strength" data-services-reveal key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-membership section-pad" id="premium-membership">
          <div className="services-membership-copy" data-services-reveal>
            <span className="eyebrow">Premium Membership · Preview</span>
            <h2>A more personal design journey.</h2>
            <p>A planned membership concept for people who want considered guidance as they shape a space. The programme, benefits and availability have not yet been confirmed.</p>
            <div className="services-membership-actions">
              <Button to="/contact?service=Premium%20Membership" variant="light">Register membership interest</Button>
              <Button to="/register" variant="outline-light">Account registration status</Button>
            </div>
          </div>
          <div className="services-membership-benefits">
            <p className="services-membership-disclaimer">PROPOSED BENEFITS · SUBJECT TO CONFIRMATION</p>
            <article data-services-reveal>
              <span>01</span>
              <div><h3>Personal design conversations</h3><p>Time to discuss your space, priorities and the right next step.</p></div>
            </article>
            <article data-services-reveal>
              <span>02</span>
              <div><h3>Curated design guidance</h3><p>Considered direction on materials, finishes and practical choices.</p></div>
            </article>
            <article data-services-reveal>
              <span>03</span>
              <div><h3>A clearer project journey</h3><p>A thoughtful way to shape your brief before a project begins.</p></div>
            </article>
          </div>
        </section>

        <ServicesTestimonials />

        <ServicesFAQ />

        <section className="page-cta services-cta">
          <div>
            <span className="eyebrow">Begin a Project</span>
            <h2>Tell us what you have in mind.</h2>
          </div>
          <Button to="/contact" variant="light">START A CONVERSATION</Button>
        </section>
      </main>
      <Footer />
    </>
  )
}
