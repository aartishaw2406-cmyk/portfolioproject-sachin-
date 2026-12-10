import { useState } from 'react';
import { site } from '../../data/site.js';
import SectionHead, { rich, Icon } from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';

function Feature() {
  const f = site.services.feature;
  const [t, setT] = useState(0);
  return (
    <Reveal className="feat dots-bg">
      <div className="feat__copy">
        <h3 className="h3">{rich(f.title)}</h3>
        <p>{f.body}</p>
        <ul className="feat__tiers">
          {f.tiers.map((x, i) => (
            <li key={x.time}>
              <button className={i === t ? 'is-on' : ''} onClick={() => setT(i)}>
                <b>{x.time}</b>
                <span>{x.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="gauge" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="84" className="gauge__bg" />
          <circle cx="100" cy="100" r="84" className="gauge__fg" strokeDasharray={2 * Math.PI * 84} strokeDashoffset={2 * Math.PI * 84 * (1 - (t + 1) / 3)} />
        </svg>
        <div>
          <strong>{t === 0 ? f.big : t === 1 ? '72' : '7'}</strong>
          <span>{t === 2 ? 'days to live' : f.bigLabel}</span>
        </div>
      </div>
    </Reveal>
  );
}

export default function Services() {
  const s = site.services;
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHead num="02" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
        <Feature />

        <ul className="acc">
          {s.items.map((it, i) => {
            const on = open === i;
            return (
              <Reveal as="li" key={it.title} delay={i * 40} className={`acc__item ${on ? 'is-open' : ''}`}>
                <button className="acc__head" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                  <i>{String(i + 1).padStart(2, '0')}</i>
                  <span>
                    <strong>{it.title}</strong>
                    <small>{it.sub}</small>
                  </span>
                  <b aria-hidden="true">
                    <Icon name={on ? 'minus' : 'plus'} size={18} />
                  </b>
                </button>
                <div className="acc__body">
                  <div>
                    <ul>
                      {it.points.map((p) => (
                        <li key={p}>
                          <Icon name="check" size={16} stroke={3} />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <a className="btn btn--lime btn--sm" href="#contact">
                      {it.cta} <Icon name="arrow" size={16} />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}