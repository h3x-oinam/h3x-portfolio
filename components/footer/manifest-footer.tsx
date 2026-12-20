'use client';

import { SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useSound } from '@/components/shared/sound-provider';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';
import { SITE_CONFIG } from '@/lib/site-config';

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
      className="border-t border-border-structural pt-8"
    >
      <div className="space-y-2.5 text-center sm:text-left">
        <motion.p
          className="font-mono text-[11px] font-medium uppercase tracking-[0.11em] text-accent-syntax"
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
        <p className="font-mono text-[12px] font-medium tracking-[0.03em] text-fg-primary">
          {SITE_CONFIG.manifesto.philosophy}
        </p>
        <p className="font-sans text-[14.5px] leading-[1.65] text-fg-muted">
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

      <div className="mt-6 flex flex-col items-center gap-y-3 border-t border-border-structural/80 pt-5 text-center font-mono text-[11.5px] tracking-[0.05em] text-fg-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-4 sm:text-left sm:text-[11px]">
        <div className="flex flex-col items-center gap-y-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:contents">
            <a
              href={SITE_CONFIG.license.creditHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center text-fg-muted transition-colors hover:text-fg-primary sm:min-h-0"
            >
              {SITE_CONFIG.copyright}
            </a>
            {SITE_CONFIG.buildDate ? (
              <>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="inline-flex min-h-[38px] items-center sm:min-h-0">
                  Built: {SITE_CONFIG.buildDate}
                </span>
              </>
            ) : null}
          </div>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:contents">
            <a
              href={SITE_CONFIG.license.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-fg-secondary underline decoration-border-structural underline-offset-4 transition-colors hover:text-accent-syntax hover:decoration-accent-syntax sm:min-h-0"
            >
              {SITE_CONFIG.license.label}
            </a>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <button
              type="button"
              onClick={() => {
                triggerSound('tick');
                onOpenChangelog();
              }}
              className="inline-flex min-h-[44px] cursor-pointer items-center text-fg-secondary underline decoration-border-structural underline-offset-4 transition-colors hover:text-accent-syntax hover:decoration-accent-syntax sm:min-h-0"
            >
              Changelog
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled
                ? 'Mute interface sound effects'
                : 'Enable interface sound effects'
            }
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-border-structural text-fg-muted transition-colors hover:border-accent-syntax hover:text-fg-primary sm:h-8 sm:w-8"
          >
            {soundEnabled ? (
              <SpeakerHigh size={15} weight="light" aria-hidden="true" />
            ) : (
              <SpeakerSlash size={15} weight="light" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              onOpenPalette();
            }}
            aria-label="Open command palette (Control or Command plus K)"
            className="inline-flex h-10 cursor-pointer items-center justify-center border border-border-structural px-3 font-mono text-[11.5px] text-fg-secondary transition-colors hover:border-accent-syntax hover:text-fg-primary sm:h-8 sm:px-2.5 sm:text-[11px]"
          >
            ⌘K
          </button>

          <span
            aria-hidden="true"
            className="inline-flex items-baseline pl-1 font-mono text-[11px] font-medium tracking-[0.08em] text-accent-syntax"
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
