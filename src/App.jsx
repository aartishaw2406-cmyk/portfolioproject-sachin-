import { useCallback, useEffect, useState } from 'react';
import { site } from './data/site.js';
import useScrollSpy from './hooks/useScrollSpy.js';
import Header from './components/layout/Header.jsx';
import SideDrawer from './components/layout/SideDrawer.jsx';
import CommandPalette from './components/layout/CommandPalette.jsx';
import Footer from './components/layout/Footer.jsx';
import FinalCta from './components/sections/FinalCta.jsx';
import Hero from './components/sections/Hero.jsx';
import Why from './components/sections/Why.jsx';
import Services from './components/sections/Services.jsx';
import Results from './components/sections/Results.jsx';
import Projects from './components/sections/Projects.jsx';
import Process from './components/sections/Process.jsx';
import Toolbox from './components/sections/Toolbox.jsx';
import About from './components/sections/About.jsx';
import Writing from './components/sections/Writing.jsx';
import Faq from './components/sections/Faq.jsx';
import Contact from './components/sections/Contact.jsx';
import BlogPost from './components/sections/BlogPost.jsx';

const IDS = site.sections.map((s) => s.id);

/** "#/blog/some-slug" opens an article page; any other hash is a normal section anchor. */
const readSlug = () => {
  const m = window.location.hash.match(/^#\/blog\/([\w-]+)/);
  return m ? m[1] : null;
};

export default function App() {
  const [slug, setSlug] = useState(readSlug);
  const active = useScrollSpy(slug ? [] : IDS);
  const [drawer, setDrawer] = useState(false);
  const [palette, setPalette] = useState(false);
  const [prefillUrl, setPrefillUrl] = useState('');

  const closeDrawer = useCallback(() => setDrawer(false), []);
  const closePalette = useCallback(() => setPalette(false), []);

  // switch between the home page and an article when the address changes
  useEffect(() => {
    const onHash = () => setSlug(readSlug());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // articles use the dark theme (see body.is-dark in sections.css)
  useEffect(() => {
    document.body.classList.toggle('is-dark', Boolean(slug));
  }, [slug]);

  // after the page swaps, jump to the article top or to the clicked section
  useEffect(() => {
    if (slug) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const id = window.location.hash.slice(1);
    if (id && !id.startsWith('/')) {
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }));
    }
  }, [slug]);

  // Ctrl/Cmd + K opens the command palette
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <Header active={slug ? 'writing' : active} onOpenMenu={() => setDrawer(true)} onOpenSearch={() => setPalette(true)} />
      <SideDrawer open={drawer} onClose={closeDrawer} />
      <CommandPalette open={palette} onClose={closePalette} />

      {slug ? (
        <main>
          <BlogPost slug={slug} />
        </main>
      ) : (
        <main>
          <Hero />
          <Why />
          <Services />
          <Results />
          <Projects />
          <Process />
          <Toolbox />
          <About />
          <Writing />
          <Faq />
          <Contact prefillUrl={prefillUrl} />
        </main>
      )}

      <div className="container">
        <section className="finale dots-bg" aria-label="Final call to action">
          <div className="finale__glow" aria-hidden="true" />
          <FinalCta onSubmitUrl={setPrefillUrl} />
          <Footer />
        </section>
      </div>
    </>
  );
}