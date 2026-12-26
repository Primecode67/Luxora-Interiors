import { useRef } from 'react'
import { gsap, useGSAP } from '../../animations/gsap'

const reviews = [
  {
    quote: 'The design process felt considered from the first conversation. Every detail came together in a way that feels completely our own.',
    name: 'Sample Client 01',
  },
  {
    quote: 'The team brought clarity to every decision, balancing beautiful materials with a space that works effortlessly for everyday life.',
    name: 'Sample Client 02',
  },
  {
    quote: 'A thoughtful, collaborative experience and a finished interior that feels calm, welcoming and beautifully resolved.',
    name: 'Sample Client 03',
  },
]

export default function ServicesTestimonials() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const cards = gsap.utils.toArray('.services-testimonial-card', sectionRef.current)
    if (cards.length !== reviews.length) return undefined
    const intro = sectionRef.current.querySelector('.services-testimonials-intro')

    const setAccessibleCard = (activeIndex) => {
      cards.forEach((card, index) => {
        if (index === activeIndex) {
          card.removeAttribute('aria-hidden')
          card.removeAttribute('inert')
        } else {
          card.setAttribute('aria-hidden', 'true')
          card.setAttribute('inert', '')
        }
      })
    }

    const media = gsap.matchMedia()
    media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(cards, { yPercent: 100, autoAlpha: 1, zIndex: 1 })
      gsap.set(cards[0], { yPercent: 0, zIndex: 1 })
      gsap.set(cards[1], { zIndex: 2 })
      gsap.set(cards[2], { zIndex: 3 })
      gsap.set(intro, { autoAlpha: 1, y: 0 })
      setAccessibleCard(0)

      let timeline
      const lastCardIndex = cards.length - 1
      timeline = gsap.timeline({
        onUpdate: () => {
          const time = timeline.time()
          setAccessibleCard(time < 1.05 ? 0 : time < 2.05 ? 1 : 2)
        },
        scrollTrigger: {
          id: 'services-testimonial-stack',
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * (cards.length - 1)}`,
          pin: true,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onLeave: () => {
            timeline.progress(1, true)
            setAccessibleCard(lastCardIndex)
          },
          onEnterBack: () => {
            timeline.progress(1, true)
            setAccessibleCard(lastCardIndex)
          },
          onLeaveBack: () => {
            timeline.progress(0, true)
            setAccessibleCard(0)
          },
        },
      })
        .to(cards[1], { yPercent: 0, duration: 1.05, ease: 'power2.inOut' }, 0)
        .to(cards[2], { yPercent: 0, duration: 1, ease: 'power2.inOut' }, 1.05)
        .to(intro, { autoAlpha: 0, y: -18, duration: 0.18, ease: 'power2.in' }, 1.87)

      return () => {
        timeline.scrollTrigger?.kill()
        timeline.kill()
        cards.forEach((card) => {
          card.removeAttribute('aria-hidden')
          card.removeAttribute('inert')
        })
      }
    })

    return () => media.revert()
  }, { scope: sectionRef })

  return (
    <section className="services-testimonials" ref={sectionRef}>
      <div className="services-testimonials-inner">
        <div className="services-testimonials-intro">
          <span className="eyebrow">Client Reviews</span>
          <h2>Trusted by Clients,<br />Proven by Experience.</h2>
          <div className="services-rating" aria-label="Sample rating placeholder: 4.8 out of 5">
            <strong>4.8</strong>
            <span className="services-rating-stars" aria-hidden="true">★★★★★</span>
            <span className="services-rating-label">Client Reviews</span>
          </div>
          <p className="services-testimonials-note">SAMPLE RATING — REPLACE WITH A VERIFIED SCORE</p>
        </div>

        <div className="services-testimonial-stage" aria-label="Sample client testimonials">
          {reviews.map(({ quote, name }, index) => (
            <article
              className="services-testimonial-card"
              key={name}
            >
              <span className="services-testimonial-label">Client Review</span>
              <span className="services-testimonial-placeholder">SAMPLE PLACEHOLDER</span>
              <blockquote>“{quote}”</blockquote>
              <div className="services-testimonial-author">
                <span className="services-testimonial-avatar" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span>{name}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
      <p className="services-testimonials-disclaimer">Sample review text and placeholder names are for layout only. Replace them with client-approved testimonials before publication.</p>
    </section>
  )
}
