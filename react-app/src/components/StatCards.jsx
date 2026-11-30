import { useReveal } from '../hooks/useReveal';

// The content for the 3 cards lives in one array. The JSX below just
// describes how to render ONE card; .map() repeats it for each entry.
// This is the pattern you'll use constantly in React: separate the data
// from the markup that displays it.
const stats = [
  {
    value: '3',
    label: 'service models',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    value: '7',
    label: 'school grades covered, 6 to 12',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M4 10v6c0 1.5 16 1.5 16 0v-6" />
      </svg>
    ),
  },
  {
    value: '1',
    label: 'partner, end to end',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1" />
      </svg>
    ),
  },
];

function StatCard({ stat }) {
  // Each card calls the hook itself, so each one gets its own ref and its
  // own IntersectionObserver - they reveal independently as you scroll.
  const revealRef = useReveal();

  return (
    <li className="reveal" ref={revealRef}>
      <div className="stat-card">
        <span className="icon-tile icon-tile--solid">{stat.icon}</span>
        <div>
          <span className="stat-card__value">{stat.value}</span>
          <span className="stat-card__label">{stat.label}</span>
        </div>
      </div>
    </li>
  );
}

function StatCards() {
  return (
    <section aria-label="Key facts">
      <div className="container">
        <ul className="stat-cards" role="list">
          {stats.map((stat) => (
            <StatCard stat={stat} key={stat.value} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default StatCards;
