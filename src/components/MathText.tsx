import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: 'text'; value: string }
  | { type: 'inline'; value: string }
  | { type: 'display'; value: string };

function tokenizeMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ type: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    if (input[i] === '$') {
      let end = i + 1;
      while (end < input.length) {
        if (input[end] === '\\' && end + 1 < input.length) {
          end += 2;
          continue;
        }
        if (input[end] === '$') break;
        end += 1;
      }
      if (end < input.length && input[end] === '$' && end > i + 1) {
        flushText();
        segments.push({ type: 'inline', value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    textBuf += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

export const MathText = React.memo(function MathText({ text, className }: MathTextProps) {
  const rendered = useMemo(() => {
    if (!text.includes('$')) return null;
    const segments = tokenizeMath(text);
    return segments.map((seg, idx) => {
      if (seg.type === 'text') {
        return (
          <span key={idx} className="whitespace-pre-line">
            {seg.value}
          </span>
        );
      }
      const html = katex.renderToString(seg.value, {
        displayMode: seg.type === 'display',
        throwOnError: false,
        strict: 'ignore',
        trust: false,
      });
      if (seg.type === 'display') {
        return (
          <span
            key={idx}
            className="block my-2.5 overflow-x-auto py-0.5"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      return (
        <span
          key={idx}
          className="inline-block align-baseline mx-[1px]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    });
  }, [text]);

  if (!rendered) {
    return <span className={className ? `whitespace-pre-line ${className}` : 'whitespace-pre-line'}>{text}</span>;
  }

  return <span className={className}>{rendered}</span>;
});
