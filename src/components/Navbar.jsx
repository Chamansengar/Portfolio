import { useEffect } from 'react';
import { COLOR_THEMES } from '../data/portfolioData.js';

export default function Navbar({ scrolled, menuOpen, setMenuOpen, activeTheme, onSelectTheme }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setMenuOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#hero" className="monogram" aria-label="Chaman Sengar Home">
            <svg className="monogram-svg" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="30" height="30" rx="8" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M19.5 10.5C18.2 9.4 16.5 9 14.8 9C10.9 9 8.5 11.7 8.5 16C8.5 20.3 10.9 23 14.8 23C16.6 23 18.2 22.5 19.5 21.4"
                stroke="var(--accent)"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M23.5 12.2C23.5 10.4 21.8 9.2 19.8 9.2C17.8 9.2 16.4 10.4 16.4 12C16.4 13.7 17.8 14.5 20 15.2C22.2 15.9 23.6 16.8 23.6 18.8C23.6 20.9 21.9 22.4 19.6 22.4C17.4 22.4 15.8 21.2 15.6 19.5"
                stroke="var(--accent-2)"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
            <span className="monogram-label">CHAMAN SENGAR</span>
          </a>

          <div className="header-right">
            <div className="theme-swatches" role="group" aria-label="Color mood switcher">
              {COLOR_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`swatch-btn${activeTheme.id === t.id ? ' active' : ''}`}
                  style={{ '--sw-1': t.primary, '--sw-2': t.secondary }}
                  onClick={() => onSelectTheme(t)}
                  title={t.name}
                  aria-label={`Switch color mood to ${t.name}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="menu-trigger"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="navOverlay"
            >
              <span>Menu</span>
              <span className="menu-bars" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className={`nav-overlay${menuOpen ? ' open' : ''}`} id="navOverlay" aria-hidden={!menuOpen}>
        <div className="container nav-overlay-inner">
          <div className="nav-overlay-top">
            <span className="mono-tag">NAVIGATION</span>
            <button type="button" className="menu-close" onClick={() => setMenuOpen(false)}>
              Close ×
            </button>
          </div>

          <nav className="overlay-links" aria-label="Primary sections">
            {[
              ['01', 'About & Principles', '#about'],
              ['02', 'Selected Work', '#work'],
              ['03', 'Initiatives & Labs', '#initiatives'],
              ['04', 'Build Signals', '#voices'],
              ['05', "Let's Work Together", '#contact']
            ].map(([num, label, href]) => (
              <a key={href} href={href} className="overlay-link" onClick={() => setMenuOpen(false)}>
                <span className="mono-num">{num}</span>
                <span>{label}</span>
                <span className="overlay-arrow">↗</span>
              </a>
            ))}
          </nav>

          <div className="nav-overlay-foot">
            <div>
              <span className="mono-tag">DIRECT</span>
              <a href="mailto:chamansengarng@gmail.com" className="overlay-email">
                chamansengarng@gmail.com
              </a>
            </div>
            <div className="overlay-socials">
              <a href="https://github.com/Chamansengar" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/chaman-sengar-b96bb3368/" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
