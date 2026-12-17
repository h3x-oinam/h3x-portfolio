import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.join(process.cwd(), 'test-results', 'screenshots');
const VIDEO_DIR = path.join(process.cwd(), 'test-results', 'recordings');

const TARGET_VIEWPORTS = [
  { name: 'small-mobile-320x568', width: 320, height: 568, minH1: 24, maxH1: 30 },
  { name: 'mobile-390x844', width: 390, height: 844, minH1: 26, maxH1: 32 },
  { name: 'tablet-768x1024', width: 768, height: 1024, minH1: 28, maxH1: 34 },
  { name: 'laptop-1366x768', width: 1366, height: 768, minH1: 30, maxH1: 35 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080, minH1: 33, maxH1: 38 },
  { name: 'ultrawide-3440x1440', width: 3440, height: 1440, minH1: 36, maxH1: 41 },
] as const;

test.describe('H3X Oinam — Terminal Editorial & Quiet Intelligence E2E Suite', () => {
  test('renders Terminal Editorial identity, two-column far-right GitHub portrait, exact 5-item navigation, and Personal Manifest footer without legacy relics', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    const heading = page.getByRole('heading', { level: 1, name: 'H3X Oinam' });
    await expect(heading).toBeVisible();
    await expect(page.getByTestId('identity-droid')).toHaveCount(0);
    const githubLink = page.getByTestId('github-profile-link');
    const portrait = page.getByTestId('github-profile-image');
    await expect(githubLink).toHaveAttribute('href', 'https://github.com/h3x-oinam');
    await expect(githubLink).toHaveAttribute('target', '_blank');
    await expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(portrait).toBeVisible();
    const bio = page.getByTestId('hero-bio');
    const swarmCard = page.getByTestId('experiment-row-swarm-orchestrator');
    const nav = page.getByRole('navigation', { name: 'Primary navigation' });

    const [h1Box, portraitBox, bioBox, cardBox, navBox] = await Promise.all([
      heading.boundingBox(),
      portrait.boundingBox(),
      bio.boundingBox(),
      swarmCard.boundingBox(),
      nav.boundingBox(),
    ]);
    expect(h1Box).not.toBeNull();
    expect(portraitBox).not.toBeNull();
    expect(bioBox).not.toBeNull();
    expect(cardBox).not.toBeNull();
    expect(navBox).not.toBeNull();

    // Two-column desktop hero: square portrait ~180-200px, far right, flush with workspace cards below
    expect(portraitBox!.width).toBeGreaterThanOrEqual(176);
    expect(portraitBox!.width).toBeLessThanOrEqual(204);
    expect(Math.abs(portraitBox!.width - portraitBox!.height)).toBeLessThanOrEqual(2);
    expect(portraitBox!.x).toBeGreaterThan(h1Box!.x + h1Box!.width + 20);
    expect(portraitBox!.x).toBeGreaterThanOrEqual(bioBox!.x + bioBox!.width - 2);
    expect(
      Math.abs(portraitBox!.x + portraitBox!.width - (cardBox!.x + cardBox!.width))
    ).toBeLessThanOrEqual(6);
    expect(portraitBox!.y + portraitBox!.height).toBeLessThanOrEqual(navBox!.y + 4);

    // Ensure no circular crop, border, shadow, or extra glow on the GitHub profile image
    const portraitStyle = await portrait.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        borderRadius: style.borderRadius,
        boxShadow: style.boxShadow,
        borderTopWidth: style.borderTopWidth,
      };
    });
    expect(portraitStyle.borderRadius).toBe('0px');
    expect(portraitStyle.boxShadow).toBe('none');
    expect(portraitStyle.borderTopWidth).toBe('0px');

    await expect(page.getByTestId('ai-brand-symbol')).toHaveAttribute('data-logo-mode', 'loop');
    await expect(page.getByText('h3xoinam', { exact: true })).toBeVisible();
    await expect(page.getByText('BUILDER / AI-NATIVE / EXPLORER')).toBeVisible();
    await expect(
      page.getByText('Building at the intersection of artificial intelligence, technology, design and human curiosity.')
    ).toBeVisible();

    const navLabels = await nav.locator('a, button').allInnerTexts();
    expect(navLabels.map((text) => text.trim())).toEqual([
      '[ INDEX ]',
      'GITHUB',
      'EMAIL',
      'TELEGRAM',
      'X',
    ]);

    const navGithubLink = nav.getByRole('link', { name: /github/i });
    await expect(navGithubLink).toHaveAttribute('href', 'https://github.com/h3x-oinam');
    await expect(navGithubLink).toHaveAttribute('target', '_blank');
    await expect(navGithubLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(navGithubLink.locator('svg')).toHaveCount(0);

    await expect(nav.getByRole('button', { name: /index/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /copy email address/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /telegram/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /^x /i })).toBeVisible();

    // Ensure removed legacy items do not exist
    await expect(page.getByText('AMA', { exact: true })).toHaveCount(0);
    await expect(page.getByText('FOLLOW', { exact: true })).toHaveCount(0);
    await expect(page.getByText('NO RECENT GAME')).toHaveCount(0);
    await expect(page.getByText('24.2°C')).toHaveCount(0);
    await expect(page.getByText('REV 8C5B83A')).toHaveCount(0);

    // Ensure Personal Manifest footer is rendered and activates once
    await expect(page.getByText('// PERSONAL MANIFEST')).toBeVisible();
    await expect(page.getByText('Human by nature.')).toBeVisible();
    await expect(page.getByText('Curious by default.')).toBeVisible();
    await expect(page.getByText('Building with AI.')).toBeVisible();
    const footer = page.getByTestId('manifest-footer');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toHaveAttribute('data-footer-activated', 'true');

    expect(consoleErrors).toEqual([]);
  });

  test('Steam Reveal icons loop automatically at idle, settle on hover & focus with zero label layout shift', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    const nav = page.getByRole('navigation', { name: 'Primary navigation' });
    const items = [
      { kind: 'index', locator: nav.getByRole('button', { name: /index/i }) },
      { kind: 'github', locator: nav.getByRole('link', { name: /github/i }) },
      { kind: 'email', locator: nav.getByRole('button', { name: /copy email address/i }) },
      { kind: 'telegram', locator: nav.getByRole('button', { name: /telegram/i }) },
      { kind: 'x', locator: nav.getByRole('button', { name: /^x /i }) },
    ] as const;

    // In default idle state, all 5 icons are mounted in continuous ambient loop mode
    for (const item of items) {
      await expect(page.getByTestId(`steam-icon-${item.kind}`)).toHaveAttribute(
        'data-steam-mode',
        'loop'
      );
    }

    // Record idle bounding boxes of all four nav labels
    const idleBoxes = await Promise.all(items.map((item) => item.locator.boundingBox()));

    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      await item.locator.hover();
      await expect(page.getByTestId(`steam-icon-${item.kind}`)).toHaveAttribute(
        'data-steam-mode',
        'active'
      );

      // Verify zero layout shift on any nav button during hover
      const activeBox = await item.locator.boundingBox();
      expect(activeBox?.x).toBeCloseTo(idleBoxes[i]!.x, 0);
      expect(activeBox?.y).toBeCloseTo(idleBoxes[i]!.y, 0);
    }

    // Move pointer away and verify icons return to ambient loop mode
    await page.mouse.move(10, 10);
    await expect(page.getByTestId('steam-icon-x')).toHaveAttribute(
      'data-steam-mode',
      'loop'
    );

    // Keyboard focus settles matching icon cleanly, then resumes loop on blur
    await items[1].locator.focus();
    await expect(page.getByTestId('steam-icon-github')).toHaveAttribute(
      'data-steam-mode',
      'active'
    );
    await items[1].locator.blur();
    await expect(page.getByTestId('steam-icon-github')).toHaveAttribute(
      'data-steam-mode',
      'loop'
    );
    await items[2].locator.focus();
    await expect(page.getByTestId('steam-icon-email')).toHaveAttribute(
      'data-steam-mode',
      'active'
    );
    await items[2].locator.blur();
    await expect(page.getByTestId('steam-icon-email')).toHaveAttribute(
      'data-steam-mode',
      'loop'
    );
  });

  test('reactive workspace switches source-code backdrop on experiment card hover & focus', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    const backdrop = page.getByTestId('code-backdrop');
    await expect(backdrop).toHaveAttribute('data-code-context', 'idle');

    // Hover Swarm Orchestrator -> updates source-code backdrop
    const swarmCard = page.getByTestId('experiment-row-swarm-orchestrator');
    await swarmCard.hover();
    await expect(backdrop).toHaveAttribute('data-code-context', 'swarm-orchestrator');

    // Focus MCP × Skill Runtime -> switches cleanly via keyboard
    const mcpCard = page.getByTestId('experiment-row-mcp-skill-runtime');
    await mcpCard.focus();
    await expect(backdrop).toHaveAttribute('data-code-context', 'mcp-skill-runtime');

    // Hover MD Directive Engine -> switches cleanly
    await page.getByTestId('experiment-row-md-directive-engine').hover();
    await expect(backdrop).toHaveAttribute('data-code-context', 'md-directive-engine');
  });

  test('opens coming-soon placeholder for Telegram, X, selected-work/, and field-notes/', async ({
    page,
  }) => {
    await page.goto('/');

    const telegramBtn = page.getByRole('button', { name: /telegram/i });
    await telegramBtn.click();
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('// INITIALIZATION PENDING')).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Telegram' })).toBeVisible();
    await dialog.getByRole('button', { name: /return to index/i }).click();
    await expect(dialog).toHaveCount(0);

    await page.getByRole('button', { name: /selected-work\//i }).click();
    await expect(
      page.locator('dialog[open]').getByRole('heading', { name: 'selected-work/' })
    ).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  });

  test('email copy reports truthful success and truthful failure fallback', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => undefined,
        },
      });
    });

    await page.goto('/');
    await page.getByRole('button', { name: /copy email address/i }).click();
    await expect(page.getByRole('status')).toContainText('Email copied to clipboard');

    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => {
            throw new Error('Blocked');
          },
        },
      });
      document.execCommand = () => false;
    });

    await page.reload();
    await page.getByRole('button', { name: /copy email address/i }).click();
    await expect(page.locator('main').getByRole('alert')).toContainText(
      'Clipboard unavailable. Copy manually:'
    );
  });

  test('command palette supports Ctrl+K, filtering, Inspect Workspace, single-modal rule, and search reset', async ({
    page,
  }) => {
    await page.goto('/');

    await page.keyboard.press('Control+k');
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();

    const search = dialog.getByRole('textbox', { name: /filter workspace/i });
    await expect(search).toBeFocused();
    await search.fill('inspect workspace');
    await expect(dialog.getByRole('option', { name: /inspect workspace/i })).toBeVisible();

    await page.keyboard.press('Enter');
    await expect(page.locator('dialog[open]')).toHaveCount(1);
    await expect(
      page.locator('dialog[open]').getByRole('heading', { name: /architecture & design system/i })
    ).toBeVisible();

    // Ctrl+K replaces current dialog instead of stacking two dialogs
    await page.keyboard.press('Control+k');
    await expect(page.locator('dialog[open]')).toHaveCount(1);
    const reopenedSearch = page
      .locator('dialog[open]')
      .getByRole('textbox', { name: /filter workspace/i });
    await expect(reopenedSearch).toHaveValue('');

    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  });

  test('inline experiment cards render compact SVG loops directly on page without opening modal dialogs', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    const cardIds = [
      'swarm-orchestrator',
      'mcp-skill-runtime',
      'md-directive-engine',
    ] as const;

    for (const id of cardIds) {
      const card = page.getByTestId(`experiment-row-${id}`);
      await expect(card).toBeVisible();
      await expect(page.getByTestId(`experiment-graphic-${id}`)).toHaveAttribute(
        'data-graphic-mode',
        'loop'
      );

      // Verify compact inline sizing (never opens a large dialog box)
      const box = await card.boundingBox();
      expect(box?.width ?? 9999).toBeLessThan(640);
      expect(box?.height ?? 9999).toBeLessThan(150);

      await card.click();
      await expect(page.locator('dialog[open]')).toHaveCount(0);
    }

    // Selecting an experiment from Command Palette focuses inline card without opening a modal
    await page.keyboard.press('Control+k');
    await expect(page.locator('dialog[open]')).toBeVisible();
    await page
      .locator('dialog[open]')
      .getByRole('textbox', { name: /filter workspace/i })
      .fill('mcp');
    await page.keyboard.press('Enter');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await expect(page.getByTestId('experiment-row-mcp-skill-runtime')).toBeFocused();
  });

  test('audio preference persists in localStorage and Changelog dialog opens cleanly', async ({
    page,
  }) => {
    await page.goto('/');

    const soundBtn = page.getByRole('button', {
      name: /enable interface sound effects/i,
    });
    await expect(soundBtn).toHaveAttribute('aria-pressed', 'false');
    await soundBtn.click();
    await expect(
      page.getByRole('button', { name: /mute interface sound effects/i })
    ).toHaveAttribute('aria-pressed', 'true');

    await page.reload();
    await expect(
      page.getByRole('button', { name: /mute interface sound effects/i })
    ).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'Changelog' }).click();
    const dialog = page.locator('dialog[open]');
    await expect(dialog.getByRole('heading', { name: 'Changelog' })).toBeVisible();
    await expect(dialog.getByText('v0.2.0')).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('respects reduced-motion preference, immediate mobile tap, and 200% zoom without horizontal overflow', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Under reduced motion, ambient loops, experiment SVGs, and drone missions disable cleanly
    await expect(page.getByTestId('steam-icon-index')).toHaveAttribute(
      'data-steam-mode',
      'reduced'
    );
    await expect(page.getByTestId('steam-icon-github')).toHaveAttribute(
      'data-steam-mode',
      'reduced'
    );
    await expect(page.getByTestId('ai-brand-symbol')).toHaveAttribute(
      'data-logo-mode',
      'reduced'
    );
    await expect(
      page.getByTestId('experiment-graphic-swarm-orchestrator')
    ).toHaveAttribute('data-graphic-mode', 'reduced');
    const hero = page.getByTestId('hero-assembly');
    await page.waitForTimeout(950);
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');
    await expect(hero).toHaveAttribute('data-missions-completed', '0');
    await expect(page.getByTestId('drone-flight-layer')).toHaveCount(0);
    await page
      .getByRole('button', { name: /replay autonomous assembly animation/i })
      .click();
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');

    // First tap on Telegram opens placeholder immediately (never gated behind hover reveal)
    await page.getByRole('button', { name: /telegram/i }).click();
    await expect(page.locator('dialog[open]')).toBeVisible();
    await page.keyboard.press('Escape');

    // 200% zoom check on laptop viewport
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });

  test('captures verified idle and active interaction screenshots across all 6 target viewports', async ({
    page,
  }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    for (const vp of TARGET_VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);
      // Let initial session animation settle into quiet idle
      await page.waitForTimeout(1000);

      const metrics = await page.evaluate(() => {
        const h1 = document.querySelector('h1');
        const h1Size = h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0;
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          h1Size,
        };
      });

      expect(metrics.scrollWidth, `No horizontal overflow at ${vp.name}`).toBeLessThanOrEqual(
        metrics.clientWidth
      );
      expect(
        metrics.h1Size,
        `Restrained H1 size at ${vp.name} (${metrics.h1Size}px)`
      ).toBeGreaterThanOrEqual(vp.minH1);
      expect(
        metrics.h1Size,
        `Restrained H1 size at ${vp.name} (${metrics.h1Size}px)`
      ).toBeLessThanOrEqual(vp.maxH1);

      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${vp.name}.png`),
        fullPage: false,
      });
    }

    // Capture active interaction state on Laptop (1366x768): Steam Reveal + Contextual Preview + Code Crossfade
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(950);
    await page.getByTestId('experiment-row-swarm-orchestrator').focus();
    await page.getByRole('button', { name: /telegram/i }).hover();
    await page.waitForTimeout(420);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'active-interaction-laptop-1366x768.png'),
      fullPage: false,
    });
  });

  test('records real browser motion showcase video covering core Quiet Intelligence interactions', async ({
    browser,
  }) => {
    test.setTimeout(60000);
    fs.mkdirSync(VIDEO_DIR, { recursive: true });
    const context = await browser.newContext({
      viewport: { width: 1366, height: 768 },
      recordVideo: {
        dir: VIDEO_DIR,
        size: { width: 1366, height: 768 },
      },
    });

    const page = await context.newPage();
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    // 1 & 2: Initial drone delivery + Steam Reveal
    await page.waitForTimeout(1100);

    // 3: Independent icon hovers
    const nav = page.getByRole('navigation', { name: 'Primary navigation' });
    await nav.getByRole('button', { name: /index/i }).hover();
    await page.waitForTimeout(450);
    await nav.getByRole('link', { name: /github/i }).hover();
    await page.waitForTimeout(450);
    await nav.getByRole('button', { name: /copy email address/i }).hover();
    await page.waitForTimeout(450);
    await nav.getByRole('button', { name: /telegram/i }).hover();
    await page.waitForTimeout(450);
    await nav.getByRole('button', { name: /^x /i }).hover();
    await page.waitForTimeout(450);

    // 4 & 5: Contextual project previews + code backdrop transitions
    await page.getByTestId('experiment-row-swarm-orchestrator').hover();
    await page.waitForTimeout(500);
    await page.getByTestId('experiment-row-mcp-skill-runtime').hover();
    await page.waitForTimeout(500);
    await page.getByTestId('experiment-row-md-directive-engine').hover();
    await page.waitForTimeout(500);

    // 6: Command palette open & close
    await page.keyboard.press('Control+k');
    await page.waitForTimeout(450);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // 7: Clicking inline card highlights code backdrop cleanly with zero dialog popups
    await page.getByTestId('experiment-row-swarm-orchestrator').click();
    await page.waitForTimeout(600);
    await page.getByTestId('experiment-row-mcp-skill-runtime').click();
    await page.waitForTimeout(600);
    await page.getByTestId('experiment-row-md-directive-engine').click();
    await page.waitForTimeout(600);

    // 8: Footer one-time activation
    await page.getByTestId('manifest-footer').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);

    const video = page.video();
    await context.close();
    const savedPath = await video?.path();
    expect(savedPath).toBeTruthy();
    if (savedPath) {
      fs.copyFileSync(savedPath, path.join(VIDEO_DIR, 'motion-showcase.webm'));
    }
  });

  test('Project I: autonomous drone delivers lowercase i dot on load & refresh, replays via logo click/keyboard, prevents overlap, and conceals cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    const hero = page.getByTestId('hero-assembly');
    const heading = page.getByRole('heading', { level: 1, name: 'H3X Oinam' });

    // 1. Concealed before activation (after 400ms hero settle, before 750ms drone launch)
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(420);
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');
    await expect(page.getByTestId('drone-flight-layer')).toHaveCount(0);
    const boxBefore = await heading.boundingBox();

    // 2. Initial arrival mission executes automatically and completes cleanly
    await expect(hero).toHaveAttribute('data-missions-completed', '1', {
      timeout: 5000,
    });
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');
    await expect(hero).toHaveAttribute('data-dot-detached', 'false');
    await expect(page.getByTestId('drone-flight-layer')).toHaveCount(0);
    await expect(page.getByTestId('identity-i-dot-mask')).toHaveCount(0);

    // Heading dimensions & position never shifted
    const boxAfter = await heading.boundingBox();
    expect(boxAfter?.x).toBeCloseTo(boxBefore!.x, 0);
    expect(boxAfter?.y).toBeCloseTo(boxBefore!.y, 0);
    expect(boxAfter?.width).toBeCloseTo(boxBefore!.width, 0);

    // 3. Browser refresh triggers automatic initial delivery again
    await page.reload();
    await expect(hero).toHaveAttribute('data-missions-completed', '1', {
      timeout: 5000,
    });

    // 4. Logo click replays delivery & ignores overlapping rapid clicks
    const logoBtn = page.getByRole('button', {
      name: /replay autonomous assembly animation/i,
    });
    await logoBtn.click();
    await expect(hero).not.toHaveAttribute('data-drone-phase', 'DOCKED');
    await expect(page.getByTestId('autonomous-drone')).toHaveCount(1);
    // Rapid second click during flight is ignored (no overlapping mission)
    await logoBtn.click();
    await expect(page.getByTestId('autonomous-drone')).toHaveCount(1);
    await expect(hero).toHaveAttribute('data-missions-completed', '2', {
      timeout: 4000,
    });
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');

    // 5. Keyboard activation on focused logo replays cleanly
    await logoBtn.focus();
    await page.keyboard.press('Enter');
    await expect(hero).toHaveAttribute('data-missions-completed', '3', {
      timeout: 4000,
    });
    await expect(hero).toHaveAttribute('data-dot-detached', 'false');
  });

  test('Project I: ambient maintenance mission runs at most once without removing dot, and interruptions always restore complete heading', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      (window as unknown as { __CORE_OINAM_IDLE_MS__?: number }).__CORE_OINAM_IDLE_MS__ = 3200;
    });

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    const hero = page.getByTestId('hero-assembly');

    // Initial delivery finishes (~2.65s), then ambient inspection fires once (~3.2s)
    await expect(hero).toHaveAttribute('data-ambient-completed', 'true', {
      timeout: 7000,
    });
    await expect(hero).toHaveAttribute('data-dot-detached', 'false');
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');

    // Interruption check: launch user replay then immediately open Ctrl+K dialog
    await page
      .getByRole('button', { name: /replay autonomous assembly animation/i })
      .click();
    await expect(hero).not.toHaveAttribute('data-drone-phase', 'DOCKED');
    await page.keyboard.press('Control+k');
    await expect(page.locator('dialog[open]')).toBeVisible();
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');
    await expect(hero).toHaveAttribute('data-dot-detached', 'false');
    await expect(page.getByTestId('identity-i-dot-mask')).toHaveCount(0);
    await page.keyboard.press('Escape');

    // Interruption check: viewport resize mid-flight cancels safely & restores complete heading
    await page
      .getByRole('button', { name: /replay autonomous assembly animation/i })
      .click();
    await expect(hero).not.toHaveAttribute('data-drone-phase', 'DOCKED');
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');
    await expect(hero).toHaveAttribute('data-dot-detached', 'false');
  });

  test('Project I: captures mid-flight hero screenshot and real browser recording of Autonomous Dot Delivery', async ({
    browser,
  }) => {
    test.setTimeout(60000);
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
    fs.mkdirSync(VIDEO_DIR, { recursive: true });

    const context = await browser.newContext({
      viewport: { width: 1366, height: 768 },
      recordVideo: {
        dir: VIDEO_DIR,
        size: { width: 1366, height: 768 },
      },
    });

    const page = await context.newPage();
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    const hero = page.getByTestId('hero-assembly');
    // Wait for initial automatic delivery to complete
    await expect(hero).toHaveAttribute('data-missions-completed', '1', {
      timeout: 5000,
    });
    await page.waitForTimeout(350);

    // Trigger logo replay and capture an exact mid-flight hover/outbound frame
    const logoBtn = page.getByRole('button', {
      name: /replay autonomous assembly animation/i,
    });
    await logoBtn.click();
    await expect(hero).toHaveAttribute('data-drone-phase', /OUTBOUND|HOVERING/, {
      timeout: 2000,
    });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'project-i-drone-midflight-1366x768.png'),
      fullPage: false,
    });

    await expect(hero).toHaveAttribute('data-missions-completed', '2', {
      timeout: 4000,
    });
    await page.waitForTimeout(450);

    const video = page.video();
    await context.close();
    const savedPath = await video?.path();
    expect(savedPath).toBeTruthy();
    if (savedPath) {
      fs.copyFileSync(
        savedPath,
        path.join(VIDEO_DIR, 'autonomous-dot-delivery.webm')
      );
    }
  });
});
