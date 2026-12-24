import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import usePageAnimations from '../animations/usePageAnimations'
import { projects } from '../data/projects'
import '../styles/projects.css'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter)
  const pageRef = usePageAnimations([filter])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="page-hero projects-hero">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90" alt="Luxora project interior" />
          <div className="page-hero-overlay" />
          <div className="page-hero-content"><span className="eyebrow eyebrow--light">Selected Work</span><h1>Spaces with a<br />sense of belonging.</h1></div>
        </section>

        <section className="portfolio section-pad">
          <div className="portfolio-head">
            <SectionHeading eyebrow="Portfolio" title="Selected projects." />
            <div className="filters" aria-label="Filter projects">
              {categories.map((category) => (
                <button type="button" className={filter === category ? 'active' : ''} onClick={() => setFilter(category)} key={category}>{category}</button>
              ))}
            </div>
          </div>
          <div className="portfolio-grid">
            {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}
          </div>
        </section>

        {selected && (
          <div className="project-modal" role="dialog" aria-modal="true" aria-label={selected.name}>
            <button className="modal-close" type="button" aria-label="Close project" onClick={() => setSelected(null)}>Close <span>&times;</span></button>
            <div className="modal-image"><img src={selected.image} alt={selected.name} /></div>
            <div className="modal-copy">
              <span className="eyebrow">{selected.category}</span>
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>
              <dl><div><dt>Location</dt><dd>{selected.location}</dd></div><div><dt>Year</dt><dd>{selected.year}</dd></div></dl>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
