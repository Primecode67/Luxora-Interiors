import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import Button from '../components/Button'
import usePageAnimations from '../animations/usePageAnimations'
import { projects } from '../data/projects'
import '../styles/projects.css'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const featuredProject = projects[0]
  const heroImage = projects[projects.length - 1].image
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)
  const triggerRef = useRef(null)
  const dialogOpenRef = useRef(false)
  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const visibleProjects = filter === 'All'
    ? projects.filter((project) => project.id !== featuredProject.id)
    : projects.filter((project) => project.category === filter)
  const selectedIndex = projects.findIndex((project) => project.id === selected?.id)
  const isDialogOpen = Boolean(selected)
  const pageRef = usePageAnimations()

  const openProject = useCallback((project, event) => {
    triggerRef.current = event.currentTarget
    dialogOpenRef.current = true
    setSelected(project)
  }, [])
  const closeProject = useCallback(() => {
    dialogOpenRef.current = false
    setSelected(null)
  }, [])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  useEffect(() => {
    if (!isDialogOpen) return undefined
    closeButtonRef.current?.focus()
    return () => {
      if (!dialogOpenRef.current) triggerRef.current?.focus()
    }
  }, [isDialogOpen])

  useEffect(() => {
    if (!selected) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeProject()
      if (event.key === 'ArrowRight') setSelected(projects[(selectedIndex + 1) % projects.length])
      if (event.key === 'ArrowLeft') setSelected(projects[(selectedIndex - 1 + projects.length) % projects.length])
      if (event.key === 'Tab' && modalRef.current) {
        const focusable = [...modalRef.current.querySelectorAll('button:not(:disabled), a[href]')]
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected, selectedIndex, closeProject])

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="page-hero projects-hero">
          <img src={heroImage} alt="Illustrative architecture and interior photograph" />
          <div className="page-hero-overlay" />
          <div className="page-hero-content">
            <span className="eyebrow eyebrow--light">Selected Work</span>
            <h1>Spaces with a<br />sense of belonging.</h1>
            <a className="button button--light" href="#portfolio">Explore the portfolio <span aria-hidden="true">↘</span></a>
          </div>
          <span className="projects-image-note">ILLUSTRATIVE PHOTOGRAPHY</span>
        </section>

        {filter === 'All' && (
          <section className="projects-featured section-pad" aria-labelledby="featured-project-title">
            <div className="projects-featured-image">
              <img src={featuredProject.image} alt={`${featuredProject.name}, illustrative interior photography`} />
              <span className="projects-image-note">ILLUSTRATIVE PHOTOGRAPHY</span>
            </div>
            <div className="projects-featured-copy">
              <span className="eyebrow">Featured project · {featuredProject.category}</span>
              <h2 id="featured-project-title">{featuredProject.name}</h2>
              <p>{featuredProject.description}</p>
              <button className="text-link projects-open-link" type="button" onClick={(event) => openProject(featuredProject, event)}>
                Explore project <span aria-hidden="true">↗</span>
              </button>
            </div>
          </section>
        )}

        <section className="portfolio section-pad">
          <div className="portfolio-head">
            <SectionHeading
              eyebrow="Portfolio"
              title="Selected projects."
              text="Explore the current portfolio records by space type. Project photography is illustrative and is not verified documentation of completed LUXORA work."
            />
            <div className="filters" role="group" aria-label="Filter projects by category">
              {categories.map((category) => (
                <button
                  type="button"
                  className={filter === category ? 'active' : ''}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                  key={category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="portfolio-grid" aria-live="polite">
            {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={openProject} reveal={false} />)}
          </div>
          {visibleProjects.length === 0 && <p className="portfolio-empty">No projects are listed in this category yet.</p>}
        </section>

        {selected && (
          <div
            className="project-modal"
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} project details`}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeProject()
            }}
          >
            <button ref={closeButtonRef} className="modal-close" type="button" aria-label="Close project" onClick={closeProject}>Close <span>&times;</span></button>
            <div className="modal-image">
              <img src={selected.image} alt={`${selected.name}, illustrative interior photography`} />
              <span className="projects-image-note">ILLUSTRATIVE PHOTOGRAPHY</span>
            </div>
            <div className="modal-copy">
              <span className="eyebrow">{selected.category}</span>
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>
              <dl><div><dt>Location</dt><dd>{selected.location}</dd></div><div><dt>Year</dt><dd>{selected.year}</dd></div></dl>
              <p className="modal-disclaimer">Portfolio photography is illustrative; it is not verified documentation of this project.</p>
              <div className="modal-project-nav">
                <button type="button" onClick={() => setSelected(projects[(selectedIndex - 1 + projects.length) % projects.length])}>← Previous</button>
                <span>{String(selectedIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                <button type="button" onClick={() => setSelected(projects[(selectedIndex + 1) % projects.length])}>Next →</button>
              </div>
            </div>
          </div>
        )}

        <section className="page-cta projects-cta">
          <div>
            <span className="eyebrow eyebrow--light">Your Project</span>
            <h2>Begin with a conversation.</h2>
          </div>
          <Button to="/contact" variant="light">Discuss your project</Button>
        </section>
      </main>
      <Footer />
    </>
  )
}
