import { Link } from 'react-router-dom'

export default function ServiceCard({ service, index }) {
  return (
    <article className="service-card reveal">
      <div className="service-card-image image-reveal">
        <img src={service.image} alt={service.title} />
        <span>{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="service-card-copy">
        <h3>{service.title}</h3>
        <p>{service.short}</p>
        <Link to="/contact" className="text-link">Enquire <span>&rarr;</span></Link>
      </div>
    </article>
  )
}
