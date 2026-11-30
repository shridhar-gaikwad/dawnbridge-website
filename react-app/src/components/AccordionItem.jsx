import { useId, useState } from 'react';

// Replaces the native <details>/<summary> pair: same look and the same
// independent-items-can-all-be-open behaviour, but as a button + measured
// panel so the open/close transition can be animated (grid-template-rows
// 0fr -> 1fr in components.css), which native <details> can't do smoothly
// across browsers.
function AccordionItem({ title, text, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="accordion__item" data-open={open}>
      <button
        type="button"
        className="accordion__summary"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <h3 className="accordion__title">{title}</h3>
        <span className="accordion__icon" aria-hidden="true"></span>
      </button>
      <div className="accordion__panel-wrap" id={panelId}>
        <p className="accordion__panel">{text}</p>
      </div>
    </div>
  );
}

export default AccordionItem;
