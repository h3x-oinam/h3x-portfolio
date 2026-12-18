export const MOTION_DURATION = {
  immediate: 0.08,
  micro: 0.15,
  standard: 0.22,
  reveal: 0.3,
  crossfade: 0.35,
  steamReveal: 0.4,
  steamCycle: 3.4,
  neuralInit: 0.45,
  neuralCycle: 3.6,
  footerActivation: 0.5,
} as const;

export const MOTION_EASE = {
  primary: [0.22, 1, 0.36, 1] as const,
} as const;

export const STEAM_REVEAL = {
  risePx: 11,
  dissolveExtraPx: 4,
  cycleSeconds: 3.4,
  loopStaggerSeconds: 0.75,
  idlePeakOpacity: 0.86,
} as const;

export const HERO_CHOREOGRAPHY = {
  identityDelay: 0.1,
  bioDelay: 0.18,
  descriptorDelay: 0.24,
  maxTranslatePx: 5,
} as const;

export const TERMINAL_BACKDROP = {
  loopDurationSec: 28,
} as const;

export const MOTION_TOKEN_SUMMARY = [
  {
    token: 'immediate',
    value: '80ms',
    usage: 'Tap and instant state feedback',
  },
  { token: 'micro', value: '150ms', usage: 'Row hover, brackets, prompt cues' },
  {
    token: 'standard',
    value: '220ms',
    usage: 'Dialogs, command palette transitions',
  },
  {
    token: 'reveal',
    value: '300ms',
    usage: 'Contextual previews and hero refinement',
  },
  {
    token: 'crossfade',
    value: '350ms',
    usage: 'Context-aware source-code switching',
  },
  {
    token: 'steamCycle',
    value: '3400ms',
    usage: 'Ambient staggered Steam Reveal loop (idle)',
  },
  {
    token: 'neuralCycle',
    value: '3600ms',
    usage: 'Ambient 8-node AI lattice pulse loop',
  },
  {
    token: 'footerActivation',
    value: '500ms',
    usage: 'One-time Personal Manifest & EOF_ cue',
  },
  {
    token: 'easing.primary',
    value: 'cubic-bezier(0.22, 1, 0.36, 1)',
    usage: 'Quiet Intelligence emergence curve',
  },
] as const;
