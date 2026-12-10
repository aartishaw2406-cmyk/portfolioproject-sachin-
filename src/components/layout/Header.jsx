import { site } from '../../data/site.js';
import { useScrollProgress } from '../../hooks/useScrollSpy.js';
import { useTyping } from '../../hooks/useCountUp.js';
import { rich, Icon } from '../ui/SectionHead.jsx';

const R = 11;
const C = 2 * Math.PI * R;

export default function Header({ active, onOpenMenu, onOpenSearch }) {
  const p = useScrollProgress();
  const typed = useTyping(site.askPrompts);
  const current = site.sections.find((s) => s.id === active);

  return (
    <>
      <div className="topbar" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
      <header className="header">
        <div className="header__pill">
          <a href="#home" className="brand" aria-label={`${site.brand.name} — home`}>
            <span className="brand__avatar">
              {site.brand.photo ? <img src={site.brand.photo} alt="" /> : site.brand.initials}
            </span>
            <span className="brand__txt">
              <strong>{site.brand.name}</strong>
              <small>{rich(site.brand.role, 'b')}</small>
            </span>
          </a>

          <button className="now" onClick={onOpenMenu} aria-label="Open site menu">
            <svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true">
              <circle cx="14" cy="14" r={R} fill="none" stroke="var(--line-strong)" strokeWidth="2.6" />
              <circle
                cx="14"
                cy="14"
                r={R}
                fill="none"
                stroke="var(--green)"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - p)}
                transform="rotate(-90 14 14)"
              />
            </svg>
            <span>
              <small>Now reading</small>
              <strong>{current ? current.label : ''}</strong>
            </span>
          </button>

          <div className="header__actions">
            <button className="askbar" onClick={onOpenSearch} aria-label="Open command search">
              <Icon name="search" size={16} />
              <span>
                {typed}
                <i className="caret" />
              </span>
              <kbd>⌘K</kbd>
            </button>
            <a className="btn btn--sm" href={site.contact.calendly} target="_blank" rel="noreferrer">
              Book a call
            </a>
            <a className="btn btn--sm btn--dark" href="#contact">
              Get an audit <Icon name="arrow" size={16} />
            </a>
            <button className="menu-btn" onClick={onOpenMenu} aria-label="Open menu">
              <Icon name="menu" size={20} />
            </button>
          </div>

          <span className="header__line" style={{ width: `${p * 100}%` }} aria-hidden="true" />
        </div>
      </header>
    </>
  );
}