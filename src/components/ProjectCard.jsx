import { Link } from 'react-router-dom'

export default function ProjectCard({ project, onOpen, reveal = true }) {
  return (
    <article className={`project-card${reveal ? ' reveal' : ''}`}>
      {onOpen ? (
        <button type="button" className="project-card-button" onClick={(event) => onOpen(project, event)}>
          <div className="project-card-image image-reveal">
            <img src={project.image} alt={project.name} />
          </div>
          <div className="project-card-copy">
            <span>{project.category}</span>
            <h3>{project.name}</h3>
          </div>
        </button>
      ) : (
        <Link to="/projects" className="project-card-button">
          <div className="project-card-image image-reveal">
            <img src={project.image} alt={project.name} />
          </div>
          <div className="project-card-copy">
            <span>{project.category}</span>
            <h3>{project.name}</h3>
          </div>
        </Link>
      )}
    </article>
  )
}
