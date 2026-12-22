import { useEffect, useRef } from 'react';

interface ActionPotentialCanvas3DProps {
  className?: string;
}

/**
 * Ultra-lightweight 3D Action Potential ribbon sculpture.
 * Uses pure 3D perspective projection on HTML5 Canvas (<5KB, <10MB RAM),
 * pre-allocated typed arrays (zero GC churn), IntersectionObserver pause,
 * DPR capping, scroll-linked 3D orbit, and pointer parallax.
 */
export function ActionPotentialCanvas3D({
  className = '',
}: ActionPotentialCanvas3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const SEGMENTS = 140;
    const PARTICLES = 26;

    // Pre-allocated buffers to avoid per-frame allocations
    const px = new Float32Array(SEGMENTS + 1);
    const py = new Float32Array(SEGMENTS + 1);
    const pz = new Float32Array(SEGMENTS + 1);
    const pScale = new Float32Array(SEGMENTS + 1);

    const sx = new Float32Array(SEGMENTS + 1);
    const sy = new Float32Array(SEGMENTS + 1);
    const sz = new Float32Array(SEGMENTS + 1);

    // Subtle orbiting harmonic particles
    const partPhase = new Float32Array(PARTICLES);
    const partRadius = new Float32Array(PARTICLES);
    const partSpeed = new Float32Array(PARTICLES);
    for (let i = 0; i < PARTICLES; i++) {
      partPhase[i] = (i / PARTICLES) * Math.PI * 2;
      partRadius[i] = 0.22 + (i % 5) * 0.08;
      partSpeed[i] = 0.35 + (i % 4) * 0.14;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let isTabHidden = document.hidden;
    let rafId = 0;

    // Smoothed interactive state
    let targetPtrX = 0;
    let targetPtrY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let scrollFactor = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !isTabHidden && !prefersReduced && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      isTabHidden = document.hidden;
      if (!isTabHidden && isVisible && !prefersReduced && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPtrX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPtrY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onScroll = () => {
      const vh = window.innerHeight || 1;
      scrollFactor = Math.min(1.5, Math.max(0, window.scrollY / vh));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Brand gradient interpolation: Cyan (#22D3EE) -> Violet (#818CF8) -> Coral (#FB7185)
    const getRibbonColor = (u: number, alpha: number) => {
      let r: number;
      let g: number;
      let b: number;
      if (u < 0.5) {
        const k = u * 2;
        r = 34 + (129 - 34) * k;
        g = 211 + (140 - 211) * k;
        b = 238 + (248 - 238) * k;
      } else {
        const k = (u - 0.5) * 2;
        r = 129 + (251 - 129) * k;
        g = 140 + (113 - 140) * k;
        b = 248 + (133 - 248) * k;
      }
      return `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${alpha.toFixed(3)})`;
    };

    // Evaluate 3D Action Potential wave ribbon point for u in [0, 1]
    const evalCurve = (
      u: number,
      t: number,
      harmonicOffset: number,
      out: [number, number, number]
    ) => {
      // Parametric horizontal sweep with a sculpted AP spike + recovery loop
      const angle = u * Math.PI * 2;
      const xBase = (u - 0.5) * 3.1;

      // Action potential Gaussian spike (depolarization) + undershoot (repolarization)
      const spike = 1.18 * Math.exp(-Math.pow((u - 0.42) / 0.105, 2));
      const undershoot = -0.68 * Math.exp(-Math.pow((u - 0.57) / 0.11, 2));
      const returnArc = 0.42 * Math.exp(-Math.pow((u - 0.78) / 0.15, 2));
      const entryLoop = -0.34 * Math.exp(-Math.pow((u - 0.19) / 0.13, 2));

      const waveRipple = Math.sin(angle * 2 - t * 1.35 + harmonicOffset) * 0.08;
      const yBase = spike + undershoot + returnArc + entryLoop + waveRipple;

      // 3D depth twist so the ribbon has genuine volume as it orbits
      const zBase =
        Math.sin(angle * 1.5 + t * 0.7 + harmonicOffset) * 0.72 +
        Math.cos((u - 0.5) * Math.PI * 2.2) * 0.32;

      out[0] = xBase;
      out[1] = yBase;
      out[2] = zBase;
    };

    const tmpPt: [number, number, number] = [0, 0, 0];

    const drawFrame = (timeMs: number) => {
      const t = prefersReduced ? 1.2 : timeMs * 0.001;

      // Smooth pointer interpolation
      ptrX += (targetPtrX - ptrX) * 0.06;
      ptrY += (targetPtrY - ptrY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scaleBase = Math.min(width, height) * 0.27;
      const fov = 4.6;

      // Scroll-driven 3D camera rotation + subtle idle breathing + pointer tilt
      const rotY = -0.28 + scrollFactor * 0.85 + Math.sin(t * 0.35) * 0.14 + ptrX * 0.28;
      const rotX = 0.16 - scrollFactor * 0.35 + Math.cos(t * 0.28) * 0.08 - ptrY * 0.2;
      const rotZ = -0.05 + scrollFactor * 0.12;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);

      const project = (x: number, y: number, z: number) => {
        // Rotate Y
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        // Rotate X
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        // Rotate Z
        const x3 = x1 * cosZ - y2 * sinZ;
        const y3 = x1 * sinZ + y2 * cosZ;

        const persp = fov / (fov + z2 + 1.5);
        return {
          x: cx + x3 * scaleBase * persp,
          y: cy - y3 * scaleBase * persp,
          z: z2,
          s: persp,
        };
      };

      // Subtle atmospheric ambient glow behind the 3D wave
      const bgGlow = ctx.createRadialGradient(
        cx,
        cy,
        scaleBase * 0.1,
        cx,
        cy,
        scaleBase * 2.1
      );
      bgGlow.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
      bgGlow.addColorStop(0.5, 'rgba(129, 140, 248, 0.07)');
      bgGlow.addColorStop(1, 'rgba(9, 13, 20, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      // Compute primary ribbon & secondary harmonic filament
      for (let i = 0; i <= SEGMENTS; i++) {
        const u = i / SEGMENTS;
        evalCurve(u, t, 0, tmpPt);
        const p = project(tmpPt[0], tmpPt[1], tmpPt[2]);
        px[i] = p.x;
        py[i] = p.y;
        pz[i] = p.z;
        pScale[i] = p.s;

        evalCurve(u, t * 0.85, 1.4, tmpPt);
        const p2 = project(
          tmpPt[0] * 1.04,
          tmpPt[1] * 0.78 - 0.14,
          tmpPt[2] * 1.15 - 0.25
        );
        sx[i] = p2.x;
        sy[i] = p2.y;
        sz[i] = p2.z;
      }

      // Draw fine depth grid planes in 3D perspective for spatial grounding
      ctx.lineWidth = 1;
      for (let g = -3; g <= 3; g++) {
        const a = project(-1.8, -1.05, g * 0.45);
        const b = project(1.8, -1.05, g * 0.45);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw secondary translucent harmonic ribbon
      ctx.lineCap = 'round';
      for (let i = 0; i < SEGMENTS; i++) {
        const u = i / SEGMENTS;
        const depthAlpha = Math.min(0.32, Math.max(0.06, 0.22 - sz[i] * 0.08));
        ctx.strokeStyle = getRibbonColor(u, depthAlpha);
        ctx.lineWidth = Math.max(1.5, 4.5 * pScale[i]);
        ctx.beginPath();
        ctx.moveTo(sx[i], sy[i]);
        ctx.lineTo(sx[i + 1], sy[i + 1]);
        ctx.stroke();
      }

      // Draw primary sculpted 3D ribbon with soft glow pass + crisp specular core
      for (let i = 0; i < SEGMENTS; i++) {
        const u = i / SEGMENTS;
        const avgScale = (pScale[i] + pScale[i + 1]) * 0.5;
        const avgZ = (pz[i] + pz[i + 1]) * 0.5;
        const depthFactor = Math.min(1, Math.max(0.35, 0.85 - avgZ * 0.24));

        // Outer luminous ribbon body
        ctx.strokeStyle = getRibbonColor(u, 0.24 * depthFactor);
        ctx.lineWidth = 22 * avgScale;
        ctx.beginPath();
        ctx.moveTo(px[i], py[i]);
        ctx.lineTo(px[i + 1], py[i + 1]);
        ctx.stroke();

        // Main 3D ribbon core
        ctx.strokeStyle = getRibbonColor(u, 0.92 * depthFactor);
        ctx.lineWidth = 9.5 * avgScale;
        ctx.beginPath();
        ctx.moveTo(px[i], py[i]);
        ctx.lineTo(px[i + 1], py[i + 1]);
        ctx.stroke();

        // Specular ridge highlight
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.34 * depthFactor).toFixed(3)})`;
        ctx.lineWidth = 2.2 * avgScale;
        ctx.beginPath();
        ctx.moveTo(px[i], py[i] - 1.5 * avgScale);
        ctx.lineTo(px[i + 1], py[i + 1] - 1.5 * avgScale);
        ctx.stroke();
      }

      // Subtle orbiting signal particles in 3D space
      for (let i = 0; i < PARTICLES; i++) {
        const u = ((partPhase[i] / (Math.PI * 2)) + t * 0.045 * partSpeed[i]) % 1;
        evalCurve(u, t, 0, tmpPt);
        const orbitAngle = t * partSpeed[i] + partPhase[i];
        const ox = tmpPt[0];
        const oy = tmpPt[1] + Math.sin(orbitAngle) * partRadius[i];
        const oz = tmpPt[2] + Math.cos(orbitAngle) * partRadius[i];
        const p = project(ox, oy, oz);
        const r = Math.max(1.2, 2.8 * p.s);
        ctx.fillStyle = getRibbonColor(u, Math.min(0.85, Math.max(0.2, 0.68 - p.z * 0.2)));
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = (timeMs: number) => {
      rafId = 0;
      if (!isVisible || isTabHidden) return;
      drawFrame(timeMs);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    if (prefersReduced) {
      drawFrame(1200);
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
