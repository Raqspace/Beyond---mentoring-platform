import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__brand">Beyond</p>
          <p className="site-footer__blurb">
            Mentorship, opportunities, and resources for Black women and
            communities who deserve more access and support.
          </p>
        </div>
        <div className="site-footer__cols">
          <div>
            <p className="site-footer__heading">Explore</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/mentors">Find a mentor</Link>
              </li>
              <li>
                <Link to="/internships">Internships</Link>
              </li>
              <li>
                <Link to="/training">Training near you</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="site-footer__heading">Participate</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/mentors">Become a mentor</Link>
              </li>
              <li>
                <Link to="/resources">Resources</Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="site-footer__legal">
          © {new Date().getFullYear()} Beyond. Demo MVP — mock data for
          illustration.
        </p>
      </div>
    </footer>
  );
}
