import { Link } from 'react-router-dom';

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Mentorship &amp; opportunity, in one place</p>
            <h1 className="hero__title">Welcome to Beyond</h1>
            <p className="hero__lead">
              A supportive platform for Black women and underrepresented
              communities to find mentors, internships, training, and resources
              that match your skills, interests, and goals.
            </p>
            <div className="hero__ctas">
              <Link to="/mentors" className="btn btn--primary hero__cta-primary">
                Find a Mentor
              </Link>
              <Link
                to="/mentors"
                className="btn btn--secondary hero__cta-secondary"
              >
                Become a Mentor
              </Link>
            </div>
          </div>
          <div className="hero__panel" aria-hidden>
            <div className="hero__stat">
              <span className="hero__stat-num">1:1</span>
              <span className="hero__stat-label">Human-centered matching</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-num">∞</span>
              <span className="hero__stat-label">Room for your whole story</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="mission-heading">
        <div className="container prose">
          <h2 id="mission-heading">Our mission</h2>
          <p>
            Beyond exists to close the gap between ambition and access. We
            believe everyone deserves mentors who understand their context,
            opportunities that fit their path, and resources that feel
            tangible—not abstract.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="problem-heading">
        <div className="container two-col">
          <div>
            <h2 id="problem-heading">The problem we see</h2>
            <p>
              Too many talented people still lack clear routes to mentorship,
              internships, and local training. Information is scattered,
              networks can feel closed, and guidance rarely meets people where
              they are.
            </p>
          </div>
          <div>
            <h2 id="impact-heading">What we aim to unlock</h2>
            <ul className="impact-list">
              <li>Meaningful mentor connections—not generic advice</li>
              <li>Discovery by skills and interests, not just titles</li>
              <li>Internships and programs you can actually apply to</li>
              <li>In-person training options in cities near you</li>
              <li>Curated resources for sustainable career growth</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--accent-bleed">
        <div className="container cta-band">
          <h2 className="cta-band__title">Ready to take the next step?</h2>
          <p className="cta-band__text">
            Browse mentors, explore internships, or find training in your area.
          </p>
          <div className="cta-band__actions">
            <Link to="/mentors" className="btn btn--primary">
              Find a Mentor
            </Link>
            <Link to="/internships" className="btn btn--ghost-light">
              View Internships
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
