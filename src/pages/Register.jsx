import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import usePageAnimations from '../animations/usePageAnimations'
import { projects } from '../data/projects'
import '../styles/register.css'

export default function Register() {
  const pageRef = usePageAnimations()

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="page-hero register-hero">
          <img src={projects[1].image} alt="Illustrative bedroom interior photograph" />
          <div className="page-hero-overlay" />
          <div className="page-hero-content">
            <span className="eyebrow eyebrow--light">LUXORA Membership</span>
            <h1>A more considered way to begin.</h1>
            <p>Registration is being prepared. We will only enable account creation once a secure account service is connected.</p>
          </div>
          <span className="register-image-note">ILLUSTRATIVE PHOTOGRAPHY</span>
        </section>

        <section className="register-section section-pad">
          <div className="register-intro">
            <span className="eyebrow">Account Registration</span>
            <h2>Join the LUXORA community.</h2>
            <p>This page does not create accounts or collect credentials. Secure registration requires an authentication service, which is not currently configured for this project.</p>
            <Link className="register-contact-link" to="/contact?service=Premium%20Membership">Contact us about membership <span aria-hidden="true">↗</span></Link>
          </div>

          <div className="register-form-card">
            <div className="register-status">
              <span aria-hidden="true" />
              Registration not yet available
            </div>
            <h3>Create your account</h3>
            <p className="register-form-intro">The sign-up form will be enabled when secure account services are ready.</p>
            <form className="register-form" onSubmit={(event) => event.preventDefault()} aria-describedby="register-form-notice">
              <fieldset disabled>
                <label>
                  Full name
                  <input name="name" type="text" autoComplete="name" placeholder="Your name" />
                </label>
                <label>
                  Email address
                  <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
                </label>
                <label>
                  Password
                  <input name="password" type="password" autoComplete="new-password" placeholder="Available when registration opens" />
                </label>
                <button className="button button--dark" type="submit" disabled>Create account</button>
              </fieldset>
              <p id="register-form-notice" className="register-form-notice">No personal information is submitted or stored here. Membership purchases and payments are not enabled.</p>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
