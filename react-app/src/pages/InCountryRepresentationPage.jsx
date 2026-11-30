import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import { ArrowIcon } from '../components/icons';
import AccordionItem from '../components/AccordionItem';
import { useReveal } from '../hooks/useReveal';
import { asset } from '../lib/asset';

const models = [
  {
    tag: 'Individual',
    title: 'Dedicated Representative',
    text: 'A single dedicated professional who manages relationships and recruitment in your chosen market.',
    note: 'Ideal for universities testing a new country, building early momentum or maintaining a focused presence on a controlled budget.',
  },
  {
    tag: 'Managed team',
    title: 'Full In-Country Team',
    text: 'A fully managed team covering business development, student recruitment and partner relations.',
    note: 'Ideal for universities with ambitious enrolment targets, multiple programmes or several regions to cover.',
  },
];

const included = [
  {
    title: 'Dedicated representatives',
    text: 'Vetted, trained and managed by DawnBridge, with a deep understanding of your institution, programmes and brand.',
  },
  {
    title: 'Student recruitment and enquiries',
    text: 'Prompt, professional responses to prospective students and families, from first question to application support.',
  },
  {
    title: 'Partner and institution relations',
    text: 'Ongoing engagement with schools, agents, education bodies and partner institutions to keep your university front of mind.',
  },
  {
    title: 'Business development',
    text: 'Identifying new channels, partnerships and opportunities that open up the market beyond the first year.',
  },
  {
    title: 'Flexible scaling',
    text: 'Move from an individual representative to a full team as your goals grow, without restarting from scratch.',
  },
];

const steps = [
  { title: 'Consult', text: 'We learn about your institution, target markets and recruitment goals.', open: true },
  { title: 'Design', text: 'We recommend the right model, individual or team, and a clear plan.' },
  { title: 'Deploy', text: 'We select, brief and onboard representatives who embody your brand.' },
  { title: 'Represent', text: 'Your team on the ground recruits, engages and builds relationships.' },
  { title: 'Report and scale', text: 'Regular reporting keeps you informed, and we scale as results justify it.' },
];

const whyChoose = [
  { title: '', text: 'No offices, local entities or recruitment drives to set up yourself' },
  { title: 'Vetted and managed people.', text: 'We handle selection, supervision and performance.' },
  { title: 'Aligned with your brand.', text: 'Briefed to speak accurately and ethically on your behalf.' },
  { title: 'Flexible commitment.', text: 'Start small, test the market and grow with confidence.' },
  { title: 'Clear communication.', text: 'Regular updates and a single point of contact.' },
];

const whoFor = [
  'Universities entering a new international market',
  'International offices wanting a stronger presence in an existing market',
  'Institutions seeking dependable partner and agent relationship management',
  'Teams that want to grow enrolments without expanding headcount at home',
];

const faqs = [
  {
    title: 'Which countries do you cover?',
    text: 'We will discuss your target markets and confirm coverage and availability during a consultation.',
  },
  {
    title: 'Do representatives work only for our university?',
    text: 'The level of dedication is agreed up front and depends on the model you choose. We will explain the options clearly.',
  },
  {
    title: 'How do you ensure representatives reflect our standards?',
    text: 'They are vetted, briefed on your programmes and policies, and managed by DawnBridge with regular reporting to you.',
  },
  {
    title: 'Can we start small and expand later?',
    text: 'Yes. Flexible scaling is built into the model.',
  },
];

function InCountryRepresentationPage() {
  const challengeRevealRef = useReveal();
  const whatIsRevealRef = useReveal();
  const aloneRevealRef = useReveal();
  const withRevealRef = useReveal();
  const modelsHeadRevealRef = useReveal();
  const includedHeadRevealRef = useReveal();
  const whyRevealRef = useReveal();
  const whoHeadRevealRef = useReveal();
  const faqHeadRevealRef = useReveal();

  return (
    <>
      <section className="hero hero--page theme-dark" aria-labelledby="hero-title">
        <img
          className="hero__bg"
          src={asset('assets/images/hero-representation.svg')}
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
                  <span aria-current="page">In-Country Representation</span>
                </li>
              </ol>
            </nav>
            <h1 className="hero__title" id="hero-title">
              Your University, Represented <span className="hero__title-highlight">on the Ground.</span>
            </h1>
            <p className="hero__lead">
              Team or individual, you choose the level of support. DawnBridge provides dedicated in-country
              representation that builds your presence, recruits students and nurtures partnerships, scaled to what
              your institution actually needs.
            </p>

            <div className="btn-group hero__actions">
              <Link className="btn btn--white" to="/contact">
                Talk to Our Team
                <ArrowIcon className="btn__icon" />
              </Link>
              <a className="btn btn--outline-light" href="#models">
                Explore the Models
              </a>
            </div>
          </div>
        </div>

        <svg className="hero__curve" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90V40C240 80 480 90 720 70S1200 10 1440 30V90z" fill="currentColor" />
        </svg>
      </section>

      <section className="section" aria-labelledby="challenge-title">
        <div className="container">
          <div className="section-head reveal" ref={challengeRevealRef}>
            <p className="eyebrow">The challenge</p>
            <h2 className="section-head__title" id="challenge-title">
              Recruitment is won on the ground.
            </h2>
            <p className="section-head__lead">
              Families want to speak to someone who understands both your university and their culture. Agents and
              schools want a reliable contact who responds quickly. Partners expect a credible local presence.
            </p>
            <p className="section-head__lead">
              Building that alone means hiring, training and managing staff in an unfamiliar market, often before
              you know whether it will deliver. It is slow, costly and difficult to reverse.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="what-is-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={whatIsRevealRef}>
            <p className="eyebrow">What is in-country representation?</p>
            <h2 className="section-head__title" id="what-is-title">
              A local office, without the overhead.
            </h2>
            <p className="section-head__lead">
              DawnBridge places experienced, vetted professionals in your target country to act as the local face of
              your university. We manage them, so your internal team does not have to.
            </p>
          </div>

          <div className="split stack-top">
            <div className="reveal" ref={aloneRevealRef}>
              <h3>Doing it yourself</h3>
              <ul className="check-list check-list--single" role="list" style={{ marginTop: 'var(--space-3)' }}>
                <li className="check-list__item">
                  <p className="check-list__text">Offices, local entities and recruitment drives to set up</p>
                </li>
                <li className="check-list__item">
                  <p className="check-list__text">Staff to hire, train and supervise from afar</p>
                </li>
                <li className="check-list__item">
                  <p className="check-list__text">A slow, costly start that is hard to reverse</p>
                </li>
              </ul>
            </div>
            <div className="reveal" ref={withRevealRef}>
              <h3>With DawnBridge</h3>
              <ul className="check-list check-list--single" role="list" style={{ marginTop: 'var(--space-3)' }}>
                <li className="check-list__item">
                  <p className="check-list__text">Vetted, trained and managed representatives</p>
                </li>
                <li className="check-list__item">
                  <p className="check-list__text">Briefed to speak accurately and ethically for your brand</p>
                </li>
                <li className="check-list__item">
                  <p className="check-list__text">Flexible commitment: start small, test the market, then grow</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="models" aria-labelledby="models-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={modelsHeadRevealRef}>
            <p className="eyebrow">Two ways to work with us</p>
            <h2 className="section-head__title" id="models-title">
              Start with one representative. Scale to a team as results grow.
            </h2>
          </div>

          <ul className="grid grid--2 stack-top" role="list">
            {models.map((model) => (
              <li key={model.title}>
                <article className="testimonial">
                  <p className="eyebrow">{model.tag}</p>
                  <h3>{model.title}</h3>
                  <p className="testimonial__quote">{model.text}</p>
                  <p className="service-card__best" style={{ marginTop: 'var(--space-2)' }}>
                    {model.note}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="included-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={includedHeadRevealRef}>
            <p className="eyebrow">What&apos;s included</p>
            <h2 className="section-head__title" id="included-title">
              Everything you need for a credible, effective local presence.
            </h2>
          </div>

          <ul className="check-list stack-top" role="list">
            {included.map((item) => (
              <li className="check-list__item" key={item.title}>
                <h3 className="check-list__title">{item.title}</h3>
                <p className="check-list__text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 className="section-head__title" id="how-title">
              From first conversation to a working presence on the ground.
            </h2>
          </div>

          <div className="accordion stack-top">
            {steps.map((step) => (
              <AccordionItem title={step.title} text={step.text} defaultOpen={step.open} key={step.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head section-head--on-dark reveal" ref={whyRevealRef}>
            <p className="eyebrow">Why universities choose DawnBridge</p>
            <h2 className="section-head__title" id="why-title">
              Local presence without local overhead.
            </h2>
          </div>

          <ul className="hero__highlights stack-top" role="list" style={{ flexDirection: 'column', marginTop: 'var(--space-5)' }}>
            {whyChoose.map((item) => (
              <li className="hero__highlight" key={item.text} style={{ alignItems: 'flex-start' }}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ marginTop: '0.2rem' }}
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span>
                  {item.title ? <strong>{item.title} </strong> : null}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head reveal" ref={whoHeadRevealRef}>
            <p className="eyebrow">Who it&apos;s for</p>
            <h2 className="section-head__title" id="who-title">
              Built for institutions that want to grow abroad.
            </h2>
          </div>

          <ul className="check-list stack-top" role="list">
            {whoFor.map((text) => (
              <li className="check-list__item" key={text}>
                <p className="check-list__text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={faqHeadRevealRef}>
            <p className="eyebrow">Common questions</p>
            <h2 className="section-head__title" id="faq-title">
              Before you get in touch.
            </h2>
          </div>

          <div className="accordion stack-top" style={{ maxWidth: '48rem', marginInline: 'auto' }}>
            {faqs.map((faq) => (
              <AccordionItem title={faq.title} text={faq.text} key={faq.title} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's talk about your market."
        text="Every institution and every country is different. In a no-obligation conversation we will explain how in-country representation works, discuss the right model for your goals and answer your questions."
        buttonLabel="Speak With Our Team"
      />
    </>
  );
}

export default InCountryRepresentationPage;
