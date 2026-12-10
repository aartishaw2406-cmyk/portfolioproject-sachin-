import { useEffect, useState } from 'react';
import { site } from '../../data/site.js';
import { Icon } from '../ui/SectionHead.jsx';

/* ---------- decorative peacock feather (SVG) ---------- */
/** Decorative peacock feather drawn with SVG strokes (no external image needed). */
function PeacockFeather() {
  const strands = [];
  const N = 46;
  for (let i = 0; i < N; i += 1) {
    const t = i / (N - 1); // 0 top → 1 bottom
    const y = 40 + t * 250;
    // leaf-shaped half-width along the shaft
    const w = Math.sin(Math.PI * Math.pow(t, 0.8)) * 82 + 8;
    const sag = 16 + t * 26;
    strands.push(
      <path key={`l${i}`} d={`M120 ${y} Q ${120 - w * 0.6} ${y - sag * 0.2} ${120 - w} ${y + sag}`} />,
      <path key={`r${i}`} d={`M120 ${y} Q ${120 + w * 0.6} ${y - sag * 0.2} ${120 + w} ${y + sag}`} />
    );
  }
  return (
    <svg viewBox="0 0 240 380" className="feather" aria-hidden="true">
      <defs>
        <linearGradient id="fth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7be0b8" />
          <stop offset="0.55" stopColor="#3fae9a" />
          <stop offset="1" stopColor="#c9b35a" />
        </linearGradient>
        <radialGradient id="eye" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#0a1a3a" />
          <stop offset="0.35" stopColor="#1e5fd0" />
          <stop offset="0.7" stopColor="#1aa7a0" />
          <stop offset="1" stopColor="#d6b45a" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="url(#fth)" strokeWidth="1.1" opacity="0.85">
        {strands}
      </g>
      <path d="M120 36 L121 372" stroke="#e8c26a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="120" cy="120" rx="34" ry="40" fill="url(#eye)" stroke="#e8c26a" strokeWidth="2.2" />
      <ellipse cx="120" cy="122" rx="12" ry="16" fill="#0a1230" />
      <ellipse cx="116" cy="115" rx="3.2" ry="5" fill="#7fb8ff" opacity="0.8" />
    </svg>
  );
}

/* ---------- verse of the day ---------- */

const BEADS = 36;

function dayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now - start) / 86400000);
}

/** A "verse of the day" with a bead strip: one bead per day, click to browse. */
function VerseCard() {
  const today = dayOfYear() % BEADS;
  const [idx, setIdx] = useState(today);
  const v = site.verses[idx % site.verses.length];
  const move = (d) => setIdx((i) => (i + d + BEADS) % BEADS);

  return (
    <div className="verse">
      <div className="verse__feather">
        <PeacockFeather />
      </div>

      <div className="verse__body">
        <p className="verse__kicker">
          <span aria-hidden="true">ॐ</span> Gita Updesh · a verse for the work ahead
        </p>
        <p className="verse__day">{idx === today ? 'Verse of the day' : `Verse ${idx + 1} of ${BEADS}`}</p>
        <blockquote lang="sa" key={idx}>
          {v.sa.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </blockquote>
        <p lang="hi" className="verse__hi">
          {v.hi}
        </p>
        <p className="verse__en">{v.en}</p>
        <cite>
          Bhagavad Gita <b>{v.ref}</b>
        </cite>
      </div>

      <div className="mala">
        <button className="mala__arrow" onClick={() => move(-1)} aria-label="Previous verse">
          <Icon name="left" size={18} />
        </button>
        <div className="mala__strip" role="tablist" aria-label="Verses">
          {Array.from({ length: BEADS }, (_, i) => {
            const t = i / (BEADS - 1);
            const y = Math.sin(t * Math.PI) * 10; // gentle sag
            return (
              <button
                key={i}
                role="tab"
                aria-selected={i === idx}
                aria-label={`Verse ${i + 1}${i === today ? ' (today)' : ''}`}
                className={`bead ${i === idx ? 'is-on' : ''} ${i === today ? 'is-today' : ''}`}
                style={{ transform: `translateY(${y}px)` }}
                onClick={() => setIdx(i)}
              >
                {i === today && <small>today</small>}
              </button>
            );
          })}
        </div>
        <button className="mala__arrow" onClick={() => move(1)} aria-label="Next verse">
          <Icon name="right" size={18} />
        </button>
      </div>
    </div>
  );
}

/** Reads the current time in the configured timezone and decides if the desk is open. */
function useOpenNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const tz = site.tz;
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: false }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = dayMap[get('weekday')];
  const hour = Number(get('hour')) % 24;
  const { days, from, to } = site.contact.open;
  const open = days.includes(day) && hour >= from && hour < to;
  const clock = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }).format(now).toLowerCase();
  return { open, clock };
}

function Col({ title, rows, start }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>
        {rows.map(([label, href], i) => (
          <li key={label + i}>
            <a href={href}>
              <i>{start + i}</i>
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterBody() {
  const c = site.contact;
  const f = site.footer;
  const { open, clock } = useOpenNow();

  const journal = [
    ...site.writing.posts.slice(0, 3).map((p) => [p.title, p.href]),
    [`All ${site.writing.total} articles`, '#writing'],
    ['Weekly newsletter', '#writing'],
  ];

  return (
    <footer className="footer">
      <div className="footer__grid">
        <Col title="Work with me" rows={f.work} start={1} />
        <Col title="Products & tools" rows={f.products} start={f.work.length + 1} />
        <Col title="From the journal" rows={journal} start={f.work.length + f.products.length + 1} />
        <Col title="Profiles" rows={f.profiles} start={f.work.length + f.products.length + journal.length + 1} />
      </div>

      <div className="footer__meta">
        <div>
          <strong>{c.business}</strong>
          <span>{c.areaLine}</span>
        </div>
        <div className="footer__meta-row">
          <p>
            <a href={c.phoneHref}>{c.phone}</a> · <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <span className={`openpill ${open ? 'is-open' : ''}`}>
            <i /> {open ? 'Open now' : 'Closed'} · {clock} in {c.city}
          </span>
        </div>
      </div>

      <div className="footer__big" aria-label="Ranked in search. Cited by AI.">
        Ranked in search.
        <br />
        <em>Cited</em> by AI.
      </div>

      <div className="footer__legal">
        <span>
          © {new Date().getFullYear()} {site.brand.name} · AI-Ready SEO, GEO &amp; AIO Strategist
        </span>
        <span className="footer__legal-r">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
            <Icon name="up" size={18} />
          </button>
        </span>
      </div>
    </footer>
  );
}

/** Verse of the day + footer columns, address strip, closing line and legal row. */
export default function Footer() {
  return (
    <>
      <VerseCard />
      <FooterBody />
    </>
  );
}