'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
  visible: boolean;
}

export function SteamIcon({ kind, visible }: SteamIconProps) {
  const reducedMotion = useReducedMotion();

  const initialState = reducedMotion
    ? { opacity: 0 }
    : {
        opacity: 0,
        y: STEAM_REVEAL.risePx,
        scale: 0.9,
      };

  const activeState = reducedMotion
    ? { opacity: 1 }
    : {
        opacity: 1,
        y: 0,
        scale: 1,
      };

  const exitState = reducedMotion
    ? { opacity: 0 }
    : {
        opacity: 0,
        y: -STEAM_REVEAL.dissolveExtraPx,
        scale: 0.96,
      };

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-4 left-1/2 flex h-4 w-5 -translate-x-1/2 items-center justify-center sm:-top-5"
    >
      <AnimatePresence initial={false}>
        {visible ? (
          <motion.span
            key={kind}
            data-testid={`steam-icon-${kind}`}
            initial={initialState}
            animate={activeState}
            exit={exitState}
            transition={{
              duration: reducedMotion
                ? MOTION_DURATION.immediate
                : MOTION_DURATION.steamReveal,
              ease: MOTION_EASE.primary,
            }}
            className="inline-flex items-center justify-center"
          >
            <NavigationIcon kind={kind} />
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
