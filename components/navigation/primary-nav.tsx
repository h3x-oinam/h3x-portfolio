'use client';

import { type PointerEvent, useState } from 'react';
import { SteamIcon } from '@/components/motion/steam-icon';
import { useSound } from '@/components/shared/sound-provider';
import { usePageVisible } from '@/hooks/use-page-visible';
import { type ProfileChannel, SITE_CONFIG } from '@/lib/site-config';
import type { NavIconKind } from './navigation-icon';

export type CopyState = 'idle' | 'copied' | 'failed';

interface PrimaryNavProps {
  emailCopyStatus: CopyState;
  onCopyEmail: () => void;
  onOpenPalette: () => void;
  onOpenPlaceholder: (payload: {
    title: string;
    label: string;
    detail: string;
  }) => void;
}

export function PrimaryNav({
  emailCopyStatus,
  onCopyEmail,
  onOpenPalette,
  onOpenPlaceholder,
}: PrimaryNavProps) {
  const { triggerSound } = useSound();
  const [hoveredItem, setHoveredItem] = useState<NavIconKind | null>(null);
  const [focusedItem, setFocusedItem] = useState<NavIconKind | null>(null);
  const pageVisible = usePageVisible();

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

  type NavEntry = {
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
            className="inline-flex min-h-[44px] items-center px-0.5 font-medium text-fg-secondary transition-colors duration-150 hover:text-accent-syntax sm:min-h-[32px] sm:px-0"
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
            className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 font-medium text-fg-muted transition-colors duration-150 hover:text-accent-syntax sm:min-h-[32px] sm:px-0"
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
            onClick={onCopyEmail}
            onPointerEnter={handlePointerEnter('email')}
            onPointerLeave={handlePointerLeave('email')}
            onFocus={() => setFocusedItem('email')}
            onBlur={() =>
              setFocusedItem((prev) => (prev === 'email' ? null : prev))
            }
            aria-label={
              emailCopyStatus === 'copied'
                ? `Copied email address ${SITE_CONFIG.email.address}`
                : `Copy email address ${SITE_CONFIG.email.address}`
            }
            className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 font-medium text-fg-secondary transition-colors duration-150 hover:text-accent-syntax sm:min-h-[32px] sm:px-0"
          >
            {emailCopyStatus === 'copied' ? (
              <span className="text-accent-syntax">COPIED ✓</span>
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
            className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 font-medium text-fg-muted transition-colors duration-150 hover:text-accent-syntax sm:min-h-[32px] sm:px-0"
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
            className="inline-flex min-h-[44px] items-center px-0.5 font-medium text-fg-secondary transition-colors duration-150 hover:text-accent-syntax sm:min-h-[32px] sm:px-0"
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
            className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 font-medium text-fg-muted transition-colors duration-150 hover:text-accent-syntax sm:min-h-[32px] sm:px-0"
          >
            {channel.label}
          </button>
        ),
    });
  }

  return (
    <div className="space-y-1.5 pt-2 sm:space-y-2 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 font-mono text-[12px] uppercase tracking-[0.04em] min-[390px]:gap-x-3.5 min-[390px]:text-[12.5px] sm:justify-start sm:gap-x-3 sm:gap-y-2 sm:text-[13px] sm:tracking-[0.08em]"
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
            className="group inline-flex min-h-[44px] cursor-pointer items-center px-0.5 font-medium text-accent-syntax transition-colors duration-150 hover:text-fg-primary sm:min-h-[32px] sm:px-0"
          >
            <span className="border-b border-accent-syntax/70 pb-0.5 transition-colors duration-150 group-hover:border-fg-primary">
              [ INDEX ]
            </span>
          </button>
        </span>

        {secondaryEntries.map((entry) => (
          <span
            key={entry.key}
            className="inline-flex items-center gap-1.5 min-[360px]:gap-2.5 sm:gap-3"
          >
            <span
              aria-hidden="true"
              className="hidden select-none text-fg-muted/60 sm:inline"
            >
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

      <div aria-live="polite" className="min-h-0 sm:min-h-[18px]">
        {emailCopyStatus === 'copied' ? (
          <p
            role="status"
            className="font-mono text-[11px] tracking-[0.04em] text-accent-syntax"
          >
            ✓ Email copied to clipboard ({SITE_CONFIG.email.address})
          </p>
        ) : null}
        {emailCopyStatus === 'failed' ? (
          <p
            role="alert"
            className="font-mono text-[11px] tracking-[0.04em] text-fg-secondary"
          >
            Clipboard unavailable. Copy manually:{' '}
            <a
              href={`mailto:${SITE_CONFIG.email.address}`}
              className="text-accent-syntax underline underline-offset-4"
            >
              {SITE_CONFIG.email.address}
            </a>
          </p>
        ) : null}
      </div>
    </div>
  );
}
