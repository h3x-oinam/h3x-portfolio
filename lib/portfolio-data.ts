import type { AvailabilityStatus } from './site-config';

export type WorkspaceDirectoryId =
  | 'selected-work'
  | 'experiments'
  | 'field-notes';

export type ExperimentId =
  | 'construct'
  | 'flip-tip'
  | 'hot-slice'
  | 'impossible-toggle'
  | 'make-it-pop'
  | 'magnetic-dock'
  | 'sonic-scrubber'
  | 'dial-shader';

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
  construct: {
    highlightLines: [4, 7],
    lines: [
      '// experiment: the-construct-not-found',
      '',
      'const toggleNode = (grid: Set<number>, idx: number) => {',
      '  if (grid.has(idx)) grid.delete(idx);',
      '  else grid.add(idx);',
      '  return Array.from(grid).sort();',
      '};',
      '',
      'export const construct = {',
      '  matrix: [4, 3],',
      '  missingRoute: 404,',
      '  deterministic: true,',
      '};',
    ],
  },
  'flip-tip': {
    highlightLines: [4, 8],
    lines: [
      '// experiment: flip-to-tip',
      '',
      'const springCard = {',
      '  rotateX: flipped ? 180 : 0,',
      '  stiffness: 320,',
      '  damping: 24,',
      '};',
      'const confirmTip = (amount: 3 | 5 | 10) => ({',
      '  amount,',
      '  perspective: "preserve-3d",',
      '  tactile: true,',
      '});',
    ],
  },
  'hot-slice': {
    highlightLines: [4, 8],
    lines: [
      '// experiment: hot-slice',
      '',
      'const wedgeOffset = (index: number, pulled: boolean) => {',
      '  const midAngle = ((index * 60 + 30) - 90) * (Math.PI / 180);',
      '  return {',
      '    x: pulled ? Math.cos(midAngle) * 10 : 0,',
      '    y: pulled ? Math.sin(midAngle) * 10 : 0,',
      '    keyboardOperable: true,',
      '  };',
      '};',
    ],
  },
  'impossible-toggle': {
    highlightLines: [4, 7],
    lines: [
      '// experiment: impossible-toggle',
      '',
      'const resistSwitch = (schedule: Scheduler) => {',
      '  setEngaged(true);',
      '  schedule(() => {',
      '    setEngaged(false);',
      '  }, 420); // cancelled cleanly on unmount',
      '};',
      '',
      'export const state = { prefersOff: true };',
    ],
  },
  'make-it-pop': {
    highlightLines: [4, 6],
    lines: [
      '// experiment: make-it-pop',
      '',
      'const burstKeyframes = {',
      '  scale: [1, 1.28, 0.94, 1],',
      '  rotate: [0, -6, 5, 0],',
      '  stiffness: 460,',
      '  damping: 20,',
      '};',
      '',
      'export const letters = ["P", "O", "P", "!"];',
    ],
  },
  'magnetic-dock': {
    highlightLines: [3, 6],
    lines: [
      '// experiment: magnetic-dock',
      '',
      '// status: INITIALIZATION PENDING',
      'export const spec = {',
      '  falloff: "gaussian",',
      '  status: "coming-soon",',
      '  keyboardParity: true,',
      '};',
    ],
  },
  'sonic-scrubber': {
    highlightLines: [3, 6],
    lines: [
      '// experiment: sonic-scrubber',
      '',
      '// status: INITIALIZATION PENDING',
      'export const spec = {',
      '  synthesis: "web-audio-oscillator",',
      '  status: "coming-soon",',
      '  externalAssets: 0,',
      '};',
    ],
  },
  'dial-shader': {
    highlightLines: [3, 6],
    lines: [
      '// experiment: dial-a-shader',
      '',
      '// status: INITIALIZATION PENDING',
      'export const spec = {',
      '  rendering: "css-svg-dither",',
      '  status: "coming-soon",',
      '  gpuOverhead: "minimal",',
      '};',
    ],
  },
};

export const WORKSPACE_DIRECTORIES: readonly WorkspaceDirectory[] = [
  {
    id: 'selected-work',
    path: 'selected-work/',
    label: 'Selected Work',
    summary: 'Engineering case studies and shipped software systems.',
    status: 'coming-soon',
    placeholderDetail:
      'Detailed software case studies are being curated and documented.',
  },
  {
    id: 'experiments',
    path: 'experiments/',
    label: 'Experiments',
    summary: 'Interactive interface prototypes, motion studies, and tactile controls.',
    status: 'available',
    placeholderDetail: 'Interactive experiments are available directly in the workspace.',
  },
  {
    id: 'field-notes',
    path: 'field-notes/',
    label: 'Field Notes',
    summary: 'Writing on artificial intelligence, creative engineering, and philosophy.',
    status: 'coming-soon',
    placeholderDetail: 'Field notes and essays are not published yet.',
  },
] as const;

export const PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'the-construct-not-found',
    slug: 'the-construct-not-found',
    title: 'THE CONSTRUCT: NOT FOUND',
    year: '2026',
    directory: 'experiments',
    category: 'Spatial 404',
    description:
      'An interactive spatial 404 grid inspired by monochrome projection rooms. Toggle coordinates to collapse and restore missing route nodes.',
    technicalNote:
      'Built with deterministic node state and tactile grid feedback without layout shift.',
    stack: ['Next.js', 'CSS Grid', 'Framer Motion'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'construct',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'flip-to-tip',
    slug: 'flip-to-tip',
    title: 'FLIP TO TIP',
    year: '2026',
    directory: 'experiments',
    category: 'Tactile UI',
    description:
      'A physical-feeling 3D flip card interaction for tipping creators with spring momentum, optional micro-audio ticks, and instant amount selection.',
    technicalNote:
      'Uses 3D perspective transforms and spring damping tuned for crisp flip confirmation.',
    stack: ['React 19', 'Spring Physics', 'Web Audio'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'flip-tip',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'hot-slice',
    slug: 'hot-slice',
    title: 'HOT SLICE',
    year: '2025',
    directory: 'experiments',
    category: 'Kinetic Toy',
    description:
      'Radial tension slicer where every wedge detaches along a damped spring vector. Built to explore radial geometry and tactile precision.',
    technicalNote:
      'Each SVG wedge exposes semantic button controls and keyboard activation alongside pointer clicks.',
    stack: ['SVG Geometry', 'Framer Motion', 'TypeScript'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'hot-slice',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'impossible-toggle',
    slug: 'impossible-toggle',
    title: 'IMPOSSIBLE TOGGLE',
    year: '2025',
    directory: 'experiments',
    category: 'Playful Control',
    description:
      'A stubborn mechanical toggle switch that refuses to stay on, with spring pushback and escalating resistance messages.',
    technicalNote:
      'Tracked timer cleanup guarantees no ghost state or sound after dialog dismissal.',
    stack: ['Framer Motion', 'State Machine', 'Web Audio'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'impossible-toggle',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'make-it-pop',
    slug: 'make-it-pop',
    title: 'MAKE IT POP',
    year: '2025',
    directory: 'experiments',
    category: 'Typography',
    description:
      'Elastic letterform playground exploring spring-staggered scale bursts and tactile click-to-pop response.',
    technicalNote:
      'Respects reduced-motion preferences while keeping clear active state feedback.',
    stack: ['Tailwind v4', 'Motion Springs', 'React'],
    featured: true,
    publicationStatus: 'available',
    demoStatus: 'available',
    demoType: 'make-it-pop',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'magnetic-dock',
    slug: 'magnetic-dock',
    title: 'MAGNETIC DOCK',
    year: '2025',
    directory: 'experiments',
    category: 'Pointer Physics',
    description:
      'Sub-pixel magnification dock exploring Gaussian falloff curves and keyboard parity.',
    technicalNote: 'Scheduled for isolated experiment implementation.',
    stack: ['React', 'MotionValues', 'A11y'],
    featured: false,
    publicationStatus: 'coming-soon',
    demoStatus: 'coming-soon',
    demoType: 'magnetic-dock',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'sonic-scrubber',
    slug: 'sonic-scrubber',
    title: 'SONIC SCRUBBER',
    year: '2025',
    directory: 'experiments',
    category: 'Audio Interface',
    description:
      'Precision timeline dial with synthesized micro-detents generated via Web Audio oscillators.',
    technicalNote: 'Scheduled for isolated experiment implementation.',
    stack: ['Web Audio API', 'Pointer Events', 'TypeScript'],
    featured: false,
    publicationStatus: 'coming-soon',
    demoStatus: 'coming-soon',
    demoType: 'sonic-scrubber',
    liveUrlStatus: 'coming-soon',
  },
  {
    id: 'dial-a-shader',
    slug: 'dial-a-shader',
    title: 'DIAL-A-SHADER',
    year: '2024',
    directory: 'experiments',
    category: 'Visual Study',
    description:
      'Minimalist monochrome halftone and dither intensity dial crafted for lightweight editorial graphics.',
    technicalNote: 'Scheduled for isolated experiment implementation.',
    stack: ['CSS Filters', 'SVG Noise', 'React'],
    featured: false,
    publicationStatus: 'coming-soon',
    demoStatus: 'coming-soon',
    demoType: 'dial-shader',
    liveUrlStatus: 'coming-soon',
  },
] as const;
