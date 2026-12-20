import type { AvailabilityStatus } from './site-config';

export type WorkspaceDirectoryId =
  'selected-work' | 'experiments' | 'field-notes';

export type ExperimentId =
  | 'swarm-orchestrator'
  | 'mcp-skill-runtime'
  | 'md-directive-engine'
  | 'obsidian-graph-memory'
  | 'attested-backup-pipeline';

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
  'obsidian-graph-memory': {
    highlightLines: [4, 7],
    lines: [
      '// experiment: obsidian-graph-memory',
      '',
      'const graph = await memory.sync({',
      '  vault: "obsidian (*.md + [[links]])",',
      '  store: "ladybugdb (local graph)",',
      '  transport: "fastmcp (stdio)",',
      '  ops: ["read", "write", "search"],',
      '});',
    ],
  },
  'attested-backup-pipeline': {
    highlightLines: [4, 6],
    lines: [
      '// experiment: attested-backup-pipeline',
      '',
      'const gate = await monitor.verify({',
      '  source: "restic (encrypted offsite)",',
      '  proof: "ed25519 signature check",',
      '  creds: "none (read-only isolate)",',
      '  alert: "freshness SLA watchdog",',
      '});',
    ],
  },
};

export interface SelectedWorkItem {
  id: string;
  title: string;
  summary: string;
  badge: string;
  status: AvailabilityStatus;
  href?: string;
}

export const SELECTED_WORK: readonly SelectedWorkItem[] = [
  {
    id: 'tac-xpress',
    title: 'TAC-XPRESS',
    summary:
      'All-India freight ops platform: Next.js 16, Drizzle, Supabase, SSE tracking, Razorpay, WhatsApp, and ePoD.',
    badge: 'Live platform',
    status: 'available',
    href: 'https://github.com/tac-xps/tac-xpress-logistic',
  },
  {
    id: 'h3x-portfolio',
    title: 'H3X Portfolio',
    summary:
      'Static-first Next.js 16 workspace with Geist typography, Playwright E2E, and Chromatic visual regression.',
    badge: 'Public repo',
    status: 'available',
    href: 'https://github.com/h3x-oinam/h3x-portfolio',
  },
  {
    id: 'lyk',
    title: 'LYK',
    summary: 'Cross-platform mobile product engineered with strict TypeScript.',
    badge: 'In progress',
    status: 'coming-soon',
  },
  {
    id: 'core-os-learning',
    title: 'Core OS / Learning',
    summary: 'Interactive computing experiments for AI-assisted learning.',
    badge: 'Research',
    status: 'coming-soon',
  },
] as const;

export const WORKSPACE_DIRECTORIES: readonly WorkspaceDirectory[] = [
  {
    id: 'selected-work',
    path: 'selected-work/',
    label: 'Selected Work',
    summary: 'Production software and active engineering work.',
    status: 'available',
    placeholderDetail:
      'Selected work entries are displayed directly inside the workspace.',
  },
  {
    id: 'experiments',
    path: 'experiments/',
    label: 'Experiments',
    summary:
      'Multi-agent orchestration, MCP runtimes, rule compilers, graph memory, and attested ops.',
    status: 'available',
    placeholderDetail:
      'Experiments are displayed directly inside the workspace.',
  },
  {
    id: 'field-notes',
    path: 'field-notes/',
    label: 'Field Notes',
    summary:
      'Engineering notes on full-stack architecture, local AI, and interfaces.',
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
      'Parallel coding agents in isolated worktrees coordinated over a shared message board.',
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
      'On-demand SKILL.md loading wired to scoped JSON-RPC tool discovery over stdio.',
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
      'Rule compiler turning AGENTS.md specs and hooks into enforced repo invariants.',
    technicalNote:
      'Deterministic instruction precedence across docs, skills, and checks.',
    stack: ['AGENTS.md', 'Rules', 'Hooks'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'md-directive-engine',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'obsidian-graph-memory',
    slug: 'obsidian-graph-memory',
    title: 'OBSIDIAN GRAPH MEMORY',
    year: '2026',
    directory: 'experiments',
    category: 'Local Memory',
    description:
      'Obsidian Markdown vault indexed in LadybugDB and queried via FastMCP over stdio.',
    technicalNote:
      'Cross-repo decisions and handoffs synced locally with zero cloud state.',
    stack: ['Obsidian', 'LadybugDB', 'FastMCP'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'obsidian-graph-memory',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'attested-backup-pipeline',
    slug: 'attested-backup-pipeline',
    title: 'ATTESTED BACKUP PIPELINE',
    year: '2026',
    directory: 'experiments',
    category: 'Security / Ops',
    description:
      'Three-repo isolation pairing encrypted offsite Restic snapshots with Ed25519 attestation checks.',
    technicalNote:
      'Ops runs backups, monitor verifies freshness read-only with zero database credentials.',
    stack: ['Restic', 'Ed25519', 'Zero-Creds'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'attested-backup-pipeline',
    liveUrlStatus: 'coming-soon',
  },
] as const;
