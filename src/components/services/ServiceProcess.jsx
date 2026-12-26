import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../../animations/gsap'
import { projects } from '../../data/projects'

const stages = [
  ['Consultation', 'We listen to your needs, expectations and project requirements.'],
  ['Planning', 'We develop the project concept and organize the necessary resources.'],
  ['Design', 'We shape the design direction and visual representation for review.'],
  ['Preparation', 'We coordinate the materials, schedules and details needed to proceed.'],
  ['Construction', 'Approved plans are carried through with a focus on craft and quality.'],
  ['Delivery', 'The completed project is reviewed and handed over to the client.'],
]

export default function ServiceProcess() {
  const [activeStage, setActiveStage] = useState(0)
  const imageRef = useRef(null)
  const image = projects[activeStage % projects.length]
  const [title, description] = stages[activeStage]

  useLayoutEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let context

    const animateImage = () => {
      context?.revert()
      context = undefined
      if (motionPreference.matches || !imageRef.current) return

      context = gsap.context(() => {
        gsap.fromTo(imageRef.current, {
          autoAlpha: 0.45,
          scale: 1.035,
          x: 12,
        }, {
          autoAlpha: 1,
          scale: 1,
          x: 0,
          duration: 0.6,
          ease: 'power2.out',
        })
      }, imageRef)
    }

    animateImage()
    motionPreference.addEventListener('change', animateImage)

    return () => {
      motionPreference.removeEventListener('change', animateImage)
      context?.revert()
    }
  }, [activeStage])

  return (
    <section className="services-process section-pad" id="services-process">
      <div className="services-process-heading" data-services-reveal>
        <span className="eyebrow">Our Process</span>
        <h2>Clear direction,<br />from first meeting to handover.</h2>
      </div>
      <div className="services-process-layout">
        <div className="services-process-options" role="group" aria-label="Project process stages">
          {stages.map(([stage], index) => (
            <button
              aria-pressed={activeStage === index}
              className={`services-process-option${activeStage === index ? ' is-active' : ''}`}
              key={stage}
              onClick={() => setActiveStage(index)}
              onFocus={() => setActiveStage(index)}
              onMouseEnter={() => setActiveStage(index)}
              type="button"
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span>{stage}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div className="services-process-detail" aria-live="polite">
          <div className="services-process-image">
            <img
              alt={`${title} stage, illustrative architectural image`}
              key={image.image}
              ref={imageRef}
              src={image.image}
              loading="lazy"
            />
            <span className="services-image-note">ILLUSTRATIVE IMAGE</span>
          </div>
          <div className="services-process-copy">
            <span className="eyebrow">Stage {String(activeStage + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </div>
      </div>
      <p className="services-image-disclaimer">Process visuals are illustrative; no verified construction-progress photography is included in the current project assets.</p>
    </section>
  )
}
