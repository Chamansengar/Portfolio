import { useCallback, useEffect, useState } from 'react';
import { COLOR_THEMES } from './data/portfolioData.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import AboutSection from './components/AboutSection.jsx';
import WorkSection from './components/WorkSection.jsx';
import InitiativesSection from './components/InitiativesSection.jsx';
import VoicesSection from './components/VoicesSection.jsx';
import Footer from './components/Footer.jsx';
import CursorDynamics from './components/CursorDynamics.jsx';
import PaperBurnIntro from './components/PaperBurnIntro.jsx';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBurnIntro, setShowBurnIntro] = useState(true);
  const [burnKey, setBurnKey] = useState(0);
  const [toast, setToast] = useState('');
  const handleIntroComplete = useCallback(() => setShowBurnIntro(false), []);
  const handleReplayBurn = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setBurnKey((k) => k + 1);
    setShowBurnIntro(true);
  }, []);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('chaman-react-mood');
    return COLOR_THEMES.find((t) => t.id === saved) || COLOR_THEMES[0];
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', theme.primary);
    root.style.setProperty('--accent-2', theme.secondary);
    root.style.setProperty('--accent-3', theme.tertiary);
    root.style.setProperty('--accent-glow', theme.glow);
    root.style.setProperty('--glow-bronze', theme.bronze);
    localStorage.setItem('chaman-react-mood', theme.id);
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowTop(y > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 2500);
  };

  const handleSelectTheme = (next) => {
    setTheme(next);
    triggerToast(`Theme mood: ${next.name}`);
  };

  return (
    <>
      {showBurnIntro && <PaperBurnIntro key={burnKey} onComplete={handleIntroComplete} />}

      <CursorDynamics theme={theme} />

      <Navbar
        scrolled={scrolled}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        activeTheme={theme}
        onSelectTheme={handleSelectTheme}
      />

      <main>
        <Hero />
        <Marquee />
        <AboutSection />
        <WorkSection />
        <InitiativesSection />
        <VoicesSection />
      </main>

      <Footer onToast={triggerToast} onReplayIntro={handleReplayBurn} />

      <a href="#hero" className={`back-to-top${showTop ? ' visible' : ''}`} aria-label="Back to top">
        <span>Back to Top</span>
        <span aria-hidden="true">↑</span>
      </a>

      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
