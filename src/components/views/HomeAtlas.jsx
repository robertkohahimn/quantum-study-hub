import React, { useState } from 'react';
import BlochSphereCanvas from '../BlochSphereCanvas';
import {
  applySingleQubitGate,
  createZeroState,
  getQubitBlochInfo,
  getSingleQubitMatrix,
} from '../../engine/quantumSimulator';
import { formatComplex } from '../../engine/complex';
import { CURRICULUM_TRACKS } from '../../data/curriculum';

const HERO_GATES = [
  { type: 'H', label: 'H', tone: 'cobalt' },
  { type: 'X', label: 'X', tone: 'vermilion' },
  { type: 'Y', label: 'Y', tone: 'vermilion' },
  { type: 'Z', label: 'Z', tone: 'cobalt' },
  { type: 'S', label: 'S', tone: 'ochre' },
  { type: 'T', label: 'T', tone: 'ochre' },
  { type: 'Ry', label: 'Ry(π/3)', angle: Math.PI / 3, tone: 'malachite' },
];

const LEVEL_FILTERS = ['All', 'Scratch', 'Foundations', 'Core', 'Algorithms', 'Advanced', 'Expert'];

export default function HomeAtlas({
  completedChapters,
  solvedChecks,
  lastChapterId,
  onOpenChapter,
  onOpenLab,
  theme,
}) {
  // Interactive Hero Qubit State
  const [heroState, setHeroState] = useState(() =>
    applySingleQubitGate(createZeroState(1), 1, 0, getSingleQubitMatrix('Ry', Math.PI / 3))
  );
  const [gateTape, setGateTape] = useState(['Ry(π/3)']);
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

  const filteredTracks = CURRICULUM_TRACKS.map((track) => ({
    ...track,
    chapters:
      levelFilter === 'All'
        ? track.chapters
        : track.chapters.filter((ch) => ch.difficulty === levelFilter),
  })).filter((track) => track.chapters.length > 0);

  const totalChapters = CURRICULUM_TRACKS.reduce((s, t) => s + t.chapters.length, 0);
  const hasProgress = completedChapters.size > 0;

  return (
    <div>
      {/* Editorial Monograph Hero */}
      <section className="hero-band">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-kicker">Interactive Treatise & Statevector Laboratory</div>
              <h1 className="hero-title">
                Quantum computing, from <em>first principles</em> to fault tolerance.
              </h1>
              <p className="hero-lede">
                A rigorous, self-contained curriculum spanning complex amplitudes, Bloch geometry,
                Bell nonlocality, Shor’s factoring engine, open-system decoherence, and topological
                surface codes—paired with an exact multi-qubit statevector laboratory.
              </p>

              <div className="hero-actions">
                <button
                  id="hero-start-btn"
                  className="btn btn-primary"
                  onClick={() => onOpenChapter(lastChapterId || 'ch-01-complex-phasors')}
                >
                  {hasProgress ? 'Continue Study →' : 'Begin at Chapter I →'}
                </button>
                <button
                  id="hero-lab-btn"
                  className="btn btn-secondary"
                  onClick={() => onOpenLab('bell-phi-plus')}
                >
                  Open Quantum Lab
                </button>
              </div>

              <div className="hero-metrics">
                <div>
                  <div className="hero-metric-val">18</div>
                  <div className="hero-metric-label">Structured Chapters</div>
                </div>
                <div>
                  <div className="hero-metric-val">7</div>
                  <div className="hero-metric-label">Live Physics Figures</div>
                </div>
                <div>
                  <div className="hero-metric-val">
                    {completedChapters.size}/{totalChapters}
                  </div>
                  <div className="hero-metric-label">
                    Mastered · {solvedChecks.size} Checks
                  </div>
                </div>
              </div>
            </div>

            {/* Live Single-Qubit Bloch Instrument */}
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
                  <div
                    className="prob-split-zero"
                    style={{ width: `${bloch.p0 * 100}%` }}
                  />
                  <div
                    className="prob-split-one"
                    style={{ width: `${bloch.p1 * 100}%` }}
                  />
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
                <button
                  className="gate-key-btn reset-btn"
                  onClick={resetHeroQubit}
                >
                  Reset |0⟩
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 6-Part Curriculum Atlas */}
      <section className="atlas-section" id="curriculum-atlas">
        <div className="container">
          <div className="atlas-header">
            <div>
              <h2 className="atlas-heading">Curriculum Atlas</h2>
              <p className="atlas-sub">
                Six progressive volumes—each chapter pairs formal derivations with interactive experiments and Socratic checks.
              </p>
            </div>

            <div className="filter-strip" role="tablist" aria-label="Filter syllabus by depth">
              {LEVEL_FILTERS.map((lvl) => (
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
                        {chapter.widget && (
                          <span className="interactive-tag">Live Figure</span>
                        )}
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
