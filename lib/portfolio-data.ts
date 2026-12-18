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
      '  ".agents/skills/h3x-engineering/SKILL.md",',
      '  "app/globals.css",',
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
      'Minimalist multi-agent swarm, MCP skill runtime, and Markdown directive concepts.',
    status: 'available',
    placeholderDetail:
      'Experiments are displayed directly inside the workspace.',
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
      'Coordinate autonomous coding agents across isolated worktrees over a shared message board.',
    technicalNote:
      'Coordinator, specialist workers, stall watchdog, and @mention handoffs.',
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
      'Discover scoped SKILL.md instructions and bind lazy MCP tool schemas on demand.',
    technicalNote:
      'Progressive skill loading paired with scoped JSON-RPC tool discovery.',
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
      'Compile AGENTS.md, design specs, and hooks into layered engineering rules.',
    technicalNote:
      'Deterministic instruction precedence across docs, skills, and checks.',
    stack: ['AGENTS.md', 'Rules', 'Hooks'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'md-directive-engine',
    liveUrlStatus: 'coming-soon',
  },
] as const;
