import { useEffect, useState } from 'react';
import { site } from '../../data/site.js';
import SectionHead from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';

// node positions on the ring (percent of the square): Discover right, Diagnose bottom, Deploy left, Iterate top
const POS = [
  { left: '93%', top: '50%' },
  { left: '50%', top: '93%' },
  { left: '7%', top: '50%' },
  { left: '50%', top: '7%' },
];

export default function Process() {
  const p = site.process;
  const [on, setOn] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setOn((i) => (i + 1) % p.stages.length), 3500);
    return () => clearInterval(id);
  }, [paused, p.stages.length]);

  return (
    <section id="process" className="section">
      <div className="container">
        <SectionHead num="05" eyebrow={p.eyebrow} title={p.title} lead={p.lead} center />

        <div className="fly" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Reveal className="fly__wheel">
            <div className="fly__ring" />
            <span className="fly__orbit" aria-hidden="true" />
            {p.stages.map((s, i) => (
              <button key={s.name} className={`fly__node ${i === on ? 'is-on' : ''}`} style={POS[i]} onClick={() => setOn(i)} aria-label={s.name}>
                {i + 1}
              </button>
            ))}
            <div className="fly__core">
              <small className="mono">Result</small>
              <strong>{p.result}</strong>
            </div>
          </Reveal>

          <ul className="fly__list">
            {p.stages.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 70} className={`fly__card ${i === on ? 'is-on' : ''}`}>
                <button onClick={() => setOn(i)}>
                  <i>{i + 1}</i>
                  <span>
                    <strong>{s.name}</strong>
                    <small>{s.text}</small>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}