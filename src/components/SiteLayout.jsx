import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Brand({ home = false }) {
  return (
    <Link className={`brand${home ? '' : ' footer-brand'}`} to="/" aria-label="EduMall home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 44 44">
          <path d="M22 3 7 10v12c0 9.5 6.4 16.4 15 19 8.6-2.6 15-9.5 15-19V10L22 3Z" />
          <path d="m13 16 9-5 9 5-9 5-9-5Zm3 3.5V26l6 3 6-3v-6.5" />
        </svg>
      </span>
      <span>EduMall</span>
    </Link>
  );
}

function SocialLinks({ onToast }) {
  return (
    <div className="socials" aria-label="Social links">
      {['X', 'f', '◎', 'in'].map((label, index) => (
        <a
          href="#"
          aria-label={['Twitter', 'Facebook', 'Instagram', 'LinkedIn'][index]}
          key={label}
          onClick={(event) => {
            event.preventDefault();
            onToast(activePage === 'home'
              ? 'This demo link is ready to connect to your final destination.'
              : 'This demo link is ready for your social profile.');
          }}
        >
          {label}
        </a>
      ))}
    </div>
  );
}

export function SiteHeader({ activePage, onToast, courseSearch, onCourseSearchChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const searchInput = useRef(null);
  const navigate = useNavigate();
  const searchValue = activePage === 'courses' ? courseSearch : search;

  function submitSearch(event) {
    event.preventDefault();
    const term = searchValue.trim();
    if (!term && activePage === 'home') {
      searchInput.current?.focus();
      onToast('Type a skill or course to begin searching.');
      return;
    }
    navigate(term ? `/courses?q=${encodeURIComponent(term)}` : '/courses');
    setMenuOpen(false);
  }

  return (
    <header className="site-header" id={activePage === 'home' ? 'top' : undefined}>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="contact-list">
            <a href="tel:+8819906886" aria-label="Call EduMall">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92z" /></svg>
              (+88) 1990 6886
            </a>
            <span className="contact-divider" />
            <a href="mailto:hello@edumall.com">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><path d="m22 6-10 7L2 6" /></svg>
              hello@edumall.com
            </a>
          </div>
          <div className="topbar-actions">
            <Link to="/#register">Log in</Link>
            <span className="contact-divider" />
            <Link to="/#register">Register</Link>
            <SocialLinks onToast={onToast} />
          </div>
        </div>
      </div>
      <nav className="navbar" aria-label="Main navigation">
        <div className="container nav-inner">
          <Brand home />
          <form className="nav-search" role="search" onSubmit={submitSearch}>
            <label className="sr-only" htmlFor="site-search">Search courses</label>
            <input
              ref={searchInput}
              id="site-search"
              name="q"
              type="search"
              placeholder="Search courses..."
              autoComplete="off"
              value={searchValue}
              onChange={(event) => {
                if (activePage === 'courses') onCourseSearchChange(event.target.value);
                else setSearch(event.target.value);
              }}
            />
            <button type="submit" aria-label="Submit search">
              <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            </button>
          </form>
          <button
            className="mobile-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
          <div className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
            <Link className={activePage === 'home' ? 'active' : ''} to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link className={activePage === 'courses' || activePage === 'details' ? 'active' : ''} to="/courses" onClick={() => setMenuOpen(false)}>Courses</Link>
            <Link to="/#about" onClick={() => setMenuOpen(false)}>About</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter({ variant = 'home', onToast }) {
  const links = variant === 'home'
    ? [['Privacy', '#privacy'], ['Terms', '#terms'], ['Help', '#help']]
    : variant === 'courses'
      ? [['About', '/#about'], ['Contact', '/#register'], ['Home', '/']]
      : [['About', '/#about'], ['Contact', '/#register'], ['Courses', '/courses']];

  return (
    <footer>
      <div className="container footer-inner">
        <Brand />
        <p>© {new Date().getFullYear()} EduMall. Crafted for curious minds.</p>
        <div>
          {links.map(([label, href]) => href.startsWith('#')
            ? <a href={href} key={label} onClick={(event) => {
              event.preventDefault();
              onToast('This demo link is ready to connect to your final destination.');
            }}>{label}</a>
            : <Link to={href} key={label}>{label}</Link>)}
        </div>
      </div>
    </footer>
  );
}

export function Toast({ message }) {
  return <div className={`toast${message ? ' show' : ''}`} role="status" aria-live="polite">{message}</div>;
}
