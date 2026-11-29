import React, { useState, useMemo } from 'react';
import {
  CIRCUIT_PRESETS,
  GATE_DEFINITIONS,
  simulateCircuit,
  getBasisStates,
  getQubitBlochInfo,
  sampleMeasurements,
  exportOpenQASM,
} from '../../engine/quantumSimulator';
import { formatComplex, formatAnglePi } from '../../engine/complex';
import BlochSphereCanvas from '../BlochSphereCanvas';

const ANGLE_OPTIONS = [
  { label: 'π/4', value: Math.PI / 4 },
  { label: 'π/3', value: Math.PI / 3 },
  { label: 'π/2', value: Math.PI / 2 },
  { label: '2π/3', value: (2 * Math.PI) / 3 },
  { label: 'π', value: Math.PI },
];

const PALETTE_GROUPS = [
  { label: 'Core', gates: ['H', 'X', 'Y', 'Z'] },
  { label: 'Phase', gates: ['S', 'Sdg', 'T', 'Tdg', 'SX'] },
  { label: 'Rotate', gates: ['Rx', 'Ry', 'Rz'] },
  { label: 'Multi', gates: ['CX', 'CZ', 'SWAP', 'CCX'] },
];

function PhaseDisc({ magnitude, phase }) {
  const rMax = 12;
  const r = Math.max(0, Math.min(rMax, magnitude * rMax));
  const cx = 16;
  const cy = 16;
  const vx = cx + r * Math.cos(phase);
  const vy = cy - r * Math.sin(phase);

  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <circle
        cx={cx}
        cy={cy}
        r={rMax}
        fill="var(--bg-surface)"
        stroke="var(--border-medium)"
        strokeWidth="1"
      />
      {magnitude > 1e-4 && (
        <>
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="var(--cobalt-soft)"
            stroke="var(--cobalt)"
            strokeWidth="1"
          />
          <line
            x1={cx}
            y1={cy}
            x2={vx}
            y2={vy}
            stroke="var(--vermilion)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx={vx} cy={vy} r="1.8" fill="var(--vermilion)" />
        </>
      )}
    </svg>
  );
}

export default function QuantumLab({ initialPresetId, theme }) {
  const initialPreset =
    CIRCUIT_PRESETS.find((p) => p.id === initialPresetId) || CIRCUIT_PRESETS[0];

  const [presetId, setPresetId] = useState(initialPreset.id);
  const [numQubits, setNumQubits] = useState(initialPreset.numQubits);
  const [numSteps, setNumSteps] = useState(Math.max(initialPreset.numSteps, 6));
  const [operations, setOperations] = useState(() =>
    initialPreset.operations.map((op) => ({ ...op }))
  );
  const [activePresetSummary, setActivePresetSummary] = useState(
    initialPreset.summary
  );

  const [selectedTool, setSelectedTool] = useState('H');
  const [selectedAngle, setSelectedAngle] = useState(Math.PI / 2);
  const [pendingMulti, setPendingMulti] = useState(null); // { step, qubits: number[] }
  const [inspectSlice, setInspectSlice] = useState(null); // null => final step
  const [shotResults, setShotResults] = useState(null);
  const [rightTab, setRightTab] = useState('bloch'); // 'bloch' | 'qasm'
  const [copiedQasm, setCopiedQasm] = useState(false);

  const loadPreset = (id) => {
    const found = CIRCUIT_PRESETS.find((p) => p.id === id) || CIRCUIT_PRESETS[0];
    setPresetId(found.id);
    setNumQubits(found.numQubits);
    setNumSteps(Math.max(found.numSteps, 6));
    setOperations(found.operations.map((op) => ({ ...op })));
    setActivePresetSummary(found.summary);
    setPendingMulti(null);
    setInspectSlice(null);
    setShotResults(null);
  };

  const { timeline } = useMemo(
    () => simulateCircuit(numQubits, numSteps, operations),
    [numQubits, numSteps, operations]
  );

  const effectiveSlice =
    inspectSlice === null
      ? numSteps
      : Math.max(0, Math.min(numSteps, inspectSlice));

  const currentState = timeline[effectiveSlice] || timeline[timeline.length - 1];

  const basisStates = useMemo(
    () => getBasisStates(currentState, numQubits),
    [currentState, numQubits]
  );

  const blochInfos = useMemo(
    () =>
      Array.from({ length: numQubits }, (_, q) =>
        getQubitBlochInfo(currentState, numQubits, q)
      ),
    [currentState, numQubits]
  );

  const qasmText = useMemo(
    () => exportOpenQASM(numQubits, numSteps, operations),
    [numQubits, numSteps, operations]
  );

  const findOpAt = (step, qubit) =>
    operations.find(
      (op) =>
        op.step === step &&
        (op.target === qubit || op.control === qubit || op.control2 === qubit)
    );

  const removeOp = (opId) => {
    setOperations((prev) => prev.filter((o) => o.id !== opId));
    setShotResults(null);
    setActivePresetSummary('');
  };

  const handleCellClick = (step, qubit) => {
    const existing = findOpAt(step, qubit);

    // If eraser mode or clicking an existing gate when not completing a multi-qubit gate
    if (selectedTool === 'ERASE') {
      if (existing) removeOp(existing.id);
      setPendingMulti(null);
      return;
    }

    const def = GATE_DEFINITIONS[selectedTool];
    if (!def) return;

    if (def.arity === 1) {
      setPendingMulti(null);
      // Clicking same cell toggles/replaces
      if (existing && existing.type === selectedTool && existing.target === qubit) {
        removeOp(existing.id);
        return;
      }
      setOperations((prev) => {
        const cleaned = existing ? prev.filter((o) => o.id !== existing.id) : prev;
        return [
          ...cleaned,
          {
            id: `op-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            step,
            type: selectedTool,
            target: qubit,
            angle: def.parametric ? selectedAngle : undefined,
          },
        ];
      });
      setShotResults(null);
      setActivePresetSummary('');
      return;
    }

    // Multi-qubit gate (arity 2 or 3)
    if (existing && (!pendingMulti || pendingMulti.step !== step)) {
      removeOp(existing.id);
      return;
    }

    if (!pendingMulti || pendingMulti.step !== step) {
      setPendingMulti({ step, qubits: [qubit] });
      return;
    }

    if (pendingMulti.qubits.includes(qubit)) {
      setPendingMulti(null);
      return;
    }

    const picked = [...pendingMulti.qubits, qubit];
    if (picked.length < def.arity) {
      setPendingMulti({ step, qubits: picked });
      return;
    }

    // Commit multi-qubit gate, removing any colliding ops on those wires at this step
    setOperations((prev) => {
      const cleaned = prev.filter(
        (o) =>
          o.step !== step ||
          (!picked.includes(o.target) &&
            !picked.includes(o.control) &&
            !picked.includes(o.control2))
      );
      const newOp =
        def.arity === 2
          ? {
              id: `op-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              step,
              type: selectedTool,
              control: picked[0],
              target: picked[1],
            }
          : {
              id: `op-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              step,
              type: selectedTool,
              control: picked[0],
              control2: picked[1],
              target: picked[2],
            };
      return [...cleaned, newOp];
    });
    setPendingMulti(null);
    setShotResults(null);
    setActivePresetSummary('');
  };

  const handleClearCircuit = () => {
    setOperations([]);
    setPendingMulti(null);
    setInspectSlice(null);
    setShotResults(null);
    setActivePresetSummary('');
  };

  const handleRunShots = (nShots) => {
    const res = sampleMeasurements(currentState, numQubits, nShots);
    setShotResults({ shots: nShots, counts: res });
  };

  const handleCopyQasm = () => {
    navigator.clipboard?.writeText(qasmText);
    setCopiedQasm(true);
    setTimeout(() => setCopiedQasm(false), 1600);
  };

  const selectedDef = GATE_DEFINITIONS[selectedTool];

  return (
    <div className="lab-layout">
      {/* Top Instrument Bar */}
      <div className="lab-toolbar">
        <div className="lab-toolbar-group">
          <label className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-tertiary)', textTransform: 'uppercase' }}>
            Preset
          </label>
          <select
            id="lab-preset-select"
            className="lab-select"
            value={presetId}
            onChange={(e) => loadPreset(e.target.value)}
          >
            {CIRCUIT_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                [{p.level}] {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lab-toolbar-group">
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-tertiary)' }}>
            QUBITS
          </span>
          <div className="filter-strip">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                className={`filter-btn ${numQubits === n ? 'active' : ''}`}
                onClick={() => {
                  setNumQubits(n);
                  setPendingMulti(null);
                  setShotResults(null);
                }}
              >
                {n}q
              </button>
            ))}
          </div>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setNumSteps((s) => Math.min(12, s + 1))}
          >
            + Step
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setNumSteps((s) => Math.max(4, s - 1));
              setInspectSlice(null);
            }}
          >
            − Step
          </button>
          <button className="btn btn-ghost btn-sm" onClick={handleClearCircuit}>
            Clear Wire
          </button>
        </div>
      </div>

      {activePresetSummary && (
        <div className="preset-summary-bar">
          <strong style={{ color: 'var(--ink-primary)' }}>Experiment Note: </strong>
          {activePresetSummary}
        </div>
      )}

      {/* Gate Palette */}
      <div className="gate-palette" role="toolbar" aria-label="Quantum Gate Palette">
        {PALETTE_GROUPS.map((grp) => (
          <div key={grp.label} className="palette-group">
            <span className="palette-group-label">{grp.label}</span>
            {grp.gates.map((gid) => {
              const g = GATE_DEFINITIONS[gid];
              const isSelected = selectedTool === gid;
              const disabled = g.arity > numQubits;
              return (
                <button
                  key={gid}
                  className={`palette-gate ${g.color} ${isSelected ? 'selected' : ''}`}
                  disabled={disabled}
                  style={disabled ? { opacity: 0.35, cursor: 'not-allowed' } : undefined}
                  title={`${g.name}: ${g.description}`}
                  onClick={() => {
                    setSelectedTool(gid);
                    setPendingMulti(null);
                  }}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        ))}

        {selectedDef?.parametric && (
          <div className="palette-group">
            <span className="palette-group-label">θ</span>
            {ANGLE_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                className={`palette-gate ${
                  Math.abs(selectedAngle - opt.value) < 1e-4 ? 'selected malachite' : ''
                }`}
                onClick={() => setSelectedAngle(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        <div className="palette-group">
          <button
            className={`palette-gate ${selectedTool === 'ERASE' ? 'selected vermilion' : ''}`}
            onClick={() => {
              setSelectedTool('ERASE');
              setPendingMulti(null);
            }}
          >
            Erase
          </button>
        </div>

        <span
          className="mono"
          style={{
            marginLeft: 'auto',
            fontSize: '0.72rem',
            color: pendingMulti ? 'var(--vermilion)' : 'var(--ink-tertiary)',
          }}
        >
          {pendingMulti
            ? `Select ${
                selectedDef.arity - pendingMulti.qubits.length === 1
                  ? 'target'
                  : 'second control'
              } wire in column t=${pendingMulti.step + 1}`
            : selectedDef
            ? `${selectedDef.name} — ${selectedDef.description}`
            : 'Click any gate on the circuit to remove it.'}
        </span>
      </div>

      {/* Circuit Composer Grid */}
      <div className="circuit-panel">
        <div className="panel-header">
          <span className="panel-title">
            Quantum Circuit Composer · Click column header (t₀–t{numSteps}) to scrub time-slice
          </span>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--vermilion)' }}>
            Inspecting: t = {effectiveSlice} {effectiveSlice === 0 ? '(Initial |0…0⟩)' : effectiveSlice === numSteps ? '(Final State)' : `(After Step ${effectiveSlice})`}
          </span>
        </div>

        <div className="circuit-scroll">
          <div className="circuit-board">
            {/* Step Time-Slice Headers */}
            <div className="circuit-step-headers">
              <button
                className={`step-header-btn ${effectiveSlice === 0 ? 'active' : ''}`}
                style={{ width: '44px', marginLeft: '-44px' }}
                onClick={() => setInspectSlice(0)}
                title="Inspect initial state |0...0⟩"
              >
                t₀
              </button>
              {Array.from({ length: numSteps }, (_, s) => (
                <button
                  key={s}
                  className={`step-header-btn ${effectiveSlice === s + 1 ? 'active' : ''}`}
                  onClick={() => setInspectSlice(s + 1 === numSteps ? null : s + 1)}
                  title={`Inspect quantum state after step ${s + 1}`}
                >
                  t{s + 1}
                </button>
              ))}
            </div>

            <div className="circuit-wires-area">
              {/* Vertical Multi-Qubit Connector Lines */}
              <svg
                className="circuit-connectors-svg"
                width={72 + numSteps * 64}
                height={numQubits * 54}
              >
                {operations
                  .filter(
                    (op) =>
                      ['CX', 'CZ', 'SWAP', 'CCX', 'CP'].includes(op.type) &&
                      op.step < numSteps
                  )
                  .map((op) => {
                    const wires = [op.control, op.control2, op.target].filter(
                      (w) => w !== undefined && w < numQubits
                    );
                    if (wires.length < 2) return null;
                    const minW = Math.min(...wires);
                    const maxW = Math.max(...wires);
                    const cx = 72 + op.step * 64 + 32;
                    const y1 = minW * 54 + 27;
                    const y2 = maxW * 54 + 27;
                    const dimmed = op.step >= effectiveSlice;
                    return (
                      <line
                        key={op.id}
                        x1={cx}
                        y1={y1}
                        x2={cx}
                        y2={y2}
                        stroke="var(--ink-primary)"
                        strokeWidth="2"
                        opacity={dimmed ? 0.32 : 1}
                      />
                    );
                  })}
              </svg>

              {/* Qubit Wire Rows */}
              {Array.from({ length: numQubits }, (_, q) => (
                <div key={q} className="circuit-row">
                  <div className="qubit-label">
                    <span>q[{q}]</span>
                    <span style={{ color: 'var(--ink-tertiary)', fontSize: '0.72rem' }}>|0⟩</span>
                  </div>

                  <div className="wire-track">
                    <div className="wire-line" />
                    {Array.from({ length: numSteps }, (_, s) => {
                      const op = findOpAt(s, q);
                      const isPending =
                        pendingMulti &&
                        pendingMulti.step === s &&
                        pendingMulti.qubits.includes(q);
                      const isFuture = s >= effectiveSlice;

                      let node = null;
                      if (isPending) {
                        node = (
                          <span
                            className="gate-control-dot"
                            style={{ background: 'var(--vermilion)', transform: 'scale(1.25)' }}
                          />
                        );
                      } else if (op) {
                        if (op.type === 'CX' || op.type === 'CCX') {
                          if (op.target === q) {
                            node = <span className="gate-target-xor">+</span>;
                          } else {
                            node = <span className="gate-control-dot" />;
                          }
                        } else if (op.type === 'CZ') {
                          node = <span className="gate-control-dot" />;
                        } else if (op.type === 'SWAP') {
                          node = <span className="gate-swap-x">×</span>;
                        } else if (op.type === 'CP') {
                          if (op.control === q) {
                            node = <span className="gate-control-dot" />;
                          } else {
                            node = (
                              <span className="gate-chip malachite">
                                <span>P</span>
                                <span className="gate-chip-sub">
                                  {formatAnglePi(op.angle ?? Math.PI / 2)}
                                </span>
                              </span>
                            );
                          }
                        } else {
                          const def = GATE_DEFINITIONS[op.type];
                          node = (
                            <span className={`gate-chip ${def?.color || ''}`}>
                              <span>{def?.label || op.type}</span>
                              {def?.parametric && (
                                <span className="gate-chip-sub">
                                  {formatAnglePi(op.angle ?? Math.PI / 2)}
                                </span>
                              )}
                            </span>
                          );
                        }
                      }

                      return (
                        <button
                          key={s}
                          className={`circuit-cell ${isFuture ? 'future-slice' : 'past-slice'}`}
                          onClick={() => handleCellClick(s, q)}
                          aria-label={`Qubit ${q}, Step ${s + 1}`}
                        >
                          {node}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Statevector & Bloch Analysis Workbench */}
      <div className="lab-analysis-grid">
        {/* Left: Complex Statevector, Amplitude Phase Discs & Shot Sampler */}
        <div className="panel-card">
          <div className="panel-header">
            <span className="panel-title">
              Statevector · Phase Discs & Born Probabilities (
              <span style={{ textTransform: 'none' }}>
                2<sup>{numQubits}</sup> = {basisStates.length}
              </span>
              )
            </span>
            <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => handleRunShots(1)}>
                1 Shot
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => handleRunShots(100)}>
                100 Shots
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => handleRunShots(1024)}>
                1024 Shots
              </button>
              {shotResults && (
                <button className="btn btn-ghost btn-sm" onClick={() => setShotResults(null)}>
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="panel-body">
            {shotResults && (
              <div
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--vermilion)',
                  marginBottom: '0.65rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>Empirical Sample ({shotResults.shots} shots) overlaid as vermilion markers</span>
                <span>Blue bar = exact Born |α|²</span>
              </div>
            )}

            <div className="state-list">
              {basisStates.map((st) => {
                const isNonZero = st.probability > 1e-6;
                const shotEntry = shotResults?.counts[st.index];
                return (
                  <div
                    key={st.ket}
                    className={`state-row ${isNonZero ? 'nonzero' : ''}`}
                    style={!isNonZero ? { opacity: 0.45 } : undefined}
                  >
                    <span className="state-ket">|{st.ket}⟩</span>
                    <PhaseDisc magnitude={st.magnitude} phase={st.phase} />
                    <div className="state-bar-track">
                      <div
                        className="state-bar-fill"
                        style={{ width: `${st.probability * 100}%` }}
                      />
                      {shotEntry && shotEntry.frequency > 0 && (
                        <div
                          className="state-bar-shot"
                          style={{ left: `${Math.min(99, shotEntry.frequency * 100)}%` }}
                          title={`Observed ${shotEntry.count}/${shotResults.shots} (${(
                            shotEntry.frequency * 100
                          ).toFixed(1)}%)`}
                        />
                      )}
                    </div>
                    <span className="state-amp">{formatComplex(st.amp, 3)}</span>
                    <span className="state-prob">
                      {(st.probability * 100).toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Per-Qubit Reduced Bloch Spheres OR OpenQASM 2.0 */}
        <div className="panel-card">
          <div className="panel-header">
            <span className="panel-title">
              {rightTab === 'bloch' ? (
                <>
                  Reduced Qubit States · Partial Trace{' '}
                  <span style={{ textTransform: 'none' }}>
                    ρ<sub>k</sub>
                  </span>
                </>
              ) : (
                'OpenQASM 2.0 Circuit Export'
              )}
            </span>
            <div className="filter-strip">
              <button
                className={`filter-btn ${rightTab === 'bloch' ? 'active' : ''}`}
                onClick={() => setRightTab('bloch')}
              >
                Bloch Spheres
              </button>
              <button
                className={`filter-btn ${rightTab === 'qasm' ? 'active' : ''}`}
                onClick={() => setRightTab('qasm')}
              >
                OpenQASM 2.0
              </button>
            </div>
          </div>

          <div className="panel-body">
            {rightTab === 'bloch' ? (
              <div className="bloch-grid">
                {blochInfos.map((info, qIdx) => {
                  const isEntangled = info.purity < 0.995;
                  return (
                    <div key={qIdx} className="bloch-mini-card">
                      <div className="bloch-mini-head">
                        <strong style={{ color: 'var(--ink-primary)' }}>q[{qIdx}]</strong>
                        <span
                          style={{
                            color: isEntangled ? 'var(--vermilion)' : 'var(--malachite)',
                          }}
                        >
                          {isEntangled ? 'Entangled' : 'Pure'}
                        </span>
                      </div>

                      <BlochSphereCanvas
                        x={info.x}
                        y={info.y}
                        z={info.z}
                        size={numQubits <= 3 ? 168 : 148}
                        compact
                        theme={theme}
                      />

                      <div className="bloch-mini-stats">
                        <span>r = {info.r.toFixed(2)}</span>
                        <span>Tr(ρ²) = {info.purity.toFixed(2)}</span>
                        <span>P(1) = {(info.p1 * 100).toFixed(0)}%</span>
                        <span>S = {info.entropy.toFixed(2)} b</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    Ready to execute on Qiskit, Cirq, or IBM Quantum hardware.
                  </span>
                  <button className="btn btn-secondary btn-sm" onClick={handleCopyQasm}>
                    {copiedQasm ? '✓ Copied' : 'Copy QASM'}
                  </button>
                </div>
                <pre className="qasm-code">{qasmText}</pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
