import React from 'react';

export default function Masthead({
  domain,
  onSwitchDomain,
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
  const isRobotics = domain === 'robotics';
  const isBiotech = domain === 'biotech';
  const pct = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  const brandName = isBiotech ? 'Franklin' : isRobotics ? 'Lagrange' : 'Hilbert';
  const brandAria = isBiotech
    ? 'Franklin Biotechnology Study Hub'
    : isRobotics
      ? 'Lagrange Humanoid Robotics Hub'
      : 'Hilbert Quantum Computing Hub';

  const navItems = [
    { id: 'atlas', label: 'Syllabus' },
    { id: 'reader', label: 'Reader' },
    { id: 'lab', label: isBiotech ? 'Biotech Lab' : isRobotics ? 'Robotics Lab' : 'Quantum Lab' },
    { id: 'reference', label: 'Reference' },
  ];

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <div className="masthead-left">
          <button
            id="nav-brand-home"
            className="brand-btn"
            onClick={() => onNavigate('atlas')}
            aria-label={brandAria}
          >
            {isBiotech ? (
              <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M10 5 C22 10, 22 22, 10 27" stroke="var(--vermilion)" strokeWidth="2" strokeLinecap="round" />
                <path d="M22 5 C10 10, 10 22, 22 27" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <line x1="12" y1="9" x2="20" y2="9" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
                <line x1="10.5" y1="16" x2="21.5" y2="16" stroke="var(--vermilion)" strokeWidth="1.4" />
                <line x1="12" y1="23" x2="20" y2="23" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
              </svg>
            ) : isRobotics ? (
              <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="7.5" r="3" stroke="currentColor" strokeWidth="1.5" />
                <line x1="16" y1="10.5" x2="16" y2="19.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="16" y1="13" x2="9.5" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="13" x2="23" y2="15.5" stroke="var(--vermilion)" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="16" y1="19.5" x2="11.5" y2="27.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <line x1="16" y1="19.5" x2="21.5" y2="27.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <circle cx="16" cy="19.5" r="2.2" fill="var(--vermilion)" />
              </svg>
            ) : (
              <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.4" />
                <ellipse cx="16" cy="16" rx="12" ry="4.2" stroke="currentColor" strokeWidth="1" strokeDasharray="2.2 2" opacity="0.55" />
                <line x1="16" y1="4" x2="16" y2="28" stroke="currentColor" strokeWidth="0.9" opacity="0.3" />
                <line x1="16" y1="16" x2="23.5" y2="9" stroke="var(--vermilion)" strokeWidth="2" strokeLinecap="round" />
                <circle cx="23.5" cy="9" r="2.2" fill="var(--vermilion)" />
              </svg>
            )}
            <span className="brand-wordmark">
              <span className="brand-title">{brandName}</span>
            </span>
          </button>

          {/* Crisp 3-Volume Platform Switcher */}
          <div className="domain-switcher" role="tablist" aria-label="Switch Study Platform">
            <button
              id="domain-switch-quantum"
              className={`domain-btn ${domain === 'quantum' ? 'active' : ''}`}
              onClick={() => onSwitchDomain('quantum')}
              role="tab"
              aria-selected={domain === 'quantum'}
            >
              Quantum
            </button>
            <button
              id="domain-switch-robotics"
              className={`domain-btn ${domain === 'robotics' ? 'active' : ''}`}
              onClick={() => onSwitchDomain('robotics')}
              role="tab"
              aria-selected={domain === 'robotics'}
            >
              Humanoid
            </button>
            <button
              id="domain-switch-biotech"
              className={`domain-btn ${domain === 'biotech' ? 'active' : ''}`}
              onClick={() => onSwitchDomain('biotech')}
              role="tab"
              aria-selected={domain === 'biotech'}
            >
              Biotech
            </button>
          </div>
        </div>

        <nav className="masthead-nav" aria-label="Primary Navigation">
          {navItems.map((item) => (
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
