import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import { ArrowIcon, CheckIcon } from '../components/icons';
import AccordionItem from '../components/AccordionItem';
import { useReveal } from '../hooks/useReveal';
import { asset } from '../lib/asset';

const included = [
  {
    title: 'Business setup and operations',
    text: 'Workflows, processes, tools and documentation, so your consultancy is ready to serve students from day one.',
  },
  {
    title: 'Brand identity and positioning',
    text: 'A name, look and message that build trust with students and parents, and a position that sets you apart from the crowded middle.',
  },
  {
    title: 'Marketing and lead generation',
    text: 'Digital campaigns, content and enquiry-capture systems designed to bring qualified student leads, consistently.',
  },
  {
    title: 'Sales team and conversion',
    text: 'A trained team and a structured counselling-to-enrolment process that turns interest into confirmed applications.',
  },
  {
    title: 'Growth strategy and reporting',
    text: 'Regular performance reviews, clear reporting and continuous optimisation, so you always know where your investment stands.',
  },
];

const steps = [
  { title: 'Discover', text: 'A free call on your goals, budget and target market.', open: true },
  { title: 'Plan', text: 'A launch and growth roadmap tailored to you.' },
  { title: 'Build', text: 'We set up the business, brand and marketing engine.' },
  { title: 'Launch', text: 'Our team begins generating leads and converting them.' },
  { title: 'Grow', text: 'We review results, refine the strategy and scale.' },
];

const faqs = [
  {
    title: 'Do I need prior experience in study abroad?',
    text: 'No. Our team brings the industry knowledge and operating experience. You bring the vision and the investment.',
  },
  {
    title: 'Who owns the business?',
    text: 'The specifics are discussed openly on your discovery call so that roles, investment and expectations are clear from the start.',
  },
  {
    title: 'How much do I need to invest?',
    text: 'It depends on your market, scale and ambitions. We will walk you through realistic options during a conversation.',
  },
  {
    title: 'Can I see how my business is performing?',
    text: 'Yes. Reporting is built into the model.',
  },
];

function BusinessAcceleratorPage() {
  const opportunityRevealRef = useReveal();
  const whatIsRevealRef = useReveal();
  const includedHeadRevealRef = useReveal();
  const aloneRevealRef = useReveal();
  const withRevealRef = useReveal();
  const whoHeadRevealRef = useReveal();
  const faqHeadRevealRef = useReveal();

  return (
    <>
      <section className="hero hero--page theme-dark" aria-labelledby="hero-title">
        <img
          className="hero__bg"
          src={asset('assets/images/hero-accelerator.svg')}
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
                  <span aria-current="page">Business Accelerator</span>
                </li>
              </ol>
            </nav>
            <h1 className="hero__title" id="hero-title">
              Your Budget. Our Strategy. A Dedicated Team Behind Your{' '}
              <span className="hero__title-highlight">Study Abroad</span> Business.
            </h1>
            <p className="hero__lead">
              We build, market and grow your study abroad consultancy from the ground up. You fund it, we run it.
            </p>

            <div className="btn-group hero__actions">
              <Link className="btn btn--white" to="/contact">
                Book a Free Discovery Call
                <ArrowIcon className="btn__icon" />
              </Link>
              <a className="btn btn--outline-light" href="#how">
                See How It Works
              </a>
            </div>
          </div>
        </div>

        <svg className="hero__curve" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90V40C240 80 480 90 720 70S1200 10 1440 30V90z" fill="currentColor" />
        </svg>
      </section>

      <section className="section" aria-labelledby="opportunity-title">
        <div className="container">
          <div className="section-head reveal" ref={opportunityRevealRef}>
            <p className="eyebrow">The opportunity</p>
            <h2 className="section-head__title" id="opportunity-title">
              A booming market. A hard business to build alone.
            </h2>
            <p className="section-head__lead">
              Millions of students look abroad every year, and each one needs trusted guidance on universities,
              courses, applications, finances and visas. That demand makes study abroad consulting one of the most
              promising service businesses to enter today.
            </p>
            <p className="section-head__lead">
              But launching one means building a brand, a market position, a steady stream of enquiries, a trained
              sales team and a process that turns enquiries into enrolments. Most founders spend a year or more
              learning these lessons the expensive way.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="what-is-title">
        <div className="container">
          <div className="section-head section-head--on-dark reveal" ref={whatIsRevealRef}>
            <p className="eyebrow">What is the Accelerator?</p>
            <h2 className="section-head__title" id="what-is-title">
              We are the operating team behind your venture.
            </h2>
            <p className="section-head__lead">
              A partnership model. You bring the capital and the ambition. DawnBridge brings the experienced team,
              systems and strategy to build and operate the business for you.
            </p>
          </div>

          <ul className="hero__highlights stack-top" role="list" style={{ flexDirection: 'column', marginTop: 'var(--space-5)' }}>
            <li className="hero__highlight">
              <CheckIcon />
              Start small, with a launch plan that fits your budget
            </li>
            <li className="hero__highlight">
              <CheckIcon />
              Go big, as leads and conversions build momentum
            </li>
            <li className="hero__highlight">
              <CheckIcon />
              Grow as you build, with regular reviews and reporting
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="included-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={includedHeadRevealRef}>
            <p className="eyebrow">What&apos;s included</p>
            <h2 className="section-head__title" id="included-title">
              One partner covering everything it takes to launch and grow.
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

      <section className="section" id="how" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 className="section-head__title" id="how-title">
              You bring the capital and the ambition. We bring the team, systems and strategy.
            </h2>
          </div>

          <div className="accordion stack-top">
            {steps.map((step) => (
              <AccordionItem title={step.title} text={step.text} defaultOpen={step.open} key={step.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Why DawnBridge</p>
            <h2 className="section-head__title" id="why-title">
              An expert team from day one.
            </h2>
          </div>

          <div className="split stack-top">
            <div className="reveal" ref={aloneRevealRef}>
              <h3>Building it alone</h3>
              <ul className="check-list check-list--single" role="list" style={{ marginTop: 'var(--space-3)' }}>
                <li className="check-list__item">
                  <p className="check-list__text">Hire and train a team without knowing what works</p>
                </li>
                <li className="check-list__item">
                  <p className="check-list__text">Learn the market the expensive way</p>
                </li>
                <li className="check-list__item">
                  <p className="check-list__text">Build brand, marketing and sales separately</p>
                </li>
                <li className="check-list__item">
                  <p className="check-list__text">Spend a year or more before the machine runs</p>
                </li>
              </ul>
            </div>
            <div className="reveal" ref={withRevealRef}>
              <h3>Building it with DawnBridge</h3>
              <ul className="check-list check-list--single" role="list" style={{ marginTop: 'var(--space-3)' }}>
                <li className="check-list__item">
                  <h4 className="check-list__title">An expert team from day one</h4>
                  <p className="check-list__text">No hiring gamble</p>
                </li>
                <li className="check-list__item">
                  <h4 className="check-list__title">One partner</h4>
                  <p className="check-list__text">Setup, brand, marketing and sales under one roof</p>
                </li>
                <li className="check-list__item">
                  <h4 className="check-list__title">Transparent reporting</h4>
                  <p className="check-list__text">So you stay informed and in control</p>
                </li>
                <li className="check-list__item">
                  <h4 className="check-list__title">Built for builders</h4>
                  <p className="check-list__text">Own the business without running every detail</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head reveal" ref={whoHeadRevealRef}>
            <p className="eyebrow">Who it&apos;s for</p>
            <h2 className="section-head__title" id="who-title">
              Built for people with vision.
            </h2>
          </div>

          <ul className="check-list check-list--single stack-top" role="list" style={{ maxWidth: '44rem' }}>
            <li className="check-list__item">
              <p className="check-list__text">
                Entrepreneurs who want to enter the study abroad market with expert support
              </p>
            </li>
            <li className="check-list__item">
              <p className="check-list__text">Investors seeking a hands-off, operator-led business opportunity</p>
            </li>
            <li className="check-list__item">
              <p className="check-list__text">
                Education professionals ready to start a consultancy without building the machinery alone
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={faqHeadRevealRef}>
            <p className="eyebrow">Common questions</p>
            <h2 className="section-head__title" id="faq-title">
              Good questions to ask first.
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
        title="Ready to explore the model?"
        text="Book a free, no-obligation discovery call. We will explain the business model in detail, answer your questions and help you decide whether it is the right fit."
        buttonLabel="Book Your Free Discovery Call"
      />
    </>
  );
}

export default BusinessAcceleratorPage;
