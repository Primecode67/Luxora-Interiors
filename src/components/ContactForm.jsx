import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../styles/contact.css'

const emailAddress = 'udochukwukulume2007@gmail.com'
const serviceOptions = [
  'Residential Interior Design',
  'Living Room Design',
  'Bedroom Design',
  'Kitchen Design',
  'Bathroom Renovation',
  'Office Interior Design',
  'Full Home Renovation',
  'Interior Decoration',
  'Premium Membership',
]

export default function ContactForm() {
  const [status, setStatus] = useState('')
  const [searchParams] = useSearchParams()
  const requestedService = searchParams.get('service')
  const initialService = serviceOptions.includes(requestedService) ? requestedService : ''

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const fields = new FormData(form)
    const body = [
      `Name: ${fields.get('name')}`,
      `Email: ${fields.get('email')}`,
      `Phone: ${fields.get('phone') || 'Not provided'}`,
      `Service: ${fields.get('service')}`,
      '',
      'Project message:',
      fields.get('message'),
    ].join('\n')
    const subject = `LUXORA project enquiry — ${fields.get('service')}`

    setStatus('Your email application should open with this enquiry ready to send. This website does not send or store form submissions.')
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-describedby="contact-form-note">
      <div className="contact-form-heading">
        <span className="eyebrow">Project Enquiry</span>
        <h2>Tell us about your space.</h2>
        <p>Complete the fields below to prepare an enquiry in your email application.</p>
      </div>
      <div className="form-row">
        <label>
          Full name
          <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone number
          <input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" />
        </label>
        <label>
          Service of interest
          <select name="service" required defaultValue={initialService}>
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
          </select>
        </label>
      </div>
      <label>
        Your message
        <textarea name="message" rows="5" placeholder="Tell us about the space and what you hope to achieve..." required />
      </label>
      <button className="button button--dark" type="submit">Prepare Email Enquiry <span aria-hidden="true">↗</span></button>
      <p id="contact-form-note" className="contact-form-note">Your email app opens to send the message; this website does not store your details.</p>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  )
}
