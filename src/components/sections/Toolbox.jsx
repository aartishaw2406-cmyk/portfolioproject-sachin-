import { useState } from 'react';
import { site } from '../../data/site.js';
import SectionHead from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Toolbox() {
  const t = site.toolbox;
  const color = Object.fromEntries(t.categories);
  const [sel, setSel] = useState(null);
  const tool = sel === null ? null : t.tools[sel];

  return (
    <section id="expertise" className="section">
      <div className="container">
        <SectionHead num="06" eyebrow={t.eyebrow} title={t.title} lead={t.lead} center />

        <ul className="legend">
          {t.categories.map(([n, c]) => (
            <li key={n}>
              <i style={{ background: c }} />
              {n}
            </li>
          ))}
        </ul>

        <Reveal className="pills">
          {t.tools.map((x, i) => (
            <button
              key={x.name}
              className={`tpill ${sel === i ? 'is-on' : ''}`}
              style={{ '--i': i }}
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => setSel(i)}
            >
              <i style={{ background: color[x.cat] }} />
              {x.name}
            </button>
          ))}
        </Reveal>

        <div className={`tdetail ${tool ? 'has-tool' : ''}`} aria-live="polite">
          {tool ? (
            <>
              <strong>
                <i style={{ background: color[tool.cat] }} />
                {tool.name}
              </strong>
              <span>{tool.desc}</span>
            </>
          ) : (
            <span className="tdetail__empty">Pick a tool to see how I use it.</span>
          )}
        </div>
      </div>
    </section>
  );
}