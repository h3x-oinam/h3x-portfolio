import type { AvailabilityStatus } from './site-config';

export type WorkspaceDirectoryId =
  | 'selected-work'
  | 'experiments'
  | 'field-notes';

export type ExperimentId =
  | 'swarm-orchestrator'
  | 'mcp-skill-runtime'
  | 'md-directive-engine';

export interface WorkspaceDirectory {
  id: WorkspaceDirectoryId;
  path: string;
  label: string;
  summary: string;
  status: AvailabilityStatus;
  placeholderDetail: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  year: string;
  directory: WorkspaceDirectoryId;
  category: string;
  description: string;
  technicalNote: string;
  stack: string[];
  featured: boolean;
  publicationStatus: AvailabilityStatus;
  demoStatus: AvailabilityStatus;
  demoType: ExperimentId;
  liveUrlStatus: AvailabilityStatus;
  liveUrl?: string;
}

export interface ProjectCodeSnippet {
  lines: readonly string[];
  highlightLines: readonly number[];
}

export const PROJECT_CODE_SNIPPETS: Record<ExperimentId, ProjectCodeSnippet> = {
  'swarm-orchestrator': {
    highlightLines: [4, 7],
    lines: [
      '// experiment: swarm-orchestrator',
      '',
      'await swarm.dispatch({',
      '  coordinator: "core-lead",',
      '  workers: ["arch", "build", "verify"],',
      '  workspace: "share",',
      '  board: "@mention + monitor",',
      '});',
    ],
  },
  'mcp-skill-runtime': {
    highlightLines: [4, 7],
    lines: [
      '// experiment: mcp-skill-runtime',
      '',
      'const runtime = await resolve(intent, {',
      '  skill: "SKILL.md (lazy load)",',
      '  plugin: "plugin://core-ui",',
      '  mcp: { transport: "stdio" },',
      '  call: "tools/call -> verified",',
      '});',
    ],
  },
  'md-directive-engine': {
    highlightLines: [4, 8],
    lines: [
      '// experiment: md-directive-engine',
      '',
      'const policy = compileDirectives([',
      '  "AGENTS.md",',
      '  "docs/DESIGN_DIRECTIVE.md",',
      '  "docs/MOTION_DIRECTIVE.md",',
      '  "plugins/*.json + hooks",',
      ']);',
    ],
  },
};

export const WORKSPACE_DIRECTORIES: readonly WorkspaceDirectory[] = [
  {
    id: 'selected-work',
    path: 'selected-work/',
    label: 'Selected Work',
    summary: 'Shipped software products and engineering case studies.',
    status: 'coming-soon',
    placeholderDetail:
      'Detailed software case studies are being curated and documented.',
  },
  {
    id: 'experiments',
    path: 'experiments/',
    label: 'Experiments',
    summary:
      'Interactive multi-agent swarm topologies, MCP skill runtimes, and Markdown directive systems.',
    status: 'available',
    placeholderDetail:
      'Interactive experiments are available directly in the workspace.',
  },
  {
    id: 'field-notes',
    path: 'field-notes/',
    label: 'Field Notes',
    summary:
      'Writing on artificial intelligence, creative engineering, and philosophy.',
    status: 'coming-soon',
    placeholderDetail: 'Field notes and essays are not published yet.',
  },
] as const;

export const PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'swarm-orchestrator',
    slug: 'swarm-orchestrator',
    title: 'SWARM ORCHESTRATOR',
    year: '2026',
    directory: 'experiments',
    category: 'Multi-Agent Swarm',
    description:
      'Live multi-agent topology where a coordinator dispatches parallel workers in isolated workspaces over a shared @mention message board.',
    technicalNote:
      'Interactive SVG signal routing with parallel, sharded, and stall-recovery modes.',
    stack: ['Swarm', 'Worktrees', 'Message Board'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'swarm-orchestrator',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'mcp-skill-runtime',
    slug: 'mcp-skill-runtime',
    title: 'MCP × SKILL RUNTIME',
    year: '2026',
    directory: 'experiments',
    category: 'Protocol Runtime',
    description:
      'Interactive execution rail tracing progressive SKILL.md disclosure, plugin resolution, lazy MCP tool schemas, and verified JSON-RPC calls.',
    technicalNote:
      'Zero external requests; inspect real-time token budgets and tool bindings per intent.',
    stack: ['MCP', 'SKILL.md', 'Plugins'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'mcp-skill-runtime',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'md-directive-engine',
    slug: 'md-directive-engine',
    title: 'MD DIRECTIVE ENGINE',
    year: '2026',
    directory: 'experiments',
    category: 'Agent Architecture',
    description:
      'Layered Markdown instruction compiler combining AGENTS.md, design directives, motion specs, plugins, and hooks into deterministic agent guardrails.',
    technicalNote:
      'Toggle instruction layers to trace compiled constraints and copy the active manifest.',
    stack: ['AGENTS.md', 'Rules', 'Hooks'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'md-directive-engine',
    liveUrlStatus: 'coming-soon',
  },
] as const;
