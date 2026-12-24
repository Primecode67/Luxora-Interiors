import { useState } from 'react'
import '../styles/contact.css'

export default function ContactForm() {
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      setStatus('Please complete all required fields.')
      form.reportValidity()
      return
    }

    setStatus('Thank you. Your enquiry has been captured for this frontend demo. This form is ready for a future backend.')
    form.reset()
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Full name
          <input name="name" type="text" placeholder="Your name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone number
          <input name="phone" type="tel" placeholder="+44 0000 000000" />
        </label>
        <label>
          Service interested in
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Residential Interior Design</option>
            <option>Living Room Design</option>
            <option>Bedroom Design</option>
            <option>Kitchen Design</option>
            <option>Bathroom Renovation</option>
            <option>Office Interior Design</option>
            <option>Full Home Renovation</option>
            <option>Interior Decoration</option>
          </select>
        </label>
      </div>
      <label>
        Project budget
        <select name="budget" required defaultValue="">
          <option value="" disabled>Select a range</option>
          <option>&pound;10k - &pound;25k</option>
          <option>&pound;25k - &pound;50k</option>
          <option>&pound;50k - &pound;100k</option>
          <option>&pound;100k+</option>
        </select>
      </label>
      <label>
        Tell us about your project
        <textarea name="message" rows="5" placeholder="Space, location and what you hope to achieve..." required />
      </label>
      <button className="button button--dark" type="submit">Send Enquiry</button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  )
}
