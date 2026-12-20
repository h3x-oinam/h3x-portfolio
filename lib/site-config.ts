export type AvailabilityStatus = 'available' | 'coming-soon' | 'hidden';

/**
 * Parses the optional deployment origin. A missing, malformed, or non-web
 * value yields `undefined` so a bad env var cannot crash the build.
 */
export function parseOptionalSiteUrl(raw?: string): URL | undefined {
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' || url.protocol === 'http:'
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}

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
  workspacePath: 'h3xoinam',
  name: 'H3X Oinam',
  heroName: 'Oliver Oinam',
  descriptor: 'SELF-TAUGHT BUILDER · AI-NATIVE SYSTEMS',
  bio: 'Self-taught builder architecting decentralized AI workflows, driven by perpetual curiosity and continuous learning.',
  email: {
    label: 'EMAIL',
    address: 'oinam.labs@gmail.com',
    status: 'available' as AvailabilityStatus,
    ownerVerified: true,
  },
  github: {
    label: 'GITHUB',
    href: 'https://github.com/h3x-oinam',
    handle: '@h3x-oinam',
    avatarSrc: '/assets/github-profile.gif',
    avatarWebmSrc: '/assets/github-profile.webm',
    avatarMp4Src: '/assets/github-profile.mp4',
    staticAvatarSrc: '/assets/github-profile.png',
    status: 'available' as AvailabilityStatus,
  },
  channels: [
    {
      id: 'telegram',
      label: 'TELEGRAM',
      status: 'available',
      href: 'https://t.me/h3xoinam',
      handle: '@h3xoinam',
      placeholderTitle: 'Telegram',
      placeholderDetail: 'This profile is not available yet.',
    },
    {
      id: 'x',
      label: 'X',
      status: 'available',
      href: 'https://x.com/h3x_oinam',
      handle: '@h3x_oinam',
      placeholderTitle: 'X',
      placeholderDetail: 'This profile is not available yet.',
    },
  ] as readonly ProfileChannel[],
  manifesto: {
    label: '// PERSONAL MANIFEST',
    philosophy: 'Human-directed. AI-accelerated. Evidence-driven.',
    lines: [
      'Human by nature.',
      'Curious by default.',
      'Building with AI.',
    ] as const,
  },
  copyright: '© 2026 H3X Oinam',
  license: {
    label: 'MIT License',
    href: 'https://github.com/h3x-oinam/h3x-portfolio/blob/main/LICENSE',
    creditHref: 'https://github.com/h3x-oinam',
  },
  eofMarker: 'EOF_',
  buildDate: process.env.NEXT_PUBLIC_BUILD_DATE || null,
  metadata: {
    title: 'Oliver Oinam (H3X Oinam) | Self-Taught Builder & AI-Native Systems',
    description:
      'Personal digital workspace of Oliver Oinam (H3X Oinam): self-taught builder architecting decentralized AI workflows, driven by perpetual curiosity and continuous learning.',
    siteUrl: parseOptionalSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  },
  changelog: [
    {
      version: '0.8.0',
      date: '2026-12-20',
      summary:
        'Terminal Noir Precision refinement, Geist SemiBold wordmark, TAC-XPRESS & attested backup pipeline, and Chromatic CI visual regression.',
      highlights: [
        'Switched to Geist + Geist Mono with a Geist SemiBold wordmark, calibrated Terminal Noir tokens, normalized SVG strokes, and unified modal dialogs.',
        'Added ATTESTED BACKUP PIPELINE (Restic, Ed25519, zero-creds) as the 5th experiment and TAC-XPRESS plus an Ecosystem matrix across projects.',
        'Added dedicated Chromatic Playwright visual regression suite and automated CI publishing gated on CHROMATIC_PROJECT_TOKEN.',
        'Rewrote hero descriptor and bio in a concise, self-taught, AI-native tone.',
      ],
    },
    {
      version: '0.7.0',
      date: '2026-12-19',
      summary:
        'V4 portrait video upgrade, Obsidian Graph Memory experiment, live social links, index/hover fixes, and deliberate mobile drone pacing.',
      highlights: [
        'Upgraded hero portrait to 800x800 V4 WebM/MP4 video with PNG poster and reduced-motion fallback.',
        'Added OBSIDIAN GRAPH MEMORY as the 4th experiment with a knowledge-graph SVG and synced snippet.',
        'Aligned hero bio, manifest, inspect stack, and selected-work/ entries with the h3x-oinam Overview.',
        'Enabled live Telegram and X links, fixed hover/scroll races, and tuned mobile drone pacing.',
      ],
    },
    {
      version: '0.6.0',
      date: '2026-12-18',
      summary:
        'Repository split, Biome migration, atmospheric terminal loop, and centered mobile layout.',
      highlights: [
        'Migrated the portfolio repository to h3x-oinam/h3x-portfolio and replaced ESLint with unified Biome linting and formatting.',
        'Added a fixed-size 28s monochrome atmospheric terminal loop with seamless half-repeats and rebuilt the < 640px mobile view as a centered editorial stack.',
        'Refreshed README.md with Nordic Lagom Pixel Noir assets, upgraded inline experiment cards with reactive SVG telemetry, and pruned legacy assets.',
      ],
    },
    {
      version: '0.5.0',
      date: '2026-12-18',
      summary:
        'Identity alignment, CI supply-chain hardening, and repository governance suite.',
      highlights: [
        'Unified display identity (Oliver Oinam under H3X Oinam), verified contact email (oinam.labs@gmail.com), and borderless profile README.',
        'Pinned GitHub Actions workflows to immutable commit SHAs, added Dependabot coverage, Next.js error boundaries, and 100% community health documentation.',
      ],
    },
    {
      version: '0.4.0',
      date: '2026-12-17',
      summary:
        'GitHub identity integration, accessibility hardening, and open-source release.',
      highlights: [
        'Added two-column monochrome GitHub portrait, 5-item Octocat Steam Reveal nav, and MIT license.',
        'Scoped Command Palette keyboard Enter behavior, added combobox ARIA & scroll-into-view, fixed hero logo stacking order, and enforced availability gating.',
      ],
    },
    {
      version: '0.3.0',
      date: '2026-12-17',
      summary:
        'H3X Oinam identity, autonomous motion, and inline concept cards.',
      highlights: [
        'Established the H3X Oinam identity with an original 8-node lattice symbol and autonomous micro-drone dot delivery.',
        'Introduced ambient Steam Reveal navigation cues and context-aware background code crossfades with full reduced-motion parity.',
        'Crafted three inline SVG concept cards (Swarm Orchestrator, MCP x Skill Runtime, MD Directive Engine) directly inside ./workspace/experiments/.',
      ],
    },
    {
      version: '0.2.0',
      date: '2026-12-17',
      summary:
        'Terminal Editorial design system and static-first architecture.',
      highlights: [
        'Defined semantic palette tokens, restrained Instrument Serif, Inter, and JetBrains Mono typography, and square hairline geometry.',
        'Built the $ ls ./workspace layout, Personal Manifest footer, Cmd/Ctrl+K command index, native <dialog> utilities, and optional Web Audio feedback.',
      ],
    },
    {
      version: '0.1.0',
      date: '2026-12-16',
      summary: 'Initial workspace foundation.',
      highlights: [
        'Set up the static-first Next.js and TypeScript workspace structure and initial editorial layout exploration.',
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
