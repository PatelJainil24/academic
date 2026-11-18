import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { courses } from '../data/courses.js';

export default function CourseDetailsPage() {
  const [searchParams] = useSearchParams();
  const requestedCourse = searchParams.get('course');
  const courseKey = Object.hasOwn(courses, requestedCourse) ? requestedCourse : 'java';
  const course = courses[courseKey];
  const [openModule, setOpenModule] = useState(null);

  useEffect(() => {
    document.title = `${course.title} — EduMall`;
  }, [course.title]);

  useEffect(() => {
    const requestedModule = Number(searchParams.get('module'));
    setOpenModule(Number.isInteger(requestedModule) && requestedModule > 0 && requestedModule <= course.modules.length
      ? requestedModule - 1
      : null);
  }, [searchParams, course.modules.length]);

  return (
    <>
      <main>
        <section className="detail-hero">
          <div className="container">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span>›</span><Link to="/courses">Courses</Link><span>›</span>              <span id="breadcrumb-course">{course.title}</span>
            </nav>
            <div className="detail-hero-grid">
              <div id="detail-icon" className={`detail-course-icon ${course.accent}`}>{course.icon}</div>
              <div className="detail-heading">
                <p className="eyebrow" id="detail-label">{course.label}</p>
                <h1 id="detail-title">{course.title}</h1>
                <p id="detail-description">{course.description}</p>
              </div>
            </div>
            <div className="course-facts">
              <span><small>Duration</small><strong id="detail-duration">{course.duration}</strong></span>
              <span><small>Level</small><strong id="detail-level">{course.level}</strong></span>
              <span><small>Learning</small><strong>Mentor supported</strong></span>
              <span><small>Access</small><strong>Lifetime</strong></span>
            </div>
          </div>
        </section>

        <section className="detail-content" id="curriculum">
          <div className="container detail-layout">
            <div className="curriculum-card">
              <div className="modules-heading">
                <div><p className="eyebrow">Course curriculum</p><h2>What you will learn</h2></div>
                <span id="module-count">{course.modules.length} modules</span>
              </div>
              <div className="module-list" id="module-list">
                {course.modules.map((module, index) => {
                  const isOpen = openModule === index;
                  const panelId = `module-panel-${index + 1}`;
                  return (
                    <article className="module-item" key={module.name}>
                      <button className="module-toggle" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenModule(isOpen ? null : index)}>
                        <span className="module-badge">{module.title}</span>
                        <span className="module-title"><strong>{module.name}</strong><small>{module.description}</small></span>
                        <span className="unit-count">{module.units.length} units</span>
                        <span className="module-chevron" aria-hidden="true">⌄</span>
                      </button>
                      <div className="module-panel" id={panelId} hidden={!isOpen}>
                        <ul>{module.units.map((unit) => <li key={unit}><span aria-hidden="true">✓</span>{unit}</li>)}</ul>
                      </div>
                    </article>
                  );
                })}
              </div>
              {course.modules.length === 0 && (
                <div className="curriculum-empty" id="curriculum-empty"><h3>Curriculum coming soon</h3><p>The detailed lesson plan for this course is being prepared.</p></div>
              )}
            </div>

            <aside className="enrollment-card">
              <p>Start learning today</p>
              <h2>Build skills through practical projects.</h2>
              <ul><li>✓ Expert mentor support</li><li>✓ Shareable certificate</li><li>✓ Lifetime course access</li><li>✓ Portfolio-ready projects</li></ul>
              <Link className="button button-primary" to="/#register">Enroll now <span>→</span></Link>
              <Link className="back-courses" to="/courses">← Back to all courses</Link>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}
