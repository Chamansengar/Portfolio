import { useState, useEffect } from 'react';
import { SELECTED_WORK } from '../data/portfolioData.js';

function ProjectMockup({ project }) {
  const [mode, setMode] = useState(0);

  if (project.mockType === 'snapate') {
    const modes = [
      {
        label: 'AI SCAN',
        stats: [
          { val: '640 kcal', sub: 'Grilled Bowl · Gemini', color: project.accent },
          { val: '42g P · 58g C', sub: '22g Fat · 9g Fiber', color: undefined },
          { val: 'Firebase', sub: 'Cloud Storage Pipe', color: project.secondary }
        ],
        barValues: [58, 84, 72, 91, 68, 88, 94, 76, 86, 92]
      },
      {
        label: 'GOAL PACE',
        stats: [
          { val: '1,840 kcal', sub: 'Mifflin-St Jeor TDEE', color: project.accent },
          { val: '0.50 kg/wk', sub: '7,700 kcal/kg Model', color: undefined },
          { val: '50% Goal', sub: 'Milestone Roadmap', color: project.secondary }
        ],
        barValues: [90, 82, 74, 68, 62, 56, 51, 47, 43, 38]
      },
      {
        label: 'STREAK XP',
        stats: [
          { val: '14 Days', sub: 'Firestore Streak Engine', color: project.accent },
          { val: '+20 XP / Meal', sub: '+40 XP Full-Day Bonus', color: undefined },
          { val: 'Recharts', sub: 'Adherence & Macros', color: project.secondary }
        ],
        barValues: [45, 65, 70, 82, 78, 90, 88, 95, 92, 100]
      }
    ];
    const current = modes[mode];
    return (
      <div className="mock-canvas">
        <div className="mock-tabs" onClick={(e) => e.stopPropagation()}>
          {modes.map((m, i) => (
            <button
              key={m.label}
              type="button"
              className={`mock-tab${mode === i ? ' active' : ''}`}
              onClick={() => setMode(i)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="mock-metrics">
          {current.stats.map((s) => (
            <div key={s.sub} className="mock-stat">
              <strong style={s.color ? { color: s.color } : undefined}>{s.val}</strong>
              <span>{s.sub}</span>
            </div>
          ))}
        </div>
        <div className="mock-bars" aria-hidden="true">
          {current.barValues.map((h, i) => (
            <span
              key={i}
              style={{
                height: `${h}%`,
                background: `linear-gradient(to top, ${project.accent}33, ${i % 2 === 0 ? project.accent : project.secondary})`
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (project.mockType === 'deepfake') {
    const modes = [
      { label: 'IMAGE', score: '96.4%', flag: 'Grad-CAM Focus' },
      { label: 'VIDEO', score: '94.8%', flag: 'Temporal Seq' },
      { label: 'VOICE', score: '92.1%', flag: 'Wav2Vec2 0–8kHz' }
    ];
    const current = modes[mode];
    return (
      <div className="mock-canvas">
        <div className="mock-tabs" onClick={(e) => e.stopPropagation()}>
          {modes.map((m, i) => (
            <button
              key={m.label}
              type="button"
              className={`mock-tab${mode === i ? ' active' : ''}`}
              onClick={() => setMode(i)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="mock-metrics">
          <div className="mock-stat">
            <strong style={{ color: project.accent }}>{current.score}</strong>
            <span>Confidence</span>
          </div>
          <div className="mock-stat">
            <strong>{current.flag}</strong>
            <span>Explainability</span>
          </div>
          <div className="mock-stat">
            <strong style={{ color: project.secondary }}>FastAPI</strong>
            <span>Dockerized</span>
          </div>
        </div>
        <div className="mock-heatmap" aria-hidden="true">
          <span className="heat-pill" />
        </div>
      </div>
    );
  }

  if (project.mockType === 'convo') {
    return (
      <div className="mock-canvas">
        <div className="mock-video-grid">
          <div className="video-tile" style={{ '--tile-color': project.accent }}>
            <span className="tile-badge">HOST · P2P</span>
            <div className="eq-mini"><i /><i /><i /></div>
          </div>
          <div className="video-tile" style={{ '--tile-color': project.secondary }}>
            <span className="tile-badge">PEER · E2EE</span>
            <div className="eq-mini"><i /><i /><i /></div>
          </div>
        </div>
        <div className="mock-metrics">
          <div className="mock-stat">
            <strong style={{ color: project.accent }}>WebRTC</strong>
            <span>Zero Relay</span>
          </div>
          <div className="mock-stat">
            <strong style={{ color: project.secondary }}>AES-256</strong>
            <span>Insertable</span>
          </div>
          <div className="mock-stat">
            <strong>.webm</strong>
            <span>Local Rec</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockType === 'collab') {
    return (
      <div className="mock-canvas">
        <div className="collab-editor-mock">
          <div className="editor-line">
            <span className="cursor-tag" style={{ background: project.accent }}>Chaman</span>
            <code># Architecture Spec · Yjs CRDT</code>
          </div>
          <div className="editor-line">
            <span className="cursor-tag" style={{ background: project.secondary, color: '#0B0B0C' }}>Editor</span>
            <code>syncState(docVector, socketRoom)</code>
          </div>
        </div>
        <div className="mock-metrics">
          <div className="mock-stat">
            <strong style={{ color: project.accent }}>Yjs CRDT</strong>
            <span>Conflict-Free</span>
          </div>
          <div className="mock-stat">
            <strong style={{ color: project.secondary }}>Socket.IO</strong>
            <span>Live Cursors</span>
          </div>
          <div className="mock-stat">
            <strong>RBAC</strong>
            <span>4 Roles</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mock-canvas">
      <div className="mock-metrics">
        <div className="mock-stat">
          <strong style={{ color: project.accent }}>0–8 kHz</strong>
          <span>Mel-Spec</span>
        </div>
        <div className="mock-stat">
          <strong style={{ color: project.secondary }}>LSTM / Trf</strong>
          <span>Temporal</span>
        </div>
        <div className="mock-stat">
          <strong>TTA</strong>
          <span>Flip Avg</span>
        </div>
      </div>
      <div className="mock-bars" aria-hidden="true">
        {[46, 72, 61, 92, 74, 88, 96, 68, 84, 59].map((h, i) => (
          <span
            key={i}
            style={{
              height: `${h}%`,
              background: `linear-gradient(to top, ${project.accent}33, ${i % 2 === 0 ? project.accent : project.secondary})`
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function WorkSection() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [modalTab, setModalTab] = useState('pipeline');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const visibleProjects = SELECTED_WORK.filter((p) => filter === 'all' || p.categories.includes(filter));
  let gridColCounter = 0;

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-header-flex">
          <div>
            <div className="section-meta">
              <span className="mono-num">02</span>
              <span className="mono-tag">SELECTED WORK</span>
            </div>
            <h2 className="section-display">CRAFTED SYSTEMS</h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter projects">
            {[
              ['all', 'All Systems'],
              ['ai', 'AI / ML'],
              ['realtime', 'Real-Time'],
              ['fullstack', 'Full-Stack']
            ].map(([val, label]) => (
              <button
                key={val}
                type="button"
                role="tab"
                aria-selected={filter === val}
                className={`filter-pill${filter === val ? ' active' : ''}`}
                onClick={() => setFilter(val)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {visibleProjects.map((project) => {
            const isFeatured = Boolean(project.featured && filter === 'all');
            const isOffset = !isFeatured && gridColCounter++ % 2 === 1;

            return (
              <article
                key={project.id}
                className={`work-card cursor-card${isFeatured ? ' featured' : ''}${isOffset ? ' offset-col' : ''}`}
                data-tilt
                style={{ '--card-accent': project.accent, '--card-secondary': project.secondary }}
                onClick={() => {
                  setSelected(project);
                  setModalTab('pipeline');
                }}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(project);
                    setModalTab('pipeline');
                  }
                }}
              >
                <div className="work-visual">
                  <div className="mock-topbar">
                    <span>{project.title.toUpperCase()}</span>
                    <span className="mock-pill" style={{ color: project.accent, borderColor: `${project.accent}55` }}>
                      {project.status}
                    </span>
                  </div>
                  <ProjectMockup project={project} />
                </div>

                <div className="work-card-head">
                  <h3 className="work-title">{project.title}</h3>
                  <span className="work-arrow" aria-hidden="true">↗</span>
                </div>

                <p className="work-outcome">{project.outcome}</p>

                <div className="work-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="work-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="modal-sheet" style={{ '--card-accent': selected.accent }}>
            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Close modal">
              ×
            </button>
            <span className="mono-tag" style={{ color: selected.accent }}>{selected.status}</span>
            <h3 className="modal-title" id="modalTitle">{selected.title}</h3>
            <p>{selected.outcome}</p>

            <div className="modal-tabs">
              {[
                ['pipeline', 'Architecture Flow'],
                ['outcomes', 'Key Outcomes'],
                ['stack', 'Tech Stack']
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`modal-tab-btn${modalTab === id ? ' active' : ''}`}
                  onClick={() => setModalTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            {modalTab === 'pipeline' && (
              <div className="modal-pipeline">
                {selected.pipeline.map((step, i) => (
                  <span key={step} className="pipe-group">
                    <span className="pipe-node" style={{ color: selected.accent, borderColor: `${selected.accent}55` }}>
                      {step}
                    </span>
                    {i < selected.pipeline.length - 1 && <span className="pipe-arrow">→</span>}
                  </span>
                ))}
              </div>
            )}

            {modalTab === 'outcomes' && (
              <ul className="modal-list">
                {selected.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}

            {modalTab === 'stack' && (
              <div className="work-tags" style={{ margin: '1rem 0 1.4rem' }}>
                {selected.tags.map((t) => (
                  <span key={t} className="work-tag" style={{ color: selected.accent, borderColor: `${selected.accent}55` }}>
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className="modal-actions">
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial primary"
                style={{ background: selected.accent, borderColor: selected.accent }}
              >
                GitHub Repository ↗
              </a>
              {selected.liveUrl && (
                <a href={selected.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-editorial">
                  Open Live App ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
