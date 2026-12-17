'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ExperimentDemoProps } from '@/components/experiments/experiment-stage';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { useSimulationPlayer } from '@/hooks/use-simulation-player';
import { gsap, MotionPathPlugin, useGSAP } from '@/lib/lab/gsap-setup';
import { LAB_STATE_META, LAB_TIMING } from '@/lib/lab/lab-tokens';
import { formatSimTime } from '@/lib/lab/simulation-engine';
import {
  SWARM_EDGES,
  SWARM_NODES,
  SWARM_SCENARIOS,
  type SwarmNodeId,
  type SwarmScenarioId,
} from '@/lib/lab/swarm-scenarios';
import { LabShell } from '@/components/experiments/lab/lab-shell';
import { useSound } from '@/components/shared/sound-provider';

export default function SwarmOrchestrator({
  project,
  onClose,
}: ExperimentDemoProps) {
  const { triggerSound } = useSound();
  const reducedMotion = useReducedMotionSafe();
  const markerUid = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const packetRefs = useRef<Record<string, SVGGElement | null>>({});
  const packetTweensRef = useRef<Record<string, gsap.core.Tween>>({});

  const [scenarioId, setScenarioId] = useState<SwarmScenarioId>('parallel');
  const [selectedNodeId, setSelectedNodeId] =
    useState<SwarmNodeId>('coordinator');
  const [inspectorTab, setInspectorTab] = useState<'node' | 'board'>('node');

  const scenario =
    SWARM_SCENARIOS.find((item) => item.id === scenarioId) ?? SWARM_SCENARIOS[0];

  const player = useSimulationPlayer({
    scenario,
    autoPlay: true,
    reducedMotion,
  });

  const { snapshot, subscribeFrame } = player;

  // Assemble SVG connectors via GSAP DrawSVG and prebuild reusable MotionPath tweens
  useGSAP(
    () => {
      for (const key of Object.keys(packetTweensRef.current)) {
        packetTweensRef.current[key]?.kill();
      }
      packetTweensRef.current = {};

      if (!reducedMotion) {
        gsap.fromTo(
          '.swarm-edge-base',
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: LAB_TIMING.graphAssemblySec,
            stagger: 0.04,
            ease: 'power2.out',
          }
        );
      } else {
        gsap.set('.swarm-edge-base', { drawSVG: '100%' });
      }

      // Guard against headless edge cases where plugin isn't needed under reduced motion
      void MotionPathPlugin;
      for (const edge of SWARM_EDGES) {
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

  // Sync 60fps packet progress cleanly with zero React state updates per frame
  useEffect(() => {
    return subscribeFrame(({ timeMs }) => {
      const durationMs = Math.max(1, scenario.durationMs);
      const activeByEdge = new Map<string, { progress: number; color: string }>();

      if (!reducedMotion && timeMs < durationMs) {
        for (const ev of scenario.events) {
          if (!ev.edgeId) continue;
          const evDuration = Math.max(1, ev.durationMs);
          if (ev.atMs <= timeMs && timeMs < ev.atMs + evDuration) {
            const rawProgress = (timeMs - ev.atMs) / evDuration;
            activeByEdge.set(ev.edgeId, {
              progress: Math.max(0, Math.min(1, rawProgress)),
              color: LAB_STATE_META[ev.resultingState].color,
            });
          }
        }
      }

      for (const edge of SWARM_EDGES) {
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

  const activeNode = snapshot.state.nodes[selectedNodeId];
  const activeNodeMeta =
    SWARM_NODES.find((node) => node.id === selectedNodeId) ?? SWARM_NODES[0];
  const activeNodeStateMeta = LAB_STATE_META[activeNode.state];

  const nodeHistory = snapshot.reachedEvents.filter(
    (ev) => ev.source === selectedNodeId || ev.destination === selectedNodeId
  );

  const visibleNodes = SWARM_NODES.filter(
    (node) => scenario.id === 'recovery' || node.id !== 'monitor'
  );

  const stage = (
    <div ref={stageRef} className="space-y-3">
      {/* Stage Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#A1A1AA]">
        <span>TOPOLOGY: 720x300 VECTOR GRAPH</span>
        {snapshot.state.activeShards.length > 0 ? (
          <span className="text-[#A6B8A0]">
            SHARDS: {snapshot.state.activeShards.join(' | ')}
          </span>
        ) : (
          <span>CLICK NODE TO INSPECT STATE &amp; MESSAGES</span>
        )}
      </div>

      {/* Desktop Graph (720x300 coordinate system) */}
      <div className="relative hidden aspect-[720/300] w-full overflow-hidden border border-[#27272A] bg-[#09090B] md:block">
        {/* Corner precision alignment ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 h-2 w-2 border-t border-l border-[#3F3F46]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 h-2 w-2 border-t border-r border-[#3F3F46]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-b border-l border-[#3F3F46]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-2 h-2 w-2 border-r border-b border-[#3F3F46]"
        />

        {/* SVG Vector Connector Layer */}
        <svg
          viewBox="0 0 720 300"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          <defs>
            <filter id={`${markerUid}-packet-glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {SWARM_EDGES.map((edge) => {
            if (edge.kind === 'recovery' && scenario.id !== 'recovery') {
              return null;
            }
            const edgeState = snapshot.state.activeEdgeStates[edge.id];
            const isSelectedEdge =
              edge.from === selectedNodeId || edge.to === selectedNodeId;
            const strokeColor = edgeState
              ? LAB_STATE_META[edgeState].color
              : isSelectedEdge
                ? '#3F3F46'
                : '#27272A';

            return (
              <g key={edge.id}>
                <path
                  ref={(el) => {
                    pathRefs.current[edge.id] = el;
                  }}
                  id={`swarm-path-${edge.id}`}
                  d={edge.d}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={edgeState ? 1.5 : 1}
                  strokeOpacity={edgeState ? 0.88 : isSelectedEdge ? 0.9 : 0.72}
                  strokeDasharray={edge.kind === 'recovery' ? '4 4' : undefined}
                  className="swarm-edge-base transition-colors duration-200"
                />

                {/* Kinetic Packet driven at 60fps by MotionPathPlugin */}
                <g
                  ref={(el) => {
                    packetRefs.current[edge.id] = el;
                  }}
                  data-packet-edge={edge.id}
                  style={{ opacity: 0, color: '#91B8D6' }}
                  filter={`url(#${markerUid}-packet-glow)`}
                >
                  <circle r="4" fill="currentColor" />
                  <circle r="1.6" fill="#F4F4F5" />
                </g>
              </g>
            );
          })}
        </svg>

        {/* Semantic Interactive HTML Nodes anchored in graph coordinates */}
        {visibleNodes.map((meta) => {
          const runtime = snapshot.state.nodes[meta.id];
          const stateMeta = LAB_STATE_META[runtime.state];
          const isSelected = selectedNodeId === meta.id;

          return (
            <button
              key={meta.id}
              type="button"
              data-testid={`swarm-node-${meta.id}`}
              data-node-state={runtime.state}
              aria-pressed={isSelected}
              onClick={() => {
                triggerSound('tick');
                setSelectedNodeId(meta.id);
                setInspectorTab('node');
              }}
              style={{
                left: `${(meta.x / 720) * 100}%`,
                top: `${(meta.y / 300) * 100}%`,
                borderColor: isSelected
                  ? '#A6B8A0'
                  : runtime.state === 'idle'
                    ? '#27272A'
                    : stateMeta.color,
              }}
              className="group absolute z-20 flex w-[138px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col border bg-[#111113] text-left transition-colors duration-150 lg:w-[148px]"
            >
              {/* Left 2px semantic status indicator strip */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: stateMeta.color }}
                className="absolute inset-y-0 left-0 w-[2px]"
              />

              <div className="flex items-center justify-between gap-1 px-2.5 pt-1.5 pb-1 pl-3">
                <span className="truncate text-[10px] font-medium tracking-[0.06em] text-[#F4F4F5]">
                  {meta.label}
                </span>
                <span
                  style={{ color: stateMeta.color }}
                  className="shrink-0 text-[10px]"
                  aria-label={stateMeta.label}
                >
                  {stateMeta.symbol}
                </span>
              </div>

              <div className="flex items-center justify-between gap-1 border-t border-[#27272A] px-2.5 py-1 pl-3 text-[9px] text-[#A1A1AA]">
                <span className="truncate">{runtime.workspace}</span>
                <span
                  style={{ color: stateMeta.color }}
                  className="shrink-0 uppercase tracking-[0.05em]"
                >
                  {stateMeta.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile / Narrow Vertical Flow Reflow (<md) */}
      <div className="space-y-2 md:hidden" data-testid="swarm-mobile-flow">
        {visibleNodes.map((meta, idx) => {
          const runtime = snapshot.state.nodes[meta.id];
          const stateMeta = LAB_STATE_META[runtime.state];
          const isSelected = selectedNodeId === meta.id;

          return (
            <div key={meta.id} className="space-y-1.5">
              <button
                type="button"
                aria-pressed={isSelected}
                data-mobile-node-state={runtime.state}
                onClick={() => {
                  triggerSound('tick');
                  setSelectedNodeId(meta.id);
                  setInspectorTab('node');
                }}
                style={{
                  borderColor: isSelected ? '#A6B8A0' : stateMeta.color,
                }}
                className="relative flex w-full cursor-pointer items-center justify-between border bg-[#111113] px-3 py-2.5 pl-4 text-left"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: stateMeta.color }}
                  className="absolute inset-y-0 left-0 w-[2px]"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-[0.06em] text-[#F4F4F5]">
                    {meta.label}{' '}
                    <span className="text-[#A1A1AA]">({meta.roleTitle})</span>
                  </p>
                  <p className="truncate text-[10px] text-[#A1A1AA]">
                    {runtime.workspace} · {runtime.task}
                  </p>
                </div>
                <span
                  style={{ color: stateMeta.color }}
                  className="ml-2 shrink-0 text-[10px] uppercase tracking-[0.06em]"
                >
                  {stateMeta.symbol} {stateMeta.label}
                </span>
              </button>
              {idx < visibleNodes.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="flex justify-center text-[10px] text-[#3F3F46]"
                >
                  ↓
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* State Legend Bar (non-color symbols + semantic colors) */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[9.5px] uppercase tracking-[0.08em] text-[#A1A1AA]">
        {(
          ['idle', 'running', 'completed', 'stalled', 'recovering'] as const
        ).map((key) => {
          const item = LAB_STATE_META[key];
          return (
            <span key={key} className="inline-flex items-center gap-1.5">
              <span style={{ color: item.color }} aria-hidden="true">
                {item.symbol}
              </span>
              <span>{item.label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );

  const inspector = (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-3">
        {/* Inspector Sub-Tabs: Node vs Shared Board */}
        <div className="flex items-center justify-between border-b border-[#27272A] pb-2 text-[10.5px] uppercase tracking-[0.08em]">
          <div className="flex gap-4">
            <button
              type="button"
              aria-pressed={inspectorTab === 'node'}
              onClick={() => {
                triggerSound('tick');
                setInspectorTab('node');
              }}
              className={`cursor-pointer ${
                inspectorTab === 'node'
                  ? 'text-[#A6B8A0]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              NODE INSPECTOR
            </button>
            <button
              type="button"
              aria-pressed={inspectorTab === 'board'}
              onClick={() => {
                triggerSound('tick');
                setInspectorTab('board');
              }}
              className={`cursor-pointer ${
                inspectorTab === 'board'
                  ? 'text-[#A6B8A0]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              BOARD FEED ({snapshot.state.boardMessages.length})
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {inspectorTab === 'node' ? (
            <motion.div
              key={`node-${selectedNodeId}`}
              data-testid="swarm-node-inspector"
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : LAB_TIMING.inspectorFadeSec }}
              className="space-y-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-[12px] font-medium text-[#F4F4F5]">
                    @{activeNodeMeta.id}
                  </p>
                  <p className="text-[10.5px] text-[#A1A1AA]">
                    Role: {activeNodeMeta.roleTitle}
                  </p>
                </div>
                <span
                  style={{
                    color: activeNodeStateMeta.color,
                    backgroundColor: activeNodeStateMeta.bgTint,
                    borderColor: activeNodeStateMeta.color,
                  }}
                  className="border px-2 py-0.5 text-[10px] uppercase tracking-[0.06em]"
                >
                  {activeNodeStateMeta.symbol} {activeNodeStateMeta.label}
                </span>
              </div>

              <dl className="divide-y divide-[#27272A] border-y border-[#27272A] text-[11px]">
                <div className="flex items-baseline justify-between gap-3 py-2">
                  <dt className="text-[#A1A1AA]">WORKSPACE</dt>
                  <dd className="text-[#D4D4D8]">{activeNode.workspace}</dd>
                </div>
                <div className="space-y-1 py-2">
                  <dt className="text-[#A1A1AA]">ASSIGNED TASK</dt>
                  <dd className="font-sans text-[12.5px] leading-[1.5] text-[#F4F4F5]">
                    {activeNode.task}
                  </dd>
                </div>
              </dl>

              <div className="space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA]">
                  RECENT NODE EVENTS ({nodeHistory.length})
                </p>
                {nodeHistory.length === 0 ? (
                  <p className="text-[11px] text-[#A1A1AA]">
                    No events dispatched for @{selectedNodeId} yet.
                  </p>
                ) : (
                  <ul className="max-h-36 space-y-1.5 overflow-y-auto text-[10.5px]">
                    {nodeHistory.map((ev) => (
                      <li
                        key={ev.id}
                        className="border-l border-[#27272A] pl-2.5 text-[#D4D4D8]"
                      >
                        <span className="mr-1.5 text-[#A1A1AA] tabular-nums">
                          {formatSimTime(ev.atMs)}
                        </span>
                        {ev.summary}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="board-feed"
              data-testid="swarm-board-feed"
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : LAB_TIMING.inspectorFadeSec }}
              className="space-y-2"
            >
              {snapshot.state.boardMessages.length === 0 ? (
                <p className="text-[11px] text-[#A1A1AA]">
                  Shared @mention board is empty at 00:00.00.
                </p>
              ) : (
                <ul className="max-h-60 space-y-2 overflow-y-auto text-[11px]">
                  {snapshot.state.boardMessages.map((msg) => {
                    const meta = LAB_STATE_META[msg.state];
                    return (
                      <li key={msg.id}>
                        <button
                          type="button"
                          onClick={() => {
                            triggerSound('tick');
                            setSelectedNodeId(msg.from);
                            setInspectorTab('node');
                          }}
                          className="w-full cursor-pointer border border-[#27272A] bg-[#09090B] px-2.5 py-2 text-left transition-colors hover:border-[#A6B8A0]"
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span style={{ color: meta.color }}>
                              @{msg.from} -&gt; @{msg.to}
                            </span>
                            <span className="text-[#A1A1AA] tabular-nums">
                              {formatSimTime(msg.atMs)}
                            </span>
                          </div>
                          <p className="mt-1 font-sans text-[12px] text-[#D4D4D8]">
                            {msg.text}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <LabShell
      project={project}
      scenarios={SWARM_SCENARIOS}
      activeScenarioId={scenarioId}
      onSelectScenario={(id) => setScenarioId(id as SwarmScenarioId)}
      scenario={scenario}
      player={player}
      stage={stage}
      inspector={inspector}
      onClose={onClose}
      reducedMotion={reducedMotion}
      stageMeta={`ACTIVE NODES: ${visibleNodes.length}`}
    />
  );
}
