import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../data/courses.js';
import javaImage from '../../assets/java.png';
import pythonImage from '../../assets/python.png';
import testingImage from '../../assets/test.png';

const filters = [
  ['all', 'All'],
  ['full-stack', 'Full Stack'],
  ['testing', 'Testing'],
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
    if (matchesSearch && category === 'all') return course.category !== 'ai';
    return matchesCategory && matchesSearch;
  }), [category, search]);

  function chooseCategory(nextCategory) {
    setCategory(nextCategory);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <main>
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
                <article className={`catalog-card${['java', 'python', 'testing'].includes(id) ? ' compact-course-card' : ''}`} data-category={course.category} data-search={course.searchTerms} key={id}>
                  <div className={`catalog-card-accent ${course.accent}`}>
                    <span className={['java', 'python', 'testing'].includes(id) ? 'course-image-icon' : ''}>
                      {id === 'java' && <img src={javaImage} alt="Java" />}
                      {id === 'python' && <img src={pythonImage} alt="Python" />}
                      {id === 'testing' && <img src={testingImage} alt="Automation Testing" />}
                      {!['java', 'python', 'testing'].includes(id) && course.icon}
                    </span>
                  </div>
                  <div className="catalog-card-content">
                    <p className="catalog-label">{course.label}</p>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <ul className="catalog-tech-stack" aria-label="Technology stack">
                      {course.techStack?.slice(0, ['java', 'python', 'testing'].includes(id) ? 4 : undefined).map((tech) => <li key={tech}>{tech}</li>)}
                    </ul>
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
