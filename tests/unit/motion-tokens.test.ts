import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_CHOREOGRAPHY,
  MOTION_DURATION,
  MOTION_EASE,
  STEAM_REVEAL,
} from '../../lib/motion-tokens';
import { PROJECTS, PROJECT_CODE_SNIPPETS } from '../../lib/portfolio-data';

describe('motion tokens & context-aware code snippets', () => {
  test('motion durations and travel bounds comply with Quiet Intelligence budgets', () => {
    assert.equal(MOTION_DURATION.steamReveal, 0.4);
    assert.equal(MOTION_DURATION.neuralInit, 0.45);
    assert.equal(MOTION_DURATION.footerActivation, 0.5);
    assert.deepEqual([...MOTION_EASE.primary], [0.22, 1, 0.36, 1]);

    // Maximum decorative travel capped at <= 16px
    assert.ok(STEAM_REVEAL.risePx >= 10 && STEAM_REVEAL.risePx <= 12);
    assert.ok(STEAM_REVEAL.risePx + STEAM_REVEAL.dissolveExtraPx <= 16);

    // Hero text movement capped at <= 6px
    assert.ok(HERO_CHOREOGRAPHY.maxTranslatePx <= 6);
  });

  test('every registered project has an illustrative deterministic code snippet without secrets', () => {
    for (const project of PROJECTS) {
      const snippet = PROJECT_CODE_SNIPPETS[project.demoType];
      assert.ok(snippet, `Missing code snippet for ${project.demoType}`);
      assert.ok(snippet.lines.length >= 6);
      assert.ok(snippet.highlightLines.length >= 1);
      const joined = snippet.lines.join('\n').toLowerCase();
      assert.ok(!joined.includes('api_key'));
      assert.ok(!joined.includes('secret'));
    }
  });
});
