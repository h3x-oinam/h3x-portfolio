'use client';

import {
  useCallback,
  useEffect,
  useState,
  type PointerEvent,
} from 'react';
import { SITE_CONFIG, type ProfileChannel } from '@/lib/site-config';
import { copyTextToClipboard } from '@/lib/clipboard';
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

export function PrimaryNav({
  onOpenPalette,
  onOpenPlaceholder,
}: PrimaryNavProps) {
  const { triggerSound } = useSound();
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [hoveredItem, setHoveredItem] = useState<NavIconKind | null>(null);
  const [focusedItem, setFocusedItem] = useState<NavIconKind | null>(null);
  const [pageVisible, setPageVisible] = useState(true);
  const resetTimer = useTimeout();

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      setPageVisible(!document.hidden);
    };
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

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

  const isItemActive = (kind: NavIconKind) =>
    hoveredItem === kind || focusedItem === kind;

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

  type NavEntry =
    | {
        key: string;
        kind: NavIconKind;
        index: number;
        element: React.ReactNode;
      };

  const secondaryEntries: NavEntry[] = [];
  let nextIndex = 1;

  if (SITE_CONFIG.github.status !== 'hidden') {
    const githubIndex = nextIndex++;
    secondaryEntries.push({
      key: 'github',
      kind: 'github',
      index: githubIndex,
      element:
        SITE_CONFIG.github.status === 'available' && SITE_CONFIG.github.href ? (
          <a
            href={SITE_CONFIG.github.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerSound('tick')}
            onPointerEnter={handlePointerEnter('github')}
            onPointerLeave={handlePointerLeave('github')}
            onFocus={() => setFocusedItem('github')}
            onBlur={() =>
              setFocusedItem((prev) => (prev === 'github' ? null : prev))
            }
            aria-label={`Open ${SITE_CONFIG.name} GitHub profile in a new tab`}
            className="inline-flex min-h-[44px] items-center px-0.5 text-[#D4D4D8] transition-colors duration-150 hover:text-[#A6B8A0] sm:min-h-[32px] sm:px-0"
          >
            {SITE_CONFIG.github.label}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              onOpenPlaceholder({
                title: 'GitHub',
                label: '// INITIALIZATION PENDING',
                detail: 'This profile is not available yet.',
              });
            }}
            onPointerEnter={handlePointerEnter('github')}
            onPointerLeave={handlePointerLeave('github')}
            onFocus={() => setFocusedItem('github')}
            onBlur={() =>
              setFocusedItem((prev) => (prev === 'github' ? null : prev))
            }
            aria-label={`${SITE_CONFIG.github.label} (coming soon)`}
            className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#A6B8A0] sm:min-h-[32px] sm:px-0"
          >
            {SITE_CONFIG.github.label}
          </button>
        ),
    });
  }

  if (SITE_CONFIG.email.status !== 'hidden') {
    const emailIndex = nextIndex++;
    secondaryEntries.push({
      key: 'email',
      kind: 'email',
      index: emailIndex,
      element:
        SITE_CONFIG.email.status === 'available' ? (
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
        ) : (
          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              onOpenPlaceholder({
                title: 'Email',
                label: '// INITIALIZATION PENDING',
                detail: 'Direct email contact is not available yet.',
              });
            }}
            onPointerEnter={handlePointerEnter('email')}
            onPointerLeave={handlePointerLeave('email')}
            onFocus={() => setFocusedItem('email')}
            onBlur={() =>
              setFocusedItem((prev) => (prev === 'email' ? null : prev))
            }
            aria-label={`${SITE_CONFIG.email.label} (coming soon)`}
            className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#A6B8A0] sm:min-h-[32px] sm:px-0"
          >
            {SITE_CONFIG.email.label}
          </button>
        ),
    });
  }

  for (const channel of visibleChannels) {
    const channelIndex = nextIndex++;
    secondaryEntries.push({
      key: channel.id,
      kind: channel.id,
      index: channelIndex,
      element:
        channel.status === 'available' && channel.href ? (
          <a
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            onPointerEnter={handlePointerEnter(channel.id)}
            onPointerLeave={handlePointerLeave(channel.id)}
            onFocus={() => setFocusedItem(channel.id)}
            onBlur={() =>
              setFocusedItem((prev) => (prev === channel.id ? null : prev))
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
              setFocusedItem((prev) => (prev === channel.id ? null : prev))
            }
            aria-label={`${channel.label} (coming soon)`}
            className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#A6B8A0] sm:min-h-[32px] sm:px-0"
          >
            {channel.label}
          </button>
        ),
    });
  }

  return (
    <div className="space-y-2 pt-4 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        className="flex flex-wrap items-center gap-x-1.5 gap-y-2 font-mono text-[11.5px] uppercase tracking-[0.06em] min-[360px]:gap-x-2.5 min-[360px]:text-[12px] min-[360px]:tracking-[0.08em] sm:gap-x-3 sm:text-[13px]"
      >
        <span className="relative inline-flex items-center">
          <SteamIcon
            kind="index"
            index={0}
            active={isItemActive('index')}
            pageVisible={pageVisible}
          />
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

        {secondaryEntries.map((entry) => (
          <span
            key={entry.key}
            className="inline-flex items-center gap-1.5 min-[360px]:gap-2.5 sm:gap-3"
          >
            <span aria-hidden="true" className="select-none text-[#A1A1AA]/60">
              ·
            </span>
            <span className="relative inline-flex items-center">
              <SteamIcon
                kind={entry.kind}
                index={entry.index}
                active={isItemActive(entry.kind)}
                pageVisible={pageVisible}
              />
              {entry.element}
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
