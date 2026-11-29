import React, { useState, useEffect, useRef } from 'react';
import Masthead from './components/Masthead';
import HomeAtlas from './components/views/HomeAtlas';
import LessonReader from './components/views/LessonReader';
import QuantumLab from './components/views/QuantumLab';
import ReferenceCompendium from './components/views/ReferenceCompendium';
import FloatingTutorPanel from './components/FloatingTutorPanel';
import { ALL_CHAPTERS, getChapterById } from './data/curriculum';

const STORAGE_KEY = 'hilbert_quantum_study_v1';

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function App() {
  const saved = loadSavedState();

  const [activeView, setActiveView] = useState('atlas'); // 'atlas' | 'reader' | 'lab' | 'reference'
  const [activeChapterId, setActiveChapterId] = useState(
    saved?.lastChapterId || 'ch-01-complex-phasors'
  );
  const [labPresetId, setLabPresetId] = useState('bell-phi-plus');
  const [theme, setTheme] = useState(saved?.theme || 'ivory');

  const [tutorOpen, setTutorOpen] = useState(false);
  const tutorRef = useRef(null);

  const [completedChapters, setCompletedChapters] = useState(
    () => new Set(saved?.completedChapters || [])
  );
  const [bookmarks, setBookmarks] = useState(
    () => new Set(saved?.bookmarks || [])
  );
  const [solvedChecks, setSolvedChecks] = useState(
    () => new Set(saved?.solvedChecks || [])
  );

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      theme === 'slate' ? 'slate' : 'ivory'
    );
  }, [theme]);

  // Update page <title> contextually
  useEffect(() => {
    if (activeView === 'reader') {
      const ch = getChapterById(activeChapterId);
      document.title = `Ch. ${ch.number}: ${ch.title} — Hilbert`;
    } else if (activeView === 'lab') {
      document.title = 'Quantum Statevector Lab — Hilbert';
    } else if (activeView === 'reference') {
      document.title = 'Reference Compendium — Hilbert';
    } else {
      document.title = 'Hilbert — Quantum Computing Study Hub';
    }
  }, [activeView, activeChapterId]);

  // Persist study progress locally
  useEffect(() => {
    try {
      const payload = {
        theme,
        lastChapterId: activeChapterId,
        completedChapters: Array.from(completedChapters),
        bookmarks: Array.from(bookmarks),
        solvedChecks: Array.from(solvedChecks),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme, activeChapterId, completedChapters, bookmarks, solvedChecks]);

  const handleOpenChapter = (chapterId) => {
    setActiveChapterId(chapterId);
    setActiveView('reader');
  };

  const handleOpenLab = (presetId) => {
    if (presetId) setLabPresetId(presetId);
    setActiveView('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHighlightAction = (kind, text) => {
    setTutorOpen(true);
    tutorRef.current?.handleHighlight(kind, text);
  };

  const handleToggleComplete = (chapterId) => {
    setCompletedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  };

  const handleToggleBookmark = (chapterId) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  };

  const handleMarkCheckSolved = (checkId) => {
    setSolvedChecks((prev) => {
      if (prev.has(checkId)) return prev;
      const next = new Set(prev);
      next.add(checkId);
      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedChapters(new Set());
    setBookmarks(new Set());
    setSolvedChecks(new Set());
  };

  const activeChapter = getChapterById(activeChapterId);

  return (
    <div className="app-shell">
      <Masthead
        activeView={activeView}
        onNavigate={(v) => {
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        completedCount={completedChapters.size}
        totalChapters={ALL_CHAPTERS.length}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'ivory' ? 'slate' : 'ivory'))}
      />

      <div className="main-content">
        {activeView === 'atlas' && (
          <HomeAtlas
            completedChapters={completedChapters}
            solvedChecks={solvedChecks}
            lastChapterId={activeChapterId}
            onOpenChapter={handleOpenChapter}
            onOpenLab={handleOpenLab}
            theme={theme}
          />
        )}

        {activeView === 'reader' && (
          <LessonReader
            key={activeChapterId}
            chapterId={activeChapterId}
            onSelectChapter={handleOpenChapter}
            completedChapters={completedChapters}
            onToggleComplete={handleToggleComplete}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            solvedChecks={solvedChecks}
            onMarkCheckSolved={handleMarkCheckSolved}
            onOpenLab={handleOpenLab}
            onHighlightAction={handleHighlightAction}
            theme={theme}
          />
        )}

        {activeView === 'lab' && (
          <QuantumLab
            key={labPresetId}
            initialPresetId={labPresetId}
            theme={theme}
          />
        )}

        {activeView === 'reference' && (
          <ReferenceCompendium
            completedChapters={completedChapters}
            bookmarks={bookmarks}
            solvedChecks={solvedChecks}
            onOpenChapter={handleOpenChapter}
            onResetProgress={handleResetProgress}
          />
        )}
      </div>

      <FloatingTutorPanel
        ref={tutorRef}
        isOpen={tutorOpen}
        onToggleOpen={setTutorOpen}
        chapter={activeView === 'reader' ? activeChapter : null}
        activeView={activeView}
      />

      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>HILBERT · QUANTUM COMPUTING STUDY HUB</span>
          <span>Exact Complex Statevector Engine (1–5 Qubits) · 18 Chapters · KaTeX Typesetting</span>
        </div>
      </footer>
    </div>
  );
}
