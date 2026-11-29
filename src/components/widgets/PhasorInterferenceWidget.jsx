import React, { useState } from 'react';
import { formatAnglePi } from '../../engine/complex';

export default function PhasorInterferenceWidget() {
  const [r1, setR1] = useState(0.5);
  const [r2, setR2] = useState(0.5);
  const [deltaDeg, setDeltaDeg] = useState(180);

  const deltaRad = (deltaDeg * Math.PI) / 180;
  const x1 = r1;
  const y1 = 0;
  const x2 = r2 * Math.cos(deltaRad);
  const y2 = r2 * Math.sin(deltaRad);
  const rx = x1 + x2;
  const ry = y1 + y2;
  const prob = rx * rx + ry * ry;
  const classicalSum = r1 * r1 + r2 * r2;
  const interferenceTerm = 2 * r1 * r2 * Math.cos(deltaRad);

  const cx = 130;
  const cy = 120;
  const scale = 88;

  const p1x = cx + x1 * scale;
  const p1y = cy - y1 * scale;
  const sumX = cx + rx * scale;
  const sumY = cy - ry * scale;

  return (
    <div className="widget-frame" id="widget-phasor-interference">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 1.1</span>
          <span className="widget-title">Complex Amplitude Interference Workbench</span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => { setR1(0.5); setR2(0.5); setDeltaDeg(0); }}
          >
            Constructive (0°)
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => { setR1(0.5); setR2(0.5); setDeltaDeg(90); }}
          >
            Orthogonal (90°)
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => { setR1(0.5); setR2(0.5); setDeltaDeg(180); }}
          >
            Destructive (180°)
          </button>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <svg viewBox="0 0 260 240" width="260" height="240" aria-label="Argand plane phasor addition">
              <circle cx={cx} cy={cy} r={scale} fill="none" stroke="var(--border-medium)" strokeDasharray="3 3" />
              <circle cx={cx} cy={cy} r={scale * 0.5} fill="none" stroke="var(--border-hairline)" />
              <line x1="20" y1={cy} x2="240" y2={cy} stroke="var(--border-hairline)" />
              <line x1={cx} y1="15" x2={cx} y2="225" stroke="var(--border-hairline)" />

              <text x="236" y={cy - 6} fontSize="10" fontFamily="IBM Plex Mono" fill="var(--ink-tertiary)" textAnchor="end">Re</text>
              <text x={cx + 6} y="24" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--ink-tertiary)">Im</text>

              {/* Path 1 vector */}
              <line x1={cx} y1={cy} x2={p1x} y2={p1y} stroke="var(--cobalt)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx={p1x} cy={p1y} r="3.5" fill="var(--cobalt)" />

              {/* Path 2 vector tip-to-tail */}
              <line x1={p1x} y1={p1y} x2={sumX} y2={sumY} stroke="var(--ochre)" strokeWidth="2.5" strokeDasharray="4 2" strokeLinecap="round" />
              <circle cx={sumX} cy={sumY} r="3.5" fill="var(--ochre)" />

              {/* Resultant vector α1 + α2 */}
              {prob > 1e-4 ? (
                <>
                  <line x1={cx} y1={cy} x2={sumX} y2={sumY} stroke="var(--vermilion)" strokeWidth="3" strokeLinecap="round" />
                  <circle cx={sumX} cy={sumY} r="4.5" fill="var(--vermilion)" />
                </>
              ) : (
                <circle cx={cx} cy={cy} r="6" fill="none" stroke="var(--vermilion)" strokeWidth="2" />
              )}

              <text x="16" y="232" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--cobalt)">■ α₁</text>
              <text x="64" y="232" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--ochre)">┄ α₂</text>
              <text x="116" y="232" fontSize="10" fontFamily="IBM Plex Mono" fill="var(--vermilion)">■ α₁ + α₂</text>
            </svg>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Path 1 Magnitude |α₁|</span>
                <span className="control-val">{r1.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.707"
                step="0.01"
                value={r1}
                onChange={(e) => setR1(parseFloat(e.target.value))}
              />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Path 2 Magnitude |α₂|</span>
                <span className="control-val">{r2.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.707"
                step="0.01"
                value={r2}
                onChange={(e) => setR2(parseFloat(e.target.value))}
              />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Relative Phase Δφ</span>
                <span className="control-val">{deltaDeg}° ({formatAnglePi(deltaRad)})</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="1"
                value={deltaDeg}
                onChange={(e) => setDeltaDeg(parseInt(e.target.value, 10))}
              />
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Classical Sum</div>
                <div className="readout-cell-value">{(classicalSum * 100).toFixed(1)}%</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Interference Term</div>
                <div
                  className="readout-cell-value"
                  style={{
                    color:
                      interferenceTerm > 0.005
                        ? 'var(--malachite)'
                        : interferenceTerm < -0.005
                        ? 'var(--vermilion)'
                        : 'var(--ink-primary)',
                  }}
                >
                  {interferenceTerm >= 0 ? '+' : ''}
                  {(interferenceTerm * 100).toFixed(1)}%
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Quantum P = |α₁+α₂|²</div>
                <div className="readout-cell-value" style={{ color: 'var(--cobalt)' }}>
                  {(prob * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
