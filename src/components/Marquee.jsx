import { useEffect, useRef } from 'react';

const KEYWORDS = [
  'SNAPATE NUTRITION AI',
  'NEXT.JS 15 & GENKIT',
  'MULTIMODAL DEEPFAKE AI',
  'MERN FULL-STACK',
  'WEBRTC & E2EE',
  'YJS CRDT SYNC',
  'PYTORCH & TRANSFORMERS',
  'FASTAPI & DOCKER',
  'AWS & VERCEL'
];

const BASE_SPEED_PX_PER_SEC = 22;

export default function Marquee() {
  const trackRef = useRef(null);
  const groupRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let offset = 0;
    let currentSpeed = BASE_SPEED_PX_PER_SEC;
    let lastTime = performance.now();
    let rafId = 0;

    const step = (now) => {
      const dt = Math.min(now - lastTime, 48) / 1000;
      lastTime = now;

      const targetSpeed = pausedRef.current ? 0 : BASE_SPEED_PX_PER_SEC;
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;

      const loopWidth = groupRef.current?.offsetWidth || 0;
      if (loopWidth > 0) {
        offset = (offset + currentSpeed * dt) % loopWidth;
        if (trackRef.current) {
          const x = -loopWidth + offset;
          trackRef.current.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="marquee-wrap"
      aria-label="Core capabilities ticker"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      <div className="marquee-track" ref={trackRef}>
        {[0, 1].map((dup) => (
          <div
            className="marquee-group"
            key={dup}
            ref={dup === 0 ? groupRef : undefined}
            aria-hidden={dup === 1}
          >
            {KEYWORDS.map((kw) => (
              <span key={`${dup}-${kw}`} className="marquee-item">
                <span>{kw}</span>
                <span className="star" aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
