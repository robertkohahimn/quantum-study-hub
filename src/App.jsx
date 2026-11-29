import React, { useState, useEffect, useRef, useMemo } from 'react';
import Masthead from './components/Masthead';
import HomeAtlas from './components/views/HomeAtlas';
import LessonReader from './components/views/LessonReader';
import QuantumLab from './components/views/QuantumLab';
import RoboticsLab from './components/views/RoboticsLab';
import BiotechLab from './components/views/BiotechLab';
import ReferenceCompendium from './components/views/ReferenceCompendium';
import FloatingTutorPanel from './components/FloatingTutorPanel';
import StudyNotebookDrawer from './components/StudyNotebookDrawer';
import { ALL_CHAPTERS, getChapterById, getAnyChapterById } from './data/curriculum';
import { ALL_ROBOTICS_CHAPTERS, getRoboticsChapterById } from './data/roboticsCurriculum';
import { ALL_BIOTECH_CHAPTERS, getBiotechChapterById } from './data/biotechCurriculum';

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

  const [domain, setDomain] = useState(saved?.domain || 'quantum'); // 'quantum' | 'robotics' | 'biotech'
  const [activeView, setActiveView] = useState('atlas'); // 'atlas' | 'reader' | 'lab' | 'reference'

  const [quantumChapterId, setQuantumChapterId] = useState(
    saved?.lastChapterId || 'ch-01-complex-phasors'
  );
  const [roboticsChapterId, setRoboticsChapterId] = useState(
    saved?.lastRoboticsChapterId || 'rob-01-so3-quaternions'
  );
  const [biotechChapterId, setBiotechChapterId] = useState(
    saved?.lastBiotechChapterId || 'bio-01-dna-central-dogma'
  );

  const [labPresetId, setLabPresetId] = useState('bell-phi-plus');
  const [roboticsLabMode, setRoboticsLabMode] = useState('balance');
  const [biotechLabMode, setBiotechLabMode] = useState('crispr');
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

  const isRobotics = domain === 'robotics';
  const isBiotech = domain === 'biotech';
  const activeChapterId = isBiotech
    ? biotechChapterId
    : isRobotics
      ? roboticsChapterId
      : quantumChapterId;
  const activeChapter = isBiotech
    ? getBiotechChapterById(biotechChapterId)
    : isRobotics
      ? getRoboticsChapterById(roboticsChapterId)
      : getChapterById(quantumChapterId);

  // Sync theme & domain attributes on <html>
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      theme === 'slate' ? 'slate' : 'ivory'
    );
    document.documentElement.setAttribute('data-domain', domain);
  }, [theme, domain]);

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
    const brand = isBiotech ? 'Franklin' : isRobotics ? 'Lagrange' : 'Hilbert';
    if (activeView === 'reader') {
      document.title = `Ch. ${activeChapter.number}: ${activeChapter.title} — ${brand}`;
    } else if (activeView === 'lab') {
      document.title = isBiotech
        ? 'Biotechnology Lab — Franklin'
        : isRobotics
          ? 'Humanoid Robotics Lab — Lagrange'
          : 'Quantum Statevector Lab — Hilbert';
    } else if (activeView === 'reference') {
      document.title = `Reference Compendium — ${brand}`;
    } else {
      document.title = isBiotech
        ? 'Franklin — Biotechnology & Synthetic Biology Study Hub'
        : isRobotics
          ? 'Lagrange — Humanoid Robotics Study Hub'
          : 'Hilbert — Quantum Computing Study Hub';
    }
  }, [activeView, activeChapter, isRobotics, isBiotech]);

  // Persist study progress locally
  useEffect(() => {
    try {
      const payload = {
        domain,
        theme,
        lastChapterId: quantumChapterId,
        lastRoboticsChapterId: roboticsChapterId,
        lastBiotechChapterId: biotechChapterId,
        completedChapters: Array.from(completedChapters),
        bookmarks: Array.from(bookmarks),
        solvedChecks: Array.from(solvedChecks),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [domain, theme, quantumChapterId, roboticsChapterId, biotechChapterId, completedChapters, bookmarks, solvedChecks]);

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

  const domainChapters = isBiotech
    ? ALL_BIOTECH_CHAPTERS
    : isRobotics
      ? ALL_ROBOTICS_CHAPTERS
      : ALL_CHAPTERS;
  const domainCompletedCount = useMemo(() => {
    const ids = new Set(domainChapters.map((c) => c.id));
    let count = 0;
    for (const id of completedChapters) {
      if (ids.has(id)) count++;
    }
    return count;
  }, [domainChapters, completedChapters]);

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

  const handleSwitchDomain = (nextDomain) => {
    if (nextDomain === domain) return;
    setDomain(nextDomain);
    setActiveView('atlas');
    window.scrollTo(0, 0);
  };

  const handleOpenChapter = (chapterId) => {
    const ch = getAnyChapterById(chapterId);
    if (ch?.domain === 'biotech') {
      setDomain('biotech');
      setBiotechChapterId(chapterId);
    } else if (ch?.domain === 'robotics') {
      setDomain('robotics');
      setRoboticsChapterId(chapterId);
    } else {
      setDomain('quantum');
      setQuantumChapterId(chapterId);
    }
    setActiveView('reader');
  };

  const handleOpenLab = (target) => {
    if (isBiotech) {
      if (target) setBiotechLabMode(target);
    } else if (isRobotics) {
      if (target) setRoboticsLabMode(target);
    } else if (target) {
      setLabPresetId(target);
    }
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

  return (
    <div className="app-shell">
      <Masthead
        domain={domain}
        onSwitchDomain={handleSwitchDomain}
        activeView={activeView}
        onNavigate={(v) => {
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        completedCount={domainCompletedCount}
        totalChapters={domainChapters.length}
        notesCount={notes.length}
        notebookOpen={notebookOpen}
        onToggleNotebook={handleToggleNotebook}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'ivory' ? 'slate' : 'ivory'))}
      />

      <div className="main-content">
        {activeView === 'atlas' && (
          <HomeAtlas
            key={domain}
            domain={domain}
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
            domain={domain}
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

        {activeView === 'lab' &&
          (isBiotech ? (
            <BiotechLab
              key={biotechLabMode}
              initialMode={biotechLabMode}
            />
          ) : isRobotics ? (
            <RoboticsLab
              key={roboticsLabMode}
              initialMode={roboticsLabMode}
              theme={theme}
            />
          ) : (
            <QuantumLab
              key={labPresetId}
              initialPresetId={labPresetId}
              theme={theme}
            />
          ))}

        {activeView === 'reference' && (
          <ReferenceCompendium
            key={domain}
            domain={domain}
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
        domain={domain}
        isOpen={tutorOpen}
        hideFab={notebookOpen}
        onToggleOpen={handleToggleTutor}
        chapter={activeView === 'reader' ? activeChapter : null}
        activeView={activeView}
        onSaveToNotes={handleAddNote}
      />

      <StudyNotebookDrawer
        domain={domain}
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
          <span>
            {isBiotech
              ? 'FRANKLIN · BIOTECHNOLOGY & SYNTHETIC BIOLOGY STUDY HUB'
              : isRobotics
                ? 'LAGRANGE · HUMANOID ROBOTICS STUDY HUB'
                : 'HILBERT · QUANTUM COMPUTING STUDY HUB'}
          </span>
          <span>
            {isBiotech
              ? 'CRISPR, RK4 Gene Circuits & PK/PD Simulators · 18 Chapters · KaTeX Typesetting'
              : isRobotics
                ? 'Planar Kinematics, DLS IK & LIPM Physics · 18 Chapters · KaTeX Typesetting'
                : 'Exact Complex Statevector Engine (1–5 Qubits) · 18 Chapters · KaTeX Typesetting'}
          </span>
        </div>
      </footer>
    </div>
  );
}
