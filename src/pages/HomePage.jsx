import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Modal from '../components/Modal.jsx';
import { courseCategories, courses } from '../data/courses.js';
import { whatsappUrl } from '../data/whatsapp.js';
import instructorImage from '../../assets/instructor-hero.png';

const stories = [
  {
    name: 'Rahul Patel',
    initials: 'RP',
    courseId: 'java',
    rating: 5,
    quote: 'The Java Full Stack course is excellent. I learned Core Java, Spring Boot, React, and DSA with practical examples. The AI integration topics made the learning experience even more interesting.',
  },
  {
    name: 'Meet Shah',
    initials: 'MS',
    courseId: 'java',
    rating: 5,
    quote: 'The training helped me improve my coding logic and problem-solving skills. DSA concepts were explained in a simple way, and working on real projects helped me understand full-stack development.',
  },
  {
    name: 'Krisha Desai',
    initials: 'KD',
    courseId: 'java',
    rating: 5,
    quote: 'I really liked the practical approach to learning Java and Spring Boot. The AI tools and project development sessions helped me understand how modern applications are built.',
  },
  {
    name: 'Dhruv Mehta',
    initials: 'DM',
    courseId: 'java',
    rating: 5,
    quote: 'A great course for beginners who want to start a career in software development. From Java basics to backend APIs, frontend development, DSA, and AI, everything is covered step by step.',
  },
  {
    name: 'Yash Soni',
    initials: 'YS',
    courseId: 'java',
    rating: 5,
    quote: 'The project-based training and DSA practice helped me gain confidence in coding. I learned how to develop applications and use AI tools effectively during development.',
  },
  {
    name: 'Priya Sharma',
    initials: 'PS',
    courseId: 'python',
    rating: 5,
    quote: 'The Python Full Stack course was easy to follow and very practical. I learned Python, web development, DSA, and AI concepts with hands-on examples that made learning enjoyable.',
  },
  {
    name: 'Harshil Gandhi',
    initials: 'HG',
    courseId: 'python',
    rating: 5,
    quote: 'The course helped me understand Python programming and backend development from scratch. DSA practice and real-world projects improved my logical thinking and coding skills.',
  },
  {
    name: 'Anjali Singh',
    initials: 'AS',
    courseId: 'python',
    rating: 5,
    quote: 'I enjoyed learning Python along with AI tools and modern development techniques. The practical assignments helped me apply concepts instead of just learning theory.',
  },
  {
    name: 'Devang Amin',
    initials: 'DA',
    courseId: 'python',
    rating: 5,
    quote: 'A very useful course for anyone interested in becoming a Python developer. The curriculum covers programming, full-stack development, DSA, and AI in a structured way.',
  },
  {
    name: 'Riya Parmar',
    initials: 'RP',
    courseId: 'python',
    rating: 5,
    quote: 'The hands-on projects were the best part of this course. I learned how frontend and backend work together and how Python can be used to build modern web applications.',
  },
  {
    name: 'Neha Joshi',
    initials: 'NJ',
    courseId: 'testing',
    rating: 5,
    quote: 'The software testing course helped me understand manual testing, test cases, bug reporting, and automation concepts. AI tools made testing concepts more interesting and practical.',
  },
  {
    name: 'Pooja Thakkar',
    initials: 'PT',
    courseId: 'testing',
    rating: 5,
    quote: 'The training was beginner-friendly and covered important testing concepts with practical examples. I learned how to identify bugs, write test cases, and understand the testing process.',
  },
  {
    name: 'Kunal Trivedi',
    initials: 'KT',
    courseId: 'testing',
    rating: 5,
    quote: 'I gained a good understanding of software testing and automation. Learning how AI can assist in test case generation and testing workflows was a great experience.',
  },
  {
    name: 'Sneha Kulkarni',
    initials: 'SK',
    courseId: 'testing',
    rating: 5,
    quote: 'The course content was well organized, and the practical sessions helped me understand testing tools and techniques. It was a great learning experience for starting in the testing field.',
  },
  {
    name: 'Aarav Mishra',
    initials: 'AM',
    courseId: 'testing',
    rating: 5,
    quote: 'From manual testing basics to automation and AI-assisted testing, the course provided a good learning path. The examples and assignments helped me improve my technical understanding.',
  },
];

const faqItems = [
  {
    question: 'Is there a free demo class available?',
    answer: 'Yes. Book a free demo lecture to experience a class and discuss the right course with our team.',
  },
  {
    question: 'Can I switch my course or batch later?',
    answer: 'Our counsellors can explain the available course and batch-change options for your situation.',
  },
  {
    question: 'Do you provide certification after course completion?',
    answer: 'Certification details vary by course. Our team can confirm the requirements for your chosen program.',
  },
  {
    question: 'What are the payment options?',
    answer: 'Payment options can vary by course. Contact our team for the latest fees and available plans.',
  },
  {
    question: 'Is there any job assistance after course completion?',
    answer: 'Ask our counsellors about the career guidance and job-assistance options available with your course.',
  },
];

function ImpactCardSet({ duplicate = false }) {
  return (
    <div className="impact-card-set" aria-hidden={duplicate || undefined}>
      {stories.map((story) => (
        <article className="student-story-card" key={story.name}>
          <div className="student-story-rating" role="img" aria-label={`${story.rating} out of 5 stars`}>
            {'★'.repeat(story.rating)}
          </div>
          <span className="student-story-quote" aria-hidden="true">“</span>
          <p className="student-story-review">{story.quote}</p>
          <div className="student-story-author">
            <span className="student-story-avatar" aria-hidden="true">{story.initials}</span>
            <span className="student-story-author-copy">
              <strong>{story.name}</strong>
              <small>Student · {courses[story.courseId].title}</small>
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}

function CourseCategoryIcon({ categoryId }) {
  if (categoryId === 'testing') {
    return (
      <svg viewBox="0 0 24 24">
        <path d="M12 3 14.2 4.2l2.5-.1.9 2.3 2.1 1.4-.7 2.4.7 2.4-2.1 1.4-.9 2.3-2.5-.1L12 19l-2.2-1.2-2.5.1-.9-2.3-2.1-1.4.7-2.4-.7-2.4 2.1-1.4.9-2.3 2.5.1L12 3Z" />
        <path d="m9 11 2 2 4-4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4M7 8h4m-4 3h7" />
    </svg>
  );
}

export default function HomePage({ showToast }) {
  const [modal, setModal] = useState(null);
  const [email, setEmail] = useState('');
  const [inquiry, setInquiry] = useState({ name: '', email: '', phone: '', message: '' });
  const [openFaq, setOpenFaq] = useState(0);
  const [searchParams] = useSearchParams();
  const modalTrigger = useRef(null);

  const closeModal = useCallback(() => setModal(null), []);
  const openModal = (type, trigger) => {
    modalTrigger.current = trigger;
    setModal(type);
  };

  useEffect(() => {
    document.title = 'EduMall — Learn Without Limits';
  }, []);

  useEffect(() => {
    if (searchParams.get('inquire') === '1') setModal('inquiry');
  }, [searchParams]);

  useEffect(() => {
    if (!modal) modalTrigger.current?.focus();
  }, [modal]);

  function submitInquiry(event) {
    event.preventDefault();
    setModal(null);
    setInquiry({ name: '', email: '', phone: '', message: '' });
    showToast(`Thanks, ${inquiry.name.trim()}! A career advisor will contact you shortly.`);
  }

  function submitEmail(event) {
    event.preventDefault();
    showToast('Welcome to EduMall — check your inbox to continue!');
    setEmail('');
  }

  return (
    <>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Career-focused IT training</p>
              <h1 id="hero-title">Build Your Skills. <span>Shape Your Future.</span></h1>
              <p className="hero-intro">Learn from industry experts, gain hands-on experience, and master the latest technologies to launch your career in IT.</p>
              <div className="hero-actions">
                <a className="detail-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
                <Link className="detail-inquire" to="/?inquire=1">Free Demo Class</Link>
              </div>
              <div className="learner-proof">
                <div className="avatar-stack" aria-hidden="true"><span>AM</span><span>SK</span><span>JR</span></div>
                <p><strong>25,000+</strong> learners joined this month</p>
              </div>
            </div>
            <div className="hero-visual" aria-label="Friendly online course instructor">
              <div className="hero-blob" />
              <div className="dot-pattern" />
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <img src={instructorImage} alt="Smiling EduMall instructor in a navy shirt" width="1024" height="1536" />
              <div className="floating-card rating-card">
                <span className="card-icon">★</span>
                <p><strong>4.9</strong><small>Course rating</small></p>
              </div>
              <div className="floating-card students-card">
                <span className="card-icon card-icon-blue">
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                </span>
                <p><strong>120K</strong><small>Active students</small></p>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-section" aria-label="How EduMall supports your career">
          <div className="container feature-grid">
            <article className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.3 2.7 8.7 2.7 12 0v-5M22 9v6" /></svg>
              </span>
              <h2>Expert-Led Training</h2>
              <p>Learn from industry experts with hands-on, practical sessions.</p>
            </article>
            <article className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M12 7v14" /></svg>
              </span>
              <h2>Live Internship</h2>
              <p>Work on real projects at an IT company before you finish the course.</p>
            </article>
            <article className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
              </span>
              <h2>Placement Support</h2>
              <p>Resume building, mock interviews and job assistance.</p>
            </article>
            <article className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              </span>
              <h2>Flexible Batches</h2>
              <p>Weekday, weekend and online batches to fit your schedule.</p>
            </article>
          </div>
        </section>

        <section className="course-categories-section" aria-labelledby="course-categories-title">
          <div className="container">
            <header className="course-categories-heading">
              <p className="course-categories-badge">Our courses</p>
              <h2 id="course-categories-title">Courses for Every Aspiring Professional</h2>
              <p>Pick a category and start learning job-ready skills with expert mentors, live projects and a real internship.</p>
            </header>
            <div className="course-category-grid">
              {courseCategories.map((category) => {
                const visibleCourses = category.courseTitles.slice(0, 3);
                const remainingCount = category.courseIds.length - visibleCourses.length;

                return (
                  <article className="course-category-card" key={category.id}>
                    <span className="course-category-icon" aria-hidden="true">
                      <CourseCategoryIcon categoryId={category.id} />
                    </span>
                    <h3>{category.title}</h3>
                    <p className="course-category-description">
                      {category.id === 'testing'
                        ? 'Build practical skills in software quality, test automation and real-world testing workflows.'
                        : 'Develop practical programming and database skills through project-based full-stack training.'}
                    </p>
                    <div className="course-category-tags" aria-label={`${category.courseIds.length} courses in ${category.title}`}>
                      {visibleCourses.map((title) => <span className="course-tag" key={title}>{title}</span>)}
                      {remainingCount > 0 && <span className="course-tag course-tag-more">+{remainingCount} more</span>}
                    </div>
                    <Link className="course-category-link" to="/courses">
                      Explore courses <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="why-different-section" aria-labelledby="why-different-title">
          <div className="container">
            <header className="why-different-heading">
              <p className="why-different-badge">Why Global IT</p>
              <h2 id="why-different-title">What Makes Us Different</h2>
            </header>
            <div className="why-different-grid">
              <article className="why-different-card">
                <span className="why-different-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5c-.7-.7-1.6-1-2.7-1-1.6 0-2.8.8-2.8 2s1 1.8 2.8 2.3 2.8 1.1 2.8 2.5-1.2 2.3-3 2.3c-1.2 0-2.3-.4-3.1-1.2M12.5 6v12" /></svg>
                </span>
                <h3>Affordable IT Education</h3>
                <p>High-quality courses at affordable fees — accessible to students from all backgrounds.</p>
              </article>
              <article className="why-different-card">
                <span className="why-different-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="m14.5 6.5 3-3a4 4 0 0 1-5.3 5.3l-7.9 7.9a2 2 0 0 0 2.8 2.8l7.9-7.9a4 4 0 0 1 5.3-5.3l-3 3-2.8-2.8Z" /><path d="m5 5 3 3m-4 0 3-3" /></svg>
                </span>
                <h3>Practical Learning</h3>
                <p>We focus on practical learning through real projects, not just theory — so students are fully prepared for real-world IT jobs.</p>
              </article>
              <article className="why-different-card">
                <span className="why-different-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></svg>
                </span>
                <h3>Career &amp; Placement Support</h3>
                <p>From resume building to mock interviews, we offer complete career guidance with placement assistance.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section why-section" id="about">
          <div className="container why-grid">
            <div className="why-art" aria-hidden="true">
              <div className="art-card art-main"><span>98%</span><small>Completion rate</small><i /></div>
              <div className="art-card art-small">✓<small>New skill unlocked</small></div>
            </div>
            <div className="why-copy">
              <p className="eyebrow">Learn your way</p>
              <h2>Everything you need to reach your goals</h2>
              <p>Practical courses, clear milestones, and expert support keep your learning moving forward.</p>
              <ul>
                <li><span>✓</span><div><strong>Expert-led courses</strong><p>Learn proven methods directly from industry specialists.</p></div></li>
                <li><span>✓</span><div><strong>Flexible learning</strong><p>Study at your own pace, on any device, wherever you are.</p></div></li>
                <li><span>✓</span><div><strong>Recognized certificates</strong><p>Showcase each completed skill with a shareable credential.</p></div></li>
              </ul>
              <a className="button button-dark" href="#register">Start learning free <span>→</span></a>
            </div>
          </div>
        </section>

        <section className="impact-section" aria-labelledby="impact-title">
          <div className="container impact-heading">
            <p className="eyebrow">Student Success Stories</p>
            <h2 id="impact-title">Real Results, Real Careers</h2>
            <p className="impact-summary">10K+ students educated through hands-on learning, mentor guidance, and practical projects.</p>
          </div>
          <div className="impact-viewport">
            <div className="impact-track">
              <ImpactCardSet />
              <ImpactCardSet duplicate />
            </div>
          </div>
        </section>

        <section className="offline-section" aria-labelledby="offline-title">
          <div className="container offline-card">
            <div className="offline-heading">
              <div>
                <p className="offline-badge">Learn offline</p>
                <h2 id="offline-title">Taught in-person at our <span>Sama, Vadodara</span> center.</h2>
              </div>
              <p>Live trainer-led classrooms · walk in six days a week.</p>
            </div>
            <a className="branch-card" href="https://www.google.com/maps/search/?api=1&query=Sama+Vadodara+Gujarat" target="_blank" rel="noopener noreferrer" aria-label="Find the Sama, Vadodara center on Google Maps">
              <span className="branch-pin" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
              </span>
              <span><strong>Vadodara</strong><small>Sama</small></span>
              <span className="branch-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="inquiry-section" aria-labelledby="inquiry-title">
          <div className="container inquiry-inner">
            <h2 id="inquiry-title">Learn skills that hiring partners across India are actively recruiting for — every single day.</h2>
            <button className="button button-dark" type="button" onClick={(event) => openModal('inquiry', event.currentTarget)}>Inquire Now</button>
          </div>
        </section>

        <section className="cta-section" id="register">
          <div className="container cta-inner">
            <div><p className="eyebrow">Ready to grow?</p><h2>Start learning today.</h2><p>Join thousands of learners building tomorrow's skills.</p></div>
            <form className="email-form" onSubmit={submitEmail}>
              <label className="sr-only" htmlFor="email">Email address</label>
              <input id="email" type="email" placeholder="Enter your email address" required value={email} onChange={(event) => setEmail(event.target.value)} />
              <button className="button button-primary" type="submit">Get started</button>
            </form>
          </div>
        </section>

        <section className="faq-section" aria-labelledby="faq-title">
          <div className="container faq-container">
            <h2 id="faq-title">Frequently asked questions</h2>
            <div className="faq-list">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                const answerId = `faq-answer-${index}`;

                return (
                  <article className={`faq-item${isOpen ? ' open' : ''}`} key={item.question}>
                    <h3>
                      <button
                        className="faq-question"
                        type="button"
                        id={`faq-question-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                      >
                        <span>{item.question}</span>
                        <svg className="faq-chevron" aria-hidden="true" viewBox="0 0 24 24">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </h3>
                    <div className="faq-answer-wrap">
                      <div
                        className="faq-answer"
                        id={answerId}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                        aria-hidden={!isOpen}
                      >
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="demo-banner-section" aria-labelledby="demo-banner-title">
          <div className="container">
            <div className="demo-banner">
              <div className="demo-banner-copy">
                <h2 id="demo-banner-title">Take the First Step Toward Greatness</h2>
                <p>Book a free demo lecture and talk to our counsellors about the right course for you.</p>
              </div>
              <div className="demo-banner-actions">
                <button
                  className="demo-banner-primary"
                  type="button"
                  onClick={(event) => openModal('inquiry', event.currentTarget)}
                >
                  Book Free Demo Lecture
                </button>
                <a className="demo-banner-phone" href="tel:+919601978505" aria-label="Call +91 9601978505">
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91 9601978505</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {modal === 'inquiry' && (
        <Modal className="inquiry-modal" labelId="inquiry-modal-title" onClose={closeModal}>
          <h2 id="inquiry-modal-title">Inquire</h2>
          <p>Expert course counselling • Fee structure • Live demo — callback in 15 mins.</p>
          <form className="inquiry-form" onSubmit={submitInquiry}>
            <label htmlFor="inquiry-name">Your name</label>
            <input id="inquiry-name" name="name" type="text" placeholder="e.g. Rohan Patel" autoComplete="name" required value={inquiry.name} onChange={(event) => setInquiry({ ...inquiry, name: event.target.value })} />
            <label htmlFor="inquiry-email">Email</label>
            <input id="inquiry-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required value={inquiry.email} onChange={(event) => setInquiry({ ...inquiry, email: event.target.value })} />
            <label htmlFor="inquiry-phone">Phone</label>
            <input id="inquiry-phone" name="phone" type="tel" placeholder="+91 98765 43210" autoComplete="tel" inputMode="tel" pattern="[\x2b0-9\x28\x29 \x2d]{8,18}" required value={inquiry.phone} onChange={(event) => setInquiry({ ...inquiry, phone: event.target.value })} />
            <small>We’ll WhatsApp, not spam-call. Outside India? Include your country code.</small>
            <label htmlFor="inquiry-message">What are you looking for? <span>(optional)</span></label>
            <textarea id="inquiry-message" name="message" rows="3" placeholder="Course, preferred batch timing..." value={inquiry.message} onChange={(event) => setInquiry({ ...inquiry, message: event.target.value })} />
            <button className="button button-primary inquiry-submit" type="submit"><span aria-hidden="true">✈</span> Request a callback</button>
          </form>
        </Modal>
      )}
    </>
  );
}
