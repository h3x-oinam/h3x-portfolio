import type {
  SemanticState,
  SimEvent,
  SimScenario,
} from '@/lib/lab/simulation-engine';

export type LayerId = 'agents' | 'design' | 'motion' | 'skills' | 'hooks';
export type DirectiveScenarioId = 'baseline' | 'conflict' | 'degraded';
export type CompilerNodeId = 'extract' | 'resolve' | 'emit';

export interface LayerSpec {
  id: LayerId;
  order: string;
  file: string;
  rank: number;
  summary: string;
  requires?: readonly LayerId[];
  rules: readonly { key: string; value: string }[];
}

export interface DirectiveConflict {
  key: string;
  winnerLayer: string;
  winnerValue: string;
  overriddenLayer: string;
  overriddenValue: string;
  precedenceRule: string;
}

export interface DependencyWarning {
  layerFile: string;
  missingDependency: string;
  detail: string;
}

export interface CompiledContractResult {
  includedLayers: LayerId[];
  totalLayers: number;
  conflicts: DirectiveConflict[];
  warnings: DependencyWarning[];
  validationState: 'pass' | 'resolved' | 'warn';
  validationLabel: string;
  resolvedRules: Array<{ key: string; value: string; source: string }>;
  compiledMarkdown: string;
  diffLines: Array<{ kind: 'same' | 'add' | 'remove'; text: string }>;
}

export interface DirectiveDomainState {
  compilerNodes: Record<CompilerNodeId, SemanticState>;
  activeLayerStates: Record<LayerId, SemanticState>;
  activePhaseLabel: string;
  conflictsDetected: number;
  conflictsResolved: number;
}

export interface DirectiveEventPayload {
  compilerNodes?: Partial<Record<CompilerNodeId, SemanticState>>;
  layerStates?: Partial<Record<LayerId, SemanticState>>;
  phaseLabel: string;
  conflictsDetected?: number;
  conflictsResolved?: number;
}

export const LAYER_SPECS: readonly LayerSpec[] = [
  {
    id: 'agents',
    order: '01',
    file: 'AGENTS.md',
    rank: 1,
    summary: 'Repository operating invariants & mandatory verification gates',
    requires: ['hooks'],
    rules: [
      { key: 'arch.rendering', value: 'static-first Server Components' },
      { key: 'modal.architecture', value: 'single native <dialog> union' },
      { key: 'verify.gate', value: 'required (typecheck, lint, unit, E2E)' },
    ],
  },
  {
    id: 'design',
    order: '02',
    file: 'DESIGN_DIRECTIVE.md',
    rank: 2,
    summary: 'Terminal Editorial tokens, typography, WCAG 2.2 AA contrast',
    rules: [
      { key: 'ui.radius', value: '0px square hairline' },
      { key: 'ui.accent', value: '#A6B8A0 selective only' },
      { key: 'a11y.contrast', value: '>= 4.5:1 normal text' },
    ],
  },
  {
    id: 'motion',
    order: '03',
    file: 'MOTION_DIRECTIVE.md',
    rank: 3,
    summary: 'Quiet Intelligence durations & SSR-safe reduced-motion parity',
    requires: ['design'],
    rules: [
      { key: 'motion.ease', value: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      { key: 'motion.reducedMotion', value: 'strict instant fallback' },
    ],
  },
  {
    id: 'skills',
    order: '04',
    file: 'SKILL.md + plugins',
    rank: 4,
    summary: 'Progressive domain skills & third-party plugin suggestions',
    rules: [
      { key: 'mcp.loading', value: 'lazy schema discovery' },
      { key: 'plugin.namespace', value: 'isolated read/write scope' },
    ],
  },
  {
    id: 'hooks',
    order: '05',
    file: 'hooks / checks',
    rank: 5,
    summary: 'Pre-completion verification commands & smoke assertions',
    rules: [
      { key: 'checks.runner', value: 'bun typecheck + lint + test + build' },
    ],
  },
] as const;

const CONFLICT_OVERRIDES: readonly {
  key: string;
  proposedValue: string;
  overriddenLayer: string;
}[] = [
  {
    key: 'ui.radius',
    proposedValue: '12px rounded SaaS card',
    overriddenLayer: 'SKILL.md + plugins',
  },
  {
    key: 'motion.reducedMotion',
    proposedValue: 'continuous parallax loop',
    overriddenLayer: 'SKILL.md + plugins',
  },
  {
    key: 'verify.gate',
    proposedValue: 'skip browser suite on quick fix',
    overriddenLayer: 'SKILL.md + plugins',
  },
];

export const DEFAULT_ENABLED_BY_SCENARIO: Record<
  DirectiveScenarioId,
  Record<LayerId, boolean>
> = {
  baseline: {
    agents: true,
    design: true,
    motion: true,
    skills: true,
    hooks: true,
  },
  conflict: {
    agents: true,
    design: true,
    motion: true,
    skills: true,
    hooks: true,
  },
  degraded: {
    agents: true,
    design: false,
    motion: true,
    skills: true,
    hooks: false,
  },
};

export function compileDirectives(
  enabledMap: Record<LayerId, boolean>,
  scenarioId: DirectiveScenarioId
): CompiledContractResult {
  const includedLayers = LAYER_SPECS.filter((l) => enabledMap[l.id]).map(
    (l) => l.id
  );
  const warnings: DependencyWarning[] = [];
  const conflicts: DirectiveConflict[] = [];
  const ruleMap = new Map<string, { value: string; source: string; rank: number }>();

  // Deterministic rank-sorted extraction (lower rank number = higher authority)
  const sortedActive = LAYER_SPECS.filter((l) => enabledMap[l.id]).sort(
    (a, b) => a.rank - b.rank
  );

  for (const layer of sortedActive) {
    if (layer.requires) {
      for (const req of layer.requires) {
        if (!enabledMap[req]) {
          const reqSpec = LAYER_SPECS.find((s) => s.id === req);
          warnings.push({
            layerFile: layer.file,
            missingDependency: reqSpec?.file ?? req,
            detail: `${layer.file} depends on rules from ${reqSpec?.file ?? req}, which is currently disabled.`,
          });
        }
      }
    }

    for (const rule of layer.rules) {
      const existing = ruleMap.get(rule.key);
      if (!existing || layer.rank < existing.rank) {
        ruleMap.set(rule.key, {
          value: rule.value,
          source: layer.file,
          rank: layer.rank,
        });
      }
    }
  }

  // Apply conflicting lower-precedence plugin proposals in Conflict scenario
  if (scenarioId === 'conflict' && enabledMap.skills) {
    for (const candidate of CONFLICT_OVERRIDES) {
      const winner = ruleMap.get(candidate.key);
      if (winner) {
        conflicts.push({
          key: candidate.key,
          winnerLayer: winner.source,
          winnerValue: winner.value,
          overriddenLayer: candidate.overriddenLayer,
          overriddenValue: candidate.proposedValue,
          precedenceRule: `Rank ${winner.rank} (${winner.source}) > Rank 4 (${candidate.overriddenLayer})`,
        });
      } else {
        // Fallback when authoritative layer was manually toggled off
        ruleMap.set(candidate.key, {
          value: candidate.proposedValue,
          source: candidate.overriddenLayer,
          rank: 4,
        });
      }
    }
  }

  const resolvedRules = Array.from(ruleMap.entries()).map(([key, info]) => ({
    key,
    value: info.value,
    source: info.source,
  }));

  const baselineLines = LAYER_SPECS.flatMap((layer) =>
    layer.rules.map((r) => `${r.key}: ${r.value}`)
  );
  const currentLines = resolvedRules.map((r) => `${r.key}: ${r.value}`);

  const diffLines: Array<{ kind: 'same' | 'add' | 'remove'; text: string }> = [];
  const currentSet = new Set(currentLines);
  const baselineSet = new Set(baselineLines);

  for (const line of baselineLines) {
    if (currentSet.has(line)) {
      diffLines.push({ kind: 'same', text: line });
    } else {
      diffLines.push({ kind: 'remove', text: line });
    }
  }
  for (const line of currentLines) {
    if (!baselineSet.has(line)) {
      diffLines.push({ kind: 'add', text: line });
    }
  }

  const compiledMarkdown = [
    `# CONSTRAINED LOCAL CONTRACT (${includedLayers.length}/${LAYER_SPECS.length} layers included)`,
    `# Mode: ${scenarioId.toUpperCase()} · Illustrative frontend compiler`,
    '',
    ...resolvedRules.map(
      (r) => `- ${r.key} = "${r.value}"  # source: ${r.source}`
    ),
  ].join('\n');

  const validationState: CompiledContractResult['validationState'] =
    warnings.length > 0 || includedLayers.length === 0
      ? 'warn'
      : conflicts.length > 0
        ? 'resolved'
        : 'pass';

  const validationLabel =
    warnings.length > 0
      ? `WARN (${warnings.length} DEP GAP)`
      : includedLayers.length === 0
        ? 'WARN (0 LAYERS)'
        : conflicts.length > 0
          ? `RESOLVED (${conflicts.length} CONFLICTS)`
          : 'PASS (0 CONFLICTS)';

  return {
    includedLayers,
    totalLayers: LAYER_SPECS.length,
    conflicts,
    warnings,
    validationState,
    validationLabel,
    resolvedRules,
    compiledMarkdown,
    diffLines,
  };
}

function initialDirectiveState(
  enabledMap: Record<LayerId, boolean>
): DirectiveDomainState {
  const layerStates = {} as Record<LayerId, SemanticState>;
  for (const l of LAYER_SPECS) {
    layerStates[l.id] = enabledMap[l.id] ? 'idle' : 'idle';
  }
  return {
    compilerNodes: {
      extract: 'idle',
      resolve: 'idle',
      emit: 'idle',
    },
    activeLayerStates: layerStates,
    activePhaseLabel: 'Awaiting compilation run.',
    conflictsDetected: 0,
    conflictsResolved: 0,
  };
}

function reduceDirectiveState(
  prev: DirectiveDomainState,
  event: SimEvent<DirectiveEventPayload>
): DirectiveDomainState {
  const payload = event.payload;
  return {
    compilerNodes: {
      ...prev.compilerNodes,
      ...(payload.compilerNodes ?? {}),
    },
    activeLayerStates: {
      ...prev.activeLayerStates,
      ...(payload.layerStates ?? {}),
    },
    activePhaseLabel: payload.phaseLabel,
    conflictsDetected: payload.conflictsDetected ?? prev.conflictsDetected,
    conflictsResolved: payload.conflictsResolved ?? prev.conflictsResolved,
  };
}

export const DIRECTIVE_SCENARIOS: readonly SimScenario<
  DirectiveDomainState,
  DirectiveEventPayload
>[] = [
  {
    id: 'baseline',
    label: 'CLEAN COMPILE',
    shortDesc: 'All 5 markdown layers compile cleanly with 0 rule clashes.',
    durationMs: 4200,
    initialState: initialDirectiveState(DEFAULT_ENABLED_BY_SCENARIO.baseline),
    reduce: reduceDirectiveState,
    events: [
      {
        id: 'base-1',
        atMs: 40,
        durationMs: 700,
        scenarioId: 'baseline',
        source: 'agents',
        destination: 'extract',
        edgeId: 'bus-agents',
        type: 'LOAD_EXTRACT',
        resultingState: 'running',
        summary: '01 Loaded AGENTS.md, DESIGN, MOTION, SKILL.md, hooks -> EXTRACT',
        payload: {
          layerStates: {
            agents: 'running',
            design: 'running',
            motion: 'running',
            skills: 'running',
            hooks: 'running',
          },
          compilerNodes: { extract: 'running' },
          phaseLabel: 'Extracting structured constraint keys from 5 layers.',
        },
      },
      {
        id: 'base-2',
        atMs: 1100,
        durationMs: 850,
        scenarioId: 'baseline',
        source: 'extract',
        destination: 'resolve',
        edgeId: 'pipe-extract-resolve',
        type: 'RESOLVE_PRECEDENCE',
        resultingState: 'completed',
        summary: '02 Dependency graph & precedence check passed (0 conflicts)',
        payload: {
          layerStates: {
            agents: 'completed',
            design: 'completed',
            motion: 'completed',
            skills: 'completed',
            hooks: 'completed',
          },
          compilerNodes: { extract: 'completed', resolve: 'running' },
          phaseLabel: 'Verifying cross-layer dependencies and precedence rank.',
        },
      },
      {
        id: 'base-3',
        atMs: 2400,
        durationMs: 900,
        scenarioId: 'baseline',
        source: 'resolve',
        destination: 'emit',
        edgeId: 'pipe-resolve-emit',
        type: 'EMIT_CONTRACT',
        resultingState: 'completed',
        summary: '03 Emitted deterministic local contract (9 rules bound)',
        payload: {
          compilerNodes: { extract: 'completed', resolve: 'completed', emit: 'completed' },
          phaseLabel: 'Compiled deterministic rule contract cleanly.',
        },
      },
    ],
  },
  {
    id: 'conflict',
    label: 'PRECEDENCE CONFLICT',
    shortDesc: 'Plugin suggestions clash with authority docs; resolved by rank.',
    durationMs: 5400,
    initialState: initialDirectiveState(DEFAULT_ENABLED_BY_SCENARIO.conflict),
    reduce: reduceDirectiveState,
    events: [
      {
        id: 'conf-1',
        atMs: 40,
        durationMs: 720,
        scenarioId: 'conflict',
        source: 'skills',
        destination: 'extract',
        edgeId: 'bus-skills',
        type: 'EXTRACT_CONFLICT_INPUTS',
        resultingState: 'running',
        summary: '01 Extracted 5 layers including conflicting SKILL/plugin proposals',
        payload: {
          layerStates: {
            agents: 'completed',
            design: 'completed',
            motion: 'completed',
            skills: 'running',
            hooks: 'completed',
          },
          compilerNodes: { extract: 'running' },
          phaseLabel: 'Ingesting rule proposals into compiler bus.',
        },
      },
      {
        id: 'conf-2',
        atMs: 1150,
        durationMs: 950,
        scenarioId: 'conflict',
        source: 'extract',
        destination: 'resolve',
        edgeId: 'pipe-extract-resolve',
        type: 'FLAG_CONFLICTS',
        resultingState: 'stalled',
        summary: 'CONFLICT: SKILL.md proposed 12px radius & continuous parallax loop',
        payload: {
          layerStates: { skills: 'stalled' },
          compilerNodes: { extract: 'completed', resolve: 'stalled' },
          phaseLabel: 'Detected 3 key collisions at precedence resolver.',
          conflictsDetected: 3,
          conflictsResolved: 0,
        },
      },
      {
        id: 'conf-3',
        atMs: 2550,
        durationMs: 980,
        scenarioId: 'conflict',
        source: 'resolve',
        destination: 'resolve',
        edgeId: 'pipe-extract-resolve',
        type: 'APPLY_PRECEDENCE',
        resultingState: 'recovering',
        summary: 'RESOLVING: Rank 1-3 authority layers override Rank 4 plugin rules',
        payload: {
          layerStates: { skills: 'recovering', agents: 'completed', design: 'completed', motion: 'completed' },
          compilerNodes: { resolve: 'recovering' },
          phaseLabel: 'Applying explicit rank precedence (AGENTS > DESIGN > MOTION > SKILL).',
          conflictsDetected: 3,
          conflictsResolved: 3,
        },
      },
      {
        id: 'conf-4',
        atMs: 3900,
        durationMs: 920,
        scenarioId: 'conflict',
        source: 'resolve',
        destination: 'emit',
        edgeId: 'pipe-resolve-emit',
        type: 'EMIT_RESOLVED_CONTRACT',
        resultingState: 'completed',
        summary: '04 Conflict resolution complete; canonical contract preserved',
        payload: {
          layerStates: { skills: 'completed' },
          compilerNodes: { extract: 'completed', resolve: 'completed', emit: 'completed' },
          phaseLabel: 'Emitted resolved contract; 3 overridden rules logged in CONFLICTS.',
          conflictsDetected: 3,
          conflictsResolved: 3,
        },
      },
    ],
  },
  {
    id: 'degraded',
    label: 'DEPENDENCY CHECK',
    shortDesc: 'Missing DESIGN_DIRECTIVE & hooks triggers dependency warnings.',
    durationMs: 4600,
    initialState: initialDirectiveState(DEFAULT_ENABLED_BY_SCENARIO.degraded),
    reduce: reduceDirectiveState,
    events: [
      {
        id: 'deg-1',
        atMs: 40,
        durationMs: 700,
        scenarioId: 'degraded',
        source: 'agents',
        destination: 'extract',
        edgeId: 'bus-agents',
        type: 'EXTRACT_PARTIAL',
        resultingState: 'running',
        summary: '01 Extracted 3/5 active layers (DESIGN & hooks omitted)',
        payload: {
          layerStates: {
            agents: 'running',
            design: 'idle',
            motion: 'running',
            skills: 'running',
            hooks: 'idle',
          },
          compilerNodes: { extract: 'running' },
          phaseLabel: 'Extracting subset of active instruction layers.',
        },
      },
      {
        id: 'deg-2',
        atMs: 1150,
        durationMs: 950,
        scenarioId: 'degraded',
        source: 'extract',
        destination: 'resolve',
        edgeId: 'pipe-extract-resolve',
        type: 'DEPENDENCY_WARNING',
        resultingState: 'stalled',
        summary: 'WARN: AGENTS -> hooks & MOTION -> DESIGN dependencies unmet',
        payload: {
          layerStates: { agents: 'stalled', motion: 'stalled' },
          compilerNodes: { extract: 'completed', resolve: 'stalled' },
          phaseLabel: 'Flagged 2 missing cross-file dependencies in resolver.',
        },
      },
      {
        id: 'deg-3',
        atMs: 2700,
        durationMs: 950,
        scenarioId: 'degraded',
        source: 'resolve',
        destination: 'emit',
        edgeId: 'pipe-resolve-emit',
        type: 'EMIT_PARTIAL_CONTRACT',
        resultingState: 'stalled',
        summary: '03 Emitted partial contract with missing token & hook rules in DIFF',
        payload: {
          compilerNodes: { extract: 'completed', resolve: 'stalled', emit: 'stalled' },
          phaseLabel: 'Partial contract emitted with explicit dependency warnings.',
        },
      },
    ],
  },
];
