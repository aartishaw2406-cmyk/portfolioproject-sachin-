import { useEffect, useMemo, useRef, useState } from 'react';
import { site } from '../../data/site.js';
import useLockBody from '../../hooks/useLockBody.js';
import { Icon } from '../ui/SectionHead.jsx';

export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);
  useLockBody(open);

  const items = useMemo(() => {
    const all = [
      ...site.sections.map((s) => ({ label: s.label, hint: 'Jump to section', href: `#${s.id}` })),
      ...site.demo.questions.map((d) => ({ label: d.q, hint: 'Ask the page', href: '#home' })),
      { label: 'Book a 30-minute call', hint: 'Opens calendar', href: site.contact.calendly, external: true },
      { label: 'Message on WhatsApp', hint: 'Fastest reply', href: site.contact.whatsapp, external: true },
    ];
    const needle = q.trim().toLowerCase();
    return needle ? all.filter((i) => i.label.toLowerCase().includes(needle)) : all;
  }, [q]);

  useEffect(() => {
    if (open) {
      setQ('');
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  const go = (item) => {
    if (!item) return;
    if (item.external) window.open(item.href, '_blank', 'noopener');
    else window.location.hash = item.href;
    onClose();
  };

  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIdx((i) => Math.min(i + 1, items.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') go(items[idx]);
  };

  if (!open) return null;

  return (
    <div className="palette" onKeyDown={onKey}>
      <div className="palette__scrim" onClick={onClose} />
      <div className="palette__box" role="dialog" aria-label="Command search">
        <div className="palette__in">
          <Icon name="search" size={18} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sections or ask a question…"
            aria-label="Search"
          />
          <kbd>Esc</kbd>
        </div>
        <ul>
          {items.length === 0 && <li className="palette__empty">No matches</li>}
          {items.map((it, i) => (
            <li key={it.label + i}>
              <button className={i === idx ? 'is-active' : ''} onMouseEnter={() => setIdx(i)} onClick={() => go(it)}>
                <span>{it.label}</span>
                <small>{it.hint}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}