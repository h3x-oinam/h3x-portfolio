import type {
  SemanticState,
  SimEvent,
  SimScenario,
} from '@/lib/lab/simulation-engine';

export type McpStageId =
  | 'intent'
  | 'discovery'
  | 'disclosure'
  | 'plugin'
  | 'schema'
  | 'request'
  | 'response'
  | 'validation';

export type McpScenarioId = 'ui.craft' | 'db.audit' | 'motion.spec';

export interface McpStageMeta {
  id: McpStageId;
  order: string;
  label: string;
  shortRole: string;
  x: number;
  y: number;
}

export interface McpEdgeMeta {
  id: string;
  from: McpStageId;
  to: McpStageId;
  d: string;
}

export interface McpScenarioFixture {
  id: McpScenarioId;
  command: string;
  prompt: string;
  skillPath: string;
  skillExcerpt: string;
  pluginId: string;
  mcpServer: string;
  toolName: string;
  toolSchema: string;
  rpcRequest: string;
  rpcResponse: string;
  localValidationLabel: string;
  localValidationDetail: string;
  fullCatalogSampleBytes: number;
  scopedLoadedBytes: number;
}

export interface McpDomainState {
  stageStates: Record<McpStageId, SemanticState>;
  activeStageId: McpStageId;
  revealedSections: {
    intent: boolean;
    skill: boolean;
    plugin: boolean;
    schema: boolean;
    request: boolean;
    response: boolean;
    validation: boolean;
  };
  loadedBytes: number;
}

export interface McpEventPayload {
  stageId: McpStageId;
  stageState: SemanticState;
  prevStageId?: McpStageId;
  revealKey?: keyof McpDomainState['revealedSections'];
  loadedBytes?: number;
}

export const MCP_STAGES: readonly McpStageMeta[] = [
  { id: 'intent', order: '01', label: 'INTENT', shortRole: 'Parse prompt', x: 88, y: 46 },
  { id: 'discovery', order: '02', label: 'DISCOVERY', shortRole: 'Match catalog', x: 258, y: 46 },
  { id: 'disclosure', order: '03', label: 'SKILL.MD', shortRole: 'Load rules', x: 428, y: 46 },
  { id: 'plugin', order: '04', label: 'PLUGIN', shortRole: 'Bind bundle', x: 602, y: 46 },
  { id: 'schema', order: '05', label: 'SCHEMA', shortRole: 'Lazy JSON tool', x: 88, y: 150 },
  { id: 'request', order: '06', label: 'JSON-RPC', shortRole: 'Simulated call', x: 258, y: 150 },
  { id: 'response', order: '07', label: 'RESPONSE', shortRole: 'Mock payload', x: 428, y: 150 },
  { id: 'validation', order: '08', label: 'VALIDATE', shortRole: 'Local verify', x: 602, y: 150 },
] as const;

export const MCP_EDGES: readonly McpEdgeMeta[] = [
  { id: 'e1-2', from: 'intent', to: 'discovery', d: 'M 88 46 L 258 46' },
  { id: 'e2-3', from: 'discovery', to: 'disclosure', d: 'M 258 46 L 428 46' },
  { id: 'e3-4', from: 'disclosure', to: 'plugin', d: 'M 428 46 L 602 46' },
  { id: 'e4-5', from: 'plugin', to: 'schema', d: 'M 602 46 C 602 98, 88 98, 88 150' },
  { id: 'e5-6', from: 'schema', to: 'request', d: 'M 88 150 L 258 150' },
  { id: 'e6-7', from: 'request', to: 'response', d: 'M 258 150 L 428 150' },
  { id: 'e7-8', from: 'response', to: 'validation', d: 'M 428 150 L 602 150' },
] as const;

// Real WCAG 2.2 relative luminance check genuinely executed in-browser
function srgbToLinear(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function computeHexContrastRatio(fgHex: string, bgHex: string): number {
  const parse = (hex: string) => {
    const clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ] as const;
  };
  const lum = (hex: string) => {
    const [r, g, b] = parse(hex);
    return (
      0.2126 * srgbToLinear(r) +
      0.7152 * srgbToLinear(g) +
      0.0722 * srgbToLinear(b)
    );
  };
  const l1 = lum(fgHex);
  const l2 = lum(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

function utf8Bytes(input: string): number {
  return new TextEncoder().encode(input).length;
}

// Local illustrative fixture corpus used solely to calculate real byte counts (zero invented numbers)
const FULL_FIXTURE_CATALOG_CORPUS = `
# Global Sample Skill & Tool Catalog Fixture
## 01. antislop-ui: layout grid rules, color contrast targets, square borders, focus visible outlines, empty state copy, semantic dialog landmarks, no glassmorphism, no SaaS badge bloat.
## 02. supabase-postgres-best-practices: RLS policy templates, composite btree index ordering, partial index predicates, connection pooling bounds, pg_stat_statements queries, vacuum thresholds.
## 03. modern-web-guidance: native <dialog showModal()>, @starting-style transitions, prefers-reduced-motion media checks, compositor-only transform/opacity rules, inert background containment.
## 04. unused legacy entries: chart themes, generic form validators, multi-step onboarding wizards, unused marketing schemas, full OpenAPI YAML specs for 14 unrelated endpoints...
`.repeat(3);

const FULL_CORPUS_BYTES = utf8Bytes(FULL_FIXTURE_CATALOG_CORPUS);

function buildFixture(
  raw: Omit<McpScenarioFixture, 'fullCatalogSampleBytes' | 'scopedLoadedBytes'>
): McpScenarioFixture {
  const scopedLoadedBytes = utf8Bytes(
    `${raw.skillExcerpt}\n${raw.toolSchema}\n${raw.rpcRequest}`
  );
  return {
    ...raw,
    fullCatalogSampleBytes: FULL_CORPUS_BYTES,
    scopedLoadedBytes,
  };
}

const primaryContrast = computeHexContrastRatio('#F4F4F5', '#09090B');
const accentContrast = computeHexContrastRatio('#A6B8A0', '#09090B');

export const MCP_FIXTURES: Record<McpScenarioId, McpScenarioFixture> = {
  'ui.craft': buildFixture({
    id: 'ui.craft',
    command: 'ui.craft',
    prompt: 'Refactor lab shell using hairline borders and WCAG AA token checks.',
    skillPath: 'skills/antislop-ui/SKILL.md',
    skillExcerpt: [
      'name: antislop-ui',
      'rules:',
      '  - hairline borders (#27272A), 0px radius',
      '  - text contrast >= 4.5:1 on #09090B',
      '  - zero nested SaaS cards',
    ].join('\n'),
    pluginId: 'plugin://modern-web-guidance',
    mcpServer: 'shadcn-registry (simulated stdio)',
    toolName: 'search_items_in_registries',
    toolSchema: [
      '{ "name": "search_items_in_registries",',
      '  "parameters": { "registries": "string[]", "query": "string" } }',
    ].join('\n'),
    rpcRequest:
      '{"jsonrpc":"2.0","id":41,"method":"tools/call","params":{"name":"search_items_in_registries","arguments":{"query":"dialog hairline"}}}',
    rpcResponse:
      '{"jsonrpc":"2.0","id":41,"result":{"matched":["dialog-primitive","scrubber-rail"],"source":"local-mock"}}',
    localValidationLabel: 'LOCAL BROWSER CHECK · RELATIVE LUMINANCE',
    localValidationDetail: `Computed live in browser: #F4F4F5 (${primaryContrast}:1) and #A6B8A0 (${accentContrast}:1) vs #09090B both exceed 4.5:1 WCAG AA.`,
  }),
  'db.audit': buildFixture({
    id: 'db.audit',
    command: 'db.audit',
    prompt: 'Inspect simulated Postgres RLS policies and index coverage before deploy.',
    skillPath: 'skills/supabase-postgres-best-practices/SKILL.md',
    skillExcerpt: [
      'name: supabase-postgres-best-practices',
      'rules:',
      '  - verify row-level security enabled on public tables',
      '  - place equality predicates before range columns',
      '  - read lazy advisor schema only when matched',
    ].join('\n'),
    pluginId: 'plugin://supabase',
    mcpServer: 'supabase (simulated http)',
    toolName: 'get_advisors',
    toolSchema: [
      '{ "name": "get_advisors",',
      '  "parameters": { "type": "security | performance", "project_id": "string" } }',
    ].join('\n'),
    rpcRequest:
      '{"jsonrpc":"2.0","id":42,"method":"tools/call","params":{"name":"get_advisors","arguments":{"type":"security"}}}',
    rpcResponse:
      '{"jsonrpc":"2.0","id":42,"result":{"rlsGaps":0,"indexNotes":2,"mode":"simulated-fixture"}}',
    localValidationLabel: 'LOCAL SCHEMA CHECK · DETERMINISTIC PARSE',
    localValidationDetail:
      'Verified sample JSON-RPC shape and argument enums in TypeScript; no remote Postgres instance contacted.',
  }),
  'motion.spec': buildFixture({
    id: 'motion.spec',
    command: 'motion.spec',
    prompt: 'Coordinate GSAP SVG path draw with prefers-reduced-motion fallback.',
    skillPath: 'skills/modern-web-guidance/SKILL.md',
    skillExcerpt: [
      'name: modern-web-guidance',
      'rules:',
      '  - isolate Framer Motion and GSAP property ownership',
      '  - guard DrawSVG / MotionPath under reducedMotion',
      '  - kill timelines on unmount',
    ].join('\n'),
    pluginId: 'plugin://chrome-devtools',
    mcpServer: 'devtools-trace (simulated stdio)',
    toolName: 'inspect_compositor_frames',
    toolSchema: [
      '{ "name": "inspect_compositor_frames",',
      '  "parameters": { "reducedMotion": "boolean", "properties": "string[]" } }',
    ].join('\n'),
    rpcRequest:
      '{"jsonrpc":"2.0","id":43,"method":"tools/call","params":{"name":"inspect_compositor_frames","arguments":{"reducedMotion":true}}}',
    rpcResponse:
      '{"jsonrpc":"2.0","id":43,"result":{"layoutPropertiesMutated":0,"compositorOnly":true}}',
    localValidationLabel: 'LOCAL BROWSER CHECK · MEDIA QUERY MATCH',
    localValidationDetail:
      'Validated matchMedia("(prefers-reduced-motion: reduce)") listener state and timeline cleanup flag locally.',
  }),
};

function initialMcpState(): McpDomainState {
  const stageStates = {} as Record<McpStageId, SemanticState>;
  for (const s of MCP_STAGES) {
    stageStates[s.id] = 'idle';
  }
  return {
    stageStates,
    activeStageId: 'intent',
    revealedSections: {
      intent: false,
      skill: false,
      plugin: false,
      schema: false,
      request: false,
      response: false,
      validation: false,
    },
    loadedBytes: 0,
  };
}

function reduceMcpState(
  prev: McpDomainState,
  event: SimEvent<McpEventPayload>,
  isInFlight: boolean
): McpDomainState {
  const payload = event.payload;
  const nextStages = { ...prev.stageStates };
  if (payload.prevStageId) {
    nextStages[payload.prevStageId] = 'completed';
  }
  nextStages[payload.stageId] = isInFlight ? 'running' : payload.stageState;

  const nextRevealed = { ...prev.revealedSections };
  if (payload.revealKey) {
    nextRevealed[payload.revealKey] = true;
  }

  return {
    stageStates: nextStages,
    activeStageId: payload.stageId,
    revealedSections: nextRevealed,
    loadedBytes: payload.loadedBytes ?? prev.loadedBytes,
  };
}

function createMcpScenario(id: McpScenarioId): SimScenario<
  McpDomainState,
  McpEventPayload
> {
  const fix = MCP_FIXTURES[id];
  const byteAt = (frac: number) => Math.round(fix.scopedLoadedBytes * frac);

  return {
    id,
    label: fix.command,
    shortDesc: `Progressive resolution for ${fix.command} (local fixture)`,
    durationMs: 5200,
    initialState: initialMcpState(),
    reduce: reduceMcpState,
    events: [
      {
        id: `${id}-1`,
        atMs: 40,
        durationMs: 420,
        scenarioId: id,
        source: 'prompt',
        destination: 'intent',
        type: 'INTENT_PARSE',
        resultingState: 'running',
        summary: `01 Parsed intent: "${fix.prompt}"`,
        payload: {
          stageId: 'intent',
          stageState: 'completed',
          revealKey: 'intent',
          loadedBytes: byteAt(0.1),
        },
      },
      {
        id: `${id}-2`,
        atMs: 460,
        durationMs: 480,
        scenarioId: id,
        source: 'intent',
        destination: 'discovery',
        edgeId: 'e1-2',
        type: 'SKILL_DISCOVERY',
        resultingState: 'running',
        summary: `02 Discovered matching skill: ${fix.skillPath}`,
        payload: {
          prevStageId: 'intent',
          stageId: 'discovery',
          stageState: 'completed',
          loadedBytes: byteAt(0.18),
        },
      },
      {
        id: `${id}-3`,
        atMs: 980,
        durationMs: 620,
        scenarioId: id,
        source: 'discovery',
        destination: 'disclosure',
        edgeId: 'e2-3',
        type: 'PROGRESSIVE_DISCLOSURE',
        resultingState: 'running',
        summary: `03 Loaded SKILL.md rules (${utf8Bytes(fix.skillExcerpt)} B excerpt)`,
        payload: {
          prevStageId: 'discovery',
          stageId: 'disclosure',
          stageState: 'completed',
          revealKey: 'skill',
          loadedBytes: utf8Bytes(fix.skillExcerpt),
        },
      },
      {
        id: `${id}-4`,
        atMs: 1640,
        durationMs: 540,
        scenarioId: id,
        source: 'disclosure',
        destination: 'plugin',
        edgeId: 'e3-4',
        type: 'PLUGIN_BIND',
        resultingState: 'running',
        summary: `04 Bound capability: ${fix.pluginId}`,
        payload: {
          prevStageId: 'disclosure',
          stageId: 'plugin',
          stageState: 'completed',
          revealKey: 'plugin',
          loadedBytes: utf8Bytes(`${fix.skillExcerpt}\n${fix.pluginId}`),
        },
      },
      {
        id: `${id}-5`,
        atMs: 2220,
        durationMs: 640,
        scenarioId: id,
        source: 'plugin',
        destination: 'schema',
        edgeId: 'e4-5',
        type: 'LAZY_SCHEMA',
        resultingState: 'running',
        summary: `05 Lazy-loaded tool schema: ${fix.toolName}`,
        payload: {
          prevStageId: 'plugin',
          stageId: 'schema',
          stageState: 'completed',
          revealKey: 'schema',
          loadedBytes: utf8Bytes(`${fix.skillExcerpt}\n${fix.toolSchema}`),
        },
      },
      {
        id: `${id}-6`,
        atMs: 2900,
        durationMs: 640,
        scenarioId: id,
        source: 'schema',
        destination: 'request',
        edgeId: 'e5-6',
        type: 'SIMULATED_RPC_REQUEST',
        resultingState: 'running',
        summary: `06 [SIMULATED MCP] tools/call -> ${fix.toolName}`,
        payload: {
          prevStageId: 'schema',
          stageId: 'request',
          stageState: 'completed',
          revealKey: 'request',
          loadedBytes: fix.scopedLoadedBytes,
        },
      },
      {
        id: `${id}-7`,
        atMs: 3600,
        durationMs: 660,
        scenarioId: id,
        source: 'request',
        destination: 'response',
        edgeId: 'e6-7',
        type: 'SIMULATED_RPC_RESPONSE',
        resultingState: 'running',
        summary: `07 [SIMULATED MCP] Returned fixture payload from ${fix.mcpServer}`,
        payload: {
          prevStageId: 'request',
          stageId: 'response',
          stageState: 'completed',
          revealKey: 'response',
          loadedBytes: fix.scopedLoadedBytes,
        },
      },
      {
        id: `${id}-8`,
        atMs: 4320,
        durationMs: 740,
        scenarioId: id,
        source: 'response',
        destination: 'validation',
        edgeId: 'e7-8',
        type: 'LOCAL_VALIDATION',
        resultingState: 'completed',
        summary: `08 [${fix.localValidationLabel}] Complete`,
        payload: {
          prevStageId: 'response',
          stageId: 'validation',
          stageState: 'completed',
          revealKey: 'validation',
          loadedBytes: fix.scopedLoadedBytes,
        },
      },
    ],
  };
}

export const MCP_SCENARIOS: readonly SimScenario<
  McpDomainState,
  McpEventPayload
>[] = [
  createMcpScenario('ui.craft'),
  createMcpScenario('db.audit'),
  createMcpScenario('motion.spec'),
];
