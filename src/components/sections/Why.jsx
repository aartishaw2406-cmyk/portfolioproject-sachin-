import { useEffect, useState } from 'react';
import { site } from '../../data/site.js';
import SectionHead from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Why() {
  const w = site.why;
  const [on, setOn] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setOn((i) => (i + 1) % w.steps.length), 3200);
    return () => clearInterval(id);
  }, [w.steps.length]);

  const showAi = on >= 1;
  const showCite = on >= 2;

  return (
    <section id="why" className="section">
      <div className="container">
        <SectionHead num="01" eyebrow={w.eyebrow} title={w.title} lead={w.lead} />

        <div className="why">
          <Reveal className="why__steps">
            <ol>
              {w.steps.map((s, i) => (
                <li key={s.t} className={i === on ? 'is-on' : ''}>
                  <button onClick={() => setOn(i)}>
                    <i>{i + 1}</i>
                    <span>
                      <strong>{s.t}</strong>
                      <small>{s.d}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="serp" delay={100}>
            <div className="serp__bar">
              <span>{w.serp.query}</span>
              <div>
                {w.serp.tabs.map((t, i) => (
                  <b key={t} className={i === 0 ? 'is-on' : ''}>
                    {t}
                  </b>
                ))}
              </div>
            </div>

            <div className={`serp__ai ${showAi ? 'is-show' : ''}`}>
              <p className="serp__ai-h">
                <i /> AI Overview
              </p>
              <p>
                {w.serp.ai} <mark className={showCite ? 'is-on' : ''}>{w.serp.mark}</mark> {w.serp.claim}
              </p>
              <span className={`serp__cite ${showCite ? 'is-on' : ''}`}>Cited · {w.serp.win.url.split(' ')[0]}</span>
            </div>

            <ul className="serp__list">
              <li className={`is-win ${on >= 3 ? 'is-on' : ''}`}>
                <small>{w.serp.win.url}</small>
                <strong>{w.serp.win.title}</strong>
                <span>{w.serp.win.desc}</span>
                <em>#1</em>
              </li>
              {w.serp.others.map((o) => (
                <li key={o.url}>
                  <small>{o.url}</small>
                  <strong>{o.title}</strong>
                  <span>{o.desc}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}