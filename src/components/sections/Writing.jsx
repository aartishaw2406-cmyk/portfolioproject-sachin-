import { site } from '../../data/site.js';
import SectionHead, { Icon } from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Writing() {
  const w = site.writing;
  return (
    <section id="writing" className="section">
      <div className="container">
        <SectionHead num="08" eyebrow={w.eyebrow} title={w.title} />

        <div className="posts">
          {w.posts.map((p, i) => (
            <Reveal as="a" href={p.href} key={p.title} delay={i * 70} className="post">
              <div className="post__cover">
                <strong>{p.cover.title}</strong>
                <span className="mono">{p.cover.sub}</span>
              </div>
              <div className="post__meta mono">
                <span>{p.cat}</span>
                {p.date && <time>{p.date}</time>}
              </div>
              <h3>{p.title}</h3>
            </Reveal>
          ))}
        </div>

        <div className="center">
          <a className="btn btn--pill" href="#writing">
            All posts <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}