import React, { useState } from 'react';
import BlochSphereCanvas from '../BlochSphereCanvas';
import HumanoidRigCanvas from '../HumanoidRigCanvas';
import BiotechHelixCanvas from '../BiotechHelixCanvas';
import {
  applySingleQubitGate,
  createZeroState,
  getQubitBlochInfo,
  getSingleQubitMatrix,
} from '../../engine/quantumSimulator';
import { formatComplex } from '../../engine/complex';
import { HUMANOID_POSES, computeHumanoidFK } from '../../engine/roboticsEngine';
import { GENE_PRESETS, analyzeDNA } from '../../engine/biotechEngine';
import { CURRICULUM_TRACKS } from '../../data/curriculum';
import { ROBOTICS_TRACKS } from '../../data/roboticsCurriculum';
import { BIOTECH_TRACKS } from '../../data/biotechCurriculum';

const HERO_GATES = [
  { type: 'H', label: 'H', tone: 'cobalt' },
  { type: 'X', label: 'X', tone: 'vermilion' },
  { type: 'Y', label: 'Y', tone: 'vermilion' },
  { type: 'Z', label: 'Z', tone: 'cobalt' },
  { type: 'S', label: 'S', tone: 'ochre' },
  { type: 'T', label: 'T', tone: 'ochre' },
  { type: 'Ry', label: 'Ry(π/3)', angle: Math.PI / 3, tone: 'malachite' },
];

const HERO_POSE_KEYS = [
  { id: 'balanced-stance', label: 'Stance', tone: 'cobalt' },
  { id: 'athletic-squat', label: 'Squat', tone: 'malachite' },
  { id: 'forward-reach', label: 'Reach', tone: 'ochre' },
  { id: 'push-recovery', label: 'Push +ẍ', tone: 'vermilion' },
  { id: 'tipping-limit', label: 'Tip Edge', tone: 'vermilion' },
];

const QUANTUM_FILTERS = ['All', 'Scratch', 'Foundations', 'Core', 'Algorithms', 'Advanced', 'Expert'];
const ROBOTICS_FILTERS = ['All', 'Scratch', 'Foundations', 'Core', 'Locomotion', 'Advanced', 'Expert'];
const BIOTECH_FILTERS = ['All', 'Scratch', 'Foundations', 'Tools', 'Therapeutics', 'Data', 'Frontier'];

export default function HomeAtlas({
  domain = 'quantum',
  completedChapters,
  solvedChecks,
  lastChapterId,
  onOpenChapter,
  onOpenLab,
  theme,
}) {
  const isRobotics = domain === 'robotics';
  const isBiotech = domain === 'biotech';

  // Quantum Hero Qubit State
  const [heroState, setHeroState] = useState(() =>
    applySingleQubitGate(createZeroState(1), 1, 0, getSingleQubitMatrix('Ry', Math.PI / 3))
  );
  const [gateTape, setGateTape] = useState(['Ry(π/3)']);

  // Humanoid Hero Pose State
  const [heroPoseId, setHeroPoseId] = useState('balanced-stance');
  const activeHeroPose =
    HUMANOID_POSES.find((p) => p.id === heroPoseId) || HUMANOID_POSES[0];
  const heroFk = computeHumanoidFK(activeHeroPose.joints, activeHeroPose.accel);

  // Biotech Hero DNA State
  const [heroGeneId, setHeroGeneId] = useState(GENE_PRESETS[0].id);
  const activeHeroGene = GENE_PRESETS.find((g) => g.id === heroGeneId) || GENE_PRESETS[0];
  const heroDnaInfo = analyzeDNA(activeHeroGene.dna);

  const [levelFilter, setLevelFilter] = useState('All');

  const bloch = getQubitBlochInfo(heroState, 1, 0);

  const applyHeroGate = (g) => {
    const mat = getSingleQubitMatrix(g.type, g.angle ?? Math.PI / 2);
    setHeroState((prev) => applySingleQubitGate(prev, 1, 0, mat));
    setGateTape((prev) => [...prev.slice(-6), g.label]);
  };

  const resetHeroQubit = () => {
    setHeroState(createZeroState(1));
    setGateTape([]);
  };

  const sourceTracks = isBiotech
    ? BIOTECH_TRACKS
    : isRobotics
      ? ROBOTICS_TRACKS
      : CURRICULUM_TRACKS;
  const levelFilters = isBiotech
    ? BIOTECH_FILTERS
    : isRobotics
      ? ROBOTICS_FILTERS
      : QUANTUM_FILTERS;

  const filteredTracks = sourceTracks
    .map((track) => ({
      ...track,
      chapters:
        levelFilter === 'All'
          ? track.chapters
          : track.chapters.filter((ch) => ch.difficulty === levelFilter),
    }))
    .filter((track) => track.chapters.length > 0);

  const domainChapterIds = new Set(
    sourceTracks.flatMap((t) => t.chapters.map((c) => c.id))
  );
  const domainCompletedCount = Array.from(completedChapters).filter((id) =>
    domainChapterIds.has(id)
  ).length;
  const domainCheckIds = new Set(
    sourceTracks.flatMap((t) => t.chapters.flatMap((c) => c.checks.map((ck) => ck.id)))
  );
  const domainSolvedCount = Array.from(solvedChecks).filter((id) =>
    domainCheckIds.has(id)
  ).length;
  const totalChapters = domainChapterIds.size;
  const defaultFirstChapter = isBiotech
    ? 'bio-01-dna-central-dogma'
    : isRobotics
      ? 'rob-01-so3-quaternions'
      : 'ch-01-complex-phasors';

  return (
    <div>
      {/* Editorial Monograph Hero */}
      <section className="hero-band">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-kicker">
                {isBiotech
                  ? 'Volume III · Molecular Engineering, CRISPR & AI Biology'
                  : isRobotics
                    ? 'Volume II · Humanoid Kinematics, Control & Embodied AI'
                    : 'Volume I · Interactive Treatise & Statevector Laboratory'}
              </div>
              <h1 className="hero-title">
                {isBiotech ? (
                  <>
                    Biotechnology, from <em>genetic code</em> to programmable medicine.
                  </>
                ) : isRobotics ? (
                  <>
                    Humanoid robotics, from <em>spatial kinematics</em> to embodied AI.
                  </>
                ) : (
                  <>
                    Quantum computing, from <em>first principles</em> to fault tolerance.
                  </>
                )}
              </h1>
              <p className="hero-lede">
                {isBiotech
                  ? 'A rigorous, intuition-first curriculum spanning the Central Dogma, protein thermodynamics, Michaelis–Menten kinetics, synthetic gene circuits, CRISPR Base/Prime editing, mRNA–LNPs, CAR-T, PK/PD dosing, AlphaFold3, and RFdiffusion de novo protein design.'
                  : isRobotics
                    ? 'A rigorous, self-contained curriculum spanning SO(3) quaternions, Jacobian inverse kinematics, QDD actuators, LIPM/ZMP bipedal balance, Whole-Body QP control, GPU-parallel RL sim-to-real, and generalist VLA foundation models.'
                    : 'A rigorous, self-contained curriculum spanning complex amplitudes, Bloch geometry, Bell nonlocality, Shor’s factoring engine, open-system decoherence, and topological surface codes—paired with an exact multi-qubit statevector laboratory.'}
              </p>

              <div className="hero-actions">
                <button
                  id="hero-start-btn"
                  className="btn btn-primary"
                  onClick={() => onOpenChapter(lastChapterId || defaultFirstChapter)}
                >
                  {domainCompletedCount > 0 ? 'Continue Study →' : 'Begin at Chapter I →'}
                </button>
                <button
                  id="hero-lab-btn"
                  className="btn btn-secondary"
                  onClick={() =>
                    onOpenLab(isBiotech ? 'crispr' : isRobotics ? 'balance' : 'bell-phi-plus')
                  }
                >
                  {isBiotech ? 'Open Biotech Lab' : isRobotics ? 'Open Robotics Lab' : 'Open Quantum Lab'}
                </button>
              </div>

              <div className="hero-metrics">
                <div>
                  <div className="hero-metric-val">{totalChapters}</div>
                  <div className="hero-metric-label">Structured Chapters</div>
                </div>
                <div>
                  <div className="hero-metric-val">{isBiotech || isRobotics ? '6' : '7'}</div>
                  <div className="hero-metric-label">Live Interactive Figures</div>
                </div>
                <div>
                  <div className="hero-metric-val">
                    {domainCompletedCount}/{totalChapters}
                  </div>
                  <div className="hero-metric-label">
                    Mastered · {domainSolvedCount} Checks
                  </div>
                </div>
              </div>
            </div>

            {/* Domain-Specific Live Hero Instrument */}
            {isBiotech ? (
              <div className="hero-instrument" aria-label="Interactive B-DNA Double Helix Blueprint">
                <div className="instrument-bar">
                  <span className="instrument-label">Live B-DNA · Double Helix Rig</span>
                  <span className="instrument-hint">Select loci to inspect Tm & codons</span>
                </div>

                <div className="hero-bloch-stage">
                  <BiotechHelixCanvas
                    dna={activeHeroGene.dna}
                    width={315}
                    height={272}
                    theme={theme}
                  />
                </div>

                <div className="hero-state-readout">
                  <div className="ket-display-line">
                    {heroDnaInfo.protein.slice(0, 6).join('–')}… · {heroDnaInfo.pamSites.length} PAM sites
                  </div>
                  <div className="prob-split-bar" aria-hidden="true">
                    <div
                      className="prob-split-zero"
                      style={{
                        width: `${Math.max(10, Math.min(92, heroDnaInfo.gcPct))}%`,
                        background: 'var(--vermilion)',
                      }}
                    />
                  </div>
                  <div className="prob-split-labels">
                    <span>GC Content: {heroDnaInfo.gcPct.toFixed(0)}%</span>
                    <span>Duplex Tₘ: {heroDnaInfo.tm.toFixed(1)} °C</span>
                  </div>
                </div>

                <div className="hero-gate-keys">
                  {GENE_PRESETS.map((gp) => (
                    <button
                      key={gp.id}
                      className="gate-key-btn cobalt"
                      style={
                        heroGeneId === gp.id
                          ? { background: 'var(--ink-primary)', color: 'var(--bg-surface)', borderColor: 'var(--ink-primary)' }
                          : undefined
                      }
                      onClick={() => setHeroGeneId(gp.id)}
                    >
                      {gp.shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            ) : isRobotics ? (
              <div className="hero-instrument" aria-label="Interactive Humanoid Balance Blueprint">
                <div className="instrument-bar">
                  <span className="instrument-label">Live Humanoid · ZMP Balance Rig</span>
                  <span className="instrument-hint">Press poses to test CoM & torques</span>
                </div>

                <div className="hero-bloch-stage">
                  <HumanoidRigCanvas
                    joints={activeHeroPose.joints}
                    accel={activeHeroPose.accel}
                    width={315}
                    height={272}
                    theme={theme}
                  />
                </div>

                <div className="hero-state-readout">
                  <div className="ket-display-line">
                    CoM ({(heroFk.com.x * 100).toFixed(1)}, {(heroFk.com.z * 100).toFixed(0)}) cm · ZMP {(heroFk.zmpX * 100).toFixed(1)} cm
                  </div>
                  <div className="prob-split-bar" aria-hidden="true">
                    <div
                      className="prob-split-zero"
                      style={{
                        width: `${Math.max(4, Math.min(96, ((heroFk.zmpX + 0.14) / 0.36) * 100))}%`,
                        background: heroFk.inSupport ? 'var(--malachite)' : 'var(--vermilion)',
                      }}
                    />
                  </div>
                  <div className="prob-split-labels">
                    <span>
                      {heroFk.inSupport
                        ? `Stable (+${(heroFk.stabilityMargin * 100).toFixed(1)} cm)`
                        : 'Tipping (Step Required)'}
                    </span>
                    <span>Knee τ: {Math.abs(heroFk.torques.knee).toFixed(0)} N·m</span>
                  </div>
                </div>

                <div className="hero-gate-keys">
                  {HERO_POSE_KEYS.map((pk) => (
                    <button
                      key={pk.id}
                      className={`gate-key-btn ${pk.tone}`}
                      style={
                        heroPoseId === pk.id
                          ? { background: 'var(--ink-primary)', color: 'var(--bg-surface)', borderColor: 'var(--ink-primary)' }
                          : undefined
                      }
                      onClick={() => setHeroPoseId(pk.id)}
                    >
                      {pk.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="hero-instrument" aria-label="Interactive Single-Qubit Bloch Instrument">
                <div className="instrument-bar">
                  <span className="instrument-label">Live Qubit · Bloch Sphere</span>
                  <span className="instrument-hint">Drag to orbit · Press gates</span>
                </div>

                <div className="hero-bloch-stage">
                  <BlochSphereCanvas
                    x={bloch.x}
                    y={bloch.y}
                    z={bloch.z}
                    size={272}
                    theme={theme}
                  />
                </div>

                <div className="hero-state-readout">
                  <div className="ket-display-line">
                    |ψ⟩ = ({formatComplex(heroState[0], 3)})|0⟩ + ({formatComplex(heroState[1], 3)})|1⟩
                  </div>
                  <div className="prob-split-bar" aria-hidden="true">
                    <div className="prob-split-zero" style={{ width: `${bloch.p0 * 100}%` }} />
                    <div className="prob-split-one" style={{ width: `${bloch.p1 * 100}%` }} />
                  </div>
                  <div className="prob-split-labels">
                    <span>P(|0⟩) {(bloch.p0 * 100).toFixed(1)}%</span>
                    <span>
                      {gateTape.length > 0 ? `|0⟩ → ${gateTape.join(' · ')}` : 'Initial |0⟩'}
                    </span>
                    <span>P(|1⟩) {(bloch.p1 * 100).toFixed(1)}%</span>
                  </div>
                </div>

                <div className="hero-gate-keys">
                  {HERO_GATES.map((g) => (
                    <button
                      key={g.label}
                      className={`gate-key-btn ${g.tone}`}
                      onClick={() => applyHeroGate(g)}
                      title={`Apply ${g.label} gate`}
                    >
                      {g.label}
                    </button>
                  ))}
                  <button className="gate-key-btn reset-btn" onClick={resetHeroQubit}>
                    Reset |0⟩
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Complete 6-Part Curriculum Atlas */}
      <section className="atlas-section" id="curriculum-atlas">
        <div className="container">
          <div className="atlas-header">
            <div>
              <h2 className="atlas-heading">
                {isBiotech
                  ? 'Biotechnology Atlas'
                  : isRobotics
                    ? 'Humanoid Robotics Atlas'
                    : 'Curriculum Atlas'}
              </h2>
              <p className="atlas-sub">
                Six progressive volumes—each chapter pairs formal derivations with interactive experiments and Socratic checks.
              </p>
            </div>

            <div className="filter-strip" role="tablist" aria-label="Filter syllabus by depth">
              {levelFilters.map((lvl) => (
                <button
                  key={lvl}
                  className={`filter-btn ${levelFilter === lvl ? 'active' : ''}`}
                  onClick={() => setLevelFilter(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {filteredTracks.map((track) => (
            <div key={track.id} className="track-block">
              <div className="track-header">
                <div className="track-numeral">Part {track.numeral}</div>
                <div>
                  <h3 className="track-title">{track.title}</h3>
                  <p className="track-subtitle">{track.subtitle}</p>
                </div>
                <span className="track-badge">{track.level}</span>
              </div>

              <div className="chapter-list">
                {track.chapters.map((chapter) => {
                  const isDone = completedChapters.has(chapter.id);
                  return (
                    <button
                      key={chapter.id}
                      id={`atlas-${chapter.id}`}
                      className="chapter-row"
                      onClick={() => onOpenChapter(chapter.id)}
                    >
                      <div className="chapter-num-cell">
                        <span className={`status-dot ${isDone ? 'done' : ''}`} />
                        <span>{String(chapter.number).padStart(2, '0')}</span>
                      </div>

                      <div>
                        <div className="chapter-row-title">{chapter.title}</div>
                        <div className="chapter-row-sub">{chapter.subtitle}</div>
                      </div>

                      <div className="chapter-row-meta">
                        {chapter.widget && <span className="interactive-tag">Live Figure</span>}
                        <span>{chapter.difficulty}</span>
                        <span>·</span>
                        <span>{chapter.duration}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
