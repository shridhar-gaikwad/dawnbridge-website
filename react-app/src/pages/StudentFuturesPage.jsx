import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import { ArrowIcon } from '../components/icons';
import AccordionItem from '../components/AccordionItem';
import { useReveal } from '../hooks/useReveal';
import { asset } from '../lib/asset';

const included = [
  {
    title: 'Career guidance curriculum',
    text: 'A seven-year learning journey for Grades 6-12 that grows with your students, from self-discovery to university decisions.',
  },
  {
    title: 'Counsellor training and mentoring',
    text: 'We upskill your counsellors and teachers, then keep coaching them through the year so they grow in confidence and capability.',
  },
  {
    title: 'Systems and processes',
    text: 'Calendars, tools, assessments, student records and reporting, all set up and maintained so the department runs smoothly.',
  },
  {
    title: 'Student and parent engagement',
    text: 'Workshops, one-to-one sessions and family events that bring students and parents into the same conversation.',
  },
  {
    title: 'University fairs, on campus and online',
    text: 'Admissions teams from institutions around the world meet your students face to face or from home.',
  },
  {
    title: 'Masterclasses by universities abroad',
    text: 'Live classes by international faculty, so students experience a subject before they commit to it.',
  },
  {
    title: 'Ongoing programme management',
    text: 'Planning, delivery support, progress tracking and regular reviews with school leadership.',
  },
];

const partnership = [
  {
    year: 'Y1',
    title: 'Design and launch',
    text: 'We assess your school, design the department, train your team and launch the programme across grades.',
  },
  {
    year: 'Y2',
    title: 'Embed and strengthen',
    text: 'We work alongside your counsellors and teachers, deepen parent engagement and bring in more universities and events.',
  },
  {
    year: 'Y3+',
    title: 'Grow and lead',
    text: 'We refine the programme with outcomes data, expand global partnerships and help your school become a recognised name in career guidance.',
  },
];

const horizon = [
  {
    title: 'Grade 6 · Hello, Me',
    text: 'Meet the person you’re becoming. Students begin to see who they are: their interests, strengths and personality.',
    open: true,
  },
  {
    title: 'Grade 7 · Open Worlds',
    text: 'See how wide the map really is. They discover the wide world of careers and how different fields work.',
  },
  {
    title: 'Grade 8 · Roots',
    text: 'Tie what you love to what you learn. They link what they enjoy to the subject choices that lie ahead.',
  },
  {
    title: 'Grade 9 · Intent',
    text: 'Choose a direction, on purpose. They explore streams and pathways and make informed early decisions.',
  },
  {
    title: 'Grade 10 · Zero In',
    text: 'Test the path. Sharpen the focus. They validate their direction and start building skills and experiences.',
  },
  {
    title: 'Grade 11 · Outlook',
    text: 'Look past the school gates. They research courses and universities and prepare for exams and applications.',
  },
  {
    title: 'Grade 12 · Next',
    text: 'Decide with confidence. Launch. They apply, compare offers and make confident final choices.',
  },
];

const epicLetters = [
  { value: 'E', label: 'Explore' },
  { value: 'P', label: 'Prepare' },
  { value: 'I', label: 'Impact' },
  { value: 'C', label: 'Commit' },
];

const worldFeatures = [
  {
    title: 'University fairs',
    text: 'Admissions officers from universities across the world answer your students’ and parents’ questions in person or online. We organise it all, year after year.',
  },
  {
    title: 'Masterclasses',
    text: 'Students step into a classroom taught by a university abroad. They learn, ask, imagine, and often discover a future they hadn’t considered.',
  },
];

const howWeWork = [
  { title: 'Embedded, not external.', text: 'We fit into your timetable, culture and values.' },
  { title: 'Hand in hand with your team.', text: 'Your counsellors lead, and we support, train and strengthen them.' },
  { title: 'Always accountable.', text: 'Regular reviews with school leadership and clear progress reports.' },
  { title: 'Continuously improving.', text: 'Every year’s learnings make the next year better.' },
];

const changes = [
  { title: 'Students', text: 'Gain clarity, confidence and a plan.' },
  { title: 'Parents', text: 'Gain trust, information and peace of mind.' },
  { title: 'Counsellors and teachers', text: 'Gain skills, structure and a partner they can rely on.' },
  { title: 'School leaders', text: 'Gain a standout department, stronger admissions appeal and global credibility.' },
];

const whyStay = [
  'A partner for the whole journey, not a vendor for a day',
  'A complete department, not scattered activities',
  'A programme that evolves with your students',
  'Direct access to universities around the world',
  'A team that treats your students like its own',
];

const faqs = [
  {
    title: 'Which grades does it cover?',
    text: 'Grades 6 to 12. The HORIZON 7 curriculum gives every grade its own step, from self-discovery in Grade 6 to applying and deciding in Grade 12.',
  },
  {
    title: 'Is it only for students who want to study abroad?',
    text: 'No. The programme guides students towards their desired career or field of graduation, in India or abroad.',
  },
  {
    title: 'What is EPIC Pathways?',
    text: 'EPIC (Explore, Prepare, Impact, Commit) is an optional add-on for schools. We share what runs inside in a private briefing.',
  },
  {
    title: 'Do you launch the programme and leave?',
    text: 'No. We build it, run it and grow it with the school every year.',
  },
];

function StudentFuturesPage() {
  const problemRevealRef = useReveal();
  const promiseRevealRef = useReveal();
  const includedHeadRevealRef = useReveal();
  const partnershipHeadRevealRef = useReveal();
  const horizonRevealRef = useReveal();
  const epicRevealRef = useReveal();
  const worldHeadRevealRef = useReveal();
  const howRevealRef = useReveal();
  const changesHeadRevealRef = useReveal();
  const whyStayRevealRef = useReveal();
  const faqHeadRevealRef = useReveal();

  return (
    <>
      <section className="hero hero--page theme-dark" aria-labelledby="hero-title">
        <img
          className="hero__bg"
          src={asset('assets/images/hero-career.svg')}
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
                  <span aria-current="page">Student Futures Department</span>
                </li>
              </ol>
            </nav>
            <h1 className="hero__title" id="hero-title">
              Your School&apos;s Student Futures Department.{' '}
              <span className="hero__title-highlight">Built by Us. Run With You.</span> Every Year.
            </h1>
            <p className="hero__lead">
              From a Grade 6 student asking &ldquo;Who am I?&rdquo; to a Grade 12 student choosing a university
              abroad, we walk with every child, every year, as a permanent part of your school family.
            </p>

            <div className="btn-group hero__actions">
              <Link className="btn btn--white" to="/contact">
                Book a Free Consultation
                <ArrowIcon className="btn__icon" />
              </Link>
              <a className="btn btn--outline-light" href="#horizon">
                See the Grade 6-12 Journey
              </a>
            </div>
          </div>
        </div>

        <svg className="hero__curve" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90V40C240 80 480 90 720 70S1200 10 1440 30V90z" fill="currentColor" />
        </svg>
      </section>

      <section className="section" aria-labelledby="problem-title">
        <div className="container">
          <div className="section-head reveal" ref={problemRevealRef}>
            <p className="eyebrow">The problem</p>
            <h2 className="section-head__title" id="problem-title">
              Career guidance shouldn&apos;t be a one-day event.
            </h2>
            <p className="section-head__lead">
              Too many students choose their subjects, streams and careers on guesswork, peer pressure or
              last-minute advice. Too many parents are left anxious and uninformed. And too many schools have a
              guidance programme that starts and ends with a single workshop.
            </p>
            <p className="section-head__lead">Great guidance is a journey, and a journey needs a partner who stays.</p>
          </div>

          <ul className="stat-list stack-top" role="list" style={{ maxWidth: '36rem' }}>
            <li className="stat-list__item">
              <span className="stat-list__value">1 day</span>
              <span className="stat-list__label">A one-day event: one workshop, late in school</span>
            </li>
            <li className="stat-list__item">
              <span className="stat-list__value">7 years</span>
              <span className="stat-list__label">A seven-year journey: guidance in every grade, 6 to 12</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--dark" id="department" aria-labelledby="promise-title">
        <div className="container">
          <div className="section-head section-head--on-dark reveal" ref={promiseRevealRef}>
            <p className="eyebrow">Our promise</p>
            <h2 className="section-head__title" id="promise-title">
              We don&apos;t launch and leave. We build it, run it and grow it with you.
            </h2>
            <p className="section-head__lead">
              We become your school&apos;s career guidance team. We design the department, train your counsellors,
              manage the programme day to day and keep improving it every year, working alongside your principal,
              coordinators, teachers and parents.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="included-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={includedHeadRevealRef}>
            <p className="eyebrow">What&apos;s included</p>
            <h2 className="section-head__title" id="included-title">
              Everything your department runs on.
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

      <section className="section" id="partnership" aria-labelledby="partnership-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={partnershipHeadRevealRef}>
            <p className="eyebrow">A partnership that grows</p>
            <h2 className="section-head__title" id="partnership-title">
              We stay with the school in every year of the programme.
            </h2>
          </div>

          <ul className="grid grid--3 stack-top" role="list">
            {partnership.map((item) => (
              <li key={item.year}>
                <article className="testimonial">
                  <p className="eyebrow">{item.year}</p>
                  <h3>{item.title}</h3>
                  <p className="testimonial__quote">{item.text}</p>
                </article>
              </li>
            ))}
          </ul>

          <p className="section-head__lead" style={{ marginTop: 'var(--space-5)', textAlign: 'center' }}>
            At every stage, we are in your school&apos;s rhythm: same calendar, same goals, same students.
          </p>
        </div>
      </section>

      <section className="section section--alt" id="horizon" aria-labelledby="horizon-title">
        <div className="container">
          <div className="section-head reveal" ref={horizonRevealRef}>
            <p className="eyebrow">The core curriculum</p>
            <h2 className="section-head__title" id="horizon-title">
              HORIZON 7. Seven letters. Seven grades. Seven years.
            </h2>
            <p className="section-head__lead">
              A horizon is the line a student walks toward, and the reason they keep walking. Every grade gets one
              letter and one clear step, from &ldquo;Who am I?&rdquo; to a confident final choice.
            </p>
          </div>

          <div className="accordion stack-top">
            {horizon.map((grade) => (
              <AccordionItem title={grade.title} text={grade.text} defaultOpen={grade.open} key={grade.title} />
            ))}
          </div>

          <p className="section-head__lead" style={{ marginTop: 'var(--space-5)' }}>
            The result: a Grade 12 student who isn&apos;t guessing, because they have had six years of guided
            self-discovery behind them.
          </p>
        </div>
      </section>

      <section className="section section--dark" id="epic" aria-labelledby="epic-title">
        <div className="container">
          <div className="section-head section-head--on-dark reveal" ref={epicRevealRef}>
            <p className="eyebrow">New: EPIC Pathways</p>
            <h2 className="section-head__title" id="epic-title">
              Four letters. Seven years. One student who knows where they are headed.
            </h2>
            <p className="section-head__lead">
              A new way for your school to prepare students for careers, tests and the universities they dream of.
              Curious what is behind the letters?
            </p>
          </div>

          <ul className="grid grid--4 stack-top" role="list">
            {epicLetters.map((letter) => (
              <li className="stat-list__item" key={letter.value} style={{ borderLeftColor: 'var(--color-accent-light)' }}>
                <span className="stat-list__value" style={{ color: 'var(--color-text-on-dark)' }}>
                  {letter.value}
                </span>
                <span className="stat-list__label" style={{ color: 'var(--color-text-on-dark-muted)' }}>
                  {letter.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="btn-group" style={{ marginTop: 'var(--space-5)' }}>
            <Link className="btn btn--white" to="/contact">
              Tell Me More
            </Link>
            <Link className="btn btn--outline-light" to="/contact">
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="world-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={worldHeadRevealRef}>
            <p className="eyebrow">Bringing the world to your campus</p>
            <h2 className="section-head__title" id="world-title">
              Universities from around the world, in your school&apos;s calendar.
            </h2>
          </div>

          <ul className="grid grid--2 stack-top" role="list">
            {worldFeatures.map((feature) => (
              <li key={feature.title}>
                <article className="testimonial">
                  <h3>{feature.title}</h3>
                  <p className="testimonial__quote">{feature.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head reveal" ref={howRevealRef}>
            <p className="eyebrow">How we work with your school</p>
            <h2 className="section-head__title" id="how-title">
              Part of the school, not a visitor to it.
            </h2>
          </div>

          <ul className="check-list stack-top" role="list">
            {howWeWork.map((item) => (
              <li className="check-list__item" key={item.title}>
                <h3 className="check-list__title">{item.title}</h3>
                <p className="check-list__text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="changes-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={changesHeadRevealRef}>
            <p className="eyebrow">What changes for everyone</p>
            <h2 className="section-head__title" id="changes-title">
              Clearer students, calmer parents, stronger schools.
            </h2>
          </div>

          <ul className="check-list stack-top" role="list">
            {changes.map((item) => (
              <li className="check-list__item" key={item.title}>
                <h3 className="check-list__title">{item.title}</h3>
                <p className="check-list__text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="why-stay-title">
        <div className="container">
          <div className="section-head reveal" ref={whyStayRevealRef}>
            <p className="eyebrow">Why schools stay with us</p>
            <h2 className="section-head__title" id="why-stay-title">
              A partner for the whole journey.
            </h2>
          </div>

          <ul className="check-list check-list--single stack-top" role="list" style={{ maxWidth: '44rem' }}>
            {whyStay.map((text) => (
              <li className="check-list__item" key={text}>
                <p className="check-list__text">{text}</p>
              </li>
            ))}
          </ul>

          <p className="section-head__lead" style={{ marginTop: 'var(--space-5)' }}>
            Every student deserves someone in their corner, from Grade 6 to the day they walk into university.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-head section-head--center reveal" ref={faqHeadRevealRef}>
            <p className="eyebrow">Common questions</p>
            <h2 className="section-head__title" id="faq-title">
              For principals and parents.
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
        title="Let's build that for your school, and stay beside you while it grows."
        text="Book a free, no-obligation conversation with our team."
      />
    </>
  );
}

export default StudentFuturesPage;
