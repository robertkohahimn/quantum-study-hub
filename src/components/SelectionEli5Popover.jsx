import React, { useEffect, useState, useCallback } from 'react';

/**
 * Editorial Text-Selection Popover inside the Monograph Reader.
 * Highlights any lesson passage -> floats cleanly above selection with
 * instant "ELI5", "Intuition", and "Ask Tutor" actions.
 */
export default function SelectionEli5Popover({
  containerRef,
  onAction,
}) {
  const [popover, setPopover] = useState(null); // { text, top, left }

  const updateSelection = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      setPopover(null);
      return;
    }

    const text = sel.toString().replace(/\s+/g, ' ').trim();
    if (text.length < 3 || text.length > 900) {
      setPopover(null);
      return;
    }

    const container = containerRef?.current;
    if (!container) return;

    const range = sel.getRangeAt(0);
    const common = range.commonAncestorContainer;
    if (!container.contains(common)) {
      setPopover(null);
      return;
    }

    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) {
      setPopover(null);
      return;
    }

    // Hide if selection has scrolled outside the visible viewport
    if (rect.bottom < 58 || rect.top > window.innerHeight - 16) {
      setPopover(null);
      return;
    }

    // Clamp horizontally within viewport
    const popoverWidth = 340;
    const rawLeft = rect.left + rect.width / 2;
    const clampedLeft = Math.max(
      popoverWidth / 2 + 12,
      Math.min(window.innerWidth - popoverWidth / 2 - 12, rawLeft)
    );
    const top = Math.max(68, rect.top - 10);

    setPopover({ text, top, left: clampedLeft });
  }, [containerRef]);

  useEffect(() => {
    let timer = null;
    const schedule = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(updateSelection, 20);
    };
    const handleKeyUp = (e) => {
      if (e.key === 'Escape') {
        setPopover(null);
        return;
      }
      schedule();
    };

    document.addEventListener('mouseup', schedule);
    document.addEventListener('selectionchange', schedule);
    document.addEventListener('keyup', handleKeyUp);
    window.addEventListener('scroll', updateSelection, { passive: true });

    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener('mouseup', schedule);
      document.removeEventListener('selectionchange', schedule);
      document.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('scroll', updateSelection);
    };
  }, [updateSelection]);

  if (!popover) return null;

  const trigger = (kind) => {
    const excerpt = popover.text;
    setPopover(null);
    window.getSelection()?.removeAllRanges();
    onAction(kind, excerpt);
  };

  return (
    <div
      id="selection-eli5-popover"
      className="selection-popover"
      style={{ top: `${popover.top}px`, left: `${popover.left}px` }}
      role="toolbar"
      aria-label="Lesson Highlight Actions"
      onMouseDown={(e) => e.preventDefault()}
    >
      <button
        id="popover-btn-eli5"
        className="sel-pop-btn eli5"
        onClick={() => trigger('eli5')}
        title="Explain the highlighted passage like I'm five"
      >
        ELI5
      </button>
      <span className="sel-pop-div" aria-hidden="true" />
      <button
        id="popover-btn-intuition"
        className="sel-pop-btn"
        onClick={() => trigger('intuition')}
        title="Explain the intuition step-by-step"
      >
        Intuition
      </button>
      <span className="sel-pop-div" aria-hidden="true" />
      <button
        id="popover-btn-ask"
        className="sel-pop-btn"
        onClick={() => trigger('ask')}
        title="Attach this passage and ask the Tutor your own question"
      >
        Ask Tutor
      </button>
      <span className="sel-pop-div" aria-hidden="true" />
      <button
        id="popover-btn-note"
        className="sel-pop-btn note"
        onClick={() => trigger('note')}
        title="Clip this passage straight into your Study Notebook"
      >
        + Note
      </button>
    </div>
  );
}
