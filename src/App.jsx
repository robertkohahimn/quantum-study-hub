import React, { useState, useEffect, useRef, useMemo } from 'react';
import Masthead from './components/Masthead';
import HomeAtlas from './components/views/HomeAtlas';
import LessonReader from './components/views/LessonReader';
import QuantumLab from './components/views/QuantumLab';
import ReferenceCompendium from './components/views/ReferenceCompendium';
import FloatingTutorPanel from './components/FloatingTutorPanel';
import StudyNotebookDrawer from './components/StudyNotebookDrawer';
import { ALL_CHAPTERS, getChapterById } from './data/curriculum';

const STORAGE_KEY = 'hilbert_quantum_study_v1';
const NOTES_STORAGE_KEY = 'hilbert_study_notes_v1';

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function loadSavedNotes() {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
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
  const [notebookOpen, setNotebookOpen] = useState(false);
  const tutorRef = useRef(null);

  const [notes, setNotes] = useState(loadSavedNotes);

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

  // Keyboard shortcut: press N (outside inputs) to toggle Study Notebook
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
        return;
      }
      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotebookOpen((prev) => {
          const next = !prev;
          if (next) setTutorOpen(false);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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

  // Persist study notes locally
  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const noteCountsByChapter = useMemo(() => {
    const map = {};
    for (const n of notes) {
      if (n.chapterId) {
        map[n.chapterId] = (map[n.chapterId] || 0) + 1;
      }
    }
    return map;
  }, [notes]);

  const handleAddNote = ({ chapterId, tag = 'insight', body = '', quote = '' }) => {
    const now = Date.now();
    const newNote = {
      id: `note-${now}-${Math.random().toString(36).slice(2, 6)}`,
      chapterId,
      tag,
      body,
      quote,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleUpdateNote = (id, patch) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n))
    );
  };

  const handleDeleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleOpenChapter = (chapterId) => {
    setActiveChapterId(chapterId);
    setActiveView('reader');
  };

  const handleOpenLab = (presetId) => {
    if (presetId) setLabPresetId(presetId);
    setActiveView('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTutor = (open) => {
    setTutorOpen(open);
    if (open) setNotebookOpen(false);
  };

  const handleToggleNotebook = () => {
    setNotebookOpen((prev) => {
      const next = !prev;
      if (next) setTutorOpen(false);
      return next;
    });
  };

  const handleHighlightAction = (kind, text) => {
    if (kind === 'note') {
      handleAddNote({
        chapterId: activeChapterId,
        tag: 'highlight',
        quote: text,
        body: '',
      });
      setTutorOpen(false);
      setNotebookOpen(true);
      return;
    }
    setNotebookOpen(false);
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
        notesCount={notes.length}
        notebookOpen={notebookOpen}
        onToggleNotebook={handleToggleNotebook}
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
            noteCountsByChapter={noteCountsByChapter}
            onOpenNotes={() => {
              setTutorOpen(false);
              setNotebookOpen(true);
            }}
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
        hideFab={notebookOpen}
        onToggleOpen={handleToggleTutor}
        chapter={activeView === 'reader' ? activeChapter : null}
        activeView={activeView}
        onSaveToNotes={handleAddNote}
      />

      <StudyNotebookDrawer
        isOpen={notebookOpen}
        onClose={() => setNotebookOpen(false)}
        onSwitchToTutor={() => {
          setNotebookOpen(false);
          setTutorOpen(true);
        }}
        notes={notes}
        activeChapter={activeView === 'reader' ? activeChapter : null}
        onAddNote={handleAddNote}
        onUpdateNote={handleUpdateNote}
        onDeleteNote={handleDeleteNote}
        onJumpToChapter={(cid) => {
          handleOpenChapter(cid);
        }}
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
