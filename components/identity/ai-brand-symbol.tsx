'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';

interface AiBrandSymbolProps {
  className?: string;
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener('change', onStoreChange);
  return () => mql.removeEventListener('change', onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot(): boolean {
  return false;
}

const OUTER_NODES = [
  { cx: 16, cy: 4, r: 1.85, delay: 0.3 },
  { cx: 26.5, cy: 10, r: 1.65, delay: 0.65 },
  { cx: 26.5, cy: 22, r: 1.65, delay: 1.0 },
  { cx: 16, cy: 28, r: 1.85, delay: 1.35 },
  { cx: 5.5, cy: 22, r: 1.65, delay: 1.7 },
  { cx: 5.5, cy: 10, r: 1.65, delay: 2.05 },
] as const;

export function AiBrandSymbol({ className = 'h-7 w-7' }: AiBrandSymbolProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () =>
      document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const shouldLoop = !reducedMotion && pageVisible;
  const cycle = MOTION_DURATION.neuralCycle;

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      data-testid="ai-brand-symbol"
      data-logo-mode={
        reducedMotion ? 'reduced' : shouldLoop ? 'loop' : 'paused'
      }
    >
      {/* Canvas-matched local docking occlusion polygon (conceals micro-drone behind logo without rectangular patch) */}
      <polygon
        points="16,4 26.5,10 26.5,22 16,28 5.5,22 5.5,10"
        fill="#09090B"
      />

      {/* Outer neural lattice edges */}
      <motion.path
        d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z"
        stroke="#A6B8A0"
        strokeWidth="1.15"
        strokeLinejoin="miter"
        initial={{ strokeOpacity: 0.42 }}
        animate={
          shouldLoop
            ? { strokeOpacity: [0.3, 0.65, 0.3] }
            : { strokeOpacity: 0.42 }
        }
        transition={
          shouldLoop
            ? {
                duration: cycle,
                repeat: Infinity,
                ease: MOTION_EASE.primary,
              }
            : { duration: MOTION_DURATION.immediate }
        }
      />

      {/* Internal asymmetric intelligence pathways */}
      <motion.path
        d="M16 4L14 15.5M26.5 10L14 15.5M26.5 22L19.5 17.5M16 28L19.5 17.5M5.5 22L14 15.5M5.5 10L19.5 17.5M14 15.5L19.5 17.5"
        stroke="#A6B8A0"
        strokeWidth="1.1"
        initial={{ strokeOpacity: 0.72 }}
        animate={
          shouldLoop
            ? { strokeOpacity: [0.42, 0.95, 0.42] }
            : { strokeOpacity: 0.72 }
        }
        transition={
          shouldLoop
            ? {
                duration: cycle,
                delay: 0.15,
                repeat: Infinity,
                ease: MOTION_EASE.primary,
              }
            : { duration: MOTION_DURATION.immediate }
        }
      />

      {/* Outer constellation nodes pulsing sequentially around the lattice */}
      {OUTER_NODES.map((node, idx) => (
        <motion.circle
          key={idx}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill="#A6B8A0"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          initial={{ opacity: 0.85, scale: 1 }}
          animate={
            shouldLoop
              ? {
                  opacity: [0.45, 1, 0.45],
                  scale: [0.88, 1.16, 0.88],
                }
              : { opacity: 1, scale: 1 }
          }
          transition={
            shouldLoop
              ? {
                  duration: cycle,
                  delay: node.delay,
                  repeat: Infinity,
                  ease: MOTION_EASE.primary,
                }
              : { duration: MOTION_DURATION.immediate }
          }
        />
      ))}

      {/* Core human-machine collaboration nodes */}
      <motion.circle
        cx="14"
        cy="15.5"
        r="2.15"
        fill="#F4F4F5"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={{ opacity: 1, scale: 1 }}
        animate={
          shouldLoop
            ? {
                opacity: [0.75, 1, 0.75],
                scale: [0.92, 1.14, 0.92],
              }
            : { opacity: 1, scale: 1 }
        }
        transition={
          shouldLoop
            ? {
                duration: cycle,
                repeat: Infinity,
                ease: MOTION_EASE.primary,
              }
            : { duration: MOTION_DURATION.immediate }
        }
      />
      <motion.circle
        cx="19.5"
        cy="17.5"
        r="1.75"
        fill="#A6B8A0"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={{ opacity: 0.9, scale: 1 }}
        animate={
          shouldLoop
            ? {
                opacity: [0.55, 1, 0.55],
                scale: [0.9, 1.14, 0.9],
              }
            : { opacity: 1, scale: 1 }
        }
        transition={
          shouldLoop
            ? {
                duration: cycle,
                delay: 0.45,
                repeat: Infinity,
                ease: MOTION_EASE.primary,
              }
            : { duration: MOTION_DURATION.immediate }
        }
      />
    </svg>
  );
}
