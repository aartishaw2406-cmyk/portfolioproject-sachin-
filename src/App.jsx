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

const IDS = site.sections.map((s) => s.id);

export default function App() {
  const active = useScrollSpy(IDS);
  const [drawer, setDrawer] = useState(false);
  const [palette, setPalette] = useState(false);
  const [prefillUrl, setPrefillUrl] = useState('');

  const closeDrawer = useCallback(() => setDrawer(false), []);
  const closePalette = useCallback(() => setPalette(false), []);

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
      <Header active={active} onOpenMenu={() => setDrawer(true)} onOpenSearch={() => setPalette(true)} />
      <SideDrawer open={drawer} onClose={closeDrawer} />
      <CommandPalette open={palette} onClose={closePalette} />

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