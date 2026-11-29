import React, { useState, useRef, useEffect } from 'react';
import HumanoidRigCanvas from '../HumanoidRigCanvas';
import {
  HUMANOID_POSES,
  computeHumanoidFK,
  computeArmFK,
  solveArmIK,
  GRAVITY,
  RAD,
} from '../../engine/roboticsEngine';

/* ==========================================================================
   Sub-Lab 3: Live LIPM Walking & Push-Recovery Capture Point Simulator
   ========================================================================== */
function LIPMGaitSimulator({ theme }) {
  const [zc, setZc] = useState(0.92);
  const [targetVel, setTargetVel] = useState(0.45);
  const [running, setRunning] = useState(true);
  const [readout, setReadout] = useState({ x: 0, dx: 0, xi: 0, foot: 0, steps: 0, lastEvent: 'Nominal walking' });

  const simRef = useRef({
    x: 0,
    dx: 0.3,
    foot: 0,
    swingFrom: -0.2,
    swingTimer: 0,
    stepDuration: 0.48,
    steps: 0,
    lastEvent: 'Nominal walking',
  });
  const canvasRef = useRef(null);

  const applyPush = (dv) => {
    simRef.current.dx += dv;
    simRef.current.lastEvent = `Push impulse ${dv > 0 ? '+' : ''}${dv.toFixed(2)} m/s — recapturing via ξ!`;
  };

  const resetSim = () => {
    simRef.current = {
      x: 0,
      dx: targetVel * 0.7,
      foot: 0,
      swingFrom: -0.18,
      swingTimer: 0,
      stepDuration: 0.48,
      steps: 0,
      lastEvent: 'Reset to upright stride',
    };
  };

  useEffect(() => {
    let rafId = null;
    let tick = 0;

    const stepLoop = () => {
      const s = simRef.current;
      const dt = 1 / 60;
      const omega0 = Math.sqrt(GRAVITY / zc);

      if (running) {
        // LIPM integration: ẍ = ω₀² (x - p_foot)
        const ddx = omega0 * omega0 * (s.x - s.foot);
        s.dx += ddx * dt;
        // Mild velocity damping clamp for numerical sanity
        s.dx = Math.max(-2.4, Math.min(2.4, s.dx));
        s.x += s.dx * dt;
        s.swingTimer += dt;

        const xi = s.x + s.dx / omega0;
        const distFromFoot = Math.abs(xi - s.foot);

        // Step when timer elapses OR emergency push recovery when capture point escapes beyond 0.28m!
        if (s.swingTimer >= s.stepDuration || distFromFoot > 0.30) {
          s.swingFrom = s.foot;
          // Place next foot near capture point offset by desired walking velocity
          const desiredOffset = targetVel / omega0;
          const nextFoot = xi - desiredOffset * 0.48;
          // Limit max physical stride length to 0.58m
          const stride = Math.max(-0.58, Math.min(0.58, nextFoot - s.x));
          s.foot = s.x + stride;
          s.swingTimer = 0;
          s.steps += 1;
        }
      }

      // Draw live LIPM side-scroller blueprint
      const canvas = canvasRef.current;
      if (canvas) {
        const W = 740, H = 285;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        canvas.style.width = '100%';
        canvas.style.height = 'auto';

        const ctx = canvas.getContext('2d');
        const st = getComputedStyle(document.documentElement);
        const ink = st.getPropertyValue('--canvas-ink').trim() || '#171614';
        const muted = st.getPropertyValue('--canvas-muted').trim() || '#6c675d';
        const verm = st.getPropertyValue('--vermilion').trim() || '#b83a26';
        const cob = st.getPropertyValue('--cobalt').trim() || '#1d4e7a';
        const mal = st.getPropertyValue('--malachite').trim() || '#23644e';
        const line = st.getPropertyValue('--canvas-line').trim() || 'rgba(23,22,20,0.22)';

        const scale = 128;
        const camX = s.x; // camera tracks robot CoM
        const toX = (wx) => W * 0.48 + (wx - camX) * scale;
        const groundY = H - 44;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, W, H);

        // Moving floor grid ticks every 0.5m
        ctx.strokeStyle = line;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(12, groundY);
        ctx.lineTo(W - 12, groundY);
        ctx.stroke();

        ctx.font = '500 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = muted;
        ctx.textAlign = 'center';
        const startM = Math.floor(camX - 3);
        for (let m = startM; m <= startM + 6; m += 0.5) {
          const px = toX(m);
          if (px < 18 || px > W - 18) continue;
          ctx.beginPath();
          ctx.moveTo(px, groundY);
          ctx.lineTo(px, groundY + 6);
          ctx.stroke();
          if (Math.abs(m - Math.round(m)) < 0.01) {
            ctx.fillText(`${m.toFixed(0)}m`, px, groundY + 20);
          }
        }

        const comPx = toX(s.x);
        const comPy = groundY - zc * scale;
        const footPx = toX(s.foot);
        const omega0Cur = Math.sqrt(GRAVITY / zc);
        const xi = s.x + s.dx / omega0Cur;
        const xiPx = toX(xi);

        // Swing leg arc interpolation
        const u = Math.min(1, s.swingTimer / s.stepDuration);
        const swingWorldX = s.swingFrom + (xi - s.swingFrom) * u;
        const swingFootPx = toX(swingWorldX);
        const swingFootPy = groundY - Math.sin(u * Math.PI) * 24;

        // Swing leg (back)
        const swKneeX = (comPx + swingFootPx) / 2 + 12;
        const swKneeY = (comPy + swingFootPy) / 2 - 4;
        ctx.beginPath();
        ctx.moveTo(comPx, comPy);
        ctx.lineTo(swKneeX, swKneeY);
        ctx.lineTo(swingFootPx, swingFootPy);
        ctx.strokeStyle = muted;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Stance leg (front)
        const stKneeX = (comPx + footPx) / 2 + 10;
        const stKneeY = (comPy + groundY) / 2 - 4;
        ctx.beginPath();
        ctx.moveTo(comPx, comPy);
        ctx.lineTo(stKneeX, stKneeY);
        ctx.lineTo(footPx, groundY);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 5.5;
        ctx.stroke();

        // Torso & Head above CoM
        const lean = Math.max(-0.22, Math.min(0.22, s.dx * 0.12));
        const shX = comPx + Math.sin(lean) * 58;
        const shY = comPy - Math.cos(lean) * 58;
        ctx.beginPath();
        ctx.moveTo(comPx, comPy);
        ctx.lineTo(shX, shY);
        ctx.strokeStyle = cob;
        ctx.lineWidth = 9;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(shX + Math.sin(lean) * 16, shY - 15, 11, 0, Math.PI * 2);
        ctx.fillStyle = st.getPropertyValue('--canvas-sphere-bg').trim() || '#f8f6f0';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Inverted pendulum virtual rod from ZMP to CoM
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(footPx, groundY);
        ctx.lineTo(comPx, comPy);
        ctx.strokeStyle = mal;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        // CoM bead
        ctx.beginPath();
        ctx.arc(comPx, comPy, 6, 0, Math.PI * 2);
        ctx.fillStyle = cob;
        ctx.fill();

        // Active Stance Foot ZMP marker
        ctx.fillStyle = mal;
        ctx.fillRect(footPx - 12, groundY - 3, 24, 6);

        // Capture Point (ξ) Vermilion Diamond on ground
        ctx.beginPath();
        ctx.moveTo(xiPx, groundY - 8);
        ctx.lineTo(xiPx + 7, groundY);
        ctx.lineTo(xiPx, groundY + 8);
        ctx.lineTo(xiPx - 7, groundY);
        ctx.closePath();
        ctx.fillStyle = verm;
        ctx.fill();
        ctx.fillStyle = verm;
        ctx.fillText('ξ (Capture Pt)', xiPx, groundY + 34);

        ctx.restore();
      }

      tick++;
      if (tick % 6 === 0) {
        const omega0Cur = Math.sqrt(GRAVITY / zc);
        setReadout({
          x: s.x,
          dx: s.dx,
          xi: s.x + s.dx / omega0Cur,
          foot: s.foot,
          steps: s.steps,
          lastEvent: s.lastEvent,
        });
      }

      rafId = requestAnimationFrame(stepLoop);
    };

    rafId = requestAnimationFrame(stepLoop);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [zc, targetVel, running, theme]);

  return (
    <div className="panel-card">
      <div className="panel-header">
        <span className="panel-title">
          Live LIPM Walking & Capture-Point Push-Recovery Simulator
        </span>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm" onClick={() => applyPush(0.75)}>
            Shove Forward (+0.75 m/s)
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => applyPush(-0.75)}>
            Shove Backward (−0.75 m/s)
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setRunning((v) => !v)}>
            {running ? 'Pause' : 'Resume'}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={resetSim}>
            Reset
          </button>
        </div>
      </div>

      <div className="panel-body">
        <div style={{ background: 'var(--canvas-sphere-bg)', borderRadius: '6px', border: '1px solid var(--border-hairline)', marginBottom: '1rem', overflow: 'hidden' }}>
          <canvas ref={canvasRef} />
        </div>

        <div className="widget-split">
          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Target Walking Velocity v_cmd</span>
                <span className="control-val">{targetVel.toFixed(2)} m/s</span>
              </div>
              <input type="range" min="-0.8" max="1.1" step="0.05" value={targetVel} onChange={(e) => setTargetVel(+e.target.value)} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>CoM Height z_c (sets ω₀ = √(g/z_c))</span>
                <span className="control-val">{zc.toFixed(2)} m</span>
              </div>
              <input type="range" min="0.55" max="1.15" step="0.02" value={zc} onChange={(e) => setZc(+e.target.value)} />
            </div>
          </div>

          <div>
            <div className="readout-grid" style={{ marginTop: 0 }}>
              <div className="readout-cell">
                <div className="readout-cell-label">CoM Velocity ẋ</div>
                <div className="readout-cell-value">{readout.dx.toFixed(2)} m/s</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Capture Lead (ξ − x)</div>
                <div className="readout-cell-value" style={{ color: 'var(--vermilion)' }}>
                  {((readout.xi - readout.x) * 100).toFixed(1)} cm
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Steps Taken</div>
                <div className="readout-cell-value">{readout.steps}</div>
              </div>
            </div>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)', marginTop: '0.7rem' }}>
              Status: {readout.lastEvent}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Main Humanoid Robotics Lab View
   ========================================================================== */
export default function RoboticsLab({ initialMode = 'balance', theme }) {
  const [labTab, setLabTab] = useState(initialMode); // 'balance' | 'ik' | 'gait'

  // Balance Rig state
  const [poseId, setPoseId] = useState(HUMANOID_POSES[0].id);
  const [joints, setJoints] = useState(HUMANOID_POSES[0].joints);
  const [accel, setAccel] = useState(0);

  // IK Studio state
  const [ikTarget, setIkTarget] = useState({ x: 0.65, y: 0.34 });
  const [ikLambda, setIkLambda] = useState(0.06);
  const [ikQ, setIkQ] = useState(() => solveArmIK([0.5, -0.7, 0.4], { x: 0.65, y: 0.34 }, 0.06));
  const ikSvgRef = useRef(null);

  const loadPose = (id) => {
    const p = HUMANOID_POSES.find((x) => x.id === id) || HUMANOID_POSES[0];
    setPoseId(p.id);
    setJoints({ ...p.joints });
    setAccel(p.accel);
  };

  const fk = computeHumanoidFK(joints, accel);
  const armFk = computeArmFK(ikQ);

  const handleIkPointer = (clientX, clientY) => {
    const svg = ikSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const sx = ((clientX - rect.left) / rect.width) * 420;
    const sy = ((clientY - rect.top) / rect.height) * 320;
    const tx = (sx - 165) / 145;
    const ty = (225 - sy) / 145;
    const next = { x: tx, y: ty };
    setIkTarget(next);
    setIkQ((prev) => solveArmIK(prev, next, ikLambda, 45));
  };

  const activePose = HUMANOID_POSES.find((p) => p.id === poseId);

  return (
    <div className="lab-layout">
      {/* Top Instrument Bar */}
      <div className="lab-toolbar">
        <div className="lab-toolbar-group">
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-tertiary)', textTransform: 'uppercase' }}>
            Workbench
          </span>
          <div className="filter-strip">
            <button
              id="roblab-tab-balance"
              className={`filter-btn ${labTab === 'balance' ? 'active' : ''}`}
              onClick={() => setLabTab('balance')}
            >
              Whole-Body Balance & Torques
            </button>
            <button
              id="roblab-tab-ik"
              className={`filter-btn ${labTab === 'ik' ? 'active' : ''}`}
              onClick={() => setLabTab('ik')}
            >
              3-Link Jacobian IK Studio
            </button>
            <button
              id="roblab-tab-gait"
              className={`filter-btn ${labTab === 'gait' ? 'active' : ''}`}
              onClick={() => setLabTab('gait')}
            >
              LIPM Gait & Push Recovery
            </button>
          </div>
        </div>

        {labTab === 'balance' && (
          <div className="lab-toolbar-group">
            <label className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-tertiary)' }}>
              POSE
            </label>
            <select
              id="roblab-pose-select"
              className="lab-select"
              value={poseId}
              onChange={(e) => loadPose(e.target.value)}
            >
              {HUMANOID_POSES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Tab 1: Whole-Body Kinematics, ZMP & Gravity Torques */}
      {labTab === 'balance' && (
        <>
          {activePose && (
            <div className="preset-summary-bar">
              <strong style={{ color: 'var(--ink-primary)' }}>Engineering Note: </strong>
              {activePose.desc}
            </div>
          )}

          <div className="lab-analysis-grid">
            <div className="panel-card">
              <div className="panel-header">
                <span className="panel-title">Sagittal Humanoid Blueprint · 1.72m / 62kg Model</span>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: fk.inSupport ? 'var(--malachite)' : 'var(--vermilion)',
                  }}
                >
                  {fk.inSupport
                    ? `STABLE · +${(fk.stabilityMargin * 100).toFixed(1)} cm margin`
                    : 'UNSTABLE · ZMP OUTSIDE FOOT'}
                </span>
              </div>
              <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.9rem' }}>
                <div style={{ width: '100%', display: 'flex', justifyContent: 'center', background: 'var(--canvas-sphere-bg)', borderRadius: '6px', padding: '0.5rem 0' }}>
                  <HumanoidRigCanvas joints={joints} accel={accel} width={440} height={355} theme={theme} />
                </div>
                <div className="readout-grid" style={{ width: '100%' }}>
                  <div className="readout-cell">
                    <div className="readout-cell-label">Center of Mass (x, z)</div>
                    <div className="readout-cell-value">
                      {(fk.com.x * 100).toFixed(1)}, {(fk.com.z * 100).toFixed(1)} cm
                    </div>
                  </div>
                  <div className="readout-cell">
                    <div className="readout-cell-label">Dynamic ZMP p_ZMP</div>
                    <div
                      className="readout-cell-value"
                      style={{ color: fk.inSupport ? 'var(--malachite)' : 'var(--vermilion)' }}
                    >
                      {(fk.zmpX * 100).toFixed(1)} cm
                    </div>
                  </div>
                  <div className="readout-cell">
                    <div className="readout-cell-label">LIPM ω₀ = √(g / z_c)</div>
                    <div className="readout-cell-value">
                      {Math.sqrt(GRAVITY / Math.max(0.25, fk.com.z)).toFixed(2)} rad/s
                    </div>
                  </div>
                  <div className="readout-cell">
                    <div className="readout-cell-label">Foot Support Polygon</div>
                    <div className="readout-cell-value">
                      [{(fk.support.minX * 100).toFixed(0)}, +{(fk.support.maxX * 100).toFixed(0)}] cm
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-card">
              <div className="panel-header">
                <span className="panel-title">Joint Actuators & Static Gravity Torques (τ = JᵀF)</span>
                <button className="btn btn-ghost btn-sm" onClick={() => loadPose('balanced-stance')}>
                  Reset
                </button>
              </div>
              <div className="panel-body">
                {[
                  ['ankle', 'Ankle Pitch', -15, 35],
                  ['knee', 'Knee Flexion', 0, 85],
                  ['hip', 'Hip / Torso Pitch', -15, 70],
                  ['shoulder', 'Shoulder Swing', -20, 110],
                  ['elbow', 'Elbow Flexion', 0, 120],
                ].map(([key, label, min, max]) => (
                  <div key={key} className="control-group" style={{ marginBottom: '0.7rem' }}>
                    <div className="control-label-row">
                      <span>{label}</span>
                      <span className="control-val">{joints[key]}°</span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={joints[key]}
                      onChange={(e) =>
                        setJoints((prev) => ({ ...prev, [key]: parseInt(e.target.value, 10) }))
                      }
                    />
                  </div>
                ))}

                <div className="control-group" style={{ marginBottom: '1rem' }}>
                  <div className="control-label-row">
                    <span>Horizontal Acceleration ẍ (Dynamic ZMP)</span>
                    <span className="control-val">
                      {accel >= 0 ? '+' : ''}
                      {accel.toFixed(1)} m/s²
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-2.5"
                    max="2.5"
                    step="0.1"
                    value={accel}
                    onChange={(e) => setAccel(parseFloat(e.target.value))}
                  />
                </div>

                {/* Live Joint Torque Bars */}
                <div className="readout-cell-label" style={{ marginBottom: '0.45rem' }}>
                  Gravity-Compensated Joint Torques (N·m)
                </div>
                {[
                  ['Knee', fk.torques.knee, 180],
                  ['Hip', fk.torques.hip, 160],
                  ['Ankle', fk.torques.ankle, 120],
                  ['Shoulder', fk.torques.shoulder, 40],
                ].map(([lbl, tau, maxT]) => {
                  const pct = Math.min(100, (Math.abs(tau) / maxT) * 100);
                  return (
                    <div key={lbl} style={{ marginBottom: '0.45rem' }}>
                      <div className="control-label-row" style={{ fontSize: '0.76rem', marginBottom: '0.18rem' }}>
                        <span className="mono">{lbl}</span>
                        <span className="mono">{tau.toFixed(1)} N·m</span>
                      </div>
                      <div className="state-bar-track" style={{ height: '8px' }}>
                        <div
                          className="state-bar-fill"
                          style={{
                            width: `${pct}%`,
                            background: pct > 75 ? 'var(--vermilion)' : 'var(--cobalt)',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Tab 2: 3-Link Arm Jacobian IK Studio */}
      {labTab === 'ik' && (
        <div className="lab-analysis-grid">
          <div className="panel-card">
            <div className="panel-header">
              <span className="panel-title">Interactive 3-Link Arm Workspace · Click or Drag Target</span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--vermilion)' }}>
                x* = ({ikTarget.x.toFixed(2)}, {ikTarget.y.toFixed(2)}) m
              </span>
            </div>
            <div className="panel-body" style={{ display: 'flex', justifyContent: 'center', background: 'var(--canvas-sphere-bg)' }}>
              <svg
                ref={ikSvgRef}
                viewBox="0 0 420 320"
                style={{ width: '100%', maxWidth: '460px', cursor: 'crosshair', touchAction: 'none' }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  handleIkPointer(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (e.buttons === 1) handleIkPointer(e.clientX, e.clientY);
                }}
              >
                <circle cx="165" cy="225" r={1.02 * 145} fill="none" stroke="var(--border-medium)" strokeDasharray="4 3" />
                <line x1="12" y1="225" x2="408" y2="225" stroke="var(--border-hairline)" />
                <line x1="165" y1="12" x2="165" y2="308" stroke="var(--border-hairline)" />

                {(() => {
                  const pts = armFk.points.map((p) => ({ x: 165 + p.x * 145, y: 225 - p.y * 145 }));
                  const tgt = { x: 165 + ikTarget.x * 145, y: 225 - ikTarget.y * 145 };
                  return (
                    <>
                      <line x1={pts[0].x} y1={pts[0].y} x2={pts[1].x} y2={pts[1].y} stroke="var(--ink-primary)" strokeWidth="7" strokeLinecap="round" />
                      <line x1={pts[1].x} y1={pts[1].y} x2={pts[2].x} y2={pts[2].y} stroke="var(--cobalt)" strokeWidth="6" strokeLinecap="round" />
                      <line x1={pts[2].x} y1={pts[2].y} x2={pts[3].x} y2={pts[3].y} stroke="var(--ochre)" strokeWidth="4.8" strokeLinecap="round" />
                      {pts.slice(0, 3).map((pt, i) => (
                        <circle key={i} cx={pt.x} cy={pt.y} r="5.5" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2" />
                      ))}
                      <circle cx={pts[3].x} cy={pts[3].y} r="5" fill="var(--ochre)" />
                      <circle cx={tgt.x} cy={tgt.y} r="9" fill="none" stroke="var(--vermilion)" strokeWidth="2" />
                      <circle cx={tgt.x} cy={tgt.y} r="2.5" fill="var(--vermilion)" />
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <span className="panel-title">Live 2×3 Geometric Jacobian J(q) & Manipulability</span>
            </div>
            <div className="panel-body">
              <div className="control-group">
                <div className="control-label-row">
                  <span>DLS Singularity Damping λ</span>
                  <span className="control-val">{ikLambda.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.35"
                  step="0.01"
                  value={ikLambda}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setIkLambda(v);
                    setIkQ((prev) => solveArmIK(prev, ikTarget, v, 45));
                  }}
                />
              </div>

              <div className="readout-cell-label" style={{ marginBottom: '0.4rem' }}>
                Geometric Jacobian J(q) = ∂(x, y) / ∂(q₁, q₂, q₃)
              </div>
              <div
                className="mono"
                style={{
                  padding: '0.8rem 0.95rem',
                  background: 'var(--bg-recessed)',
                  borderRadius: '5px',
                  fontSize: '0.8rem',
                  lineHeight: 1.75,
                  marginBottom: '1rem',
                }}
              >
                <div>
                  [ {armFk.J[0].map((v) => v.toFixed(3).padStart(7, ' ')).join(' , ')} ]
                </div>
                <div>
                  [ {armFk.J[1].map((v) => v.toFixed(3).padStart(7, ' ')).join(' , ')} ]
                </div>
              </div>

              <div className="readout-grid">
                <div className="readout-cell">
                  <div className="readout-cell-label">Joint Solution (q₁,q₂,q₃)</div>
                  <div className="readout-cell-value" style={{ fontSize: '0.82rem' }}>
                    {(ikQ[0] * RAD).toFixed(1)}°, {(ikQ[1] * RAD).toFixed(1)}°, {(ikQ[2] * RAD).toFixed(1)}°
                  </div>
                </div>
                <div className="readout-cell">
                  <div className="readout-cell-label">Manipulability √det(JJᵀ)</div>
                  <div
                    className="readout-cell-value"
                    style={{ color: armFk.manipulability < 0.08 ? 'var(--vermilion)' : 'var(--malachite)' }}
                  >
                    {armFk.manipulability.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Live LIPM Gait & Capture Point Push Recovery */}
      {labTab === 'gait' && <LIPMGaitSimulator theme={theme} />}
    </div>
  );
}
