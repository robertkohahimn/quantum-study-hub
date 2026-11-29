import React, { useState, useRef, useMemo } from 'react';
import { RichText } from './MathFormula';
import { getAnyChapterById, ALL_CHAPTERS } from '../data/curriculum';
import { ALL_ROBOTICS_CHAPTERS } from '../data/roboticsCurriculum';
import { ALL_BIOTECH_CHAPTERS } from '../data/biotechCurriculum';

const NOTE_TAGS = [
  { id: 'insight', label: 'Insight' },
  { id: 'formula', label: 'Formula' },
  { id: 'question', label: 'Question' },
  { id: 'highlight', label: 'Highlight' },
  { id: 'tutor', label: 'Tutor' },
];

const QUANTUM_MATH = [
  { label: '|0⟩', insert: '$|0\\rangle$' },
  { label: '|1⟩', insert: '$|1\\rangle$' },
  { label: '|ψ⟩', insert: '$|\\psi\\rangle$' },
  { label: '⟨φ|ψ⟩', insert: '$\\langle\\phi|\\psi\\rangle$' },
  { label: '⊗', insert: '$\\otimes$' },
  { label: '†', insert: '$^\\dagger$' },
  { label: 'θ', insert: '$\\theta$' },
  { label: 'φ', insert: '$\\phi$' },
  { label: 'π', insert: '$\\pi$' },
  { label: '$…$', insert: '$  $', cursorOffset: -2 },
];

const ROBOTICS_MATH = [
  { label: 'SE(3)', insert: '$SE(3)$' },
  { label: 'J(q)', insert: '$J(q)$' },
  { label: 'τ', insert: '$\\tau$' },
  { label: 'q̈', insert: '$\\ddot{q}$' },
  { label: 'ξ', insert: '$\\xi$' },
  { label: 'ω₀', insert: '$\\omega_0$' },
  { label: 'μ', insert: '$\\mu$' },
  { label: 'θ', insert: '$\\theta$' },
  { label: 'λ', insert: '$\\lambda$' },
  { label: '$…$', insert: '$  $', cursorOffset: -2 },
];

const BIOTECH_MATH = [
  { label: 'ΔG', insert: '$\\Delta G$' },
  { label: 'K_d', insert: '$K_d$' },
  { label: 'K_m', insert: '$K_m$' },
  { label: 'V_max', insert: '$V_{\\max}$' },
  { label: 'k_cat', insert: '$k_{\\text{cat}}$' },
  { label: 't_½', insert: '$t_{1/2}$' },
  { label: 'EC₅₀', insert: '$EC_{50}$' },
  { label: '5\'→3\'', insert: '$5\'\\to 3\'$' },
  { label: 'pK_a', insert: '$\\text{p}K_a$' },
  { label: '$…$', insert: '$  $', cursorOffset: -2 },
];

function formatRelativeTime(ts) {
  const diffSec = Math.floor((Date.now() - ts) / 1000);
  if (diffSec < 60) return 'just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(ts).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

export default function StudyNotebookDrawer({
  domain = 'quantum',
  isOpen,
  onClose,
  onSwitchToTutor,
  notes,
  activeChapter,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  onJumpToChapter,
}) {
  const quickMath =
    domain === 'biotech'
      ? BIOTECH_MATH
      : domain === 'robotics'
        ? ROBOTICS_MATH
        : QUANTUM_MATH;
  const [scope, setScope] = useState('chapter'); // 'chapter' | 'all'
  const [tagFilter, setTagFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [draftBody, setDraftBody] = useState('');
  const [draftTag, setDraftTag] = useState('insight');
  const [previewDraft, setPreviewDraft] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editBody, setEditBody] = useState('');
  const [editTag, setEditTag] = useState('insight');

  const textareaRef = useRef(null);

  const effectiveScope = activeChapter ? scope : 'all';

  const visibleNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((n) => {
      if (effectiveScope === 'chapter' && activeChapter && n.chapterId !== activeChapter.id) {
        return false;
      }
      if (tagFilter !== 'all' && n.tag !== tagFilter) {
        return false;
      }
      if (q) {
        const ch = n.chapterId ? getAnyChapterById(n.chapterId) : null;
        const hay = `${n.body} ${n.quote || ''} ${n.tag} ${ch ? ch.title : ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [notes, effectiveScope, activeChapter, tagFilter, searchQuery]);

  const chapterCount = activeChapter
    ? notes.filter((n) => n.chapterId === activeChapter.id).length
    : 0;

  const insertSymbol = (sym) => {
    const el = textareaRef.current;
    if (!el) {
      setDraftBody((prev) => prev + sym.insert);
      return;
    }
    const start = el.selectionStart ?? draftBody.length;
    const end = el.selectionEnd ?? draftBody.length;
    const next = draftBody.slice(0, start) + sym.insert + draftBody.slice(end);
    setDraftBody(next);
    setTimeout(() => {
      el.focus();
      const pos = start + sym.insert.length + (sym.cursorOffset || 0);
      el.setSelectionRange(pos, pos);
    }, 0);
  };

  const handleCreate = (e) => {
    e?.preventDefault();
    const text = draftBody.trim();
    if (!text) return;
    onAddNote({
      chapterId: activeChapter ? activeChapter.id : null,
      tag: draftTag,
      body: text,
      quote: '',
    });
    setDraftBody('');
    setPreviewDraft(false);
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditBody(note.body);
    setEditTag(note.tag);
  };

  const saveEdit = (id) => {
    onUpdateNote(id, { body: editBody.trim(), tag: editTag });
    setEditingId(null);
  };

  const handleExportMarkdown = () => {
    const lines = [
      '# Hilbert · Lagrange · Franklin — Tri-Volume Study Notes',
      `_Exported ${new Date().toLocaleDateString()}_`,
      '',
    ];

    const grouped = new Map();
    for (const n of notes) {
      const key = n.chapterId || 'general';
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(n);
    }

    // Order by chapter number across Quantum, Humanoid, and Biotech volumes
    const orderedKeys = [
      ...ALL_CHAPTERS.map((c) => c.id).filter((id) => grouped.has(id)),
      ...ALL_ROBOTICS_CHAPTERS.map((c) => c.id).filter((id) => grouped.has(id)),
      ...ALL_BIOTECH_CHAPTERS.map((c) => c.id).filter((id) => grouped.has(id)),
      ...(grouped.has('general') ? ['general'] : []),
    ];

    for (const key of orderedKeys) {
      if (key === 'general') {
        lines.push('## General Study Notes', '');
      } else {
        const ch = getAnyChapterById(key);
        if (!ch) continue;
        const vol =
          ch.domain === 'biotech'
            ? 'Biotech'
            : ch.domain === 'robotics'
              ? 'Humanoid'
              : 'Quantum';
        lines.push(`## [${vol}] Part ${ch.trackNumeral} · Ch. ${ch.number}: ${ch.title}`, '');
      }
      for (const n of grouped.get(key)) {
        lines.push(`### [${n.tag.toUpperCase()}]`);
        if (n.quote) {
          lines.push(`> ${n.quote}`, '');
        }
        if (n.body) {
          lines.push(n.body, '');
        }
      }
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hilbert-lagrange-franklin-study-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <aside
      id="study-notebook-drawer"
      className="notebook-drawer"
      aria-label="Study Notebook"
    >
      {/* Header */}
      <div className="notebook-header">
        <div>
          <div className="notebook-title-row">
            <span className="notebook-glyph" aria-hidden="true">
              ✎
            </span>
            <h2 className="notebook-title">Study Notebook</h2>
            <span className="tutor-engine-tag">{notes.length}</span>
          </div>
          <div className="notebook-subtitle">
            {activeChapter
              ? `Ch. ${activeChapter.number} · ${activeChapter.title}`
              : 'All Study Notes · Press N to toggle'}
          </div>
        </div>

        <div className="tutor-header-actions">
          {onSwitchToTutor && (
            <button
              id="notebook-to-tutor-btn"
              className="tutor-icon-btn"
              onClick={onSwitchToTutor}
              title="Switch to AI Tutor"
            >
              {domain === 'biotech' ? 'ℱ Tutor' : domain === 'robotics' ? 'ℒ Tutor' : 'ψ Tutor'}
            </button>
          )}
          {notes.length > 0 && (
            <button
              id="notebook-export-btn"
              className="tutor-icon-btn"
              onClick={handleExportMarkdown}
              title="Download all study notes as Markdown (.md)"
            >
              Export .md
            </button>
          )}
          <button
            id="notebook-close-btn"
            className="tutor-icon-btn"
            onClick={onClose}
            aria-label="Close Study Notebook"
          >
            ×
          </button>
        </div>
      </div>

      {/* Scope Switcher & Search */}
      <div className="notebook-controls">
        <div className="filter-strip" style={{ width: '100%' }}>
          {activeChapter && (
            <button
              className={`filter-btn ${effectiveScope === 'chapter' ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setScope('chapter')}
            >
              This Chapter ({chapterCount})
            </button>
          )}
          <button
            className={`filter-btn ${effectiveScope === 'all' ? 'active' : ''}`}
            style={{ flex: 1 }}
            onClick={() => setScope('all')}
          >
            All Notes ({notes.length})
          </button>
        </div>

        <div className="notebook-tag-strip">
          <button
            className={`nb-tag-filter ${tagFilter === 'all' ? 'active' : ''}`}
            onClick={() => setTagFilter('all')}
          >
            All
          </button>
          {NOTE_TAGS.map((t) => (
            <button
              key={t.id}
              className={`nb-tag-filter ${t.id} ${tagFilter === t.id ? 'active' : ''}`}
              onClick={() => setTagFilter(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {notes.length > 0 && (
          <input
            type="search"
            className="notebook-search"
            placeholder="Search notes, formulas, or quotes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search study notes"
          />
        )}
      </div>

      {/* Quick-Capture Math-Aware Composer */}
      <form className="notebook-composer" onSubmit={handleCreate}>
        <div className="notebook-composer-top">
          <div className="nb-tag-picker">
            {NOTE_TAGS.slice(0, 3).map((t) => (
              <button
                type="button"
                key={t.id}
                className={`nb-pick-btn ${draftTag === t.id ? 'active' : ''}`}
                onClick={() => setDraftTag(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`tutor-icon-btn ${previewDraft ? 'active' : ''}`}
            onClick={() => setPreviewDraft((v) => !v)}
          >
            {previewDraft ? 'Edit' : 'Preview Math'}
          </button>
        </div>

        <div className="quick-math-bar" aria-label="Insert Math Symbols">
          {quickMath.map((s) => (
            <button
              type="button"
              key={s.label}
              className="qmath-btn"
              onClick={() => insertSymbol(s)}
              title={`Insert ${s.label}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {previewDraft ? (
          <div className="notebook-preview-box">
            {draftBody.trim() ? (
              <RichText text={draftBody} />
            ) : (
              <span style={{ color: 'var(--ink-tertiary)', fontStyle: 'italic' }}>
                Nothing to preview yet…
              </span>
            )}
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            id="notebook-textarea"
            className="notebook-textarea"
            rows={3}
            placeholder={
              activeChapter
                ? `Jot a note for Ch. ${activeChapter.number}… (supports $LaTeX$ math, Ctrl+Enter to save)`
                : 'Jot a study note… (supports $LaTeX$ math, Ctrl+Enter to save)'
            }
            value={draftBody}
            onChange={(e) => setDraftBody(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                handleCreate(e);
              }
            }}
          />
        )}

        <div className="notebook-composer-foot">
          <span className="mono" style={{ fontSize: '0.67rem', color: 'var(--ink-tertiary)' }}>
            Tip: Highlight lesson text → <strong>+ Note</strong> to clip quotes
          </span>
          <button
            id="notebook-save-btn"
            type="submit"
            className="btn btn-primary btn-sm"
            disabled={!draftBody.trim()}
          >
            Save Note
          </button>
        </div>
      </form>

      {/* Notes Feed */}
      <div className="notebook-list">
        {visibleNotes.length === 0 ? (
          <div className="notebook-empty">
            <div className="serif" style={{ fontSize: '1.08rem', marginBottom: '0.35rem', color: 'var(--ink-primary)' }}>
              {notes.length === 0
                ? 'Your margin notebook is empty.'
                : 'No notes match this filter.'}
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
              Type an insight above, highlight any lesson passage and click <strong>+ Note</strong>,
              or click <strong>+ Save to Notes</strong> on any AI Tutor explanation.
            </p>
          </div>
        ) : (
          visibleNotes.map((note) => {
            const ch = note.chapterId ? getAnyChapterById(note.chapterId) : null;
            const isEditing = editingId === note.id;

            return (
              <div key={note.id} className="note-card">
                <div className="note-card-head">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <span className={`note-tag-pill ${note.tag}`}>{note.tag}</span>
                    {ch && effectiveScope === 'all' && (
                      <button
                        className="note-ch-link"
                        onClick={() => onJumpToChapter(ch.id)}
                        title={`Jump to Ch. ${ch.number}: ${ch.title}`}
                      >
                        Ch. {ch.number}: {ch.title}
                      </button>
                    )}
                    <span className="note-time">{formatRelativeTime(note.updatedAt)}</span>
                  </div>

                  <div className="note-card-actions">
                    {!isEditing && (
                      <button
                        className="tutor-icon-btn"
                        onClick={() => startEdit(note)}
                        title="Edit note"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      className="tutor-icon-btn"
                      onClick={() => onDeleteNote(note.id)}
                      title="Delete note"
                    >
                      ×
                    </button>
                  </div>
                </div>

                {note.quote && (
                  <blockquote className="note-quote">
                    “{note.quote}”
                  </blockquote>
                )}

                {isEditing ? (
                  <div style={{ marginTop: '0.5rem' }}>
                    <div className="nb-tag-picker" style={{ marginBottom: '0.45rem' }}>
                      {NOTE_TAGS.map((t) => (
                        <button
                          type="button"
                          key={t.id}
                          className={`nb-pick-btn ${editTag === t.id ? 'active' : ''}`}
                          onClick={() => setEditTag(t.id)}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                    <textarea
                      className="notebook-textarea"
                      rows={3}
                      value={editBody}
                      onChange={(e) => setEditBody(e.target.value)}
                      placeholder="Add your annotation or derivation…"
                      autoFocus
                    />
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem', marginTop: '0.45rem' }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => saveEdit(note.id)}
                      >
                        Update
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="note-card-body">
                    {note.body ? (
                      note.body.split('\n\n').map((para, pi) => (
                        <p key={pi} style={{ marginBottom: pi < note.body.split('\n\n').length - 1 ? '0.45rem' : 0 }}>
                          <RichText text={para} />
                        </p>
                      ))
                    ) : (
                      <button
                        className="note-add-caption-btn"
                        onClick={() => startEdit(note)}
                      >
                        + Add your own annotation…
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
