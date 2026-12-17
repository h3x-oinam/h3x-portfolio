'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  deriveSimulationSnapshot,
  getNextStepTime,
  getPrevStepTime,
  type SimScenario,
  type SimulationSnapshot,
} from '@/lib/lab/simulation-engine';

export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'completed';
export type PlaybackSpeed = 0.75 | 1 | 1.5;

export interface FramePayload {
  timeMs: number;
  durationMs: number;
}

export interface SimulationPlayer<TState, TPayload> {
  snapshot: SimulationSnapshot<TState, TPayload>;
  playbackStatus: PlaybackStatus;
  speed: PlaybackSpeed;
  currentMs: number;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  reset: () => void;
  replay: () => void;
  seek: (ms: number) => void;
  stepForward: () => void;
  stepBackward: () => void;
  setSpeed: (speed: PlaybackSpeed) => void;
  cycleSpeed: () => void;
  subscribeFrame: (listener: (payload: FramePayload) => void) => () => void;
  getExactTimeMs: () => number;
}

function getBoundarySignature<TState, TPayload>(
  scenario: SimScenario<TState, TPayload>,
  ms: number
): string {
  let reached = 0;
  let completed = 0;
  for (const ev of scenario.events) {
    if (ev.atMs <= ms) {
      reached += 1;
      if (ev.atMs + Math.max(1, ev.durationMs) <= ms) {
        completed += 1;
      }
    }
  }
  const doneFlag = ms >= scenario.durationMs ? 1 : 0;
  return `${scenario.id}:${reached}:${completed}:${doneFlag}`;
}

export function useSimulationPlayer<TState, TPayload>({
  scenario,
  autoPlay = true,
  reducedMotion = false,
}: {
  scenario: SimScenario<TState, TPayload>;
  autoPlay?: boolean;
  reducedMotion?: boolean;
}): SimulationPlayer<TState, TPayload> {
  const initialMs = reducedMotion && autoPlay ? scenario.durationMs : 0;
  const initialStatus: PlaybackStatus =
    reducedMotion && autoPlay ? 'completed' : autoPlay ? 'playing' : 'idle';
  const syncKey = `${scenario.id}:${autoPlay}:${reducedMotion}`;

  const [lastSyncKey, setLastSyncKey] = useState<string>(syncKey);
  const [displayMs, setDisplayMs] = useState<number>(initialMs);
  const [playbackStatus, setPlaybackStatus] = useState<PlaybackStatus>(initialStatus);
  const [speed, setSpeedState] = useState<PlaybackSpeed>(1);

  if (syncKey !== lastSyncKey) {
    setLastSyncKey(syncKey);
    setDisplayMs(initialMs);
    setPlaybackStatus(initialStatus);
  }

  const timeRef = useRef<number>(initialMs);
  const statusRef = useRef<PlaybackStatus>(initialStatus);
  const speedRef = useRef<PlaybackSpeed>(1);
  const rafRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number | null>(null);
  const lastBoundaryRef = useRef<string>(getBoundarySignature(scenario, initialMs));
  const frameListenersRef = useRef<Set<(payload: FramePayload) => void>>(new Set());
  const scenarioRef = useRef(scenario);

  useEffect(() => {
    scenarioRef.current = scenario;
  }, [scenario]);

  const emitFrame = useCallback((ms: number, durationMs: number) => {
    for (const listener of frameListenersRef.current) {
      listener({ timeMs: ms, durationMs });
    }
  }, []);

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameTsRef.current = null;
  }, []);

  const commitTime = useCallback(
    (rawMs: number, nextStatus?: PlaybackStatus) => {
      const activeScenario = scenarioRef.current;
      const clamped = Math.max(0, Math.min(rawMs, activeScenario.durationMs));
      timeRef.current = clamped;
      lastBoundaryRef.current = getBoundarySignature(activeScenario, clamped);
      setDisplayMs(clamped);
      if (nextStatus !== undefined) {
        statusRef.current = nextStatus;
        setPlaybackStatus(nextStatus);
      }
      emitFrame(clamped, activeScenario.durationMs);
    },
    [emitFrame]
  );

  const scheduleRafLoop = useCallback(() => {
    stopRaf();
    lastFrameTsRef.current = null;

    const tick = (now: number) => {
      if (statusRef.current !== 'playing') {
        stopRaf();
        return;
      }
      const activeScenario = scenarioRef.current;
      if (lastFrameTsRef.current === null) {
        lastFrameTsRef.current = now;
      }
      const delta = Math.min(64, Math.max(0, now - lastFrameTsRef.current));
      lastFrameTsRef.current = now;

      const nextMs = Math.min(
        activeScenario.durationMs,
        timeRef.current + delta * speedRef.current
      );
      timeRef.current = nextMs;
      emitFrame(nextMs, activeScenario.durationMs);

      const sig = getBoundarySignature(activeScenario, nextMs);
      if (sig !== lastBoundaryRef.current) {
        lastBoundaryRef.current = sig;
        setDisplayMs(nextMs);
      }

      if (nextMs >= activeScenario.durationMs) {
        stopRaf();
        statusRef.current = 'completed';
        setPlaybackStatus('completed');
        setDisplayMs(activeScenario.durationMs);
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [emitFrame, stopRaf]);

  const startLoop = useCallback(() => {
    if (reducedMotion) {
      commitTime(scenarioRef.current.durationMs, 'completed');
      return;
    }
    statusRef.current = 'playing';
    setPlaybackStatus('playing');
    scheduleRafLoop();
  }, [commitTime, reducedMotion, scheduleRafLoop]);

  // Reset refs and start async RAF loop cleanly on scenario / reducedMotion change (zero sync setState)
  useEffect(() => {
    stopRaf();
    const targetMs = reducedMotion && autoPlay ? scenario.durationMs : 0;
    const targetStatus: PlaybackStatus =
      reducedMotion && autoPlay ? 'completed' : autoPlay ? 'playing' : 'idle';

    timeRef.current = targetMs;
    statusRef.current = targetStatus;
    lastBoundaryRef.current = getBoundarySignature(scenario, targetMs);
    emitFrame(targetMs, scenario.durationMs);

    if (autoPlay && !reducedMotion) {
      scheduleRafLoop();
    }
    return () => {
      stopRaf();
    };
  }, [scenario, autoPlay, reducedMotion, emitFrame, scheduleRafLoop, stopRaf]);

  // Pause simulation automatically when document tab becomes hidden
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden && statusRef.current === 'playing') {
        stopRaf();
        commitTime(timeRef.current, 'paused');
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [commitTime, stopRaf]);

  const pause = useCallback(() => {
    if (statusRef.current !== 'playing') return;
    stopRaf();
    commitTime(timeRef.current, 'paused');
  }, [commitTime, stopRaf]);

  const play = useCallback(() => {
    const activeScenario = scenarioRef.current;
    if (timeRef.current >= activeScenario.durationMs) {
      commitTime(0, 'playing');
    }
    startLoop();
  }, [commitTime, startLoop]);

  const togglePlay = useCallback(() => {
    if (statusRef.current === 'playing') {
      pause();
    } else {
      play();
    }
  }, [pause, play]);

  const reset = useCallback(() => {
    stopRaf();
    commitTime(0, 'idle');
  }, [commitTime, stopRaf]);

  const replay = useCallback(() => {
    stopRaf();
    commitTime(0, reducedMotion ? 'completed' : 'playing');
    startLoop();
  }, [commitTime, reducedMotion, startLoop, stopRaf]);

  const seek = useCallback(
    (ms: number) => {
      stopRaf();
      const activeScenario = scenarioRef.current;
      const clamped = Math.max(0, Math.min(ms, activeScenario.durationMs));
      const nextStatus: PlaybackStatus =
        clamped >= activeScenario.durationMs
          ? 'completed'
          : clamped === 0
            ? 'idle'
            : 'paused';
      commitTime(clamped, nextStatus);
    },
    [commitTime, stopRaf]
  );

  const stepForward = useCallback(() => {
    stopRaf();
    const activeScenario = scenarioRef.current;
    const nextMs = getNextStepTime(activeScenario, timeRef.current);
    const nextStatus: PlaybackStatus =
      nextMs >= activeScenario.durationMs ? 'completed' : 'paused';
    commitTime(nextMs, nextStatus);
  }, [commitTime, stopRaf]);

  const stepBackward = useCallback(() => {
    stopRaf();
    const prevMs = getPrevStepTime(scenarioRef.current, timeRef.current);
    const nextStatus: PlaybackStatus = prevMs <= 0 ? 'idle' : 'paused';
    commitTime(prevMs, nextStatus);
  }, [commitTime, stopRaf]);

  const setSpeed = useCallback((nextSpeed: PlaybackSpeed) => {
    speedRef.current = nextSpeed;
    setSpeedState(nextSpeed);
  }, []);

  const cycleSpeed = useCallback(() => {
    const order: readonly PlaybackSpeed[] = [0.75, 1, 1.5];
    const next = order[(order.indexOf(speedRef.current) + 1) % order.length];
    setSpeed(next);
  }, [setSpeed]);

  const subscribeFrame = useCallback(
    (listener: (payload: FramePayload) => void) => {
      frameListenersRef.current.add(listener);
      listener({
        timeMs: timeRef.current,
        durationMs: scenarioRef.current.durationMs,
      });
      return () => {
        frameListenersRef.current.delete(listener);
      };
    },
    []
  );

  const getExactTimeMs = useCallback(() => timeRef.current, []);

  const snapshot = useMemo(
    () => deriveSimulationSnapshot(scenario, displayMs),
    [scenario, displayMs]
  );

  return {
    snapshot,
    playbackStatus,
    speed,
    currentMs: displayMs,
    play,
    pause,
    togglePlay,
    reset,
    replay,
    seek,
    stepForward,
    stepBackward,
    setSpeed,
    cycleSpeed,
    subscribeFrame,
    getExactTimeMs,
  };
}
