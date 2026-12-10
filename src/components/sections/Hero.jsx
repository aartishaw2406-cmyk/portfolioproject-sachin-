import { useState } from 'react';
import { site } from '../../data/site.js';
import useCountUp, { useTyping } from '../../hooks/useCountUp.js';
import Reveal from '../ui/Reveal.jsx';
import { Icon } from '../ui/SectionHead.jsx';

const demo = site.demo;
const placeholders = demo.questions.map((d) => d.q);

function Stat({ value, label }) {
  const m = value.match(/^([+#]?)(\d+)(%?)$/);
  const [ref, v] = useCountUp(m ? Number(m[2]) : 0);
  return (
    <div ref={ref} className="hstat">
      <strong>{m ? `${m[1]}${Math.round(v)}${m[3]}` : value}</strong>
      <span>{label}</span>
    </div>
  );
}

function Demo() {
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState('');
  const [ans, setAns] = useState(null);
  const ph = useTyping(placeholders, { hold: 1800 });

  const ask = (text) => {
    const t = (text ?? q).trim();
    if (!t) return;
    const words = t.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
    let best = null;
    let score = 0;
    demo.questions.forEach((d) => {
      const hay = d.q.toLowerCase();
      const s = words.filter((w) => hay.includes(w)).length;
      if (s > score) {
        score = s;
        best = d;
      }
    });
    setQ(t);
    setAns(best && score > 0 ? best : { q: t, answer: demo.fallback, sources: [{ n: 1, title: 'Request an audit', href: '#contact' }] });
  };

  return (
    <div className="demo">
      <div className="demo__tabs" role="tablist">
        {demo.tabs.map((t, i) => (
          <button key={t} role="tab" aria-selected={tab === i} className={tab === i ? 'is-on' : ''} onClick={() => setTab(i)}>
            {t}
          </button>
        ))}
      </div>

      <form
        className="demo__in"
        onSubmit={(e) => {
          e.preventDefault();
          ask();
        }}
      >
        <Icon name="search" size={18} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={ph || demo.placeholder} aria-label="Ask a question" />
        <button aria-label="Send">
          <Icon name="send" size={16} />
        </button>
      </form>

      <div className="demo__chips">
        {demo.questions.slice(0, 3).map((d) => (
          <button key={d.q} onClick={() => ask(d.q)}>
            {d.q}
          </button>
        ))}
      </div>

      {ans ? (
        <div className="demo__ans" key={ans.q}>
          <p className="demo__spark">
            <i /> {demo.tabs[tab]}
          </p>
          <p>{ans.answer}</p>
          <ul>
            {ans.sources.map((s) => (
              <li key={s.n}>
                <a href={s.href}>
                  <b>{s.n}</b>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="demo__hint">{demo.hint}</p>
      )}

      <ul className="demo__classic">
        {demo.classic.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

function Knowledge() {
  const k = site.knowledge;
  return (
    <aside className="kp">
      <span className="kp__badge">
        <Icon name="check" size={12} stroke={3} /> {k.badge}
      </span>
      <h3>{k.name}</h3>
      <p>{k.role}</p>
      <dl>
        {k.facts.map(([a, b]) => (
          <div key={a}>
            <dt>{a}</dt>
            <dd>{b}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export default function Hero() {
  const h = site.hero;
  const loop = [...site.logos, ...site.logos];

  return (
    <section id="home" className="hero">
      <div className="hero__floaters" aria-hidden="true">
        {h.floaters.map((f, i) => (
          <span key={f} style={{ '--i': i }}>
            {f}
          </span>
        ))}
      </div>

      <div className="container hero__in">
        <Reveal className="hero__copy">
          <span className="pill-tag">
            <i /> {h.eyebrow}
          </span>
          <h1 className="h1">
            {h.titleTop}
            <br />
            <em>{h.titleEm}</em>
          </h1>
          <p className="hero__intro">{h.intro}</p>
          <div className="hero__cta">
            <a className="btn btn--dark btn--lg" href="#contact">
              {h.primaryCta} <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn--lg" href={site.contact.calendly} target="_blank" rel="noreferrer">
              {h.secondaryCta}
            </a>
          </div>
          <div className="hero__stats">
            {h.stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </Reveal>

        <Reveal className="hero__side" delay={120}>
          <Demo />
          <Knowledge />
        </Reveal>
      </div>

      <div className="marquee" aria-label="Brands I have worked with">
        <div className="marquee__track">
          {loop.map((l, i) => (
            <span key={l + i}>{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}