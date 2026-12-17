'use client';

import { useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import {
  MOTION_DURATION,
  MOTION_EASE,
  STEAM_REVEAL,
} from '@/lib/motion-tokens';
import {
  NavigationIcon,
  type NavIconKind,
} from '@/components/navigation/navigation-icon';

interface SteamIconProps {
  kind: NavIconKind;
  index: number;
  active: boolean;
  pageVisible: boolean;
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

export function SteamIcon({
  kind,
  index,
  active,
  pageVisible,
}: SteamIconProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  const shouldLoop = !reducedMotion && !active && pageVisible;
  const phaseDelay = index * STEAM_REVEAL.loopStaggerSeconds;

  const animateProps = reducedMotion
    ? {
        opacity: active ? 1 : 0.72,
        y: 0,
        scale: 1,
      }
    : active
      ? {
          opacity: 1,
          y: 0,
          scale: 1,
        }
      : shouldLoop
        ? {
            opacity: [
              0,
              STEAM_REVEAL.idlePeakOpacity,
              STEAM_REVEAL.idlePeakOpacity,
              0,
              0,
            ],
            y: [
              STEAM_REVEAL.risePx,
              0,
              -2,
              -STEAM_REVEAL.dissolveExtraPx,
              STEAM_REVEAL.risePx,
            ],
            scale: [0.9, 1, 1, 0.96, 0.9],
          }
        : {
            opacity: 0,
            y: STEAM_REVEAL.risePx,
            scale: 0.9,
          };

  const transitionProps = reducedMotion
    ? { duration: MOTION_DURATION.immediate }
    : active
      ? {
          duration: MOTION_DURATION.reveal,
          ease: MOTION_EASE.primary,
        }
      : shouldLoop
        ? {
            duration: STEAM_REVEAL.cycleSeconds,
            times: [0, 0.24, 0.56, 0.78, 1],
            delay: phaseDelay,
            repeat: Infinity,
            ease: MOTION_EASE.primary,
          }
        : {
            duration: MOTION_DURATION.micro,
          };

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-4 left-1/2 flex h-4 w-5 -translate-x-1/2 items-center justify-center sm:-top-5"
    >
      <motion.span
        data-testid={`steam-icon-${kind}`}
        data-steam-mode={
          reducedMotion
            ? 'reduced'
            : active
              ? 'active'
              : shouldLoop
                ? 'loop'
                : 'paused'
        }
        initial={{ opacity: 0, y: STEAM_REVEAL.risePx, scale: 0.9 }}
        animate={animateProps}
        transition={transitionProps}
        className="inline-flex items-center justify-center"
      >
        <NavigationIcon kind={kind} />
      </motion.span>
    </span>
  );
}
