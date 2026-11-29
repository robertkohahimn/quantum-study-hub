import React from 'react';

const NAV_ITEMS = [
  { id: 'atlas', label: 'Syllabus' },
  { id: 'reader', label: 'Reader' },
  { id: 'lab', label: 'Quantum Lab' },
  { id: 'reference', label: 'Reference' },
];

export default function Masthead({
  activeView,
  onNavigate,
  completedCount,
  totalChapters,
  notesCount,
  notebookOpen,
  onToggleNotebook,
  theme,
  onToggleTheme,
}) {
  const pct = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <button
          id="nav-brand-home"
          className="brand-btn"
          onClick={() => onNavigate('atlas')}
          aria-label="Hilbert Quantum Computing Study Hub Home"
        >
          <svg
            className="brand-mark"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="16"
              cy="16"
              r="12"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="12"
              ry="4.2"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2.2 2"
              opacity="0.55"
            />
            <line
              x1="16"
              y1="4"
              x2="16"
              y2="28"
              stroke="currentColor"
              strokeWidth="0.9"
              opacity="0.3"
            />
            <line
              x1="16"
              y1="16"
              x2="23.5"
              y2="9"
              stroke="var(--vermilion)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="23.5" cy="9" r="2.2" fill="var(--vermilion)" />
          </svg>
          <span className="brand-wordmark">
            <span className="brand-title">Hilbert</span>
            <span className="brand-edition">Quantum Treatise · Ed. I</span>
          </span>
        </button>

        <nav className="masthead-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              className={`nav-tab ${activeView === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="masthead-meta">
          <div
            className="progress-pill-inline"
            title={`${completedCount} of ${totalChapters} chapters mastered`}
          >
            <span>
              {completedCount}/{totalChapters}
            </span>
            <span className="progress-bar-mini">
              <span
                className="progress-bar-mini-fill"
                style={{ width: `${pct}%` }}
              />
            </span>
          </div>

          <button
            id="masthead-notes-btn"
            className={`theme-toggle ${notebookOpen ? 'active-note-btn' : ''}`}
            onClick={onToggleNotebook}
            title="Open Study Notebook (Shortcut: N)"
          >
            <span>✎ Notes{notesCount > 0 ? ` · ${notesCount}` : ''}</span>
          </button>

          <button
            id="theme-toggle-btn"
            className="theme-toggle"
            onClick={onToggleTheme}
            title="Switch between Archival Ivory and Observatory Slate"
          >
            {theme === 'ivory' ? 'Slate' : 'Ivory'}
          </button>
        </div>
      </div>
    </header>
  );
}
