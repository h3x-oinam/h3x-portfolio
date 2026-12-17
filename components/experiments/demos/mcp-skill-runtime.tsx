'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ExperimentDemoProps } from '@/components/experiments/experiment-stage';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { useSimulationPlayer } from '@/hooks/use-simulation-player';
import { useTimeout } from '@/hooks/use-timeout';
import { copyTextToClipboard } from '@/lib/clipboard';
import { gsap, MotionPathPlugin, useGSAP } from '@/lib/lab/gsap-setup';
import { LAB_STATE_META, LAB_TIMING } from '@/lib/lab/lab-tokens';
import {
  MCP_EDGES,
  MCP_FIXTURES,
  MCP_SCENARIOS,
  MCP_STAGES,
  type McpScenarioId,
  type McpStageId,
} from '@/lib/lab/mcp-scenarios';
import { LabShell } from '@/components/experiments/lab/lab-shell';
import { useSound } from '@/components/shared/sound-provider';

export default function McpSkillRuntime({
  project,
  onClose,
}: ExperimentDemoProps) {
  const { triggerSound } = useSound();
  const reducedMotion = useReducedMotionSafe();
  const uid = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const packetRefs = useRef<Record<string, SVGGElement | null>>({});
  const packetTweensRef = useRef<Record<string, gsap.core.Tween>>({});

  const [scenarioId, setScenarioId] = useState<McpScenarioId>('ui.craft');
  const [selectedStageId, setSelectedStageId] = useState<McpStageId | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copyTimer = useTimeout();

  const scenario =
    MCP_SCENARIOS.find((item) => item.id === scenarioId) ?? MCP_SCENARIOS[0];
  const fixture = MCP_FIXTURES[scenarioId];

  const player = useSimulationPlayer({
    scenario,
    autoPlay: true,
    reducedMotion,
  });

  const { snapshot, subscribeFrame } = player;

  // Assemble S-circuit paths with DrawSVGPlugin & attach MotionPath packets
  useGSAP(
    () => {
      for (const key of Object.keys(packetTweensRef.current)) {
        packetTweensRef.current[key]?.kill();
      }
      packetTweensRef.current = {};

      if (!reducedMotion) {
        gsap.fromTo(
          '.mcp-circuit-edge',
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: LAB_TIMING.graphAssemblySec,
            stagger: 0.05,
            ease: 'power2.out',
          }
        );
      } else {
        gsap.set('.mcp-circuit-edge', { drawSVG: '100%' });
      }

      void MotionPathPlugin;
      for (const edge of MCP_EDGES) {
        const pathEl = pathRefs.current[edge.id];
        const packetEl = packetRefs.current[edge.id];
        if (!pathEl || !packetEl) continue;

        const tween = gsap.to(packetEl, {
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
          duration: 1,
          ease: 'none',
          paused: true,
        });
        packetTweensRef.current[edge.id] = tween;
      }
    },
    { scope: stageRef, dependencies: [scenario.id, reducedMotion] }
  );

  // Sync 60fps packet travel across S-circuit edges with zero per-frame React renders
  useEffect(() => {
    return subscribeFrame(({ timeMs }) => {
      const durationMs = Math.max(1, scenario.durationMs);
      const activeByEdge = new Map<string, { progress: number; color: string }>();

      if (!reducedMotion && timeMs < durationMs) {
        for (const ev of scenario.events) {
          if (!ev.edgeId) continue;
          const evDur = Math.max(1, ev.durationMs);
          if (ev.atMs <= timeMs && timeMs < ev.atMs + evDur) {
            activeByEdge.set(ev.edgeId, {
              progress: Math.max(0, Math.min(1, (timeMs - ev.atMs) / evDur)),
              color: LAB_STATE_META[ev.resultingState].color,
            });
          }
        }
      }

      for (const edge of MCP_EDGES) {
        const packetEl = packetRefs.current[edge.id];
        const tween = packetTweensRef.current[edge.id];
        if (!packetEl) continue;
        const active = activeByEdge.get(edge.id);
        if (active && tween) {
          tween.progress(active.progress);
          packetEl.style.opacity = '1';
          packetEl.style.color = active.color;
        } else {
          packetEl.style.opacity = '0';
        }
      }
    });
  }, [reducedMotion, scenario, subscribeFrame]);

  const focusedStageId = selectedStageId ?? snapshot.state.activeStageId;
  const focusedMeta =
    MCP_STAGES.find((s) => s.id === focusedStageId) ?? MCP_STAGES[0];
  const focusedState = snapshot.state.stageStates[focusedStageId];
  const focusedStateMeta = LAB_STATE_META[focusedState];

  const revealed = snapshot.state.revealedSections;
  const loadedPct = Math.round(
    (snapshot.state.loadedBytes / Math.max(1, fixture.fullCatalogSampleBytes)) *
      100
  );

  const handleCopyRpc = async () => {
    const ok = await copyTextToClipboard(
      `${fixture.rpcRequest}\n\n${fixture.rpcResponse}`
    );
    if (ok) {
      triggerSound('confirm');
      setCopyState('copied');
      copyTimer.schedule(() => setCopyState('idle'), 2000);
    } else {
      triggerSound('toggle');
      setCopyState('failed');
      copyTimer.schedule(() => setCopyState('idle'), 2600);
    }
  };

  const stage = (
    <div ref={stageRef} className="space-y-3">
      {/* Top status bar with real sample fixture byte measurement */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
        <span className="text-[#A1A1AA]">
          PROMPT: <span className="text-[#F4F4F5]">{fixture.prompt}</span>
        </span>
        <span
          data-testid="mcp-fixture-bytes"
          className="text-[#A6B8A0] tabular-nums"
        >
          FIXTURE LOADED: {snapshot.state.loadedBytes} B /{' '}
          {fixture.fullCatalogSampleBytes} B ({loadedPct}% OF SAMPLE CATALOG)
        </span>
      </div>

      {/* Desktop 8-node S-Circuit Visualization */}
      <div className="relative hidden aspect-[690/196] w-full overflow-hidden border border-[#27272A] bg-[#09090B] md:block">
        <svg
          viewBox="0 0 690 196"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          <defs>
            <filter id={`${uid}-mcp-glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {MCP_EDGES.map((edge) => {
            const fromDone =
              snapshot.state.stageStates[edge.from] === 'completed';
            const toState = snapshot.state.stageStates[edge.to];
            const activeColor =
              toState === 'running'
                ? LAB_STATE_META.running.color
                : fromDone && toState === 'completed'
                  ? LAB_STATE_META.completed.color
                  : '#27272A';

            return (
              <g key={edge.id}>
                <path
                  ref={(el) => {
                    pathRefs.current[edge.id] = el;
                  }}
                  d={edge.d}
                  fill="none"
                  stroke={activeColor}
                  strokeWidth={activeColor === '#27272A' ? 1 : 1.5}
                  strokeOpacity={activeColor === '#27272A' ? 0.8 : 0.9}
                  className="mcp-circuit-edge transition-colors duration-200"
                />
                <g
                  ref={(el) => {
                    packetRefs.current[edge.id] = el;
                  }}
                  data-packet-edge={edge.id}
                  style={{ opacity: 0, color: '#91B8D6' }}
                  filter={`url(#${uid}-mcp-glow)`}
                >
                  <circle r="3.8" fill="currentColor" />
                  <circle r="1.4" fill="#F4F4F5" />
                </g>
              </g>
            );
          })}
        </svg>

        {MCP_STAGES.map((stageItem) => {
          const st = snapshot.state.stageStates[stageItem.id];
          const stMeta = LAB_STATE_META[st];
          const isFocused = focusedStageId === stageItem.id;

          return (
            <button
              key={stageItem.id}
              type="button"
              data-testid={`mcp-stage-${stageItem.id}`}
              data-stage-state={st}
              aria-pressed={isFocused}
              onClick={() => {
                triggerSound('tick');
                setSelectedStageId(stageItem.id);
              }}
              style={{
                left: `${(stageItem.x / 690) * 100}%`,
                top: `${(stageItem.y / 196) * 100}%`,
                borderColor: isFocused
                  ? '#A6B8A0'
                  : st === 'idle'
                    ? '#27272A'
                    : stMeta.color,
              }}
              className="absolute z-20 flex w-[132px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col border bg-[#111113] text-left transition-colors duration-150 lg:w-[138px]"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: stMeta.color }}
                className="absolute inset-y-0 left-0 w-[2px]"
              />
              <div className="flex items-center justify-between gap-1 px-2 pt-1.5 pb-1 pl-2.5 text-[10px]">
                <span className="truncate font-medium tracking-[0.06em] text-[#F4F4F5]">
                  {stageItem.order} {stageItem.label}
                </span>
                <span style={{ color: stMeta.color }} aria-hidden="true">
                  {stMeta.symbol}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#27272A] px-2 py-0.5 pl-2.5 text-[9px] text-[#A1A1AA]">
                <span className="truncate">{stageItem.shortRole}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile 2-Column Compact Stage Grid (<md) */}
      <div className="grid grid-cols-2 gap-2 md:hidden">
        {MCP_STAGES.map((stageItem) => {
          const st = snapshot.state.stageStates[stageItem.id];
          const stMeta = LAB_STATE_META[st];
          const isFocused = focusedStageId === stageItem.id;
          return (
            <button
              key={stageItem.id}
              type="button"
              aria-pressed={isFocused}
              onClick={() => {
                triggerSound('tick');
                setSelectedStageId(stageItem.id);
              }}
              style={{ borderColor: isFocused ? '#A6B8A0' : stMeta.color }}
              className="relative flex cursor-pointer items-center justify-between border bg-[#111113] px-2.5 py-2 pl-3 text-left text-[10px]"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: stMeta.color }}
                className="absolute inset-y-0 left-0 w-[2px]"
              />
              <span className="truncate text-[#F4F4F5]">
                {stageItem.order} {stageItem.label}
              </span>
              <span style={{ color: stMeta.color }} aria-hidden="true">
                {stMeta.symbol}
              </span>
            </button>
          );
        })}
      </div>

      {/* Progressive Context Disclosure & Simulated RPC Output Panel */}
      <div
        data-testid="mcp-disclosure-panel"
        className="grid grid-cols-1 gap-2.5 border border-[#27272A] bg-[#09090B] p-3 sm:grid-cols-2"
      >
        <div className="space-y-2 border-b border-[#27272A] pb-2.5 sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em]">
            <span className="text-[#A6B8A0]">PROGRESSIVE SKILL &amp; SCHEMA</span>
            <span className="text-[#A1A1AA]">
              {revealed.schema ? 'LAZY BOUND' : revealed.skill ? 'DISCLOSED' : 'PENDING'}
            </span>
          </div>

          {revealed.skill ? (
            <pre className="whitespace-pre-wrap break-words text-[10px] leading-[1.55] text-[#D4D4D8]">
              {fixture.skillExcerpt}
            </pre>
          ) : (
            <p className="text-[10.5px] text-[#A1A1AA]">
              Waiting for stage 03 progressive disclosure...
            </p>
          )}

          {revealed.schema ? (
            <pre className="whitespace-pre-wrap break-words border-t border-[#27272A] pt-2 text-[10px] leading-[1.5] text-[#91B8D6]">
              {fixture.toolSchema}
            </pre>
          ) : null}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em]">
            <span className="text-[#91B8D6]">SIMULATED JSON-RPC</span>
            <span className="text-[#A1A1AA]">
              {revealed.validation
                ? 'VERIFIED'
                : revealed.response
                  ? 'MOCK RESPONSE'
                  : revealed.request
                    ? 'REQUEST SENT'
                    : 'IDLE'}
            </span>
          </div>

          {revealed.request ? (
            <div className="space-y-1.5 text-[10px] leading-[1.5]">
              <pre className="whitespace-pre-wrap break-all text-[#D4D4D8]">
                {fixture.rpcRequest}
              </pre>
              {revealed.response ? (
                <pre className="whitespace-pre-wrap break-all border-t border-[#27272A] pt-1.5 text-[#A6B8A0]">
                  {fixture.rpcResponse}
                </pre>
              ) : null}
            </div>
          ) : (
            <p className="text-[10.5px] text-[#A1A1AA]">
              Waiting for stage 06 simulated JSON-RPC request...
            </p>
          )}

          {revealed.validation ? (
            <div
              data-testid="mcp-local-validation"
              className="border-t border-[#27272A] pt-1.5 text-[10px]"
            >
              <p className="text-[#A6B8A0]">{fixture.localValidationLabel}</p>
              <p className="mt-0.5 font-sans text-[11.5px] leading-[1.45] text-[#D4D4D8]">
                {fixture.localValidationDetail}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );

  const inspector = (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#27272A] pb-2 text-[10.5px] uppercase tracking-[0.08em]">
          <span className="text-[#A6B8A0]">STAGE INSPECTOR</span>
          {selectedStageId ? (
            <button
              type="button"
              onClick={() => setSelectedStageId(null)}
              className="cursor-pointer text-[#A1A1AA] hover:text-[#F4F4F5]"
            >
              [ FOLLOW PLAYHEAD ]
            </button>
          ) : (
            <span className="text-[#A1A1AA]">AUTO-FOLLOW</span>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${scenarioId}-${focusedMeta.id}`}
            data-testid="mcp-stage-inspector"
            initial={reducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : LAB_TIMING.inspectorFadeSec }}
            className="space-y-3"
          >
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-[12px] font-medium text-[#F4F4F5]">
                  {focusedMeta.order} {focusedMeta.label}
                </p>
                <p className="text-[10.5px] text-[#A1A1AA]">
                  {focusedMeta.shortRole}
                </p>
              </div>
              <span
                style={{
                  color: focusedStateMeta.color,
                  backgroundColor: focusedStateMeta.bgTint,
                  borderColor: focusedStateMeta.color,
                }}
                className="border px-2 py-0.5 text-[10px] uppercase tracking-[0.06em]"
              >
                {focusedStateMeta.symbol} {focusedStateMeta.label}
              </span>
            </div>

            <dl className="divide-y divide-[#27272A] border-y border-[#27272A] text-[11px]">
              <div className="space-y-0.5 py-2">
                <dt className="text-[#A1A1AA]">SKILL FILE</dt>
                <dd className="break-all text-[#F4F4F5]">{fixture.skillPath}</dd>
              </div>
              <div className="space-y-0.5 py-2">
                <dt className="text-[#A1A1AA]">PLUGIN &amp; SERVER (SIMULATED)</dt>
                <dd className="text-[#A6B8A0]">
                  {fixture.pluginId}
                </dd>
                <dd className="text-[#D4D4D8]">{fixture.mcpServer}</dd>
              </div>
              <div className="space-y-0.5 py-2">
                <dt className="text-[#A1A1AA]">TOOL SCHEMA BINDING</dt>
                <dd className="text-[#91B8D6]">{fixture.toolName}</dd>
              </div>
              <div className="space-y-0.5 py-2">
                <dt className="text-[#A1A1AA]">SAMPLE CONTEXT COMPARISON</dt>
                <dd className="text-[#D4D4D8]">
                  Scoped fixture ({fixture.scopedLoadedBytes} B) vs full mock
                  catalog ({fixture.fullCatalogSampleBytes} B) calculated from
                  defined sample text.
                </dd>
              </div>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-[#27272A] pt-3 text-[10.5px]">
        <button
          type="button"
          onClick={handleCopyRpc}
          className="cursor-pointer text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
        >
          {copyState === 'copied'
            ? '[ RPC COPIED ✓ ]'
            : copyState === 'failed'
              ? '[ CLIPBOARD UNAVAILABLE ]'
              : '[ COPY RPC SAMPLE ]'}
        </button>
        <span className="text-[#A1A1AA]">STAGE {focusedMeta.order}/08</span>
      </div>
    </div>
  );

  return (
    <LabShell
      project={project}
      scenarios={MCP_SCENARIOS}
      activeScenarioId={scenarioId}
      onSelectScenario={(id) => {
        setSelectedStageId(null);
        setScenarioId(id as McpScenarioId);
      }}
      scenario={scenario}
      player={player}
      stage={stage}
      inspector={inspector}
      onClose={onClose}
      reducedMotion={reducedMotion}
      stageMeta={`TOOL: ${fixture.toolName}`}
    />
  );
}
