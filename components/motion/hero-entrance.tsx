'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AiBrandSymbol } from '@/components/identity/ai-brand-symbol';
import { AutonomousDrone } from '@/components/identity/autonomous-drone';
import { useDroneMission } from '@/hooks/use-drone-mission';
import { useFlightGeometry } from '@/hooks/use-flight-geometry';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { INSTRUMENT_SERIF_I_METRICS } from '@/lib/drone-config';
import {
  HERO_CHOREOGRAPHY,
  MOTION_DURATION,
  MOTION_EASE,
} from '@/lib/motion-tokens';
import { SITE_CONFIG } from '@/lib/site-config';

interface HeroEntranceProps {
  isDialogOpen?: boolean;
}

export function HeroEntrance({ isDialogOpen = false }: HeroEntranceProps) {
  const reducedMotion = useReducedMotionSafe();
  const heroRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLButtonElement>(null);
  const iGlyphRef = useRef<HTMLSpanElement>(null);
  const droneNodeRef = useRef<HTMLDivElement>(null);
  const payloadDotRef = useRef<HTMLSpanElement>(null);

  const cancelRef = useRef<() => void>(() => {});
  const handleGeometryShift = useCallback(() => {
    cancelRef.current();
  }, []);

  const { geometry, fontsReady } = useFlightGeometry({
    heroRef,
    logoRef,
    iGlyphRef,
    onGeometryShift: handleGeometryShift,
  });

  const mission = useDroneMission({
    heroRef,
    droneNodeRef,
    payloadDotRef,
    geometry,
    fontsReady,
    isDialogOpen,
  });

  useEffect(() => {
    cancelRef.current = mission.cancelMission;
  }, [mission.cancelMission]);

  const subtleShift = reducedMotion ? 0 : HERO_CHOREOGRAPHY.maxTranslatePx;
  const isFlightActive = mission.phase !== 'DOCKED';
  const dotDiameter = geometry?.dotDiameter ?? 3.4;

  const [avatarFailed, setAvatarFailed] = useState(false);
  // A priority image can fail before hydration attaches onError, so also
  // inspect the element's load state once it mounts.
  const avatarRef = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) {
      setAvatarFailed(true);
    }
  }, []);

  const portraitFrameClass =
    'block w-[144px] min-[380px]:w-[156px] sm:w-[176px] lg:w-[188px]';
  const portraitContent = avatarFailed ? (
    <span
      data-testid="github-profile-fallback"
      className="flex aspect-square w-full flex-col items-center justify-center gap-3 border border-[#27272A] bg-[#111113]"
    >
      <AiBrandSymbol
        className="h-10 w-10 text-[#A6B8A0]"
        testId="github-profile-fallback-mark"
      />
      <span className="font-mono text-[11px] tracking-[0.06em] text-[#A1A1AA]">
        {SITE_CONFIG.github.handle}
      </span>
    </span>
  ) : (
    // Native <picture> ensures reduced-motion browsers select the static JPEG during
    // SSR/first paint without flashing or downloading the animated GIF first.
    <picture className="block aspect-square w-full">
      <source
        media="(prefers-reduced-motion: reduce)"
        srcSet={SITE_CONFIG.github.staticAvatarSrc}
        type="image/jpeg"
      />
      <Image
        ref={avatarRef}
        src={SITE_CONFIG.github.avatarSrc}
        alt={`${SITE_CONFIG.name} monochrome pixel-art workspace portrait`}
        width={384}
        height={384}
        unoptimized
        loading="eager"
        fetchPriority="high"
        onError={() => setAvatarFailed(true)}
        data-testid="github-profile-image"
        className="block aspect-square h-auto w-full select-none transition-opacity duration-200 group-hover:opacity-90"
      />
    </picture>
  );

  // Split hero display name cleanly around the lowercase "i" while preserving exact semantic text
  const name = SITE_CONFIG.heroName;
  const iIndex = name.indexOf('i');
  const beforeI = iIndex >= 0 ? name.slice(0, iIndex) : name;
  const afterI = iIndex >= 0 ? name.slice(iIndex + 1) : '';

  return (
    <header
      ref={heroRef}
      data-testid="hero-assembly"
      data-drone-phase={mission.phase}
      data-drone-mission={mission.missionType ?? 'none'}
      data-dot-detached={mission.dotDetached ? 'true' : 'false'}
      data-missions-completed={mission.missionsCompleted}
      data-ambient-completed={mission.ambientCompleted ? 'true' : 'false'}
      className="relative isolate grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-6"
    >
      {/* Concealed micro-drone & detached typographic dot layer (z-10 sits strictly behind z-20 neural logo) */}
      {isFlightActive ? (
        <div
          aria-hidden="true"
          data-testid="drone-flight-layer"
          className="pointer-events-none absolute inset-0 z-10 overflow-visible"
        >
          <div
            ref={droneNodeRef}
            data-testid="autonomous-drone"
            className="absolute left-0 top-0 opacity-0"
          >
            <AutonomousDrone compact={geometry?.isCompactViewport} />
          </div>

          <span
            ref={payloadDotRef}
            data-testid="drone-payload-dot"
            style={{
              width: `${dotDiameter}px`,
              height: `${dotDiameter}px`,
            }}
            className="absolute left-0 top-0 rounded-full bg-[#F4F4F5] opacity-0"
          />
        </div>
      ) : null}

      <div className="min-w-0 space-y-5">
        <div className="relative z-20 flex items-center gap-3">
          <button
            ref={logoRef}
            type="button"
            onClick={mission.triggerUserReplay}
            aria-label="Replay autonomous assembly animation"
            className="group relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-transparent transition-colors duration-150 hover:border-[#A6B8A0]/45"
          >
            <AiBrandSymbol className="h-7 w-7 shrink-0 text-[#A6B8A0] transition-opacity duration-150 group-hover:opacity-100" />
          </button>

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

        <div className="relative z-0 space-y-2.5">
          <motion.h1
            aria-label={SITE_CONFIG.heroName}
            className="font-serif font-normal leading-[1.08] tracking-[-0.005em] text-[#F4F4F5]"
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
            {iIndex >= 0 ? (
              <>
                {beforeI}
                <span
                  ref={iGlyphRef}
                  data-testid="identity-i-glyph"
                  className="relative inline-block"
                >
                  i
                  {mission.dotDetached ? (
                    <span
                      aria-hidden="true"
                      data-testid="identity-i-dot-mask"
                      style={{
                        top: `${INSTRUMENT_SERIF_I_METRICS.maskTopRatio * 100}%`,
                        height: `${INSTRUMENT_SERIF_I_METRICS.maskHeightRatio * 100}%`,
                      }}
                      className="pointer-events-none absolute -inset-x-[1.5px] bg-[#09090B]"
                    />
                  ) : null}
                </span>
                {afterI}
              </>
            ) : (
              name
            )}
          </motion.h1>

          <motion.p
            className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#A6B8A0] sm:text-[12px]"
            initial={
              reducedMotion ? false : { opacity: 0.88, y: subtleShift * 0.6 }
            }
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
          data-testid="hero-bio"
          className="relative z-0 max-w-[38ch] font-sans text-[15px] leading-[1.68] text-[#D4D4D8] sm:text-[16px] lg:text-[16.5px]"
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
      </div>

      {SITE_CONFIG.github.status !== 'hidden' ? (
        <motion.div
          className="relative z-0 justify-self-start sm:justify-self-end sm:self-end"
          initial={reducedMotion ? false : { opacity: 0.9, y: subtleShift }}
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
          {SITE_CONFIG.github.status === 'available' &&
          SITE_CONFIG.github.href ? (
            <a
              href={SITE_CONFIG.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${SITE_CONFIG.name} GitHub profile in a new tab`}
              data-testid="github-profile-link"
              className={`group ${portraitFrameClass} focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A6B8A0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090B]`}
            >
              {portraitContent}
            </a>
          ) : (
            <div
              data-testid="github-profile-coming-soon"
              className={portraitFrameClass}
            >
              {portraitContent}
            </div>
          )}
        </motion.div>
      ) : null}
    </header>
  );
}
