import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { courseCategories, courses } from '../data/courses.js';
import javaImage from '../../assets/java.png';
import pythonImage from '../../assets/python.png';
import testingImage from '../../assets/test.png';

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

export function SiteHeader({ activePage, onToast }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(courseCategories[0].id);
  const coursesMenuRef = useRef(null);
  const location = useLocation();
  const activeCategory = courseCategories.find(({ id }) => id === selectedCategory);

  useEffect(() => {
    setCoursesOpen(false);
    setMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!coursesOpen) return undefined;

    function closeOnOutsideClick(event) {
      if (!coursesMenuRef.current?.contains(event.target)) setCoursesOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') setCoursesOpen(false);
    }

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [coursesOpen]);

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
          <button
            className="mobile-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => {
              setMenuOpen((open) => !open);
              setCoursesOpen(false);
            }}
          >
            <span /><span /><span />
          </button>
          <div className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
            <Link className={activePage === 'home' ? 'active' : ''} to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <div
              className="courses-nav-item"
              ref={coursesMenuRef}
              onMouseEnter={() => setCoursesOpen(true)}
              onMouseLeave={() => setCoursesOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setCoursesOpen(false);
              }}
            >
              <button
                className={`courses-nav-trigger${activePage === 'courses' || activePage === 'details' ? ' active' : ''}${coursesOpen ? ' expanded' : ''}`}
                type="button"
                aria-expanded={coursesOpen}
                aria-controls="courses-mega-menu"
                onClick={() => setCoursesOpen(true)}
              >
                Courses <span className="courses-nav-chevron" aria-hidden="true">⌄</span>
              </button>
              <div
                className={`courses-mega-menu${coursesOpen ? ' open' : ''}`}
                id="courses-mega-menu"
                aria-hidden={!coursesOpen}
                inert={!coursesOpen}
              >
                <div className="mega-menu-categories" aria-label="Course categories">
                  {courseCategories.map((category) => (
                    <button
                      className={`mega-category${selectedCategory === category.id ? ' active' : ''}`}
                      type="button"
                      key={category.id}
                      aria-pressed={selectedCategory === category.id}
                      onMouseEnter={() => setSelectedCategory(category.id)}
                      onFocus={() => setSelectedCategory(category.id)}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <span className="mega-category-icon" aria-hidden="true">{category.icon}</span>
                      <span className="mega-category-copy">
                        <strong>{category.title}</strong>
                        <small>{category.courseIds.length} {category.courseIds.length === 1 ? 'course' : 'courses'}</small>
                      </span>
                      <span className="mega-category-arrow" aria-hidden="true">›</span>
                    </button>
                  ))}
                </div>
                <div className="mega-menu-content">
                  <p className="mega-menu-eyebrow">{activeCategory.title} courses</p>
                  <div className="mega-course-list">
                    {activeCategory.courseIds.map((courseId, index) => {
                      const course = courses[courseId];
                      return (
                        <Link
                          className="mega-course-card"
                          to={`/course-details?course=${courseId}`}
                          key={courseId}
                          onClick={() => {
                            setCoursesOpen(false);
                            setMenuOpen(false);
                          }}
                        >
                          <span className={`mega-course-icon ${course.accent}`} aria-hidden="true">
                            {courseId === 'java' && <img src={javaImage} alt="" />}
                            {courseId === 'python' && <img src={pythonImage} alt="" />}
                            {courseId === 'testing' && <img src={testingImage} alt="" />}
                          </span>
                          <span className="mega-course-copy">
                            <strong>{activeCategory.courseTitles[index]}</strong>
                            <small>{course.duration} <span aria-hidden="true">·</span> {course.level}</small>
                          </span>
                          <span className="mega-course-arrow" aria-hidden="true">→</span>
                        </Link>
                      );
                    })}
                  </div>
                  <Link
                    className="mega-menu-all"
                    to="/courses"
                    onClick={() => {
                      setCoursesOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    Explore all courses <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
            <Link className={activePage === 'contact' ? 'active' : ''} to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
          <div className="nav-actions">
            <a className="nav-phone" href="tel:+919737483040" aria-label="Call TOPS Technologies at +91 97374 83040">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92z" /></svg>
              <span>+91 97374 83040</span>
            </a>
            <Link className="nav-inquire" to="/?inquire=1" onClick={() => setMenuOpen(false)}>Inquire Now</Link>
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
