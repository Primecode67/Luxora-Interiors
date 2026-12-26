export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-media">
        <img
          src="https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=2000&q=90"
          alt="Modern residential architecture, illustrative photography"
          fetchPriority="high"
        />
      </div>
      <div className="about-hero-overlay" />
      <div className="about-hero-content">
        <span className="eyebrow eyebrow--light">ABOUT OUR COMPANY</span>
        <h1>Building Beyond<br />Expectations.</h1>
        <p>We are committed to transforming architectural visions into exceptional spaces through thoughtful design, quality construction and attention to every detail.</p>
        <a className="button button--light" href="#about-story">
          DISCOVER OUR STORY <span aria-hidden="true">↘</span>
        </a>
      </div>
      <span className="about-image-credit">ILLUSTRATIVE ARCHITECTURAL PHOTOGRAPHY</span>
    </section>
  )
}
