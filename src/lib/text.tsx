import type { ReactNode } from 'react';

const ACCENT_COLORS = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#E3A000',
  green: '#34A853',
} as const;

type AccentKey = keyof typeof ACCENT_COLORS;

function isAccentKey(v: string): v is AccentKey {
  return v in ACCENT_COLORS;
}

// Splits plain words and "*color:phrase*" (or "*phrase*") single-span accents.
// Accents stay ghost grey before scroll reveal and lock to their semantic color on reveal.
export function Words({ text, className = 'w' }: { text: string; className?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  const out: ReactNode[] = [];
  parts.forEach((part, i) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      const inner = part.slice(1, -1);
      const colon = inner.indexOf(':');
      const maybeKey = colon > 0 ? inner.slice(0, colon) : '';
      if (isAccentKey(maybeKey)) {
        const phrase = inner.slice(colon + 1);
        out.push(
          <span
            key={`a-${i}`}
            className={`${className} is-accent is-accent--${maybeKey}`}
            data-accent={ACCENT_COLORS[maybeKey]}
          >
            {phrase}
          </span>
        );
      } else {
        out.push(
          <span key={`a-${i}`} className={`${className} is-accent`} data-accent={ACCENT_COLORS.blue}>
            {inner}
          </span>
        );
      }
      return;
    }
    part.split(/(\s+)/).forEach((tok, j) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) out.push(' ');
      else
        out.push(
          <span key={`${i}-${j}`} className={className}>
            {tok}
          </span>
        );
    });
  });
  return out;
}

// Splits a line into masked characters for the hero rise.
export function Chars({ text }: { text: string }) {
  return [...text].map((ch, i) => (
    <span className="ch" key={i} aria-hidden="true">
      <span className="ch__in">{ch === ' ' ? ' ' : ch}</span>
    </span>
  ));
}
