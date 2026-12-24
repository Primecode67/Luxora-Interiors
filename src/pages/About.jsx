import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import usePageAnimations from '../animations/usePageAnimations'
import '../styles/about.css'

export default function About() {
  const pageRef = usePageAnimations()

  return (
    <>
      <Navbar />
      <main ref={pageRef}>
        <section className="page-hero about-hero">
          <img src="https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=2000&q=90" alt="Luxora designed residence" />
          <div className="page-hero-overlay" />
          <div className="page-hero-content"><span className="eyebrow eyebrow--light">About Luxora</span><h1>Designing for the way<br />you truly live.</h1></div>
        </section>

        <section className="about-intro section-pad">
          <SectionHeading eyebrow="Our Studio" title="Interiors of enduring character." />
          <div className="about-intro-grid">
            <p className="reveal">LUXORA is an independent interior design studio creating distinctive homes and thoughtful commercial spaces across the UK and beyond.</p>
            <div className="reveal"><p>Founded on the belief that great design should feel both inspiring and effortless, our studio brings architecture, interiors and decoration together under one considered vision.</p><p>We work quietly, collaboratively and with meticulous attention to the life that will unfold within each space.</p></div>
          </div>
        </section>

        <section className="story section-pad">
          <div className="story-image image-reveal"><img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85" alt="Curated living room" /></div>
          <div className="story-copy reveal">
            <SectionHeading eyebrow="Our Story" title="From a clear vision to a complete design studio." />
            <p>LUXORA began with a simple idea: to make the experience of creating beautiful interiors feel as considered as the finished room. What started as a small residential practice has grown into a collaborative studio known for timeless spaces and deeply personal service.</p>
            <p>Today, our designers, architects and makers work together to shape every scale of an environment, from the first spatial plan to the final piece of art.</p>
          </div>
        </section>

        <section className="values section-pad">
          <SectionHeading eyebrow="What Guides Us" title="Our philosophy." align="center" />
          <div className="values-grid">
            {[
              ['01', 'Beauty', 'We seek a quiet, enduring beauty rooted in proportion, material and light.'],
              ['02', 'Purpose', 'Every choice should have meaning and make daily life feel easier.'],
              ['03', 'Harmony', 'We create cohesive environments where objects, architecture and people belong together.'],
            ].map(([number, title, text]) => (
              <article className="value-card reveal" key={title}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section className="mission section-pad">
          <div className="mission-copy reveal">
            <span className="eyebrow">Mission</span>
            <h2>To make every space feel unmistakably its own.</h2>
          </div>
          <div className="mission-copy reveal">
            <span className="eyebrow">Vision</span>
            <h2>To set a new standard for thoughtful, lasting and deeply human interiors.</h2>
          </div>
        </section>

        <section className="approach section-pad">
          <SectionHeading eyebrow="Our Approach" title="A clear process, carefully led." />
          <div className="approach-grid">
            {[
              ['01', 'Discover', 'We listen, explore and uncover what matters most.'],
              ['02', 'Define', 'We establish the direction, materials and spatial plan.'],
              ['03', 'Design', 'We develop every room, detail and furnishing concept.'],
              ['04', 'Deliver', 'We coordinate installation and bring the vision to life.'],
            ].map(([number, title, text]) => <div className="approach-item reveal" key={title}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </section>

        <section className="team section-pad">
          <SectionHeading eyebrow="Meet the Team" title="Creative minds, one shared vision." />
          <div className="team-grid">
            {[
              ['Alexandra Rowe', 'Founder & Creative Director', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=85'],
              ['Theo Laurent', 'Interior Architect', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85'],
              ['Maya Chen', 'Senior Interior Designer', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85'],
            ].map(([name, role, image]) => (
              <article className="team-card reveal" key={name}><div><img src={image} alt={name} /></div><h3>{name}</h3><p>{role}</p></article>
            ))}
          </div>
        </section>

        <section className="page-cta">
          <div><span className="eyebrow">Work With Us</span><h2>Have a project in mind?</h2></div>
          <Button to="/contact" variant="light">Start a Conversation</Button>
        </section>
      </main>
      <Footer />
    </>
  )
}
