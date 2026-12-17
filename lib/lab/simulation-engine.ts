import type { SemanticState } from './lab-tokens';

export type { SemanticState };

export interface SimEvent<TPayload = Record<string, unknown>> {
  id: string;
  atMs: number;
  durationMs: number;
  scenarioId: string;
  source: string;
  destination: string;
  type: string;
  summary: string;
  payload: TPayload;
  resultingState: SemanticState;
  edgeId?: string;
}

export interface InFlightEvent<TPayload = Record<string, unknown>> {
  event: SimEvent<TPayload>;
  progress: number;
}

export interface SimScenario<TState, TPayload = Record<string, unknown>> {
  id: string;
  label: string;
  shortDesc: string;
  durationMs: number;
  initialState: TState;
  events: readonly SimEvent<TPayload>[];
  reduce: (
    state: TState,
    event: SimEvent<TPayload>,
    isInFlight: boolean
  ) => TState;
}

export interface SimulationSnapshot<TState, TPayload = Record<string, unknown>> {
  timeMs: number;
  durationMs: number;
  progress: number;
  state: TState;
  reachedEvents: readonly SimEvent<TPayload>[];
  completedEvents: readonly SimEvent<TPayload>[];
  activeEvents: readonly InFlightEvent<TPayload>[];
  stepIndex: number;
  totalSteps: number;
  isComplete: boolean;
  latestEvent: SimEvent<TPayload> | null;
}

export function deriveSimulationSnapshot<TState, TPayload>(
  scenario: SimScenario<TState, TPayload>,
  rawTimeMs: number
): SimulationSnapshot<TState, TPayload> {
  const durationMs = Math.max(1, scenario.durationMs);
  const timeMs = Math.max(0, Math.min(rawTimeMs, durationMs));

  let state = scenario.initialState;
  const reachedEvents: SimEvent<TPayload>[] = [];
  const completedEvents: SimEvent<TPayload>[] = [];
  const activeEvents: InFlightEvent<TPayload>[] = [];

  for (const ev of scenario.events) {
    if (ev.atMs > timeMs) {
      continue;
    }

    const evDuration = Math.max(1, ev.durationMs);
    const endMs = ev.atMs + evDuration;
    const isInFlight = timeMs < endMs && timeMs < durationMs;

    reachedEvents.push(ev);
    if (isInFlight) {
      const progress = Math.max(0, Math.min(1, (timeMs - ev.atMs) / evDuration));
      activeEvents.push({ event: ev, progress });
    } else {
      completedEvents.push(ev);
    }

    state = scenario.reduce(state, ev, isInFlight);
  }

  return {
    timeMs,
    durationMs,
    progress: timeMs / durationMs,
    state,
    reachedEvents,
    completedEvents,
    activeEvents,
    stepIndex: reachedEvents.length,
    totalSteps: scenario.events.length,
    isComplete: timeMs >= durationMs,
    latestEvent:
      reachedEvents.length > 0 ? reachedEvents[reachedEvents.length - 1] : null,
  };
}

export function getNextStepTime<TState, TPayload>(
  scenario: SimScenario<TState, TPayload>,
  currentMs: number
): number {
  const clamped = Math.max(0, Math.min(currentMs, scenario.durationMs));
  for (const ev of scenario.events) {
    const settleMs = Math.min(scenario.durationMs, ev.atMs + Math.max(0, ev.durationMs));
    if (ev.atMs > clamped + 1) {
      return settleMs;
    }
    if (settleMs > clamped + 1) {
      return settleMs;
    }
  }
  return scenario.durationMs;
}

export function getPrevStepTime<TState, TPayload>(
  scenario: SimScenario<TState, TPayload>,
  currentMs: number
): number {
  const clamped = Math.max(0, Math.min(currentMs, scenario.durationMs));
  let prevBoundary = 0;
  for (const ev of scenario.events) {
    const settleMs = Math.min(scenario.durationMs, ev.atMs + Math.max(0, ev.durationMs));
    if (settleMs < clamped - 1) {
      prevBoundary = settleMs;
    }
  }
  return prevBoundary;
}

export function formatSimTime(ms: number): string {
  const safeMs = Math.max(0, ms);
  const totalSeconds = Math.floor(safeMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centis = Math.floor((safeMs % 1000) / 10);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
    2,
    '0'
  )}.${String(centis).padStart(2, '0')}`;
}
