import { VOICES } from '../data/portfolioData.js';

export default function VoicesSection() {
  return (
    <section className="section" id="voices">
      <div className="container">
        <div className="section-meta">
          <span className="mono-num">04</span>
          <span className="mono-tag">BUILD SIGNALS &amp; HIGHLIGHTS</span>
        </div>

        <div className="voices-grid">
          {VOICES.map((v) => (
            <article key={v.name} className="voice-card cursor-card" data-tilt style={{ '--v-color': v.color }}>
              <span className="mono-tag" style={{ color: v.color }}>{v.tag}</span>
              <p className="voice-quote">“{v.quote}”</p>
              <div className="voice-author">
                <span className="author-badge" style={{ color: v.color, borderColor: `${v.color}66`, background: `${v.color}1a` }}>
                  {v.initials}
                </span>
                <div>
                  <strong>{v.name}</strong>
                  <span>{v.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
