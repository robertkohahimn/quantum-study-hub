import React, { useState, useMemo } from 'react';
import {
  GATE_REFERENCE,
  GLOSSARY_TERMS,
  PRIMARY_BIBLIOGRAPHY,
} from '../../data/referenceData';
import { CURRICULUM_TRACKS, getChapterById } from '../../data/curriculum';
import { MathBlock } from '../MathFormula';

export default function ReferenceCompendium({
  completedChapters,
  bookmarks,
  solvedChecks,
  onOpenChapter,
  onResetProgress,
}) {
  const [subTab, setSubTab] = useState('gates'); // 'gates' | 'glossary' | 'ledger'
  const [selectedGateIdx, setSelectedGateIdx] = useState(0);
  const [query, setQuery] = useState('');

  const selectedGate = GATE_REFERENCE[selectedGateIdx];

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
    );
  }, [query]);

  const totalChecks = CURRICULUM_TRACKS.reduce(
    (sum, t) => sum + t.chapters.reduce((cs, ch) => cs + ch.checks.length, 0),
    0
  );

  return (
    <div className="reference-layout">
      <div className="atlas-header" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="atlas-heading">Reference Compendium</h1>
          <p className="atlas-sub">
            Unitary operator matrices, algebraic identities, formal definitions, and your personal mastery ledger.
          </p>
        </div>

        <div className="filter-strip" role="tablist">
          <button
            className={`filter-btn ${subTab === 'gates' ? 'active' : ''}`}
            onClick={() => setSubTab('gates')}
          >
            Gate Matrices
          </button>
          <button
            className={`filter-btn ${subTab === 'glossary' ? 'active' : ''}`}
            onClick={() => setSubTab('glossary')}
          >
            Glossary ({GLOSSARY_TERMS.length})
          </button>
          <button
            className={`filter-btn ${subTab === 'ledger' ? 'active' : ''}`}
            onClick={() => setSubTab('ledger')}
          >
            Study Ledger & Texts
          </button>
        </div>
      </div>

      {/* Tab 1: Gate & Operator Reference */}
      {subTab === 'gates' && (
        <div className="ref-gate-grid">
          <div className="ref-gate-list">
            {GATE_REFERENCE.map((gate, idx) => (
              <button
                key={gate.symbol}
                className={`ref-gate-btn ${selectedGateIdx === idx ? 'active' : ''}`}
                onClick={() => setSelectedGateIdx(idx)}
              >
                <span className="mono" style={{ fontWeight: 600 }}>
                  {gate.symbol}
                </span>
                <span style={{ fontSize: '0.82rem', opacity: 0.82 }}>{gate.name}</span>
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
                  {selectedGate.group} · {selectedGate.qubits}-Qubit Unitary
                </span>
                <h2 style={{ fontSize: '1.85rem', marginTop: '0.2rem' }}>
                  {selectedGate.name} ({selectedGate.symbol})
                </h2>
              </div>
              <span className="track-badge" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
                {selectedGate.blochAxis}
              </span>
            </div>

            <div className="widget-split" style={{ marginBottom: '1.25rem' }}>
              <div>
                <div className="readout-cell-label" style={{ marginBottom: '0.35rem' }}>
                  Matrix Representation
                </div>
                <MathBlock tex={`${selectedGate.symbol} = ${selectedGate.matrixTex}`} />
              </div>
              <div>
                <div className="readout-cell-label" style={{ marginBottom: '0.35rem' }}>
                  Basis Action
                </div>
                <MathBlock tex={selectedGate.actionTex} />
              </div>
            </div>

            <p style={{ fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--ink-secondary)', marginBottom: '1.35rem' }}>
              {selectedGate.notes}
            </p>

            <div className="readout-grid">
              <div className="readout-cell">
                <div className="readout-cell-label">Eigenvalues</div>
                <div className="readout-cell-value" style={{ fontSize: '0.88rem' }}>
                  {selectedGate.eigenvalues}
                </div>
              </div>
              <div className="readout-cell">
                <div className="readout-cell-label">Key Identities</div>
                <div className="readout-cell-value" style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                  {selectedGate.identities.join('  ·  ')}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Searchable Quantum Glossary */}
      {subTab === 'glossary' && (
        <div>
          <input
            type="search"
            className="glossary-search"
            placeholder="Filter terms (e.g., Clifford, Stabilizer, Barren Plateau, Bloch...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search Quantum Glossary"
          />

          <div className="glossary-list">
            {filteredGlossary.map((item) => (
              <div key={item.term} className="glossary-card">
                <div className="glossary-cat">{item.category}</div>
                <div className="glossary-term">{item.term}</div>
                <div className="glossary-def">{item.definition}</div>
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
              <div className="readout-cell-value">{completedChapters.size} / 18</div>
            </div>
            <div className="readout-cell">
              <div className="readout-cell-label">Concept Checks Solved</div>
              <div className="readout-cell-value">
                {solvedChecks.size} / {totalChecks}
              </div>
            </div>
            <div className="readout-cell">
              <div className="readout-cell-label">Saved Bookmarks</div>
              <div className="readout-cell-value">{bookmarks.size}</div>
            </div>
          </div>

          <h2 style={{ fontSize: '1.45rem', marginBottom: '0.9rem' }}>
            Track-by-Track Mastery
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '2.5rem' }}>
            {CURRICULUM_TRACKS.map((track) => {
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

          {bookmarks.size > 0 && (
            <div style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.45rem', marginBottom: '0.75rem' }}>Bookmarked Chapters</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {Array.from(bookmarks).map((cid) => {
                  const ch = getChapterById(cid);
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
            Essential primary literature to read alongside this platform as you advance toward independent research.
          </p>

          <div className="bib-list">
            {PRIMARY_BIBLIOGRAPHY.map((b) => (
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
