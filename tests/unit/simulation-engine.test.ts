import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  deriveSimulationSnapshot,
  formatSimTime,
  getNextStepTime,
  getPrevStepTime,
} from '../../lib/lab/simulation-engine';
import { SWARM_SCENARIOS } from '../../lib/lab/swarm-scenarios';
import {
  computeHexContrastRatio,
  MCP_FIXTURES,
  MCP_SCENARIOS,
} from '../../lib/lab/mcp-scenarios';
import {
  compileDirectives,
  DEFAULT_ENABLED_BY_SCENARIO,
  DIRECTIVE_SCENARIOS,
} from '../../lib/lab/directive-compiler';

describe('Terminal Intelligence Lab deterministic simulation engine', () => {
  test('backward seek restores exact swarm state including stalled -> recovering -> completed', () => {
    const recovery = SWARM_SCENARIOS.find((s) => s.id === 'recovery')!;
    assert.ok(recovery);

    const idleSnap = deriveSimulationSnapshot(recovery, 0);
    assert.equal(idleSnap.stepIndex, 0);
    assert.equal(idleSnap.state.nodes.builder.state, 'idle');

    // During event rec-4 (atMs: 1850), builder enters stalled state
    const stalledSnap = deriveSimulationSnapshot(recovery, 2100);
    assert.equal(stalledSnap.state.nodes.builder.state, 'stalled');
    assert.equal(stalledSnap.state.nodes.monitor.state, 'stalled');

    // Completed state at end
    const doneSnap = deriveSimulationSnapshot(recovery, recovery.durationMs);
    assert.equal(doneSnap.isComplete, true);
    assert.equal(doneSnap.state.nodes.builder.state, 'completed');
    assert.equal(doneSnap.state.nodes.coordinator.state, 'completed');

    // Seeking backward from completed -> 2100 restores exact stalled snapshot
    const rewoundSnap = deriveSimulationSnapshot(recovery, 2100);
    assert.deepEqual(rewoundSnap.state.nodes.builder, stalledSnap.state.nodes.builder);
    assert.equal(rewoundSnap.isComplete, false);
  });

  test('step navigation and time formatting advance and rewind deterministically', () => {
    const parallel = SWARM_SCENARIOS[0];
    const firstStep = getNextStepTime(parallel, 0);
    const secondStep = getNextStepTime(parallel, firstStep);
    assert.ok(firstStep > 0);
    assert.ok(secondStep > firstStep);
    assert.equal(getPrevStepTime(parallel, firstStep), 0);
    assert.equal(formatSimTime(2450), '00:02.45');
  });

  test('MCP × Skill Runtime computes real fixture byte sizes and genuine WCAG AA contrast', () => {
    const uiScenario = MCP_SCENARIOS.find((s) => s.id === 'ui.craft')!;
    const fix = MCP_FIXTURES['ui.craft'];
    assert.ok(fix.scopedLoadedBytes > 0);
    assert.ok(fix.fullCatalogSampleBytes > fix.scopedLoadedBytes);

    const primaryRatio = computeHexContrastRatio('#F4F4F5', '#09090B');
    const accentRatio = computeHexContrastRatio('#A6B8A0', '#09090B');
    assert.ok(primaryRatio > 15);
    assert.ok(accentRatio > 8);

    const finalSnap = deriveSimulationSnapshot(uiScenario, uiScenario.durationMs);
    assert.equal(finalSnap.state.stageStates.validation, 'completed');
    assert.equal(finalSnap.state.loadedBytes, fix.scopedLoadedBytes);
  });

  test('MD Directive Compiler enforces rank precedence, dependency warnings, and live diff', () => {
    const clean = compileDirectives(DEFAULT_ENABLED_BY_SCENARIO.baseline, 'baseline');
    assert.equal(clean.includedLayers.length, 5);
    assert.equal(clean.conflicts.length, 0);
    assert.equal(clean.warnings.length, 0);
    assert.equal(clean.validationState, 'pass');

    const conflict = compileDirectives(DEFAULT_ENABLED_BY_SCENARIO.conflict, 'conflict');
    assert.equal(conflict.conflicts.length, 3);
    assert.equal(conflict.validationState, 'resolved');
    const radiusRule = conflict.resolvedRules.find((r) => r.key === 'ui.radius');
    assert.equal(radiusRule?.value, '0px square hairline');
    assert.equal(radiusRule?.source, 'DESIGN_DIRECTIVE.md');

    const degraded = compileDirectives(DEFAULT_ENABLED_BY_SCENARIO.degraded, 'degraded');
    assert.equal(degraded.includedLayers.length, 3);
    assert.equal(degraded.warnings.length, 2);
    assert.equal(degraded.validationState, 'warn');
    assert.ok(degraded.diffLines.some((line) => line.kind === 'remove'));

    const timeline = DIRECTIVE_SCENARIOS.find((s) => s.id === 'conflict')!;
    const midConflict = deriveSimulationSnapshot(timeline, 1500);
    assert.equal(midConflict.state.compilerNodes.resolve, 'stalled');
    const endConflict = deriveSimulationSnapshot(timeline, timeline.durationMs);
    assert.equal(endConflict.state.compilerNodes.emit, 'completed');
  });
});
