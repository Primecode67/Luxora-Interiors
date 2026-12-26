import { useState } from 'react'
import SectionHeading from '../SectionHeading'
import { aboutQuestions } from '../../data/about'

export default function AboutFAQ() {
  const [openQuestion, setOpenQuestion] = useState(-1)

  return (
    <section className="about-faq section-pad" id="about-faq">
      <SectionHeading
        eyebrow="Common Questions"
        title="A few helpful answers."
        text="Where the current site does not confirm a service or process detail, the answer says so rather than making a promise."
      />
      <div className="about-faq-list">
        {aboutQuestions.map(({ question, answer }, index) => {
          const isOpen = openQuestion === index
          const panelId = `about-faq-panel-${index}`

          return (
            <article className={`about-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
              <h3>
                <button
                  aria-controls={panelId}
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? -1 : index)}
                  type="button"
                >
                  <span>{question}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h3>
              <div
                aria-hidden={!isOpen}
                className="about-faq-panel"
                id={panelId}
                inert={!isOpen}
              >
                <div className="about-faq-panel-inner"><p>{answer}</p></div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
