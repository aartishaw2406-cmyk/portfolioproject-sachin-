import { useState } from 'react';
import { site } from '../../data/site.js';
import Reveal from '../ui/Reveal.jsx';
import { rich, Icon } from '../ui/SectionHead.jsx';

/** "The final answer" block. Lives inside the dark finale panel (see App.jsx). */
export default function FinalCta({ onSubmitUrl }) {
  const f = site.final;
  const [url, setUrl] = useState('');

  const go = (e) => {
    e.preventDefault();
    onSubmitUrl?.(url.trim()); // pre-fills the Website field in the contact form
    window.location.hash = '#contact';
  };

  return (
    <Reveal className="final on-dark">
      <span className="eyebrow eyebrow--dot">{f.eyebrow}</span>
      <h2 className="h2">{rich(f.title)}</h2>
      <form className="final__form" onSubmit={go}>
        <span aria-hidden="true" className="final__chev">
          ›
        </span>
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourbrand.com" aria-label="Your website address" />
        <button className="btn btn--lime">
          Get my AI-ready audit <Icon name="arrow" size={18} />
        </button>
      </form>
      <p className="final__note">
        {f.lead} Prefer to talk?{' '}
        <a href={site.contact.whatsapp} className="u">
          Message on WhatsApp
        </a>
        .
      </p>
    </Reveal>
  );
}