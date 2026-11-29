import React, { useState, useMemo } from 'react';
import {
  analyzeDNA,
  classifyMutation,
  scoreCrisprMatch,
  simulateMichaelisMenten,
  simulateHillCurve,
  simulatePCR,
  simulatePKPD,
} from '../../engine/biotechEngine';

const BASES = ['A', 'T', 'C', 'G'];

/* ==========================================================================
   1. Ch. 1: Interactive DNA -> mRNA -> Protein Codon & Point-Mutation Workbench
   ========================================================================== */
export function CodonTranslatorWidget() {
  const refSeq = 'ATGGTGCATCTGACTCCTGAG';
  const [dna, setDna] = useState(refSeq);

  const info = useMemo(() => analyzeDNA(dna), [dna]);
  const mut = useMemo(() => classifyMutation(refSeq, dna), [dna]);

  const cycleBase = (idx) => {
    const cur = dna[idx];
    const next = BASES[(BASES.indexOf(cur) + 1) % 4];
    setDna(dna.slice(0, idx) + next + dna.slice(idx + 1));
  };

  return (
    <figure className="widget-card" aria-label="Interactive Codon Translator">
      <div className="widget-header">
        <div>
          <div className="widget-figure-num">Figure 1.1 · Central Dogma Compiler</div>
          <div className="widget-title">Click Any DNA Base to Trigger a Point Mutation (HBB Exon 1)</div>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setDna('ATGGTGCATCTGACTCCTGTG')}
            title="Introduce classic A→T sickle-cell missense mutation at position 20"
          >
            Sickle-Cell (A→T)
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => setDna(refSeq)}>
            Reset
          </button>
        </div>
      </div>

      <div className="widget-body">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
          {info.codons.map((c, ci) => (
            <div
              key={ci}
              style={{
                padding: '0.45rem 0.55rem',
                borderRadius: '5px',
                border: '1px solid var(--border-medium)',
                background: c.aa === 'STOP' ? 'var(--vermilion-soft)' : 'var(--bg-recessed)',
                textAlign: 'center',
                minWidth: '82px',
              }}
            >
              <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--ink-tertiary)', marginBottom: '0.25rem' }}>
                Codon {c.index}
              </div>
              <div style={{ display: 'flex', gap: '2px', justifyContent: 'center', marginBottom: '0.3rem' }}>
                {c.dna.split('').map((b, bi) => {
                  const gIdx = ci * 3 + bi;
                  const changed = b !== refSeq[gIdx];
                  return (
                    <button
                      key={bi}
                      type="button"
                      onClick={() => cycleBase(gIdx)}
                      title={`Click to mutate position ${gIdx + 1}`}
                      className="mono"
                      style={{
                        width: '22px',
                        height: '24px',
                        borderRadius: '3px',
                        border: changed ? '1.5px solid var(--vermilion)' : '1px solid var(--border-medium)',
                        background: changed ? 'var(--vermilion)' : 'var(--bg-surface)',
                        color: changed ? '#fff' : 'var(--ink-primary)',
                        fontWeight: 600,
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                      }}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--cobalt)' }}>
                {c.mrna}
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: c.aa === 'STOP' ? 'var(--vermilion)' : 'var(--ink-primary)',
                  marginTop: '0.12rem',
                }}
              >
                {c.aa}
              </div>
            </div>
          ))}
        </div>

        <div className="readout-grid">
          <div className="readout-cell">
            <div className="readout-cell-label">Mutation Classification</div>
            <div className="readout-cell-value" style={{ fontSize: '0.86rem', color: `var(--${mut.tone})` }}>
              {mut.type}
            </div>
          </div>
          <div className="readout-cell">
            <div className="readout-cell-label">GC Content & Duplex T_m</div>
            <div className="readout-cell-value" style={{ fontSize: '0.86rem' }}>
              {info.gcPct.toFixed(0)}% GC · {info.tm.toFixed(1)} °C
            </div>
          </div>
        </div>
        <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '0.55rem' }}>
          {mut.detail}
        </div>
      </div>
    </figure>
  );
}

/* ==========================================================================
   2. Ch. 3: Interactive Michaelis-Menten Enzyme Kinetics & Drug Inhibition
   ========================================================================== */
export function EnzymeKineticsWidget() {
  const [vmax, setVmax] = useState(100);
  const [km, setKm] = useState(20);
  const [inhConc, setInhConc] = useState(30);
  const [mode, setMode] = useState('competitive');

  const sim = useMemo(
    () => simulateMichaelisMenten({ vmax, km, inhConc, ki: 15, mode }),
    [vmax, km, inhConc, mode]
  );

  const W = 400, H = 200, padL = 38, padB = 26, padT = 14, padR = 16;
  const toX = (s) => padL + (s / 140) * (W - padL - padR);
  const toY = (v) => H - padB - (v / 140) * (H - padT - padB);

  const pathOf = (pts) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.s).toFixed(1)} ${toY(p.v).toFixed(1)}`).join(' ');

  return (
    <figure className="widget-card" aria-label="Michaelis-Menten Enzyme Kinetics">
      <div className="widget-header">
        <div>
          <div className="widget-figure-num">Figure 3.1 · Michaelis–Menten Kinetics</div>
          <div className="widget-title">Saturation Velocity & Competitive vs. Non-Competitive Drug Inhibitors</div>
        </div>
        <div className="filter-strip">
          {[
            ['none', 'No Drug'],
            ['competitive', 'Competitive'],
            ['noncompetitive', 'Non-Competitive'],
          ].map(([k, lbl]) => (
            <button key={k} className={`filter-btn ${mode === k ? 'active' : ''}`} onClick={() => setMode(k)}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ background: 'var(--canvas-sphere-bg)', borderRadius: '6px', padding: '0.5rem' }}>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--border-strong)" />
              <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--border-strong)" />
              {/* Vmax asymptote */}
              <line x1={padL} y1={toY(sim.effVmax)} x2={W - padR} y2={toY(sim.effVmax)} stroke="var(--cobalt)" strokeDasharray="4 3" opacity="0.65" />
              {/* Baseline uninhibited curve */}
              <path d={pathOf(sim.baseCurve)} fill="none" stroke="var(--ink-tertiary)" strokeWidth="1.6" strokeDasharray="4 3" />
              {/* Active curve */}
              <path d={pathOf(sim.curve)} fill="none" stroke="var(--vermilion)" strokeWidth="2.6" />
              {/* Half-max marker */}
              {sim.effKm <= 140 && (
                <circle cx={toX(sim.effKm)} cy={toY(sim.effVmax / 2)} r="4.5" fill="var(--vermilion)" />
              )}
              <text x={W - padR} y={H - 6} textAnchor="end" fontSize="9.5" fill="var(--ink-tertiary)" className="mono">
                Substrate [S] (µM)
              </text>
              <text x={padL + 4} y={padT + 9} fontSize="9.5" fill="var(--cobalt)" className="mono">
                Vmax(app) = {sim.effVmax.toFixed(0)}
              </text>
            </svg>
          </div>

          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Max Velocity V_max</span>
                <span className="control-val">{vmax} µM/s</span>
              </div>
              <input type="range" min="40" max="130" value={vmax} onChange={(e) => setVmax(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Intrinsic K_m</span>
                <span className="control-val">{km} µM</span>
              </div>
              <input type="range" min="5" max="60" value={km} onChange={(e) => setKm(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Inhibitor Drug [I] (K_i = 15 µM)</span>
                <span className="control-val">{inhConc} µM</span>
              </div>
              <input type="range" min="0" max="75" value={inhConc} onChange={(e) => setInhConc(Number(e.target.value))} />
            </div>
            <div className="readout-grid" style={{ marginTop: '0.6rem' }}>
              <div className="readout-cell">
                <div className="readout-cell-label">Apparent K_m</div>
                <div className="readout-cell-value">{sim.effKm.toFixed(1)} µM</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Apparent V_max</div>
                <div className="readout-cell-value">{sim.effVmax.toFixed(1)} µM/s</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

/* ==========================================================================
   3. Ch. 4: Interactive Hill Function Transcriptional Switch
   ========================================================================== */
export function HillSwitchWidget() {
  const [n, setN] = useState(3.0);
  const [kHalf, setKHalf] = useState(40);
  const [repressed, setRepressed] = useState(false);

  const pts = useMemo(() => simulateHillCurve({ kHalf, n, repressed }), [kHalf, n, repressed]);
  const ratio9010 = Math.pow(81, 1 / n);

  const W = 380, H = 185, padL = 34, padB = 26, padT = 14, padR = 14;
  const toX = (x) => padL + (x / 100) * (W - padL - padR);
  const toY = (y) => H - padB - y * (H - padT - padB);
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)}`).join(' ');

  return (
    <figure className="widget-card" aria-label="Interactive Hill Switch">
      <div className="widget-header">
        <div>
          <div className="widget-figure-num">Figure 4.1 · Biological Transistor</div>
          <div className="widget-title">Cooperativity (Hill Coefficient n) Sharpens Analog Input Into Digital Logic</div>
        </div>
        <div className="filter-strip">
          <button className={`filter-btn ${!repressed ? 'active' : ''}`} onClick={() => setRepressed(false)}>
            Activator
          </button>
          <button className={`filter-btn ${repressed ? 'active' : ''}`} onClick={() => setRepressed(true)}>
            Repressor (NOT)
          </button>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ background: 'var(--canvas-sphere-bg)', borderRadius: '6px', padding: '0.5rem' }}>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--border-strong)" />
              <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--border-strong)" />
              <line x1={toX(kHalf)} y1={padT} x2={toX(kHalf)} y2={H - padB} stroke="var(--cobalt)" strokeDasharray="3 3" opacity="0.6" />
              <path d={d} fill="none" stroke="var(--vermilion)" strokeWidth="2.6" />
              <circle cx={toX(kHalf)} cy={toY(0.5)} r="4.5" fill="var(--cobalt)" />
              <text x={W - padR} y={H - 6} textAnchor="end" fontSize="9.5" fill="var(--ink-tertiary)" className="mono">
                Transcription Factor [TF] (nM)
              </text>
            </svg>
          </div>
          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Cooperativity Hill n</span>
                <span className="control-val">{n.toFixed(1)}</span>
              </div>
              <input type="range" min="1.0" max="6.0" step="0.2" value={n} onChange={(e) => setN(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Half-Max Threshold K</span>
                <span className="control-val">{kHalf} nM</span>
              </div>
              <input type="range" min="15" max="80" value={kHalf} onChange={(e) => setKHalf(Number(e.target.value))} />
            </div>
            <div className="readout-grid" style={{ marginTop: '0.6rem' }}>
              <div className="readout-cell">
                <div className="readout-cell-label">10% → 90% Fold Ratio (81^1/n)</div>
                <div className="readout-cell-value">{ratio9010.toFixed(1)}×</div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Behavior</div>
                <div className="readout-cell-value" style={{ fontSize: '0.84rem' }}>
                  {n < 1.5 ? 'Graded Analog' : n < 3 ? 'Sigmoidal' : 'Digital Switch'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

/* ==========================================================================
   4. Ch. 7: Interactive PCR Exponential Amplification & Ct Simulator
   ========================================================================== */
export function PCRSimulatorWidget() {
  const [logCopies0, setLogCopies0] = useState(2); // 10^2 = 100 starting copies
  const [efficiency, setEfficiency] = useState(0.95);

  const copies0 = Math.pow(10, logCopies0);
  const sim = useMemo(() => simulatePCR({ copies0, efficiency, cycles: 38 }), [copies0, efficiency]);

  const W = 390, H = 185, padL = 36, padB = 26, padT = 14, padR = 14;
  const toX = (c) => padL + (c / 38) * (W - padL - padR);
  const toY = (lg) => H - padB - (lg / 10.5) * (H - padT - padB);
  const path = sim.data.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.cycle).toFixed(1)} ${toY(p.log10).toFixed(1)}`).join(' ');

  return (
    <figure className="widget-card" aria-label="Interactive PCR Simulator">
      <div className="widget-header">
        <div>
          <div className="widget-figure-num">Figure 7.1 · Quantitative PCR (qPCR)</div>
          <div className="widget-title">Exponential Doubling, Reagent Plateau & Cycle Threshold (C_t)</div>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ background: 'var(--canvas-sphere-bg)', borderRadius: '6px', padding: '0.5rem' }}>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--border-strong)" />
              <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--border-strong)" />
              {/* Detection threshold 10^7 */}
              <line x1={padL} y1={toY(7)} x2={W - padR} y2={toY(7)} stroke="var(--cobalt)" strokeDasharray="4 3" />
              <path d={path} fill="none" stroke="var(--vermilion)" strokeWidth="2.5" />
              {sim.ct !== null && (
                <circle cx={toX(sim.ct)} cy={toY(7)} r="4.5" fill="var(--cobalt)" />
              )}
              <text x={padL + 6} y={toY(7) - 5} fontSize="9" fill="var(--cobalt)" className="mono">
                qPCR Threshold (10⁷ copies)
              </text>
              <text x={W - padR} y={H - 6} textAnchor="end" fontSize="9.5" fill="var(--ink-tertiary)" className="mono">
                PCR Thermal Cycles (0–38)
              </text>
            </svg>
          </div>
          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Starting DNA Copies N₀</span>
                <span className="control-val">{copies0.toLocaleString()}</span>
              </div>
              <input type="range" min="0" max="5" step="1" value={logCopies0} onChange={(e) => setLogCopies0(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Per-Cycle Efficiency E</span>
                <span className="control-val">{Math.round(efficiency * 100)}%</span>
              </div>
              <input type="range" min="0.6" max="1.0" step="0.05" value={efficiency} onChange={(e) => setEfficiency(Number(e.target.value))} />
            </div>
            <div className="readout-grid" style={{ marginTop: '0.6rem' }}>
              <div className="readout-cell">
                <div className="readout-cell-label">Cycle Threshold C_t</div>
                <div className="readout-cell-value" style={{ color: 'var(--cobalt)' }}>
                  {sim.ct !== null ? `Cycle ${sim.ct}` : '> 38 (Neg)'}
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Copies @ Cycle 38</div>
                <div className="readout-cell-value" style={{ fontSize: '0.84rem' }}>
                  {sim.finalCopies.toExponential(1)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

/* ==========================================================================
   5. Ch. 9: Interactive CRISPR-Cas9 Seed vs. Distal Mismatch Cleavage Tester
   ========================================================================== */
export function CrisprMismatchWidget() {
  const target = 'GCATCTGACTCCTGAGGAGA';
  const [guide, setGuide] = useState(target);

  const result = useMemo(() => scoreCrisprMatch(target, guide), [guide]);

  const toggleMismatch = (idx) => {
    const cur = guide[idx];
    const next = cur === target[idx] ? BASES[(BASES.indexOf(cur) + 1) % 4] : target[idx];
    setGuide(guide.slice(0, idx) + next + guide.slice(idx + 1));
  };

  return (
    <figure className="widget-card" aria-label="CRISPR-Cas9 Mismatch Analyzer">
      <div className="widget-header">
        <div>
          <div className="widget-figure-num">Figure 9.1 · SpCas9 R-Loop Specificity</div>
          <div className="widget-title">Click Guide-RNA Bases to Test PAM-Proximal Seed vs. Distal Mismatches</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setGuide(target)}>
          Perfect Match
        </button>
      </div>

      <div className="widget-body">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px', alignItems: 'center', marginBottom: '0.85rem' }}>
          {result.positions.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => toggleMismatch(idx)}
              title={`Position ${p.pos} (${p.isSeed ? 'PAM-Proximal Seed' : 'Distal'}): click to toggle mismatch`}
              className="mono"
              style={{
                width: '28px',
                padding: '0.28rem 0',
                borderRadius: '4px',
                border: p.isSeed ? '1.5px solid var(--cobalt)' : '1px solid var(--border-medium)',
                background: p.match ? 'var(--bg-recessed)' : 'var(--vermilion)',
                color: p.match ? 'var(--ink-primary)' : '#fff',
                fontSize: '0.74rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <div>{p.guide}</div>
              <div style={{ fontSize: '0.58rem', opacity: 0.7 }}>{p.pos}</div>
            </button>
          ))}
          <span
            className="mono"
            style={{
              padding: '0.45rem 0.55rem',
              borderRadius: '4px',
              background: 'var(--ink-primary)',
              color: 'var(--bg-surface)',
              fontSize: '0.74rem',
              fontWeight: 600,
              marginLeft: '0.2rem',
            }}
          >
            AGG (PAM)
          </span>
        </div>

        <div className="readout-grid">
          <div className="readout-cell">
            <div className="readout-cell-label">Predicted Cas9 Cleavage</div>
            <div
              className="readout-cell-value"
              style={{ color: result.cleavagePct > 60 ? 'var(--malachite)' : 'var(--vermilion)' }}
            >
              {result.cleavagePct.toFixed(1)}%
            </div>
          </div>
          <div className="readout-cell">
            <div className="readout-cell-label">Seed / Distal Mismatches</div>
            <div className="readout-cell-value" style={{ fontSize: '0.86rem' }}>
              {result.seedMismatches} seed · {result.distalMismatches} distal
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

/* ==========================================================================
   6. Ch. 12: Interactive Multi-Dose PK/PD Therapeutic Window Simulator
   ========================================================================== */
export function PKPDWidget() {
  const [doseMg, setDoseMg] = useState(200);
  const [intervalHr, setIntervalHr] = useState(8);
  const [halfLifeHr, setHalfLifeHr] = useState(6);

  const sim = useMemo(
    () => simulatePKPD({ doseMg, intervalHr, halfLifeHr, vdL: 25, mec: 4, mtc: 18 }),
    [doseMg, intervalHr, halfLifeHr]
  );

  const W = 400, H = 195, padL = 36, padB = 26, padT = 14, padR = 14;
  const maxY = Math.max(24, sim.maxC * 1.1);
  const toX = (t) => padL + (t / 72) * (W - padL - padR);
  const toY = (c) => H - padB - (c / maxY) * (H - padT - padB);
  const d = sim.series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.t).toFixed(1)} ${toY(p.conc).toFixed(1)}`).join(' ');

  return (
    <figure className="widget-card" aria-label="PK/PD Therapeutic Window Simulator">
      <div className="widget-header">
        <div>
          <div className="widget-figure-num">Figure 12.1 · Clinical Pharmacokinetics</div>
          <div className="widget-title">Multi-Dose Plasma Concentration & Therapeutic Window (MEC–MTC)</div>
        </div>
      </div>

      <div className="widget-body">
        <div className="widget-split">
          <div style={{ background: 'var(--canvas-sphere-bg)', borderRadius: '6px', padding: '0.5rem' }}>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              {/* Shaded Therapeutic Window */}
              <rect
                x={padL}
                y={toY(18)}
                width={W - padL - padR}
                height={toY(4) - toY(18)}
                fill="var(--malachite)"
                opacity="0.11"
              />
              <line x1={padL} y1={toY(18)} x2={W - padR} y2={toY(18)} stroke="var(--vermilion)" strokeDasharray="4 3" />
              <line x1={padL} y1={toY(4)} x2={W - padR} y2={toY(4)} stroke="var(--cobalt)" strokeDasharray="4 3" />
              <path d={d} fill="none" stroke="var(--ink-primary)" strokeWidth="2.1" />
              <text x={W - padR - 4} y={toY(18) - 4} textAnchor="end" fontSize="8.8" fill="var(--vermilion)" className="mono">
                MTC Toxic (18 mg/L)
              </text>
              <text x={W - padR - 4} y={toY(4) + 11} textAnchor="end" fontSize="8.8" fill="var(--cobalt)" className="mono">
                MEC Effective (4 mg/L)
              </text>
            </svg>
          </div>
          <div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Dose D</span>
                <span className="control-val">{doseMg} mg</span>
              </div>
              <input type="range" min="50" max="400" step="25" value={doseMg} onChange={(e) => setDoseMg(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Dosing Interval τ</span>
                <span className="control-val">every {intervalHr} h</span>
              </div>
              <input type="range" min="4" max="24" step="2" value={intervalHr} onChange={(e) => setIntervalHr(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label-row">
                <span>Drug Half-Life t₁/₂</span>
                <span className="control-val">{halfLifeHr} h</span>
              </div>
              <input type="range" min="2" max="16" step="1" value={halfLifeHr} onChange={(e) => setHalfLifeHr(Number(e.target.value))} />
            </div>
            <div className="readout-grid" style={{ marginTop: '0.55rem' }}>
              <div className="readout-cell">
                <div className="readout-cell-label">Time in Safe Window</div>
                <div className="readout-cell-value" style={{ color: sim.toxicPct > 0 ? 'var(--vermilion)' : 'var(--malachite)' }}>
                  {sim.timeInWindowPct}% {sim.toxicPct > 0 ? '⚠ Toxic' : 'Safe'}
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Steady Peak / Trough</div>
                <div className="readout-cell-value" style={{ fontSize: '0.84rem' }}>
                  {sim.ssPeak.toFixed(1)} / {sim.ssTrough.toFixed(1)} mg/L
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
