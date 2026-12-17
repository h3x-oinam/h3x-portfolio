export type AvailabilityStatus = 'available' | 'coming-soon' | 'hidden';

export interface ProfileChannel {
  id: 'telegram' | 'x';
  label: string;
  status: AvailabilityStatus;
  href?: string;
  handle?: string;
  placeholderTitle: string;
  placeholderDetail: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  summary: string;
  highlights: string[];
}

export const SITE_CONFIG = {
  workspacePath: 'coreoinam',
  name: 'Core Oinam',
  descriptor: 'BUILDER / AI-NATIVE / EXPLORER',
  bio: 'Building at the intersection of artificial intelligence, technology, design and human curiosity.',
  email: {
    label: 'EMAIL',
    address: 'hello@misteroinam.dev',
    status: 'available' as AvailabilityStatus,
    // Pending final owner verification before production release
    ownerVerified: false,
  },
  channels: [
    {
      id: 'telegram',
      label: 'TELEGRAM',
      status: 'coming-soon',
      placeholderTitle: 'Telegram',
      placeholderDetail: 'This profile is not available yet.',
    },
    {
      id: 'x',
      label: 'X',
      status: 'coming-soon',
      placeholderTitle: 'X',
      placeholderDetail: 'This profile is not available yet.',
    },
  ] as readonly ProfileChannel[],
  manifesto: {
    label: '// PERSONAL MANIFEST',
    lines: [
      'Human by nature.',
      'Curious by default.',
      'Building with AI.',
    ] as const,
  },
  copyright: '© 2026 Core Oinam',
  eofMarker: 'EOF_',
  buildDate: process.env.NEXT_PUBLIC_BUILD_DATE || null,
  metadata: {
    title: 'Core Oinam | Builder, AI-Native, Explorer',
    description:
      'Personal digital workspace of Core Oinam: building at the intersection of artificial intelligence, technology, design, and human curiosity.',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  },
  changelog: [
    {
      version: '0.7.0',
      date: '2026-12-17',
      summary: 'Macroscope-inspired inline SVG experiment cards replacing modal dialogs.',
      highlights: [
        'Replaced heavy experiment modal dialogs and GSAP simulation runners with compact inline cards inside ./workspace/experiments/.',
        'Authored three pure CSS and inline SVG loops (Swarm Orchestrator orbits, MCP radar sweep, MD Directive pulse emitter) honoring prefers-reduced-motion and hidden-tab pause.',
        'Tightened copy to concise 1 to 2 line descriptions focused on Core Oinam multi-agent workflows.',
      ],
    },
    {
      version: '0.4.0',
      date: '2026-12-17',
      summary: 'Core Oinam identity refresh and Project I Autonomous Dot Delivery.',
      highlights: [
        'Renamed display identity to Core Oinam (coreoinam) and added concealed hexagonal docking behind the looping neural brand symbol.',
        'Implemented RAF cubic Bezier micro-drone dot delivery for the lowercase i glyph with logo replay and automatic ambient inspection.',
      ],
    },
    {
      version: '0.3.0',
      date: '2026-12-17',
      summary: 'Quiet Intelligence motion system and ambient Steam Reveal navigation.',
      highlights: [
        'Added staggered looping 24x24 Steam Reveal icons above the 4-item primary navigation with zero layout shift.',
        'Introduced one-time IntersectionObserver activation for the Personal Manifest footer and context-aware background code crossfades.',
      ],
    },
    {
      version: '0.2.0',
      date: '2026-12-17',
      summary: 'Terminal Editorial redesign and production architecture baseline.',
      highlights: [
        'Introduced Terminal Editorial design tokens, restrained responsive Instrument Serif typography, and original geometric AI symbol.',
        'Replaced AMA and telemetry footer with Personal Manifest footer and honest availability placeholders.',
        'Migrated dialogs to native <dialog> with centralized modal state, focus containment, and keyboard-accessible experiments.',
        'Upgraded framework baseline to Next.js 16, Bun workflow, throttled Web Audio cleanup, and automated tests.',
      ],
    },
    {
      version: '0.1.0',
      date: '2026-12-16',
      summary: 'Initial interactive portfolio prototype baseline.',
      highlights: [
        'Implemented five interactive UI experiments (Construct, Flip Tip, Hot Slice, Impossible Toggle, Make It Pop).',
      ],
    },
  ] satisfies ChangelogEntry[],
  decorativeCodeLines: [
    '// build, experiment, explore',
    '',
    'const build = async () => {',
    '  while (curiosity) {',
    '    await imagine();',
    '    await create();',
    '    await iterate();',
    '  }',
    '};',
    '',
    'export const manifesto = {',
    '  human: true,',
    '  curious: true,',
    '  withAI: true,',
    '};',
  ] as const,
} as const;
