import { useState } from 'react';
import { site } from '../../data/site.js';
import SectionHead, { Icon } from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Faq() {
  const f = site.faq;
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section">
      <div className="container container--narrow">
        <SectionHead num="09" eyebrow="FAQ" title={f.title} center />
        <ul className="faq">
          {f.items.map((it, i) => {
            const on = open === i;
            return (
              <Reveal as="li" key={it.q} delay={i * 40} className={`faq__item ${on ? 'is-open' : ''}`}>
                <button aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                  <span>{it.q}</span>
                  <b aria-hidden="true">
                    <Icon name={on ? 'minus' : 'plus'} size={16} stroke={2.6} />
                  </b>
                </button>
                <div className="faq__a">
                  <p>{it.a}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}