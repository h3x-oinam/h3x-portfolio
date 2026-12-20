'use client';

import type { ReactNode } from 'react';
import { usePageVisible } from '@/hooks/use-page-visible';
import { TERMINAL_BACKDROP } from '@/lib/motion-tokens';
import {
  type PortfolioProject,
  PROJECT_CODE_SNIPPETS,
} from '@/lib/portfolio-data';
import { SITE_CONFIG } from '@/lib/site-config';

const MIN_LINES_PER_HALF = 15;

interface CodeBackdropProps {
  activeProject: PortfolioProject | null;
}

function CodeBlock({
  lines,
  highlightLines,
  isActive,
  className = '',
}: {
  lines: readonly string[];
  highlightLines: readonly number[];
  isActive: boolean;
  className?: string;
}) {
  return (
    <ol className={`space-y-1 pb-6 ${className}`}>
      {lines.map((line, idx) => {
        const lineNum = idx + 1;
        const isHighlighted = highlightLines.includes(lineNum);
        return (
          <li
            key={`${lineNum}-${line}`}
            className="flex items-baseline gap-3 whitespace-pre"
          >
            <span
              className={`w-4 shrink-0 text-right tabular-nums transition-colors duration-300 ${
                isActive ? 'text-white/[0.16]' : 'text-white/[0.10]'
              }`}
            >
              {String(lineNum).padStart(2, '0')}
            </span>
            <span
              className={`transition-colors duration-300 ${
                isHighlighted
                  ? 'text-white/[0.38]'
                  : isActive
                    ? 'text-white/[0.24]'
                    : 'text-white/[0.15]'
              }`}
            >
              {line || ' '}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function CodeHalf({
  lines,
  highlightLines,
  isActive,
  repeats,
  isClone = false,
}: {
  lines: readonly string[];
  highlightLines: readonly number[];
  isActive: boolean;
  repeats: number;
  isClone?: boolean;
}) {
  const blocks: ReactNode[] = [];
  for (let i = 0; i < repeats; i++) {
    blocks.push(
      <CodeBlock
        key={`${isClone ? 'clone' : 'base'}-repeat-${i + 1}`}
        lines={lines}
        highlightLines={highlightLines}
        isActive={isActive}
        className={!isClone && i > 0 ? 'terminal-stream-copy' : ''}
      />
    );
  }

  return (
    <div className={isClone ? 'terminal-stream-copy' : undefined}>{blocks}</div>
  );
}

export function CodeBackdrop({ activeProject }: CodeBackdropProps) {
  const isPageVisible = usePageVisible();

  const snippet = activeProject
    ? PROJECT_CODE_SNIPPETS[activeProject.demoType]
    : {
        lines: SITE_CONFIG.decorativeCodeLines,
        highlightLines: [] as readonly number[],
      };

  const isActive = activeProject !== null;
  const contextKey = activeProject ? activeProject.id : 'idle';
  const headerPath = activeProject
    ? `~/experiments/${activeProject.slug}`
    : '~/manifesto.ts';
  const footerMeta = activeProject ? activeProject.category : 'utf-8 · ts';
  // Ensure each scrolling half exceeds the fixed viewport height so wrap resets stay seamless.
  const repeatsPerHalf = Math.max(
    1,
    Math.ceil(MIN_LINES_PER_HALF / snippet.lines.length)
  );

  return (
    <div
      aria-hidden="true"
      data-testid="code-backdrop"
      data-code-context={contextKey}
      data-anim-paused={isPageVisible ? undefined : 'true'}
      className="pointer-events-none absolute inset-y-0 right-6 z-0 hidden select-none flex-col items-end justify-start pt-24 pb-12 lg:flex xl:right-12 xl:pt-28 2xl:right-16"
    >
      <div
        className={`sticky top-24 w-[300px] overflow-hidden border bg-white/[0.015] font-mono transition-colors duration-300 xl:top-28 xl:w-[340px] ${
          isActive ? 'border-white/[0.16]' : 'border-white/[0.10]'
        }`}
      >
        <div className="flex items-center justify-between border-white/[0.08] border-b px-3.5 py-2 text-[10.5px]">
          <span className="truncate text-white/[0.22]">{headerPath}</span>
          <span className="shrink-0 pl-2 tracking-[0.14em] text-white/[0.18]">
            {isActive ? 'ACTIVE' : 'IDLE'}
          </span>
        </div>

        <div
          className="relative h-[288px] overflow-hidden px-3.5 py-3 text-[11px] leading-[1.75] xl:h-[312px] xl:text-[11.5px]"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
          }}
        >
          <div
            key={contextKey}
            className="terminal-stream-track"
            style={{
              animationDuration: `${TERMINAL_BACKDROP.loopDurationSec}s`,
            }}
          >
            <CodeHalf
              lines={snippet.lines}
              highlightLines={snippet.highlightLines}
              isActive={isActive}
              repeats={repeatsPerHalf}
            />
            <CodeHalf
              lines={snippet.lines}
              highlightLines={snippet.highlightLines}
              isActive={isActive}
              repeats={repeatsPerHalf}
              isClone
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-white/[0.08] border-t px-3.5 py-2 text-[10px] text-white/[0.18]">
          <span className="truncate">{footerMeta}</span>
          <span className="shrink-0 pl-2 tabular-nums">
            {snippet.lines.length} ln
          </span>
        </div>
      </div>
    </div>
  );
}
