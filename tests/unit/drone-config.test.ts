import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  buildFlightPaths,
  computeDroneTiltDeg,
  cubicBezierPoint,
  cubicBezierTangent,
  DRONE_TIMINGS,
  easeInOutCubic,
  easeInQuad,
  easeOutCubic,
  getDeliveryTotalMs,
  getInspectionTotalMs,
  INSTRUMENT_SERIF_I_METRICS,
} from '../../lib/drone-config';

describe('Project I — Autonomous Dot Delivery config & flight math', () => {
  test('mission timings stay within creative engineering specification budgets', () => {
    const deliveryTotal = getDeliveryTotalMs();
    const inspectionTotal = getInspectionTotalMs();

    assert.ok(
      deliveryTotal >= 1800 && deliveryTotal <= 2000,
      `Expected delivery total 1800-2000ms, got ${deliveryTotal}`
    );
    assert.ok(
      inspectionTotal >= 1200 && inspectionTotal <= 1600,
      `Expected inspection total 1200-1600ms, got ${inspectionTotal}`
    );
    assert.ok(
      DRONE_TIMINGS.initialDelayMs >= 600 &&
        DRONE_TIMINGS.initialDelayMs <= 1000
    );
    assert.ok(
      DRONE_TIMINGS.ambientIdleThresholdMs >= 30_000 &&
        DRONE_TIMINGS.ambientIdleThresholdMs <= 45_000
    );
  });

  test('cubic Bezier evaluation hits exact endpoints and produces distinct outbound vs return arcs', () => {
    const paths = buildFlightPaths({
      dock: { x: 16, y: 16 },
      targetDot: { x: 118, y: 58 },
      dotDiameter: 3.4,
      fontSize: 32,
      isCompactViewport: false,
    });

    const outStart = cubicBezierPoint(paths.outbound, 0);
    const outEnd = cubicBezierPoint(paths.outbound, 1);
    assert.equal(outStart.x, paths.exitPoint.x);
    assert.equal(outStart.y, paths.exitPoint.y);
    assert.equal(outEnd.x, paths.hoverPoint.x);
    assert.equal(outEnd.y, paths.hoverPoint.y);

    const inStart = cubicBezierPoint(paths.inbound, 0);
    const inEnd = cubicBezierPoint(paths.inbound, 1);
    assert.equal(inStart.x, paths.hoverPoint.x);
    assert.equal(inStart.y, paths.hoverPoint.y);
    assert.equal(inEnd.x, paths.exitPoint.x);
    assert.equal(inEnd.y, paths.exitPoint.y);

    // Midpoints differ so return path feels autonomous rather than mechanically reversed
    const outMid = cubicBezierPoint(paths.outbound, 0.5);
    const inMid = cubicBezierPoint(paths.inbound, 0.5);
    assert.ok(
      Math.abs(outMid.y - inMid.y) > 4,
      'Outbound and return arcs should follow distinct trajectories'
    );

    const tangent = cubicBezierTangent(paths.outbound, 0.5);
    assert.ok(tangent.x > 0);
  });

  test('drone tilt stays bounded within restrained aerodynamic range and easings hit bounds', () => {
    assert.equal(computeDroneTiltDeg(0), 0);
    assert.ok(Math.abs(computeDroneTiltDeg(5000, 5.5)) <= 5.5);
    assert.ok(Math.abs(computeDroneTiltDeg(-5000, 5.5)) <= 5.5);
    assert.ok(computeDroneTiltDeg(120, 5.5) > 0);
    assert.ok(computeDroneTiltDeg(-120, 5.5) < 0);

    assert.equal(easeOutCubic(0), 0);
    assert.equal(easeOutCubic(1), 1);
    assert.equal(easeInOutCubic(0), 0);
    assert.equal(easeInOutCubic(1), 1);
    assert.equal(easeInQuad(0), 0);
    assert.equal(easeInQuad(1), 1);
  });

  test('Instrument Serif lowercase i mask stays safely above the letter stem', () => {
    assert.ok(
      INSTRUMENT_SERIF_I_METRICS.maskTopRatio +
        INSTRUMENT_SERIF_I_METRICS.maskHeightRatio <=
        0.28
    );
  });
});
