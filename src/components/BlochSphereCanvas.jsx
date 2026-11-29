import React, { useEffect, useRef } from 'react';

/**
 * Interactive 3D-Projected Bloch Sphere Canvas
 * Supports smooth pointer orbit drag, animated statevector interpolation,
 * equatorial projection drop-lines, and mixed-state purity visualization (r < 1).
 */
export default function BlochSphereCanvas({
  x = 0,
  y = 0,
  z = 1,
  size = 270,
  interactive = true,
  compact = false,
  theme = 'ivory',
}) {
  const canvasRef = useRef(null);
  const cameraRef = useRef({ yaw: -0.58, pitch: 0.36 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const animRef = useRef({ cx: x, cy: y, cz: z, rafId: null });
  const targetRef = useRef({ x, y, z });
  const drawFnRef = useRef(null);

  useEffect(() => {
    targetRef.current = { x, y, z };
  }, [x, y, z]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const styles = getComputedStyle(document.documentElement);
    const palette = {
      bg: styles.getPropertyValue('--canvas-sphere-bg').trim() || '#f8f6f0',
      line: styles.getPropertyValue('--canvas-line').trim() || 'rgba(23,22,20,0.22)',
      lineFaint: styles.getPropertyValue('--canvas-line-faint').trim() || 'rgba(23,22,20,0.09)',
      ink: styles.getPropertyValue('--canvas-ink').trim() || '#171614',
      muted: styles.getPropertyValue('--canvas-muted').trim() || '#6c675d',
      vector: styles.getPropertyValue('--canvas-vector').trim() || '#b83a26',
      accent: styles.getPropertyValue('--canvas-accent').trim() || '#1d4e7a',
    };

    const center = size / 2;
    const R = size * (compact ? 0.35 : 0.36);

    // Map physics coordinates (bx, by, bz) -> 3D screen space
    // Standard physics convention: +Z up, +X toward viewer-left, +Y toward viewer-right
    function project(bx, by, bz) {
      const { yaw, pitch } = cameraRef.current;
      // Rotate around Z axis by yaw
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      // Camera looks roughly along (-X, -Y)
      const rx = by * cosY - bx * sinY;
      const ry = bx * cosY + by * sinY;
      const rz = bz;

      // Tilt by pitch around screen horizontal axis
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const sy = rz * cosP - ry * sinP;
      const depth = rz * sinP + ry * cosP;

      return {
        px: center + rx * R,
        py: center - sy * R,
        depth,
      };
    }

    function drawGreatCircle(fn, steps = 96) {
      for (let i = 0; i < steps; i++) {
        const t0 = (i / steps) * Math.PI * 2;
        const t1 = ((i + 1) / steps) * Math.PI * 2;
        const p0 = project(...fn(t0));
        const p1 = project(...fn(t1));
        const avgDepth = (p0.depth + p1.depth) * 0.5;

        ctx.beginPath();
        ctx.moveTo(p0.px, p0.py);
        ctx.lineTo(p1.px, p1.py);
        if (avgDepth >= 0) {
          ctx.strokeStyle = palette.line;
          ctx.lineWidth = 1;
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = palette.lineFaint;
          ctx.lineWidth = 0.9;
          ctx.setLineDash([2.5, 3]);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    function drawFrame() {
      // Smoothly interpolate toward target Bloch vector
      const a = animRef.current;
      const t = targetRef.current;
      const lerp = 0.22;
      a.cx += (t.x - a.cx) * lerp;
      a.cy += (t.y - a.cy) * lerp;
      a.cz += (t.z - a.cz) * lerp;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      // Subtle shaded sphere interior
      const grad = ctx.createRadialGradient(
        center - R * 0.28,
        center - R * 0.28,
        R * 0.08,
        center,
        center,
        R
      );
      if (theme === 'slate') {
        grad.addColorStop(0, 'rgba(255,255,255,0.05)');
        grad.addColorStop(1, 'rgba(0,0,0,0.16)');
      } else {
        grad.addColorStop(0, 'rgba(255,255,255,0.68)');
        grad.addColorStop(1, 'rgba(23,22,20,0.045)');
      }

      ctx.beginPath();
      ctx.arc(center, center, R, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Great circles: Equator (XY), Prime Meridian (XZ), YZ Meridian
      drawGreatCircle((u) => [Math.cos(u), Math.sin(u), 0]);
      drawGreatCircle((u) => [Math.cos(u), 0, Math.sin(u)]);
      if (!compact) {
        drawGreatCircle((u) => [0, Math.cos(u), Math.sin(u)]);
      }

      // Outer rim
      ctx.beginPath();
      ctx.arc(center, center, R, 0, Math.PI * 2);
      ctx.strokeStyle = palette.line;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Axes
      const origin = project(0, 0, 0);
      const axes = [
        { from: [-1, 0, 0], to: [1, 0, 0], posLabel: '|+⟩', negLabel: '|−⟩' },
        { from: [0, -1, 0], to: [0, 1, 0], posLabel: '|i⟩', negLabel: '|−i⟩' },
        { from: [0, 0, -1], to: [0, 0, 1], posLabel: '|0⟩', negLabel: '|1⟩' },
      ];

      ctx.lineWidth = 0.95;
      ctx.strokeStyle = palette.lineFaint;
      for (const ax of axes) {
        const pFrom = project(...ax.from);
        const pTo = project(...ax.to);
        ctx.beginPath();
        ctx.moveTo(pFrom.px, pFrom.py);
        ctx.lineTo(pTo.px, pTo.py);
        ctx.stroke();
      }

      // Cardinal Labels
      const fontSize = compact ? 10 : 11.5;
      ctx.font = `500 ${fontSize}px "IBM Plex Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const labels = compact
        ? [
            { pos: [0, 0, 1.18], text: '|0⟩', primary: true },
            { pos: [0, 0, -1.18], text: '|1⟩', primary: true },
            { pos: [1.2, 0, 0], text: 'X', primary: false },
            { pos: [0, 1.2, 0], text: 'Y', primary: false },
          ]
        : [
            { pos: [0, 0, 1.17], text: '|0⟩', primary: true },
            { pos: [0, 0, -1.17], text: '|1⟩', primary: true },
            { pos: [1.19, 0, 0], text: '|+⟩', primary: false },
            { pos: [-1.19, 0, 0], text: '|−⟩', primary: false },
            { pos: [0, 1.19, 0], text: '|i⟩', primary: false },
            { pos: [0, -1.19, 0], text: '|−i⟩', primary: false },
          ];

      for (const lbl of labels) {
        const p = project(...lbl.pos);
        ctx.fillStyle = lbl.primary ? palette.ink : palette.muted;
        ctx.fillText(lbl.text, p.px, p.py);
      }

      // Equatorial Projection Lines for Statevector
      const tip = project(a.cx, a.cy, a.cz);
      const eq = project(a.cx, a.cy, 0);
      const radius = Math.hypot(a.cx, a.cy, a.cz);

      if (radius > 0.04) {
        ctx.save();
        ctx.strokeStyle = palette.accent;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(origin.px, origin.py);
        ctx.lineTo(eq.px, eq.py);
        ctx.lineTo(tip.px, tip.py);
        ctx.stroke();
        ctx.restore();
      }

      // Origin dot
      ctx.beginPath();
      ctx.arc(origin.px, origin.py, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = palette.ink;
      ctx.fill();

      // Statevector Arrow (or center mixed-state indicator if entangled/maximally mixed)
      if (radius < 0.04) {
        ctx.beginPath();
        ctx.arc(origin.px, origin.py, compact ? 5 : 6.5, 0, Math.PI * 2);
        ctx.strokeStyle = palette.vector;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(origin.px, origin.py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = palette.vector;
        ctx.fill();
      } else {
        // Shaft
        ctx.beginPath();
        ctx.moveTo(origin.px, origin.py);
        ctx.lineTo(tip.px, tip.py);
        ctx.strokeStyle = palette.vector;
        ctx.lineWidth = compact ? 2.1 : 2.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Arrowhead
        const dx = tip.px - origin.px;
        const dy = tip.py - origin.py;
        const len = Math.hypot(dx, dy);
        if (len > 8) {
          const angle = Math.atan2(dy, dx);
          const head = compact ? 7 : 8.5;
          ctx.beginPath();
          ctx.moveTo(tip.px, tip.py);
          ctx.lineTo(
            tip.px - head * Math.cos(angle - 0.4),
            tip.py - head * Math.sin(angle - 0.4)
          );
          ctx.lineTo(
            tip.px - head * Math.cos(angle + 0.4),
            tip.py - head * Math.sin(angle + 0.4)
          );
          ctx.closePath();
          ctx.fillStyle = palette.vector;
          ctx.fill();
        }

        // Tip bead
        ctx.beginPath();
        ctx.arc(tip.px, tip.py, compact ? 3.2 : 4, 0, Math.PI * 2);
        ctx.fillStyle = palette.vector;
        ctx.fill();
      }

      ctx.restore();

      const dist =
        Math.abs(t.x - a.cx) + Math.abs(t.y - a.cy) + Math.abs(t.z - a.cz);
      if (dist > 0.0005 || dragRef.current.active) {
        animRef.current.rafId = requestAnimationFrame(drawFrame);
      } else {
        animRef.current.rafId = null;
      }
    }

    drawFnRef.current = drawFrame;
    const animState = animRef.current;

    // Trigger render immediately
    if (animState.rafId) cancelAnimationFrame(animState.rafId);
    animState.rafId = requestAnimationFrame(drawFrame);

    return () => {
      if (animState.rafId) cancelAnimationFrame(animState.rafId);
    };
  }, [x, y, z, size, compact, theme]);

  const scheduleDraw = () => {
    if (!animRef.current.rafId && drawFnRef.current) {
      animRef.current.rafId = requestAnimationFrame(drawFnRef.current);
    }
  };

  const handlePointerDown = (e) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    scheduleDraw();
  };

  const handlePointerMove = (e) => {
    if (!interactive || !dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    cameraRef.current.yaw += dx * 0.012;
    cameraRef.current.pitch = Math.max(
      -1.25,
      Math.min(1.25, cameraRef.current.pitch + dy * 0.012)
    );
    scheduleDraw();
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        display: 'block',
        cursor: interactive ? 'grab' : 'default',
        touchAction: 'none',
      }}
      aria-label={`Bloch sphere vector (${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)})`}
    />
  );
}
