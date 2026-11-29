import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { courses } from '../data/courses.js';
import aaravImage from '../../assets/student-aarav.png';
import nehaImage from '../../assets/student-neha.png';

export default function CourseDetailsPage() {
  const [searchParams] = useSearchParams();
  const requestedCourse = searchParams.get('course');
  const courseKey = Object.hasOwn(courses, requestedCourse) ? requestedCourse : 'java';
  const course = courses[courseKey];
  const [openModule, setOpenModule] = useState(null);
  const placement = { java: 92, python: 94, testing: 91, ai: 89 }[courseKey];
  const studentImage = courseKey === 'testing' || courseKey === 'ai' ? nehaImage : aaravImage;
  const studentName = courseKey === 'testing' || courseKey === 'ai' ? 'Neha P.' : 'Aarav M.';

  useEffect(() => {
    document.title = `${course.title} — EduMall`;
  }, [course.title]);

  useEffect(() => {
    const requestedModule = Number(searchParams.get('module'));
    setOpenModule(Number.isInteger(requestedModule) && requestedModule > 0 && requestedModule <= course.modules.length
      ? requestedModule - 1
      : null);
  }, [searchParams, course.modules.length]);

  const downloadSyllabus = () => {
    const text = [
      course.title,
      course.description,
      '',
      ...course.modules.flatMap((module) => [
        `${module.title}: ${module.name}`,
        module.description,
        ...module.units.map((unit) => `- ${unit}`),
        '',
      ]),
    ].join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${course.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-syllabus.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <main>
        <section className="detail-hero">
          <div className="container">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span>›</span><Link to="/courses">Courses</Link><span>›</span>              <span id="breadcrumb-course">{course.title}</span>
            </nav>
            <div className="detail-hero-grid">
              <div className="detail-heading">
                <h1 id="detail-title">Become <span>{course.title}</span>, job-ready.</h1>
                <p id="detail-description">{course.description} Learn through guided projects, live mentorship and portfolio-ready assignments.</p>
                <div className="detail-trust-row" aria-label="Course highlights">
                  <span><b>✓</b> Shareable certificate</span>
                  <span><b>✓</b> Mentor support</span>
                  <span><b>✓</b> Lifetime access</span>
                </div>
                <div className="detail-actions">
                  <a className="detail-whatsapp" href="https://wa.me/919723170823" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
                  <Link className="detail-inquire" to="/?inquire=1">Free Demo class</Link>
                </div>
                <p className="detail-schedule"><strong>{course.duration}</strong> · Live classes · Weekday + Weekend · Placement guidance</p>
              </div>

              <div className="detail-bento" aria-label="Course outcome highlights">
                <article className="bento-card placement-card">
                  <strong>{placement}%</strong>
                  <small>Placement rate</small>
                  <img src={studentImage} alt="" loading="lazy" />
                  <p>Learners gained hands-on project experience before interviews.</p>
                  <span>— {studentName}, course learner</span>
                </article>
                <article className="bento-card learner-card">
                  <img src={studentImage} alt="EduMall course learner" loading="lazy" />
                  <span>Project-ready<br />portfolio</span>
                </article>
                <article className="bento-card rating-card">
                  <span className="rating-google" aria-label="Google rating">G</span>
                  <strong>4.8</strong>
                  <div aria-label="5 out of 5 stars">★★★★★</div>
                  <small>1,200+ learner reviews</small>
                </article>
                <article className="bento-card quote-card">
                  <img src={studentImage} alt="" loading="lazy" />
                  <p>“The practical labs made complex concepts feel clear and interview-ready.”</p>
                  <span>— {studentName}</span>
                </article>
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
                <p className="curriculum-kicker">Curriculum · {course.modules.length} sections · AI-upgraded</p>
                <h2>What you'll learn — <span className="text-blue-600">and build</span> — section by section.</h2>
                <span className="curriculum-topic-list" aria-label="Curriculum topics">
                  {course.modules.map((module, index) => (
                    <button type="button" key={module.name} onClick={() => setOpenModule(index)}>
                      {module.name}
                    </button>
                  ))}
                </span>
              </div>
              <div className="module-list" id="module-list">
                {course.modules.map((module, index) => {
                  const isOpen = openModule === index;
                  const panelId = `module-panel-${index + 1}`;
                  return (
                    <article className={`module-item${isOpen ? ' open' : ''}`} key={module.name}>
                      <button className="module-toggle" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenModule(isOpen ? null : index)}>
                        <span className="module-badge">Section {index + 1}</span>
                        <span className="module-title"><strong>{module.name}</strong><small>{module.description}</small></span>
                        <span className="module-meta">
                          <span className="unit-count">{module.units.length} units</span>
                          <span className="module-chevron" aria-hidden="true">⌄</span>
                        </span>
                      </button>
                      <div className="module-panel" id={panelId} aria-hidden={!isOpen}>
                        <ul>{module.units.map((unit) => <li key={unit}><span aria-hidden="true">✓</span>{unit}</li>)}</ul>
                      </div>
                    </article>
                  );
                })}
              </div>
              {course.modules.length === 0 && (
                <div className="curriculum-empty" id="curriculum-empty"><h3>Curriculum coming soon</h3><p>The detailed lesson plan for this course is being prepared.</p></div>
              )}
              <div className="curriculum-actions">
                <button className="curriculum-download" type="button" onClick={downloadSyllabus}>Download syllabus</button>
                <a className="curriculum-whatsapp" href="https://wa.me/919723170823?text=I%20want%20the%20full%20syllabus" target="_blank" rel="noopener noreferrer">Get full syllabus on WhatsApp</a>
                <Link className="curriculum-inquire" to="/?inquire=1">Free Demo class</Link>
              </div>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}
