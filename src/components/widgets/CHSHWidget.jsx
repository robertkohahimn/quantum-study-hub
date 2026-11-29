import React, { useState } from 'react';

export default function CHSHWidget() {
  const [a, setA] = useState(0);
  const [aPrime, setAPrime] = useState(45);
  const [b, setB] = useState(22.5);
  const [bPrime, setBPrime] = useState(67.5);

  const corr = (ang1, ang2) => -Math.cos((2 * (ang1 - ang2) * Math.PI) / 180);

  const eAB = corr(a, b);
  const eABp = corr(a, bPrime);
  const eApB = corr(aPrime, b);
  const eApBp = corr(aPrime, bPrime);

  const S = Math.abs(eAB - eABp + eApB + eApBp);
  const violated = S > 2.0001;
  const maxScale = 3.0;

  return (
    <div className="widget-frame" id="widget-chsh-bell">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 8.1</span>
          <span className="widget-title">CHSH Bell Nonlocality Experiment</span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setA(0);
              setAPrime(45);
              setB(22.5);
              setBPrime(67.5);
            }}
          >
            Optimal Quantum (2√2)
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setA(0);
              setAPrime(90);
              setB(0);
              setBPrime(90);
            }}
          >
            Aligned (Classical)
          </button>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Alice Analyzer a</span>
                <span className="control-val">{a.toFixed(1)}°</span>
              </div>
              <input type="range" min="0" max="180" step="2.5" value={a} onChange={(e) => setA(parseFloat(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Alice Analyzer a′</span>
                <span className="control-val">{aPrime.toFixed(1)}°</span>
              </div>
              <input type="range" min="0" max="180" step="2.5" value={aPrime} onChange={(e) => setAPrime(parseFloat(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Bob Analyzer b</span>
                <span className="control-val">{b.toFixed(1)}°</span>
              </div>
              <input type="range" min="0" max="180" step="2.5" value={b} onChange={(e) => setB(parseFloat(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Bob Analyzer b′</span>
                <span className="control-val">{bPrime.toFixed(1)}°</span>
              </div>
              <input type="range" min="0" max="180" step="2.5" value={bPrime} onChange={(e) => setBPrime(parseFloat(e.target.value))} />
            </div>
          </div>

          <div>
            <div
              style={{
                padding: '1rem 1.15rem',
                background: violated ? 'var(--vermilion-soft)' : 'var(--bg-recessed)',
                border: `1px solid ${violated ? 'var(--vermilion)' : 'var(--border-medium)'}`,
                borderRadius: '6px',
                marginBottom: '1rem',
              }}
            >
              <div className="readout-cell-label">Measured CHSH Parameter |S|</div>
              <div
                className="mono"
                style={{
                  fontSize: '2rem',
                  fontWeight: 600,
                  color: violated ? 'var(--vermilion)' : 'var(--ink-primary)',
                  lineHeight: 1.15,
                  margin: '0.25rem 0',
                }}
              >
                {S.toFixed(4)}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                {violated
                  ? 'Bell inequality VIOLATED — impossible under any local hidden-variable theory.'
                  : 'Within classical local hidden-variable bound (|S| ≤ 2.000).'}
              </div>

              {/* Scale Meter */}
              <div style={{ position: 'relative', height: '14px', background: 'var(--bg-recessed-deep)', borderRadius: '3px', marginTop: '0.85rem' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${Math.min(100, (S / maxScale) * 100)}%`,
                    background: violated ? 'var(--vermilion)' : 'var(--cobalt)',
                    borderRadius: '3px',
                    transition: 'width 160ms ease',
                  }}
                />
                {/* Classical threshold marker at 2.0 */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${(2 / maxScale) * 100}%`,
                    top: '-4px',
                    bottom: '-4px',
                    width: '2px',
                    background: 'var(--ink-primary)',
                  }}
                  title="Classical LHV Bound = 2.0"
                />
                {/* Tsirelson marker at 2√2 */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${((2 * Math.SQRT2) / maxScale) * 100}%`,
                    top: '-4px',
                    bottom: '-4px',
                    width: '2px',
                    background: 'var(--malachite)',
                  }}
                  title="Tsirelson Quantum Bound = 2√2"
                />
              </div>
              <div
                className="mono"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.67rem',
                  color: 'var(--ink-tertiary)',
                  marginTop: '0.4rem',
                }}
              >
                <span>0</span>
                <span>Classical ≤ 2.0</span>
                <span>2√2 ≈ 2.83</span>
              </div>
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">E(a, b)</div>
                <div className="readout-cell-value">{eAB.toFixed(3)}</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">E(a, b′)</div>
                <div className="readout-cell-value">{eABp.toFixed(3)}</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">E(a′, b)</div>
                <div className="readout-cell-value">{eApB.toFixed(3)}</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">E(a′, b′)</div>
                <div className="readout-cell-value">{eApBp.toFixed(3)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
