'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  HERO_CHOREOGRAPHY,
  MOTION_DURATION,
  MOTION_EASE,
} from '@/lib/motion-tokens';
import { SITE_CONFIG } from '@/lib/site-config';
import { AiBrandSymbol } from '@/components/identity/ai-brand-symbol';

export function HeroEntrance() {
  const reducedMotion = useReducedMotion();

  const subtleShift = reducedMotion ? 0 : HERO_CHOREOGRAPHY.maxTranslatePx;

  return (
    <header className="space-y-5">
      <div className="flex items-center gap-3">
        <AiBrandSymbol className="h-7 w-7 shrink-0 text-[#A6B8A0]" />
        <p className="font-mono text-[12px] tracking-[0.06em] text-[#A1A1AA] sm:text-[13px]">
          {SITE_CONFIG.workspacePath.startsWith('~/') ? (
            <>
              <span className="text-[#A6B8A0]">~/</span>
              {SITE_CONFIG.workspacePath.slice(2)}
            </>
          ) : (
            SITE_CONFIG.workspacePath
          )}
        </p>
      </div>

      <div className="space-y-2.5">
        <motion.h1
          className="font-serif font-normal leading-[1.08] tracking-[-0.01em] text-[#F4F4F5]"
          style={{ fontSize: 'var(--text-identity)' }}
          initial={reducedMotion ? false : { opacity: 0.92, y: subtleShift }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  duration: MOTION_DURATION.reveal,
                  delay: HERO_CHOREOGRAPHY.identityDelay,
                  ease: MOTION_EASE.primary,
                }
          }
        >
          {SITE_CONFIG.name}
        </motion.h1>

        <motion.p
          className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#A6B8A0] sm:text-[12px]"
          initial={reducedMotion ? false : { opacity: 0.88, y: subtleShift * 0.6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  duration: MOTION_DURATION.reveal,
                  delay: HERO_CHOREOGRAPHY.descriptorDelay,
                  ease: MOTION_EASE.primary,
                }
          }
        >
          {SITE_CONFIG.descriptor}
        </motion.p>
      </div>

      <motion.p
        className="max-w-[50ch] font-sans text-[15px] leading-[1.68] text-[#D4D4D8] sm:text-[16px] lg:text-[16.5px]"
        initial={reducedMotion ? false : { opacity: 0.92, y: subtleShift }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: MOTION_DURATION.reveal,
                delay: HERO_CHOREOGRAPHY.bioDelay,
                ease: MOTION_EASE.primary,
              }
        }
      >
        {SITE_CONFIG.bio}
      </motion.p>
    </header>
  );
}
