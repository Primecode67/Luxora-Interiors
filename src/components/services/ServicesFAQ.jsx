import { useState } from 'react'
import SectionHeading from '../SectionHeading'

const questions = [
  {
    question: 'What interior services are currently listed?',
    answer: 'The current service list includes residential interior design, room design, bathroom renovation, office interiors, full-home renovation and interior decoration.',
  },
  {
    question: 'Do you work on both residential and commercial interiors?',
    answer: 'Residential interior services and office interior design appear in the current service list. Commercial building construction is not listed.',
  },
  {
    question: 'Can I ask for help with one room or a whole home?',
    answer: 'Yes. The current list includes individual room design as well as full-home renovation. Share the scope of your project through the contact page.',
  },
  {
    question: 'How are project costs and timings determined?',
    answer: 'The website does not publish standard pricing or schedules. These details should be confirmed with the studio after discussing your brief and project requirements.',
  },
  {
    question: 'What happens during the initial consultation?',
    answer: 'The first step is understanding your needs, expectations and project requirements. The next steps depend on the agreed scope.',
  },
  {
    question: 'How do I get started?',
    answer: 'Use the contact button below to share a few details about your space and the kind of support you are looking for.',
  },
]

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState(-1)

  return (
    <section className="services-faq section-pad" id="services-faq">
      <div className="services-faq-heading" data-services-reveal>
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="A little more clarity."
          text="Answers reflect the information currently published on this website."
        />
      </div>
      <div className="services-faq-list">
        {questions.map(({ question, answer }, index) => {
          const isOpen = openIndex === index
          const panelId = `services-faq-panel-${index}`

          return (
            <article className={`services-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
              <h3>
                <button
                  aria-controls={panelId}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  type="button"
                >
                  <span>{question}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h3>
              <div
                aria-hidden={!isOpen}
                className="services-faq-panel"
                id={panelId}
                inert={!isOpen}
              >
                <div className="services-faq-panel-inner"><p>{answer}</p></div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
