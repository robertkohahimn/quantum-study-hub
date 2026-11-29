import React, { useState, useRef, useEffect, useImperativeHandle } from 'react';
import { RichText } from './MathFormula';
import {
  GLM_ENDPOINTS,
  GLM_MODELS,
  generateBuiltInTutorReply,
  getSuggestedPrompts,
  queryLiveLLM,
} from '../engine/quantumTutor';

const AI_SETTINGS_KEY = 'hilbert_tutor_byok_v1';

function loadAiSettings() {
  try {
    return JSON.parse(localStorage.getItem(AI_SETTINGS_KEY) || '{}');
  } catch {
    return {};
  }
}

export default function FloatingTutorPanel({
  ref,
  domain = 'quantum',
  isOpen,
  hideFab,
  onToggleOpen,
  chapter,
  activeView,
  onSaveToNotes,
}) {
  const isRobotics = domain === 'robotics';
  const isBiotech = domain === 'biotech';
  const savedCfg = loadAiSettings();

  const [mode, setMode] = useState('eli5'); // 'eli5' | 'intuition' | 'rigorous'
  const [expanded, setExpanded] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [provider, setProvider] = useState(savedCfg.provider || 'builtin'); // 'builtin' | 'glm' | 'gemini' | 'openai'
  const [apiKeys, setApiKeys] = useState(() => ({
    glm: savedCfg.apiKeys?.glm || (savedCfg.provider === 'glm' ? savedCfg.apiKey : '') || '',
    gemini: savedCfg.apiKeys?.gemini || (savedCfg.provider === 'gemini' ? savedCfg.apiKey : '') || '',
    openai: savedCfg.apiKeys?.openai || (savedCfg.provider === 'openai' ? savedCfg.apiKey : '') || '',
  }));
  const [glmEndpoint, setGlmEndpoint] = useState(savedCfg.glmEndpoint || 'global');
  const [glmModel, setGlmModel] = useState(savedCfg.glmModel || 'glm-4.5-flash');

  const [messages, setMessages] = useState([]);
  const [savedMsgIds, setSavedMsgIds] = useState(() => new Set());
  const [attachedQuote, setAttachedQuote] = useState('');
  const [draft, setDraft] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [notice, setNotice] = useState('');

  const listEndRef = useRef(null);
  const inputRef = useRef(null);

  const activeApiKey = provider === 'builtin' ? '' : apiKeys[provider] || '';

  useEffect(() => {
    try {
      localStorage.setItem(
        AI_SETTINGS_KEY,
        JSON.stringify({ provider, apiKeys, glmEndpoint, glmModel })
      );
    } catch {
      // Ignore storage errors
    }
  }, [provider, apiKeys, glmEndpoint, glmModel]);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isThinking, isOpen]);

  const sendQuestion = async ({
    promptText,
    quote = '',
    overrideMode = null,
  }) => {
    const cleanPrompt = promptText.trim();
    if (!cleanPrompt) return;

    const useMode = overrideMode || mode;
    const userMsg = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: cleanPrompt,
      quote: quote || '',
      mode: useMode,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setDraft('');
    setAttachedQuote('');
    setNotice('');
    setIsThinking(true);

    try {
      let reply;
      if (provider !== 'builtin' && activeApiKey.trim()) {
        try {
          reply = await queryLiveLLM({
            provider,
            apiKey: activeApiKey,
            glmEndpoint,
            glmModel,
            domain,
            prompt: cleanPrompt,
            highlightedText: quote,
            mode: useMode,
            chapter,
            history: messages,
          });
        } catch (err) {
          setNotice(
            `${err.message} — fell back to Built-in Tutor.`
          );
          reply = generateBuiltInTutorReply({
            prompt: cleanPrompt,
            highlightedText: quote,
            mode: useMode,
            chapter,
            domain,
          });
        }
      } else {
        await new Promise((r) => setTimeout(r, 160));
        reply = generateBuiltInTutorReply({
          prompt: cleanPrompt,
          highlightedText: quote,
          mode: useMode,
          chapter,
          domain,
        });
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          heading: reply.heading,
          text: reply.body,
          source: reply.source,
          mode: reply.mode,
          followUps: reply.followUps || [],
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  useImperativeHandle(ref, () => ({
    handleHighlight(kind, text) {
      if (kind === 'ask') {
        setAttachedQuote(text);
        setTimeout(() => inputRef.current?.focus(), 60);
      } else if (kind === 'eli5') {
        setMode('eli5');
        sendQuestion({
          promptText: 'ELI5 this highlighted passage',
          quote: text,
          overrideMode: 'eli5',
        });
      } else if (kind === 'intuition') {
        setMode('intuition');
        sendQuestion({
          promptText: 'Explain the intuition behind this passage step-by-step',
          quote: text,
          overrideMode: 'intuition',
        });
      }
    },
  }));

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion({ promptText: draft, quote: attachedQuote });
  };

  const suggestions = getSuggestedPrompts(chapter, domain);
  const contextBadge =
    activeView === 'reader' && chapter
      ? `Ch. ${chapter.number} · ${chapter.title}`
      : activeView === 'lab'
      ? isBiotech
        ? 'Biotech Lab'
        : isRobotics
        ? 'Humanoid Robotics Lab'
        : 'Quantum Circuit Lab'
      : activeView === 'reference'
      ? 'Reference Compendium'
      : isBiotech
      ? 'Biotechnology Atlas'
      : isRobotics
      ? 'Humanoid Robotics Atlas'
      : 'Quantum Curriculum Atlas';

  const engineLabel =
    provider === 'glm' && activeApiKey.trim()
      ? 'GLM'
      : provider === 'gemini' && activeApiKey.trim()
      ? 'Gemini'
      : provider === 'openai' && activeApiKey.trim()
      ? 'OpenAI'
      : 'Built-in';

  const glyph = isBiotech ? 'ℱ' : isRobotics ? 'ℒ' : 'ψ';
  const tutorBrand = isBiotech
    ? 'Franklin Tutor'
    : isRobotics
      ? 'Lagrange Tutor'
      : 'Hilbert Tutor';

  if (!isOpen) {
    if (hideFab) return null;
    return (
      <button
        id="floating-tutor-fab"
        className="tutor-fab"
        onClick={() => onToggleOpen(true)}
        aria-label={`Open ${tutorBrand}`}
      >
        <span className="tutor-fab-glyph" aria-hidden="true">
          {glyph}
        </span>
        <span className="tutor-fab-text">
          <span className="tutor-fab-title">AI Tutor</span>
          <span className="tutor-fab-sub">
            {activeView === 'reader' && chapter
              ? `Ch. ${chapter.number} · Highlight for ELI5`
              : 'Ask about any concept'}
          </span>
        </span>
      </button>
    );
  }

  return (
    <aside
      id="floating-tutor-panel"
      className={`tutor-panel ${expanded ? 'expanded' : ''}`}
      aria-label={tutorBrand}
    >
      {/* Header */}
      <div className="tutor-header">
        <div className="tutor-header-left">
          <span className="tutor-glyph" aria-hidden="true">
            {glyph}
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="tutor-title-row">
              <span className="tutor-name">{tutorBrand}</span>
              <span className="tutor-engine-tag">{engineLabel}</span>
            </div>
            <div className="tutor-context-line" title={contextBadge}>
              {contextBadge}
            </div>
          </div>
        </div>

        <div className="tutor-header-actions">
          <button
            id="tutor-settings-btn"
            className={`tutor-icon-btn ${showSettings ? 'active' : ''}`}
            onClick={() => setShowSettings((v) => !v)}
            title="Configure optional GLM, Gemini, or OpenAI API key"
            aria-label="Tutor AI Settings"
          >
            Key
          </button>
          <button
            className="tutor-icon-btn"
            onClick={() => setExpanded((v) => !v)}
            title={expanded ? 'Compact width' : 'Expand width'}
            aria-label={expanded ? 'Shrink tutor panel' : 'Expand tutor panel'}
          >
            {expanded ? '→←' : '←→'}
          </button>
          <button
            className="tutor-icon-btn"
            onClick={() => {
              setMessages([]);
              setAttachedQuote('');
              setNotice('');
            }}
            title="Clear conversation"
            aria-label="Clear conversation"
          >
            Clear
          </button>
          <button
            id="tutor-close-btn"
            className="tutor-icon-btn"
            onClick={() => onToggleOpen(false)}
            title="Minimize Tutor"
            aria-label="Close Tutor"
          >
            ×
          </button>
        </div>
      </div>

      {/* Explanation Depth Mode Strip */}
      <div className="tutor-mode-bar">
        <span className="tutor-mode-label">Depth</span>
        <div className="filter-strip" style={{ flex: 1, justifyContent: 'space-between' }}>
          {[
            ['eli5', 'ELI5'],
            ['intuition', 'Intuition'],
            ['rigorous', 'Rigorous'],
          ].map(([id, lbl]) => (
            <button
              key={id}
              className={`filter-btn ${mode === id ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setMode(id)}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* Optional BYOK Settings Drawer */}
      {showSettings && (
        <div className="tutor-settings-drawer" id="tutor-settings-drawer">
          <div className="tutor-settings-head">
            <span>AI Backend (Optional BYOK)</span>
            <span style={{ color: 'var(--ink-tertiary)' }}>Stored locally only</span>
          </div>
          <div className="filter-strip" style={{ width: '100%', marginBottom: '0.6rem' }}>
            {[
              ['builtin', 'Built-in'],
              ['glm', 'GLM (Z.ai)'],
              ['gemini', 'Gemini'],
              ['openai', 'OpenAI'],
            ].map(([id, lbl]) => (
              <button
                key={id}
                id={`provider-btn-${id}`}
                className={`filter-btn ${provider === id ? 'active' : ''}`}
                style={{ flex: 1, padding: '0.32rem 0.4rem' }}
                onClick={() => setProvider(id)}
              >
                {lbl}
              </button>
            ))}
          </div>

          {provider === 'glm' && (
            <div className="tutor-glm-row">
              <select
                id="glm-endpoint-select"
                className="tutor-mini-select"
                value={glmEndpoint}
                onChange={(e) => setGlmEndpoint(e.target.value)}
                aria-label="GLM API Region Endpoint"
              >
                {GLM_ENDPOINTS.map((ep) => (
                  <option key={ep.id} value={ep.id}>
                    {ep.label}
                  </option>
                ))}
              </select>

              <select
                id="glm-model-select"
                className="tutor-mini-select"
                value={GLM_MODELS.includes(glmModel) ? glmModel : 'custom'}
                onChange={(e) => {
                  if (e.target.value !== 'custom') setGlmModel(e.target.value);
                }}
                aria-label="GLM Model"
              >
                {GLM_MODELS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          )}

          {provider !== 'builtin' && (
            <input
              id="tutor-api-key-input"
              type="password"
              className="tutor-key-input"
              placeholder={
                provider === 'glm'
                  ? 'Paste Z.ai / BigModel GLM API key…'
                  : provider === 'gemini'
                  ? 'Paste Gemini API key (AIza…)…'
                  : 'Paste OpenAI API key (sk-…)…'
              }
              value={activeApiKey}
              onChange={(e) =>
                setApiKeys((prev) => ({ ...prev, [provider]: e.target.value }))
              }
            />
          )}
        </div>
      )}

      {/* Conversation Stream */}
      <div className="tutor-messages">
        {messages.length === 0 ? (
          <div className="tutor-empty">
            <div className="tutor-empty-lead">
              Highlight any sentence in the lesson to trigger <strong>ELI5</strong>, or ask a question below.
            </div>
            <div className="tutor-prompt-chips">
              {suggestions.map((s) => (
                <button
                  key={s}
                  className="tutor-chip"
                  onClick={() => sendQuestion({ promptText: s })}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isLastAssistant =
              msg.role === 'assistant' && idx === messages.length - 1;
            return (
              <div
                key={msg.id}
                className={`tutor-msg ${msg.role === 'user' ? 'user' : 'assistant'}`}
              >
                {msg.quote && (
                  <div className="tutor-quote-chip">
                    <span className="tutor-quote-tag">Highlighted</span>
                    <span>“{msg.quote.length > 150 ? `${msg.quote.slice(0, 148)}…` : msg.quote}”</span>
                  </div>
                )}

                {msg.role === 'assistant' && msg.heading && (
                  <div className="tutor-msg-heading">
                    <span>{msg.heading}</span>
                    {onSaveToNotes && (
                      <button
                        className={`tutor-save-note-btn ${
                          savedMsgIds.has(msg.id) ? 'saved' : ''
                        }`}
                        disabled={savedMsgIds.has(msg.id)}
                        onClick={() => {
                          onSaveToNotes({
                            chapterId: chapter ? chapter.id : null,
                            tag: 'tutor',
                            quote: '',
                            body: `**${msg.heading}**\n\n${msg.text}`,
                          });
                          setSavedMsgIds((prev) => {
                            const next = new Set(prev);
                            next.add(msg.id);
                            return next;
                          });
                        }}
                        title="Save this Tutor explanation to your Study Notebook"
                      >
                        {savedMsgIds.has(msg.id) ? '✓ Saved' : '+ Save to Notes'}
                      </button>
                    )}
                  </div>
                )}

                <div className="tutor-msg-body">
                  {msg.text.split('\n\n').map((para, pi) => (
                    <p key={pi} style={{ marginBottom: pi < msg.text.split('\n\n').length - 1 ? '0.6rem' : 0 }}>
                      <RichText text={para} />
                    </p>
                  ))}
                </div>

                {isLastAssistant && msg.followUps && msg.followUps.length > 0 && (
                  <div className="tutor-followups">
                    {msg.followUps.map((f) => (
                      <button
                        key={f}
                        className="tutor-chip sm"
                        onClick={() => sendQuestion({ promptText: f })}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}

        {isThinking && (
          <div className="tutor-msg assistant">
            <div className="tutor-thinking">Synthesizing explanation…</div>
          </div>
        )}

        {notice && <div className="tutor-notice">{notice}</div>}
        <div ref={listEndRef} />
      </div>

      {/* Input Composer */}
      <form className="tutor-composer" onSubmit={handleSubmit}>
        {attachedQuote && (
          <div className="tutor-attached-bar">
            <span className="tutor-attached-text">
              “{attachedQuote.length > 90 ? `${attachedQuote.slice(0, 88)}…` : attachedQuote}”
            </span>
            <button
              type="button"
              className="tutor-attached-clear"
              onClick={() => setAttachedQuote('')}
              aria-label="Remove highlighted excerpt"
            >
              ×
            </button>
          </div>
        )}
        <div className="tutor-input-row">
          <input
            ref={inputRef}
            id="tutor-chat-input"
            type="text"
            className="tutor-input"
            placeholder={
              attachedQuote
                ? 'Ask about this highlighted passage...'
                : `Ask about ${chapter ? `Ch. ${chapter.number}` : isBiotech ? 'biotechnology' : isRobotics ? 'humanoid robotics' : 'quantum computing'}...`
            }
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            disabled={isThinking}
          />
          <button
            id="tutor-send-btn"
            type="submit"
            className="btn btn-primary btn-sm"
            disabled={!draft.trim() || isThinking}
          >
            Ask
          </button>
        </div>
      </form>
    </aside>
  );
}
