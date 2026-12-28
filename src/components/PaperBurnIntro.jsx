import { useEffect, useRef } from 'react';

function hash1D(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function smoothNoise(x) {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash1D(i) * (1 - u) + hash1D(i + 1) * u;
}

function burnOffset(s, t) {
  return (
    (smoothNoise(s * 5.2 + 1.3) - 0.5) * 0.115 +
    (smoothNoise(s * 12.8 - 2.7) - 0.5) * 0.052 +
    (smoothNoise(s * 28.0 + 4.1) - 0.5) * 0.022 +
    Math.sin(t * 7.5 + s * 14.0) * 0.0055
  );
}

function createParchmentCanvas(width, height, dpr) {
  const off = document.createElement('canvas');
  off.width = Math.max(1, Math.floor(width * dpr));
  off.height = Math.max(1, Math.floor(height * dpr));
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Warm antique handmade parchment base gradient
  const baseGrad = ctx.createLinearGradient(0, height, width, 0);
  baseGrad.addColorStop(0, '#DAC8AD');
  baseGrad.addColorStop(0.5, '#EFE5D1');
  baseGrad.addColorStop(1, '#E2D2B8');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle organic paper clouding
  for (let i = 0; i < 18; i++) {
    const cx = hash1D(i * 3.1) * width;
    const cy = hash1D(i * 7.7) * height;
    const r = Math.max(width, height) * (0.16 + hash1D(i * 11.3) * 0.2);
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    const shade = i % 2 === 0 ? 'rgba(130, 96, 58, 0.065)' : 'rgba(255, 250, 238, 0.08)';
    rg.addColorStop(0, shade);
    rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, width, height);
  }

  // Fine cotton fibers
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 420; i++) {
    const x = hash1D(i * 5.9 + 1) * width;
    const y = hash1D(i * 2.3 + 4) * height;
    const len = 6 + hash1D(i * 8.1) * 18;
    const ang = hash1D(i * 4.7) * Math.PI * 2;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(92, 66, 38, 0.08)' : 'rgba(255, 252, 245, 0.14)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }

  // Subtle editorial border frame on the paper
  const pad = Math.min(width, height) * 0.045;
  ctx.strokeStyle = 'rgba(72, 48, 28, 0.22)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  // Subtle faint editorial title printed on the paper (burns away with it)
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(54, 34, 18, 0.20)';
  ctx.font = `700 ${Math.max(12, Math.min(18, width * 0.015))}px "JetBrains Mono", monospace`;
  ctx.fillText('PORTFOLIO · EDITION 2026', width / 2, height / 2 - 22);
  ctx.fillStyle = 'rgba(42, 27, 14, 0.34)';
  ctx.font = `800 ${Math.max(36, Math.min(92, width * 0.075))}px "Barlow Condensed", sans-serif`;
  ctx.fillText('CHAMAN SENGAR', width / 2, height / 2 + 24);
  ctx.restore();

  // Soft edge vignette
  const vig = ctx.createRadialGradient(
    width / 2,
    height / 2,
    Math.min(width, height) * 0.28,
    width / 2,
    height / 2,
    Math.max(width, height) * 0.78
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(48, 28, 14, 0.24)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  return off;
}

export default function PaperBurnIntro({ onComplete }) {
  const canvasRef = useRef(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onComplete?.();
      return undefined;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let parchment = createParchmentCanvas(width, height, dpr);

    // Scratch buffer where we composite the unburned paper + scorched edge + cut hole
    const workCanvas = document.createElement('canvas');
    const workCtx = workCanvas.getContext('2d');

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      workCanvas.width = canvas.width;
      workCanvas.height = canvas.height;
      workCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      parchment = createParchmentCanvas(width, height, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const flames = [];
    const embers = [];
    const ashes = [];
    const smoke = [];
    const DURATION_MS = 3600;
    const startTime = performance.now();
    let lastTime = startTime;
    let rafId = 0;

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      onComplete?.();
    };

    const easeBurn = (t) => {
      const quad = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      return quad * 0.55 + t * 0.45;
    };

    const SAMPLES = 96;

    const buildRidgePoints = (progress, elapsedSec) => {
      const diagLen = Math.hypot(width, height);
      // Unit vector from bottom-left (0, H) -> upper-right (W, 0)
      const dx = width / diagLen;
      const dy = -height / diagLen;
      // Unit perpendicular vector (top-left -> bottom-right)
      const nx = height / diagLen;
      const ny = width / diagLen;

      const cx = progress * width;
      const cy = height - progress * height;

      const pts = [];
      for (let i = 0; i <= SAMPLES; i++) {
        const s = -1.15 + (i / SAMPLES) * 2.3;
        const jag = burnOffset(s, elapsedSec) * diagLen;
        pts.push({
          x: cx + nx * (s * diagLen * 0.72) + dx * jag,
          y: cy + ny * (s * diagLen * 0.72) + dy * jag
        });
      }
      return { pts, dx, dy, diagLen };
    };

    const traceRidge = (targetCtx, pts) => {
      targetCtx.beginPath();
      targetCtx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        targetCtx.lineTo(pts[i].x, pts[i].y);
      }
    };

    const draw = (now) => {
      if (doneRef.current) return;

      const elapsed = now - startTime;
      const dt = Math.min(now - lastTime, 50) / 1000;
      lastTime = now;

      const rawT = Math.min(elapsed / DURATION_MS, 1);
      const progress = -0.06 + easeBurn(rawT) * 1.24;
      const { pts, dx, dy, diagLen } = buildRidgePoints(progress, elapsed / 1000);

      // 1) Draw intact parchment onto workCanvas
      if (workCtx) {
        workCtx.globalCompositeOperation = 'source-over';
        workCtx.clearRect(0, 0, width, height);
        workCtx.drawImage(parchment, 0, 0, width, height);

        // 2) Paint scorched sepia & charred carbon rims strictly onto the paper sheet
        workCtx.globalCompositeOperation = 'source-atop';
        workCtx.lineCap = 'round';
        workCtx.lineJoin = 'round';

        traceRidge(workCtx, pts);
        workCtx.strokeStyle = 'rgba(132, 74, 28, 0.34)';
        workCtx.lineWidth = Math.max(64, diagLen * 0.085);
        workCtx.stroke();

        traceRidge(workCtx, pts);
        workCtx.strokeStyle = 'rgba(72, 32, 12, 0.62)';
        workCtx.lineWidth = Math.max(36, diagLen * 0.044);
        workCtx.stroke();

        traceRidge(workCtx, pts);
        workCtx.strokeStyle = 'rgba(20, 10, 6, 0.96)';
        workCtx.lineWidth = Math.max(18, diagLen * 0.02);
        workCtx.stroke();

        // 3) Punch out the burned area behind the ridge (bottom-left -> ridge)
        workCtx.globalCompositeOperation = 'destination-out';
        workCtx.beginPath();
        workCtx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          workCtx.lineTo(pts[i].x, pts[i].y);
        }
        const far = diagLen * 2.2;
        workCtx.lineTo(pts[pts.length - 1].x - dx * far, pts[pts.length - 1].y - dy * far);
        workCtx.lineTo(pts[0].x - dx * far, pts[0].y - dy * far);
        workCtx.closePath();
        workCtx.fillStyle = '#000';
        workCtx.fill();
      }

      // 4) Blit burned paper sheet onto main transparent canvas
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(workCanvas, 0, 0, width, height);

      // 5) Draw organic smoldering ember seam (no sharp cartoon spikes)
      const tSec = elapsed / 1000;
      const visiblePts = pts.filter((p) => p.x >= -36 && p.x <= width + 36 && p.y >= -36 && p.y <= height + 36);

      if (rawT < 0.985) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        traceRidge(ctx, pts);
        ctx.shadowColor = 'rgba(255, 78, 12, 0.9)';
        ctx.shadowBlur = 24;
        ctx.strokeStyle = 'rgba(218, 62, 10, 0.72)';
        ctx.lineWidth = 8.5;
        ctx.stroke();

        traceRidge(ctx, pts);
        ctx.shadowColor = 'rgba(255, 178, 46, 0.85)';
        ctx.shadowBlur = 10;
        ctx.strokeStyle = 'rgba(255, 168, 42, 0.88)';
        ctx.lineWidth = 3.2;
        ctx.stroke();

        traceRidge(ctx, pts);
        ctx.shadowBlur = 4;
        ctx.strokeStyle = 'rgba(255, 238, 190, 0.82)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // 5b) Spawn turbulent volumetric fire puffs clustered at drifting hot spots
      if (rawT < 0.94 && visiblePts.length > 0) {
        const spawnCount = Math.min(28, Math.max(12, Math.floor(visiblePts.length * 0.42)));
        for (let k = 0; k < spawnCount; k++) {
          const idx = Math.floor(Math.random() * visiblePts.length);
          const pick = visiblePts[idx];
          // Cluster flames naturally into hotter & cooler pockets along the edge
          const hotSpot = smoothNoise(idx * 0.24 - tSec * 2.1);
          if (hotSpot < 0.28 && Math.random() < 0.65) continue;

          const intensity = 0.45 + hotSpot * 0.95;
          flames.push({
            x: pick.x + (Math.random() - 0.5) * 8,
            y: pick.y + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.35) * 28 + 12,
            vy: -(48 + Math.random() * 88) * intensity,
            life: 0,
            maxLife: (0.24 + Math.random() * 0.36) * (0.75 + hotSpot * 0.55),
            r: (7 + Math.random() * 14) * intensity,
            phase: Math.random() * Math.PI * 2,
            turbulence: 22 + Math.random() * 38
          });
        }
      }

      // Render volumetric blackbody fire puffs with additive blending
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = flames.length - 1; i >= 0; i--) {
        const f = flames[i];
        f.life += dt;
        if (f.life >= f.maxLife) {
          flames.splice(i, 1);
          continue;
        }
        const p = f.life / f.maxLife;
        // Turbulent curl sway mimicking buoyant rising gas
        const sway = Math.sin(f.phase + tSec * 13 + p * 7.0) * f.turbulence * p;
        f.x += (f.vx + sway) * dt;
        f.y += f.vy * (0.7 + (1 - p) * 0.5) * dt;

        // Expand slightly on ignition, then taper smoothly at the flame tip
        const sizeCurve = p < 0.22 ? 0.7 + (p / 0.22) * 0.48 : 1.18 * (1 - (p - 0.22) / 0.85);
        const radius = Math.max(1.5, f.r * sizeCurve);

        let r, g, b, alpha;
        if (p < 0.22) {
          // Incandescent cream-yellow core
          const u = p / 0.22;
          r = 255;
          g = Math.round(244 - u * 44);
          b = Math.round(205 - u * 135);
          alpha = 0.28 * (1 - u * 0.15);
        } else if (p < 0.58) {
          // Rich amber-orange body
          const u = (p - 0.22) / 0.36;
          r = Math.round(255 - u * 18);
          g = Math.round(200 - u * 118);
          b = Math.round(70 - u * 58);
          alpha = 0.24 * (1 - u * 0.25);
        } else {
          // Cooling deep ember-red flame tip
          const u = (p - 0.58) / 0.42;
          r = Math.round(237 - u * 110);
          g = Math.round(82 - u * 64);
          b = Math.round(12 - u * 8);
          alpha = 0.18 * (1 - u);
        }

        const fg = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, radius);
        fg.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`);
        fg.addColorStop(0.42, `rgba(${r}, ${Math.max(0, g - 28)}, ${Math.max(0, b - 10)}, ${(alpha * 0.55).toFixed(3)})`);
        fg.addColorStop(1, `rgba(${Math.max(80, r - 80)}, 14, 0, 0)`);
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(f.x, f.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 6) Spawn smoke wisps, charred fluttering fire ashes & rising ember sparks
      if (rawT < 0.93 && visiblePts.length > 0) {
        for (let k = 0; k < 5; k++) {
          const pick = visiblePts[Math.floor(Math.random() * visiblePts.length)];
          embers.push({
            x: pick.x,
            y: pick.y,
            vx: 16 + Math.random() * 38,
            vy: -(32 + Math.random() * 72),
            life: 0,
            maxLife: 0.5 + Math.random() * 0.8,
            r: 1.2 + Math.random() * 2.4,
            color: Math.random() > 0.38 ? '255, 198, 72' : '255, 98, 22'
          });
        }

        // Charred irregular paper ash flakes
        for (let k = 0; k < 3; k++) {
          const pick = visiblePts[Math.floor(Math.random() * visiblePts.length)];
          const isGlowing = Math.random() < 0.3;
          ashes.push({
            x: pick.x + (Math.random() - 0.5) * 14,
            y: pick.y + (Math.random() - 0.5) * 10,
            vx: 10 + Math.random() * 36,
            vy: -(22 + Math.random() * 58),
            life: 0,
            maxLife: 0.9 + Math.random() * 1.25,
            size: 2.8 + Math.random() * 5.2,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 5.5,
            flipPhase: Math.random() * Math.PI * 2,
            flipSpeed: 4 + Math.random() * 6,
            glow: isGlowing,
            shade: 26 + Math.floor(Math.random() * 36)
          });
        }

        // Subtle drifting smoke wisps
        if (Math.random() < 0.65) {
          const pick = visiblePts[Math.floor(Math.random() * visiblePts.length)];
          smoke.push({
            x: pick.x,
            y: pick.y - 6,
            vx: 8 + Math.random() * 18,
            vy: -(18 + Math.random() * 28),
            life: 0,
            maxLife: 0.9 + Math.random() * 0.9,
            r: 16 + Math.random() * 24
          });
        }
      }

      // Render subtle smoke puffs
      for (let i = smoke.length - 1; i >= 0; i--) {
        const sm = smoke[i];
        sm.life += dt;
        if (sm.life >= sm.maxLife) {
          smoke.splice(i, 1);
          continue;
        }
        sm.x += sm.vx * dt;
        sm.y += sm.vy * dt;
        const p = sm.life / sm.maxLife;
        const radius = sm.r * (0.8 + p * 1.5);
        const alpha = (1 - p) * 0.14;
        const sg = ctx.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, radius);
        sg.addColorStop(0, `rgba(42, 30, 22, ${alpha.toFixed(3)})`);
        sg.addColorStop(1, 'rgba(42, 30, 22, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render fluttering charred fire ashes
      for (let i = ashes.length - 1; i >= 0; i--) {
        const ash = ashes[i];
        ash.life += dt;
        if (ash.life >= ash.maxLife) {
          ashes.splice(i, 1);
          continue;
        }
        const p = ash.life / ash.maxLife;
        ash.x += (ash.vx + Math.sin(ash.life * 7.5 + i) * 24) * dt;
        ash.y += (ash.vy * (1 - p * 0.55) + p * 14) * dt;
        ash.rot += ash.vRot * dt;
        ash.flipPhase += ash.flipSpeed * dt;

        const alpha = (1 - p) * 0.9;
        const flip = Math.cos(ash.flipPhase);
        const s = ash.size;

        ctx.save();
        ctx.translate(ash.x, ash.y);
        ctx.rotate(ash.rot);
        ctx.scale(Math.max(0.22, Math.abs(flip)), 1);

        ctx.beginPath();
        ctx.moveTo(-s * 0.9, -s * 0.35);
        ctx.lineTo(s * 0.25, -s * 0.7);
        ctx.lineTo(s * 0.95, s * 0.1);
        ctx.lineTo(s * 0.2, s * 0.68);
        ctx.lineTo(-s * 0.7, s * 0.4);
        ctx.closePath();

        ctx.fillStyle = `rgba(${ash.shade}, ${Math.max(16, ash.shade - 8)}, ${Math.max(12, ash.shade - 12)}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (ash.glow && p < 0.65) {
          ctx.strokeStyle = `rgba(255, 118, 28, ${((0.65 - p) * 1.1).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Render glowing ember sparks
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.life += dt;
        if (e.life >= e.maxLife) {
          embers.splice(i, 1);
          continue;
        }
        e.x += (e.vx + Math.sin(e.life * 10 + i) * 18) * dt;
        e.y += e.vy * dt;
        const a = 1 - e.life / e.maxLife;

        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * (0.4 + 0.6 * a), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${e.color}, ${(a * 0.95).toFixed(3)})`;
        ctx.shadowColor = `rgba(${e.color}, 0.85)`;
        ctx.shadowBlur = 10;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      if (rawT < 1 || flames.length > 0 || embers.length > 0 || ashes.length > 0 || smoke.length > 0) {
        rafId = requestAnimationFrame(draw);
      } else {
        finish();
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [onComplete]);

  return (
    <div className="paper-burn-overlay" aria-hidden="true">
      <canvas ref={canvasRef} className="paper-burn-canvas" />
      <button
        type="button"
        className="paper-skip-btn"
        onClick={() => {
          doneRef.current = true;
          onComplete?.();
        }}
      >
        Skip ↗
      </button>
    </div>
  );
}
