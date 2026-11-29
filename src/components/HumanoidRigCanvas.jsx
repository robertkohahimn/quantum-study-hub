import React, { useEffect, useRef } from 'react';
import { computeHumanoidFK } from '../engine/roboticsEngine';

/**
 * High-DPI Engineering Blueprint Canvas for Planar Sagittal Humanoid Kinematics & ZMP Balance
 */
export default function HumanoidRigCanvas({
  joints,
  accel = 0,
  width = 340,
  height = 290,
  theme = 'ivory',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const styles = getComputedStyle(document.documentElement);
    const pal = {
      bg: styles.getPropertyValue('--canvas-sphere-bg').trim() || '#f8f6f0',
      ink: styles.getPropertyValue('--canvas-ink').trim() || '#171614',
      muted: styles.getPropertyValue('--canvas-muted').trim() || '#6c675d',
      line: styles.getPropertyValue('--canvas-line').trim() || 'rgba(23,22,20,0.22)',
      faint: styles.getPropertyValue('--canvas-line-faint').trim() || 'rgba(23,22,20,0.09)',
      vermilion: styles.getPropertyValue('--vermilion').trim() || '#b83a26',
      cobalt: styles.getPropertyValue('--cobalt').trim() || '#1d4e7a',
      malachite: styles.getPropertyValue('--malachite').trim() || '#23644e',
      ochre: styles.getPropertyValue('--ochre').trim() || '#966316',
    };

    const fk = computeHumanoidFK(joints, accel);
    const scale = Math.min(width * 0.42, height * 0.48); // pixels per meter (~138px/m)
    const originX = width * 0.46;
    const groundY = height - 34;

    const toPx = (pt) => ({
      x: originX + pt.x * scale,
      y: groundY - pt.z * scale,
    });

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // Subtle elevation reference lines (0.5m, 1.0m, 1.5m)
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = pal.muted;
    ctx.textAlign = 'left';
    for (const h of [0.5, 1.0, 1.5]) {
      const y = groundY - h * scale;
      if (y < 14) continue;
      ctx.beginPath();
      ctx.moveTo(14, y);
      ctx.lineTo(width - 14, y);
      ctx.strokeStyle = pal.faint;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.stroke();
      ctx.fillText(`${h.toFixed(1)}m`, 16, y - 4);
    }
    ctx.setLineDash([]);

    // Floor line & Support Polygon band
    ctx.beginPath();
    ctx.moveTo(14, groundY);
    ctx.lineTo(width - 14, groundY);
    ctx.strokeStyle = pal.line;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const supLeft = originX + fk.support.minX * scale;
    const supRight = originX + fk.support.maxX * scale;
    ctx.fillStyle = fk.inSupport ? `${pal.malachite}30` : `${pal.vermilion}30`;
    ctx.fillRect(supLeft, groundY - 4, supRight - supLeft, 8);
    ctx.strokeStyle = fk.inSupport ? pal.malachite : pal.vermilion;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(supLeft, groundY);
    ctx.lineTo(supRight, groundY);
    ctx.stroke();

    // Foot geometry
    const pAnkle = toPx(fk.points.ankle);
    const pKnee = toPx(fk.points.knee);
    const pHip = toPx(fk.points.hip);
    const pShoulder = toPx(fk.points.shoulder);
    const pHead = toPx(fk.points.head);
    const pElbow = toPx(fk.points.elbow);
    const pHand = toPx(fk.points.hand);
    const pCom = toPx(fk.com);

    // Draw Foot sole trapezoid
    ctx.beginPath();
    ctx.moveTo(supLeft, groundY);
    ctx.lineTo(supRight, groundY);
    ctx.lineTo(supRight - 4, groundY - 6);
    ctx.lineTo(pAnkle.x + 6, pAnkle.y);
    ctx.lineTo(pAnkle.x - 6, pAnkle.y);
    ctx.lineTo(supLeft + 2, groundY - 6);
    ctx.closePath();
    ctx.fillStyle = theme === 'slate' ? 'rgba(236,232,223,0.12)' : 'rgba(23,22,20,0.08)';
    ctx.fill();
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Helper for machined structural links
    const drawLink = (a, b, thickness, strokeColor) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = thickness;
      ctx.lineCap = 'round';
      ctx.stroke();
    };

    // Draw Legs & Torso
    drawLink(pAnkle, pKnee, 6.5, pal.ink);
    drawLink(pKnee, pHip, 7.5, pal.ink);
    drawLink(pHip, pShoulder, 10.5, pal.cobalt);

    // Head
    ctx.beginPath();
    ctx.arc(pHead.x, pHead.y, 13.5, 0, Math.PI * 2);
    ctx.fillStyle = pal.bg;
    ctx.fill();
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Visor slit indicating facing direction (+X right)
    ctx.beginPath();
    ctx.moveTo(pHead.x + 5, pHead.y - 3);
    ctx.lineTo(pHead.x + 12, pHead.y - 3);
    ctx.strokeStyle = pal.vermilion;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Arm (slightly offset tone)
    drawLink(pShoulder, pElbow, 5, pal.ochre);
    drawLink(pElbow, pHand, 4.2, pal.ochre);

    // Joint pins
    const drawJoint = (pt, r = 4.5, accent = false) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.fillStyle = pal.bg;
      ctx.fill();
      ctx.strokeStyle = accent ? pal.vermilion : pal.ink;
      ctx.lineWidth = 2;
      ctx.stroke();
    };
    drawJoint(pAnkle, 4.5);
    drawJoint(pKnee, 5);
    drawJoint(pHip, 5.5, true);
    drawJoint(pShoulder, 4.5);
    drawJoint(pElbow, 3.8);

    // End effector hand tip
    ctx.beginPath();
    ctx.arc(pHand.x, pHand.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = pal.ochre;
    ctx.fill();

    // Center of Mass plumb-line & classic checkered CoM symbol
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pCom.x, pCom.y);
    ctx.lineTo(pCom.x, groundY);
    ctx.strokeStyle = pal.cobalt;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.restore();

    // CoM Circle with quadrant wedges
    const cr = 7.5;
    ctx.beginPath();
    ctx.arc(pCom.x, pCom.y, cr, 0, Math.PI * 2);
    ctx.fillStyle = pal.bg;
    ctx.fill();
    ctx.fillStyle = pal.cobalt;
    ctx.beginPath();
    ctx.moveTo(pCom.x, pCom.y);
    ctx.arc(pCom.x, pCom.y, cr, 0, Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(pCom.x, pCom.y);
    ctx.arc(pCom.x, pCom.y, cr, Math.PI, Math.PI * 1.5);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pCom.x, pCom.y, cr, 0, Math.PI * 2);
    ctx.strokeStyle = pal.cobalt;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // ZMP Diamond Marker on ground + reaction arrow toward CoM
    const zmpPx = originX + fk.zmpX * scale;
    const zmpColor = fk.inSupport ? pal.malachite : pal.vermilion;

    if (Math.abs(accel) > 0.05) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(zmpPx, groundY);
      ctx.lineTo(pCom.x, pCom.y);
      ctx.strokeStyle = zmpColor;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.65;
      ctx.stroke();
      ctx.restore();
    }

    ctx.beginPath();
    ctx.moveTo(zmpPx, groundY - 7);
    ctx.lineTo(zmpPx + 6, groundY);
    ctx.lineTo(zmpPx, groundY + 7);
    ctx.lineTo(zmpPx - 6, groundY);
    ctx.closePath();
    ctx.fillStyle = zmpColor;
    ctx.fill();

    // Labels along bottom
    ctx.font = '600 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = zmpColor;
    ctx.fillText('ZMP', zmpPx, groundY + 20);

    ctx.fillStyle = pal.muted;
    ctx.textAlign = 'right';
    ctx.fillText(
      fk.inSupport ? 'STABLE · SUPPORT POLYGON' : 'UNSTABLE · TIPPING EDGE',
      width - 14,
      20
    );

    ctx.restore();
  }, [joints, accel, width, height, theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: 'block', maxWidth: '100%' }}
      aria-label="Planar humanoid kinematics and ZMP balance blueprint"
    />
  );
}
