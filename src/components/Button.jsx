import { Link } from 'react-router-dom'

export default function Button({ to, children, variant = 'light', onClick, type = 'button' }) {
  const className = `button button--${variant}`
  if (to) return <Link className={className} to={to} onClick={onClick}>{children}</Link>
  return <button className={className} type={type} onClick={onClick}>{children}</button>
}
