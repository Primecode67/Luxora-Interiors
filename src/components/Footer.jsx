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
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Visit</h3>
          <p>18 Berkeley Square<br />London, W1J 6BD</p>
          <a href="tel:+442079460185">+44 (0)20 7946 0185</a>
          <a href="mailto:studio@luxora-interiors.com">studio@luxora-interiors.com</a>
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
