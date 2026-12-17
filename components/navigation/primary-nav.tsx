'use client';

import { useCallback, useState } from 'react';
import { SITE_CONFIG, type ProfileChannel } from '@/lib/site-config';
import { copyTextToClipboard } from '@/lib/clipboard';
import { useTimeout } from '@/hooks/use-timeout';
import { useSound } from '@/components/shared/sound-provider';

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
  const resetTimer = useTimeout();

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
    <div className="space-y-2">
      <nav
        aria-label="Primary navigation"
        className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[11.5px] uppercase tracking-[0.06em] min-[360px]:gap-x-2.5 min-[360px]:text-[12px] min-[360px]:tracking-[0.08em] sm:gap-x-3 sm:text-[13px]"
      >
        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            onOpenPalette();
          }}
          aria-label="Open project and command index"
          className="inline-flex min-h-[44px] cursor-pointer items-center border-b border-[#A6B8A0]/70 px-0.5 text-[#A6B8A0] transition-colors duration-150 hover:border-[#F4F4F5] hover:text-[#F4F4F5] sm:min-h-[32px] sm:px-0"
        >
          [ INDEX ]
        </button>

        <span aria-hidden="true" className="select-none text-[#A1A1AA]/60">
          ·
        </span>

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label={
            copyState === 'copied'
              ? `Copied email address ${SITE_CONFIG.email.address}`
              : `Copy email address ${SITE_CONFIG.email.address}`
          }
          className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 text-[#D4D4D8] transition-colors duration-150 hover:text-[#F4F4F5] sm:min-h-[32px] sm:px-0"
        >
          {copyState === 'copied' ? (
            <span className="text-[#A6B8A0]">COPIED ✓</span>
          ) : (
            SITE_CONFIG.email.label
          )}
        </button>

        {visibleChannels.map((channel) => (
          <span
            key={channel.id}
            className="inline-flex items-center gap-1.5 min-[360px]:gap-2.5 sm:gap-3"
          >
            <span aria-hidden="true" className="select-none text-[#A1A1AA]/60">
              ·
            </span>
            {channel.status === 'available' && channel.href ? (
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center px-0.5 text-[#D4D4D8] transition-colors duration-150 hover:text-[#F4F4F5] sm:min-h-[32px] sm:px-0"
              >
                {channel.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleChannelClick(channel)}
                aria-label={`${channel.label} (coming soon)`}
                className="inline-flex min-h-[44px] cursor-pointer items-center px-0.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] sm:min-h-[32px] sm:px-0"
              >
                {channel.label}
              </button>
            )}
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
