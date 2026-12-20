'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { AiBrandSymbol } from '@/components/identity/ai-brand-symbol';
import { AutonomousDrone } from '@/components/identity/autonomous-drone';
import { useDroneMission } from '@/hooks/use-drone-mission';
import { useFlightGeometry } from '@/hooks/use-flight-geometry';
import { usePageVisible } from '@/hooks/use-page-visible';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { INSTRUMENT_SERIF_I_METRICS } from '@/lib/drone-config';
import {
  HERO_CHOREOGRAPHY,
  MOTION_DURATION,
  MOTION_EASE,
} from '@/lib/motion-tokens';
import { SITE_CONFIG } from '@/lib/site-config';

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

interface HeroEntranceProps {
  isDialogOpen?: boolean;
}

export function HeroEntrance({ isDialogOpen = false }: HeroEntranceProps) {
  const reducedMotion = useReducedMotionSafe();
  const isClient = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot
  );
  const pageVisible = usePageVisible();
  const heroRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLButtonElement>(null);
  const iGlyphRef = useRef<HTMLSpanElement>(null);
  const droneNodeRef = useRef<HTMLDivElement>(null);
  const payloadDotRef = useRef<HTMLSpanElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = isClient && !reducedMotion && !videoFailed;

  useEffect(() => {
    if (!showVideo) return;
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (pageVisible) {
      video.play()?.catch(() => {});
    } else {
      video.pause();
    }
  }, [pageVisible, showVideo]);

  // A priority image can fail before hydration attaches onError, so also
  // inspect the element's load state once it mounts.
  const avatarRef = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) {
      setAvatarFailed(true);
    }
  }, []);

  const portraitFrameClass =
    'block w-[156px] min-[380px]:w-[172px] sm:w-[176px] lg:w-[188px]';
  const portraitContent = showVideo ? (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="auto"
      poster={SITE_CONFIG.github.staticAvatarSrc}
      width={800}
      height={800}
      aria-label={`${SITE_CONFIG.name} monochrome pixel-art workspace portrait`}
      onError={() => setVideoFailed(true)}
      data-testid="github-profile-image"
      className="block aspect-square h-auto w-full select-none object-cover transition-opacity duration-200 group-hover:opacity-90"
    >
      <source src={SITE_CONFIG.github.avatarWebmSrc} type="video/webm" />
      <source
        src={SITE_CONFIG.github.avatarMp4Src}
        type="video/mp4"
        onError={() => setVideoFailed(true)}
      />
    </video>
  ) : avatarFailed ? (
    <span
      data-testid="github-profile-fallback"
      className="flex aspect-square w-full flex-col items-center justify-center gap-3 border border-border-structural bg-surface"
    >
      <AiBrandSymbol
        className="h-10 w-10 text-accent-syntax"
        testId="github-profile-fallback-mark"
      />
      <span className="font-mono text-[11px] tracking-[0.06em] text-fg-muted">
        {SITE_CONFIG.github.handle}
      </span>
    </span>
  ) : (
    <Image
      ref={avatarRef}
      src={SITE_CONFIG.github.staticAvatarSrc}
      alt={`${SITE_CONFIG.name} monochrome pixel-art workspace portrait`}
      width={800}
      height={800}
      unoptimized
      loading="eager"
      fetchPriority="high"
      onError={() => setAvatarFailed(true)}
      data-testid="github-profile-image"
      className="block aspect-square h-auto w-full select-none transition-opacity duration-200 group-hover:opacity-90"
    />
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
      className="relative isolate grid grid-cols-1 items-center gap-y-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-x-6 sm:gap-y-5"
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
            className="absolute left-0 top-0 rounded-full bg-fg-primary opacity-0"
          />
        </div>
      ) : null}

      <div className="relative z-20 row-start-1 flex items-center justify-self-center gap-3 pb-1 sm:col-start-1 sm:justify-self-start sm:pb-0">
        <button
          ref={logoRef}
          type="button"
          onClick={mission.triggerUserReplay}
          aria-label="Replay autonomous assembly animation"
          className="group relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-transparent transition-colors duration-150 hover:border-accent-syntax/45 sm:h-8 sm:w-8"
        >
          <AiBrandSymbol className="h-7 w-7 shrink-0 text-accent-syntax transition-opacity duration-150 group-hover:opacity-100" />
        </button>

        <p className="font-mono text-[13px] tracking-[0.06em] text-fg-muted">
          {SITE_CONFIG.workspacePath.startsWith('~/') ? (
            <>
              <span className="text-accent-syntax">~/</span>
              {SITE_CONFIG.workspacePath.slice(2)}
            </>
          ) : (
            SITE_CONFIG.workspacePath
          )}
        </p>
      </div>

      <div className="relative z-0 row-start-3 min-w-0 text-center sm:col-start-1 sm:row-start-2 sm:self-end sm:text-left">
        <motion.h1
          aria-label={SITE_CONFIG.heroName}
          className="font-sans font-semibold text-[36px] leading-[1.04] tracking-[-0.035em] text-fg-primary min-[380px]:text-[40px] sm:text-[length:var(--text-identity)]"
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
                    className="pointer-events-none absolute -inset-x-[1.5px] bg-canvas"
                  />
                ) : null}
              </span>
              {afterI}
            </>
          ) : (
            name
          )}
        </motion.h1>
      </div>

      <motion.p
        className="relative z-0 row-start-4 -mt-2 text-center font-mono text-[11px] font-medium uppercase tracking-[0.11em] text-accent-syntax min-[380px]:text-[11.5px] sm:col-start-1 sm:row-start-3 sm:mt-0 sm:text-left sm:text-[12px] sm:tracking-[0.13em]"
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

      <motion.p
        data-testid="hero-bio"
        className="relative z-0 row-start-5 mx-auto max-w-[34ch] text-center font-sans text-[15.5px] leading-[1.65] text-fg-secondary sm:col-start-1 sm:row-start-4 sm:mx-0 sm:max-w-[38ch] sm:text-left sm:text-[16px] sm:leading-[1.68] lg:text-[16.5px]"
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

      {SITE_CONFIG.github.status !== 'hidden' ? (
        <motion.div
          className="relative z-0 row-start-2 justify-self-center py-1 sm:col-start-2 sm:row-span-4 sm:row-start-1 sm:justify-self-end sm:self-end sm:py-0"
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
              className={`group ${portraitFrameClass} focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-syntax focus-visible:ring-offset-4 focus-visible:ring-offset-canvas`}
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
