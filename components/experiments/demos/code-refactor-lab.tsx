'use client';

import { useState } from 'react';
import { copyTextToClipboard } from '@/lib/clipboard';
import { useTimeout } from '@/hooks/use-timeout';
import { useSound } from '@/components/shared/sound-provider';

interface RefactorCase {
  id: string;
  label: string;
  rationale: string;
  before: readonly string[];
  after: readonly string[];
}

const REFACTOR_CASES: readonly RefactorCase[] = [
  {
    id: 'timer-cleanup',
    label: 'Timer Leak → Safe Hook',
    rationale:
      'Cancels pending callbacks on unmount and rapid re-trigger to prevent ghost UI state and audio.',
    before: [
      'const onClick = () => {',
      '  setActive(true);',
      '  window.setTimeout(() => {',
      '    playSound("pop");',
      '    setActive(false);',
      '  }, 420);',
      '};',
    ],
    after: [
      'const timer = useTimeout();',
      'const onClick = () => {',
      '  setActive(true);',
      '  timer.schedule(() => {',
      '    playSound("pop");',
      '    setActive(false);',
      '  }, 420);',
      '};',
    ],
  },
  {
    id: 'stable-lookup',
    label: 'Array Index → Stable ID',
    rationale:
      'Eliminates silent breakage when reordering or filtering registries.',
    before: [
      'const openFeatured = () => {',
      '  setSelected(PROJECTS[3]);',
      '};',
    ],
    after: [
      'const openFeatured = (id: string) => {',
      '  const target = getProjectById(PROJECTS, id);',
      '  if (target) setSelected(target);',
      '};',
    ],
  },
  {
    id: 'modal-union',
    label: 'Boolean Stack → Union State',
    rationale:
      'Enforces single-dialog exclusivity so keyboard shortcuts never stack overlays.',
    before: [
      'const [paletteOpen, setPaletteOpen] = useState(false);',
      'const [detailOpen, setDetailOpen] = useState(false);',
      'const [infoOpen, setInfoOpen] = useState(false);',
    ],
    after: [
      'type ActiveDialog =',
      '  | null',
      '  | { type: "palette" }',
      '  | { type: "project"; id: string };',
      'const [dialog, setDialog] = useState<ActiveDialog>(null);',
    ],
  },
];

type ViewMode = 'diff' | 'before' | 'after';

export default function CodeRefactorLab() {
  const { triggerSound } = useSound();
  const [caseIndex, setCaseIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('diff');
  const [copied, setCopied] = useState(false);
  const resetTimer = useTimeout();

  const current = REFACTOR_CASES[caseIndex];

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(current.after.join('\n'));
    if (ok) {
      triggerSound('confirm');
      setCopied(true);
      resetTimer.schedule(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-3.5 py-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {REFACTOR_CASES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={idx === caseIndex}
              onClick={() => {
                triggerSound('tick');
                setCaseIndex(idx);
              }}
              className={`cursor-pointer border px-2 py-1 font-mono text-[10.5px] transition-colors ${
                idx === caseIndex
                  ? 'border-[#A6B8A0] text-[#A6B8A0]'
                  : 'border-[#27272A] text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex border border-[#27272A] font-mono text-[10px] uppercase">
          {(['before', 'diff', 'after'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={viewMode === mode}
              onClick={() => {
                triggerSound('tick');
                setViewMode(mode);
              }}
              className={`cursor-pointer px-2 py-1 transition-colors ${
                viewMode === mode
                  ? 'bg-[#111113] text-[#A6B8A0]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <p className="font-sans text-[12.5px] leading-[1.55] text-[#D4D4D8]">
        {current.rationale}
      </p>

      <pre
        data-testid="refactor-code-output"
        className="overflow-x-auto border border-[#27272A] bg-[#111113] p-3 font-mono text-[11.5px] leading-[1.65]"
      >
        {viewMode === 'before'
          ? current.before.map((line, i) => (
              <div key={`b-${i}`} className="text-[#D4D4D8]">
                <span className="mr-3 text-[#A1A1AA]">-</span>
                {line}
              </div>
            ))
          : viewMode === 'after'
            ? current.after.map((line, i) => (
                <div key={`a-${i}`} className="text-[#A6B8A0]">
                  <span className="mr-3 text-[#A6B8A0]">+</span>
                  {line}
                </div>
              ))
            : (
                <>
                  {current.before.map((line, i) => (
                    <div key={`db-${i}`} className="text-[#A1A1AA]/80">
                      <span className="mr-3 text-[#A1A1AA]">-</span>
                      {line}
                    </div>
                  ))}
                  <div className="my-1.5 border-t border-[#27272A]" />
                  {current.after.map((line, i) => (
                    <div key={`da-${i}`} className="text-[#A6B8A0]">
                      <span className="mr-3 text-[#A6B8A0]">+</span>
                      {line}
                    </div>
                  ))}
                </>
              )}
      </pre>

      <div className="flex items-center justify-between font-mono text-[11px]">
        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer border border-[#A6B8A0]/70 px-2.5 py-1 uppercase tracking-[0.06em] text-[#A6B8A0] transition-colors hover:border-[#F4F4F5] hover:text-[#F4F4F5]"
        >
          {copied ? 'REFACTORED CODE COPIED ✓' : 'COPY REFACTORED'}
        </button>

        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            setCaseIndex(0);
            setViewMode('diff');
          }}
          className="cursor-pointer border-b border-[#27272A] uppercase text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#A6B8A0]"
        >
          RESET
        </button>
      </div>
    </div>
  );
}
