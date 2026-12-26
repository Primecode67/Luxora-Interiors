import { useRef } from 'react'

export default function AboutGallery({ projects }) {
  const railRef = useRef(null)

  const moveRail = (direction) => {
    const rail = railRef.current
    if (!rail) return

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
    rail.scrollBy({ left: direction * rail.clientWidth * 0.78, behavior })
  }

  return (
    <section className="about-gallery section-pad">
      <div className="about-gallery-heading" data-about-reveal>
        <div>
          <span className="eyebrow">Visual References</span>
          <h2>Spaces, materials<br />and ideas.</h2>
          <p>Illustrative photographs from the existing project collection; these are not construction-progress records.</p>
        </div>
        <div className="about-gallery-controls" aria-label="Gallery controls">
          <button aria-label="Show previous images" onClick={() => moveRail(-1)} type="button">←</button>
          <button aria-label="Show next images" onClick={() => moveRail(1)} type="button">→</button>
        </div>
      </div>
      <div className="about-gallery-rail" ref={railRef} tabIndex="0" aria-label="Illustrative architectural image gallery">
        {projects.map((project) => (
          <figure className="about-gallery-card" key={project.id}>
            <div className="about-gallery-image">
              <img src={project.image} alt={`${project.category} design, illustrative photography`} loading="lazy" />
              <span className="about-image-credit">ILLUSTRATIVE IMAGE</span>
            </div>
            <figcaption>
              <span>{project.category}</span>
              <strong>{project.name}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="about-gallery-note">Swipe, scroll or use the arrows to explore. Genuine site-progress photographs were not present in the project assets.</p>
    </section>
  )
}
