import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../../animations/gsap'
import { projectStages } from '../../data/about'
import { projects } from '../../data/projects'

export default function InteractiveProcess() {
  const [activeStage, setActiveStage] = useState(0)
  const imageRef = useRef(null)
  const motionPreference = useRef(null)

  useLayoutEffect(() => {
    motionPreference.current = window.matchMedia('(prefers-reduced-motion: reduce)')
    let context

    const animateImage = () => {
      context?.revert()
      context = undefined
      if (motionPreference.current.matches || !imageRef.current) return

      context = gsap.context(() => {
        gsap.fromTo(imageRef.current, {
          autoAlpha: 0.45,
          scale: 1.035,
          x: 12,
        }, {
          autoAlpha: 1,
          scale: 1,
          x: 0,
          duration: 0.65,
          ease: 'power2.out',
        })
      }, imageRef)
    }

    animateImage()
    motionPreference.current.addEventListener('change', animateImage)

    return () => {
      motionPreference.current?.removeEventListener('change', animateImage)
      context?.revert()
    }
  }, [activeStage])

  const [stageTitle, stageDescription] = projectStages[activeStage]
  const stageImage = projects[activeStage % projects.length]

  return (
    <section className="about-process section-pad" id="about-process">
      <div className="about-process-heading" data-about-reveal>
        <span className="eyebrow">From First Conversation to Handover</span>
        <h2>A clear process,<br />carefully considered.</h2>
      </div>
      <div className="about-process-layout">
        <div className="about-process-options" role="group" aria-label="Project stages">
          {projectStages.map(([title], index) => (
            <button
              aria-pressed={activeStage === index}
              className={`about-process-option${activeStage === index ? ' is-active' : ''}`}
              key={title}
              onClick={() => setActiveStage(index)}
              onFocus={() => setActiveStage(index)}
              onMouseEnter={() => setActiveStage(index)}
              type="button"
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span>{title}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div className="about-process-detail" aria-live="polite">
          <div className="about-process-image">
            <img
              alt={`${stageTitle} stage, shown with illustrative architectural photography`}
              key={stageImage.image}
              ref={imageRef}
              src={stageImage.image}
            />
            <span className="about-image-credit">ILLUSTRATIVE IMAGE</span>
          </div>
          <div className="about-process-copy">
            <span className="eyebrow">Stage {String(activeStage + 1).padStart(2, '0')}</span>
            <h3>{stageTitle}</h3>
            <p>{stageDescription}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
