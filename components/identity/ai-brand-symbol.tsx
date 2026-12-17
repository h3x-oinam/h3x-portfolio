'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';

interface AiBrandSymbolProps {
  className?: string;
}

const OUTER_NODES = [
  { cx: 16, cy: 4, r: 1.85, delay: 0.22 },
  { cx: 26.5, cy: 10, r: 1.65, delay: 0.26 },
  { cx: 26.5, cy: 22, r: 1.65, delay: 0.3 },
  { cx: 16, cy: 28, r: 1.85, delay: 0.34 },
  { cx: 5.5, cy: 22, r: 1.65, delay: 0.37 },
  { cx: 5.5, cy: 10, r: 1.65, delay: 0.4 },
] as const;

export function AiBrandSymbol({ className = 'h-7 w-7' }: AiBrandSymbolProps) {
  const reducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      data-testid="ai-brand-symbol"
    >
      {/* Outer neural lattice edges */}
      <motion.path
        d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z"
        stroke="#A6B8A0"
        strokeOpacity="0.42"
        strokeWidth="1.15"
        strokeLinejoin="miter"
        initial={reducedMotion ? false : { pathLength: 0, opacity: 0.2 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: MOTION_DURATION.neuralInit * 0.72,
                delay: 0.1,
                ease: MOTION_EASE.primary,
              }
        }
      />

      {/* Internal asymmetric intelligence pathways */}
      <motion.path
        d="M16 4L14 15.5M26.5 10L14 15.5M26.5 22L19.5 17.5M16 28L19.5 17.5M5.5 22L14 15.5M5.5 10L19.5 17.5M14 15.5L19.5 17.5"
        stroke="#A6B8A0"
        strokeOpacity="0.72"
        strokeWidth="1.1"
        initial={reducedMotion ? false : { pathLength: 0, opacity: 0.2 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: MOTION_DURATION.neuralInit * 0.68,
                delay: 0.06,
                ease: MOTION_EASE.primary,
              }
        }
      />

      {/* Outer constellation nodes */}
      {OUTER_NODES.map((node, idx) => (
        <motion.circle
          key={idx}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill="#A6B8A0"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  duration: MOTION_DURATION.micro,
                  delay: node.delay,
                  ease: MOTION_EASE.primary,
                }
          }
        />
      ))}

      {/* Core human-machine collaboration nodes (Origin) */}
      <motion.circle
        cx="14"
        cy="15.5"
        r="2.15"
        fill="#F4F4F5"
        initial={reducedMotion ? false : { opacity: 0.4, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: MOTION_DURATION.micro,
                delay: 0,
                ease: MOTION_EASE.primary,
              }
        }
      />
      <motion.circle
        cx="19.5"
        cy="17.5"
        r="1.75"
        fill="#A6B8A0"
        initial={reducedMotion ? false : { opacity: 0.2, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: MOTION_DURATION.micro,
                delay: 0.05,
                ease: MOTION_EASE.primary,
              }
        }
      />
    </svg>
  );
}
