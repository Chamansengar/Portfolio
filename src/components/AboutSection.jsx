import { useState } from 'react';
import { PRINCIPLES } from '../data/portfolioData.js';

export default function AboutSection() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-meta">
          <span className="mono-num">01</span>
          <span className="mono-tag">ABOUT &amp; METHODOLOGY</span>
        </div>

        <div className="about-editorial">
          <div className="about-statement">
            <h2>
              I bridge applied <span className="gradient-ink">machine learning</span> with resilient full-stack engineering so complex systems feel effortless.
            </h2>
            <p className="about-subcopy">
              Based in Ghaziabad, India, I study Computer Science &amp; Engineering (AI) while shipping end-to-end systems—from spatial-temporal deepfake forensics and Wav2Vec2 acoustic analysis to peer-to-peer encrypted video calls and conflict-free collaborative editors.
            </p>
          </div>

          <div className="about-preview-col">
            <button
              type="button"
              className={`intro-pill${drawerOpen ? ' open' : ''}`}
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
            >
              <span className="pill-play" aria-hidden="true">{drawerOpen ? '❚❚' : '▶'}</span>
              <span className="pill-meta">
                <strong>Quick Intro &amp; Stack Snapshot</strong>
                <small className="mono-tag">B.TECH CSE (AI) · MERN · PYTORCH · AWS</small>
              </span>
              <span className="pill-wave" aria-hidden="true">
                <i /><i /><i /><i />
              </span>
            </button>

            {drawerOpen && (
              <div className="intro-drawer">
                <div className="drawer-row">
                  <span className="mono-tag">EDUCATION</span>
                  <span>B.Tech CSE — Artificial Intelligence</span>
                </div>
                <div className="drawer-row">
                  <span className="mono-tag">LANGUAGES</span>
                  <span>Python, TypeScript, JavaScript, Java, C++</span>
                </div>
                <div className="drawer-row">
                  <span className="mono-tag">CLOUD &amp; DATA</span>
                  <span>AWS, Vercel, Docker, MongoDB, MySQL, Firebase</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="principles-grid">
          {PRINCIPLES.map((p) => (
            <article key={p.num} className="principle-card cursor-card" data-tilt style={{ '--p-accent': p.accent }}>
              <span className="mono-num" style={{ color: p.accent }}>{p.num}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
