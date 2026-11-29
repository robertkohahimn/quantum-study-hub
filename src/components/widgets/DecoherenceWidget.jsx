import React, { useState } from 'react';
import BlochSphereCanvas from '../BlochSphereCanvas';

export default function DecoherenceWidget({ theme }) {
  const [initState, setInitState] = useState('plus');
  const [t1, setT1] = useState(100); // μs
  const [tPhi, setTPhi] = useState(80); // μs pure dephasing
  const [time, setTime] = useState(35); // μs elapsed

  // Effective T2 satisfies 1/T2 = 1/(2T1) + 1/T_phi
  const invT2 = 1 / (2 * t1) + 1 / tPhi;
  const t2 = 1 / invT2;

  const initial =
    initState === 'plus'
      ? { x: 1, y: 0, z: 0 }
      : initState === 'one'
      ? { x: 0, y: 0, z: -1 }
      : { x: Math.SQRT1_2, y: 0, z: -Math.SQRT1_2 };

  const decay1 = Math.exp(-time / t1);
  const decay2 = Math.exp(-time / t2);

  // Bloch vector evolution under T1 amplitude damping + T2 dephasing:
  // x(t) = x0 * e^(-t/T2), y(t) = y0 * e^(-t/T2), z(t) = 1 - (1 - z0) * e^(-t/T1)
  const bx = initial.x * decay2;
  const by = initial.y * decay2;
  const bz = 1 - (1 - initial.z) * decay1;

  const r = Math.hypot(bx, by, bz);
  const purity = 0.5 * (1 + r * r);

  const rho00 = (1 + bz) / 2;
  const rho11 = (1 - bz) / 2;
  const rho01 = bx / 2;

  return (
    <div className="widget-frame" id="widget-decoherence">
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-index">Figure 14.1</span>
          <span className="widget-title">T₁ Relaxation & T₂ Dephasing Simulator</span>
        </div>
        <div className="filter-strip">
          <button className={`filter-btn ${initState === 'plus' ? 'active' : ''}`} onClick={() => setInitState('plus')}>
            Start |+⟩
          </button>
          <button className={`filter-btn ${initState === 'one' ? 'active' : ''}`} onClick={() => setInitState('one')}>
            Start |1⟩
          </button>
          <button className={`filter-btn ${initState === 'tilted' ? 'active' : ''}`} onClick={() => setInitState('tilted')}>
            Start Tilted
          </button>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <BlochSphereCanvas x={bx} y={by} z={bz} size={250} theme={theme} />
            <span className="instrument-hint" style={{ marginTop: '0.2rem' }}>
              Notice the vector contracting inside the sphere (r = {r.toFixed(2)})
            </span>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Elapsed Idle Time t</span>
                <span className="control-val">{time} μs</span>
              </div>
              <input type="range" min="0" max="250" step="1" value={time} onChange={(e) => setTime(parseInt(e.target.value, 10))} />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Energy Relaxation Time T₁</span>
                <span className="control-val">{t1} μs</span>
              </div>
              <input type="range" min="20" max="250" step="5" value={t1} onChange={(e) => setT1(parseInt(e.target.value, 10))} />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Pure Dephasing Time T_φ</span>
                <span className="control-val">{tPhi} μs (⇒ T₂ = {t2.toFixed(1)} μs)</span>
              </div>
              <input type="range" min="15" max="300" step="5" value={tPhi} onChange={(e) => setTPhi(parseInt(e.target.value, 10))} />
            </div>

            <div
              className="mono"
              style={{
                padding: '0.65rem 0.85rem',
                background: 'var(--bg-recessed)',
                borderRadius: '4px',
                fontSize: '0.78rem',
                lineHeight: 1.6,
              }}
            >
              <div>ρ(t) = [ {rho00.toFixed(3)} , &nbsp;{rho01.toFixed(3)} ]</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[ {rho01.toFixed(3)} , &nbsp;{rho11.toFixed(3)} ]</div>
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Purity Tr(ρ²)</div>
                <div className="readout-cell-value" style={{ color: purity < 0.75 ? 'var(--vermilion)' : 'var(--malachite)' }}>
                  {purity.toFixed(3)}
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Coherence |ρ₀₁|</div>
                <div className="readout-cell-value">{Math.abs(rho01).toFixed(3)}</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">T₂ / T₁ Ratio</div>
                <div className="readout-cell-value">{(t2 / t1).toFixed(2)} (≤ 2)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
