import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `nav__link${isActive ? ' nav__link--active' : ''}`;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-header">
      <div className="container nav-bar">
        <NavLink to="/" className="nav__brand" end onClick={() => setOpen(false)}>
          <span className="nav__logo">Beyond</span>
          <span className="nav__tagline">Mentorship &amp; opportunity</span>
        </NavLink>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">Menu</span>
          <span className="nav__toggle-bar" aria-hidden />
          <span className="nav__toggle-bar" aria-hidden />
        </button>

        <nav
          id="primary-nav"
          className={`nav__links${open ? ' nav__links--open' : ''}`}
          aria-label="Main"
        >
          <NavLink to="/" className={navLinkClass} end onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink
            to="/mentors"
            className={navLinkClass}
            onClick={() => setOpen(false)}
          >
            Mentors
          </NavLink>
          <NavLink
            to="/resources"
            className={navLinkClass}
            onClick={() => setOpen(false)}
          >
            Resources
          </NavLink>
          <NavLink
            to="/internships"
            className={navLinkClass}
            onClick={() => setOpen(false)}
          >
            Internships
          </NavLink>
          <NavLink
            to="/training"
            className={navLinkClass}
            onClick={() => setOpen(false)}
          >
            Training Near You
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
