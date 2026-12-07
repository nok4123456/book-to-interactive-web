import { useState, useRef, useEffect } from 'react';
import { tokenizeInlineTerms, InlineTermEntry } from '../lib/textHelpers';
import { useActiveBook } from '../context/BookContext';

interface RichTermTextProps {
  text: string;
}

function TermChip({ entry }: { entry: InlineTermEntry }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <span ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="cursor-pointer border-b border-dashed border-[var(--accent-primary)]/70 font-medium text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brass)]"
      >
        {entry.keyword}
      </button>
      {open && (
        <span
          role="dialog"
          aria-label={`${entry.keyword} 白話解釋`}
          className="absolute bottom-full left-1/2 z-40 mb-2 block w-64 -translate-x-1/2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-observatory)] p-3 text-left text-xs leading-relaxed text-[var(--ink-inverse)] shadow-xl sm:w-72"
        >
          <span className="flex items-baseline justify-between gap-2 border-b border-white/15 pb-1.5">
            <strong className="font-serif-tc text-sm text-amber-300">{entry.keyword}</strong>
            <span className="font-mono-tech text-[10px] text-slate-300">{entry.en}</span>
          </span>
          <span className="mt-1.5 block text-slate-100">{entry.plainDef}</span>
        </span>
      )}
    </span>
  );
}

export function RichTermText({ text }: RichTermTextProps) {
  const book = useActiveBook();
  const segments = tokenizeInlineTerms(text, book.inlineTerms);
  return (
    <>
      {segments.map((seg, i) =>
        seg.type === 'text' ? (
          <span key={i}>{seg.value}</span>
        ) : (
          <TermChip key={`${seg.entry.keyword}-${i}`} entry={seg.entry} />
        )
      )}
    </>
  );
}
