'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  PROJECT_CODE_SNIPPETS,
  type PortfolioProject,
} from '@/lib/portfolio-data';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';
import { ContextualPreview } from '@/components/workspace/contextual-preview';

interface CodeBackdropProps {
  activeProject: PortfolioProject | null;
}

export function CodeBackdrop({ activeProject }: CodeBackdropProps) {
  const reducedMotion = useReducedMotion();

  const snippet = activeProject
    ? PROJECT_CODE_SNIPPETS[activeProject.demoType]
    : {
        lines: SITE_CONFIG.decorativeCodeLines,
        highlightLines: [] as readonly number[],
      };

  const contextKey = activeProject ? activeProject.id : 'idle';

  return (
    <div
      aria-hidden="true"
      data-testid="code-backdrop"
      data-code-context={contextKey}
      className="pointer-events-none absolute inset-y-0 right-6 z-0 hidden select-none flex-col items-end justify-start gap-8 pt-20 lg:flex xl:right-12 xl:pt-24 2xl:right-16"
    >
      <div className="min-h-[176px]">
        <ContextualPreview project={activeProject} />
      </div>

      <div
        className="w-[300px] overflow-hidden pr-3 font-mono text-[11.5px] leading-[1.85] xl:w-[340px] xl:text-[12.5px]"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 98%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 98%, black 100%)',
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.ol
            key={contextKey}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 3 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
            transition={{
              duration: reducedMotion
                ? MOTION_DURATION.immediate
                : MOTION_DURATION.crossfade,
              ease: MOTION_EASE.primary,
            }}
            className="space-y-0.5"
          >
            {snippet.lines.map((line, idx) => {
              const lineNum = idx + 1;
              const isHighlighted = snippet.highlightLines.includes(lineNum);
              return (
                <li
                  key={idx}
                  className="flex items-baseline gap-3.5 whitespace-pre"
                >
                  <span className="w-5 shrink-0 text-right text-[#A1A1AA]/[0.16] tabular-nums">
                    {String(lineNum).padStart(2, '0')}
                  </span>
                  <span
                    className={
                      isHighlighted
                        ? 'text-[#A6B8A0]/[0.32]'
                        : activeProject
                          ? 'text-[#A6B8A0]/[0.14]'
                          : 'text-[#A6B8A0]/[0.12]'
                    }
                  >
                    {line || ' '}
                  </span>
                </li>
              );
            })}
          </motion.ol>
        </AnimatePresence>
      </div>
    </div>
  );
}
