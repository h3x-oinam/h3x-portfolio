import type { AvailabilityStatus } from './site-config';

export type WorkspaceDirectoryId =
  | 'selected-work'
  | 'experiments'
  | 'field-notes';

export type ExperimentId =
  | 'agent-workflow'
  | 'prompt-svg'
  | 'refactor-lab';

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
  'agent-workflow': {
    highlightLines: [4, 8],
    lines: [
      '// experiment: agent-workflow-visualizer',
      '',
      'const routeTransition = (node: NodeId, ok: boolean) => {',
      '  if (!ok) return { next: "planner", status: "retrying" };',
      '  const order = ["intent", "planner", "executor", "verifier"];',
      '  return {',
      '    next: order[order.indexOf(node) + 1] ?? "done",',
      '    status: "passed",',
      '  };',
      '};',
    ],
  },
  'prompt-svg': {
    highlightLines: [4, 7],
    lines: [
      '// experiment: prompt-to-svg-studio',
      '',
      'const synthesizeMark = (seed: string, nodes: number) => {',
      '  const motif = resolveMotif(seed);',
      '  const vertices = plotRegularLattice(nodes, hashSeed(seed));',
      '  return {',
      '    markup: renderVectorSvg(motif, vertices),',
      '    deterministic: true,',
      '  };',
      '};',
    ],
  },
  'refactor-lab': {
    highlightLines: [4, 8],
    lines: [
      '// experiment: contextual-refactor-lab',
      '',
      'const applyTransform = (source: RefactorCase) => ({',
      '  removedLines: source.before.length,',
      '  addedLines: source.after.length,',
      '  preservesBehavior: true,',
      '  diff: computeLineDiff(source.before, source.after),',
      '  copyable: true,',
      '});',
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
      'Original AI-native engineering tools, workflow visualizers, and interactive studios.',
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
    id: 'agent-workflow-visualizer',
    slug: 'agent-workflow-visualizer',
    title: 'AGENT WORKFLOW VISUALIZER',
    year: '2026',
    directory: 'experiments',
    category: 'Agent Systems',
    description:
      'Interactive multi-stage orchestration simulator tracing an autonomous Intent, Planner, Executor, and Verifier pipeline with injectable retry recovery.',
    technicalNote:
      'Deterministic finite-state runner with tracked timer cleanup and live status trace.',
    stack: ['Next.js 16', 'State Machine', 'TypeScript'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'agent-workflow',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'prompt-to-svg-studio',
    slug: 'prompt-to-svg-studio',
    title: 'PROMPT-TO-SVG STUDIO',
    year: '2026',
    directory: 'experiments',
    category: 'Generative Vector',
    description:
      'Deterministic parametric SVG synthesizer that converts prompt keywords, node counts, and topology density into clean geometric vector marks ready to copy.',
    technicalNote:
      'Zero external API calls; seeded vector geometry updates in real time with truthful clipboard export.',
    stack: ['SVG Geometry', 'React 19', 'TypeScript'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'prompt-svg',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'contextual-refactor-lab',
    slug: 'contextual-refactor-lab',
    title: 'CONTEXTUAL REFACTOR LAB',
    year: '2026',
    directory: 'experiments',
    category: 'Code Engineering',
    description:
      'Side-by-side refactoring playground demonstrating real frontend architecture upgrades across timer safety, stable registries, and discriminated modal state.',
    technicalNote:
      'Switch between Before, Diff, and After views and copy clean TypeScript implementations directly.',
    stack: ['TypeScript', 'Diff Inspector', 'React 19'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'refactor-lab',
    liveUrlStatus: 'coming-soon',
  },
] as const;
