export const MOTION_DURATION = {
  immediate: 0.08,
  micro: 0.15,
  standard: 0.22,
  reveal: 0.3,
  crossfade: 0.35,
  steamReveal: 0.4,
  neuralInit: 0.45,
  footerActivation: 0.5,
  entranceTotal: 0.85,
} as const;

export const MOTION_EASE = {
  primary: [0.22, 1, 0.36, 1] as const,
  dissolve: [0.4, 0, 1, 1] as const,
} as const;

export const STEAM_REVEAL = {
  risePx: 11,
  dissolveExtraPx: 4,
  staggerMs: 75,
  holdMs: 360,
  initialStartDelayMs: 320,
  sessionStorageKey: 'mister-oinam:steam-intro-played',
} as const;

export const HERO_CHOREOGRAPHY = {
  neuralDelay: 0,
  identityDelay: 0.1,
  bioDelay: 0.18,
  descriptorDelay: 0.24,
  maxTranslatePx: 5,
} as const;

export const MOTION_TOKEN_SUMMARY = [
  { token: 'immediate', value: '80ms', usage: 'Tap and instant state feedback' },
  { token: 'micro', value: '150ms', usage: 'Row hover, brackets, prompt cues' },
  { token: 'standard', value: '220ms', usage: 'Dialogs, command palette transitions' },
  { token: 'reveal', value: '300ms', usage: 'Contextual previews and hero refinement' },
  { token: 'crossfade', value: '350ms', usage: 'Context-aware source-code switching' },
  { token: 'steamReveal', value: '400ms', usage: 'Navigation Steam Reveal emergence' },
  { token: 'neuralInit', value: '450ms', usage: 'One-time 8-node AI lattice initialization' },
  { token: 'footerActivation', value: '500ms', usage: 'One-time Personal Manifest & EOF_ cue' },
  { token: 'easing.primary', value: 'cubic-bezier(0.22, 1, 0.36, 1)', usage: 'Quiet Intelligence emergence curve' },
] as const;
