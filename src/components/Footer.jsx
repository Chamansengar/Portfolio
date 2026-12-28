import { useEffect, useState } from 'react';

export default function Footer({ onToast, onReplayIntro }) {
  const [clock, setClock] = useState('--:--:-- IST');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(new Date());
        setClock(`${formatted.toUpperCase()} · IST`);
      } catch {
        setClock(new Date().toLocaleTimeString());
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    const email = 'chamansengarng@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      onToast(`Copied ${email}`);
    } catch {
      onToast(email);
    }
  };

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container footer-inner">
        <div className="footer-meta">
          <span className="mono-num">05</span>
          <span className="mono-tag">AVAILABLE FOR AI &amp; FULL-STACK ROLES</span>
        </div>

        <h2 className="footer-display">LET’S WORK TOGETHER</h2>

        <div className="footer-grid">
          <div className="footer-contact">
            <span className="mono-tag">DIRECT EMAIL</span>
            <div className="email-row">
              <a href="mailto:chamansengarng@gmail.com" className="footer-email">
                chamansengarng@gmail.com
              </a>
              <button type="button" className="copy-pill" onClick={copyEmail}>
                Copy
              </button>
            </div>
            <p className="footer-signoff">
              Designed &amp; built in React by Chaman Sengar in Ghaziabad, India — always excited to collaborate on ambitious AI and web engineering problems.
            </p>
          </div>

          <div className="footer-meta-col">
            <div>
              <span className="mono-tag">LOCAL TIME · GHAZIABAD, IN</span>
              <div className="live-clock">{clock}</div>
            </div>

            <div className="footer-socials">
              <a href="https://github.com/Chamansengar" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/chaman-sengar-b96bb3368/" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href="https://snapate.vercel.app/" target="_blank" rel="noopener noreferrer">
                SnapAte Live ↗
              </a>
              <a href="https://deepshield-frontend-vert.vercel.app/" target="_blank" rel="noopener noreferrer">
                Deepfake AI Live ↗
              </a>
              <a href="https://convo-o3sr.onrender.com" target="_blank" rel="noopener noreferrer">
                Convo Live ↗
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="mono-tag">&copy; 2026 CHAMAN SENGAR</span>
          <button type="button" className="mono-tag replay-btn" onClick={onReplayIntro}>
            Replay Burn Intro ↻
          </button>
          <span className="mono-tag">REACT 18 · VITE · EDITORIAL DARK</span>
        </div>
      </div>
    </footer>
  );
}
