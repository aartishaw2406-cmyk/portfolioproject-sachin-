import { Fragment } from 'react';
import Reveal from './Reveal.jsx';

/* ---- helper: *star* markup -> italic serif word ---- */

/**
 * Turns "Notes from the *front line* of AI search." into JSX where the starred
 * part is wrapped in <Tag> (default <em>, styled as the italic green serif word).
 */
export function rich(text, Tag = 'em') {
  return String(text)
    .split('*')
    .map((part, i) => (i % 2 ? <Tag key={i}>{part}</Tag> : <Fragment key={i}>{part}</Fragment>));
}

/* ---- helper: tiny inline SVG icon set ---- */
const P = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4-4" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  up: <path d="M12 19V5m-6 6 6-6 6 6" />,
  out: <path d="M7 17 17 7M8 7h9v9" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  send: <path d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13 21 3" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  cal: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </>
  ),
  phone: <path d="M6.5 3.5 9 3l2 5-2 1.5a11 11 0 0 0 5.5 5.5L16 13l5 2-.5 2.5a3 3 0 0 1-3 2.5A15.5 15.5 0 0 1 4 6.5a3 3 0 0 1 2.5-3z" />,
  wa: (
    <>
      <path d="M20 11.5a8.5 8.5 0 0 1-12.4 7.5L3.5 20l1.2-4A8.5 8.5 0 1 1 20 11.5z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2L9 8.5z" />
    </>
  ),
  left: <path d="m15 5-7 7 7 7" />,
  right: <path d="m9 5 7 7-7 7" />,
  pulse: <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export function Icon({ name, size = 18, stroke = 2, className = '', ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {P[name]}
    </svg>
  );
}

/* ---- section heading ---- */

/** Number badge + mono label, huge heading with an italic serif word, optional lead. */
export default function SectionHead({ num, eyebrow, title, lead, center = false, dark = false }) {
  return (
    <Reveal className={`shead ${center ? 'shead--center' : ''} ${dark ? 'on-dark' : ''}`}>
      <span className="eyebrow">
        {num && <b>{num}</b>}
        {eyebrow}
      </span>
      <h2 className="h2">{rich(title)}</h2>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}