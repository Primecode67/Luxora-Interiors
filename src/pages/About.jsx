import { useLayoutEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import AboutHero from '../components/about/AboutHero'
import JourneyTimeline from '../components/about/JourneyTimeline'
import InteractiveProcess from '../components/about/InteractiveProcess'
import AboutGallery from '../components/about/AboutGallery'
import AboutFAQ from '../components/about/AboutFAQ'
import { gsap, ScrollTrigger } from '../animations/gsap'
import { companyMetrics, companyValues } from '../data/about'
import { projects } from '../data/projects'
import { services } from '../data/services'
import '../styles/about.css'

const trustPoints = [
  ['01', 'Thoughtful design', 'A considered balance of architecture, function and emotion.'],
  ['02', 'Attention to detail', 'Every junction, texture and object is considered.'],
  ['03', 'Quality materials', 'Materials are chosen for beauty and longevity.'],
  ['04', 'Personal service', 'A collaborative journey tailored to each client.'],
]

const materialDetails = [
  ['Stone & oak', 'Natural stone, oak and sculptural lighting.', projects[0]],
  ['Soft textures', 'Muted tones, tactile layers and restful proportions.', projects[1]],
  ['Timber & stone', 'Fluted timber and honed stone in a contemporary kitchen.', projects[2]],
]

export default function About() {
  const pageRef = useRef(null)

  useLayoutEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animationContext

    const setupAnimations = () => {
      animationContext?.revert()
      animationContext = undefined

      const page = pageRef.current
      if (motionPreference.matches || !page) return

      animationContext = gsap.context(() => {
        const heroMedia = page.querySelector('.about-hero-media')
        const heroImage = heroMedia?.querySelector('img')

        if (heroMedia) {
          gsap.fromTo(heroMedia, { clipPath: 'inset(0 0 100% 0)' }, {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.25,
            ease: 'power3.inOut',
          })
        }

        if (heroImage) {
          gsap.fromTo(heroImage, { scale: 1.08, yPercent: 2 }, {
            scale: 1,
            yPercent: 0,
            duration: 1.8,
            ease: 'power2.out',
          })
        }

        const heroContent = page.querySelector('.about-hero-content')
        const heroItems = heroContent?.querySelectorAll('.eyebrow, h1, p, .button')
        if (heroItems?.length) {
          gsap.from(heroItems, {
            autoAlpha: 0,
            y: 24,
            duration: 0.8,
            stagger: 0.12,
            delay: 0.2,
            ease: 'power3.out',
          })
        }

        gsap.utils.toArray('[data-about-reveal]', page).forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0, y: 26 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          })
        })

        const journey = page.querySelector('.about-journey-track')
        const journeyFill = page.querySelector('.about-journey-line-fill')
        if (journey && journeyFill) {
          gsap.fromTo(journeyFill, { scaleY: 0 }, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: journey,
              start: 'top 65%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          })
        }

        gsap.utils.toArray('.about-journey-item', page).forEach((item) => {
          gsap.fromTo(item, { autoAlpha: 0, y: 20 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              once: true,
            },
          })

          ScrollTrigger.create({
            trigger: item,
            start: 'top center',
            end: 'bottom center',
            toggleClass: { targets: item, className: 'is-active' },
          })
        })

        gsap.utils.toArray('.about-image-reveal', page).forEach((frame) => {
          gsap.fromTo(frame, { clipPath: 'inset(0 0 12% 0)', y: 18 }, {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 88%',
              once: true,
            },
          })
        })

        gsap.utils.toArray('[data-count-value]', page).forEach((element) => {
          const value = Number(element.dataset.countValue)
          if (!Number.isFinite(value)) return

          const counter = { value: 0 }
          gsap.to(counter, {
            value,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              element.textContent = Math.round(counter.value).toLocaleString()
            },
          })
        })
      }, page)

      ScrollTrigger.refresh()
    }

    setupAnimations()
    motionPreference.addEventListener('change', setupAnimations)

    return () => {
      motionPreference.removeEventListener('change', setupAnimations)
      animationContext?.revert()
    }
  }, [])

  const locations = [...new Set(projects.map((project) => project.location))]

  return (
    <>
      <Navbar />
      <main className="about-page" ref={pageRef}>
        <AboutHero />

        <section className="about-story section-pad" id="about-story">
          <div className="about-story-copy" data-about-reveal>
            <SectionHeading eyebrow="Who We Are" title="Interiors shaped around people and place." />
            <p className="about-story-lead">LUXORA creates timeless residential and commercial interiors that feel personal, beautifully functional and considered.</p>
            <p>From the first conversation to the final detail, the studio’s stated approach is thoughtful design, quality materials and close attention to how a space will be lived in.</p>
            <p>The current website presents interior design, room design and renovation services. It does not provide a verified founding history or a full company profile.</p>
          </div>
          <figure className="about-story-image about-image-reveal">
            <img src={projects[0].image} alt="Refined interior, illustrative photography" loading="lazy" />
            <figcaption>ILLUSTRATIVE INTERIOR PHOTOGRAPHY</figcaption>
          </figure>
        </section>

        <JourneyTimeline />

        <section className="about-services section-pad" id="about-services">
          <div className="about-services-heading" data-about-reveal>
            <SectionHeading
              eyebrow="Areas of Expertise"
              title="Considered design, from room to whole home."
              text="These are the services currently listed on the LUXORA website. Photographs are illustrative and are not verified project documentation."
            />
            <Button to="/services" variant="text">VIEW ALL SERVICES</Button>
          </div>
          <div className="about-services-grid">
            {services.map((service, index) => (
              <article className="about-service-card" data-about-reveal key={service.title}>
                <div className="about-service-image">
                  <img src={service.image} alt={`${service.title}, illustrative photography`} loading="lazy" />
                  <span className="about-image-credit">ILLUSTRATIVE IMAGE</span>
                  <span className="about-service-number">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="about-service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.short}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-impact section-pad">
          <div className="about-impact-heading" data-about-reveal>
            <SectionHeading
              eyebrow="Our Impact"
              title="The measures that matter."
              text="Verified company figures were not present in the project. Add confirmed values before using these metrics publicly."
              align="center"
            />
          </div>
          <div className="about-impact-grid">
            {companyMetrics.map(({ label, value }) => (
              <div className="about-impact-item" data-about-reveal key={label}>
                <strong data-count-value={value ?? undefined}>{value ?? '—'}</strong>
                <span>{label}</span>
                <small>FIGURE TO CONFIRM</small>
              </div>
            ))}
          </div>
        </section>

        <section className="about-philosophy section-pad">
          <div className="about-philosophy-heading" data-about-reveal>
            <SectionHeading eyebrow="Our Philosophy" title="Design with purpose. Live with beauty." />
          </div>
          <div className="about-principles">
            <article className="about-principle" data-about-reveal>
              <span className="eyebrow">OUR MISSION</span>
              <h3>To create timeless spaces that feel deeply personal, beautifully functional and effortless to live in.</h3>
            </article>
            <article className="about-principle" data-about-reveal>
              <span className="eyebrow">OUR VISION</span>
              <h3>To shape interiors that inspire everyday life and stand the test of time.</h3>
            </article>
            <div className="about-values" data-about-reveal>
              <span className="eyebrow">OUR VALUES</span>
              {companyValues.map(([number, title, text]) => (
                <article className="about-value" key={number}>
                  <span>{number}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <InteractiveProcess />

        <section className="about-projects section-pad" id="about-projects">
          <div className="about-projects-heading" data-about-reveal>
            <SectionHeading
              eyebrow="Selected Projects"
              title="A study in considered living."
              text="Project names and details use the existing portfolio records. The linked stock photographs are illustrative, not verified photographs of those projects."
            />
            <Button to="/projects" variant="dark">EXPLORE ALL PROJECTS</Button>
          </div>
          <div className="about-projects-grid">
            {projects.slice(0, 3).map((project, index) => (
              <article className="about-project-card" data-about-reveal key={project.id}>
                <div className="about-project-image">
                  <img src={project.image} alt={`${project.category} project, illustrative photography`} loading="lazy" />
                  <span className="about-image-credit">ILLUSTRATIVE IMAGE</span>
                </div>
                <div className="about-project-meta"><span>{project.category}</span><span>{project.location} · {project.year}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <span className="about-project-index">0{index + 1}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="about-trust section-pad">
          <div className="about-trust-heading" data-about-reveal>
            <SectionHeading
              eyebrow="The LUXORA Standard"
              title="Care in every consideration."
              text="These principles reflect language already used across the current website."
            />
          </div>
          <div className="about-trust-grid">
            {trustPoints.map(([number, title, text]) => (
              <article className="about-trust-item" data-about-reveal key={number}>
                <span>{number}</span><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-people section-pad">
          <div data-about-reveal>
            <SectionHeading eyebrow="Our People" title="The people behind the work." />
          </div>
          <div className="about-placeholder about-people-placeholder" data-about-reveal>
            <span className="about-placeholder-mark" aria-hidden="true">L.</span>
            <div>
              <span className="eyebrow">PROFILES TO CONFIRM</span>
              <p>No verified names, roles, biographies or approved team portraits are included in the current project. Add approved profiles here rather than publishing invented identities.</p>
            </div>
          </div>
        </section>

        <section className="about-testimonials section-pad">
          <SectionHeading eyebrow="Client Notes" title="Words from our clients." align="center" />
          <div className="about-placeholder about-quote-placeholder" data-about-reveal>
            <span className="about-quote-mark" aria-hidden="true">“</span>
            <p>Client-approved testimonials and project references are required before a testimonial slider can be published.</p>
            <span>NO VERIFIED TESTIMONIALS PROVIDED</span>
          </div>
        </section>

        <section className="about-sustainability section-pad">
          <div className="about-sustainability-image about-image-reveal">
            <img src={projects[4].image} alt="Contemporary workplace interior, illustrative photography" loading="lazy" />
            <span className="about-image-credit">ILLUSTRATIVE IMAGE</span>
          </div>
          <div className="about-sustainability-copy" data-about-reveal>
            <span className="eyebrow">A Considered Future</span>
            <h2>Building with care for what comes next.</h2>
            <p>Energy, material sourcing, waste reduction and other sustainability practices are not documented in the current project. Add only confirmed commitments here.</p>
          </div>
        </section>

        <section className="about-materials section-pad">
          <div className="about-materials-heading" data-about-reveal>
            <SectionHeading
              eyebrow="Materials & Detail"
              title="The beauty is in the considered details."
              text="Material descriptions are drawn from existing portfolio copy. Images remain illustrative, not samples from verified completed projects."
            />
          </div>
          <div className="about-materials-grid">
            {materialDetails.map(([title, detail, project]) => (
              <article className="about-material-card" data-about-reveal key={title}>
                <div className="about-material-image">
                  <img src={project.image} alt={`${title}, illustrative material reference`} loading="lazy" />
                  <span className="about-image-credit">ILLUSTRATIVE IMAGE</span>
                </div>
                <span className="eyebrow">{title}</span>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <AboutGallery projects={projects} />

        <section className="about-before-after section-pad">
          <div data-about-reveal>
            <SectionHeading eyebrow="Transformation" title="Before & after." />
          </div>
          <div className="about-before-after-placeholder" data-about-reveal>
            <div><span>BEFORE</span><strong>Matched project photograph needed</strong></div>
            <div><span>AFTER</span><strong>Verified completion photograph needed</strong></div>
            <p>A comparison slider is intentionally withheld until genuine before-and-after images from the same project are available.</p>
          </div>
        </section>

        <section className="about-footprint section-pad">
          <div data-about-reveal>
            <SectionHeading eyebrow="Project Footprint" title="Places in the current portfolio." />
          </div>
          <div className="about-footprint-content" data-about-reveal>
            <p>These locations appear in the existing project records. Confirm their accuracy before presenting them as current service areas.</p>
            <ul>{locations.map((location) => <li key={location}>{location}</li>)}</ul>
          </div>
        </section>

        <section className="about-credentials section-pad">
          <div className="about-credential-placeholder" data-about-reveal>
            <span className="eyebrow">Credentials & Partnerships</span>
            <h2>Verified proof, presented with care.</h2>
            <p>No confirmed awards, registrations, safety certifications, memberships or partner logos are included in the project. Add verified details here when available.</p>
          </div>
        </section>

        <AboutFAQ />

        <section className="about-closing">
          <div className="about-closing-image">
            <img src={projects[0].image} alt="Modern interior architecture, illustrative photography" loading="lazy" />
          </div>
          <div className="about-closing-overlay" />
          <div className="about-closing-content" data-about-reveal>
            <span className="eyebrow eyebrow--light">Begin a Conversation</span>
            <h2>Let's Build Something Extraordinary.</h2>
            <p>Have a vision for your next project? Let's work together to bring it to life.</p>
            <div>
              <Button to="/contact" variant="light">START A PROJECT</Button>
              <Button to="/contact" variant="outline-light">CONTACT OUR TEAM</Button>
            </div>
          </div>
          <span className="about-image-credit">ILLUSTRATIVE ARCHITECTURAL PHOTOGRAPHY</span>
        </section>
      </main>
      <Footer />
    </>
  )
}
