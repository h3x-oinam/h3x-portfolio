'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { PortfolioProject } from '@/lib/portfolio-data';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';

interface ContextualPreviewProps {
  project: PortfolioProject | null;
}

function PreviewSchematic({ project }: { project: PortfolioProject }) {
  const reducedMotion = useReducedMotion();

  if (project.demoStatus !== 'available') {
    return (
      <div className="flex h-28 flex-col justify-center gap-1.5 border border-[#27272A] bg-[#111113]/80 px-4 font-mono">
        <span className="text-[10.5px] uppercase tracking-[0.1em] text-[#A6B8A0]">
          {'// INITIALIZATION PENDING'}
        </span>
        <span className="text-[12px] text-[#D4D4D8]">{project.title}</span>
        <span className="text-[11px] text-[#A1A1AA]">
          Reserved in ./workspace/experiments/
        </span>
      </div>
    );
  }

  switch (project.demoType) {
    case 'agent-workflow':
      return (
        <div className="flex h-28 items-center justify-center border border-[#27272A] bg-[#111113]/80 px-4">
          <div className="flex items-center gap-2 font-mono text-[9.5px]">
            {['INTENT', 'PLAN', 'EXEC', 'VERIFY'].map((step, idx) => (
              <div key={step} className="flex items-center gap-2">
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0.35, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: MOTION_DURATION.reveal,
                    delay: reducedMotion ? 0 : idx * 0.05,
                    ease: MOTION_EASE.primary,
                  }}
                  className={`border px-1.5 py-1 ${
                    idx === 3
                      ? 'border-[#A6B8A0] bg-[#A6B8A0]/15 text-[#F4F4F5]'
                      : 'border-[#27272A] bg-[#09090B] text-[#D4D4D8]'
                  }`}
                >
                  {step}
                </motion.span>
                {idx < 3 ? (
                  <span aria-hidden="true" className="text-[#A6B8A0]">
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      );

    case 'prompt-svg':
      return (
        <div className="flex h-28 items-center justify-center border border-[#27272A] bg-[#111113]/80 px-4">
          <svg
            viewBox="0 0 120 120"
            className="h-20 w-20"
            fill="none"
            aria-hidden="true"
          >
            <motion.polygon
              points="60,16 98,38 98,82 60,104 22,82 22,38"
              stroke="#A6B8A0"
              strokeWidth="1.2"
              strokeOpacity="0.65"
              initial={reducedMotion ? false : { pathLength: 0.2, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                ease: MOTION_EASE.primary,
              }}
            />
            <motion.path
              d="M60 16L98 82L22 82Z"
              stroke="#A6B8A0"
              strokeWidth="1"
              strokeOpacity="0.85"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: reducedMotion ? 0 : 0.08,
                ease: MOTION_EASE.primary,
              }}
            />
            <circle cx="60" cy="60" r="3" fill="#F4F4F5" />
          </svg>
        </div>
      );

    case 'refactor-lab':
      return (
        <div className="flex h-28 flex-col justify-center gap-1.5 border border-[#27272A] bg-[#111113]/80 px-4 font-mono text-[10.5px]">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0.4 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: MOTION_DURATION.reveal }}
            className="text-[#A1A1AA]"
          >
            - setTimeout(fn, 420);
          </motion.div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: reducedMotion ? 0 : 0.06,
              ease: MOTION_EASE.primary,
            }}
            className="text-[#A6B8A0]"
          >
            + timer.schedule(fn, 420);
          </motion.div>
        </div>
      );

    default:
      return null;
  }
}

export function ContextualPreview({ project }: ContextualPreviewProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      data-testid="contextual-preview"
      data-preview-project={project ? project.id : 'idle'}
      className="pointer-events-none hidden w-[300px] lg:block xl:w-[328px]"
    >
      <AnimatePresence mode="wait">
        {project ? (
          <motion.div
            key={project.id}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{
              duration: reducedMotion
                ? MOTION_DURATION.immediate
                : MOTION_DURATION.reveal,
              ease: MOTION_EASE.primary,
            }}
            className="space-y-2.5"
          >
            <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.1em]">
              <span className="text-[#A6B8A0]">{project.category}</span>
              <span className="text-[#A1A1AA]">{project.year}</span>
            </div>

            <PreviewSchematic project={project} />

            <p className="font-mono text-[11px] leading-[1.55] text-[#A1A1AA]">
              {project.stack.join(' · ')}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
