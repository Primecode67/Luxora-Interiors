import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import '../styles/navbar.css'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/register', 'Register'],
  ['/projects', 'Projects'],
  ['/contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <Link className="brand" to="/" aria-label="LUXORA Interiors home" onClick={() => setOpen(false)}>
        <span>LUXORA</span>
        <small>INTERIORS</small>
      </Link>

      <button
        className={`menu-toggle ${open ? 'menu-toggle--open' : ''}`}
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>

      <nav className={`nav-links ${open ? 'nav-links--open' : ''}`} aria-label="Main navigation">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)} end={to === '/'}>
            {label}
          </NavLink>
        ))}
        <Link className="nav-consult" to="/contact" onClick={() => setOpen(false)}>
          Book a Consultation
        </Link>
      </nav>
    </header>
  )
}
