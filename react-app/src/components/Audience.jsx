import { Link } from 'react-router-dom';
import { ArrowIcon } from './icons';
import { useReveal } from '../hooks/useReveal';

const audiences = [
  {
    title: 'Established consultancies',
    text: 'Expand into new cities, add services and grow your enrolments with a team that extends your reach.',
    link: { href: '/study-abroad-business-accelerator', label: 'Explore the Accelerator' },
    icon: <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" />,
  },
  {
    title: 'New entrepreneurs',
    text: 'Start a study abroad business from scratch, without building the brand, marketing and sales engine alone.',
    link: { href: '/study-abroad-business-accelerator', label: 'Explore the Accelerator' },
    icon: (
      <>
        <path d="M12 1v2" />
        <path d="M4.5 4.5l1.4 1.4" />
        <path d="M19.5 4.5l-1.4 1.4" />
        <path d="M3 10h2" />
        <path d="M19 10h2" />
        <path d="M9 17h6" />
        <path d="M10 21h4" />
        <path d="M12 6a5 5 0 00-3 9v2h6v-2a5 5 0 00-3-9z" />
      </>
    ),
  },
  {
    title: 'Universities and schools',
    text: 'Place a dedicated representative in India, or build a career guidance department inside your school.',
    link: { href: '/services', label: 'Explore Services' },
    icon: <path d="M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 12 1.5 12 0v-4.5" />,
  },
];

function AudienceCard({ audience }) {
  const revealRef = useReveal();

  return (
    <li className="reveal" ref={revealRef}>
      <Link className="audience" to={audience.link.href}>
        <span className="icon-tile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {audience.icon}
          </svg>
        </span>
        <h3>{audience.title}</h3>
        <p className="audience__text">{audience.text}</p>
        <span className="audience__link">
          {audience.link.label}
          <ArrowIcon />
        </span>
      </Link>
    </li>
  );
}

function Audience() {
  const headRevealRef = useReveal();

  return (
    <section className="section" aria-labelledby="audience-title">
      <div className="container">
        <div className="section-head section-head--center reveal" ref={headRevealRef}>
          <p className="eyebrow">Who we work with</p>
          <h2 className="section-head__title" id="audience-title">
            One partner, whatever stage you are at.
          </h2>
          <p className="section-head__lead">
            India is one of the world&apos;s largest sources of international students. We help you build a
            presence there, with an experienced team already in place.
          </p>
        </div>

        <ul className="audience-list stack-top" role="list">
          {audiences.map((audience) => (
            <AudienceCard audience={audience} key={audience.title} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Audience;
