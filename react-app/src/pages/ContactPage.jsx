import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/icons';
import { useReveal } from '../hooks/useReveal';
import { asset } from '../lib/asset';

const roles = [
  'Study abroad consultancy',
  'Entrepreneur or investor',
  'University or institution',
  'School',
  'Other',
];

const services = [
  'Study Abroad Business Accelerator',
  'In-Country Representation',
  'Student Futures Department',
  'Not sure yet',
];

const DEFAULT_STATUS = 'Sending opens your email app with your details filled in, ready to send.';
const SENT_STATUS = 'Thank you. If your email app did not open, write to hello@dawnbridge.example.';

function ContactPage() {
  const infoRevealRef = useReveal();
  const formRevealRef = useReveal();
  const [status, setStatus] = useState(DEFAULT_STATUS);
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const value = (name) => form.elements[name].value.trim();
    const body = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      `Phone: ${value('phone')}`,
      `Organisation: ${value('org')}`,
      `I am a: ${value('role')}`,
      `Interested in: ${value('service')}`,
      '',
      value('msg'),
    ].join('\n');

    const subject = `Enquiry from DawnBridge website: ${value('service')}`;
    window.location.href = `mailto:hello@dawnbridge.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
    setStatus(SENT_STATUS);
  }

  return (
    <>
      <section className="hero hero--page theme-dark" aria-labelledby="hero-title">
        <img
          className="hero__bg"
          src={asset('assets/images/hero-contact.svg')}
          width="1600"
          height="900"
          alt=""
          fetchPriority="high"
          decoding="async"
        />

        <div className="container">
          <div className="hero__content">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol className="breadcrumb__list" role="list">
                <li className="breadcrumb__item">
                  <Link className="breadcrumb__link" to="/">
                    Home
                  </Link>
                </li>
                <li className="breadcrumb__item">
                  <span aria-current="page">Contact</span>
                </li>
              </ol>
            </nav>
            <h1 className="hero__title" id="hero-title">
              Let&apos;s start a <span className="hero__title-highlight">conversation.</span>
            </h1>
            <p className="hero__lead">
              Tell us a little about yourself and what you are looking for. We will come back to you to set up a
              free, no-obligation conversation.
            </p>
          </div>
        </div>

        <svg className="hero__curve" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90V40C240 80 480 90 720 70S1200 10 1440 30V90z" fill="currentColor" />
        </svg>
      </section>

      <section className="section" aria-labelledby="contact-form-title">
        <div className="container">
          <div className="split split--wide-right">
            <div className="contact-info reveal" ref={infoRevealRef}>
              <article className="testimonial">
                <h3>Email us</h3>
                <p className="testimonial__quote">
                  <a href="mailto:hello@dawnbridge.example">hello@dawnbridge.example</a>
                </p>
              </article>

              <article className="testimonial">
                <h3>Where we work</h3>
                <p className="testimonial__quote">
                  India-focused, working with study abroad entrepreneurs, international universities and schools.
                </p>
              </article>

              <article className="testimonial contact-card--accent">
                <h3>What happens next</h3>
                <p className="testimonial__quote">
                  We read your message, then set up a short call to understand your goals and explain which of our
                  three services fits.
                </p>
              </article>
            </div>

            <form noValidate onSubmit={handleSubmit} className="reveal" ref={formRevealRef}>
              <h2 className="section-head__title contact-form-title" id="contact-form-title">
                Send us an enquiry.
              </h2>

              <div className="form-row">
                <label className="form-field">
                  <span className="form-field__label">Your name</span>
                  <input className="form-field__control" name="name" autoComplete="name" required />
                </label>
                <label className="form-field">
                  <span className="form-field__label">Email</span>
                  <input className="form-field__control" name="email" type="email" autoComplete="email" required />
                </label>
              </div>

              <div className="form-row">
                <label className="form-field">
                  <span className="form-field__label">Phone (optional)</span>
                  <input className="form-field__control" name="phone" type="tel" autoComplete="tel" />
                </label>
                <label className="form-field">
                  <span className="form-field__label">Organisation</span>
                  <input className="form-field__control" name="org" autoComplete="organization" />
                </label>
              </div>

              <div className="form-row">
                <label className="form-field">
                  <span className="form-field__label">I am a</span>
                  <select className="form-field__control" name="role" defaultValue={roles[0]}>
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="form-field">
                  <span className="form-field__label">I am interested in</span>
                  <select className="form-field__control" name="service" defaultValue={services[0]}>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="form-field" style={{ marginTop: 'var(--space-3)' }}>
                <span className="form-field__label">Your message</span>
                <textarea className="form-field__control" name="msg" required></textarea>
              </label>

              <label className="form-checkbox">
                <input type="checkbox" name="ok" required />
                <span className="form-checkbox__text">
                  I agree to DawnBridge Strategies contacting me about my enquiry.
                </span>
              </label>

              <div className="form-actions">
                <button className="btn btn--primary" type="submit">
                  Send Enquiry
                  <ArrowIcon className="btn__icon" />
                </button>
              </div>

              <p className={sent ? 'form-status form-status--success' : 'form-status'} role="status">
                {status}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
