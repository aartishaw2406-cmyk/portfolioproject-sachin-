import { useEffect, useState } from 'react';
import { site } from '../../data/site.js';
import { articles, wordCount } from '../../data/posts.js';
import { Icon } from '../ui/SectionHead.jsx';

const MODES = [
  ['quick', '60 sec'],
  ['five', '5 min'],
  ['full', 'Full read'],
];

/** Sets the browser tab title, meta description and Article schema for the open post. */
function usePostMeta(a, readMin) {
  useEffect(() => {
    if (!a) return undefined;
    const prevTitle = document.title;
    document.title = `${a.title} | ${site.brand.name}`;

    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    const prevDesc = meta.getAttribute('content');
    meta.setAttribute('content', a.intro.slice(0, 158));

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.id = 'ld-article';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.intro,
      author: { '@type': 'Person', name: site.brand.name, jobTitle: site.brand.tagline },
      ...(a.date ? { dateModified: a.date } : {}),
      timeRequired: `PT${readMin}M`,
    });
    document.head.appendChild(ld);

    return () => {
      document.title = prevTitle;
      if (created) meta.remove();
      else meta.setAttribute('content', prevDesc || '');
      ld.remove();
    };
  }, [a, readMin]);
}

export default function BlogPost({ slug }) {
  const i = articles.findIndex((x) => x.slug === slug);
  const a = articles[i];
  const [mode, setMode] = useState('full');
  const words = a ? wordCount(a) : 0;
  const readMin = Math.max(1, Math.round(words / 200));
  usePostMeta(a, readMin);

  useEffect(() => setMode('full'), [slug]);

  if (!a) {
    return (
      <section className="bp container">
        <div className="bp__head">
          <h1 className="bp__title">Article not found</h1>
          <a className="btn btn--dark" href="#writing">
            Back to the journal
          </a>
        </div>
      </section>
    );
  }

  const prev = articles[i - 1];
  const next = articles[i + 1];
  const goTo = (n) => document.getElementById(`ch-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <article className="bp">
      <div className="container">
        <header className="bp__head">
          <nav className="bp__crumbs" aria-label="Breadcrumb">
            <a href="#home">Home</a>
            <i>/</i>
            <a href="#writing">Blog</a>
            <i>/</i>
            <b>{a.cat}</b>
          </nav>

          <span className="bp__chip">
            {a.cat} · {a.kw}
          </span>
          <h1 className="bp__title">{a.title}</h1>
          <p className="bp__intro">{a.intro}</p>

          <div className="bp__author">
            <span className="bp__avatar">{site.brand.photo ? <img src={site.brand.photo} alt={site.brand.name} /> : site.brand.initials}</span>
            <span className="bp__who">
              <small>
                By <b>{site.brand.name}</b>
              </small>
              <em>{site.brand.tagline}</em>
            </span>
            <span className="bp__meta">
              {a.date && <>Updated {a.date} <i>•</i></>}
              {readMin} min read
            </span>
          </div>

          <ul className="bp__stats">
            <li>
              <b>{readMin}</b> <span>min read</span>
            </li>
            <li>
              <b>{a.chapters.length}</b> <span>chapters</span>
            </li>
            <li>
              <b>{words.toLocaleString('en-IN')}</b> <span>words</span>
            </li>
          </ul>

          <div className="bp__modes" role="tablist" aria-label="Choose your depth">
            <span className="mono">Choose your depth</span>
            {MODES.map(([k, label]) => (
              <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? 'is-on' : ''} onClick={() => setMode(k)}>
                {label}
              </button>
            ))}
          </div>
        </header>

        <div className="bp__layout">
          <aside className="bp__toc" aria-label="In this article">
            <p className="mono">In this article</p>
            <ol>
              {a.chapters.map((c, n) => (
                <li key={c.h}>
                  <button onClick={() => goTo(n)}>
                    <i>{String(n + 1).padStart(2, '0')}</i>
                    {c.h}
                  </button>
                </li>
              ))}
            </ol>
          </aside>

          <div className="bp__body">
            <section className="bp__tldr">
              <p className="mono">Key takeaways</p>
              <ul>
                {a.tldr.map((t) => (
                  <li key={t}>
                    <Icon name="check" size={16} stroke={3} />
                    {t}
                  </li>
                ))}
              </ul>
            </section>

            {mode === 'quick' && (
              <p className="bp__hint">
                That is the 60-second version. <button onClick={() => setMode('full')}>Read the full article</button>
              </p>
            )}

            {mode !== 'quick' &&
              a.chapters.map((c, n) => (
                <section key={c.h} id={`ch-${n}`} className="bp__ch">
                  <h2>
                    <i>{String(n + 1).padStart(2, '0')}</i>
                    {c.h}
                  </h2>
                  {(mode === 'five' ? (c.p || []).slice(0, 1) : c.p || []).map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                  {mode === 'full' && c.ul && (
                    <ul>
                      {c.ul.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  {mode === 'full' && c.ol && (
                    <ol>
                      {c.ol.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ol>
                  )}
                </section>
              ))}

            <aside className="bp__cta">
              <h3>Want this done for your website?</h3>
              <p>Send your site and goals, and get a clear review of what to fix first.</p>
              <a className="btn btn--lime btn--lg" href="#contact">
                Get an audit <Icon name="arrow" size={18} />
              </a>
            </aside>

            <nav className="bp__pager" aria-label="More articles">
              {prev ? (
                <a href={`#/blog/${prev.slug}`}>
                  <small className="mono">← Previous</small>
                  <strong>{prev.title}</strong>
                </a>
              ) : (
                <span />
              )}
              {next ? (
                <a href={`#/blog/${next.slug}`} className="is-next">
                  <small className="mono">Next →</small>
                  <strong>{next.title}</strong>
                </a>
              ) : (
                <span />
              )}
            </nav>
          </div>
        </div>
      </div>
    </article>
  );
}