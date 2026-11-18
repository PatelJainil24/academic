import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../data/courses.js';

const filters = [
  ['all', 'All'],
  ['full-stack', 'Full Stack'],
  ['testing', 'Testing'],
  ['ai', 'AI'],
];

export default function CoursesPage({ search, setSearch }) {
  const [category, setCategory] = useState('all');
  const catalogRef = useRef(null);

  useEffect(() => {
    document.title = 'Courses — EduMall';
  }, []);

  const visibleCourses = useMemo(() => Object.entries(courses).filter(([, course]) => {
    const matchesCategory = category === 'all' || course.category === category;
    const matchesSearch = !search.trim() || course.searchTerms.includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, search]);

  function chooseCategory(nextCategory) {
    setCategory(nextCategory);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <main>
        <section className="catalog-hero">
          <div className="container catalog-hero-inner">
            <div>
              <p className="eyebrow">Build job-ready skills</p>
              <h1>Explore our courses</h1>
              <p>Choose a learning path and start building practical, industry-focused skills today.</p>
            </div>
            <div className="catalog-count"><strong>4</strong><span>career-focused<br />courses</span></div>
          </div>
        </section>

        <section className="catalog-section" id="catalog" ref={catalogRef} aria-labelledby="catalog-title">
          <div className="container">
            <div className="catalog-toolbar">
              <div>
                <h2 id="catalog-title">All courses</h2>
                <p id="result-count">Showing {visibleCourses.length} {visibleCourses.length === 1 ? 'course' : 'courses'}</p>
              </div>
              <div className="catalog-filters" role="group" aria-label="Filter courses">
                {filters.map(([value, label]) => (
                  <button className={category === value ? 'active' : ''} type="button" data-category={value} key={value} onClick={() => chooseCategory(value)}>{label}</button>
                ))}
              </div>
            </div>

            <div className="catalog-grid">
              {visibleCourses.map(([id, course]) => (
                <article className="catalog-card" data-category={course.category} data-search={course.searchTerms} key={id}>
                  <div className={`catalog-card-accent ${course.accent}`}><span>{course.icon}</span></div>
                  <div className="catalog-card-content">
                    <p className="catalog-label">{course.label}</p>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <ul><li>{course.duration}</li><li>{course.format}</li></ul>
                    <Link className="button button-primary view-course" to={`/course-details?course=${id}`}>View Details <span>→</span></Link>
                  </div>
                </article>
              ))}
            </div>
            {visibleCourses.length === 0 && (
              <div className="catalog-empty" id="catalog-empty">
                <span>⌕</span>
                <h3>No courses found</h3>
                <p>Try another search or show all courses.</p>
                <button id="reset-courses" type="button" className="button button-primary" onClick={() => {
                  setSearch('');
                  setCategory('all');
                }}>Show all courses</button>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
