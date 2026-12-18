'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';
import { SITE_CONFIG } from '@/lib/site-config';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';
import { useSound } from '@/components/shared/sound-provider';

interface ManifestFooterProps {
  onOpenPalette: () => void;
  onOpenChangelog: () => void;
}

export function ManifestFooter({
  onOpenPalette,
  onOpenChangelog,
}: ManifestFooterProps) {
  const { soundEnabled, toggleSound, triggerSound } = useSound();
  const reducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || activated) return;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      // Mark settled immediately without decorative animation under reduced motion
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActivated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActivated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [activated, reducedMotion]);

  return (
    <footer
      ref={footerRef}
      data-testid="manifest-footer"
      data-footer-activated={activated ? 'true' : 'false'}
      className="border-t border-[#27272A] pt-6"
    >
      <div className="space-y-2">
        <motion.p
          className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]"
          animate={
            activated && !reducedMotion
              ? { opacity: [0.65, 1] }
              : { opacity: 1 }
          }
          transition={{
            duration: MOTION_DURATION.footerActivation,
            ease: MOTION_EASE.primary,
          }}
        >
          {SITE_CONFIG.manifesto.label}
        </motion.p>
        <p className="font-sans text-[14.5px] leading-[1.65] text-[#D4D4D8]">
          {SITE_CONFIG.manifesto.lines.map((line, idx) => (
            <span key={line} className="block sm:inline">
              {line}
              {idx < SITE_CONFIG.manifesto.lines.length - 1 ? (
                <span className="hidden sm:inline"> </span>
              ) : null}
            </span>
          ))}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-[#27272A]/80 pt-4 font-mono text-[11px] tracking-[0.05em] text-[#A1A1AA]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href={SITE_CONFIG.license.creditHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] sm:min-h-0"
          >
            {SITE_CONFIG.copyright}
          </a>
          {SITE_CONFIG.buildDate ? (
            <>
              <span aria-hidden="true">·</span>
              <span>Built: {SITE_CONFIG.buildDate}</span>
            </>
          ) : null}
          <span aria-hidden="true">·</span>
          <a
            href={SITE_CONFIG.license.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center text-[#D4D4D8] underline decoration-[#27272A] underline-offset-4 transition-colors hover:text-[#A6B8A0] hover:decoration-[#A6B8A0] sm:min-h-0"
          >
            {SITE_CONFIG.license.label}
          </a>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              onOpenChangelog();
            }}
            className="inline-flex min-h-[36px] cursor-pointer items-center text-[#D4D4D8] underline decoration-[#27272A] underline-offset-4 transition-colors hover:text-[#A6B8A0] hover:decoration-[#A6B8A0] sm:min-h-0"
          >
            Changelog
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled
                ? 'Mute interface sound effects'
                : 'Enable interface sound effects'
            }
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#27272A] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5] sm:h-8 sm:w-8"
          >
            {soundEnabled ? (
              <SpeakerHigh size={14} weight="light" aria-hidden="true" />
            ) : (
              <SpeakerSlash size={14} weight="light" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              onOpenPalette();
            }}
            aria-label="Open command palette (Control or Command plus K)"
            className="inline-flex h-9 cursor-pointer items-center justify-center border border-[#27272A] px-2.5 font-mono text-[11px] text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5] sm:h-8"
          >
            ⌘K
          </button>

          <span
            aria-hidden="true"
            className="inline-flex items-baseline pl-1 font-mono text-[11px] tracking-[0.08em] text-[#A6B8A0]"
          >
            <span>EOF</span>
            <motion.span
              animate={
                activated && !reducedMotion
                  ? { opacity: [1, 0.15, 1] }
                  : { opacity: 1 }
              }
              transition={{
                duration: MOTION_DURATION.footerActivation,
                ease: MOTION_EASE.primary,
              }}
            >
              _
            </motion.span>
          </span>
        </div>
      </div>
    </footer>
  );
}
