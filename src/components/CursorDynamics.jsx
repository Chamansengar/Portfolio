import { useEffect, useRef } from 'react';

export default function CursorDynamics({ theme }) {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);
  const ringRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const pointer = { x: w / 2, y: h / 2, active: false };
    const spot = { x: w / 2, y: h / 2 };
    const ring = { x: w / 2, y: h / 2, scale: 1, targetScale: 1 };

    const count = Math.min(44, Math.max(22, Math.floor((w * h) / 36000)));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.5 + 0.9
    }));

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    let activeCard = null;
    const resetCard = (el) => {
      if (!el) return;
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '50%');
      if (el.dataset.tilt !== undefined) {
        el.style.transform = '';
      }
    };

    const onMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (spotlightRef.current) spotlightRef.current.style.opacity = '1';
      if (ringRef.current) ringRef.current.style.opacity = '1';

      const interactive = e.target.closest('a, button, .work-card, .principle-card, .voice-card');
      ring.targetScale = interactive ? 1.65 : 1;

      const card = e.target.closest('.cursor-card');
      if (activeCard && activeCard !== card) resetCard(activeCard);
      activeCard = card;

      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x.toFixed(1)}px`);
        card.style.setProperty('--my', `${y.toFixed(1)}px`);

        if (card.dataset.tilt !== undefined) {
          const rx = (y / rect.height - 0.5) * -4;
          const ry = (x / rect.width - 0.5) * 4;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        }
      }
    };

    const onMouseLeave = () => {
      pointer.active = false;
      if (spotlightRef.current) spotlightRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (activeCard) {
        resetCard(activeCard);
        activeCard = null;
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    let rafId = 0;
    const render = () => {
      // Smooth damped cursor spotlight & trailing ring
      spot.x += (pointer.x - spot.x) * 0.08;
      spot.y += (pointer.y - spot.y) * 0.08;
      ring.x += (pointer.x - ring.x) * 0.16;
      ring.y += (pointer.y - ring.y) * 0.16;
      ring.scale += (ring.targetScale - ring.scale) * 0.14;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${(spot.x - 230).toFixed(1)}px, ${(spot.y - 230).toFixed(1)}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${(ring.x - 14).toFixed(1)}px, ${(ring.y - 14).toFixed(1)}px, 0) scale(${ring.scale.toFixed(2)})`;
      }

      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        const primary = themeRef.current?.primary || '#F59E0B';
        const secondary = themeRef.current?.secondary || '#FB7185';

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = primary;
          ctx.globalAlpha = 0.24;
          ctx.fill();

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 175) {
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = secondary;
              ctx.globalAlpha = (1 - dist / 175) * 0.32;
              ctx.lineWidth = 1;
              ctx.stroke();

              // Gentle subtle pull toward cursor
              n.x += dx * 0.0025;
              n.y += dy * 0.0025;
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <>
      <canvas className="ambient-particles" ref={canvasRef} aria-hidden="true" />
      <div className="cursor-spotlight" ref={spotlightRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
