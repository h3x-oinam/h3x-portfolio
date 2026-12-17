'use client';

import { useEffect, useState } from 'react';
import {
  GameController,
  GlobeHemisphereEast,
  MapPin,
  SpeakerHigh,
  SpeakerSlash,
  SunDim,
} from '@phosphor-icons/react';
import { PROFILE } from '@/lib/portfolio-data';
import { formatIstTime, formatViewportReadout } from '@/lib/portfolio-utils';
import { useSound } from './sound-provider';

export function TelemetryFooter() {
  const { soundEnabled, toggleSound } = useSound();
  const [istTime, setIstTime] = useState<string | null>(null);
  const [viewportLabel, setViewportLabel] = useState<string | null>(null);

  useEffect(() => {
    const updateClock = () => {
      setIstTime(formatIstTime(new Date()));
    };

    const updateViewport = () => {
      setViewportLabel(
        formatViewportReadout(
          window.innerWidth,
          window.innerHeight,
          window.devicePixelRatio || 1
        )
      );
    };

    updateClock();
    updateViewport();

    const clockInterval = window.setInterval(updateClock, 15_000);
    window.addEventListener('resize', updateViewport, { passive: true });

    return () => {
      window.clearInterval(clockInterval);
      window.removeEventListener('resize', updateViewport);
    };
  }, []);

  return (
    <footer className="border-t border-white/[0.08] pt-4">
      <div className="grid grid-cols-1 gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#71717A] sm:grid-cols-2">
        <div className="space-y-2">
          <p className="flex items-center gap-2 whitespace-nowrap">
            <GlobeHemisphereEast
              size={13}
              weight="light"
              className="shrink-0 text-[#71717A]"
              aria-hidden="true"
            />
            <span>{PROFILE.locationLabel}</span>
          </p>
          <p className="flex items-center gap-2 whitespace-nowrap">
            <GameController
              size={13}
              weight="light"
              className="shrink-0 text-[#71717A]"
              aria-hidden="true"
            />
            <span>{PROFILE.gameStatus}</span>
          </p>
        </div>

        <div className="space-y-2 sm:justify-self-end">
          <p className="flex items-center gap-2 whitespace-nowrap tabular-nums">
            <SunDim
              size={13}
              weight="light"
              className="shrink-0 text-[#71717A]"
              aria-hidden="true"
            />
            <span data-testid="ist-clock">{istTime ?? '--:-- IST'}</span>
            <span aria-hidden="true" className="text-[#52525B]">
              ·
            </span>
            <span>{PROFILE.temperature}</span>
          </p>
          <p className="flex items-center gap-2 whitespace-nowrap tabular-nums">
            <MapPin
              size={13}
              weight="light"
              className="shrink-0 text-[#71717A]"
              aria-hidden="true"
            />
            <span>{PROFILE.coordinates}</span>
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/[0.06] pt-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
          <span>
            {PROFILE.copyright} · {PROFILE.revision}
          </span>
          {viewportLabel ? (
            <>
              <span aria-hidden="true">·</span>
              <span data-testid="viewport-readout" className="normal-case">
                {viewportLabel}
              </span>
            </>
          ) : null}
        </div>

        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          aria-label={
            soundEnabled
              ? 'Mute interface sound effects'
              : 'Enable interface sound effects'
          }
          title={soundEnabled ? 'Sound effects on' : 'Sound effects muted'}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#71717A] transition-colors hover:bg-[#121215] hover:text-[#F4F4F5] focus-visible:text-[#F4F4F5]"
        >
          {soundEnabled ? (
            <SpeakerHigh size={14} weight="light" aria-hidden="true" />
          ) : (
            <SpeakerSlash size={14} weight="light" aria-hidden="true" />
          )}
        </button>
      </div>
    </footer>
  );
}
