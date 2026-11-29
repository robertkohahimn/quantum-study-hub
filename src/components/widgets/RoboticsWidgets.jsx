import React, { useState, useRef, useEffect } from 'react';
import HumanoidRigCanvas from '../HumanoidRigCanvas';
import {
  computeHumanoidFK,
  computeArmFK,
  solveArmIK,
  simulateJointPID,
  simulateIMUFusion,
  DEG,
  RAD,
} from '../../engine/roboticsEngine';

/* ==========================================================================
   Figure 1.1 — 3D Euler Angles vs. Unit Quaternion & Gimbal Lock Explorer
   ========================================================================== */
export function RotationQuaternionWidget() {
  const [roll, setRoll] = useState(20);
  const [pitch, setPitch] = useState(30);
  const [yaw, setYaw] = useState(25);

  const cr = Math.cos((roll * DEG) / 2), sr = Math.sin((roll * DEG) / 2);
  const cp = Math.cos((pitch * DEG) / 2), sp = Math.sin((pitch * DEG) / 2);
  const cy = Math.cos((yaw * DEG) / 2), sy = Math.sin((yaw * DEG) / 2);

  // ZYX Euler -> Unit Quaternion (w, x, y, z)
  const qw = cr * cp * cy + sr * sp * sy;
  const qx = sr * cp * cy - cr * sp * sy;
  const qy = cr * sp * cy + sr * cp * sy;
  const qz = cr * cp * sy - sr * sp * cy;

  const gimbalLock = Math.abs(Math.abs(pitch) - 90) <= 6;

  // Project rotated 3D coordinate triad onto 2D SVG
  const R = (v) => {
    // Rotate v=(vx,vy,vz) by unit quaternion q
    const tx = 2 * (qy * v[2] - qz * v[1]);
    const ty = 2 * (qz * v[0] - qx * v[2]);
    const tz = 2 * (qx * v[1] - qy * v[0]);
    return [
      v[0] + qw * tx + (qy * tz - qz * ty),
      v[1] + qw * ty + (qz * tx - qx * tz),
      v[2] + qw * tz + (qx * ty - qy * tx),
    ];
  };

  const proj = ([x, y, z]) => ({
    px: 125 + (y * 0.9 - x * 0.48) * 72,
    py: 120 - (z * 0.92 - x * 0.34 - y * 0.16) * 72,
  });

  const axX = proj(R([1, 0, 0]));
  const axY = proj(R([0, 1, 0]));
  const axZ = proj(R([0, 0, 1]));

  return (
    <div className="widget-frame" id="widget-rob-rotation">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 1.1</span>
          <span className="widget-title">SO(3) Orientation & Gimbal Lock Explorer</span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => { setRoll(0); setPitch(90); setYaw(30); }}
          >
            Trigger Gimbal Lock (Pitch = 90°)
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => { setRoll(15); setPitch(25); setYaw(20); }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <svg viewBox="0 0 250 240" width="245" height="235" aria-label="3D rotated coordinate triad">
              <circle cx="125" cy="120" r="82" fill="none" stroke="var(--border-medium)" strokeDasharray="3 3" />
              <ellipse cx="125" cy="120" rx="82" ry="26" fill="none" stroke="var(--border-hairline)" />
              {/* Rotated X, Y, Z axes */}
              <line x1="125" y1="120" x2={axX.px} y2={axX.py} stroke="var(--vermilion)" strokeWidth="3" strokeLinecap="round" />
              <circle cx={axX.px} cy={axX.py} r="4" fill="var(--vermilion)" />
              <text x={axX.px + 7} y={axX.py + 3} fontSize="11" fontFamily="IBM Plex Mono" fill="var(--vermilion)" fontWeight="600">X</text>

              <line x1="125" y1="120" x2={axY.px} y2={axY.py} stroke="var(--malachite)" strokeWidth="3" strokeLinecap="round" />
              <circle cx={axY.px} cy={axY.py} r="4" fill="var(--malachite)" />
              <text x={axY.px + 7} y={axY.py + 3} fontSize="11" fontFamily="IBM Plex Mono" fill="var(--malachite)" fontWeight="600">Y</text>

              <line x1="125" y1="120" x2={axZ.px} y2={axZ.py} stroke="var(--cobalt)" strokeWidth="3" strokeLinecap="round" />
              <circle cx={axZ.px} cy={axZ.py} r="4" fill="var(--cobalt)" />
              <text x={axZ.px + 7} y={axZ.py + 3} fontSize="11" fontFamily="IBM Plex Mono" fill="var(--cobalt)" fontWeight="600">Z</text>
              <circle cx="125" cy="120" r="3.5" fill="var(--ink-primary)" />
            </svg>
            {gimbalLock && (
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--vermilion)', fontWeight: 600 }}>
                ⚠ GIMBAL LOCK: Roll & Yaw axes collapsed!
              </span>
            )}
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Roll (X)</span>
                <span className="control-val">{roll}°</span>
              </div>
              <input type="range" min="-180" max="180" value={roll} onChange={(e) => setRoll(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Pitch (Y)</span>
                <span className="control-val" style={{ color: gimbalLock ? 'var(--vermilion)' : undefined }}>
                  {pitch}° {gimbalLock ? '· LOCK' : ''}
                </span>
              </div>
              <input type="range" min="-90" max="90" value={pitch} onChange={(e) => setPitch(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Yaw (Z)</span>
                <span className="control-val">{yaw}°</span>
              </div>
              <input type="range" min="-180" max="180" value={yaw} onChange={(e) => setYaw(+e.target.value)} />
            </div>

            <div className="ket-display-line" style={{ padding: '0.6rem 0.75rem', background: 'var(--bg-recessed)', borderRadius: '4px', fontSize: '0.78rem' }}>
              q = ({qw.toFixed(3)}, {qx.toFixed(3)}i, {qy.toFixed(3)}j, {qz.toFixed(3)}k)
            </div>
            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Quaternion Norm</div>
                <div className="readout-cell-value">{Math.hypot(qw, qx, qy, qz).toFixed(4)}</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Euler Condition</div>
                <div className="readout-cell-value" style={{ color: gimbalLock ? 'var(--vermilion)' : 'var(--malachite)' }}>
                  {gimbalLock ? 'Singular' : 'Well-Posed'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Figure 5.1 — Interactive Click-to-Reach 3-Link Arm Jacobian IK Solver
   ========================================================================== */
export function ArmIKWidget() {
  const [target, setTarget] = useState({ x: 0.62, y: 0.36 });
  const [lambda, setLambda] = useState(0.08);
  const [q, setQ] = useState(() => solveArmIK([0.5, -0.7, 0.4], { x: 0.62, y: 0.36 }, 0.08));
  const svgRef = useRef(null);

  const fk = computeArmFK(q);
  const errCm = Math.hypot(target.x - fk.end.x, target.y - fk.end.y) * 100;

  const updateTarget = (clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const sx = ((clientX - rect.left) / rect.width) * 280;
    const sy = ((clientY - rect.top) / rect.height) * 250;
    const tx = (sx - 120) / 110;
    const ty = (180 - sy) / 110;
    const nextTarget = { x: tx, y: ty };
    setTarget(nextTarget);
    setQ((prevQ) => solveArmIK(prevQ, nextTarget, lambda, 45));
  };

  const toSvg = (pt) => ({ x: 120 + pt.x * 110, y: 180 - pt.y * 110 });
  const pts = fk.points.map(toSvg);
  const tgt = toSvg(target);

  return (
    <div className="widget-frame" id="widget-rob-ik">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 5.1</span>
          <span className="widget-title">3-Link Redundant Arm · Damped Least-Squares IK</span>
        </div>
        <span className="instrument-hint">Click or drag anywhere inside workspace</span>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <svg
              ref={svgRef}
              viewBox="0 0 280 250"
              width="280"
              height="250"
              style={{ cursor: 'crosshair', background: 'var(--canvas-sphere-bg)', borderRadius: '6px', border: '1px solid var(--border-hairline)', touchAction: 'none' }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                updateTarget(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (e.buttons === 1) updateTarget(e.clientX, e.clientY);
              }}
            >
              {/* Workspace reach circle L1+L2+L3 = 1.02m */}
              <circle cx="120" cy="180" r={1.02 * 110} fill="none" stroke="var(--border-medium)" strokeDasharray="3 3" />
              <line x1="12" y1="180" x2="268" y2="180" stroke="var(--border-hairline)" />
              <line x1="120" y1="12" x2="120" y2="238" stroke="var(--border-hairline)" />

              {/* Links */}
              <line x1={pts[0].x} y1={pts[0].y} x2={pts[1].x} y2={pts[1].y} stroke="var(--ink-primary)" strokeWidth="6" strokeLinecap="round" />
              <line x1={pts[1].x} y1={pts[1].y} x2={pts[2].x} y2={pts[2].y} stroke="var(--cobalt)" strokeWidth="5" strokeLinecap="round" />
              <line x1={pts[2].x} y1={pts[2].y} x2={pts[3].x} y2={pts[3].y} stroke="var(--ochre)" strokeWidth="4" strokeLinecap="round" />

              {pts.slice(0, 3).map((pt, i) => (
                <circle key={i} cx={pt.x} cy={pt.y} r="4.5" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2" />
              ))}
              <circle cx={pts[3].x} cy={pts[3].y} r="4.5" fill="var(--ochre)" />

              {/* Target crosshair */}
              <circle cx={tgt.x} cy={tgt.y} r="7" fill="none" stroke="var(--vermilion)" strokeWidth="2" />
              <circle cx={tgt.x} cy={tgt.y} r="2.2" fill="var(--vermilion)" />
            </svg>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Singularity Damping λ</span>
                <span className="control-val">{lambda.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.35"
                step="0.01"
                value={lambda}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setLambda(v);
                  setQ((prev) => solveArmIK(prev, target, v, 40));
                }}
              />
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Joint Angles</div>
                <div className="readout-cell-value" style={{ fontSize: '0.78rem' }}>
                  {(q[0] * RAD).toFixed(0)}°, {(q[1] * RAD).toFixed(0)}°, {(q[2] * RAD).toFixed(0)}°
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Position Error</div>
                <div className="readout-cell-value" style={{ color: errCm > 2 ? 'var(--vermilion)' : 'var(--malachite)' }}>
                  {errCm.toFixed(1)} cm
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Manipulability w</div>
                <div className="readout-cell-value" style={{ color: fk.manipulability < 0.08 ? 'var(--vermilion)' : 'var(--cobalt)' }}>
                  {fk.manipulability.toFixed(3)}
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: '0.8rem', lineHeight: 1.55 }}>
              Drag the red target outside the dashed reach circle to stretch the arm straight and watch{' '}
              <strong>manipulability w = √det(JJᵀ)</strong> collapse toward 0 at the boundary singularity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Figure 9.1 — Interactive Joint PID & Impedance Step-Response Lab
   ========================================================================== */
export function PIDImpedanceWidget() {
  const [kp, setKp] = useState(14);
  const [kd, setKd] = useState(2.0);
  const [ki, setKi] = useState(0.5);
  const [disturb, setDisturb] = useState(true);

  const sim = simulateJointPID({
    kp,
    kd,
    ki,
    disturbance: disturb ? -4.5 : 0,
  });

  const zeta = (kd + 0.15) / (2 * Math.sqrt(Math.max(0.1, kp) * 0.08));
  const path = sim.series
    .map((pt, idx) => {
      const x = 32 + (pt.t / 3.0) * 246;
      const y = 175 - Math.max(-0.2, Math.min(1.8, pt.q)) * 90;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const targetY = 175 - 90;

  return (
    <div className="widget-frame" id="widget-rob-pid">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 9.1</span>
          <span className="widget-title">Joint PID & Compliance Step-Response Lab</span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => { setKp(22); setKd(0.4); setKi(0); }}
          >
            Underdamped
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => { setKp(16); setKd(2.1); setKi(0.8); }}
          >
            Critically Damped
          </button>
          <button
            className={`btn btn-sm ${disturb ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setDisturb((v) => !v)}
          >
            {disturb ? 'Push @ 1.5s: ON' : 'Push @ 1.5s: OFF'}
          </button>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div>
            <svg viewBox="0 0 290 205" style={{ width: '100%', background: 'var(--canvas-sphere-bg)', borderRadius: '6px', border: '1px solid var(--border-hairline)' }}>
              <line x1="32" y1={targetY} x2="278" y2={targetY} stroke="var(--cobalt)" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1="32" y1="175" x2="278" y2="175" stroke="var(--border-medium)" />
              <line x1="32" y1="15" x2="32" y2="175" stroke="var(--border-medium)" />
              {disturb && (
                <rect x={32 + (1.5 / 3) * 246} y="16" width={(0.15 / 3) * 246} height="159" fill="var(--vermilion-soft)" />
              )}
              <path d={path} fill="none" stroke="var(--vermilion)" strokeWidth="2.4" />
              <text x="274" y={targetY - 5} fontSize="10" fontFamily="IBM Plex Mono" fill="var(--cobalt)" textAnchor="end">q* = 1.0 rad</text>
              <text x="274" y="192" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--ink-tertiary)" textAnchor="end">3.0 s</text>
            </svg>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Stiffness K_p</span>
                <span className="control-val">{kp.toFixed(1)} N·m/rad</span>
              </div>
              <input type="range" min="2" max="35" step="0.5" value={kp} onChange={(e) => setKp(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Damping K_d</span>
                <span className="control-val">{kd.toFixed(2)} N·m·s/rad</span>
              </div>
              <input type="range" min="0" max="5" step="0.1" value={kd} onChange={(e) => setKd(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Integral K_i</span>
                <span className="control-val">{ki.toFixed(1)}</span>
              </div>
              <input type="range" min="0" max="6" step="0.2" value={ki} onChange={(e) => setKi(+e.target.value)} />
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Damping Ratio ζ</div>
                <div className="readout-cell-value" style={{ color: zeta < 0.7 ? 'var(--vermilion)' : 'var(--malachite)' }}>
                  {zeta.toFixed(2)}
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Overshoot</div>
                <div className="readout-cell-value">{sim.overshoot.toFixed(1)}%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Figure 10.1 — Interactive ZMP & Support Polygon Balance Workbench
   ========================================================================== */
export function ZMPBalanceWidget({ theme }) {
  const [hip, setHip] = useState(12);
  const [knee, setKnee] = useState(20);
  const [accel, setAccel] = useState(0);

  const joints = { ankle: Math.round(knee * 0.45), knee, hip, shoulder: 24, elbow: 25 };
  const fk = computeHumanoidFK(joints, accel);

  return (
    <div className="widget-frame" id="widget-rob-zmp">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 10.1</span>
          <span className="widget-title">Linear Inverted Pendulum & ZMP Support Polygon</span>
        </div>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => { setHip(12); setKnee(20); setAccel(0); }}
        >
          Reset Stance
        </button>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <HumanoidRigCanvas joints={joints} accel={accel} width={300} height={265} theme={theme} />
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Torso Forward Pitch</span>
                <span className="control-val">{hip}°</span>
              </div>
              <input type="range" min="-15" max="55" value={hip} onChange={(e) => setHip(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Knee Flexion (CoM Height)</span>
                <span className="control-val">{knee}° (z_c = {fk.com.z.toFixed(2)}m)</span>
              </div>
              <input type="range" min="4" max="70" value={knee} onChange={(e) => setKnee(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Forward Acceleration ẍ</span>
                <span className="control-val">{accel >= 0 ? '+' : ''}{accel.toFixed(1)} m/s²</span>
              </div>
              <input type="range" min="-2.5" max="2.5" step="0.1" value={accel} onChange={(e) => setAccel(+e.target.value)} />
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">ZMP Position</div>
                <div className="readout-cell-value" style={{ color: fk.inSupport ? 'var(--malachite)' : 'var(--vermilion)' }}>
                  {(fk.zmpX * 100).toFixed(1)} cm
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Stability Margin</div>
                <div className="readout-cell-value" style={{ color: fk.inSupport ? 'var(--malachite)' : 'var(--vermilion)' }}>
                  {fk.inSupport ? `+${(fk.stabilityMargin * 100).toFixed(1)} cm` : 'TIPPING'}
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Knee Torque</div>
                <div className="readout-cell-value">{Math.abs(fk.torques.knee).toFixed(0)} N·m</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Figure 13.1 — Complementary / Kalman IMU Sensor Fusion Lab
   ========================================================================== */
export function IMUFusionWidget() {
  const [alpha, setAlpha] = useState(0.94);
  const [gyroDrift, setGyroDrift] = useState(0.5);
  const [impactNoise, setImpactNoise] = useState(0.55);

  const sim = simulateIMUFusion({ alpha, gyroDrift, impactNoise });
  const toPath = (key) =>
    sim.data
      .map((d, i) => {
        const x = 18 + (i / (sim.data.length - 1)) * 264;
        const y = 105 - Math.max(-0.85, Math.min(0.85, d[key])) * 100;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="widget-frame" id="widget-rob-imu">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 13.1</span>
          <span className="widget-title">IMU Gyroscope + Accelerometer Sensor Fusion</span>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div>
            <svg viewBox="0 0 300 210" style={{ width: '100%', background: 'var(--canvas-sphere-bg)', borderRadius: '6px', border: '1px solid var(--border-hairline)' }}>
              <line x1="18" y1="105" x2="282" y2="105" stroke="var(--border-hairline)" />
              <path d={toPath('accelMeas')} fill="none" stroke="var(--ochre)" strokeWidth="1" opacity="0.55" />
              <path d={toPath('gyroEst')} fill="none" stroke="var(--ink-tertiary)" strokeWidth="1.4" strokeDasharray="3 3" />
              <path d={toPath('trueAngle')} fill="none" stroke="var(--cobalt)" strokeWidth="2" />
              <path d={toPath('fused')} fill="none" stroke="var(--vermilion)" strokeWidth="2.3" />

              <text x="20" y="198" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--cobalt)">■ True</text>
              <text x="76" y="198" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--vermilion)">■ Fused</text>
              <text x="142" y="198" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--ink-tertiary)">┄ Gyro</text>
              <text x="202" y="198" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--ochre)">─ Accel</text>
            </svg>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Filter Trust α (Gyro vs Accel)</span>
                <span className="control-val">{alpha.toFixed(2)}</span>
              </div>
              <input type="range" min="0.5" max="0.99" step="0.01" value={alpha} onChange={(e) => setAlpha(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Gyroscope Bias Drift</span>
                <span className="control-val">{(gyroDrift * 100).toFixed(0)}%</span>
              </div>
              <input type="range" min="0" max="1" step="0.05" value={gyroDrift} onChange={(e) => setGyroDrift(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Footstep Impact Shock</span>
                <span className="control-val">{(impactNoise * 100).toFixed(0)}%</span>
              </div>
              <input type="range" min="0" max="1" step="0.05" value={impactNoise} onChange={(e) => setImpactNoise(+e.target.value)} />
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Fused Pitch RMSE</div>
                <div className="readout-cell-value" style={{ color: 'var(--malachite)' }}>
                  {(sim.rmse * RAD).toFixed(2)}°
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Raw Gyro RMSE</div>
                <div className="readout-cell-value" style={{ color: 'var(--vermilion)' }}>
                  {(sim.gyroRmse * RAD).toFixed(2)}°
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Figure 16.1 — PPO RL Gait Policy & Domain Randomization Sim-to-Real Lab
   ========================================================================== */
export function RLGaitWidget() {
  const [drLevel, setDrLevel] = useState(75); // Domain Randomization %
  const [torquePen, setTorquePen] = useState(40); // Energy penalty weight
  const [clearance, setClearance] = useState(60); // Foot clearance reward
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 0.14) % (Math.PI * 2)), 45);
    return () => clearInterval(id);
  }, []);

  // Derived sim-to-real transfer metrics
  const transferSuccess = Math.min(
    99,
    Math.max(18, Math.round(28 + drLevel * 0.78 - Math.abs(torquePen - 45) * 0.25 + clearance * 0.14))
  );
  const costOfTransport = Math.max(0.28, (0.95 - torquePen * 0.005 + clearance * 0.0025)).toFixed(2);
  const strideAmp = 24 + (100 - torquePen) * 0.12;
  const liftAmp = 8 + clearance * 0.22;

  const hipX = 125;
  const hipY = 108 + Math.abs(Math.sin(phase)) * 4;
  const leg1FootX = hipX + Math.sin(phase) * strideAmp;
  const leg1FootY = 186 - Math.max(0, Math.cos(phase)) * liftAmp;
  const leg2FootX = hipX + Math.sin(phase + Math.PI) * strideAmp;
  const leg2FootY = 186 - Math.max(0, Math.cos(phase + Math.PI)) * liftAmp;

  const kneeOf = (fx, fy) => ({
    x: (hipX + fx) / 2 + 12,
    y: (hipY + fy) / 2 - 4,
  });
  const k1 = kneeOf(leg1FootX, leg1FootY);
  const k2 = kneeOf(leg2FootX, leg2FootY);

  return (
    <div className="widget-frame" id="widget-rob-rl">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 16.1</span>
          <span className="widget-title">PPO Reward Shaping & Sim-to-Real Domain Randomization</span>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <svg viewBox="0 0 250 215" width="250" height="215" style={{ background: 'var(--canvas-sphere-bg)', borderRadius: '6px', border: '1px solid var(--border-hairline)' }}>
              <line x1="16" y1="186" x2="234" y2="186" stroke="var(--border-strong)" strokeWidth="1.5" />
              {/* Back leg */}
              <polyline points={`${hipX},${hipY} ${k2.x},${k2.y} ${leg2FootX},${leg2FootY}`} fill="none" stroke="var(--ink-tertiary)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Front leg */}
              <polyline points={`${hipX},${hipY} ${k1.x},${k1.y} ${leg1FootX},${leg1FootY}`} fill="none" stroke="var(--ink-primary)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Torso + Head */}
              <line x1={hipX} y1={hipY} x2={hipX + 5} y2={hipY - 54} stroke="var(--cobalt)" strokeWidth="8" strokeLinecap="round" />
              <circle cx={hipX + 7} cy={hipY - 68} r="10.5" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2" />
              {/* Swinging arm */}
              <line x1={hipX + 4} y1={hipY - 46} x2={hipX + 4 - Math.sin(phase) * 20} y2={hipY - 10} stroke="var(--ochre)" strokeWidth="4" strokeLinecap="round" />
              <text x="125" y="204" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--ink-tertiary)">
                50 Hz Policy Rollout · Lift {liftAmp.toFixed(0)}mm
              </text>
            </svg>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Domain Randomization Breadth</span>
                <span className="control-val">{drLevel}%</span>
              </div>
              <input type="range" min="0" max="100" value={drLevel} onChange={(e) => setDrLevel(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Torque Penalty Weight (Energy)</span>
                <span className="control-val">{torquePen}%</span>
              </div>
              <input type="range" min="0" max="100" value={torquePen} onChange={(e) => setTorquePen(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Foot Clearance Reward</span>
                <span className="control-val">{clearance}%</span>
              </div>
              <input type="range" min="0" max="100" value={clearance} onChange={(e) => setClearance(+e.target.value)} />
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Sim-to-Real Success</div>
                <div className="readout-cell-value" style={{ color: transferSuccess > 75 ? 'var(--malachite)' : 'var(--vermilion)' }}>
                  {transferSuccess}%
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Cost of Transport</div>
                <div className="readout-cell-value">{costOfTransport}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
