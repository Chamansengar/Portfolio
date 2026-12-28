import { useEffect, useRef, useState } from 'react';
import { HERO_FOCUS_CHIPS } from '../data/portfolioData.js';

export default function Hero() {
  const [focusId, setFocusId] = useState('ai');
  const glowRef = useRef(null);
  const displayRef = useRef(null);
  const portraitRef = useRef(null);
  const backlightRef = useRef(null);
  const portraitImgRef = useRef(null);
  const targetRef = useRef({ nx: 0, ny: 0 });
  const currentRef = useRef({ nx: 0, ny: 0 });
  const activeFocus = HERO_FOCUS_CHIPS.find((c) => c.id === focusId) || HERO_FOCUS_CHIPS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = 0;
    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      // Smooth steady damping across hero depth layers
      cur.nx += (tgt.nx - cur.nx) * 0.045;
      cur.ny += (tgt.ny - cur.ny) * 0.045;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${(cur.nx * 90).toFixed(2)}px, ${(cur.ny * 60).toFixed(2)}px, 0)`;
      }
      if (displayRef.current) {
        displayRef.current.style.transform = `translate3d(${(cur.nx * -24).toFixed(2)}px, ${(cur.ny * -14).toFixed(2)}px, 0)`;
      }
      if (portraitRef.current) {
        if (window.innerWidth > 960) {
          portraitRef.current.style.transform = `translate3d(calc(-50% + ${(cur.nx * 28).toFixed(2)}px), ${(cur.ny * 14).toFixed(2)}px, 0)`;
        } else {
          portraitRef.current.style.transform = '';
        }
      }
      if (backlightRef.current) {
        backlightRef.current.style.transform = `translate3d(calc(-50% + ${(cur.nx * 56).toFixed(1)}px), ${(cur.ny * 36).toFixed(1)}px, 0)`;
      }
      if (portraitImgRef.current) {
        const sx = (-cur.nx * 28).toFixed(1);
        const sy = (10 - cur.ny * 20).toFixed(1);
        const ax = (cur.nx * 24).toFixed(1);
        const ay = (cur.ny * 16).toFixed(1);
        portraitImgRef.current.style.filter = `contrast(1.05) saturate(0.98) drop-shadow(${sx}px ${sy}px 20px rgba(0, 0, 0, 0.78)) drop-shadow(${ax}px ${ay}px 28px var(--accent-glow))`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetRef.current = { nx, ny };
  };

  const handleMouseLeave = () => {
    targetRef.current = { nx: 0, ny: 0 };
  };

  return (
    <section className="hero" id="hero" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="hero-glow" ref={glowRef} aria-hidden="true" />

      <div className="container hero-stage">
        <p className="hero-greeting">Namaste, I’m</p>

        <h1 className="hero-display" ref={displayRef} aria-label="Chaman Sengar">
          <span>CHAMAN</span>
          <span className="display-outline">SENGAR</span>
        </h1>

        <div className="hero-portrait-wrap" ref={portraitRef}>
          <div className="portrait-backlight" ref={backlightRef} aria-hidden="true" />
          <img
            ref={portraitImgRef}
            src={`${import.meta.env.BASE_URL}assets/profile-cutout.png?v=2`}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = `${import.meta.env.BASE_URL}assets/profile.jpg?v=2`;
            }}
            alt="Portrait of Chaman Sengar"
            className="hero-portrait"
            loading="eager"
          />
          <div className="portrait-vignette" aria-hidden="true" />
        </div>

        <div className="hero-positioning">
          <div className="hero-pos-backdrop cursor-card">
            <div className="hero-focus-tabs" role="tablist" aria-label="Primary focus areas">
              {HERO_FOCUS_CHIPS.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  role="tab"
                  aria-selected={focusId === chip.id}
                  className={`focus-chip${focusId === chip.id ? ' active' : ''}`}
                  onClick={() => setFocusId(chip.id)}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <p className="hero-headline">{activeFocus.headline}</p>
            <p className="hero-bio">{activeFocus.detail}</p>

            <a href="#about" className="hero-cta-link">
              <span>See how I work</span>
              <span className="cta-arrow" aria-hidden="true">↘</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
