import { useReveal } from '../hooks/useReveal';
import AccordionItem from './AccordionItem';

const faqs = [
  {
    title: 'Which service is right for me?',
    text: 'It depends on whether you are building a study abroad consultancy from scratch, growing an existing one, or representing a university or school in India. The Services page breaks down all three models, or get in touch and we will point you to the right one in a short call.',
  },
  {
    title: 'Where do you work?',
    text: 'We are India-focused -- every DawnBridge engagement operates in or into the Indian international-education market.',
  },
  {
    title: 'What happens after I get in touch?',
    text: 'We read your enquiry, then set up a short, free call to understand your goals and confirm which of our three services fits, before anything else moves forward.',
  },
  {
    title: 'Is the initial conversation really free?',
    text: 'Yes -- every first conversation is a free, no-obligation call, whether you are exploring the Business Accelerator, In-Country Representation or the Student Futures Department.',
  },
];

function Faq() {
  const headRevealRef = useReveal();

  return (
    <section className="section section--alt" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-head section-head--center reveal" ref={headRevealRef}>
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
  );
}

export default Faq;
