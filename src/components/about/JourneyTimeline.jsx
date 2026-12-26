import SectionHeading from '../SectionHeading'
import { journeyMilestones } from '../../data/about'

export default function JourneyTimeline() {
  return (
    <section className="about-journey section-pad" id="about-journey">
      <div className="about-journey-intro" data-about-reveal>
        <SectionHeading
          eyebrow="Our Journey"
          title="A story still being written."
          text="Milestone dates and company history are not recorded in the current project. Add verified details before publishing this timeline."
        />
      </div>
      <div className="about-journey-track">
        <span className="about-journey-line" aria-hidden="true">
          <span className="about-journey-line-fill" />
        </span>
        <ol>
          {journeyMilestones.map((milestone) => (
            <li className="about-journey-item" key={milestone.number}>
              <span className="about-journey-node">{milestone.number}</span>
              <span className="about-journey-date">DATE TO CONFIRM</span>
              <div>
                <h3>{milestone.title}</h3>
                <p>Verified milestone details to be added.</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
