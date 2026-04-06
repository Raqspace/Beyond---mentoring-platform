import { Link, useParams, Navigate } from 'react-router-dom';
import { mentors } from '../data/mentors';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';

export function MentorProfile() {
  const { id } = useParams<{ id: string }>();
  const mentor = mentors.find((m) => m.id === id);

  if (!mentor) {
    return <Navigate to="/mentors" replace />;
  }

  return (
    <div className="page page-profile">
      <div className="container">
        <Link to="/mentors" className="back-link">
          ← Back to mentors
        </Link>
        <article className="profile">
          <header className="profile__header">
            <img
              className="profile__photo"
              src={mentor.photoUrl}
              alt=""
              width={140}
              height={140}
            />
            <div>
              <h1 className="profile__name">{mentor.name}</h1>
              <p className="profile__role">
                {mentor.title}
                {mentor.company ? ` · ${mentor.company}` : ''}
              </p>
              <p className="profile__availability">
                <strong>Availability:</strong> {mentor.availability}
              </p>
            </div>
          </header>

          <section className="profile__section" aria-labelledby="about">
            <h2 id="about">About</h2>
            <p>{mentor.bio}</p>
          </section>

          <section className="profile__section" aria-labelledby="areas">
            <h2 id="areas">Areas of mentoring</h2>
            <ul className="profile__list">
              {mentor.mentoringAreas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>

          <section className="profile__section" aria-labelledby="skills">
            <h2 id="skills">Skills</h2>
            <div className="profile__tags">
              {mentor.skills.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </section>

          <section className="profile__section" aria-labelledby="interests">
            <h2 id="interests">Interests</h2>
            <div className="profile__tags">
              {mentor.interests.map((i) => (
                <Tag key={i}>{i}</Tag>
              ))}
            </div>
          </section>

          <section
            className="profile__cta card card--elevated"
            aria-labelledby="connect"
          >
            <h2 id="connect">Connect</h2>
            <p>
              {mentor.email
                ? `Reach out at ${mentor.email} (demo placeholder).`
                : 'Request introduction through Beyond (demo).'}
            </p>
            <div className="profile__cta-row">
              <Button
                type="button"
                variant="primary"
                onClick={() =>
                  window.alert(
                    'Booking / request flow would open here (demo MVP).'
                  )
                }
              >
                Request mentorship
              </Button>
              <Button type="button" variant="secondary">
                Send a message
              </Button>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
