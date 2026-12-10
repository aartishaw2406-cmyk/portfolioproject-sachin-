import { useEffect } from 'react';
import { site } from '../../data/site.js';
import useLockBody from '../../hooks/useLockBody.js';
import { Icon } from '../ui/SectionHead.jsx';

export default function SideDrawer({ open, onClose }) {
  useLockBody(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const c = site.contact;
  const links = site.sections.filter((s) => s.drawer);

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="drawer__scrim" onClick={onClose} />
      <aside className="drawer__panel" role="dialog" aria-label="Site menu">
        <button className="drawer__close" onClick={onClose} aria-label="Close menu">
          <Icon name="close" size={18} />
        </button>

        <h3 className="drawer__h">On this page</h3>
        <ol className="drawer__list">
          {links.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={onClose}>
                <i>{String(i + 1).padStart(2, '0')}</i>
                {s.label}
              </a>
            </li>
          ))}
        </ol>

        <h3 className="drawer__h">Talk to me</h3>
        <ul className="drawer__cards">
          <li>
            <a href={c.whatsapp} target="_blank" rel="noreferrer">
              <b>WhatsApp</b>
              <span>Fastest reply</span>
            </a>
          </li>
          <li>
            <a href={c.phoneHref}>
              <b>Call</b>
              <span>{c.phone}</span>
            </a>
          </li>
          <li>
            <a href={c.calendly} target="_blank" rel="noreferrer">
              <b>Book a 30-min call</b>
              <span>Calendly</span>
            </a>
          </li>
          <li>
            <a href="#contact" onClick={onClose}>
              <b>Get an AI-ready audit</b>
              <span>Answered within 24 hours</span>
            </a>
          </li>
        </ul>

        <h3 className="drawer__h">Tools &amp; journal</h3>
        <ul className="drawer__cards">
          {site.drawerTools.map((t) => (
            <li key={t.label}>
              <a href={t.href} onClick={onClose}>
                <b>{t.label}</b>
                <span>{t.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}