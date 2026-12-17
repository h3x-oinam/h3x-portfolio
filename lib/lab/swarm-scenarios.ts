import type {
  SemanticState,
  SimEvent,
  SimScenario,
} from '@/lib/lab/simulation-engine';

export type SwarmNodeId =
  | 'coordinator'
  | 'architect'
  | 'builder'
  | 'verifier'
  | 'monitor'
  | 'board';

export type SwarmScenarioId = 'parallel' | 'sharded' | 'recovery';

export interface SwarmNodeMeta {
  id: SwarmNodeId;
  label: string;
  roleTitle: string;
  defaultWorkspace: string;
  x: number;
  y: number;
}

export interface SwarmEdgeMeta {
  id: string;
  from: SwarmNodeId;
  to: SwarmNodeId;
  d: string;
  kind: 'primary' | 'merge' | 'recovery';
}

export interface SwarmBoardMessage {
  id: string;
  atMs: number;
  from: SwarmNodeId;
  to: SwarmNodeId;
  state: SemanticState;
  text: string;
}

export interface SwarmNodeRuntime {
  id: SwarmNodeId;
  state: SemanticState;
  task: string;
  workspace: string;
  progressPct: number;
}

export interface SwarmDomainState {
  nodes: Record<SwarmNodeId, SwarmNodeRuntime>;
  activeEdgeStates: Record<string, SemanticState>;
  boardMessages: SwarmBoardMessage[];
  activeShards: readonly string[];
}

export interface SwarmEventPayload {
  nodeStates?: Partial<Record<SwarmNodeId, SemanticState>>;
  nodeTasks?: Partial<Record<SwarmNodeId, string>>;
  nodeWorkspaces?: Partial<Record<SwarmNodeId, string>>;
  nodeProgress?: Partial<Record<SwarmNodeId, number>>;
  activeShards?: readonly string[];
  boardMessage?: string;
}

export const SWARM_NODES: readonly SwarmNodeMeta[] = [
  {
    id: 'coordinator',
    label: 'COORDINATOR',
    roleTitle: 'core-lead',
    defaultWorkspace: 'main',
    x: 96,
    y: 140,
  },
  {
    id: 'architect',
    label: 'ARCHITECT',
    roleTitle: 'spec-guard',
    defaultWorkspace: 'share/spec',
    x: 360,
    y: 46,
  },
  {
    id: 'builder',
    label: 'BUILDER',
    roleTitle: 'impl-worker',
    defaultWorkspace: 'share/impl',
    x: 360,
    y: 140,
  },
  {
    id: 'verifier',
    label: 'VERIFIER',
    roleTitle: 'qa-gate',
    defaultWorkspace: 'check-gate',
    x: 360,
    y: 244,
  },
  {
    id: 'monitor',
    label: 'MONITOR',
    roleTitle: 'stall-watch',
    defaultWorkspace: 'watchdog',
    x: 214,
    y: 250,
  },
  {
    id: 'board',
    label: 'SHARED BOARD',
    roleTitle: '#swarm-board',
    defaultWorkspace: 'shared-log',
    x: 620,
    y: 140,
  },
] as const;

export const SWARM_EDGES: readonly SwarmEdgeMeta[] = [
  {
    id: 'c-a',
    from: 'coordinator',
    to: 'architect',
    d: 'M 96 140 C 178 140, 215 46, 360 46',
    kind: 'primary',
  },
  {
    id: 'c-b',
    from: 'coordinator',
    to: 'builder',
    d: 'M 96 140 L 360 140',
    kind: 'primary',
  },
  {
    id: 'c-v',
    from: 'coordinator',
    to: 'verifier',
    d: 'M 96 140 C 190 140, 252 214, 360 244',
    kind: 'primary',
  },
  {
    id: 'a-m',
    from: 'architect',
    to: 'board',
    d: 'M 360 46 C 488 46, 520 140, 620 140',
    kind: 'merge',
  },
  {
    id: 'b-m',
    from: 'builder',
    to: 'board',
    d: 'M 360 140 L 620 140',
    kind: 'merge',
  },
  {
    id: 'v-m',
    from: 'verifier',
    to: 'board',
    d: 'M 360 244 C 488 244, 520 140, 620 140',
    kind: 'merge',
  },
  {
    id: 'b-mon',
    from: 'builder',
    to: 'monitor',
    d: 'M 360 140 C 314 196, 266 216, 214 250',
    kind: 'recovery',
  },
  {
    id: 'mon-c',
    from: 'monitor',
    to: 'coordinator',
    d: 'M 214 250 C 140 250, 96 204, 96 140',
    kind: 'recovery',
  },
  {
    id: 'c-b-retry',
    from: 'coordinator',
    to: 'builder',
    d: 'M 96 140 C 185 102, 268 102, 360 140',
    kind: 'recovery',
  },
] as const;

function createInitialState(
  overrides?: Partial<Record<SwarmNodeId, Partial<SwarmNodeRuntime>>>
): SwarmDomainState {
  const nodes = {} as Record<SwarmNodeId, SwarmNodeRuntime>;
  for (const meta of SWARM_NODES) {
    nodes[meta.id] = {
      id: meta.id,
      state: 'idle',
      task: 'Awaiting coordinator brief.',
      workspace: meta.defaultWorkspace,
      progressPct: 0,
      ...(overrides?.[meta.id] ?? {}),
    };
  }
  return {
    nodes,
    activeEdgeStates: {},
    boardMessages: [],
    activeShards: [],
  };
}

function reduceSwarmState(
  prev: SwarmDomainState,
  event: SimEvent<SwarmEventPayload>,
  isInFlight: boolean
): SwarmDomainState {
  const nextNodes: Record<SwarmNodeId, SwarmNodeRuntime> = { ...prev.nodes };
  const payload = event.payload;

  if (payload.nodeStates) {
    for (const [key, state] of Object.entries(payload.nodeStates) as Array<
      [SwarmNodeId, SemanticState]
    >) {
      nextNodes[key] = { ...nextNodes[key], state };
    }
  }

  if (payload.nodeTasks) {
    for (const [key, task] of Object.entries(payload.nodeTasks) as Array<
      [SwarmNodeId, string]
    >) {
      nextNodes[key] = { ...nextNodes[key], task };
    }
  }

  if (payload.nodeWorkspaces) {
    for (const [key, workspace] of Object.entries(payload.nodeWorkspaces) as Array<
      [SwarmNodeId, string]
    >) {
      nextNodes[key] = { ...nextNodes[key], workspace };
    }
  }

  if (payload.nodeProgress) {
    for (const [key, progressPct] of Object.entries(payload.nodeProgress) as Array<
      [SwarmNodeId, number]
    >) {
      nextNodes[key] = { ...nextNodes[key], progressPct };
    }
  }

  const nextActiveEdgeStates = { ...prev.activeEdgeStates };
  if (event.edgeId) {
    nextActiveEdgeStates[event.edgeId] = isInFlight
      ? event.resultingState
      : event.resultingState;
  }

  const nextMessages =
    payload.boardMessage !== undefined
      ? [
          ...prev.boardMessages,
          {
            id: event.id,
            atMs: event.atMs,
            from: event.source as SwarmNodeId,
            to: event.destination as SwarmNodeId,
            state: event.resultingState,
            text: payload.boardMessage,
          },
        ]
      : prev.boardMessages;

  return {
    nodes: nextNodes,
    activeEdgeStates: nextActiveEdgeStates,
    boardMessages: nextMessages,
    activeShards: payload.activeShards ?? prev.activeShards,
  };
}

export const SWARM_SCENARIOS: readonly SimScenario<
  SwarmDomainState,
  SwarmEventPayload
>[] = [
  {
    id: 'parallel',
    label: 'PARALLEL',
    shortDesc: 'Coordinator fans out independent specialists in share worktrees.',
    durationMs: 4600,
    initialState: createInitialState({
      coordinator: {
        task: 'Prepare specialist briefs for @architect and @builder.',
        progressPct: 10,
      },
    }),
    reduce: reduceSwarmState,
    events: [
      {
        id: 'par-1',
        atMs: 40,
        durationMs: 450,
        scenarioId: 'parallel',
        source: 'coordinator',
        destination: 'architect',
        edgeId: 'c-a',
        type: 'DISPATCH_SPEC',
        resultingState: 'running',
        summary: '@coordinator -> @architect: audit token boundaries [share/spec]',
        payload: {
          nodeStates: { coordinator: 'running', architect: 'queued', builder: 'queued' },
          nodeTasks: {
            coordinator: 'Dispatching parallel specialist briefs.',
            architect: 'Queued: Audit LabShell & token contracts.',
          },
          nodeProgress: { coordinator: 40, architect: 15 },
          boardMessage: 'Briefed @architect on Terminal Lab token constraints.',
        },
      },
      {
        id: 'par-2',
        atMs: 220,
        durationMs: 520,
        scenarioId: 'parallel',
        source: 'coordinator',
        destination: 'builder',
        edgeId: 'c-b',
        type: 'DISPATCH_IMPL',
        resultingState: 'running',
        summary: '@coordinator -> @builder: scaffold SVG stage [share/impl]',
        payload: {
          nodeStates: { builder: 'running', architect: 'running' },
          nodeTasks: {
            architect: 'Running: Auditing contrast & layout bounds.',
            builder: 'Running: Implementing GSAP connector layer.',
          },
          nodeProgress: { architect: 45, builder: 35 },
          boardMessage: 'Briefed @builder on interactive SVG graph implementation.',
        },
      },
      {
        id: 'par-3',
        atMs: 1100,
        durationMs: 600,
        scenarioId: 'parallel',
        source: 'architect',
        destination: 'board',
        edgeId: 'a-m',
        type: 'POST_CONTRACT',
        resultingState: 'completed',
        summary: '@architect -> #board: spec contract verified',
        payload: {
          nodeStates: { architect: 'completed', coordinator: 'waiting' },
          nodeTasks: {
            architect: 'Done: Token and focus rules signed off.',
            coordinator: 'Waiting on @builder patch before QA gate.',
          },
          nodeProgress: { architect: 100, coordinator: 65, builder: 75 },
          boardMessage: 'Spec contract posted: square hairline tokens + 4.5:1 AA.',
        },
      },
      {
        id: 'par-4',
        atMs: 1750,
        durationMs: 620,
        scenarioId: 'parallel',
        source: 'builder',
        destination: 'board',
        edgeId: 'b-m',
        type: 'POST_PATCH',
        resultingState: 'completed',
        summary: '@builder -> #board: worktree diff ready for verification',
        payload: {
          nodeStates: { builder: 'completed', verifier: 'queued' },
          nodeTasks: {
            builder: 'Done: Diff staged in share/impl worktree.',
            verifier: 'Queued: Waiting for verification handoff.',
          },
          nodeProgress: { builder: 100, verifier: 20 },
          boardMessage: 'Diff committed to isolated share/impl worktree.',
        },
      },
      {
        id: 'par-5',
        atMs: 2500,
        durationMs: 560,
        scenarioId: 'parallel',
        source: 'coordinator',
        destination: 'verifier',
        edgeId: 'c-v',
        type: 'RUN_VERIFY',
        resultingState: 'running',
        summary: '@coordinator -> @verifier: execute typecheck, lint & E2E',
        payload: {
          nodeStates: { coordinator: 'running', verifier: 'running' },
          nodeTasks: {
            coordinator: 'Coordinating final integration gate.',
            verifier: 'Running: typecheck, eslint, unit & Chromium checks.',
          },
          nodeProgress: { coordinator: 85, verifier: 65 },
          boardMessage: 'Triggered automated verification across build and Chromium.',
        },
      },
      {
        id: 'par-6',
        atMs: 3350,
        durationMs: 680,
        scenarioId: 'parallel',
        source: 'verifier',
        destination: 'board',
        edgeId: 'v-m',
        type: 'SWARM_CONVERGED',
        resultingState: 'completed',
        summary: '@verifier -> #board: 0 regressions, worktree merged to main',
        payload: {
          nodeStates: {
            coordinator: 'completed',
            architect: 'completed',
            builder: 'completed',
            verifier: 'completed',
            board: 'completed',
          },
          nodeTasks: {
            coordinator: 'Done: Merged specialist worktrees to main.',
            verifier: 'Done: All checks passed with 0 warnings.',
            board: 'All agents idle on board.',
          },
          nodeProgress: { coordinator: 100, verifier: 100, board: 100 },
          boardMessage: 'Verification green. Parallel swarm landed cleanly.',
        },
      },
    ],
  },
  {
    id: 'sharded',
    label: 'SHARDED',
    shortDesc: 'Partition file slices across isolated git worktrees cleanly.',
    durationMs: 5100,
    initialState: createInitialState({
      coordinator: {
        task: 'Partition files into 3 zero-overlap worktree shards.',
        progressPct: 10,
      },
    }),
    reduce: reduceSwarmState,
    events: [
      {
        id: 'shd-1',
        atMs: 40,
        durationMs: 500,
        scenarioId: 'sharded',
        source: 'coordinator',
        destination: 'architect',
        edgeId: 'c-a',
        type: 'SHARD_ASSIGN_1',
        resultingState: 'running',
        summary: '@coordinator -> shard-1 (@architect): lib/lab/tokens.ts',
        payload: {
          activeShards: ['shard-1: tokens.ts'],
          nodeStates: { coordinator: 'running', architect: 'running' },
          nodeWorkspaces: { architect: 'share/shard-1' },
          nodeTasks: { architect: 'Processing shard-1 (tokens.ts)' },
          nodeProgress: { coordinator: 35, architect: 40 },
          boardMessage: 'Assigned isolated shard-1 [tokens.ts] -> share/shard-1.',
        },
      },
      {
        id: 'shd-2',
        atMs: 320,
        durationMs: 500,
        scenarioId: 'sharded',
        source: 'coordinator',
        destination: 'builder',
        edgeId: 'c-b',
        type: 'SHARD_ASSIGN_2',
        resultingState: 'running',
        summary: '@coordinator -> shard-2 (@builder): components/lab-shell.tsx',
        payload: {
          activeShards: ['shard-1: tokens.ts', 'shard-2: lab-shell.tsx'],
          nodeStates: { builder: 'running' },
          nodeWorkspaces: { builder: 'share/shard-2' },
          nodeTasks: { builder: 'Processing shard-2 (lab-shell.tsx)' },
          nodeProgress: { coordinator: 60, builder: 40 },
          boardMessage: 'Assigned isolated shard-2 [lab-shell.tsx] -> share/shard-2.',
        },
      },
      {
        id: 'shd-3',
        atMs: 680,
        durationMs: 520,
        scenarioId: 'sharded',
        source: 'coordinator',
        destination: 'verifier',
        edgeId: 'c-v',
        type: 'SHARD_ASSIGN_3',
        resultingState: 'running',
        summary: '@coordinator -> shard-3 (@verifier): tests/unit/sim.test.ts',
        payload: {
          activeShards: [
            'shard-1: tokens.ts',
            'shard-2: lab-shell.tsx',
            'shard-3: sim.test.ts',
          ],
          nodeStates: { verifier: 'running', coordinator: 'waiting' },
          nodeWorkspaces: { verifier: 'share/shard-3' },
          nodeTasks: {
            verifier: 'Authoring unit suite in share/shard-3.',
            coordinator: 'Waiting for 3 shards to converge.',
          },
          nodeProgress: { verifier: 45, coordinator: 75 },
          boardMessage: 'Assigned isolated shard-3 [sim.test.ts] -> share/shard-3.',
        },
      },
      {
        id: 'shd-4',
        atMs: 1850,
        durationMs: 620,
        scenarioId: 'sharded',
        source: 'architect',
        destination: 'board',
        edgeId: 'a-m',
        type: 'SHARD_READY_1',
        resultingState: 'completed',
        summary: 'shard-1 landed cleanly -> #board (0 lock conflicts)',
        payload: {
          nodeStates: { architect: 'completed' },
          nodeTasks: { architect: 'Done: shard-1 validated and ready.' },
          nodeProgress: { architect: 100, builder: 85, verifier: 80 },
          boardMessage: 'shard-1 ready for fast-forward merge.',
        },
      },
      {
        id: 'shd-5',
        atMs: 2550,
        durationMs: 620,
        scenarioId: 'sharded',
        source: 'builder',
        destination: 'board',
        edgeId: 'b-m',
        type: 'SHARD_READY_2',
        resultingState: 'completed',
        summary: 'shard-2 landed cleanly -> #board (0 lock conflicts)',
        payload: {
          nodeStates: { builder: 'completed' },
          nodeTasks: { builder: 'Done: shard-2 shell patch ready.' },
          nodeProgress: { builder: 100 },
          boardMessage: 'shard-2 ready for fast-forward merge.',
        },
      },
      {
        id: 'shd-6',
        atMs: 3400,
        durationMs: 700,
        scenarioId: 'sharded',
        source: 'verifier',
        destination: 'board',
        edgeId: 'v-m',
        type: 'SHARDS_MERGED',
        resultingState: 'completed',
        summary: 'All 3 sharded worktrees merged & tested on main',
        payload: {
          nodeStates: {
            coordinator: 'completed',
            architect: 'completed',
            builder: 'completed',
            verifier: 'completed',
            board: 'completed',
          },
          nodeTasks: {
            verifier: 'Done: All 3 shards pass assertions.',
            coordinator: 'Done: Consolidated 3 isolated worktrees.',
            board: '3/3 shards committed without contention.',
          },
          nodeProgress: { verifier: 100, coordinator: 100, board: 100 },
          boardMessage: 'Converged shard-1 + shard-2 + shard-3 cleanly.',
        },
      },
    ],
  },
  {
    id: 'recovery',
    label: 'STALL RECOVERY',
    shortDesc: 'Watchdog detects stalled worker and routes autonomous retry.',
    durationMs: 6200,
    initialState: createInitialState({
      coordinator: { task: 'Dispatch swarm with watchdog monitoring.', progressPct: 10 },
      monitor: { task: 'Watching worker heartbeat intervals.', progressPct: 10 },
    }),
    reduce: reduceSwarmState,
    events: [
      {
        id: 'rec-1',
        atMs: 40,
        durationMs: 480,
        scenarioId: 'recovery',
        source: 'coordinator',
        destination: 'architect',
        edgeId: 'c-a',
        type: 'DISPATCH_ARCH',
        resultingState: 'running',
        summary: '@coordinator -> @architect: validate graph contracts',
        payload: {
          nodeStates: { coordinator: 'running', architect: 'running', monitor: 'running' },
          nodeTasks: {
            architect: 'Validating graph invariants.',
            monitor: 'Tracking worker heartbeats.',
          },
          nodeProgress: { coordinator: 30, architect: 50, monitor: 35 },
          boardMessage: 'Swarm started with active @monitor watchdog.',
        },
      },
      {
        id: 'rec-2',
        atMs: 280,
        durationMs: 520,
        scenarioId: 'recovery',
        source: 'coordinator',
        destination: 'builder',
        edgeId: 'c-b',
        type: 'DISPATCH_BUILD',
        resultingState: 'running',
        summary: '@coordinator -> @builder: build timeline runner [share/impl]',
        payload: {
          nodeStates: { builder: 'running' },
          nodeTasks: { builder: 'Editing shared simulation hook.' },
          nodeProgress: { builder: 35 },
          boardMessage: '@builder started isolated worktree build.',
        },
      },
      {
        id: 'rec-3',
        atMs: 1150,
        durationMs: 540,
        scenarioId: 'recovery',
        source: 'architect',
        destination: 'board',
        edgeId: 'a-m',
        type: 'ARCH_DONE',
        resultingState: 'completed',
        summary: '@architect -> #board: graph specification posted',
        payload: {
          nodeStates: { architect: 'completed' },
          nodeTasks: { architect: 'Done: Graph contract published.' },
          nodeProgress: { architect: 100 },
          boardMessage: '@architect finished spec check cleanly.',
        },
      },
      {
        id: 'rec-4',
        atMs: 1850,
        durationMs: 650,
        scenarioId: 'recovery',
        source: 'builder',
        destination: 'monitor',
        edgeId: 'b-mon',
        type: 'WORKER_STALLED',
        resultingState: 'stalled',
        summary: 'WARNING: @builder stalled on build lock timeout -> flagged to @monitor',
        payload: {
          nodeStates: { builder: 'stalled', monitor: 'stalled' },
          nodeTasks: {
            builder: 'STALLED: Next.js dev server holds .next file lock.',
            monitor: 'Detected missed heartbeat (>1500ms) from @builder.',
          },
          nodeProgress: { builder: 42, monitor: 70 },
          boardMessage: 'ALERT: @builder stalled due to simulated .next file lock.',
        },
      },
      {
        id: 'rec-5',
        atMs: 2650,
        durationMs: 600,
        scenarioId: 'recovery',
        source: 'monitor',
        destination: 'coordinator',
        edgeId: 'mon-c',
        type: 'REROUTE_SIGNAL',
        resultingState: 'recovering',
        summary: '@monitor -> @coordinator: isolate clean retry slice',
        payload: {
          nodeStates: { monitor: 'recovering', coordinator: 'recovering' },
          nodeTasks: {
            monitor: 'Emitted recovery escalation to @coordinator.',
            coordinator: 'Resolving stall: terminating lock & scheduling retry path.',
          },
          nodeProgress: { coordinator: 70, monitor: 90 },
          boardMessage: '@monitor escalated stall -> @coordinator rerouting recovery slice.',
        },
      },
      {
        id: 'rec-6',
        atMs: 3420,
        durationMs: 650,
        scenarioId: 'recovery',
        source: 'coordinator',
        destination: 'builder',
        edgeId: 'c-b-retry',
        type: 'RETRY_SLICE',
        resultingState: 'recovering',
        summary: '@coordinator -> @builder: retry assigned on fresh share/impl-v2',
        payload: {
          nodeStates: { builder: 'recovering', monitor: 'completed' },
          nodeWorkspaces: { builder: 'share/impl-v2' },
          nodeTasks: {
            builder: 'Recovering: executing on clean worktree share/impl-v2.',
            monitor: 'Watchdog cleared stall alert.',
          },
          nodeProgress: { builder: 78, monitor: 100 },
          boardMessage: '@builder resumed on clean worktree share/impl-v2.',
        },
      },
      {
        id: 'rec-7',
        atMs: 4200,
        durationMs: 560,
        scenarioId: 'recovery',
        source: 'builder',
        destination: 'board',
        edgeId: 'b-m',
        type: 'RECOVERED_PATCH',
        resultingState: 'completed',
        summary: '@builder -> #board: recovered slice committed',
        payload: {
          nodeStates: { builder: 'completed', verifier: 'running' },
          nodeTasks: {
            builder: 'Done: Recovered cleanly and pushed diff.',
            verifier: 'Running validation after recovery.',
          },
          nodeProgress: { builder: 100, verifier: 55 },
          boardMessage: 'Recovered diff landed; handing off to @verifier.',
        },
      },
      {
        id: 'rec-8',
        atMs: 5050,
        durationMs: 680,
        scenarioId: 'recovery',
        source: 'verifier',
        destination: 'board',
        edgeId: 'v-m',
        type: 'RECOVERY_VERIFIED',
        resultingState: 'completed',
        summary: '@verifier -> #board: swarm recovered and passed all gates',
        payload: {
          nodeStates: {
            coordinator: 'completed',
            architect: 'completed',
            builder: 'completed',
            verifier: 'completed',
            monitor: 'completed',
            board: 'completed',
          },
          nodeTasks: {
            coordinator: 'Done: Stall recovered with 0 lost work.',
            verifier: 'Done: Full suite passed after recovery.',
            board: 'Resolved cleanly after 1 autonomous retry.',
          },
          nodeProgress: { coordinator: 100, verifier: 100, board: 100 },
          boardMessage: 'Swarm verified 100% after stall recovery.',
        },
      },
    ],
  },
];
