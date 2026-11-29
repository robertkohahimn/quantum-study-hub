import React, { useMemo } from 'react';
import katex from 'katex';

export function MathBlock({ tex }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return tex;
    }
  }, [tex]);

  return (
    <div
      className="equation-plate"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathInline({ tex }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return tex;
    }
  }, [tex]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * Renders prose containing $inline LaTeX$ and **bold emphasis**.
 */
export function RichText({ text }) {
  const parts = useMemo(() => {
    const tokens = [];
    const regex = /(\$[^$]+\$|\*\*[^*]+\*\*)/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const token = match[0];
      if (token.startsWith('$') && token.endsWith('$')) {
        tokens.push({ type: 'math', value: token.slice(1, -1) });
      } else if (token.startsWith('**') && token.endsWith('**')) {
        tokens.push({ type: 'bold', value: token.slice(2, -2) });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      tokens.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.type === 'math') {
          return <MathInline key={idx} tex={part.value} />;
        }
        if (part.type === 'bold') {
          return <strong key={idx}>{part.value}</strong>;
        }
        return <React.Fragment key={idx}>{part.value}</React.Fragment>;
      })}
    </>
  );
}
