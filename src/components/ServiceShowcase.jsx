import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '../animations/gsap'
import ServiceCard from './ServiceCard'

export default function ServiceShowcase({ services }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const imageFrameRef = useRef(null)
  const activeService = services[activeIndex] ?? services[0]

  useLayoutEffect(() => {
    const image = imageFrameRef.current?.querySelector('img')
    if (!image) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = gsap.context(() => {
      if (reducedMotion) return

      gsap.fromTo(image, {
        autoAlpha: 0,
        scale: 1.035,
        x: 10,
      }, {
        autoAlpha: 1,
        scale: 1,
        x: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity,visibility',
      })
    }, imageFrameRef)

    return () => context.revert()
  }, [activeService?.image])

  return (
    <div className="service-showcase">
      <div className="service-selector-row" role="group" aria-label="Choose a service">
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
            active={index === activeIndex}
            onSelect={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {activeService && (
        <div className="service-showcase-detail">
          <div className="service-showcase-image" ref={imageFrameRef}>
            <img
              key={activeService.image}
              src={activeService.image}
              alt={activeService.title}
            />
          </div>
          <div className="service-showcase-copy">
            <p key={activeService.title}>{activeService.short}</p>
            <Link to="/contact" className="text-link">
              Enquire <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
