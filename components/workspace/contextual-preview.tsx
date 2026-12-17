'use client';

import { AnimatePresence, motion } from 'framer-motion';
import type { PortfolioProject } from '@/lib/portfolio-data';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';

interface ContextualPreviewProps {
  project: PortfolioProject | null;
}

function PreviewSchematic({ project }: { project: PortfolioProject }) {
  const reducedMotion = useReducedMotionSafe();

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
    case 'swarm-orchestrator':
      return (
        <div className="flex h-28 items-center justify-center border border-[#27272A] bg-[#111113]/80 px-4">
          <svg
            viewBox="0 0 220 84"
            className="h-20 w-full"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M32 42 C68 42, 76 16, 110 16 C144 16, 152 42, 188 42"
              stroke="#A6B8A0"
              strokeOpacity="0.6"
              strokeWidth="1.1"
              initial={reducedMotion ? false : { pathLength: 0.25, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                ease: MOTION_EASE.primary,
              }}
            />
            <motion.path
              d="M32 42 L188 42"
              stroke="#A6B8A0"
              strokeOpacity="0.85"
              strokeWidth="1.2"
              initial={reducedMotion ? false : { pathLength: 0.2 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: reducedMotion ? 0 : 0.05,
                ease: MOTION_EASE.primary,
              }}
            />
            <motion.path
              d="M32 42 C68 42, 76 68, 110 68 C144 68, 152 42, 188 42"
              stroke="#A6B8A0"
              strokeOpacity="0.6"
              strokeWidth="1.1"
              initial={reducedMotion ? false : { pathLength: 0.25, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: reducedMotion ? 0 : 0.08,
                ease: MOTION_EASE.primary,
              }}
            />
            <circle cx="32" cy="42" r="4" fill="#F4F4F5" />
            <circle cx="110" cy="16" r="3" fill="#A6B8A0" />
            <circle cx="110" cy="42" r="3.5" fill="#A6B8A0" />
            <circle cx="110" cy="68" r="3" fill="#A6B8A0" />
            <circle cx="188" cy="42" r="4" fill="#A6B8A0" />
          </svg>
        </div>
      );

    case 'mcp-skill-runtime':
      return (
        <div className="flex h-28 items-center justify-center border border-[#27272A] bg-[#111113]/80 px-4">
          <div className="flex w-full items-center justify-between font-mono text-[9.5px]">
            {['INTENT', 'SKILL.MD', 'MCP', 'OK'].map((step, idx) => (
              <div key={step} className="flex items-center gap-1.5">
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0.35, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: MOTION_DURATION.reveal,
                    delay: reducedMotion ? 0 : idx * 0.05,
                    ease: MOTION_EASE.primary,
                  }}
                  className={
                    idx === 2 || idx === 3
                      ? 'text-[#A6B8A0]'
                      : 'text-[#D4D4D8]'
                  }
                >
                  {step}
                </motion.span>
                {idx < 3 ? (
                  <span aria-hidden="true" className="text-[#A1A1AA]">
                    -&gt;
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      );

    case 'md-directive-engine':
      return (
        <div className="flex h-28 flex-col justify-center gap-1.5 border border-[#27272A] bg-[#111113]/80 px-4 font-mono text-[10px]">
          {[
            { num: '01', name: 'AGENTS.md', active: true },
            { num: '02', name: 'DESIGN_DIRECTIVE.md', active: true },
            { num: '03', name: 'SKILL.md + hooks', active: true },
          ].map((row, idx) => (
            <motion.div
              key={row.num}
              initial={reducedMotion ? false : { opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: reducedMotion ? 0 : idx * 0.05,
                ease: MOTION_EASE.primary,
              }}
              className="flex items-center justify-between"
            >
              <span className="text-[#D4D4D8]">
                <span className="mr-2 text-[#A1A1AA]">{row.num}</span>
                {row.name}
              </span>
              <span className="text-[#A6B8A0]">ON</span>
            </motion.div>
          ))}
        </div>
      );

    default:
      return null;
  }
}

export function ContextualPreview({ project }: ContextualPreviewProps) {
  const reducedMotion = useReducedMotionSafe();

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
