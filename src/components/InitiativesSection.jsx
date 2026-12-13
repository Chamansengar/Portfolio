import { useEffect, useState } from 'react';
import { INITIATIVES } from '../data/portfolioData.js';

export default function InitiativesSection() {
  const [repoCount, setRepoCount] = useState(11);

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/Chamansengar')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setRepoCount(data.public_repos);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section" id="initiatives">
      <div className="container">
        <div className="section-header-flex">
          <div>
            <div className="section-meta">
              <span className="mono-num">03</span>
              <span className="mono-tag">INITIATIVES &amp; LABS · {repoCount} PUBLIC REPOS</span>
            </div>
            <h2 className="section-display">EXPERIMENTS &amp; FOUNDATIONS</h2>
          </div>
          <p className="section-lead">
            Computer vision prototypes, algorithmic problem-solving, and lightweight web utilities from GitHub.
          </p>
        </div>

        <div className="initiatives-list">
          {INITIATIVES.map((item) => (
            <article key={item.num} className="initiative-row" style={{ '--row-color': item.color }}>
              <span className="mono-num" style={{ color: item.color }}>{item.num}</span>

              <div className="initiative-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="initiative-meta">
                  {item.tags.map((t) => (
                    <span key={t} className="work-tag">
                      {t}
                    </span>
                  ))}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="initiative-link"
                    style={{ color: item.color }}
                  >
                    Inspect Repo ↗
                  </a>
                </div>
              </div>

              <div className="thumb-strip" aria-hidden="true">
                {item.thumbs.map((th) => (
                  <div key={th.title} className="thumb-card">
                    <span style={{ color: item.color }}>{th.label}</span>
                    <strong>{th.title}</strong>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
