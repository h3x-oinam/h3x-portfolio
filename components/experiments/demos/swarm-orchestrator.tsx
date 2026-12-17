'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTimeout } from '@/hooks/use-timeout';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { useSound } from '@/components/shared/sound-provider';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';

type SwarmMode = 'parallel' | 'sharded' | 'recovery';
type AgentNodeId = 'coordinator' | 'architect' | 'builder' | 'verifier' | 'board';
type NodeState = 'idle' | 'active' | 'done' | 'stalled';

interface AgentMeta {
  id: AgentNodeId;
  label: string;
  workspace: string;
  x: number;
  y: number;
  summary: string;
}

const AGENTS: readonly AgentMeta[] = [
  {
    id: 'coordinator',
    label: 'COORDINATOR',
    workspace: 'inherit',
    x: 72,
    y: 84,
    summary: 'Posts scoped @mention briefs and lands verified work.',
  },
  {
    id: 'architect',
    label: 'ARCHITECT',
    workspace: 'share',
    x: 240,
    y: 30,
    summary: 'Audits tokens, contracts, and module boundaries.',
  },
  {
    id: 'builder',
    label: 'BUILDER',
    workspace: 'share',
    x: 240,
    y: 84,
    summary: 'Edits components inside an isolated git worktree.',
  },
  {
    id: 'verifier',
    label: 'VERIFIER',
    workspace: 'inherit',
    x: 240,
    y: 138,
    summary: 'Runs typecheck, lint, unit, and Chromium E2E checks.',
  },
  {
    id: 'board',
    label: 'BOARD',
    workspace: 'shared',
    x: 408,
    y: 84,
    summary: 'Public message log coordinating handoffs and merges.',
  },
];

const EDGES: readonly { id: string; from: AgentNodeId; to: AgentNodeId; d: string }[] = [
  { id: 'c-a', from: 'coordinator', to: 'architect', d: 'M 72 84 C 138 84, 152 30, 240 30' },
  { id: 'c-b', from: 'coordinator', to: 'builder', d: 'M 72 84 L 240 84' },
  { id: 'c-v', from: 'coordinator', to: 'verifier', d: 'M 72 84 C 138 84, 152 138, 240 138' },
  { id: 'a-m', from: 'architect', to: 'board', d: 'M 240 30 C 328 30, 342 84, 408 84' },
  { id: 'b-m', from: 'builder', to: 'board', d: 'M 240 84 L 408 84' },
  { id: 'v-m', from: 'verifier', to: 'board', d: 'M 240 138 C 328 138, 342 84, 408 84' },
];

const MODES: readonly { id: SwarmMode; label: string; desc: string }[] = [
  { id: 'parallel', label: 'PARALLEL', desc: 'Simultaneous specialist fan-out' },
  { id: 'sharded', label: 'SHARDED', desc: 'Sliced tasks across isolated worktrees' },
  { id: 'recovery', label: 'STALL RECOVERY', desc: 'Monitor nudges stalled worker' },
];

const IDLE_STATES: Record<AgentNodeId, NodeState> = {
  coordinator: 'idle',
  architect: 'idle',
  builder: 'idle',
  verifier: 'idle',
  board: 'idle',
};

interface DispatchFrame {
  delayMs: number;
  states: Record<AgentNodeId, NodeState>;
  edges: readonly string[];
  event: string;
  done?: boolean;
}

function buildSequence(mode: SwarmMode): readonly DispatchFrame[] {
  if (mode === 'recovery') {
    return [
      {
        delayMs: 0,
        states: { coordinator: 'active', architect: 'idle', builder: 'idle', verifier: 'idle', board: 'idle' },
        edges: ['c-a', 'c-b'],
        event: '@coordinator -> @architect @builder: brief posted [workspace: share]',
      },
      {
        delayMs: 360,
        states: { coordinator: 'done', architect: 'done', builder: 'stalled', verifier: 'idle', board: 'idle' },
        edges: ['a-m'],
        event: '@monitor -> @builder: worker stalled, reassigning slice cleanly',
      },
      {
        delayMs: 780,
        states: { coordinator: 'active', architect: 'done', builder: 'active', verifier: 'active', board: 'idle' },
        edges: ['c-b', 'c-v'],
        event: '@builder -> @verifier: patch ready on share branch, verifying',
      },
      {
        delayMs: 1180,
        states: { coordinator: 'done', architect: 'done', builder: 'done', verifier: 'done', board: 'done' },
        edges: ['b-m', 'v-m'],
        event: '@verifier -> @board: recovered after 1 monitor nudge, merged to main',
        done: true,
      },
    ];
  }

  if (mode === 'sharded') {
    return [
      {
        delayMs: 0,
        states: { coordinator: 'active', architect: 'idle', builder: 'idle', verifier: 'idle', board: 'idle' },
        edges: ['c-a', 'c-b', 'c-v'],
        event: '@coordinator -> shard[1..3]: dispatched independent file slices',
      },
      {
        delayMs: 380,
        states: { coordinator: 'done', architect: 'active', builder: 'active', verifier: 'active', board: 'idle' },
        edges: ['c-a', 'c-b', 'c-v'],
        event: 'workers running concurrently in isolated worktrees [zero lock conflict]',
      },
      {
        delayMs: 820,
        states: { coordinator: 'done', architect: 'done', builder: 'done', verifier: 'done', board: 'done' },
        edges: ['a-m', 'b-m', 'v-m'],
        event: '@board: all 3 sharded slices verified and landed cleanly',
        done: true,
      },
    ];
  }

  return [
    {
      delayMs: 0,
      states: { coordinator: 'active', architect: 'idle', builder: 'idle', verifier: 'idle', board: 'idle' },
      edges: ['c-a', 'c-b'],
      event: '@coordinator -> @architect @builder: brief posted [workspace: share]',
    },
    {
      delayMs: 360,
      states: { coordinator: 'done', architect: 'active', builder: 'active', verifier: 'idle', board: 'idle' },
      edges: ['a-m', 'b-m'],
      event: '@architect @builder -> @board: specs and diff published',
    },
    {
      delayMs: 740,
      states: { coordinator: 'done', architect: 'done', builder: 'done', verifier: 'active', board: 'idle' },
      edges: ['c-v', 'v-m'],
      event: '@verifier: typecheck, lint, unit and Chromium E2E running',
    },
    {
      delayMs: 1120,
      states: { coordinator: 'done', architect: 'done', builder: 'done', verifier: 'done', board: 'done' },
      edges: ['a-m', 'b-m', 'v-m'],
      event: '@coordinator -> @board: swarm converged, 0 regressions',
      done: true,
    },
  ];
}

export default function SwarmOrchestrator() {
  const { triggerSound } = useSound();
  const reducedMotion = useReducedMotionSafe();
  const [mode, setMode] = useState<SwarmMode>('parallel');
  const [selectedAgent, setSelectedAgent] = useState<AgentNodeId>('coordinator');
  const [nodeStates, setNodeStates] = useState<Record<AgentNodeId, NodeState>>(IDLE_STATES);
  const [activeEdges, setActiveEdges] = useState<readonly string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [eventLine, setEventLine] = useState(
    'Ready. Dispatch swarm or inspect any node on the graph.'
  );
  const timer = useTimeout();

  const inspected = AGENTS.find((a) => a.id === selectedAgent) ?? AGENTS[0];

  const reset = () => {
    timer.cancel();
    setIsRunning(false);
    setNodeStates(IDLE_STATES);
    setActiveEdges([]);
    setEventLine('Ready. Dispatch swarm or inspect any node on the graph.');
  };

  const dispatchSwarm = () => {
    if (isRunning) return;
    triggerSound('pop');
    setIsRunning(true);
    const frames = buildSequence(mode);

    const step = (index: number) => {
      const frame = frames[index];
      if (!frame) return;
      setNodeStates(frame.states);
      setActiveEdges(frame.edges);
      setEventLine(frame.event);

      if (frame.done) {
        triggerSound('confirm');
        setIsRunning(false);
        return;
      }

      const next = frames[index + 1];
      if (next) {
        const delay = reducedMotion ? 160 : next.delayMs - frame.delayMs;
        timer.schedule(() => step(index + 1), delay);
      }
    };

    step(0);
  };

  return (
    <div className="space-y-5">
      {/* Minimal mode selector with layoutId hairline glide */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] pb-3">
        <div
          role="group"
          aria-label="Swarm execution topology"
          className="flex items-center gap-4 font-mono text-[11px]"
        >
          {MODES.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isRunning}
                aria-pressed={active}
                onClick={() => {
                  triggerSound('tick');
                  setMode(item.id);
                  setNodeStates(IDLE_STATES);
                  setActiveEdges([]);
                  setEventLine(`Topology set to ${item.label.toLowerCase()}: ${item.desc}.`);
                }}
                className={`relative cursor-pointer pb-1 tracking-[0.08em] transition-colors disabled:opacity-50 ${
                  active ? 'text-[#F4F4F5]' : 'text-[#A1A1AA] hover:text-[#D4D4D8]'
                }`}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="swarm-mode-indicator"
                    transition={{
                      duration: reducedMotion ? 0 : MOTION_DURATION.standard,
                      ease: MOTION_EASE.primary,
                    }}
                    className="absolute inset-x-0 -bottom-[13px] h-[1.5px] bg-[#A6B8A0]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px]">
          <button
            type="button"
            disabled={isRunning}
            onClick={dispatchSwarm}
            className="cursor-pointer text-[#A6B8A0] transition-colors hover:text-[#F4F4F5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? '[ DISPATCHING... ]' : '[ DISPATCH SWARM ]'}
          </button>
          <button
            type="button"
            onClick={() => {
              triggerSound('tick');
              reset();
            }}
            className="cursor-pointer text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Pure vector architectural topology — zero boxes, kinetic signal paths */}
      <div className="relative py-1">
        <svg
          viewBox="0 0 480 168"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Swarm multi-agent topology connecting coordinator, architect, builder, verifier, and shared board"
        >
          {/* Base structural hairlines */}
          {EDGES.map((edge) => {
            const isHighlighted =
              activeEdges.includes(edge.id) ||
              edge.from === selectedAgent ||
              edge.to === selectedAgent;
            const isHot = activeEdges.includes(edge.id);

            return (
              <g key={edge.id}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke={isHighlighted ? '#A6B8A0' : '#27272A'}
                  strokeOpacity={isHot ? 0.9 : isHighlighted ? 0.45 : 0.9}
                  strokeWidth={isHot ? 1.35 : 1}
                />
                {isHot && !reducedMotion ? (
                  <motion.path
                    d={edge.d}
                    fill="none"
                    stroke="#F4F4F5"
                    strokeWidth={1.6}
                    strokeDasharray="10 170"
                    initial={{ strokeDashoffset: 180, opacity: 0.95 }}
                    animate={{ strokeDashoffset: 0, opacity: 0.95 }}
                    transition={{
                      duration: 0.72,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                ) : null}
              </g>
            );
          })}

          {/* Interactive minimalist nodes */}
          {AGENTS.map((agent) => {
            const st = nodeStates[agent.id];
            const isSelected = selectedAgent === agent.id;
            const dotFill =
              st === 'done'
                ? '#A6B8A0'
                : st === 'active'
                  ? '#F4F4F5'
                  : st === 'stalled'
                    ? '#D4D4D8'
                    : isSelected
                      ? '#A6B8A0'
                      : '#A1A1AA';

            return (
              <g
                key={agent.id}
                onClick={() => {
                  triggerSound('tick');
                  setSelectedAgent(agent.id);
                }}
                className="cursor-pointer"
              >
                {/* Quiet selection ring */}
                <circle
                  cx={agent.x}
                  cy={agent.y}
                  r={isSelected || st === 'active' ? 11 : 8}
                  fill="#09090B"
                  stroke={
                    st === 'done' || isSelected
                      ? '#A6B8A0'
                      : st === 'active'
                        ? '#F4F4F5'
                        : '#27272A'
                  }
                  strokeWidth={isSelected || st === 'active' ? 1.25 : 1}
                />

                {/* Subtle pulse ring only while actively working */}
                {st === 'active' && !reducedMotion ? (
                  <motion.circle
                    cx={agent.x}
                    cy={agent.y}
                    r={11}
                    fill="none"
                    stroke="#A6B8A0"
                    strokeWidth={1}
                    initial={{ scale: 1, opacity: 0.7 }}
                    animate={{ scale: 1.75, opacity: 0 }}
                    transition={{ duration: 0.95, repeat: Infinity, ease: 'easeOut' }}
                    style={{ transformOrigin: `${agent.x}px ${agent.y}px` }}
                  />
                ) : null}

                <circle cx={agent.x} cy={agent.y} r={3} fill={dotFill} />

                <text
                  x={agent.x}
                  y={agent.y + 22}
                  textAnchor="middle"
                  fill={st === 'done' || isSelected ? '#F4F4F5' : '#A1A1AA'}
                  fontSize="8.5"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                  letterSpacing="0.09em"
                >
                  {agent.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Keyboard-accessible node strip (zero visual clutter, hairline chips) */}
        <div
          role="group"
          aria-label="Inspect swarm node"
          className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[10px]"
        >
          {AGENTS.map((agent) => {
            const st = nodeStates[agent.id];
            const active = selectedAgent === agent.id;
            return (
              <button
                key={agent.id}
                type="button"
                data-node-status={st}
                aria-pressed={active}
                onClick={() => {
                  triggerSound('tick');
                  setSelectedAgent(agent.id);
                }}
                className={`cursor-pointer tracking-[0.06em] transition-colors ${
                  active
                    ? 'text-[#A6B8A0]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                @{agent.id}
                <span className="ml-1 text-[9.5px] text-[#A1A1AA]">
                  [{st}]
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hairline node inspector + live @mention board readout */}
      <div className="space-y-2 border-t border-[#27272A] pt-3.5 font-mono text-[11px]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-[#D4D4D8]">
          <span>
            <span className="text-[#A6B8A0]">@{inspected.id}</span> · workspace:{' '}
            <span className="text-[#F4F4F5]">{inspected.workspace}</span>
          </span>
          <span className="text-[#A1A1AA]">{inspected.summary}</span>
        </div>

        <div className="min-h-[20px] overflow-hidden text-[#D4D4D8]">
          <AnimatePresence mode="wait">
            <motion.p
              key={eventLine}
              aria-live="polite"
              data-testid="swarm-board-trace"
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{
                duration: reducedMotion ? 0 : MOTION_DURATION.micro,
                ease: MOTION_EASE.primary,
              }}
              className="truncate text-[11px] text-[#A6B8A0]"
            >
              <span className="mr-2 text-[#A1A1AA]" aria-hidden="true">
                &gt;
              </span>
              {eventLine}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
