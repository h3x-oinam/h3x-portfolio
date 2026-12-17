'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { useReducedMotion } from 'framer-motion';
import { SITE_CONFIG, type ProfileChannel } from '@/lib/site-config';
import { copyTextToClipboard } from '@/lib/clipboard';
import { STEAM_REVEAL } from '@/lib/motion-tokens';
import { useTimeout } from '@/hooks/use-timeout';
import { useSound } from '@/components/shared/sound-provider';
import { SteamIcon } from '@/components/motion/steam-icon';
import type { NavIconKind } from './navigation-icon';

interface PrimaryNavProps {
  onOpenPalette: () => void;
  onOpenPlaceholder: (payload: {
    title: string;
    label: string;
    detail: string;
  }) => void;
}

type CopyState = 'idle' | 'copied' | 'failed';

const INITIAL_ORDER: readonly NavIconKind[] = [
  'index',
  'email',
  'telegram',
  'x',
];

let introPlayedInMemory = false;

export function PrimaryNav({
  onOpenPalette,
  onOpenPlaceholder,
}: PrimaryNavProps) {
  const { triggerSound } = useSound();
  const reducedMotion = useReducedMotion();
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [hoveredItem, setHoveredItem] = useState<NavIconKind | null>(null);
  const [focusedItem, setFocusedItem] = useState<NavIconKind | null>(null);
  const [introVisible, setIntroVisible] = useState<
    Partial<Record<NavIconKind, boolean>>
  >({});
  const resetTimer = useTimeout();
  const introTimersRef = useRef<number[]>([]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (document.hidden) return;

    let alreadyPlayed = introPlayedInMemory;
    try {
      if (window.sessionStorage.getItem(STEAM_REVEAL.sessionStorageKey) === '1') {
        alreadyPlayed = true;
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }

    if (alreadyPlayed) return;

    const timers: number[] = [];
    introTimersRef.current = timers;

    INITIAL_ORDER.forEach((kind, index) => {
      const enterAt =
        STEAM_REVEAL.initialStartDelayMs + index * STEAM_REVEAL.staggerMs;
      const exitAt = enterAt + STEAM_REVEAL.holdMs;

      timers.push(
        window.setTimeout(() => {
          setIntroVisible((prev) => ({ ...prev, [kind]: true }));
        }, enterAt)
      );

      timers.push(
        window.setTimeout(() => {
          setIntroVisible((prev) => ({ ...prev, [kind]: false }));
        }, exitAt)
      );
    });

    const completeAt =
      STEAM_REVEAL.initialStartDelayMs +
      (INITIAL_ORDER.length - 1) * STEAM_REVEAL.staggerMs +
      STEAM_REVEAL.holdMs +
      40;

    timers.push(
      window.setTimeout(() => {
        introPlayedInMemory = true;
        try {
          window.sessionStorage.setItem(STEAM_REVEAL.sessionStorageKey, '1');
        } catch {
          // Ignore storage write errors
        }
      }, completeAt)
    );

    return () => {
      for (const id of timers) {
        window.clearTimeout(id);
      }
      introTimersRef.current = [];
    };
  }, [reducedMotion]);

  const handlePointerEnter =
    (kind: NavIconKind) => (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'touch') return;
      setHoveredItem(kind);
    };

  const handlePointerLeave =
    (kind: NavIconKind) => (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'touch') return;
      setHoveredItem((prev) => (prev === kind ? null : prev));
    };

  const isIconVisible = (kind: NavIconKind) =>
    hoveredItem === kind ||
    focusedItem === kind ||
    Boolean(introVisible[kind]);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyTextToClipboard(SITE_CONFIG.email.address);
    if (ok) {
      triggerSound('confirm');
      setCopyState('copied');
      resetTimer.schedule(() => setCopyState('idle'), 2400);
    } else {
      triggerSound('toggle');
      setCopyState('failed');
      resetTimer.schedule(() => setCopyState('idle'), 4500);
    }
  }, [resetTimer, triggerSound]);

  const handleChannelClick = (channel: ProfileChannel) => {
    triggerSound('tick');
    onOpenPlaceholder({
      title: channel.placeholderTitle,
      label: '// INITIALIZATION PENDING',
      detail: channel.placeholderDetail,
    });
  };

  const visibleChannels = SITE_CONFIG.channels.filter(
    (c) => c.status !== 'hidden'
  );

  return (
    <div className="space-y-2 pt-4 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        className="flex flex-wrap items-center gap-x-1.5 gap-y-2 font-mono text-[11.5px] uppercase tracking-[0.06em] min-[360px]:gap-x-2.5 min-[360px]:text-[12px] min-[360px]:tracking-[0.08em] sm:gap-x-3 sm:text-[13px]"
      >
        <span className="relative inline-flex items-center">
          <SteamIcon kind="index" visible={isIconVisible('index')} />
          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              onOpenPalette();
            }}
            onPointerEnter={handlePointerEnter('index')}
            onPointerLeave={handlePointerLeave('index')}
            onFocus={() => setFocusedItem('index')}
            onBlur={() =>
              setFocusedItem((prev) => (prev === 'index' ? null : prev))
            }
            aria-label="Open project and command index"
            className="inline-flex min-h-[44px] cursor-pointer items-center border-b border-[#A6B8A0]/70 px-0.5 text-[#A6B8A0] transition-colors duration-150 hover:border-[#F4F4F5] hover:text-[#F4F4F5] sm:min-h-[32px] sm:px-0"
          >
            [ INDEX ]
          </button>
        </span>

        <span aria-hidden="true" className="select-none text-[#A1A1AA]/60">
          ·
        </span>

        <span className="relative inline-flex items-center">
          <SteamIcon kind="email" visible={isIconVisible('email')} />
          <button
            type="button"
            onClick={handleCopyEmail}
            onPointerEnter={handlePointerEnter('email')}
            onPointerLeave={handlePointerLeave('email')}
            onFocus={() => setFocusedItem('email')}
            onBlur={() =>
              setFocusedItem((prev) => (prev === 'email' ? null : prev))
            }
            aria-label={
              copyState === 'copied'
                ? `Copied email address ${SITE_CONFIG.email.address}`
                : `Copy email address ${SITE_CONFIG.email.address}`
            }
            className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 text-[#D4D4D8] transition-colors duration-150 hover:text-[#A6B8A0] sm:min-h-[32px] sm:px-0"
          >
            {copyState === 'copied' ? (
              <span className="text-[#A6B8A0]">COPIED ✓</span>
            ) : (
              SITE_CONFIG.email.label
            )}
          </button>
        </span>

        {visibleChannels.map((channel) => (
          <span
            key={channel.id}
            className="inline-flex items-center gap-1.5 min-[360px]:gap-2.5 sm:gap-3"
          >
            <span aria-hidden="true" className="select-none text-[#A1A1AA]/60">
              ·
            </span>
            <span className="relative inline-flex items-center">
              <SteamIcon
                kind={channel.id}
                visible={isIconVisible(channel.id)}
              />
              {channel.status === 'available' && channel.href ? (
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerEnter={handlePointerEnter(channel.id)}
                  onPointerLeave={handlePointerLeave(channel.id)}
                  onFocus={() => setFocusedItem(channel.id)}
                  onBlur={() =>
                    setFocusedItem((prev) =>
                      prev === channel.id ? null : prev
                    )
                  }
                  className="inline-flex min-h-[44px] items-center px-0.5 text-[#D4D4D8] transition-colors duration-150 hover:text-[#A6B8A0] sm:min-h-[32px] sm:px-0"
                >
                  {channel.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleChannelClick(channel)}
                  onPointerEnter={handlePointerEnter(channel.id)}
                  onPointerLeave={handlePointerLeave(channel.id)}
                  onFocus={() => setFocusedItem(channel.id)}
                  onBlur={() =>
                    setFocusedItem((prev) =>
                      prev === channel.id ? null : prev
                    )
                  }
                  aria-label={`${channel.label} (coming soon)`}
                  className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#A6B8A0] sm:min-h-[32px] sm:px-0"
                >
                  {channel.label}
                </button>
              )}
            </span>
          </span>
        ))}
      </nav>

      <div aria-live="polite" className="min-h-[18px]">
        {copyState === 'copied' ? (
          <p
            role="status"
            className="font-mono text-[11px] tracking-[0.04em] text-[#A6B8A0]"
          >
            ✓ Email copied to clipboard ({SITE_CONFIG.email.address})
          </p>
        ) : null}
        {copyState === 'failed' ? (
          <p
            role="alert"
            className="font-mono text-[11px] tracking-[0.04em] text-[#D4D4D8]"
          >
            Clipboard unavailable. Copy manually:{' '}
            <a
              href={`mailto:${SITE_CONFIG.email.address}`}
              className="text-[#A6B8A0] underline underline-offset-4"
            >
              {SITE_CONFIG.email.address}
            </a>
          </p>
        ) : null}
      </div>
    </div>
  );
}
