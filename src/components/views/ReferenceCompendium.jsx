import React, { useState, useMemo } from 'react';
import {
  GATE_REFERENCE,
  GLOSSARY_TERMS,
  PRIMARY_BIBLIOGRAPHY,
} from '../../data/referenceData';
import {
  ROBOTICS_OPERATORS_REF,
  ROBOTICS_GLOSSARY,
  ROBOTICS_BIBLIOGRAPHY,
} from '../../data/roboticsReferenceData';
import {
  BIOTECH_OPERATORS_REF,
  BIOTECH_GLOSSARY,
  BIOTECH_BIBLIOGRAPHY,
} from '../../data/biotechReferenceData';
import { CURRICULUM_TRACKS, getAnyChapterById } from '../../data/curriculum';
import { ROBOTICS_TRACKS } from '../../data/roboticsCurriculum';
import { BIOTECH_TRACKS } from '../../data/biotechCurriculum';
import { MathBlock, RichText } from '../MathFormula';

export default function ReferenceCompendium({
  domain = 'quantum',
  completedChapters,
  bookmarks,
  solvedChecks,
  onOpenChapter,
  onResetProgress,
}) {
  const isRobotics = domain === 'robotics';
  const isBiotech = domain === 'biotech';

  const operators = isBiotech
    ? BIOTECH_OPERATORS_REF
    : isRobotics
      ? ROBOTICS_OPERATORS_REF
      : GATE_REFERENCE;
  const glossary = isBiotech
    ? BIOTECH_GLOSSARY
    : isRobotics
      ? ROBOTICS_GLOSSARY
      : GLOSSARY_TERMS;
  const bibliography = isBiotech
    ? BIOTECH_BIBLIOGRAPHY
    : isRobotics
      ? ROBOTICS_BIBLIOGRAPHY
      : PRIMARY_BIBLIOGRAPHY;
  const tracks = isBiotech
    ? BIOTECH_TRACKS
    : isRobotics
      ? ROBOTICS_TRACKS
      : CURRICULUM_TRACKS;

  const [subTab, setSubTab] = useState('gates'); // 'gates' | 'glossary' | 'ledger'
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [query, setQuery] = useState('');

  const safeIdx = selectedIdx < operators.length ? selectedIdx : 0;
  const selectedOp = operators[safeIdx];

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossary;
    return glossary.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
    );
  }, [query, glossary]);

  const domainChapterIds = new Set(tracks.flatMap((t) => t.chapters.map((c) => c.id)));
  const domainCompletedCount = Array.from(completedChapters).filter((id) =>
    domainChapterIds.has(id)
  ).length;

  const domainCheckIds = new Set(
    tracks.flatMap((t) => t.chapters.flatMap((ch) => ch.checks.map((ck) => ck.id)))
  );
  const domainSolvedCount = Array.from(solvedChecks).filter((id) =>
    domainCheckIds.has(id)
  ).length;
  const domainBookmarks = Array.from(bookmarks).filter((id) => domainChapterIds.has(id));

  return (
    <div className="reference-layout">
      <div className="atlas-header" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="atlas-heading">
            {isBiotech
              ? 'Biotechnology Reference Compendium'
              : isRobotics
                ? 'Humanoid Robotics Compendium'
                : 'Reference Compendium'}
          </h1>
          <p className="atlas-sub">
            {isBiotech
              ? 'Biophysical laws, enzyme & circuit equations, 28-term molecular biology glossary, and your biotech mastery ledger.'
              : isRobotics
                ? 'Spatial transforms, Jacobians, bipedal balance equations, glossary, and your robotics mastery ledger.'
                : 'Unitary operator matrices, algebraic identities, formal definitions, and your personal mastery ledger.'}
          </p>
        </div>

        <div className="filter-strip" role="tablist">
          <button
            className={`filter-btn ${subTab === 'gates' ? 'active' : ''}`}
            onClick={() => setSubTab('gates')}
          >
            {isBiotech ? 'Laws & Equations' : isRobotics ? 'Transforms & Equations' : 'Gate Matrices'}
          </button>
          <button
            className={`filter-btn ${subTab === 'glossary' ? 'active' : ''}`}
            onClick={() => setSubTab('glossary')}
          >
            Glossary ({glossary.length})
          </button>
          <button
            className={`filter-btn ${subTab === 'ledger' ? 'active' : ''}`}
            onClick={() => setSubTab('ledger')}
          >
            Study Ledger & Texts
          </button>
        </div>
      </div>

      {/* Tab 1: Operators / Equations Reference */}
      {subTab === 'gates' && (
        <div className="ref-gate-grid">
          <div className="ref-gate-list">
            {operators.map((op, idx) => (
              <button
                key={op.symbol}
                className={`ref-gate-btn ${safeIdx === idx ? 'active' : ''}`}
                onClick={() => setSelectedIdx(idx)}
              >
                <span className="mono" style={{ fontWeight: 600 }}>
                  {op.symbol}
                </span>
                <span style={{ fontSize: '0.82rem', opacity: 0.82 }}>{op.name}</span>
              </button>
            ))}
          </div>

          <div className="ref-gate-detail">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: '0.75rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--border-hairline)',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--vermilion)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {selectedOp.group}
                  {selectedOp.qubits ? ` · ${selectedOp.qubits}-Qubit Unitary` : ''}
                </span>
                <h2 style={{ fontSize: '1.85rem', marginTop: '0.2rem' }}>
                  {selectedOp.name} ({selectedOp.symbol})
                </h2>
              </div>
              <span className="track-badge" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
                {selectedOp.blochAxis}
              </span>
            </div>

            <div className="widget-split" style={{ marginBottom: '1.25rem' }}>
              <div>
                <div className="readout-cell-label" style={{ marginBottom: '0.35rem' }}>
                  {isRobotics || isBiotech ? 'Core Formulation' : 'Matrix Representation'}
                </div>
                <MathBlock
                  tex={
                    isRobotics || isBiotech
                      ? selectedOp.matrixTex
                      : `${selectedOp.symbol} = ${selectedOp.matrixTex}`
                  }
                />
              </div>
              <div>
                <div className="readout-cell-label" style={{ marginBottom: '0.35rem' }}>
                  {isRobotics || isBiotech ? 'Key Property / Law' : 'Basis Action'}
                </div>
                <MathBlock tex={selectedOp.actionTex} />
              </div>
            </div>

            <p style={{ fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--ink-secondary)', marginBottom: '1.35rem' }}>
              <RichText text={selectedOp.notes} />
            </p>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">
                  {isBiotech ? 'Key Benchmark' : isRobotics ? 'Mathematical Structure' : 'Eigenvalues'}
                </div>
                <div className="readout-cell-value" style={{ fontSize: '0.88rem' }}>
                  <RichText text={selectedOp.eigenvalues} />
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Key Identities</div>
                <div className="readout-cell-value" style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                  <RichText text={selectedOp.identities.join('  ·  ')} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Searchable Glossary */}
      {subTab === 'glossary' && (
        <div>
          <input
            type="search"
            className="glossary-search"
            placeholder={
              isBiotech
                ? 'Filter terms (CRISPR, Michaelis, Hill, LNP, CAR-T, AlphaFold, RFdiffusion...)'
                : isRobotics
                  ? 'Filter terms (QDD, ZMP, Jacobian, Capture Point, Diffusion Policy...)'
                  : 'Filter terms (Clifford, Stabilizer, Barren Plateau, Bloch...)'
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search Glossary"
          />

          <div className="glossary-list">
            {filteredGlossary.map((item) => (
              <div key={item.term} className="glossary-card">
                <div className="glossary-cat">{item.category}</div>
                <div className="glossary-term">{item.term}</div>
                <div className="glossary-def">
                  <RichText text={item.definition} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Study Ledger & Curated Primary Texts */}
      {subTab === 'ledger' && (
        <div>
          <div className="readout-grid" style={{ marginBottom: '2rem' }}>
            <div className="readout-cell">
              <div className="readout-cell-label">Chapters Mastered</div>
              <div className="readout-cell-value">
                {domainCompletedCount} / {domainChapterIds.size}
              </div>
            </div>
            <div className="readout-cell">
              <div className="readout-cell-label">Concept Checks Solved</div>
              <div className="readout-cell-value">
                {domainSolvedCount} / {domainCheckIds.size}
              </div>
            </div>
            <div className="readout-cell">
              <div className="readout-cell-label">Saved Bookmarks</div>
              <div className="readout-cell-value">{domainBookmarks.length}</div>
            </div>
          </div>

          <h2 style={{ fontSize: '1.45rem', marginBottom: '0.9rem' }}>
            Track-by-Track Mastery
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '2.5rem' }}>
            {tracks.map((track) => {
              const done = track.chapters.filter((ch) => completedChapters.has(ch.id)).length;
              const pct = (done / track.chapters.length) * 100;
              return (
                <div
                  key={track.id}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-hairline)',
                    borderRadius: '6px',
                    padding: '0.85rem 1.1rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.45rem',
                      fontSize: '0.9rem',
                    }}
                  >
                    <span>
                      <span className="mono" style={{ color: 'var(--vermilion)', marginRight: '0.5rem' }}>
                        Part {track.numeral}
                      </span>
                      <strong>{track.title}</strong>
                    </span>
                    <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                      {done}/{track.chapters.length}
                    </span>
                  </div>
                  <div className="state-bar-track" style={{ height: '7px' }}>
                    <div
                      className="state-bar-fill"
                      style={{ width: `${pct}%`, background: 'var(--malachite)' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {domainBookmarks.length > 0 && (
            <div style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.45rem', marginBottom: '0.75rem' }}>Bookmarked Chapters</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {domainBookmarks.map((cid) => {
                  const ch = getAnyChapterById(cid);
                  if (!ch) return null;
                  return (
                    <button
                      key={cid}
                      className="btn btn-secondary btn-sm"
                      onClick={() => onOpenChapter(cid)}
                    >
                      Ch. {ch.number}: {ch.title} →
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <h2 style={{ fontSize: '1.45rem', marginBottom: '0.35rem' }}>
            Primary Textbooks & Papers
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
            Essential primary literature to read alongside this volume as you advance toward independent research.
          </p>

          <div className="bib-list">
            {bibliography.map((b) => (
              <div key={b.title} className="bib-item">
                <div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-tertiary)' }}>
                    {b.author} ({b.year})
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.14rem', fontWeight: 500, margin: '0.15rem 0 0.3rem' }}>
                    {b.title}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                    {b.note}
                  </div>
                </div>
                <span className="track-badge">{b.level}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-hairline)' }}>
            <button className="btn btn-ghost btn-sm" onClick={onResetProgress}>
              Reset Saved Local Study Progress
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
