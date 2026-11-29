import React, { useState, useEffect, useRef } from 'react';
import {
  CURRICULUM_TRACKS,
  getChapterById,
  getAdjacentChapters,
} from '../../data/curriculum';
import {
  ROBOTICS_TRACKS,
  getRoboticsChapterById,
  getAdjacentRoboticsChapters,
} from '../../data/roboticsCurriculum';
import {
  BIOTECH_TRACKS,
  getBiotechChapterById,
  getAdjacentBiotechChapters,
} from '../../data/biotechCurriculum';
import { getChapterBridge } from '../../data/quantumBridges';
import { getRoboticsChapterBridge } from '../../data/roboticsBridges';
import { getBiotechChapterBridge } from '../../data/biotechBridges';
import { CIRCUIT_PRESETS } from '../../engine/quantumSimulator';
import { MathBlock, MathInline, RichText } from '../MathFormula';
import SelectionEli5Popover from '../SelectionEli5Popover';
import PhasorInterferenceWidget from '../widgets/PhasorInterferenceWidget';
import BlochExplorerWidget from '../widgets/BlochExplorerWidget';
import MeasurementWidget from '../widgets/MeasurementWidget';
import CHSHWidget from '../widgets/CHSHWidget';
import GroverWidget from '../widgets/GroverWidget';
import DecoherenceWidget from '../widgets/DecoherenceWidget';
import SurfaceCodeWidget from '../widgets/SurfaceCodeWidget';
import {
  RotationQuaternionWidget,
  ArmIKWidget,
  PIDImpedanceWidget,
  ZMPBalanceWidget,
  IMUFusionWidget,
  RLGaitWidget,
} from '../widgets/RoboticsWidgets';
import {
  CodonTranslatorWidget,
  EnzymeKineticsWidget,
  HillSwitchWidget,
  PCRSimulatorWidget,
  CrisprMismatchWidget,
  PKPDWidget,
} from '../widgets/BiotechWidgets';

function EmbeddedPhysicsWidget({ widgetKey, theme }) {
  switch (widgetKey) {
    // Quantum Widgets
    case 'phasor':
      return <PhasorInterferenceWidget />;
    case 'bloch':
      return <BlochExplorerWidget theme={theme} />;
    case 'measurement':
      return <MeasurementWidget />;
    case 'chsh':
      return <CHSHWidget />;
    case 'grover':
      return <GroverWidget />;
    case 'decoherence':
      return <DecoherenceWidget theme={theme} />;
    case 'surface-code':
      return <SurfaceCodeWidget />;
    // Humanoid Robotics Widgets
    case 'rob-rotation':
      return <RotationQuaternionWidget />;
    case 'rob-ik':
      return <ArmIKWidget />;
    case 'rob-pid':
      return <PIDImpedanceWidget />;
    case 'rob-zmp':
      return <ZMPBalanceWidget theme={theme} />;
    case 'rob-imu':
      return <IMUFusionWidget />;
    case 'rob-rl':
      return <RLGaitWidget />;
    // Biotechnology Widgets
    case 'bio-codon':
      return <CodonTranslatorWidget />;
    case 'bio-kinetics':
      return <EnzymeKineticsWidget />;
    case 'bio-hill':
      return <HillSwitchWidget />;
    case 'bio-pcr':
      return <PCRSimulatorWidget />;
    case 'bio-crispr':
      return <CrisprMismatchWidget />;
    case 'bio-pkpd':
      return <PKPDWidget />;
    default:
      return null;
  }
}

const ROB_LAB_LABELS = {
  balance: {
    name: 'Whole-Body Balance & Joint Torques Rig',
    desc: 'Adjust ankle, knee, hip, and arm joints to inspect CoM, ZMP stability margin, and gravity torques.',
  },
  ik: {
    name: '3-Link Arm Jacobian IK Studio',
    desc: 'Click or drag end-effector targets to inspect live 2×3 Jacobians, singularity damping λ, and manipulability.',
  },
  gait: {
    name: 'LIPM Walking & Push-Recovery Simulator',
    desc: 'Shove the walking biped forward or backward and watch Capture Point (ξ) footstep recovery live.',
  },
};

const BIO_LAB_LABELS = {
  crispr: {
    name: 'CRISPR PAM Scanner & Codon Mutation Studio',
    desc: 'Mutate real human/microbial gene sequences base-by-base and locate SpCas9 NGG PAM cut sites live.',
  },
  circuit: {
    name: 'Synthetic Gene Circuits RK4 ODE Simulator',
    desc: 'Pulse chemical inducers to flip a Gardner Toggle Switch or tune cooperativity in a 3-gene Repressilator clock.',
  },
  pkpd: {
    name: 'Clinical PK/PD Multi-Dose Regimen Studio',
    desc: 'Tune dose, interval, half-life t₁/₂, and V_d to keep plasma concentration safely inside the Therapeutic Window.',
  },
};

export default function LessonReader({
  domain = 'quantum',
  chapterId,
  onSelectChapter,
  completedChapters,
  onToggleComplete,
  bookmarks,
  onToggleBookmark,
  solvedChecks,
  onMarkCheckSolved,
  onOpenLab,
  onHighlightAction,
  noteCountsByChapter,
  onOpenNotes,
  theme,
}) {
  const isRobotics = domain === 'robotics';
  const isBiotech = domain === 'biotech';
  const tracks = isBiotech
    ? BIOTECH_TRACKS
    : isRobotics
      ? ROBOTICS_TRACKS
      : CURRICULUM_TRACKS;
  const chapter = isBiotech
    ? getBiotechChapterById(chapterId)
    : isRobotics
      ? getRoboticsChapterById(chapterId)
      : getChapterById(chapterId);
  const { prev, next } = isBiotech
    ? getAdjacentBiotechChapters(chapter.id)
    : isRobotics
      ? getAdjacentRoboticsChapters(chapter.id)
      : getAdjacentChapters(chapter.id);
  const lookupChapter = isBiotech
    ? getBiotechChapterById
    : isRobotics
      ? getRoboticsChapterById
      : getChapterById;

  const quantumPreset = !isRobotics && !isBiotech
    ? CIRCUIT_PRESETS.find((p) => p.id === chapter.labPresetId)
    : null;
  const robLabMeta = isRobotics && chapter.labMode ? ROB_LAB_LABELS[chapter.labMode] : null;
  const bioLabMeta = isBiotech && chapter.labMode ? BIO_LAB_LABELS[chapter.labMode] : null;

  const articleRef = useRef(null);

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [revealedCards, setRevealedCards] = useState({});
  const [readingMode, setReadingMode] = useState(() => {
    try {
      return localStorage.getItem('hilbert_reading_mode') || 'guided';
    } catch {
      return 'guided';
    }
  });

  const handleReadingMode = (mode) => {
    setReadingMode(mode);
    try {
      localStorage.setItem('hilbert_reading_mode', mode);
    } catch {
      /* ignore storage errors */
    }
  };

  const chapterBridge = isBiotech
    ? getBiotechChapterBridge(chapter.id)
    : isRobotics
      ? getRoboticsChapterBridge(chapter.id)
      : getChapterBridge(chapter.id);
  const showGuided = Boolean(chapterBridge && readingMode === 'guided');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [chapter.id]);

  const isDone = completedChapters.has(chapter.id);
  const isBookmarked = bookmarks.has(chapter.id);
  const chNoteCount = noteCountsByChapter?.[chapter.id] || 0;

  const handleSelectOption = (check, optionIndex) => {
    setSelectedAnswers((prevMap) => ({ ...prevMap, [check.id]: optionIndex }));
    if (optionIndex === check.answerIndex) {
      onMarkCheckSolved(check.id);
    }
  };

  const toggleCard = (idx) => {
    setRevealedCards((prevMap) => ({ ...prevMap, [idx]: !prevMap[idx] }));
  };

  return (
    <div className="reader-layout">
      {/* Left Curriculum Sidebar */}
      <aside className="reader-sidebar" aria-label="Chapter Navigation">
        {tracks.map((track) => (
          <div key={track.id} className="sidebar-part-group">
            <div className="sidebar-part-label">
              Part {track.numeral} · {track.title}
            </div>
            {track.chapters.map((ch) => {
              const active = ch.id === chapter.id;
              const done = completedChapters.has(ch.id);
              const hasNotes = (noteCountsByChapter?.[ch.id] || 0) > 0;
              return (
                <button
                  key={ch.id}
                  className={`sidebar-chapter-btn ${active ? 'active' : ''}`}
                  onClick={() => onSelectChapter(ch.id)}
                >
                  <span className="sidebar-num">
                    {String(ch.number).padStart(2, '0')}
                  </span>
                  <span>{ch.title}</span>
                  <span style={{ marginLeft: 'auto', display: 'inline-flex', gap: '0.28rem', flexShrink: 0 }}>
                    {hasNotes && (
                      <span
                        style={{ color: 'var(--ochre)', fontSize: '0.74rem' }}
                        title="Chapter has saved study notes"
                      >
                        ✎
                      </span>
                    )}
                    {done && (
                      <span className="sidebar-check" style={{ marginLeft: 0 }} aria-label="Mastered">
                        ✓
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </aside>

      {/* Main Monograph Reading Column */}
      <main className="reader-main">
        <SelectionEli5Popover
          containerRef={articleRef}
          onAction={onHighlightAction}
        />
        <article ref={articleRef} className="reader-article">
          <header className="chapter-header">
            <div className="chapter-breadcrumb">
              <span>
                Part {chapter.trackNumeral} · Chapter {chapter.number} · {chapter.trackTitle}
              </span>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                {chapterBridge && (
                  <div className="reading-mode-toggle" role="tablist" aria-label="Reading depth mode">
                    <button
                      id="reading-mode-guided"
                      type="button"
                      className={`reading-mode-btn ${readingMode === 'guided' ? 'active' : ''}`}
                      onClick={() => handleReadingMode('guided')}
                      title="Show Intuition Bridges, Symbol Decoders, Worked Examples & Misconceptions"
                    >
                      Guided
                    </button>
                    <button
                      id="reading-mode-compact"
                      type="button"
                      className={`reading-mode-btn ${readingMode === 'compact' ? 'active' : ''}`}
                      onClick={() => handleReadingMode('compact')}
                      title="Compact formula & formal derivation reference view"
                    >
                      Compact
                    </button>
                  </div>
                )}
                <button
                  id="chapter-notes-btn"
                  className="btn btn-ghost btn-sm mono"
                  onClick={onOpenNotes}
                  title="Open Margin Study Notebook (Press N)"
                >
                  ✎ Notes{chNoteCount > 0 ? ` (${chNoteCount})` : ''}
                </button>
                <button
                  id="bookmark-chapter-btn"
                  className="btn btn-ghost btn-sm mono"
                  onClick={() => onToggleBookmark(chapter.id)}
                >
                  {isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
                </button>
              </div>
            </div>

            <h1 className="chapter-h1">{chapter.title}</h1>
            <p className="chapter-lead">
              <RichText text={chapter.subtitle} />
            </p>

            <div className="chapter-meta-bar">
              <span>Depth: {chapter.difficulty}</span>
              <span>·</span>
              <span>Reading Time: {chapter.duration}</span>
              {chapter.prerequisites.length > 0 && (
                <>
                  <span>·</span>
                  <span>
                    Builds on Ch.{' '}
                    {chapter.prerequisites
                      .map((pid) => lookupChapter(pid).number)
                      .join(', ')}
                  </span>
                </>
              )}
              <span>·</span>
              <span className="eli5-hint-inline">
                Highlight any passage for ELI5 or + Note
              </span>
            </div>

            <div className="objectives-box">
              <div className="objectives-title">Mastery Objectives</div>
              <ul className="objectives-list">
                {chapter.objectives.map((obj, i) => (
                  <li key={i}>
                    <RichText text={obj} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Before the Math — Intuition Bridge Card */}
            {showGuided && chapterBridge.bridge && (
              <section className="bridge-card" aria-label="Intuition Bridge">
                <div className="bridge-card-header">
                  <span className="bridge-card-kicker">Before the Math · Intuition Bridge</span>
                  {chapterBridge.prereqAnchor && (
                    <span className="bridge-prereq-pill">
                      Assumes: <RichText text={chapterBridge.prereqAnchor} />
                    </span>
                  )}
                </div>
                <div className="bridge-rows">
                  <div className="bridge-row">
                    <div className="bridge-row-label">From Uni Math / CS</div>
                    <div className="bridge-row-body">
                      <RichText text={chapterBridge.bridge.fromWhatYouKnow} />
                    </div>
                  </div>
                  <div className="bridge-row">
                    <div className="bridge-row-label">Mental Model</div>
                    <div className="bridge-row-body">
                      <RichText text={chapterBridge.bridge.mentalModel} />
                    </div>
                  </div>
                  <div className="bridge-row">
                    <div className="bridge-row-label">Why It Matters</div>
                    <div className="bridge-row-body">
                      <RichText text={chapterBridge.bridge.whyNow} />
                    </div>
                  </div>
                </div>
              </section>
            )}
          </header>

          {/* Prose Sections with Plain-English Lead-ins, KaTeX, Symbol Decoders & Side Notes */}
          {chapter.sections.map((sec, idx) => {
            const guide = showGuided ? chapterBridge.sectionGuides?.[idx] : null;
            return (
              <section key={idx} className="lesson-section">
                <h2 className="lesson-h2">
                  <RichText text={sec.heading} />
                </h2>

                {guide?.plainEnglish && (
                  <div className="section-intuition-lead">
                    <div className="section-intuition-label">In Plain English</div>
                    <div className="section-intuition-text">
                      <RichText text={guide.plainEnglish} />
                    </div>
                  </div>
                )}

                {sec.paragraphs.map((p, pi) => (
                  <p key={pi} className="lesson-p">
                    <RichText text={p} />
                  </p>
                ))}

                {sec.equation && <MathBlock tex={sec.equation} />}

                {sec.equation && guide?.symbols && guide.symbols.length > 0 && (
                  <div className="symbol-decoder" aria-label="Equation Symbol Guide">
                    <div className="symbol-decoder-title">Decode Every Symbol</div>
                    <div className="symbol-decoder-list">
                      {guide.symbols.map((item, si) => (
                        <div key={si} className="symbol-decoder-row">
                          <div className="symbol-decoder-sym">
                            <MathInline tex={item.sym} />
                          </div>
                          <div className="symbol-decoder-meaning">
                            <span className="symbol-decoder-reads">{item.reads}</span>
                            <RichText text={item.meaning} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {sec.aside && (
                  <aside className="tufte-aside">
                    <div className="tufte-aside-label">{sec.aside.label}</div>
                    <div className="tufte-aside-text">
                      <RichText text={sec.aside.text} />
                    </div>
                  </aside>
                )}

                {sec.paragraphsAfter &&
                  sec.paragraphsAfter.map((p, pi) => (
                    <p key={`after-${pi}`} className="lesson-p">
                      <RichText text={p} />
                    </p>
                  ))}

                {idx === 0 && chapter.widget && (
                  <EmbeddedPhysicsWidget widgetKey={chapter.widget} theme={theme} />
                )}
              </section>
            );
          })}

          {/* Worked Numerical Example */}
          {showGuided && chapterBridge.workedExample && (
            <section className="worked-example-card" aria-label="Worked Numerical Example">
              <div className="worked-example-header">
                <div className="worked-example-kicker">Worked Example · Real Numbers, Step by Step</div>
                <div className="worked-example-title">
                  <RichText text={chapterBridge.workedExample.title} />
                </div>
              </div>
              <div className="worked-example-body">
                <p className="worked-example-setup">
                  <RichText text={chapterBridge.workedExample.setup} />
                </p>
                <div className="worked-steps">
                  {chapterBridge.workedExample.steps.map((st, si) => (
                    <div key={si} className="worked-step">
                      <div className="worked-step-num">
                        {String(si + 1).padStart(2, '0')}
                      </div>
                      <div>
                        <div className="worked-step-label">
                          <RichText text={st.label} />
                        </div>
                        <div className="worked-step-detail">
                          <RichText text={st.detail} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="worked-example-takeaway">
                  <strong>Takeaway: </strong>
                  <RichText text={chapterBridge.workedExample.takeaway} />
                </div>
              </div>
            </section>
          )}

          {/* Common Misconception Buster */}
          {showGuided && chapterBridge.misconception && (
            <aside className="misconception-card" aria-label="Common Misconception">
              <div className="misconception-kicker">Watch Out · Common Misconception</div>
              <div className="misconception-myth">
                <RichText text={chapterBridge.misconception.myth} />
              </div>
              <div className="misconception-reality">
                <strong>Reality: </strong>
                <RichText text={chapterBridge.misconception.reality} />
              </div>
            </aside>
          )}

          {/* Direct Lab Experiment Launch */}
          {quantumPreset && (
            <div className="lab-callout">
              <div>
                <div className="lab-callout-kicker">Hands-On Circuit Experiment</div>
                <div className="lab-callout-title">{quantumPreset.name}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '0.2rem' }}>
                  Inspect amplitudes, phase discs, and reduced Bloch spheres step-by-step.
                </div>
              </div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onOpenLab(quantumPreset.id)}
              >
                Open in Quantum Lab →
              </button>
            </div>
          )}

          {robLabMeta && (
            <div className="lab-callout">
              <div>
                <div className="lab-callout-kicker">Hands-On Robotics Workbench</div>
                <div className="lab-callout-title">{robLabMeta.name}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '0.2rem' }}>
                  {robLabMeta.desc}
                </div>
              </div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onOpenLab(chapter.labMode)}
              >
                Open in Robotics Lab →
              </button>
            </div>
          )}

          {bioLabMeta && (
            <div className="lab-callout">
              <div>
                <div className="lab-callout-kicker">Hands-On Biotech Workbench</div>
                <div className="lab-callout-title">{bioLabMeta.name}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '0.2rem' }}>
                  {bioLabMeta.desc}
                </div>
              </div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onOpenLab(chapter.labMode)}
              >
                Open in Biotech Lab →
              </button>
            </div>
          )}

          {/* Socratic Concept Checks */}
          <section className="assessment-block" aria-labelledby="checks-title">
            <h2 id="checks-title" className="assessment-heading">
              Concept Checks
            </h2>
            <p className="assessment-sub">
              Verify your understanding before advancing. Select an option to reveal the formal derivation.
            </p>

            {chapter.checks.map((check, cIdx) => {
              const chosen = selectedAnswers[check.id];
              const isSolvedBefore = solvedChecks.has(check.id);
              const answered = chosen !== undefined;
              const isCorrect = chosen === check.answerIndex;

              return (
                <div key={check.id} className="check-card">
                  <div className="check-prompt">
                    <span className="mono" style={{ color: 'var(--vermilion)', marginRight: '0.5rem' }}>
                      Q{cIdx + 1}.
                    </span>
                    <RichText text={check.prompt} />
                    {isSolvedBefore && !answered && (
                      <span
                        className="mono"
                        style={{
                          marginLeft: '0.6rem',
                          fontSize: '0.72rem',
                          color: 'var(--malachite)',
                        }}
                      >
                        [Solved]
                      </span>
                    )}
                  </div>

                  <div className="check-options">
                    {check.options.map((opt, oIdx) => {
                      let stateClass = '';
                      if (answered) {
                        if (oIdx === check.answerIndex) stateClass = 'correct';
                        else if (oIdx === chosen) stateClass = 'incorrect';
                      }
                      return (
                        <button
                          key={oIdx}
                          className={`check-option ${stateClass}`}
                          onClick={() => handleSelectOption(check, oIdx)}
                        >
                          <span className="option-letter">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>
                            <RichText text={opt} />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div
                      className={`check-explanation ${
                        isCorrect ? 'correct' : 'incorrect'
                      }`}
                    >
                      <strong style={{ color: 'var(--ink-primary)' }}>
                        {isCorrect ? 'Correct. ' : 'Not quite. '}
                      </strong>
                      <RichText text={check.explanation} />
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {/* Active Recall Flashcards */}
          {chapter.flashcards && chapter.flashcards.length > 0 && (
            <section className="assessment-block" aria-labelledby="recall-title">
              <h2 id="recall-title" className="assessment-heading">
                Active Recall Cards
              </h2>
              <p className="assessment-sub">
                Formulate the answer mentally, then click each card to verify.
              </p>

              <div className="flashcard-grid">
                {chapter.flashcards.map((card, idx) => {
                  const open = !!revealedCards[idx];
                  return (
                    <button
                      key={idx}
                      className={`flashcard ${open ? 'revealed' : ''}`}
                      onClick={() => toggleCard(idx)}
                    >
                      <div>
                        <div className="flashcard-face-tag">
                          {open ? 'Answer' : `Recall Prompt ${idx + 1}`}
                        </div>
                        <div className="flashcard-text">
                          <RichText text={open ? card.back : card.front} />
                        </div>
                      </div>
                      <div className="flashcard-hint">
                        {open ? 'Click to hide' : 'Click to reveal →'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Footer Controls */}
          <footer className="chapter-footer-nav">
            <div>
              {prev ? (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => onSelectChapter(prev.id)}
                >
                  ← Ch. {prev.number}: {prev.title}
                </button>
              ) : (
                <span />
              )}
            </div>

            <button
              id="mark-mastered-btn"
              className={`btn ${isDone ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => onToggleComplete(chapter.id)}
              style={
                isDone
                  ? { borderColor: 'var(--malachite)', color: 'var(--malachite)' }
                  : undefined
              }
            >
              {isDone ? '✓ Chapter Mastered' : 'Mark Chapter Mastered'}
            </button>

            <div>
              {next ? (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => onSelectChapter(next.id)}
                >
                  Ch. {next.number}: {next.title} →
                </button>
              ) : (
                <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--malachite)' }}>
                  {isRobotics ? 'End of Treatise · Volume II' : 'End of Treatise · Volume I'}
                </span>
              )}
            </div>
          </footer>
        </article>
      </main>
    </div>
  );
}
