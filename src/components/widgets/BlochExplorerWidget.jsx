import React, { useState } from 'react';
import BlochSphereCanvas from '../BlochSphereCanvas';
import { formatAnglePi } from '../../engine/complex';

const CARDINAL_STATES = [
  { label: '|0⟩', theta: 0, phi: 0 },
  { label: '|1⟩', theta: 180, phi: 0 },
  { label: '|+⟩', theta: 90, phi: 0 },
  { label: '|−⟩', theta: 90, phi: 180 },
  { label: '|i⟩', theta: 90, phi: 90 },
  { label: '|−i⟩', theta: 90, phi: 270 },
];

export default function BlochExplorerWidget({ theme }) {
  const [thetaDeg, setThetaDeg] = useState(60);
  const [phiDeg, setPhiDeg] = useState(45);

  const theta = (thetaDeg * Math.PI) / 180;
  const phi = (phiDeg * Math.PI) / 180;

  const x = Math.sin(theta) * Math.cos(phi);
  const y = Math.sin(theta) * Math.sin(phi);
  const z = Math.cos(theta);
  const p0 = Math.cos(theta / 2) ** 2;
  const p1 = Math.sin(theta / 2) ** 2;

  return (
    <div className="widget-frame" id="widget-bloch-explorer">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 4.1</span>
          <span className="widget-title">Interactive Bloch Sphere Parameterizer</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
          {CARDINAL_STATES.map((s) => (
            <button
              key={s.label}
              className="gate-key-btn"
              onClick={() => {
                setThetaDeg(s.theta);
                setPhiDeg(s.phi);
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <BlochSphereCanvas x={x} y={y} z={z} size={260} theme={theme} />
            <span className="instrument-hint" style={{ marginTop: '0.25rem' }}>
              Drag sphere to orbit camera
            </span>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Polar Angle θ (Latitude)</span>
                <span className="control-val">
                  {thetaDeg}° ({formatAnglePi(theta)})
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                step="1"
                value={thetaDeg}
                onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
              />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Azimuthal Phase φ (Longitude)</span>
                <span className="control-val">
                  {phiDeg}° ({formatAnglePi(phi)})
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="1"
                value={phiDeg}
                onChange={(e) => setPhiDeg(parseInt(e.target.value, 10))}
              />
            </div>

            <div className="ket-display-line" style={{ padding: '0.6rem 0.75rem', background: 'var(--bg-recessed)', borderRadius: '4px' }}>
              |ψ⟩ = {Math.cos(theta / 2).toFixed(3)}|0⟩ + e<sup>i·{formatAnglePi(phi)}</sup>({Math.sin(theta / 2).toFixed(3)})|1⟩
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">⟨X⟩, ⟨Y⟩, ⟨Z⟩</div>
                <div className="readout-cell-value" style={{ fontSize: '0.8rem' }}>
                  ({x.toFixed(2)}, {y.toFixed(2)}, {z.toFixed(2)})
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">P(|0⟩) / P(|1⟩)</div>
                <div className="readout-cell-value" style={{ fontSize: '0.84rem' }}>
                  {(p0 * 100).toFixed(1)}% / {(p1 * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
