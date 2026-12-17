export type ProjectDemoType =
  | 'construct'
  | 'flip-tip'
  | 'hot-slice'
  | 'impossible-toggle'
  | 'make-it-pop'
  | 'magnetic-dock'
  | 'sonic-scrubber'
  | 'dial-shader';

export interface PortfolioProject {
  id: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  stack: string[];
  featured: boolean;
  demoType: ProjectDemoType;
  liveUrl: string;
}

export interface AmaEntry {
  id: string;
  question: string;
  answer: string;
  askedBy: string;
  date: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const PROFILE = {
  firstName: 'Mister',
  lastName: 'Oinam',
  roles: [
    'DEVELOPER · BUILDER · MAKER',
    'AI WEB & MOBILE APPS · HOSTED ON VERCEL',
  ] as const,
  email: 'hello@misteroinam.dev',
  locationLabel: "CRAFTIN' IN MANIPUR, IN",
  gameStatus: 'NO RECENT GAME',
  temperature: '24.2°C',
  coordinates: '24.8170° N, 93.9368° E',
  copyright: '© 2026 OINAM',
  revision: 'REV 8C5B83A',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'x',
    label: 'X / Twitter',
    handle: '@misteroinam',
    href: 'https://x.com/misteroinam',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/misteroinam',
    href: 'https://github.com/misteroinam',
  },
  {
    id: 'codepen',
    label: 'CodePen',
    handle: 'codepen.io/misteroinam',
    href: 'https://codepen.io',
  },
  {
    id: 'vercel',
    label: 'Vercel',
    handle: 'vercel.com',
    href: 'https://vercel.com',
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'the-construct-not-found',
    title: 'THE CONSTRUCT: NOT FOUND',
    year: '2026',
    category: 'Spatial 404',
    summary:
      'An interactive spatial 404 void inspired by monochrome projection rooms—hover or click coordinates to collapse and restore missing route nodes.',
    stack: ['Next.js', 'CSS Grid', 'Framer Motion'],
    featured: true,
    demoType: 'construct',
    liveUrl: 'https://vercel.com',
  },
  {
    id: 'flip-to-tip',
    title: 'FLIP TO TIP',
    year: '2026',
    category: 'Tactile UI',
    summary:
      'A physical-feeling 3D flip card micro-interaction for tipping creators with spring momentum, haptic audio ticks, and instant coin increments.',
    stack: ['React 19', 'Spring Physics', 'Web Audio'],
    featured: true,
    demoType: 'flip-tip',
    liveUrl: 'https://vercel.com',
  },
  {
    id: 'hot-slice',
    title: 'HOT SLICE',
    year: '2025',
    category: 'Kinetic Toy',
    summary:
      'Radial tension slicer where every wedge snaps out on a damped spring arc—built to test radial hit-testing and angular velocity feel.',
    stack: ['SVG Geometry', 'Framer Motion', 'TypeScript'],
    featured: true,
    demoType: 'hot-slice',
    liveUrl: 'https://vercel.com',
  },
  {
    id: 'impossible-toggle',
    title: 'IMPOSSIBLE TOGGLE',
    year: '2025',
    category: 'Playful Control',
    summary:
      'A stubborn mechanical toggle switch that refuses to stay on—complete with playful spring pushback and escalating resistance states.',
    stack: ['Framer Motion', 'State Machine', 'Web Audio'],
    featured: true,
    demoType: 'impossible-toggle',
    liveUrl: 'https://vercel.com',
  },
  {
    id: 'make-it-pop',
    title: 'MAKE IT POP',
    year: '2025',
    category: 'Typography',
    summary:
      'Elastic letterform playground exploring spring-staggered kerning, variable scale compression, and tactile click-to-pop bursts.',
    stack: ['Tailwind v4', 'Motion Springs', 'SVG'],
    featured: true,
    demoType: 'make-it-pop',
    liveUrl: 'https://vercel.com',
  },
  {
    id: 'magnetic-dock',
    title: 'MAGNETIC DOCK',
    year: '2025',
    category: 'Pointer Physics',
    summary:
      'Sub-pixel magnification dock tuned with Gaussian falloff curves and damped spring recovery for effortless keyboard and pointer parity.',
    stack: ['React', 'MotionValues', 'A11y'],
    featured: false,
    demoType: 'magnetic-dock',
    liveUrl: 'https://vercel.com',
  },
  {
    id: 'sonic-scrubber',
    title: 'SONIC SCRUBBER',
    year: '2025',
    category: 'Audio Interface',
    summary:
      'Precision timeline dial with synthesized micro-detents generated purely through Web Audio oscillators—zero external audio files.',
    stack: ['Web Audio API', 'Pointer Events', 'TypeScript'],
    featured: false,
    demoType: 'sonic-scrubber',
    liveUrl: 'https://vercel.com',
  },
  {
    id: 'dial-a-shader',
    title: 'DIAL-A-SHADER',
    year: '2024',
    category: 'Visual Study',
    summary:
      'Minimalist monochrome halftone and dither intensity dial crafted for editorial hero compositions without heavy GPU overhead.',
    stack: ['CSS Filters', 'SVG Noise', 'React'],
    featured: false,
    demoType: 'dial-shader',
    liveUrl: 'https://vercel.com',
  },
];

export const INITIAL_AMA_ENTRIES: AmaEntry[] = [
  {
    id: 'ama-1',
    question: 'Why the clouded leopard mascot?',
    answer:
      'The clouded leopard (Neofelis nebulosa) is the state animal of Manipur. Quiet, agile, and happiest perched somewhere high with a clean view—much like late-night prototyping sessions.',
    askedBy: 'Rohan',
    date: 'DEC 2026',
  },
  {
    id: 'ama-2',
    question: 'What is your go-to stack for shipping AI web & mobile apps fast?',
    answer:
      'Next.js App Router, strict TypeScript, Tailwind CSS v4, Framer Motion for tactile springs, and Expo when going native—deployed straight to Vercel with zero ceremony.',
    askedBy: 'Mei',
    date: 'NOV 2026',
  },
  {
    id: 'ama-3',
    question: 'How do you tune micro-interactions so they feel crisp instead of sluggish?',
    answer:
      'High stiffness (380–460) paired with firm damping (26–32), animating only transform and opacity, and keeping routine feedback under 180ms.',
    askedBy: 'Alex',
    date: 'OCT 2026',
  },
];
