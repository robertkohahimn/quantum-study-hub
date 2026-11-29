import React, { useState } from 'react';

const SIZES = [4, 8, 16, 32, 64];

export default function GroverWidget() {
  const [N, setN] = useState(16);
  const [k, setK] = useState(0);

  const theta = Math.asin(1 / Math.sqrt(N));
  const optimalK = Math.floor((Math.PI / 4) * Math.sqrt(N));
  const maxK = Math.max(optimalK * 2 + 2, 6);

  const angle = (2 * k + 1) * theta;
  const ampTarget = Math.sin(angle);
  const ampOther = Math.cos(angle);
  const probTarget = ampTarget * ampTarget;

  // SVG coordinates
  const cx = 130;
  const cy = 130;
  const R = 95;
  const vx = cx + ampOther * R;
  const vy = cy - ampTarget * R;

  // Initial state |s>
  const sx = cx + Math.cos(theta) * R;
  const sy = cy - Math.sin(theta) * R;

  return (
    <div className="widget-frame" id="widget-grover-geometry">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 11.1</span>
          <span className="widget-title">Grover’s 2D Geometric Rotation Plane</span>
        </div>
        <div className="filter-strip">
          {SIZES.map((n) => (
            <button
              key={n}
              className={`filter-btn ${N === n ? 'active' : ''}`}
              onClick={() => {
                setN(n);
                setK(0);
              }}
            >
              N={n}
            </button>
          ))}
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <svg viewBox="0 0 260 260" width="250" height="250" aria-label="Grover 2D rotation diagram">
              <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--border-medium)" strokeDasharray="3 3" />
              <line x1="20" y1={cy} x2="242" y2={cy} stroke="var(--border-medium)" />
              <line x1={cx} y1="18" x2={cx} y2="242" stroke="var(--border-medium)" />

              <text x="242" y={cy - 7} fontSize="11" fontFamily="IBM Plex Mono" fill="var(--ink-secondary)" textAnchor="end">|s⊥⟩</text>
              <text x={cx + 7} y="26" fontSize="11" fontFamily="IBM Plex Mono" fill="var(--vermilion)" fontWeight="600">|ω⟩ (Target)</text>

              {/* Initial superposition |s> ghost */}
              <line x1={cx} y1={cy} x2={sx} y2={sy} stroke="var(--ink-tertiary)" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx={sx} cy={sy} r="3" fill="var(--ink-tertiary)" />
              <text x={sx + 7} y={sy + 4} fontSize="10" fontFamily="IBM Plex Mono" fill="var(--ink-tertiary)">|s⟩</text>

              {/* Current state G^k |s> */}
              <line x1={cx} y1={cy} x2={vx} y2={vy} stroke="var(--vermilion)" strokeWidth="3" strokeLinecap="round" />
              <circle cx={vx} cy={vy} r="5" fill="var(--vermilion)" />

              {/* Projection onto |ω> */}
              <line x1={vx} y1={vy} x2={cx} y2={vy} stroke="var(--cobalt)" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx={cx} cy={vy} r="3" fill="var(--cobalt)" />
            </svg>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Grover Iterations (k)</span>
                <span className="control-val">
                  k = {k} {k === optimalK ? '· OPTIMAL' : k > optimalK ? '· OVER-ROTATED' : ''}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={maxK}
                step="1"
                value={k}
                onChange={(e) => setK(parseInt(e.target.value, 10))}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setK((v) => Math.max(0, v - 1))}>
                − Step
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => setK((v) => Math.min(maxK, v + 1))}>
                + Apply G = D·O
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => setK(optimalK)}>
                Jump to k_opt ({optimalK})
              </button>
            </div>

            <div style={{ marginBottom: '0.9rem' }}>
              <div className="control-label-row">
                <span>Target Detection Probability P(|ω⟩)</span>
                <span className="control-val" style={{ color: probTarget > 0.9 ? 'var(--malachite)' : 'var(--ink-primary)' }}>
                  {(probTarget * 100).toFixed(2)}%
                </span>
              </div>
              <div className="state-bar-track" style={{ height: '12px' }}>
                <div
                  className="state-bar-fill"
                  style={{
                    width: `${probTarget * 100}%`,
                    background: probTarget > 0.88 ? 'var(--malachite)' : 'var(--vermilion)',
                  }}
                />
              </div>
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Step Angle 2θ</div>
                <div className="readout-cell-value">{((2 * theta * 180) / Math.PI).toFixed(1)}°</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Optimal k ≈ (π/4)√N</div>
                <div className="readout-cell-value">{optimalK} queries</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Classical Avg.</div>
                <div className="readout-cell-value">{N / 2} queries</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
