import { useEffect, useState } from 'react';

interface KatexGlobal {
  renderToString: (
    tex: string,
    options?: {
      displayMode?: boolean;
      throwOnError?: boolean;
      strict?: boolean | string;
    },
  ) => string;
}

declare global {
  interface Window {
    katex?: KatexGlobal;
  }
}

function useKatexReady(): boolean {
  const [ready, setReady] = useState<boolean>(
    typeof window !== 'undefined' && Boolean(window.katex),
  );

  useEffect(() => {
    if (ready || typeof window === 'undefined') return;
    if (window.katex) {
      setReady(true);
      return;
    }
    const timer = window.setInterval(() => {
      if (window.katex) {
        setReady(true);
        window.clearInterval(timer);
      }
    }, 80);
    const stop = window.setTimeout(() => window.clearInterval(timer), 8000);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(stop);
    };
  }, [ready]);

  return ready;
}

function renderTex(tex: string, displayMode: boolean, katexReady: boolean): string | null {
  if (!katexReady || typeof window === 'undefined' || !window.katex) return null;
  try {
    return window.katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return null;
  }
}

export function MathDisplay({ tex, className = '' }: { tex: string; className?: string }) {
  const ready = useKatexReady();
  const html = renderTex(tex, true, ready);

  if (!html) {
    return (
      <div
        className={`my-5 overflow-x-auto rounded-md border border-[#1f1f27] bg-[#0d0c12] px-5 py-4 text-center font-mono text-sm text-[#e4e4e7] ${className}`}
      >
        {tex}
      </div>
    );
  }

  return (
    <div
      className={`rh-math-display my-5 overflow-x-auto rounded-md border border-[#1f1f27] bg-[#0d0c12] px-5 py-4 text-[#f4f4f5] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface TextSegment {
  type: 'text' | 'inline-math' | 'display-math';
  content: string;
}

/**
 * Splits prose containing $$...$$ and $...$ math delimiters into typed segments.
 */
export function parseMathSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ type: 'text', content: textBuf });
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
        segments.push({ type: 'display-math', content: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    if (input[i] === '$') {
      let end = i + 1;
      while (end < input.length) {
        if (input[end] === '\\') {
          end += 2;
          continue;
        }
        if (input[end] === '$') break;
        end += 1;
      }
      if (end < input.length && input[end] === '$' && end > i + 1) {
        flushText();
        segments.push({ type: 'inline-math', content: input.slice(i + 1, end).trim() });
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

export function MathText({ text, className = '' }: { text: string; className?: string }) {
  const ready = useKatexReady();
  const segments = parseMathSegments(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <span key={idx}>{seg.content}</span>;
        }
        if (seg.type === 'display-math') {
          const html = renderTex(seg.content, true, ready);
          return html ? (
            <span
              key={idx}
              className="my-3 block overflow-x-auto text-center"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <code key={idx} className="my-2 block font-mono text-xs text-[#e4e4e7]">
              {seg.content}
            </code>
          );
        }
        const html = renderTex(seg.content, false, ready);
        return html ? (
          <span
            key={idx}
            className="rh-math-inline mx-0.5 inline-block align-baseline text-[#f4f4f5]"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <code key={idx} className="mx-0.5 font-mono text-[0.92em] text-[#e4e4e7]">
            {seg.content}
          </code>
        );
      })}
    </span>
  );
}
