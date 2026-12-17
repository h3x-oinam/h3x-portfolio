'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from 'react';
import {
  DRONE_TIMINGS,
  buildFlightPaths,
  clamp01,
  computeDroneTiltDeg,
  cubicBezierPoint,
  cubicBezierTangent,
  easeInOutCubic,
  easeInQuad,
  easeOutCubic,
  type DroneMissionPhase,
  type DroneMissionType,
  type FlightGeometry,
} from '@/lib/drone-config';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener('change', onStoreChange);
  return () => mql.removeEventListener('change', onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot(): boolean {
  return false;
}

interface UseDroneMissionOptions {
  heroRef: RefObject<HTMLElement | null>;
  droneNodeRef: RefObject<HTMLDivElement | null>;
  payloadDotRef: RefObject<HTMLSpanElement | null>;
  geometry: FlightGeometry | null;
  fontsReady: boolean;
  isDialogOpen: boolean;
}

export interface DroneMissionState {
  phase: DroneMissionPhase;
  missionType: DroneMissionType | null;
  dotDetached: boolean;
  reducedMotion: boolean;
  missionsCompleted: number;
  ambientCompleted: boolean;
  triggerUserReplay: () => void;
  cancelMission: () => void;
}

function getAmbientIdleThresholdMs(): number {
  if (typeof window !== 'undefined') {
    const testOverride = (
      window as unknown as { __CORE_OINAM_IDLE_MS__?: number }
    ).__CORE_OINAM_IDLE_MS__;
    if (typeof testOverride === 'number' && testOverride >= 50) {
      return testOverride;
    }
  }
  return DRONE_TIMINGS.ambientIdleThresholdMs;
}

export function useDroneMission({
  heroRef,
  droneNodeRef,
  payloadDotRef,
  geometry,
  fontsReady,
  isDialogOpen,
}: UseDroneMissionOptions): DroneMissionState {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  const [phase, setPhase] = useState<DroneMissionPhase>('DOCKED');
  const [missionType, setMissionType] = useState<DroneMissionType | null>(null);
  const [dotDetached, setDotDetached] = useState(false);
  const [missionsCompleted, setMissionsCompleted] = useState(0);
  const [ambientCompleted, setAmbientCompleted] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);

  const phaseRef = useRef<DroneMissionPhase>('DOCKED');
  const missionTypeRef = useRef<DroneMissionType | null>(null);
  const rafRef = useRef<number | null>(null);
  const initialTimerRef = useRef<number | null>(null);
  const ambientTimerRef = useRef<number | null>(null);
  const initialLaunchedRef = useRef(false);
  const ambientLaunchedRef = useRef(false);
  const geometryRef = useRef<FlightGeometry | null>(geometry);
  const isDialogOpenRef = useRef(isDialogOpen);
  const heroVisibleRef = useRef(heroVisible);
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    geometryRef.current = geometry;
  }, [geometry]);

  useEffect(() => {
    isDialogOpenRef.current = isDialogOpen;
  }, [isDialogOpen]);

  useEffect(() => {
    heroVisibleRef.current = heroVisible;
  }, [heroVisible]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  const stopAnimationFrame = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const updatePhase = useCallback((next: DroneMissionPhase) => {
    if (phaseRef.current !== next) {
      phaseRef.current = next;
      setPhase(next);
    }
  }, []);

  const cancelMission = useCallback(() => {
    stopAnimationFrame();
    phaseRef.current = 'DOCKED';
    missionTypeRef.current = null;
    setPhase('DOCKED');
    setMissionType(null);
    setDotDetached(false);
  }, [stopAnimationFrame]);

  const startMission = useCallback(
    (type: DroneMissionType) => {
      if (reducedMotionRef.current) return;
      if (phaseRef.current !== 'DOCKED') return;
      if (isDialogOpenRef.current) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      if (!heroVisibleRef.current && type !== 'user-delivery') return;

      const geo = geometryRef.current;
      if (!geo) return;

      const paths = buildFlightPaths(geo);
      const isDelivery = type !== 'ambient-inspection';
      const timings = isDelivery
        ? DRONE_TIMINGS.delivery
        : DRONE_TIMINGS.inspection;

      const tPrepareEnd = timings.preparingMs;
      const tEmergeEnd = tPrepareEnd + timings.emergingMs;
      const tOutboundEnd = tEmergeEnd + timings.outboundMs;
      const tHoverEnd = tOutboundEnd + timings.hoverMs;
      const tDeliverEnd = isDelivery
        ? tHoverEnd + DRONE_TIMINGS.delivery.deliveringMs
        : tHoverEnd;
      const tReturnEnd = tDeliverEnd + timings.returningMs;
      const tTotalEnd = tReturnEnd + timings.dockingMs;

      missionTypeRef.current = type;
      setMissionType(type);
      if (isDelivery) {
        setDotDetached(true);
      }
      updatePhase('PREPARING');

      const startTime = performance.now();

      const applyTransform = (
        x: number,
        y: number,
        tiltDeg: number,
        scale: number,
        opacity: number,
        dotX: number | null,
        dotY: number | null,
        dotOpacity: number
      ) => {
        const droneEl = droneNodeRef.current;
        if (droneEl) {
          droneEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${tiltDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          droneEl.style.opacity = opacity.toFixed(3);
        }

        const dotEl = payloadDotRef.current;
        if (dotEl) {
          if (dotX === null || dotY === null || dotOpacity <= 0) {
            dotEl.style.opacity = '0';
          } else {
            dotEl.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0) translate(-50%, -50%)`;
            dotEl.style.opacity = dotOpacity.toFixed(3);
          }
        }
      };

      const step = (now: number) => {
        const elapsed = now - startTime;

        if (elapsed < tPrepareEnd) {
          updatePhase('PREPARING');
          applyTransform(
            paths.dock.x,
            paths.dock.y,
            0,
            0.72,
            0,
            paths.dock.x,
            paths.dock.y + paths.payloadOffsetY,
            0
          );
        } else if (elapsed < tEmergeEnd) {
          updatePhase('EMERGING');
          const p = easeOutCubic(
            (elapsed - tPrepareEnd) / timings.emergingMs
          );
          const x = paths.dock.x + (paths.exitPoint.x - paths.dock.x) * p;
          const y = paths.dock.y + (paths.exitPoint.y - paths.dock.y) * p;
          const opacity = clamp01((p - 0.12) / 0.88);
          const scale = 0.74 + 0.26 * p;
          const tilt = computeDroneTiltDeg(paths.exitPoint.x - paths.dock.x, 4);
          applyTransform(
            x,
            y,
            tilt,
            scale,
            opacity,
            isDelivery ? x : null,
            isDelivery ? y + paths.payloadOffsetY : null,
            isDelivery ? opacity : 0
          );
        } else if (elapsed < tOutboundEnd) {
          updatePhase('OUTBOUND');
          const raw = clamp01((elapsed - tEmergeEnd) / timings.outboundMs);
          const p = easeInOutCubic(raw);
          const pos = cubicBezierPoint(paths.outbound, p);
          const tangent = cubicBezierTangent(paths.outbound, p);
          const tilt = computeDroneTiltDeg(tangent.x, 5.5);
          applyTransform(
            pos.x,
            pos.y,
            tilt,
            1,
            1,
            isDelivery ? pos.x : null,
            isDelivery ? pos.y + paths.payloadOffsetY : null,
            isDelivery ? 1 : 0
          );
        } else if (elapsed < tHoverEnd) {
          updatePhase(isDelivery ? 'HOVERING' : 'INSPECTING');
          const raw = clamp01((elapsed - tOutboundEnd) / timings.hoverMs);
          // Subtle 0.8px hover stabilization settle
          const microY = Math.sin(raw * Math.PI) * 0.8;
          applyTransform(
            paths.hoverPoint.x,
            paths.hoverPoint.y + microY,
            0,
            1,
            1,
            isDelivery ? paths.hoverPoint.x : null,
            isDelivery ? paths.hoverPoint.y + microY + paths.payloadOffsetY : null,
            isDelivery ? 1 : 0
          );
        } else if (isDelivery && elapsed < tDeliverEnd) {
          updatePhase('DELIVERING');
          const raw = clamp01(
            (elapsed - tHoverEnd) / DRONE_TIMINGS.delivery.deliveringMs
          );
          const drop = easeInQuad(raw);
          const startY = paths.hoverPoint.y + paths.payloadOffsetY;
          const dotY = startY + (paths.targetDot.y - startY) * drop;
          // Slight upward recoil of drone as payload releases
          const recoilY = -Math.sin(raw * Math.PI) * 1.4;
          applyTransform(
            paths.hoverPoint.x,
            paths.hoverPoint.y + recoilY,
            0,
            1,
            1,
            paths.targetDot.x,
            dotY,
            1
          );
        } else if (elapsed < tReturnEnd) {
          if (isDelivery) {
            setDotDetached(false);
          }
          updatePhase('RETURNING');
          const raw = clamp01((elapsed - tDeliverEnd) / timings.returningMs);
          const p = easeInOutCubic(raw);
          const pos = cubicBezierPoint(paths.inbound, p);
          const tangent = cubicBezierTangent(paths.inbound, p);
          const tilt = computeDroneTiltDeg(tangent.x, 5.2);
          applyTransform(pos.x, pos.y, tilt, 1, 1, null, null, 0);
        } else if (elapsed < tTotalEnd) {
          updatePhase('DOCKING');
          const raw = clamp01((elapsed - tReturnEnd) / timings.dockingMs);
          const p = easeInOutCubic(raw);
          const x = paths.exitPoint.x + (paths.dock.x - paths.exitPoint.x) * p;
          const y = paths.exitPoint.y + (paths.dock.y - paths.exitPoint.y) * p;
          const opacity = clamp01(1 - Math.max(0, (p - 0.15) / 0.85));
          const scale = 1 - 0.28 * p;
          const tilt = computeDroneTiltDeg(paths.dock.x - paths.exitPoint.x, 3.5);
          applyTransform(x, y, tilt, scale, opacity, null, null, 0);
        } else {
          stopAnimationFrame();
          setDotDetached(false);
          phaseRef.current = 'DOCKED';
          missionTypeRef.current = null;
          setPhase('DOCKED');
          setMissionType(null);
          setMissionsCompleted((c) => c + 1);
          if (type === 'ambient-inspection') {
            setAmbientCompleted(true);
          }
          return;
        }

        rafRef.current = window.requestAnimationFrame(step);
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [droneNodeRef, payloadDotRef, stopAnimationFrame, updatePhase]
  );

  const triggerUserReplay = useCallback(() => {
    if (reducedMotionRef.current) return;
    if (phaseRef.current !== 'DOCKED') return;
    if (isDialogOpenRef.current) return;
    startMission('user-delivery');
  }, [startMission]);

  // Track hero viewport visibility
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setHeroVisible(visible);
        if (
          !visible &&
          missionTypeRef.current &&
          missionTypeRef.current !== 'user-delivery'
        ) {
          cancelMission();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [cancelMission, heroRef]);

  // Cancel immediately if dialog opens or reduced motion turns on
  useEffect(() => {
    if ((isDialogOpen || reducedMotion) && phaseRef.current !== 'DOCKED') {
      cancelMission();
    }
  }, [cancelMission, isDialogOpen, reducedMotion]);

  // Hidden-tab and active scroll/typing interruption protection
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && phaseRef.current !== 'DOCKED') {
        cancelMission();
      }
    };

    const handleAutomaticInterrupt = () => {
      if (
        phaseRef.current !== 'DOCKED' &&
        (missionTypeRef.current === 'initial-delivery' ||
          missionTypeRef.current === 'ambient-inspection')
      ) {
        cancelMission();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('scroll', handleAutomaticInterrupt, {
      passive: true,
    });
    window.addEventListener('keydown', handleAutomaticInterrupt, {
      passive: true,
    });

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('scroll', handleAutomaticInterrupt);
      window.removeEventListener('keydown', handleAutomaticInterrupt);
    };
  }, [cancelMission]);

  // A. Initial visit & browser refresh automatic delivery (once per document load)
  useEffect(() => {
    if (initialLaunchedRef.current) return;
    if (!fontsReady || !geometry || reducedMotion || isDialogOpen || !heroVisible) {
      return;
    }
    if (typeof document !== 'undefined' && document.hidden) return;

    initialTimerRef.current = window.setTimeout(() => {
      initialTimerRef.current = null;
      if (
        initialLaunchedRef.current ||
        reducedMotionRef.current ||
        isDialogOpenRef.current ||
        !heroVisibleRef.current ||
        document.hidden ||
        phaseRef.current !== 'DOCKED'
      ) {
        return;
      }
      initialLaunchedRef.current = true;
      startMission('initial-delivery');
    }, DRONE_TIMINGS.initialDelayMs);

    return () => {
      if (initialTimerRef.current !== null) {
        window.clearTimeout(initialTimerRef.current);
        initialTimerRef.current = null;
      }
    };
  }, [fontsReady, geometry, heroVisible, isDialogOpen, reducedMotion, startMission]);

  // C. One-time ambient maintenance mission after continuous inactivity (35s default)
  useEffect(() => {
    if (ambientLaunchedRef.current || reducedMotion || !fontsReady || !geometry) {
      return;
    }

    const scheduleAmbient = () => {
      if (ambientTimerRef.current !== null) {
        window.clearTimeout(ambientTimerRef.current);
        ambientTimerRef.current = null;
      }
      if (ambientLaunchedRef.current) return;

      ambientTimerRef.current = window.setTimeout(() => {
        ambientTimerRef.current = null;
        if (
          ambientLaunchedRef.current ||
          reducedMotionRef.current ||
          isDialogOpenRef.current ||
          !heroVisibleRef.current ||
          document.hidden ||
          phaseRef.current !== 'DOCKED'
        ) {
          return;
        }
        ambientLaunchedRef.current = true;
        startMission('ambient-inspection');
      }, getAmbientIdleThresholdMs());
    };

    scheduleAmbient();

    const resetOnActivity = () => {
      if (!ambientLaunchedRef.current) {
        scheduleAmbient();
      }
    };

    window.addEventListener('pointerdown', resetOnActivity, { passive: true });
    window.addEventListener('keydown', resetOnActivity, { passive: true });
    window.addEventListener('wheel', resetOnActivity, { passive: true });
    window.addEventListener('scroll', resetOnActivity, { passive: true });
    window.addEventListener('touchstart', resetOnActivity, { passive: true });

    return () => {
      if (ambientTimerRef.current !== null) {
        window.clearTimeout(ambientTimerRef.current);
        ambientTimerRef.current = null;
      }
      window.removeEventListener('pointerdown', resetOnActivity);
      window.removeEventListener('keydown', resetOnActivity);
      window.removeEventListener('wheel', resetOnActivity);
      window.removeEventListener('scroll', resetOnActivity);
      window.removeEventListener('touchstart', resetOnActivity);
    };
  }, [fontsReady, geometry, reducedMotion, startMission]);

  // Unmount cleanup
  useEffect(() => {
    return () => {
      stopAnimationFrame();
      if (initialTimerRef.current !== null) {
        window.clearTimeout(initialTimerRef.current);
      }
      if (ambientTimerRef.current !== null) {
        window.clearTimeout(ambientTimerRef.current);
      }
    };
  }, [stopAnimationFrame]);

  return {
    phase,
    missionType,
    dotDetached,
    reducedMotion,
    missionsCompleted,
    ambientCompleted,
    triggerUserReplay,
    cancelMission,
  };
}
