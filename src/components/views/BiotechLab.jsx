import React, { useState, useMemo } from 'react';
import {
  GENE_PRESETS,
  analyzeDNA,
  classifyMutation,
  simulateGeneCircuit,
  simulatePKPD,
  cleanDNA,
} from '../../engine/biotechEngine';

const BASES = ['A', 'T', 'C', 'G'];

/* ==========================================================================
   Workbench 1: CRISPR PAM Scanner & Codon Mutation Studio
   ========================================================================== */
function CrisprCodonWorkbench() {
  const [presetId, setPresetId] = useState(GENE_PRESETS[0].id);
  const activePreset = GENE_PRESETS.find((g) => g.id === presetId) || GENE_PRESETS[0];
  const [dna, setDna] = useState(activePreset.dna);

  const loadPreset = (id) => {
    const p = GENE_PRESETS.find((g) => g.id === id);
    if (!p) return;
    setPresetId(id);
    setDna(p.dna);
  };

  const info = useMemo(() => analyzeDNA(dna), [dna]);
  const mut = useMemo(() => classifyMutation(activePreset.dna, dna), [activePreset.dna, dna]);

  const cycleBase = (idx) => {
    const cur = info.dna[idx];
    const next = BASES[(BASES.indexOf(cur) + 1) % 4];
    setDna(info.dna.slice(0, idx) + next + info.dna.slice(idx + 1));
  };

  return (
    <>
      <div className="preset-summary-bar">
        <strong style={{ color: 'var(--ink-primary)' }}>Biological Context: </strong>
        {activePreset.desc}
      </div>

      <div className="lab-analysis-grid">
        <div className="panel-card">
          <div className="panel-header">
            <span className="panel-title">Coding DNA (5&apos; → 3&apos;) · Click Any Base to Mutate</span>
            <select
              id="biolab-gene-select"
              className="lab-select"
              value={presetId}
              onChange={(e) => loadPreset(e.target.value)}
            >
              {GENE_PRESETS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>

          <div className="panel-body">
            <div style={{ marginBottom: '0.9rem' }}>
              <label className="readout-cell-label" style={{ display: 'block', marginBottom: '0.35rem' }}>
                Direct Sequence Input (A/T/C/G, up to 60 bp)
              </label>
              <input
                type="text"
                className="glossary-search mono"
                style={{ marginBottom: 0, letterSpacing: '0.08em' }}
                value={dna}
                onChange={(e) => setDna(cleanDNA(e.target.value))}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
              {info.codons.map((c, ci) => (
                <div
                  key={ci}
                  style={{
                    padding: '0.4rem 0.5rem',
                    borderRadius: '5px',
                    border: '1px solid var(--border-medium)',
                    background: c.aa === 'STOP' ? 'var(--vermilion-soft)' : 'var(--bg-recessed)',
                    textAlign: 'center',
                    minWidth: '78px',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--ink-tertiary)' }}>
                    #{c.index}
                  </div>
                  <div style={{ display: 'flex', gap: '2px', justifyContent: 'center', margin: '0.2rem 0' }}>
                    {c.dna.split('').map((b, bi) => {
                      const idx = ci * 3 + bi;
                      const changed = b !== activePreset.dna[idx];
                      return (
                        <button
                          key={bi}
                          type="button"
                          onClick={() => cycleBase(idx)}
                          className="mono"
                          style={{
                            width: '21px',
                            height: '23px',
                            borderRadius: '3px',
                            border: changed ? '1.5px solid var(--vermilion)' : '1px solid var(--border-medium)',
                            background: changed ? 'var(--vermilion)' : 'var(--bg-surface)',
                            color: changed ? '#fff' : 'var(--ink-primary)',
                            fontWeight: 600,
                            fontSize: '0.74rem',
                            cursor: 'pointer',
                          }}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--cobalt)' }}>
                    {c.mrna}
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                    {c.aa}
                  </div>
                </div>
              ))}
            </div>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Mutation Impact</div>
                <div className="readout-cell-value" style={{ fontSize: '0.86rem', color: `var(--${mut.tone})` }}>
                  {mut.type}
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Biophysical Properties</div>
                <div className="readout-cell-value" style={{ fontSize: '0.86rem' }}>
                  {info.dna.length} bp · {info.gcPct.toFixed(0)}% GC · T_m {info.tm.toFixed(1)} °C
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '0.55rem' }}>
              {mut.detail}
            </p>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <span className="panel-title">SpCas9 `5&apos;-NGG-3&apos;` PAM Scanner & Cut Sites</span>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--cobalt)' }}>
              {info.pamSites.length} PAM site{info.pamSites.length === 1 ? '' : 's'} found
            </span>
          </div>
          <div className="panel-body">
            {info.pamSites.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                No `5&apos;-NGG-3&apos;` PAM motifs detected on the coding strand. Click bases to introduce `GG` or load the GC-Rich CRISPR preset!
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {info.pamSites.slice(0, 6).map((site, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '0.65rem 0.8rem',
                      borderRadius: '5px',
                      border: '1px solid var(--border-hairline)',
                      background: 'var(--bg-recessed)',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-tertiary)', marginBottom: '0.2rem' }}>
                      PAM @ bp {site.pamStart + 1} · DSB Cut @ bp {site.cutPos} (3 bp upstream)
                    </div>
                    <div className="mono" style={{ fontSize: '0.82rem', wordBreak: 'break-all' }}>
                      <span style={{ color: 'var(--ink-primary)' }}>{site.spacer || '(short 5\' flank)'}</span>
                      <span
                        style={{
                          marginLeft: '4px',
                          padding: '1px 5px',
                          borderRadius: '3px',
                          background: 'var(--vermilion)',
                          color: '#fff',
                          fontWeight: 600,
                        }}
                      >
                        {site.pamSeq}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="readout-cell" style={{ marginTop: '1rem' }}>
              <div className="readout-cell-label">Translated Polypeptide Chain</div>
              <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-primary)', marginTop: '0.25rem', lineHeight: 1.6 }}>
                {info.protein.length > 0 ? info.protein.join(' — ') : '(Truncated immediately at STOP)'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ==========================================================================
   Workbench 2: Synthetic Gene Circuit RK4 ODE Simulator (Toggle & Repressilator)
   ========================================================================== */
function GeneCircuitWorkbench() {
  const [circuitType, setCircuitType] = useState('toggle');
  const [alpha, setAlpha] = useState(6.0);
  const [hillN, setHillN] = useState(3.0);
  const [pulseStrength, setPulseStrength] = useState(5.0);

  const sim = useMemo(
    () =>
      simulateGeneCircuit({
        type: circuitType,
        alpha,
        hillN,
        pulseAt: 7.0,
        pulseStrength,
        duration: 24.0,
      }),
    [circuitType, alpha, hillN, pulseStrength]
  );

  const W = 680, H = 250, padL = 40, padB = 28, padT = 18, padR = 16;
  const maxVal = Math.max(alpha * 1.12, 4);
  const toX = (t) => padL + (t / 24) * (W - padL - padR);
  const toY = (v) => H - padB - (v / maxVal) * (H - padT - padB);
  const pathOf = (key) =>
    sim.series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.t).toFixed(1)} ${toY(p[key]).toFixed(1)}`).join(' ');

  return (
    <div className="lab-analysis-grid">
      <div className="panel-card">
        <div className="panel-header">
          <span className="panel-title">
            {circuitType === 'toggle'
              ? 'Gardner–Cantor–Collins Toggle Switch (1-Bit Cellular Memory)'
              : 'Elowitz–Leibler Repressilator (3-Gene Genetic Clock)'}
          </span>
          <div className="filter-strip">
            <button
              id="biolab-circuit-toggle"
              className={`filter-btn ${circuitType === 'toggle' ? 'active' : ''}`}
              onClick={() => setCircuitType('toggle')}
            >
              Toggle Switch
            </button>
            <button
              id="biolab-circuit-repressilator"
              className={`filter-btn ${circuitType === 'repressilator' ? 'active' : ''}`}
              onClick={() => setCircuitType('repressilator')}
            >
              Repressilator
            </button>
          </div>
        </div>
        <div className="panel-body">
          <div style={{ background: 'var(--canvas-sphere-bg)', borderRadius: '6px', padding: '0.6rem' }}>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--border-strong)" />
              <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--border-strong)" />

              {circuitType === 'toggle' && pulseStrength > 0 && (
                <rect
                  x={toX(7.0)}
                  y={padT}
                  width={toX(9.2) - toX(7.0)}
                  height={H - padT - padB}
                  fill="var(--ochre)"
                  opacity="0.14"
                />
              )}

              <path d={pathOf('a')} fill="none" stroke="var(--vermilion)" strokeWidth="2.6" />
              <path d={pathOf('b')} fill="none" stroke="var(--cobalt)" strokeWidth="2.6" />
              {circuitType === 'repressilator' && (
                <path d={pathOf('c')} fill="none" stroke="var(--ochre)" strokeWidth="2.4" strokeDasharray="5 3" />
              )}

              <text x={padL + 8} y={padT + 12} fontSize="10.5" fill="var(--vermilion)" className="mono">
                — Repressor A (u)
              </text>
              <text x={padL + 150} y={padT + 12} fontSize="10.5" fill="var(--cobalt)" className="mono">
                — Repressor B (v)
              </text>
              {circuitType === 'repressilator' ? (
                <text x={padL + 292} y={padT + 12} fontSize="10.5" fill="var(--ochre)" className="mono">
                  --- Repressor C (w)
                </text>
              ) : (
                <text x={toX(8.1)} y={padT + 12} textAnchor="middle" fontSize="9.5" fill="var(--ochre)" className="mono">
                  Inducer Pulse
                </text>
              )}
              <text x={W - padR} y={H - 6} textAnchor="end" fontSize="10" fill="var(--ink-tertiary)" className="mono">
                Time (dimensionless protein lifetimes)
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <span className="panel-title">Genetic Circuit Parameters (RK4 ODE Solver)</span>
        </div>
        <div className="panel-body">
          <div className="control-group">
            <div className="control-label-row">
              <span>Promoter Strength α</span>
              <span className="control-val">{alpha.toFixed(1)}</span>
            </div>
            <input type="range" min="1.5" max="10" step="0.5" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} />
          </div>

          <div className="control-group">
            <div className="control-label-row">
              <span>Hill Cooperativity n (Try dropping to 1.0!)</span>
              <span className="control-val">{hillN.toFixed(1)}</span>
            </div>
            <input type="range" min="1.0" max="5.0" step="0.2" value={hillN} onChange={(e) => setHillN(Number(e.target.value))} />
          </div>

          {circuitType === 'toggle' && (
            <div className="control-group">
              <div className="control-label-row">
                <span>Transient Inducer Pulse Strength (t = 7–9.2)</span>
                <span className="control-val">{pulseStrength.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                step="0.5"
                value={pulseStrength}
                onChange={(e) => setPulseStrength(Number(e.target.value))}
              />
            </div>
          )}

          <div className="readout-grid" style={{ marginTop: '0.8rem' }}>
            <div className="readout-cell">
              <div className="readout-cell-label">Dynamical Regime</div>
              <div
                className="readout-cell-value"
                style={{
                  fontSize: '0.86rem',
                  color: hillN >= 2.0 ? 'var(--malachite)' : 'var(--vermilion)',
                }}
              >
                {circuitType === 'toggle'
                  ? hillN < 1.8
                    ? 'Monostable (Memory Lost!)'
                    : sim.flipped
                      ? 'Bistable · Flipped to State B!'
                      : 'Bistable · Latched in State A'
                  : sim.oscillating
                    ? 'Sustained Genetic Clock'
                    : 'Damped (Raise n ≥ 2.4 & α ≥ 4)'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Workbench 3: Clinical PK/PD Multi-Dose Regimen Designer
   ========================================================================== */
function PKPDWorkbench() {
  const [doseMg, setDoseMg] = useState(200);
  const [intervalHr, setIntervalHr] = useState(8);
  const [halfLifeHr, setHalfLifeHr] = useState(6);
  const [vdL, setVdL] = useState(25);
  const [ec50, setEc50] = useState(6);

  const sim = useMemo(
    () => simulatePKPD({ doseMg, intervalHr, halfLifeHr, vdL, mec: 4, mtc: 18, ec50 }),
    [doseMg, intervalHr, halfLifeHr, vdL, ec50]
  );

  const W = 680, H = 250, padL = 42, padB = 28, padT = 16, padR = 16;
  const maxY = Math.max(24, sim.maxC * 1.12);
  const toX = (t) => padL + (t / 72) * (W - padL - padR);
  const toY = (c) => H - padB - (c / maxY) * (H - padT - padB);
  const d = sim.series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.t).toFixed(1)} ${toY(p.conc).toFixed(1)}`).join(' ');

  return (
    <div className="lab-analysis-grid">
      <div className="panel-card">
        <div className="panel-header">
          <span className="panel-title">72-Hour Plasma Concentration C(t) vs. Therapeutic Window</span>
          <span
            className="mono"
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              color: sim.toxicPct > 0 ? 'var(--vermilion)' : 'var(--malachite)',
            }}
          >
            {sim.toxicPct > 0 ? `TOXIC OVERDOSE (${sim.toxicPct}% of time)` : `SAFE WINDOW · ${sim.timeInWindowPct}% IN RANGE`}
          </span>
        </div>
        <div className="panel-body">
          <div style={{ background: 'var(--canvas-sphere-bg)', borderRadius: '6px', padding: '0.6rem' }}>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              <rect
                x={padL}
                y={toY(18)}
                width={W - padL - padR}
                height={toY(4) - toY(18)}
                fill="var(--malachite)"
                opacity="0.11"
              />
              <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--border-strong)" />
              <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--border-strong)" />
              <line x1={padL} y1={toY(18)} x2={W - padR} y2={toY(18)} stroke="var(--vermilion)" strokeDasharray="4 3" />
              <line x1={padL} y1={toY(4)} x2={W - padR} y2={toY(4)} stroke="var(--cobalt)" strokeDasharray="4 3" />
              <path d={d} fill="none" stroke="var(--ink-primary)" strokeWidth="2.3" />
              <text x={W - padR - 4} y={toY(18) - 4} textAnchor="end" fontSize="10" fill="var(--vermilion)" className="mono">
                MTC Toxic Ceiling (18 mg/L)
              </text>
              <text x={W - padR - 4} y={toY(4) + 12} textAnchor="end" fontSize="10" fill="var(--cobalt)" className="mono">
                MEC Minimum Effective (4 mg/L)
              </text>
              <text x={W - padR} y={H - 6} textAnchor="end" fontSize="10" fill="var(--ink-tertiary)" className="mono">
                Clinical Time (0 – 72 hours)
              </text>
            </svg>
          </div>

          <div className="readout-grid" style={{ marginTop: '0.85rem' }}>
            <div className="readout-cell">
              <div className="readout-cell-label">Steady-State Peak</div>
              <div className="readout-cell-value">{sim.ssPeak.toFixed(1)} mg/L</div>
            </div>
            <div className="readout-cell">
              <div className="readout-cell-label">Steady-State Trough</div>
              <div className="readout-cell-value">{sim.ssTrough.toFixed(1)} mg/L</div>
            </div>
            <div className="readout-cell">
              <div className="readout-cell-label">Clearance CL = kₑ · Vd</div>
              <div className="readout-cell-value">{(sim.ke * vdL).toFixed(2)} L/h</div>
            </div>
            <div className="readout-cell">
              <div className="readout-cell-label">Peak PD Efficacy</div>
              <div className="readout-cell-value">
                {Math.round((100 * sim.ssPeak) / (ec50 + sim.ssPeak))}% Eₘₐₓ
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <span className="panel-title">Clinical Dosing & ADME Controls</span>
        </div>
        <div className="panel-body">
          <div className="control-group">
            <div className="control-label-row">
              <span>Dose D</span>
              <span className="control-val">{doseMg} mg</span>
            </div>
            <input type="range" min="50" max="500" step="25" value={doseMg} onChange={(e) => setDoseMg(Number(e.target.value))} />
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
              <span>Plasma Half-Life t₁/₂</span>
              <span className="control-val">{halfLifeHr} h</span>
            </div>
            <input type="range" min="2" max="20" step="1" value={halfLifeHr} onChange={(e) => setHalfLifeHr(Number(e.target.value))} />
          </div>
          <div className="control-group">
            <div className="control-label-row">
              <span>Volume of Distribution Vd</span>
              <span className="control-val">{vdL} L</span>
            </div>
            <input type="range" min="10" max="60" step="5" value={vdL} onChange={(e) => setVdL(Number(e.target.value))} />
          </div>
          <div className="control-group">
            <div className="control-label-row">
              <span>Receptor Potency EC₅₀</span>
              <span className="control-val">{ec50} mg/L</span>
            </div>
            <input type="range" min="1" max="15" step="1" value={ec50} onChange={(e) => setEc50(Number(e.target.value))} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BiotechLab({ initialMode = 'crispr' }) {
  const [labTab, setLabTab] = useState(
    initialMode === 'circuit' || initialMode === 'pkpd' ? initialMode : 'crispr'
  );

  return (
    <div className="lab-layout">
      <div className="lab-toolbar">
        <div className="lab-toolbar-group">
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-tertiary)', textTransform: 'uppercase' }}>
            Workbench
          </span>
          <div className="filter-strip">
            <button
              id="biolab-tab-crispr"
              className={`filter-btn ${labTab === 'crispr' ? 'active' : ''}`}
              onClick={() => setLabTab('crispr')}
            >
              CRISPR & Codon Designer
            </button>
            <button
              id="biolab-tab-circuit"
              className={`filter-btn ${labTab === 'circuit' ? 'active' : ''}`}
              onClick={() => setLabTab('circuit')}
            >
              Synthetic Gene Circuits (ODE)
            </button>
            <button
              id="biolab-tab-pkpd"
              className={`filter-btn ${labTab === 'pkpd' ? 'active' : ''}`}
              onClick={() => setLabTab('pkpd')}
            >
              Clinical PK/PD Dosing Studio
            </button>
          </div>
        </div>
      </div>

      {labTab === 'crispr' && <CrisprCodonWorkbench />}
      {labTab === 'circuit' && <GeneCircuitWorkbench />}
      {labTab === 'pkpd' && <PKPDWorkbench />}
    </div>
  );
}
