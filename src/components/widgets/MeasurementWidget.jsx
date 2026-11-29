import React, { useState } from 'react';

const BASES = {
  Z: { name: 'Z Basis', k0: '|0⟩', k1: '|1⟩', axis: [0, 0, 1] },
  X: { name: 'X Basis', k0: '|+⟩', k1: '|−⟩', axis: [1, 0, 0] },
  Y: { name: 'Y Basis', k0: '|i⟩', k1: '|−i⟩', axis: [0, 1, 0] },
};

export default function MeasurementWidget() {
  const [thetaDeg, setThetaDeg] = useState(60);
  const [phiDeg, setPhiDeg] = useState(0);
  const [basis, setBasis] = useState('Z');
  const [counts, setCounts] = useState({ n0: 0, n1: 0, last: null });

  const theta = (thetaDeg * Math.PI) / 180;
  const phi = (phiDeg * Math.PI) / 180;
  const bx = Math.sin(theta) * Math.cos(phi);
  const by = Math.sin(theta) * Math.sin(phi);
  const bz = Math.cos(theta);

  const b = BASES[basis];
  const expectation = bx * b.axis[0] + by * b.axis[1] + bz * b.axis[2];
  const p0 = (1 + expectation) / 2;
  const p1 = 1 - p0;

  const total = counts.n0 + counts.n1;

  const runShots = (shots) => {
    let c0 = 0;
    let c1 = 0;
    let last = 0;
    for (let i = 0; i < shots; i++) {
      if (Math.random() < p0) {
        c0++;
        last = 0;
      } else {
        c1++;
        last = 1;
      }
    }
    setCounts((prev) => ({
      n0: prev.n0 + c0,
      n1: prev.n1 + c1,
      last,
    }));
  };

  const reset = () => setCounts({ n0: 0, n1: 0, last: null });

  return (
    <div className="widget-frame" id="widget-measurement-lab">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 6.1</span>
          <span className="widget-title">Born’s Rule & Multi-Basis Shot Sampler</span>
        </div>
        <div className="filter-strip">
          {Object.keys(BASES).map((k) => (
            <button
              key={k}
              className={`filter-btn ${basis === k ? 'active' : ''}`}
              onClick={() => {
                setBasis(k);
                reset();
              }}
            >
              {BASES[k].name}
            </button>
          ))}
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Prepared State Polar θ</span>
                <span className="control-val">{thetaDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                value={thetaDeg}
                onChange={(e) => {
                  setThetaDeg(parseInt(e.target.value, 10));
                  reset();
                }}
              />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Prepared State Phase φ</span>
                <span className="control-val">{phiDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={phiDeg}
                onChange={(e) => {
                  setPhiDeg(parseInt(e.target.value, 10));
                  reset();
                }}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1rem' }}>
              <button className="btn btn-primary btn-sm" onClick={() => runShots(1)}>
                Measure 1 Shot
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => runShots(25)}>
                +25 Shots
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => runShots(500)}>
                +500 Shots
              </button>
              <button className="btn btn-ghost btn-sm" onClick={reset}>
                Clear
              </button>
            </div>
          </div>

          <div>
            <div style={{ marginBottom: '0.9rem' }}>
              <div className="control-label-row">
                <span className="mono" style={{ fontWeight: 600 }}>
                  Outcome {b.k0} (+1)
                </span>
                <span className="control-val">
                  Born {(p0 * 100).toFixed(1)}% · Obs{' '}
                  {total > 0 ? `${((counts.n0 / total) * 100).toFixed(1)}% (${counts.n0})` : '—'}
                </span>
              </div>
              <div className="state-bar-track" style={{ height: '14px' }}>
                <div className="state-bar-fill" style={{ width: `${p0 * 100}%` }} />
                {total > 0 && (
                  <div
                    className="state-bar-shot"
                    style={{ left: `${(counts.n0 / total) * 100}%` }}
                    title="Empirical frequency"
                  />
                )}
              </div>
            </div>

            <div style={{ marginBottom: '0.9rem' }}>
              <div className="control-label-row">
                <span className="mono" style={{ fontWeight: 600 }}>
                  Outcome {b.k1} (−1)
                </span>
                <span className="control-val">
                  Born {(p1 * 100).toFixed(1)}% · Obs{' '}
                  {total > 0 ? `${((counts.n1 / total) * 100).toFixed(1)}% (${counts.n1})` : '—'}
                </span>
              </div>
              <div className="state-bar-track" style={{ height: '14px' }}>
                <div
                  className="state-bar-fill"
                  style={{ width: `${p1 * 100}%`, background: 'var(--ochre)' }}
                />
                {total > 0 && (
                  <div
                    className="state-bar-shot"
                    style={{ left: `${(counts.n1 / total) * 100}%` }}
                    title="Empirical frequency"
                  />
                )}
              </div>
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Total Shots</div>
                <div className="readout-cell-value">{total}</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Last Collapse</div>
                <div className="readout-cell-value" style={{ color: 'var(--vermilion)' }}>
                  {counts.last === null ? '—' : counts.last === 0 ? b.k0 : b.k1}
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Exact ⟨{basis}⟩</div>
                <div className="readout-cell-value">{expectation.toFixed(3)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
