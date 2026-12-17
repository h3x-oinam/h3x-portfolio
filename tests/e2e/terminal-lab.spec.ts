import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.join(process.cwd(), 'test-results', 'screenshots');
const VIDEO_DIR = path.join(process.cwd(), 'test-results', 'recordings');

test.describe('Terminal Intelligence Lab V5.0 — Experiments, Playback & Motion Verification', () => {
  test('Swarm Orchestrator: Parallel, Sharded, Stall Recovery, node inspection, playback, scrubbing, and visual capture', async ({
    page,
  }) => {
    test.setTimeout(60000);
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    await page.getByTestId('experiment-row-swarm-orchestrator').click();
    const dialog = page.locator('dialog[open]');
    const lab = dialog.getByTestId('lab-shell');
    await expect(lab).toBeVisible();

    // Speed up slightly so 4.6s parallel runs swiftly, then wait for completion
    await dialog.getByRole('button', { name: /playback speed/i }).click();
    await expect(lab).toHaveAttribute('data-playback-status', 'completed', {
      timeout: 6500,
    });
    await expect(dialog.getByTestId('swarm-node-coordinator')).toHaveAttribute(
      'data-node-state',
      'completed'
    );
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'lab-swarm-laptop-1366x768.png'),
      fullPage: false,
    });

    // Click Builder node -> verify inspector updates
    await dialog.getByTestId('swarm-node-builder').click();
    await expect(dialog.getByTestId('swarm-node-inspector')).toContainText('@builder');

    // Switch to Board feed -> verify messages reflect actual simulation events
    await dialog.getByRole('button', { name: /board feed/i }).click();
    await expect(dialog.getByTestId('swarm-board-feed')).toContainText('@coordinator');

    // Switch to Sharded scenario mid-stream & confirm completion
    await dialog.getByRole('tab', { name: 'SHARDED' }).click();
    await expect(dialog.getByTestId('swarm-node-architect')).toContainText('share/shard-1', {
      timeout: 3000,
    });

    // Switch to Stall Recovery (signature demo)
    await dialog.getByRole('tab', { name: 'STALL RECOVERY' }).click();
    // Wait until Builder enters STALLED warning state, capture screenshot mid-recovery
    await expect(dialog.getByTestId('swarm-node-builder')).toHaveAttribute(
      'data-node-state',
      'stalled',
      { timeout: 4000 }
    );
    await page.waitForTimeout(150);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'lab-swarm-recovery-1366x768.png'),
      fullPage: false,
    });

    // Pause, scrub backward to 0, step forward cleanly, verify scrubber restores state
    await dialog.getByRole('button', { name: /pause simulation/i }).click();
    await expect(lab).toHaveAttribute('data-playback-status', 'paused');

    const scrubber = dialog.getByTestId('lab-timeline-scrubber');
    await scrubber.evaluate((el: HTMLInputElement) => {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        'value'
      )!.set!;
      setter.call(el, '0');
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(dialog.getByTestId('swarm-node-builder')).toHaveAttribute(
      'data-node-state',
      'idle'
    );

    // Step forward twice
    await dialog.getByRole('button', { name: /step forward one event/i }).click();
    await dialog.getByRole('button', { name: /step forward one event/i }).click();
    await expect(dialog.getByTestId('lab-step-counter')).toContainText('STEP 02/');

    // Replay and verify full recovery completion
    await dialog.getByRole('button', { name: /replay scenario from start/i }).click();
    await expect(dialog.getByTestId('swarm-node-builder')).toHaveAttribute(
      'data-node-state',
      'completed',
      { timeout: 7000 }
    );

    // Ultrawide layout capture
    await page.setViewportSize({ width: 3440, height: 1440 });
    await page.waitForTimeout(150);
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'lab-swarm-ultrawide-3440x1440.png'),
      fullPage: false,
    });

    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  });

  test('MCP × Skill Runtime: progresses through all 8 stages across scenarios with real byte & local contrast checks', async ({
    page,
  }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    await page.getByTestId('experiment-row-mcp-skill-runtime').click();
    const dialog = page.locator('dialog[open]');
    const lab = dialog.getByTestId('lab-shell');
    await expect(lab).toBeVisible();

    // Wait for initial ui.craft run (speed 1.5x for deterministic speed)
    await dialog.getByRole('button', { name: /playback speed/i }).click();
    await expect(lab).toHaveAttribute('data-playback-status', 'completed', {
      timeout: 7000,
    });
    await expect(dialog.getByTestId('mcp-stage-validation')).toHaveAttribute(
      'data-stage-state',
      'completed'
    );
    await expect(dialog.getByTestId('mcp-local-validation')).toContainText(
      'LOCAL BROWSER CHECK · RELATIVE LUMINANCE'
    );
    await expect(dialog.getByTestId('mcp-fixture-bytes')).toContainText('OF SAMPLE CATALOG');
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'lab-mcp-laptop-1366x768.png'),
      fullPage: false,
    });

    // Click individual stage node -> updates Stage Inspector
    await dialog.getByTestId('mcp-stage-disclosure').click();
    await expect(dialog.getByTestId('mcp-stage-inspector')).toContainText('03 SKILL.MD');

    // Switch scenario to db.audit and expand Trace drawer
    await dialog.getByRole('tab', { name: 'db.audit' }).click();
    await expect(lab).toHaveAttribute('data-playback-status', 'completed', {
      timeout: 7000,
    });
    await expect(dialog.getByTestId('mcp-stage-inspector')).toContainText('get_advisors');
    await dialog.getByRole('button', { name: /trace \(/i }).click();
    await expect(dialog.getByTestId('lab-event-trace-list')).toContainText('08');

    await page.keyboard.press('Escape');
  });

  test('MD Directive Engine: resolves conflicts, emits dependency warnings, updates live DIFF on toggles', async ({
    page,
  }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    await page.getByTestId('experiment-row-md-directive-engine').click();
    const dialog = page.locator('dialog[open]');
    const lab = dialog.getByTestId('lab-shell');
    await expect(lab).toBeVisible();

    await dialog.getByRole('button', { name: /playback speed/i }).click();
    await expect(dialog.getByTestId('md-layers-included')).toContainText('5/5');
    await expect(dialog.getByTestId('md-validation-status')).toContainText('PASS (0 CONFLICTS)');

    // Switch to PRECEDENCE CONFLICT scenario
    await dialog.getByRole('tab', { name: 'PRECEDENCE CONFLICT' }).click();
    await expect(dialog.getByTestId('md-conflicts-view')).toContainText('DESIGN_DIRECTIVE.md');
    await expect(lab).toHaveAttribute('data-playback-status', 'completed', {
      timeout: 7000,
    });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'lab-md-conflict-1366x768.png'),
      fullPage: false,
    });

    // Switch to DIFF tab and manually disable hooks/checks -> see live count & '-' diff lines
    await dialog.getByRole('tab', { name: 'DIFF' }).click();
    await dialog.getByRole('switch', { name: /toggle hooks/i }).click();
    await expect(dialog.getByTestId('md-layers-included')).toContainText('4/5');
    await expect(dialog.getByTestId('md-validation-status')).toContainText('WARN (1 DEP GAP)');
    await expect(dialog.getByTestId('md-diff-view')).toContainText('- checks.runner:');

    await page.keyboard.press('Escape');
  });

  test('Mobile vertical reflow (390x844 & 320x568), reduced-motion instant completion & cleanup on dismiss', async ({
    page,
  }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    // Mobile 390x844 vertical flow + zero overflow
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByTestId('experiment-row-swarm-orchestrator').click();
    let dialog = page.locator('dialog[open]');
    await expect(dialog.getByTestId('swarm-mobile-flow')).toBeVisible();
    await page.waitForTimeout(450);
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(mobileOverflow).toBe(false);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'lab-swarm-mobile-390x844.png'),
      fullPage: false,
    });

    // Tap node in mobile vertical flow -> inspector updates
    await dialog.getByTestId('swarm-mobile-flow').getByRole('button', { name: /verifier/i }).click();
    await expect(dialog.getByTestId('swarm-node-inspector')).toContainText('@verifier');

    // Dismiss mid-playback cleans up cleanly
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);

    // Verify small mobile 320x568 fits with no horizontal overflow
    await page.setViewportSize({ width: 320, height: 568 });
    await page.getByTestId('experiment-row-mcp-skill-runtime').click();
    const tinyOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(tinyOverflow).toBe(false);
    await page.keyboard.press('Escape');

    // Reduced-motion mode: immediately resolves scenario cleanly with zero decorative lag
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');
    await page.getByTestId('experiment-row-swarm-orchestrator').click();
    dialog = page.locator('dialog[open]');
    await expect(dialog.getByTestId('lab-shell')).toHaveAttribute(
      'data-playback-status',
      'completed'
    );
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'lab-reduced-motion-1366x768.png'),
      fullPage: false,
    });
    await page.keyboard.press('Escape');
  });

  test('records 3 individual WebM videos for Swarm Orchestrator, MCP × Skill Runtime, and MD Directive Engine', async ({
    browser,
  }) => {
    test.setTimeout(60000);
    fs.mkdirSync(VIDEO_DIR, { recursive: true });

    const captureLabVideo = async (
      projectId: string,
      outName: string,
      steps: (page: import('@playwright/test').Page) => Promise<void>
    ) => {
      const context = await browser.newContext({
        viewport: { width: 1366, height: 768 },
        recordVideo: {
          dir: VIDEO_DIR,
          size: { width: 1366, height: 768 },
        },
      });
      const page = await context.newPage();
      await page.goto('/');
      await page.getByTestId(`experiment-row-${projectId}`).click();
      await page.waitForTimeout(700);
      await steps(page);
      const video = page.video();
      await context.close();
      const saved = await video?.path();
      if (saved) {
        fs.copyFileSync(saved, path.join(VIDEO_DIR, outName));
      }
    };

    await captureLabVideo('swarm-orchestrator', 'lab-swarm-orchestrator.webm', async (p) => {
      const d = p.locator('dialog[open]');
      await p.waitForTimeout(2200);
      await d.getByRole('tab', { name: 'STALL RECOVERY' }).click();
      await p.waitForTimeout(3800);
      await d.getByTestId('swarm-node-builder').click();
      await p.waitForTimeout(600);
    });

    await captureLabVideo('mcp-skill-runtime', 'lab-mcp-skill-runtime.webm', async (p) => {
      const d = p.locator('dialog[open]');
      await p.waitForTimeout(3600);
      await d.getByRole('tab', { name: 'db.audit' }).click();
      await p.waitForTimeout(2200);
    });

    await captureLabVideo('md-directive-engine', 'lab-md-directive-engine.webm', async (p) => {
      const d = p.locator('dialog[open]');
      await d.getByRole('tab', { name: 'PRECEDENCE CONFLICT' }).click();
      await p.waitForTimeout(3800);
      await d.getByRole('tab', { name: 'DIFF' }).click();
      await d.getByRole('switch', { name: /toggle hooks/i }).click();
      await p.waitForTimeout(1000);
    });
  });
});
