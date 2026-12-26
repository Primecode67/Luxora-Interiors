import { Link } from 'react-router-dom'
import '../styles/footer.css'

const copyrightYear = 2026

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link className="footer-brand" to="/">LUXORA<span>INTERIORS</span></Link>
          <p>Considered interiors for exceptional everyday living.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/register">Register</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href="tel:+2349036306466">09036306466</a>
          <a href="https://wa.me/2349036306466" target="_blank" rel="noreferrer">WhatsApp: +234 903 630 6466</a>
          <a href="mailto:udochukwukulume2007@gmail.com">udochukwukulume2007@gmail.com</a>
        </div>
        <div>
          <h3>Follow</h3>
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="Pinterest">Pinterest</a>
          <a href="#" aria-label="LinkedIn">LinkedIn</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; {copyrightYear} Luxora Interiors</span>
        <span>Fictional studio concept</span>
      </div>
    </footer>
  )
}
