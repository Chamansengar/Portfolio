import { useEffect, useRef, useState } from 'react';
import { HERO_FOCUS_CHIPS } from '../data/portfolioData.js';

export default function Hero() {
  const [focusId, setFocusId] = useState('ai');
  const glowRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const activeFocus = HERO_FOCUS_CHIPS.find((c) => c.id === focusId) || HERO_FOCUS_CHIPS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = 0;
    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      // Low-pace damped interpolation for slow, steady glow drift
      cur.x += (tgt.x - cur.x) * 0.025;
      cur.y += (tgt.y - cur.y) * 0.025;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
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
    targetRef.current = { x: nx * 90, y: ny * 60 };
  };

  const handleMouseLeave = () => {
    targetRef.current = { x: 0, y: 0 };
  };

  return (
    <section className="hero" id="hero" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="hero-glow" ref={glowRef} aria-hidden="true" />

      <div className="container hero-stage">
        <p className="hero-greeting">Namaste, I’m</p>

        <h1 className="hero-display" aria-label="Chaman Sengar">
          <span>CHAMAN</span>
          <span className="display-outline">SENGAR</span>
        </h1>

        <div className="hero-portrait-wrap">
          <div className="portrait-backlight" aria-hidden="true" />
          <img
            src={`${import.meta.env.BASE_URL}assets/profile-cutout.png`}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = `${import.meta.env.BASE_URL}assets/profile.jpg`;
            }}
            alt="Portrait of Chaman Sengar"
            className="hero-portrait"
            loading="eager"
          />
          <div className="portrait-vignette" aria-hidden="true" />
        </div>

        <div className="hero-positioning">
          <div className="hero-pos-backdrop">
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
