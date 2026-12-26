import { useLayoutEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ServiceShowcase from '../components/ServiceShowcase'
import ProjectCard from '../components/ProjectCard'
import DraggableProjectStack from '../components/DraggableProjectStack'
import { gsap, ScrollTrigger } from '../animations/gsap'
import { services } from '../data/services'
import { projects } from '../data/projects'
import '../styles/home.css'

export default function Home() {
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
        const hero = page.querySelector('.hero')
        const heroMedia = hero?.querySelector('.hero-media')
        const heroImage = hero?.querySelector('.hero-media img')
        const heroContent = hero?.querySelector('.hero-content')

        if (heroMedia) {
          gsap.fromTo(heroMedia, { clipPath: 'inset(0 0 100% 0)' }, {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.4,
            ease: 'power3.inOut',
          })
        }

        if (heroImage) {
          gsap.timeline({ repeat: -1, yoyo: true })
            .fromTo(heroImage, {
              scale: 1,
              xPercent: 0,
              yPercent: 0,
              transformOrigin: '50% 50%',
            }, {
              scale: 1.08,
              xPercent: -2,
              yPercent: 0.9,
              duration: 2.5,
              ease: 'sine.inOut',
            })
            .to(heroImage, {
              scale: 1.045,
              xPercent: 1.8,
              yPercent: -0.7,
              duration: 2.5,
              ease: 'sine.inOut',
            })
        }

        const heroContentItems = heroContent?.querySelectorAll(
          '.hero-kicker, h1, .hero-copy, .hero-actions .button',
        )
        if (heroContentItems?.length) {
          gsap.from(heroContentItems, {
            y: 22,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.13,
            delay: 0.2,
            ease: 'power3.out',
          })
        }

        const revealElements = [
          ...gsap.utils.toArray('.reveal', page),
          ...gsap.utils.toArray('.section-heading', page)
            .filter((heading) => !heading.closest('.reveal')),
        ]

        revealElements.forEach((element) => {
          gsap.fromTo(element, { y: 26, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          })
        })

        gsap.utils.toArray('.image-reveal', page).forEach((imageFrame) => {
          gsap.fromTo(imageFrame, {
            y: 18,
            autoAlpha: 0,
            clipPath: 'inset(0 0 12% 0)',
          }, {
            y: 0,
            autoAlpha: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.95,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility,clipPath',
            scrollTrigger: {
              trigger: imageFrame,
              start: 'top 90%',
              once: true,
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

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="hero">
          <div className="hero-media">
            <img src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2000&q=90" alt="Elegant contemporary living room" />
          </div>
          <div className="hero-overlay" />
          <div className="hero-content">
            <span className="hero-kicker">Interior Architecture &amp; Design</span>
            <h1>Spaces Designed<br />to Inspire.</h1>
            <p className="hero-copy">We create timeless residential and commercial interiors that feel deeply personal, beautifully functional and effortlessly luxurious.</p>
            <div className="hero-actions">
              <Button to="/projects" variant="light">Explore Our Work</Button>
              <Button to="/contact" variant="outline-light">Book a Consultation</Button>
            </div>
          </div>
          <div className="hero-index"><span>01</span><i /><span>05</span></div>
        </section>

        <section className="intro section-pad">
          <SectionHeading eyebrow="The LUXORA Philosophy" title="Design with purpose. Live with beauty." />
          <div className="intro-grid">
            <p className="intro-lead reveal">A considered balance of architecture, function and emotion.</p>
            <div className="intro-copy reveal">
              <p>At LUXORA, we believe the most beautiful spaces are those that tell a story. We listen closely, design thoughtfully and create interiors that are entirely your own.</p>
              <Button to="/about" variant="dark">Discover Our Studio</Button>
            </div>
          </div>
        </section>

        <section className="services-preview section-pad">
          <div className="section-top">
            <SectionHeading eyebrow="What We Do" title="Interiors shaped around you." />
            <Button to="/services" variant="text">View All Services</Button>
          </div>
          <div className="services-feature-row">
            <DraggableProjectStack
              className="hero-stack services-feature-stack reveal"
              projects={projects.slice(0, 3)}
            />
            <div className="services-feature-copy reveal">
              <span className="eyebrow">Building Excellence</span>
              <h2>Creating Spaces.<br />Building Legacies.</h2>
              <p>We bring architectural visions to life through exceptional craftsmanship, innovative construction techniques and an uncompromising commitment to quality. From concept to completion, we build spaces designed to inspire and stand the test of time.</p>
              <Button to="/projects" variant="dark">See Our Projects</Button>
            </div>
          </div>
          <ServiceShowcase services={services.slice(0, 4)} />
        </section>

        <section className="featured section-pad">
          <SectionHeading eyebrow="Selected Projects" title="A study in considered living." />
          <div className="project-grid">
            {projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <section className="why section-pad">
          <div className="why-image image-reveal">
            <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85" alt="Detail of a refined interior" />
          </div>
          <div className="why-copy">
            <SectionHeading eyebrow="Why LUXORA" title="Exceptional spaces begin with exceptional care." />
            <div className="why-list">
              {[
                ['01', 'Professional Design', 'Clear ideas, intelligent planning and an exacting creative process.'],
                ['02', 'Attention to Detail', 'Every junction, texture and object is considered.'],
                ['03', 'Quality Materials', 'Honest materials chosen for beauty and longevity.'],
                ['04', 'Personal Service', 'A collaborative journey tailored entirely to you.'],
              ].map(([number, title, text]) => (
                <div className="why-item reveal" key={number}>
                  <span>{number}</span><div><h3>{title}</h3><p>{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonials section-pad">
          <SectionHeading eyebrow="Client Notes" title="Words from our clients." align="center" />
          <div className="testimonial-grid">
            {[
              ['“LUXORA understood not only how we wanted the house to look, but how we wanted to live in it.”', 'Emma & James R.', 'Oakwood Residence'],
              ['“Every detail feels intentional. The finished home is calmer, warmer and more beautiful than we imagined.”', 'Sophie L.', 'Kensington Townhouse'],
              ['“A remarkably thoughtful team, balancing creativity with a process that made every decision feel easy.”', 'Daniel H.', 'North & Co.'],
            ].map(([quote, name, project]) => (
              <blockquote className="testimonial reveal" key={name}>
                <p>{quote}</p>
                <footer><strong>{name}</strong><span>{project}</span></footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-image">
            <img src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1800&q=85" alt="Luxury interior" />
          </div>
          <div className="cta-content reveal">
            <span className="eyebrow">Begin Your Project</span>
            <h2>Let's Create Something Beautiful.</h2>
            <Button to="/contact" variant="light">Start a Conversation</Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
