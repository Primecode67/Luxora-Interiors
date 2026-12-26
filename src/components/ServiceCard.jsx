export default function ServiceCard({ service, index, active, onSelect }) {
  return (
    <button
      className={`service-selector${active ? ' is-active' : ''}`}
      type="button"
      aria-pressed={active}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={onSelect}
    >
      <span className="service-selector-number">{String(index + 1).padStart(2, '0')}</span>
      <span className="service-selector-title">{service.title}</span>
    </button>
  )
}
