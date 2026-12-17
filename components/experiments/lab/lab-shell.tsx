'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowCounterClockwise,
  ArrowUpRight,
  CaretDown,
  CaretRight,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from '@phosphor-icons/react';
import type { PortfolioProject } from '@/lib/portfolio-data';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';
import { LAB_STATE_META } from '@/lib/lab/lab-tokens';
import {
  formatSimTime,
  type SimScenario,
} from '@/lib/lab/simulation-engine';
import type { SimulationPlayer } from '@/hooks/use-simulation-player';
import { useSound } from '@/components/shared/sound-provider';

interface ScenarioOption {
  id: string;
  label: string;
  shortDesc?: string;
}

interface LabShellProps<TState, TPayload> {
  project: PortfolioProject;
  scenarios: readonly ScenarioOption[];
  activeScenarioId: string;
  onSelectScenario: (id: string) => void;
  scenario: SimScenario<TState, TPayload>;
  player: SimulationPlayer<TState, TPayload>;
  stage: ReactNode;
  inspector: ReactNode;
  onClose?: () => void;
  reducedMotion?: boolean;
  stageMeta?: string;
  engineLabel?: string;
}

export function LabShell<TState, TPayload>({
  project,
  scenarios,
  activeScenarioId,
  onSelectScenario,
  scenario,
  player,
  stage,
  inspector,
  onClose,
  reducedMotion = false,
  stageMeta,
  engineLabel = 'GSAP + DETERMINISTIC ENGINE',
}: LabShellProps<TState, TPayload>) {
  const { triggerSound } = useSound();
  const [traceOpen, setTraceOpen] = useState(false);
  const tabGroupId = useId();
  const traceListId = useId();

  const rangeRef = useRef<HTMLInputElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);

  const { snapshot, playbackStatus, speed, subscribeFrame } = player;

  // Keep scrubber bar, native range thumb, and clock synced at 60fps with zero React re-renders
  useEffect(() => {
    return subscribeFrame(({ timeMs, durationMs }) => {
      const ratio = durationMs > 0 ? Math.max(0, Math.min(1, timeMs / durationMs)) : 0;
      if (rangeRef.current) {
        rangeRef.current.value = String(Math.round(timeMs));
      }
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (clockRef.current) {
        clockRef.current.textContent = `${formatSimTime(timeMs)} / ${formatSimTime(
          durationMs
        )}`;
      }
    });
  }, [subscribeFrame]);

  const latestEvent = snapshot.latestEvent;
  const latestMeta = latestEvent
    ? LAB_STATE_META[latestEvent.resultingState]
    : LAB_STATE_META.idle;

  return (
    <div
      data-testid="lab-shell"
      data-lab-project={project.id}
      data-playback-status={playbackStatus}
      className="flex max-h-[89dvh] flex-col overflow-hidden bg-[#09090B] font-mono text-[#F4F4F5]"
    >
      {/* 1. Compact CLI Header */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#27272A] bg-[#111113] px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[10.5px] uppercase tracking-[0.12em] text-[#A6B8A0]">
            ./experiments/{project.slug}
          </span>
          <h1
            id={`project-title-${project.id}`}
            className="truncate text-[13px] font-medium uppercase tracking-[0.08em] text-[#F4F4F5] sm:text-[14px]"
          >
            {project.title}
          </h1>
          <span className="border border-[#27272A] bg-[#09090B] px-1.5 py-0.5 text-[9.5px] uppercase tracking-[0.1em] text-[#A1A1AA]">
            LOCAL SIMULATION
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {stageMeta ? (
            <span className="hidden text-[10px] tracking-[0.06em] text-[#A1A1AA] md:inline">
              {stageMeta}
            </span>
          ) : null}
          {onClose ? (
            <button
              type="button"
              onClick={() => {
                triggerSound('tick');
                onClose();
              }}
              aria-label={`Close ${project.title} lab`}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#27272A] bg-[#09090B] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
            >
              <X size={14} weight="light" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </header>

      {/* 2. Scenario & Playback Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#27272A] bg-[#111113] px-4 py-2 sm:px-5">
        <div
          role="tablist"
          aria-label="Simulation scenarios"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
        >
          {scenarios.map((item) => {
            const active = item.id === activeScenarioId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  triggerSound('tick');
                  onSelectScenario(item.id);
                }}
                className={`relative min-h-[34px] cursor-pointer px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  active
                    ? 'text-[#F4F4F5]'
                    : 'text-[#A1A1AA] hover:text-[#D4D4D8]'
                }`}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId={`lab-scenario-indicator-${tabGroupId}`}
                    transition={{
                      duration: reducedMotion ? 0 : MOTION_DURATION.standard,
                      ease: MOTION_EASE.primary,
                    }}
                    className="absolute inset-x-1 -bottom-[1px] h-[1.5px] bg-[#A6B8A0]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Simulation playback controls"
          className="flex flex-wrap items-center gap-1.5 text-[10.5px]"
        >
          <button
            type="button"
            onClick={() => {
              triggerSound('pop');
              player.togglePlay();
            }}
            aria-label={playbackStatus === 'playing' ? 'Pause simulation' : 'Play simulation'}
            className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 border border-[#A6B8A0]/70 bg-[#09090B] px-2.5 py-1 uppercase tracking-[0.06em] text-[#A6B8A0] transition-colors hover:border-[#F4F4F5] hover:text-[#F4F4F5]"
          >
            {playbackStatus === 'playing' ? (
              <>
                <Pause size={12} weight="fill" aria-hidden="true" />
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play size={12} weight="fill" aria-hidden="true" />
                <span>{playbackStatus === 'completed' ? 'REPLAY' : 'PLAY'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              player.stepBackward();
            }}
            aria-label="Step backward one event"
            className="inline-flex min-h-[32px] cursor-pointer items-center justify-center border border-[#27272A] bg-[#09090B] px-2 py-1 text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
          >
            <SkipBack size={12} weight="light" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              player.stepForward();
            }}
            aria-label="Step forward one event"
            className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-[#27272A] bg-[#09090B] px-2 py-1 uppercase tracking-[0.06em] text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
          >
            <SkipForward size={12} weight="light" aria-hidden="true" />
            <span className="hidden sm:inline">STEP</span>
          </button>

          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              player.replay();
            }}
            aria-label="Replay scenario from start"
            className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-[#27272A] bg-[#09090B] px-2 py-1 uppercase tracking-[0.06em] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
          >
            <ArrowCounterClockwise size={12} weight="light" aria-hidden="true" />
            <span className="hidden sm:inline">REPLAY</span>
          </button>

          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              player.reset();
            }}
            className="inline-flex min-h-[32px] cursor-pointer items-center border border-[#27272A] bg-[#09090B] px-2 py-1 uppercase tracking-[0.06em] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
          >
            RESET
          </button>

          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              player.cycleSpeed();
            }}
            aria-label={`Playback speed ${speed}x`}
            className="inline-flex min-h-[32px] min-w-[44px] cursor-pointer items-center justify-center border border-[#27272A] bg-[#09090B] px-2 py-1 text-[#A1A1AA] tabular-nums transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
          >
            {speed}x
          </button>
        </div>
      </div>

      {/* Main Scrollable Content Region (Single scroll container — prevents nested traps) */}
      <div className="flex-1 overflow-y-auto">
        {/* 3 & 4. Two-Column Stage + Contextual Inspector on Desktop; Stacked on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_336px] xl:grid-cols-[minmax(0,1fr)_364px]">
          <section
            aria-label="Visualization stage"
            className="bg-[#0D0E10] p-3 sm:p-4 lg:p-5"
          >
            {stage}
          </section>

          <aside
            aria-label="Contextual inspector"
            className="border-t border-[#27272A] bg-[#111113] p-4 lg:border-t-0 lg:border-l"
          >
            {inspector}
          </aside>
        </div>

        {/* 5. Execution Timeline & Scrubber */}
        <div className="border-t border-[#27272A] bg-[#111113] px-4 py-2.5 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
            <div className="flex items-center gap-3">
              <span className="uppercase tracking-[0.08em] text-[#A1A1AA]">
                TIMELINE
              </span>
              <span
                ref={clockRef}
                data-testid="lab-timeline-clock"
                className="text-[#F4F4F5] tabular-nums"
              >
                {formatSimTime(snapshot.timeMs)} / {formatSimTime(snapshot.durationMs)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-[#A1A1AA] sm:inline">
                {scenario.shortDesc}
              </span>
              <span
                data-testid="lab-step-counter"
                className="text-[#A6B8A0] tabular-nums"
              >
                STEP {String(snapshot.stepIndex).padStart(2, '0')}/
                {String(snapshot.totalSteps).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="relative mt-2 flex items-center py-1">
            {/* Base track + smooth scaleX progress beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#27272A]"
            />
            <div
              ref={fillRef}
              aria-hidden="true"
              style={{
                transformOrigin: '0% 50%',
                transform: `scaleX(${snapshot.progress})`,
              }}
              className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#A6B8A0]"
            />

            {/* Event marker ticks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
            >
              {scenario.events.map((ev) => {
                const pct =
                  scenario.durationMs > 0
                    ? (ev.atMs / scenario.durationMs) * 100
                    : 0;
                const reached = snapshot.timeMs >= ev.atMs;
                return (
                  <span
                    key={ev.id}
                    style={{
                      left: `${pct}%`,
                      backgroundColor: reached
                        ? LAB_STATE_META[ev.resultingState].color
                        : '#3F3F46',
                    }}
                    className="absolute top-1/2 h-2 w-[2px] -translate-x-1/2 -translate-y-1/2"
                  />
                );
              })}
            </div>

            <input
              ref={rangeRef}
              type="range"
              min={0}
              max={scenario.durationMs}
              step={20}
              defaultValue={Math.round(snapshot.timeMs)}
              aria-label="Scrub simulation timeline"
              data-testid="lab-timeline-scrubber"
              onChange={(event) => {
                player.seek(Number(event.target.value));
              }}
              className="lab-scrubber relative z-10 h-4 w-full cursor-pointer appearance-none bg-transparent"
            />
          </div>
        </div>

        {/* 6. Expandable Event Trace */}
        <div className="border-t border-[#27272A] bg-[#09090B]">
          <button
            type="button"
            aria-expanded={traceOpen}
            aria-controls={traceListId}
            onClick={() => {
              triggerSound('tick');
              setTraceOpen((prev) => !prev);
            }}
            className="flex min-h-[38px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-2 text-left text-[11px] transition-colors hover:bg-[#111113] sm:px-5"
          >
            <span className="flex min-w-0 items-center gap-2">
              {traceOpen ? (
                <CaretDown size={12} className="shrink-0 text-[#A6B8A0]" aria-hidden="true" />
              ) : (
                <CaretRight size={12} className="shrink-0 text-[#A6B8A0]" aria-hidden="true" />
              )}
              <span
                style={{ color: latestMeta.color }}
                className="shrink-0 text-[10.5px]"
                aria-hidden="true"
              >
                {latestMeta.symbol}
              </span>
              <span
                data-testid="lab-latest-trace"
                className="truncate text-[#D4D4D8]"
              >
                {latestEvent
                  ? `[${formatSimTime(latestEvent.atMs)}] ${latestEvent.summary}`
                  : 'Ready. Press Play or scrub timeline to inspect events.'}
              </span>
            </span>

            <span className="shrink-0 text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA]">
              TRACE ({snapshot.stepIndex}/{snapshot.totalSteps})
            </span>
          </button>

          {traceOpen ? (
            <div
              id={traceListId}
              data-testid="lab-event-trace-list"
              className="max-h-36 overflow-y-auto border-t border-[#27272A] bg-[#09090B] px-4 py-2 sm:px-5"
            >
              {snapshot.reachedEvents.length === 0 ? (
                <p className="py-1 text-[11px] text-[#A1A1AA]">
                  No events reached at timestamp 00:00.00.
                </p>
              ) : (
                <ul className="divide-y divide-[#27272A]/70 text-[11px]">
                  {snapshot.reachedEvents.map((ev) => {
                    const meta = LAB_STATE_META[ev.resultingState];
                    return (
                      <li key={ev.id}>
                        <button
                          type="button"
                          onClick={() => {
                            triggerSound('tick');
                            player.seek(
                              Math.min(scenario.durationMs, ev.atMs + ev.durationMs)
                            );
                          }}
                          className="flex w-full cursor-pointer items-baseline justify-between gap-3 py-1.5 text-left transition-colors hover:bg-[#111113]"
                        >
                          <span className="flex min-w-0 items-baseline gap-2">
                            <span className="shrink-0 text-[#A1A1AA] tabular-nums">
                              {formatSimTime(ev.atMs)}
                            </span>
                            <span
                              style={{ color: meta.color }}
                              className="shrink-0"
                              aria-hidden="true"
                            >
                              {meta.symbol}
                            </span>
                            <span className="truncate text-[#D4D4D8]">
                              {ev.summary}
                            </span>
                          </span>
                          <span
                            style={{ color: meta.color }}
                            className="shrink-0 text-[9.5px] uppercase tracking-[0.08em]"
                          >
                            {meta.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* 7. Minimal Status Footer */}
      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#27272A] bg-[#111113] px-4 py-2 text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA] sm:px-5">
        <span>
          {project.stack.join(' · ')} · {engineLabel}
        </span>

        {project.liveUrlStatus === 'available' && project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
          >
            <span>LIVE URL</span>
            <ArrowUpRight size={12} weight="light" aria-hidden="true" />
          </a>
        ) : (
          <span>DETERMINISTIC FRONTEND SIMULATION · NO LIVE BACKEND</span>
        )}
      </footer>
    </div>
  );
}
