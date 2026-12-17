export type DroneMissionPhase =
  | 'DOCKED'
  | 'PREPARING'
  | 'EMERGING'
  | 'OUTBOUND'
  | 'HOVERING'
  | 'DELIVERING'
  | 'INSPECTING'
  | 'RETURNING'
  | 'DOCKING';

export type DroneMissionType =
  | 'initial-delivery'
  | 'user-delivery'
  | 'ambient-inspection';

export interface Point2D {
  x: number;
  y: number;
}

export interface FlightGeometry {
  dock: Point2D;
  targetDot: Point2D;
  dotDiameter: number;
  fontSize: number;
  isCompactViewport: boolean;
}

export interface CubicCurve {
  p0: Point2D;
  p1: Point2D;
  p2: Point2D;
  p3: Point2D;
}

export interface FlightPaths {
  dock: Point2D;
  exitPoint: Point2D;
  hoverPoint: Point2D;
  targetDot: Point2D;
  payloadOffsetY: number;
  outbound: CubicCurve;
  inbound: CubicCurve;
}

/**
 * Empirically calibrated Instrument Serif lowercase "i" tittle ratios
 * measured against Chromium canvas rasterization at 26px, 32px, and 40px.
 */
export const INSTRUMENT_SERIF_I_METRICS = {
  dotCenterXRatio: 0.49,
  dotCenterYRatio: 0.145,
  dotDiameterRatio: 0.107,
  maskTopRatio: 0.02,
  maskHeightRatio: 0.24,
} as const;

export const DRONE_TIMINGS = {
  initialDelayMs: 750,
  ambientIdleThresholdMs: 35_000,
  delivery: {
    preparingMs: 120,
    emergingMs: 260,
    outboundMs: 460,
    hoverMs: 140,
    deliveringMs: 150,
    returningMs: 520,
    dockingMs: 250,
  },
  inspection: {
    preparingMs: 80,
    emergingMs: 220,
    outboundMs: 380,
    hoverMs: 160,
    returningMs: 400,
    dockingMs: 220,
  },
} as const;

export function getDeliveryTotalMs(): number {
  const d = DRONE_TIMINGS.delivery;
  return (
    d.preparingMs +
    d.emergingMs +
    d.outboundMs +
    d.hoverMs +
    d.deliveringMs +
    d.returningMs +
    d.dockingMs
  );
}

export function getInspectionTotalMs(): number {
  const d = DRONE_TIMINGS.inspection;
  return (
    d.preparingMs +
    d.emergingMs +
    d.outboundMs +
    d.hoverMs +
    d.returningMs +
    d.dockingMs
  );
}

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function easeOutCubic(t: number): number {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeInQuad(t: number): number {
  const x = clamp01(t);
  return x * x;
}

export function cubicBezierPoint(curve: CubicCurve, t: number): Point2D {
  const u = 1 - clamp01(t);
  const tt = clamp01(t);
  const u2 = u * u;
  const u3 = u2 * u;
  const t2 = tt * tt;
  const t3 = t2 * tt;

  return {
    x:
      u3 * curve.p0.x +
      3 * u2 * tt * curve.p1.x +
      3 * u * t2 * curve.p2.x +
      t3 * curve.p3.x,
    y:
      u3 * curve.p0.y +
      3 * u2 * tt * curve.p1.y +
      3 * u * t2 * curve.p2.y +
      t3 * curve.p3.y,
  };
}

export function cubicBezierTangent(curve: CubicCurve, t: number): Point2D {
  const u = 1 - clamp01(t);
  const tt = clamp01(t);

  return {
    x:
      3 * u * u * (curve.p1.x - curve.p0.x) +
      6 * u * tt * (curve.p2.x - curve.p1.x) +
      3 * tt * tt * (curve.p3.x - curve.p2.x),
    y:
      3 * u * u * (curve.p1.y - curve.p0.y) +
      6 * u * tt * (curve.p2.y - curve.p1.y) +
      3 * tt * tt * (curve.p3.y - curve.p2.y),
  };
}

export function computeDroneTiltDeg(dx: number, maxDeg = 5.5): number {
  if (!Number.isFinite(dx) || Math.abs(dx) < 0.01) return 0;
  const normalized = Math.tanh(dx / 95);
  return Number((normalized * maxDeg).toFixed(2));
}

export function buildFlightPaths(geometry: FlightGeometry): FlightPaths {
  const { dock, targetDot, isCompactViewport } = geometry;
  const payloadOffsetY = isCompactViewport ? 9 : 11;
  const dropClearance = isCompactViewport ? 6 : 8;

  // Emerge from the lower-right perimeter of the neural logo
  const exitPoint: Point2D = {
    x: dock.x + (isCompactViewport ? 9 : 11),
    y: dock.y + (isCompactViewport ? 10 : 12),
  };

  // Hover point positions the drone chassis directly above the lowercase i dot
  const hoverPoint: Point2D = {
    x: targetDot.x,
    y: targetDot.y - payloadOffsetY - dropClearance,
  };

  const dx = hoverPoint.x - exitPoint.x;
  const midX = exitPoint.x + dx * 0.52;

  // Outbound shallow controlled arc through negative space
  const outbound: CubicCurve = {
    p0: exitPoint,
    p1: {
      x: exitPoint.x + dx * 0.34,
      y: exitPoint.y + (isCompactViewport ? 5 : 7),
    },
    p2: {
      x: hoverPoint.x - dx * 0.16,
      y: hoverPoint.y - (isCompactViewport ? 8 : 11),
    },
    p3: hoverPoint,
  };

  // Distinct autonomous return curve slightly higher to avoid mechanical reversal
  const inbound: CubicCurve = {
    p0: hoverPoint,
    p1: {
      x: midX + dx * 0.18,
      y: Math.min(exitPoint.y, hoverPoint.y) - (isCompactViewport ? 12 : 16),
    },
    p2: {
      x: exitPoint.x + dx * 0.22,
      y: exitPoint.y - (isCompactViewport ? 4 : 6),
    },
    p3: exitPoint,
  };

  return {
    dock,
    exitPoint,
    hoverPoint,
    targetDot,
    payloadOffsetY,
    outbound,
    inbound,
  };
}
