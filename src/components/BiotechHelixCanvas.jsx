import React, { useEffect, useRef } from 'react';
import { analyzeDNA } from '../engine/biotechEngine';

/**
 * Interactive 3D-Projected DNA Double Helix Blueprint Canvas
 * Renders antiparallel sugar-phosphate backbones, base-pair hydrogen-bond rungs
 * (A=T double bond, G≡C triple bond), and smooth rotational depth shading.
 */
export default function BiotechHelixCanvas({
  dna = 'ATGGTGCATCTGACTCCT',
  width = 315,
  height = 272,
  theme = 'ivory',
}) {
  const canvasRef = useRef(null);
  const phaseRef = useRef(0.35);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let rafId = null;
    const analysis = analyzeDNA(dna);
    const seq = analysis.dna.slice(0, 14); // Display 14 crisp base pairs (~1.35 helical turns)

    const render = () => {
      phaseRef.current += 0.012;
      const phi0 = phaseRef.current;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      const st = getComputedStyle(document.documentElement);
      const ink = st.getPropertyValue('--canvas-ink').trim() || '#171614';
      const muted = st.getPropertyValue('--canvas-muted').trim() || '#6c675d';
      const primary = st.getPropertyValue('--vermilion').trim() || '#1f6b52';
      const secondary = st.getPropertyValue('--cobalt').trim() || '#254b6e';
      const ochre = st.getPropertyValue('--ochre').trim() || '#9c6419';
      const line = st.getPropertyValue('--canvas-line').trim() || 'rgba(23,22,20,0.16)';

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle archival measurement grid
      const cx = width * 0.5;
      const topY = 26;
      const botY = height - 24;
      const spanY = botY - topY;
      const radius = Math.min(width * 0.27, 74);

      ctx.strokeStyle = line;
      ctx.lineWidth = 0.85;
      ctx.setLineDash([2.5, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, topY - 8);
      ctx.lineTo(cx, botY + 8);
      ctx.stroke();
      ctx.setLineDash([]);

      // Helix axis labels (5' -> 3' antiparallel)
      ctx.font = '600 9.5px "IBM Plex Mono", monospace';
      ctx.fillStyle = muted;
      ctx.textAlign = 'left';
      ctx.fillText("5' → 3' CODING", 14, 16);
      ctx.textAlign = 'right';
      ctx.fillText(`GC ${analysis.gcPct.toFixed(0)}% · Tm ${analysis.tm.toFixed(0)}°C`, width - 14, 16);

      // Compute backbone nodes & rung depth for painter's algorithm
      const n = seq.length;
      const strand1 = [];
      const strand2 = [];
      const rungs = [];

      for (let i = 0; i < n; i++) {
        const u = n > 1 ? i / (n - 1) : 0.5;
        const y = topY + u * spanY;
        const angle = phi0 + i * 0.62; // ~10.1 bp per full 2π turn (B-DNA geometry!)
        const x1 = cx + Math.cos(angle) * radius;
        const z1 = Math.sin(angle);
        const x2 = cx + Math.cos(angle + Math.PI) * radius;
        const z2 = Math.sin(angle + Math.PI);

        strand1.push({ x: x1, y, z: z1 });
        strand2.push({ x: x2, y, z: z2 });
        rungs.push({
          idx: i,
          base: seq[i],
          comp: analysis.complement[i],
          x1,
          x2,
          y,
          z1,
          z2,
          depth: Math.min(z1, z2),
        });
      }

      // Draw rungs sorted back-to-front
      rungs.sort((a, b) => a.depth - b.depth);
      for (const r of rungs) {
        const isGC = r.base === 'G' || r.base === 'C';
        const mx = (r.x1 + r.x2) / 2;
        const alpha = 0.45 + 0.5 * ((Math.max(r.z1, r.z2) + 1) / 2);

        // Left half of rung
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = isGC ? primary : ochre;
        ctx.lineWidth = isGC ? 2.6 : 2.1;
        ctx.beginPath();
        ctx.moveTo(r.x1, r.y);
        ctx.lineTo(mx - 3, r.y);
        ctx.stroke();

        // Right half of rung
        ctx.strokeStyle = isGC ? secondary : muted;
        ctx.beginPath();
        ctx.moveTo(mx + 3, r.y);
        ctx.lineTo(r.x2, r.y);
        ctx.stroke();

        // Hydrogen bond ticks in the center (3 dots for G≡C, 2 for A=T)
        ctx.fillStyle = ink;
        if (isGC) {
          ctx.fillRect(mx - 1.2, r.y - 3.2, 2.4, 1.5);
          ctx.fillRect(mx - 1.2, r.y - 0.7, 2.4, 1.5);
          ctx.fillRect(mx - 1.2, r.y + 1.8, 2.4, 1.5);
        } else {
          ctx.fillRect(mx - 1.2, r.y - 2.0, 2.4, 1.5);
          ctx.fillRect(mx - 1.2, r.y + 0.9, 2.4, 1.5);
        }

        // Base letters when strand faces sufficiently outward
        if (Math.abs(r.x1 - r.x2) > 52) {
          ctx.font = '600 9px "IBM Plex Mono", monospace';
          ctx.fillStyle = ink;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const dir = r.x1 < r.x2 ? 1 : -1;
          ctx.fillText(r.base, r.x1 + dir * 13, r.y - 7);
          ctx.fillText(r.comp, r.x2 - dir * 13, r.y - 7);
        }
        ctx.restore();
      }

      // Draw sugar-phosphate backbones as smooth depth-shaded ribbons
      const drawStrand = (pts, color) => {
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i];
          const p1 = pts[i + 1];
          const zAvg = (p0.z + p1.z) / 2;
          ctx.save();
          ctx.globalAlpha = 0.35 + 0.65 * ((zAvg + 1) / 2);
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.4 + 1.8 * ((zAvg + 1) / 2);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          // Phosphate node bead
          ctx.beginPath();
          ctx.arc(p0.x, p0.y, 2.4 + 1.4 * ((p0.z + 1) / 2), 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
          ctx.restore();
        }
      };

      drawStrand(strand1, primary);
      drawStrand(strand2, secondary);

      // Footer key
      ctx.font = '500 9.5px "IBM Plex Mono", monospace';
      ctx.fillStyle = muted;
      ctx.textAlign = 'left';
      ctx.fillText('G≡C (3 H-bonds)', 14, height - 8);
      ctx.textAlign = 'right';
      ctx.fillText('A=T (2 H-bonds) · 10.5 bp/turn', width - 14, height - 8);

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [dna, width, height, theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: 'block', margin: '0 auto' }}
      aria-label="Interactive B-DNA Double Helix Blueprint"
    />
  );
}
