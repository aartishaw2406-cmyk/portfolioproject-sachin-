import { useEffect, useState } from 'react';
import { site } from '../../data/site.js';
import Reveal from '../ui/Reveal.jsx';
import { rich, Icon } from '../ui/SectionHead.jsx';

const EMPTY = { name: '', email: '', website: '', market: '', need: '', message: '' };

export default function Contact({ prefillUrl }) {
  const c = site.contact;
  const f = site.form;
  const [v, setV] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (prefillUrl) setV((s) => ({ ...s, website: prefillUrl }));
  }, [prefillUrl]);

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  // No backend: opens the visitor's mail app with the form filled in.
  // Swap this for a fetch() to Formspree / your API when you have one.
  const submit = (e) => {
    e.preventDefault();
    const body = [`Name: ${v.name}`, `Email: ${v.email}`, `Website: ${v.website}`, `Target market: ${v.market}`, `Need: ${v.need}`, '', v.message].join('\n');
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent('AI-ready audit request')}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const tiles = [
    { icon: 'wa', label: 'WhatsApp', val: 'Message me', href: c.whatsapp },
    { icon: 'phone', label: 'Call', val: c.phone, href: c.phoneHref },
    { icon: 'mail', label: 'Email', val: c.email, href: `mailto:${c.email}` },
    { icon: 'cal', label: 'Book a call', val: '30 minutes', href: c.calendly },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="contact">
          <div className="contact__l dots-bg on-dark">
            <span className="tenbadge">10</span>
            <span className="eyebrow eyebrow--dot">{f.eyebrow}</span>
            <h2 className="h2">{rich(f.title)}</h2>
            <p className="contact__lead">{f.lead}</p>
            <ul className="ctiles">
              {tiles.map((t) => (
                <li key={t.label}>
                  <a href={t.href} target={t.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    <span>
                      <Icon name={t.icon} size={18} />
                    </span>
                    <small className="mono">{t.label}</small>
                    <strong>{t.val}</strong>
                  </a>
                </li>
              ))}
            </ul>
            <div className="addr">
              <strong>{c.business}</strong>
              <span>{c.areaLine}</span>
              <small className="mono">{c.hours}</small>
            </div>
          </div>

          <form className="contact__r" onSubmit={submit}>
            <div className="row2">
              <label>
                Your name
                <input required value={v.name} onChange={set('name')} placeholder="Jane Doe" autoComplete="name" />
              </label>
              <label>
                Email
                <input required type="email" value={v.email} onChange={set('email')} placeholder="jane@brand.com" autoComplete="email" />
              </label>
            </div>
            <label>
              Website
              <input value={v.website} onChange={set('website')} placeholder="yourbrand.com" />
            </label>
            <div className="row2">
              <label>
                Target market
                <input value={v.market} onChange={set('market')} placeholder="e.g. United States, UAE, Global" />
              </label>
              <label>
                What do you need?
                <select value={v.need} onChange={set('need')}>
                  <option value="">Select a service</option>
                  {f.needs.map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Goals
              <textarea rows="4" value={v.message} onChange={set('message')} placeholder="Tell me about your goals and where you are stuck." />
            </label>
            <button className="btn btn--dark btn--block btn--lg">
              {sent ? 'Opening your mail app…' : 'Send my request'} <Icon name="send" size={16} />
            </button>
            <p className="contact__fine">I reply within 24 hours. No spam, no pitch decks.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}