import { site } from '../../data/site.js';
import SectionHead from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';

function CertIcon({ kind }) {
  return kind === 'chart' ? (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M5 20V10M12 20V4M19 20v-7" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function About() {
  const a = site.about;
  const { brand, contact } = site;

  return (
    <section id="about" className="section">
      <div className="container about">
        <Reveal className="about__photo">
          <div className="photo dots-bg">
            <i className="corner corner--tl" />
            <i className="corner corner--tr" />
            <i className="corner corner--bl" />
            <i className="corner corner--br" />
            {brand.photo ? (
              <img src={brand.photo} alt={brand.name} />
            ) : (
              <svg viewBox="0 0 200 240" className="photo__sil" aria-hidden="true">
                <circle cx="100" cy="82" r="42" />
                <path d="M20 240c0-52 36-84 80-84s80 32 80 84z" />
              </svg>
            )}
            <div className="photo__cap">
              <strong>{brand.name}</strong>
              <span className="mono">{contact.city}</span>
              <b>{brand.years}</b>
            </div>
          </div>
        </Reveal>

        <div className="about__body">
          <SectionHead num="07" eyebrow={a.eyebrow} title={a.title} />
          <Reveal>
            {a.paras.map((p) => (
              <p key={p} className="about__p">
                {p}
              </p>
            ))}
          </Reveal>

          <ul className="facts">
            {a.facts.map(([k, v], i) => (
              <Reveal as="li" key={k} delay={i * 60}>
                <small className="mono">{k}</small>
                <strong>{v}</strong>
              </Reveal>
            ))}
          </ul>

          {a.certs.length > 0 && (
          <ul className="certs">
            {a.certs.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 60}>
                <a href={c.href} target="_blank" rel="noreferrer">
                  <span className="certs__ic">
                    <CertIcon kind={c.icon} />
                  </span>
                  <span className="certs__t">
                    <strong>{c.title}</strong>
                    <small>{c.meta}</small>
                  </span>
                  <em className="mono">Verify →</em>
                </a>
              </Reveal>
            ))}
          </ul>
          )}
        </div>
      </div>
    </section>
  );
}