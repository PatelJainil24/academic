import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Modal from '../components/Modal.jsx';
import instructorImage from '../../assets/instructor-hero.png';
import aaravImage from '../../assets/student-aarav.png';
import nehaImage from '../../assets/student-neha.png';

const stories = [
  { className: 'story-blue', image: aaravImage, alt: 'Aarav, an EduMall technology student', from: 'Programming beginner', project: 'Java Full Stack Projects', assignments: '12 guided assignments' },
  { className: 'story-peach', image: nehaImage, alt: 'Neha, an EduMall technology student', from: 'Non-tech learner', project: 'Python & AI Applications', assignments: '8 portfolio projects' },
];

function ImpactCardSet({ duplicate = false }) {
  return (
    <div className="impact-card-set" aria-hidden={duplicate || undefined}>
      <article className="impact-stat-card">
        <strong>10K+</strong>
        <h3>Students Educated</h3>
        <p>Hands-on learning, mentor guidance, and practical projects across every course.</p>
      </article>
      {stories.map((story) => (
        <article className={`student-story-card ${story.className}`} key={story.project}>
          <div className="student-photo">
            <img src={story.image} alt={duplicate ? '' : story.alt} width="1024" height="1536" loading="lazy" />
          </div>
          <div className="student-story-copy">
            <small>From:</small><span>{story.from}</span>
            <small>Now building:</small><h3>{story.project}</h3>
            <b>{story.assignments}</b>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function HomePage({ showToast }) {
  const [modal, setModal] = useState(null);
  const [email, setEmail] = useState('');
  const [inquiry, setInquiry] = useState({ name: '', email: '', phone: '', message: '' });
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
              <p className="eyebrow">Keep learning</p>
              <h1 id="hero-title">Connect With Our <span>Expert</span></h1>
              <p className="hero-intro">Acquire global knowledge and build the professional skills that open new opportunities.</p>
              <div className="hero-actions">
                <Link className="button button-primary" to="/courses">Explore courses <span aria-hidden="true">→</span></Link>
                <button className="play-button" type="button" onClick={(event) => openModal('story', event.currentTarget)}>
                  <span className="play-icon" aria-hidden="true">▶</span>
                  Watch how it works
                </button>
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
            <p className="eyebrow">Learning journeys</p>
            <h2 id="impact-title">Real skills. Confident students.</h2>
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
      </main>

      {modal === 'story' && (
        <Modal labelId="modal-title" onClose={closeModal}>
          <div className="video-placeholder"><span>▶</span></div>
          <h2 id="modal-title">Learning that fits your life</h2>
          <p>Short, focused lessons and hands-on projects help you turn knowledge into real-world confidence.</p>
        </Modal>
      )}
      {modal === 'inquiry' && (
        <Modal className="inquiry-modal" labelId="inquiry-modal-title" onClose={closeModal}>
          <h2 id="inquiry-modal-title">Book your visit</h2>
          <p>Tour our Sama, Vadodara center, meet a career advisor, and book a free demo.</p>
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
