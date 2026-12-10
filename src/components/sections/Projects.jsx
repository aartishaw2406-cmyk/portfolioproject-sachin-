import { site } from '../../data/site.js';
import SectionHead, { Icon } from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';

function Cta({ href, children, dark }) {
  return (
    <a className={`btn btn--sm ${dark ? 'btn--lime' : ''}`} href={href}>
      {children} <Icon name="arrow" size={16} />
    </a>
  );
}

function HeroCard() {
  const h = site.projects.hero;
  const a = h.art;
  return (
    <Reveal className="bento__hero dots-bg on-dark">
      <div className="bento__copy">
        <span className="pill-tag pill-tag--dark">{h.tag}</span>
        <h3 className="h3">{h.title}</h3>
        <p>{h.desc}</p>
        <Cta href={h.href} dark>
          {h.cta}
        </Cta>
      </div>
      <div className="art art--mcp">
        <p className="mono">{a.sub}</p>
        <h4>
          {a.name} <b>{a.accent}</b>
        </h4>
        <p className="art__head">
          {a.headline} <em>{a.em}</em>
        </p>
        <code>
          <span>{a.call[0]}</span> {a.call[1]} <em>{a.call[2]}</em>
        </code>
        <ul className="chips">
          {a.chips.map(([n, c]) => (
            <li key={n}>
              <i style={{ background: c }} />
              {n}
            </li>
          ))}
        </ul>
        <small>{a.note}</small>
      </div>
    </Reveal>
  );
}

function SpyCard() {
  const s = site.projects.spy;
  const a = s.art;
  return (
    <Reveal className="bento__spy on-dark" delay={80}>
      <span className="pill-tag pill-tag--dark">{s.tag}</span>
      <div className="art art--spy">
        <p className="mono">{a.sub}</p>
        <h4>
          {a.name} <b>{a.accent}</b>
        </h4>
        <p className="art__head">
          {a.headline} <em>{a.em}</em>
        </p>
        <div className="spy__url">{a.url}</div>
        <ul className="chips chips--mono">
          {a.chips.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <h3 className="h3">{s.title}</h3>
      <p>{s.desc}</p>
      <Cta href={s.href} dark>
        {s.cta}
      </Cta>
    </Reveal>
  );
}

function TileArt({ kind }) {
  if (kind === 'pulse')
    return (
      <svg viewBox="0 0 200 90" aria-hidden="true">
        <path d="M0 50 H55 L70 15 L92 78 L110 35 L124 50 H200" className="tart__line" pathLength="1" />
        <circle cx="110" cy="35" r="4" className="tart__dot" />
      </svg>
    );
  if (kind === 'graph')
    return (
      <svg viewBox="0 0 200 90" aria-hidden="true">
        <g className="tart__edges">
          <path d="M30 45 L90 20 M30 45 L90 70 M90 20 L160 45 M90 70 L160 45" />
        </g>
        {[[30, 45], [90, 20], [90, 70], [160, 45]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" className="tart__node" />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 200 90" aria-hidden="true">
      <rect x="40" y="16" width="120" height="58" rx="10" className="tart__env" />
      <path d="M40 24 L100 52 L160 24" className="tart__flap" />
    </svg>
  );
}

function Tile({ t, i }) {
  return (
    <Reveal className={`tile tile--${site.projects.tiles.length}`} delay={i * 80}>
      <div className="tile__art">
        <TileArt kind={t.art} />
      </div>
      <span className="mono tile__tag">{t.tag}</span>
      <h3>{t.title}</h3>
      <p>{t.desc}</p>
      <a className="link" href={t.href}>
        {t.cta} <Icon name="arrow" size={15} />
      </a>
    </Reveal>
  );
}

function Wide({ w, i }) {
  return (
    <Reveal className={`wide wide--${w.tone} on-dark`} delay={i * 80}>
      <div>
        <span className="pill-tag pill-tag--dark">{w.tag}</span>
        <h3 className="h3">{w.title}</h3>
        <p>{w.desc}</p>
        <Cta href={w.href} dark>
          {w.cta}
        </Cta>
      </div>
      <ol className="steps">
        {w.steps.map((s, k) => (
          <li key={s} className={k === w.steps.length - 1 ? 'is-last' : ''}>
            {s}
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export default function Projects() {
  const p = site.projects;
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead num="04" eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
        <div className="bento">
          <HeroCard />
          <SpyCard />
          {p.tiles.map((t, i) => (
            <Tile key={t.title} t={t} i={i} />
          ))}
          {p.wides.map((w, i) => (
            <Wide key={w.title} w={w} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}