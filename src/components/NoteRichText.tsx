import React from 'react';

const GREEK_MAP: Record<string, string> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  Delta: 'Δ',
  epsilon: 'ε',
  varepsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  Theta: 'Θ',
  lambda: 'λ',
  Lambda: 'Λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  pi: 'π',
  Pi: 'π',
  rho: 'ρ',
  sigma: 'σ',
  Sigma: 'Σ',
  tau: 'τ',
  phi: 'φ',
  Phi: 'Φ',
  chi: 'χ',
  psi: 'ψ',
  Psi: 'Ψ',
  omega: 'ω',
  Omega: 'Ω',
  inf: '∞',
  infty: '∞',
};

const GREEK_REGEX = new RegExp(`\\b(${Object.keys(GREEK_MAP).join('|')})\\b`, 'g');

const HYBRIDIZATION_SET = new Set(['sp2', 'sp3', 'sp3d', 'sp3d2', 'dsp2', 'd2sp3']);

const UNICODE_SUPER: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  '=': '⁼',
  '(': '⁽',
  ')': '⁾',
  n: 'ⁿ',
  i: 'ⁱ',
};

const UNICODE_SUB: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  '=': '₌',
  '(': '₍',
  ')': '₎',
};

/**
 * Normalizes symbolic tokens (Greek letters, arrows, comparison operators, sqrt, Sum)
 * without altering ordinary English prose.
 */
export function normalizeMathSymbols(input: string, isFormula = false): string {
  let out = input
    .replace(/\beps0\b/g, 'ε_0')
    .replace(/\beps_0\b/g, 'ε_0')
    .replace(/\bmu0\b/g, 'μ_0')
    .replace(/\bSum(?=_|\()/g, 'Σ')
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/<-/g, '←')
    .replace(/=>/g, '⇒')
    .replace(/!=/g, '≠')
    .replace(/<=/g, '≤')
    .replace(/>=/g, '≥')
    .replace(/<</g, '≪')
    .replace(/>>/g, '≫')
    .replace(/\+\/-/g, '±')
    .replace(/-\/\+/g, '∓')
    .replace(/~=/g, '≈')
    .replace(/\bsqrt\(/g, '√(')
    .replace(GREEK_REGEX, (m) => GREEK_MAP[m] || m);

  if (isFormula) {
    // Convert multiplication '*' only when flanked by valid operands on both sides
    out = out
      .replace(/(\d(?:\.\d+)?)\s*[*x]\s*(10\^)/g, '$1 × $2')
      .replace(/([A-Za-z0-9\])α-ωΑ-Ω°′″])\s*\*\s*([A-Za-z0-9([α-ωΑ-Ω√Σ])/g, '$1 · $2')
      .replace(/\s+-\s+/g, ' − ');
  } else {
    out = out.replace(/(\d(?:\.\d+)?)\s*x\s*(10\^)/g, '$1 × $2');
  }

  return out;
}

function readBalancedParen(str: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === '(') depth += 1;
    else if (str[i] === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function readSimpleScriptToken(str: string, startIdx: number): number {
  let i = startIdx;
  if (i < str.length && (str[i] === '+' || str[i] === '-' || str[i] === '−')) {
    i += 1;
  }
  while (i < str.length && /[A-Za-z0-9α-ωΑ-Ω°]/.test(str[i])) {
    i += 1;
  }
  // Include trailing ion charge sign (e.g., ^2-, ^3+, ^-)
  if (i < str.length && (str[i] === '+' || str[i] === '-') && i > startIdx) {
    const prev = str[i - 1];
    if (/\d/.test(prev)) {
      i += 1;
    }
  }
  return i;
}

function isHybridizationBefore(text: string, idx: number): string | null {
  // Check if a hybridization token like sp2, sp3, sp3d2, dsp2 starts at idx
  const slice = text.slice(idx);
  const match = slice.match(/^(dsp2|d2sp3|sp3d2|sp3d|sp3|sp2)\b/);
  return match ? match[1] : null;
}

function renderInlineScripts(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let buf = '';
  let i = 0;
  let k = 0;

  const flush = () => {
    if (buf) {
      nodes.push(buf);
      buf = '';
    }
  };

  while (i < text.length) {
    const ch = text[i];

    // Explicit superscript: base^(...) or base^token
    if (ch === '^' && i + 1 < text.length) {
      const next = text[i + 1];
      if (next === '(') {
        const closeIdx = readBalancedParen(text, i + 1);
        if (closeIdx > i + 2) {
          flush();
          const inner = text.slice(i + 2, closeIdx);
          nodes.push(
            <sup
              key={`${keyPrefix}-sup-${k++}`}
              className="text-[0.74em] leading-none align-super font-medium"
            >
              {renderInlineScripts(inner, `${keyPrefix}-s${k}`)}
            </sup>
          );
          i = closeIdx + 1;
          continue;
        }
      } else {
        const endIdx = readSimpleScriptToken(text, i + 1);
        if (endIdx > i + 1) {
          flush();
          const inner = text.slice(i + 1, endIdx);
          nodes.push(
            <sup
              key={`${keyPrefix}-sup-${k++}`}
              className="text-[0.74em] leading-none align-super font-medium"
            >
              {inner}
            </sup>
          );
          i = endIdx;
          continue;
        }
      }
    }

    // Explicit subscript: base_(...) or base_token
    if (ch === '_' && i + 1 < text.length && i > 0 && /[A-Za-z0-9\])α-ωΑ-Ω°]/.test(text[i - 1])) {
      const next = text[i + 1];
      if (next === '(') {
        const closeIdx = readBalancedParen(text, i + 1);
        if (closeIdx > i + 2) {
          flush();
          const inner = text.slice(i + 2, closeIdx);
          nodes.push(
            <sub
              key={`${keyPrefix}-sub-${k++}`}
              className="text-[0.74em] leading-none align-sub font-medium"
            >
              {renderInlineScripts(inner, `${keyPrefix}-b${k}`)}
            </sub>
          );
          i = closeIdx + 1;
          continue;
        }
      } else {
        const endIdx = readSimpleScriptToken(text, i + 1);
        if (endIdx > i + 1) {
          flush();
          const inner = text.slice(i + 1, endIdx);
          nodes.push(
            <sub
              key={`${keyPrefix}-sub-${k++}`}
              className="text-[0.74em] leading-none align-sub font-medium"
            >
              {inner}
            </sub>
          );
          i = endIdx;
          continue;
        }
      }
    }

    // Hybridization superscripts (sp2, sp3, sp3d2, dsp2)
    if ((ch === 's' || ch === 'd') && (i === 0 || !/[A-Za-z0-9]/.test(text[i - 1]))) {
      const hyb = isHybridizationBefore(text, i);
      if (hyb && HYBRIDIZATION_SET.has(hyb)) {
        flush();
        if (hyb === 'd2sp3') {
          nodes.push('d');
          nodes.push(
            <sup key={`${keyPrefix}-h1-${k++}`} className="text-[0.74em] leading-none align-super">
              2
            </sup>
          );
          nodes.push('sp');
          nodes.push(
            <sup key={`${keyPrefix}-h2-${k++}`} className="text-[0.74em] leading-none align-super">
              3
            </sup>
          );
        } else {
          const spMatch = hyb.match(/^([a-z]+)(\d)(.*)$/);
          if (spMatch) {
            nodes.push(spMatch[1]);
            nodes.push(
              <sup key={`${keyPrefix}-h-${k++}`} className="text-[0.74em] leading-none align-super">
                {spMatch[2]}
              </sup>
            );
            if (spMatch[3]) {
              const tailMatch = spMatch[3].match(/^([a-z]+)(\d+)?$/);
              if (tailMatch) {
                nodes.push(tailMatch[1]);
                if (tailMatch[2]) {
                  nodes.push(
                    <sup
                      key={`${keyPrefix}-ht-${k++}`}
                      className="text-[0.74em] leading-none align-super"
                    >
                      {tailMatch[2]}
                    </sup>
                  );
                }
              }
            }
          }
        }
        i += hyb.length;
        continue;
      }
    }

    // Chemical & indexed variable digits (e.g., H2O, Cr2O7, m1, x1, P1V1, log10, (PO4)2, [Fe(CN)6]3)
    if (/\d/.test(ch) && i > 0) {
      const prevChar = text[i - 1];
      if (/[A-Za-zα-ωΑ-Ω]/.test(prevChar)) {
        let j = i;
        while (j < text.length && /\d/.test(text[j])) j += 1;
        const digits = text.slice(i, j);
        const prevWordStart = (() => {
          let p = i - 1;
          while (p >= 0 && /[A-Za-z]/.test(text[p])) p -= 1;
          return text.slice(p + 1, i);
        })();
        if (digits.length <= 2 && prevWordStart.length <= 5) {
          flush();
          nodes.push(
            <sub
              key={`${keyPrefix}-d-${k++}`}
              className="text-[0.74em] leading-none align-sub font-medium"
            >
              {digits}
            </sub>
          );
          i = j;
          continue;
        }
      } else if ((prevChar === ')' || prevChar === ']') && /[2-9]/.test(ch)) {
        let j = i;
        while (j < text.length && /\d/.test(text[j])) j += 1;
        const digits = text.slice(i, j);
        const beforeChunk = text.slice(Math.max(0, i - 16), i);
        if (digits.length === 1 && /[A-Z]/.test(beforeChunk)) {
          flush();
          nodes.push(
            <sub
              key={`${keyPrefix}-cd-${k++}`}
              className="text-[0.74em] leading-none align-sub font-medium"
            >
              {digits}
            </sub>
          );
          i = j;
          continue;
        }
      }
    }

    buf += ch;
    i += 1;
  }

  flush();
  return nodes;
}

interface NoteRichTextProps {
  text: string;
  isFormula?: boolean;
  className?: string;
}

export const NoteRichText = React.memo(function NoteRichText({
  text,
  isFormula = false,
  className,
}: NoteRichTextProps) {
  const normalized = normalizeMathSymbols(text, isFormula);
  const content = renderInlineScripts(normalized, 'rt');
  return <span className={className}>{content}</span>;
});

/**
 * Splits a bullet string like "Label: explanation" or "Label — explanation"
 * so the lead-in term can be emphasized cleanly.
 */
export function splitLeadLabel(text: string): { lead: string; rest: string } | null {
  const colonMatch = text.match(/^([^:=]{2,52}):\s+(.+)$/);
  if (colonMatch) {
    return { lead: colonMatch[1], rest: colonMatch[2] };
  }
  const dashMatch = text.match(/^([^—=]{2,52})\s+—\s+(.+)$/);
  if (dashMatch) {
    return { lead: dashMatch[1], rest: dashMatch[2] };
  }
  return null;
}

export interface ParsedFormulaClause {
  label: string | null;
  expression: string;
  note: string | null;
}

export interface ParsedFormulaEntry {
  clauses: ParsedFormulaClause[];
}

/**
 * Splits pipe-separated formulas first so each clause extracts its own optional title
 * ("Label:  expr") and optional trailing prose condition ("(exact for uniform Earth)").
 */
export function parseFormulaEntry(raw: string): ParsedFormulaEntry {
  const rawClauses = raw
    .trim()
    .split(/\s+\|\s+/)
    .map((c) => c.trim())
    .filter(Boolean);

  const clauses = rawClauses.map((clause) => {
    let label: string | null = null;
    let body = clause;

    const colonIdx = body.search(/:\s{1,}/);
    if (colonIdx > 0 && colonIdx < 68) {
      const candidate = body.slice(0, colonIdx).trim();
      if (!/[=<>]/.test(candidate)) {
        label = candidate;
        body = body.slice(colonIdx + 1).trim();
      }
    }

    const trailingMatch = body.match(
      /^(.*?)\s{2,}(\([^)]*[a-z]{3,}[^)]*\)|for\s+.+|when\s+.+|where\s+.+)$/i
    );
    if (trailingMatch && trailingMatch[1].trim().length > 0) {
      return {
        label,
        expression: trailingMatch[1].trim(),
        note: trailingMatch[2].trim(),
      };
    }

    return { label, expression: body, note: null };
  });

  return { clauses };
}

/**
 * Converts a formula string into clean Unicode plaintext for clipboard copying.
 */
export function formatFormulaForClipboard(raw: string): string {
  let out = normalizeMathSymbols(raw, true);
  out = out.replace(/\^([0-9+\-=()ni]+)/g, (_, s: string) =>
    [...s].map((c) => UNICODE_SUPER[c] ?? c).join('')
  );
  out = out.replace(/_([0-9+\-=()]+)/g, (_, s: string) =>
    [...s].map((c) => UNICODE_SUB[c] ?? c).join('')
  );
  return out.replace(/\s{2,}/g, '  ');
}
