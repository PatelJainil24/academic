import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../data/courses.js';

const contactPhone = '+919723170678';
const contactPhoneDisplay = '+91 97231 70678';
const whatsappNumber = '919723170823';
const contactEmail = 'hello@edumall.com';
const contactAddress = 'Sama, Vadodara, Gujarat';
const counselorHours = 'Monday–Saturday · 9:00 AM–7:00 PM IST';

const faqs = [
  {
    question: 'How can I contact EduMall?',
    answer: `Call or WhatsApp us at ${contactPhoneDisplay}, email ${contactEmail}, or send a message using the form on this page.`,
  },
  {
    question: 'What are your working hours?',
    answer: `Our counsellors are available ${counselorHours}.`,
  },
  {
    question: 'How soon will I get a response?',
    answer: 'We aim to respond to contact form inquiries within 24 hours during our working days.',
  },
  {
    question: 'Can I get course, fee, and batch details before enrolling?',
    answer: 'Yes. Send us a message or schedule a free demo, and our team can discuss the current course and batch options with you.',
  },
  {
    question: 'Can I speak with a counsellor before choosing a course?',
    answer: 'Yes. Call, WhatsApp, or request a free demo to discuss which course may suit your learning goals.',
  },
  {
    question: 'Where is the in-person training center?',
    answer: `Our in-person center is in ${contactAddress}. Use the Visit Us card for directions.`,
  },
];

function ContactIcon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      {name === 'email' && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </>
      )}
      {name === 'phone' && (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92z" />
      )}
      {name === 'clock' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      )}
      {name === 'location' && (
        <>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}
    </svg>
  );
}

export default function ContactPage({ showToast }) {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    document.title = 'Contact — EduMall';
  }, []);

  function submitContact(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get('fullName') || '').trim();
    const courseId = String(formData.get('course') || '');
    const courseName = courseId ? courses[courseId]?.title || 'Not selected' : 'Not selected';
    const body = [
      `Full name: ${fullName}`,
      `Phone: ${formData.get('phone') || ''}`,
      `Email: ${formData.get('email') || 'Not provided'}`,
      `Course of interest: ${courseName}`,
      '',
      'Message:',
      String(formData.get('message') || '').trim() || 'No message provided',
    ].join('\n');
    const subject = encodeURIComponent(`Course inquiry from ${fullName}`);

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
    showToast('Your email app should open with your inquiry. Send the draft there to contact our team.');
  }

  return (
    <main className="contact-page" id="contact-main">
      <section className="contact-hero-section" aria-labelledby="contact-hero-title">
        <div className="container contact-hero">
          <p className="contact-response-pill"><span aria-hidden="true" />We respond within 24 hours</p>
          <h1 id="contact-hero-title">Get in Touch <span>We're Here to Help.</span></h1>
          <p className="contact-hero-copy">
            Questions about courses, fees, or batches? Our team is ready to help you choose your next step.
          </p>
          <div className="contact-hero-actions">
            <a className="button button-primary" href={`tel:${contactPhone}`}>
              <ContactIcon name="phone" />
              Call {contactPhoneDisplay}
            </a>
            <Link className="button detail-inquire" to="/?inquire=1">
              Schedule Free Demo <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="contact-quick-section" aria-labelledby="quick-contact-title">
        <div className="container">
          <header className="contact-section-heading">
            <p className="eyebrow">Reach Out</p>
            <h2 id="quick-contact-title">Quick Contact</h2>
            <p>Choose the best way to connect with us.</p>
          </header>
          <div className="contact-quick-grid">
            <a className="contact-quick-card" href={`mailto:${contactEmail}`}>
              <span className="contact-icon"><ContactIcon name="email" /></span>
              <h3>Email Us</h3>
              <strong>{contactEmail}</strong>
              <small>For course and general inquiries</small>
            </a>
            <a className="contact-quick-card" href={`tel:${contactPhone}`}>
              <span className="contact-icon"><ContactIcon name="phone" /></span>
              <h3>Call Us</h3>
              <strong>{contactPhoneDisplay}</strong>
              <small>Speak with our team</small>
            </a>
            <article className="contact-quick-card">
              <span className="contact-icon"><ContactIcon name="clock" /></span>
              <h3>Working Hours</h3>
              <strong>9:00 AM–7:00 PM</strong>
              <small>Monday to Saturday · IST</small>
            </article>
            <a
              className="contact-quick-card"
              href="https://www.google.com/maps/search/?api=1&query=Sama+Vadodara+Gujarat"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-icon"><ContactIcon name="location" /></span>
              <h3>Visit Us</h3>
              <strong>Sama, Vadodara</strong>
              <small>Gujarat, India · Get directions</small>
            </a>
          </div>
        </div>
      </section>

      <section className="contact-message-section" aria-labelledby="contact-message-title">
        <div className="container contact-message-layout">
          <div className="contact-message-copy">
            <p className="eyebrow">Write to Us</p>
            <h2 id="contact-message-title">Send a Message</h2>
            <p className="contact-message-intro">
              Share what you're looking for and our team will help with the next steps.
            </p>
            <div className="contact-detail-list">
              <a className="contact-detail-card" href={`tel:${contactPhone}`}>
                <span className="contact-icon"><ContactIcon name="phone" /></span>
                <span><small>Phone</small><strong>{contactPhoneDisplay}</strong></span>
              </a>
              <a className="contact-detail-card" href={`mailto:${contactEmail}`}>
                <span className="contact-icon"><ContactIcon name="email" /></span>
                <span><small>Email</small><strong>{contactEmail}</strong></span>
              </a>
              <a
                className="contact-detail-card"
                href="https://www.google.com/maps/search/?api=1&query=Sama+Vadodara+Gujarat"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-icon"><ContactIcon name="location" /></span>
                <span><small>Training Center</small><strong>{contactAddress}</strong></span>
              </a>
            </div>
            <Link className="button detail-inquire contact-schedule-button" to="/?inquire=1">
              Schedule a Free Demo <span aria-hidden="true">→</span>
            </Link>
          </div>

          <form className="contact-form" onSubmit={submitContact}>
            <div className="contact-form-grid">
              <label>
                Full Name <span>*</span>
                <input name="fullName" type="text" autoComplete="name" placeholder="Your full name" required />
              </label>
              <label>
                Phone Number <span>*</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[\x2b0-9\x28\x29 \x2d]{8,18}"
                  placeholder="+91 98765 43210"
                  required
                />
              </label>
              <label className="contact-form-wide">
                Email Address
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              <label className="contact-form-wide">
                Course of Interest
                <select name="course" defaultValue="">
                  <option value="">Select a course</option>
                  {Object.entries(courses).map(([courseId, course]) => (
                    <option value={courseId} key={courseId}>{course.title}</option>
                  ))}
                </select>
              </label>
              <label className="contact-form-wide">
                Message
                <textarea name="message" rows="4" placeholder="Tell us how we can help..." />
              </label>
            </div>
            <button className="button button-primary contact-submit" type="submit">
              Send Message <span aria-hidden="true">→</span>
            </button>
            <p className="contact-privacy-note">
              Submitting opens your email app with your inquiry addressed to {contactEmail}.
            </p>
          </form>
        </div>
      </section>

      <section className="faq-section contact-faq-section" aria-labelledby="contact-faq-title">
        <div className="container faq-container">
          <p className="eyebrow contact-faq-eyebrow">FAQ</p>
          <h2 id="contact-faq-title">Frequently Asked Questions</h2>
          <p className="contact-faq-intro">Quick answers to common questions about contacting and joining us.</p>
          <div className="faq-list">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              const answerId = `contact-faq-answer-${index}`;
              const questionId = `contact-faq-question-${index}`;

              return (
                <article className={`faq-item${isOpen ? ' open' : ''}`} key={item.question}>
                  <h3>
                    <button
                      className="faq-question"
                      type="button"
                      id={questionId}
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
                      aria-labelledby={questionId}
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

      <section className="contact-callout-section" aria-labelledby="contact-callout-title">
        <div className="container">
          <div className="contact-callout">
            <div>
              <h2 id="contact-callout-title">Still Have Questions?</h2>
              <p>Our counsellors are available {counselorHours}. Reach out anytime during our working hours.</p>
            </div>
            <div className="contact-callout-actions">
              <a className="button button-primary" href={`tel:${contactPhone}`}>Call Us</a>
              <a
                className="detail-whatsapp"
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
              <Link className="detail-inquire" to="/?inquire=1">Schedule Free Demo</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
