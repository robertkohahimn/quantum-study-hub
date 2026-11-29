import React, { useState } from 'react';

/**
 * Interactive Distance-3 Rotated Surface Code (9 Data Qubits + 8 Stabilizers)
 * Data qubits indexed 0..8 on a 3x3 grid:
 *   0  1  2
 *   3  4  5
 *   6  7  8
 * Z-stabilizers detect X (bit-flip) errors.
 * X-stabilizers detect Z (phase-flip) errors.
 */

const DATA_COORDS = [
  { id: 0, x: 75, y: 75 },
  { id: 1, x: 165, y: 75 },
  { id: 2, x: 255, y: 75 },
  { id: 3, x: 75, y: 165 },
  { id: 4, x: 165, y: 165 },
  { id: 5, x: 255, y: 165 },
  { id: 6, x: 75, y: 255 },
  { id: 7, x: 165, y: 255 },
  { id: 8, x: 255, y: 255 },
];

// 4 interior weight-4 plaquettes + 4 boundary weight-2 stabilizers (rotated d=3 layout)
const STABILIZERS = [
  // Interior plaquettes
  {
    id: 'Z1',
    type: 'Z',
    qubits: [0, 1, 3, 4],
    cx: 120,
    cy: 120,
    path: 'M 75 75 L 165 75 L 165 165 L 75 165 Z',
  },
  {
    id: 'X1',
    type: 'X',
    qubits: [1, 2, 4, 5],
    cx: 210,
    cy: 120,
    path: 'M 165 75 L 255 75 L 255 165 L 165 165 Z',
  },
  {
    id: 'X2',
    type: 'X',
    qubits: [3, 4, 6, 7],
    cx: 120,
    cy: 210,
    path: 'M 75 165 L 165 165 L 165 255 L 75 255 Z',
  },
  {
    id: 'Z2',
    type: 'Z',
    qubits: [4, 5, 7, 8],
    cx: 210,
    cy: 210,
    path: 'M 165 165 L 255 165 L 255 255 L 165 255 Z',
  },
  // Boundary weight-2 stabilizers
  {
    id: 'X0',
    type: 'X',
    qubits: [0, 1],
    cx: 120,
    cy: 50,
    path: 'M 75 75 Q 120 26 165 75 Z',
  },
  {
    id: 'Z3',
    type: 'Z',
    qubits: [2, 5],
    cx: 280,
    cy: 120,
    path: 'M 255 75 Q 304 120 255 165 Z',
  },
  {
    id: 'Z0',
    type: 'Z',
    qubits: [3, 6],
    cx: 50,
    cy: 210,
    path: 'M 75 165 Q 26 210 75 255 Z',
  },
  {
    id: 'X3',
    type: 'X',
    qubits: [7, 8],
    cx: 210,
    cy: 280,
    path: 'M 165 255 Q 210 304 255 255 Z',
  },
];

export default function SurfaceCodeWidget() {
  const [mode, setMode] = useState('X'); // 'X' or 'Z'
  const [xErrors, setXErrors] = useState(new Set([4])); // Preload center X error so syndrome is immediately visible
  const [zErrors, setZErrors] = useState(new Set());

  const toggleQubit = (id) => {
    if (mode === 'X') {
      setXErrors((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    } else {
      setZErrors((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    }
  };

  const clearAll = () => {
    setXErrors(new Set());
    setZErrors(new Set());
  };

  // Compute stabilizer syndromes: Z checks anti-commute with X errors; X checks anti-commute with Z errors
  const syndromes = STABILIZERS.map((s) => {
    const errSet = s.type === 'Z' ? xErrors : zErrors;
    let count = 0;
    for (const q of s.qubits) {
      if (errSet.has(q)) count++;
    }
    return { ...s, triggered: count % 2 === 1 };
  });

  const activeSyndromes = syndromes.filter((s) => s.triggered);

  // Check if a silent logical X_L (top-to-bottom column, e.g. 0-3-6, 1-4-7, 2-5-8) or Z_L (left-to-right row) occurred
  const totalErrors = xErrors.size + zErrors.size;
  const logicalXParity =
    ([0, 1, 2].filter((q) => xErrors.has(q)).length % 2) === 1 && activeSyndromes.length === 0 && xErrors.size >= 3;
  const logicalZParity =
    ([0, 3, 6].filter((q) => zErrors.has(q)).length % 2) === 1 && activeSyndromes.length === 0 && zErrors.size >= 3;
  const logicalFailure = logicalXParity || logicalZParity;

  return (
    <div className="widget-frame" id="widget-surface-code">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 18.1</span>
          <span className="widget-title">Rotated Distance-3 Surface Code Syndrome Lattice</span>
        </div>
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <div className="filter-strip">
            <button className={`filter-btn ${mode === 'X' ? 'active' : ''}`} onClick={() => setMode('X')}>
              Inject X Error
            </button>
            <button className={`filter-btn ${mode === 'Z' ? 'active' : ''}`} onClick={() => setMode('Z')}>
              Inject Z Error
            </button>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={clearAll}>
            Clear
          </button>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div className="surface-grid-wrap">
            <svg viewBox="0 0 330 330" className="surface-svg" aria-label="Surface code 3x3 stabilizer lattice">
              {/* Stabilizer Plaquettes */}
              {syndromes.map((s) => {
                const baseFill =
                  s.type === 'Z' ? 'var(--cobalt-soft)' : 'var(--ochre-soft)';
                const fill = s.triggered ? 'var(--vermilion-mid)' : baseFill;
                const stroke = s.triggered
                  ? 'var(--vermilion)'
                  : s.type === 'Z'
                  ? 'var(--cobalt)'
                  : 'var(--ochre)';

                return (
                  <g key={s.id}>
                    <path
                      d={s.path}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={s.triggered ? 2.2 : 1.1}
                    />
                    <circle
                      cx={s.cx}
                      cy={s.cy}
                      r={13}
                      fill={s.triggered ? 'var(--vermilion)' : 'var(--bg-surface)'}
                      stroke={stroke}
                      strokeWidth="1.4"
                    />
                    <text
                      x={s.cx}
                      y={s.cy + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="10"
                      fontFamily="IBM Plex Mono"
                      fontWeight="600"
                      fill={s.triggered ? '#fff' : stroke}
                    >
                      {s.triggered ? '−1' : s.type}
                    </text>
                  </g>
                );
              })}

              {/* 9 Clickable Data Qubits */}
              {DATA_COORDS.map((q) => {
                const hasX = xErrors.has(q.id);
                const hasZ = zErrors.has(q.id);
                const label = hasX && hasZ ? 'Y' : hasX ? 'X' : hasZ ? 'Z' : `D${q.id}`;
                const hasErr = hasX || hasZ;

                return (
                  <g
                    key={q.id}
                    onClick={() => toggleQubit(q.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle
                      cx={q.x}
                      cy={q.y}
                      r="17"
                      fill={hasErr ? 'var(--ink-primary)' : 'var(--bg-elevated)'}
                      stroke={hasErr ? 'var(--vermilion)' : 'var(--ink-primary)'}
                      strokeWidth={hasErr ? 2.4 : 1.5}
                    />
                    <text
                      x={q.x}
                      y={q.y + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="11"
                      fontFamily="IBM Plex Mono"
                      fontWeight="600"
                      fill={hasErr ? 'var(--bg-surface)' : 'var(--ink-primary)'}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
            </svg>
            <span className="instrument-hint">
              Click any data qubit (D0–D8) to toggle an {mode} error. Try injecting a full vertical column of X errors (D0, D3, D6)!
            </span>
          </div>

          <div>
            <div
              style={{
                padding: '1rem 1.1rem',
                borderRadius: '6px',
                background: logicalFailure
                  ? 'var(--vermilion-soft)'
                  : activeSyndromes.length > 0
                  ? 'var(--ochre-soft)'
                  : 'var(--malachite-soft)',
                border: `1px solid ${
                  logicalFailure
                    ? 'var(--vermilion)'
                    : activeSyndromes.length > 0
                    ? 'var(--ochre)'
                    : 'var(--malachite)'
                }`,
                marginBottom: '1rem',
              }}
            >
              <div className="readout-cell-label">Decoder Status</div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.22rem',
                  fontWeight: 500,
                  margin: '0.2rem 0 0.35rem',
                  color: 'var(--ink-primary)',
                }}
              >
                {logicalFailure
                  ? 'Undetected Logical Error!'
                  : activeSyndromes.length > 0
                  ? `${activeSyndromes.length} Stabilizer Defect${activeSyndromes.length > 1 ? 's' : ''} Detected`
                  : totalErrors === 0
                  ? 'Clean Codespace (+1 All Stabilizers)'
                  : 'Trivial Stabilizer Loop (Logical State Intact)'}
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                {logicalFailure
                  ? 'Your weight-3 chain spans opposite boundaries, commuting with every stabilizer while silently flipping the encoded logical qubit!'
                  : activeSyndromes.length > 0
                  ? `Triggered checks: ${activeSyndromes.map((s) => s.id).join(', ')}. A single physical error uniquely identifies its location for recovery.`
                  : 'All 8 commuting stabilizer checks report +1 parity.'}
              </p>
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Code Parameters</div>
                <div className="readout-cell-value">[[9, 1, 3]]</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Physical Errors</div>
                <div className="readout-cell-value">
                  {xErrors.size} X · {zErrors.size} Z
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Guarantee</div>
                <div className="readout-cell-value">t = 1 error</div>
              </div>
            </div>

            <div style={{ marginTop: '0.9rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setXErrors(new Set([4]));
                  setZErrors(new Set());
                }}
              >
                Demo: Single X on D4
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setXErrors(new Set([0, 3, 6]));
                  setZErrors(new Set());
                }}
              >
                Demo: Logical X_L Chain
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
