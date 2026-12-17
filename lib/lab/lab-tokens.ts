export const LAB_COLORS = {
  canvas: '#09090B',
  surface: '#111113',
  stage: '#0D0E10',
  border: '#27272A',
  borderStrong: '#3F3F46',
  primary: '#F4F4F5',
  secondary: '#D4D4D8',
  muted: '#A1A1AA',
  accent: '#A6B8A0',
  idle: '#A1A1AA',
  executing: '#91B8D6',
  complete: '#A6B8A0',
  warning: '#E6B16C',
  failure: '#E58A8A',
  resolving: '#C2AEDC',
} as const;

export type SemanticState =
  | 'idle'
  | 'queued'
  | 'running'
  | 'waiting'
  | 'completed'
  | 'stalled'
  | 'recovering'
  | 'failed';

export interface SemanticStateMeta {
  color: string;
  label: string;
  symbol: string;
  bgTint: string;
}

export const LAB_STATE_META: Record<SemanticState, SemanticStateMeta> = {
  idle: {
    color: LAB_COLORS.idle,
    label: 'IDLE',
    symbol: '○',
    bgTint: 'rgba(161, 161, 170, 0.08)',
  },
  queued: {
    color: LAB_COLORS.executing,
    label: 'QUEUED',
    symbol: '◌',
    bgTint: 'rgba(145, 184, 214, 0.08)',
  },
  running: {
    color: LAB_COLORS.executing,
    label: 'EXECUTING',
    symbol: '●',
    bgTint: 'rgba(145, 184, 214, 0.14)',
  },
  waiting: {
    color: LAB_COLORS.resolving,
    label: 'WAITING',
    symbol: '◷',
    bgTint: 'rgba(194, 174, 220, 0.10)',
  },
  completed: {
    color: LAB_COLORS.complete,
    label: 'COMPLETE',
    symbol: '✓',
    bgTint: 'rgba(166, 184, 160, 0.13)',
  },
  stalled: {
    color: LAB_COLORS.warning,
    label: 'STALLED',
    symbol: '▲',
    bgTint: 'rgba(230, 177, 108, 0.14)',
  },
  recovering: {
    color: LAB_COLORS.resolving,
    label: 'RESOLVING',
    symbol: '◆',
    bgTint: 'rgba(194, 174, 220, 0.14)',
  },
  failed: {
    color: LAB_COLORS.failure,
    label: 'FAILED',
    symbol: '✕',
    bgTint: 'rgba(229, 138, 138, 0.14)',
  },
} as const;

export const LAB_TIMING = {
  modalEntranceSec: 0.24,
  graphAssemblySec: 0.62,
  packetMinSec: 0.35,
  packetMaxSec: 0.78,
  nodeFeedbackSec: 0.16,
  topologyMorphSec: 0.45,
  inspectorFadeSec: 0.2,
} as const;
