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
    case 'construct': {
      const lit = new Set([0, 4, 7, 11]);
      return (
        <div className="flex h-28 items-center justify-center border border-[#27272A] bg-[#111113]/80 px-4">
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }).map((_, idx) => {
              const active = lit.has(idx);
              return (
                <motion.span
                  key={idx}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0.4, scale: active ? 0.88 : 1 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: MOTION_DURATION.reveal,
                    delay: reducedMotion ? 0 : idx * 0.015,
                    ease: MOTION_EASE.primary,
                  }}
                  className={`flex h-5 w-9 items-center justify-center border font-mono text-[9px] ${
                    active
                      ? 'border-[#A6B8A0] bg-[#A6B8A0]/15 text-[#F4F4F5]'
                      : 'border-[#27272A] bg-[#09090B] text-[#A1A1AA]/70'
                  }`}
                >
                  {active ? '404' : '---'}
                </motion.span>
              );
            })}
          </div>
        </div>
      );
    }

    case 'flip-tip':
      return (
        <div className="flex h-28 items-center justify-center border border-[#27272A] bg-[#111113]/80 px-4">
          <motion.div
            initial={reducedMotion ? false : { rotateX: -28, opacity: 0.5 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              ease: MOTION_EASE.primary,
            }}
            className="flex h-14 w-40 items-center justify-center border border-[#A6B8A0]/80 bg-[#09090B] font-mono text-[11px] uppercase tracking-[0.08em] text-[#F4F4F5]"
          >
            FLIP TO TIP $5
          </motion.div>
        </div>
      );

    case 'hot-slice':
      return (
        <div className="flex h-28 items-center justify-center border border-[#27272A] bg-[#111113]/80 px-4">
          <svg
            viewBox="0 0 120 120"
            className="h-20 w-20 overflow-visible"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4, 5].map((slice) => {
              const start = (slice * 60 - 90) * (Math.PI / 180);
              const end = ((slice + 1) * 60 - 90) * (Math.PI / 180);
              const mid = (start + end) / 2;
              const r = 40;
              const cx = 60;
              const cy = 60;
              const pulled = slice === 0;
              return (
                <motion.path
                  key={slice}
                  d={`M ${cx} ${cy} L ${cx + r * Math.cos(start)} ${cy + r * Math.sin(start)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(end)} ${cy + r * Math.sin(end)} Z`}
                  fill={pulled ? '#A6B8A0' : '#09090B'}
                  stroke={pulled ? '#F4F4F5' : '#A1A1AA'}
                  strokeWidth="1.2"
                  initial={reducedMotion ? false : { x: 0, y: 0, opacity: 0.4 }}
                  animate={{
                    x: pulled ? Math.cos(mid) * 8 : 0,
                    y: pulled ? Math.sin(mid) * 8 : 0,
                    opacity: 1,
                  }}
                  transition={{
                    duration: MOTION_DURATION.reveal,
                    delay: reducedMotion ? 0 : slice * 0.03,
                    ease: MOTION_EASE.primary,
                  }}
                />
              );
            })}
          </svg>
        </div>
      );

    case 'impossible-toggle':
      return (
        <div className="flex h-28 items-center justify-center border border-[#27272A] bg-[#111113]/80 px-4">
          <div className="flex h-10 w-20 items-center border border-[#A6B8A0]/70 bg-[#09090B] p-1">
            <motion.span
              className="h-7 w-7 bg-[#A6B8A0]"
              initial={reducedMotion ? false : { x: 26 }}
              animate={{ x: 0 }}
              transition={{
                duration: MOTION_DURATION.steamReveal,
                ease: MOTION_EASE.primary,
              }}
            />
          </div>
        </div>
      );

    case 'make-it-pop':
      return (
        <div className="flex h-28 items-center justify-center gap-1.5 border border-[#27272A] bg-[#111113]/80 px-4">
          {['P', 'O', 'P', '!'].map((ch, idx) => (
            <motion.span
              key={`${ch}-${idx}`}
              initial={reducedMotion ? false : { scale: 0.88, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: reducedMotion ? 0 : idx * 0.045,
                ease: MOTION_EASE.primary,
              }}
              className={`flex h-9 w-9 items-center justify-center border bg-[#09090B] font-serif text-[20px] ${
                idx === 1
                  ? 'border-[#A6B8A0] text-[#A6B8A0]'
                  : 'border-[#27272A] text-[#F4F4F5]'
              }`}
            >
              {ch}
            </motion.span>
          ))}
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
