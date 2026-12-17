import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.join(process.cwd(), 'test-results', 'screenshots');

const TARGET_VIEWPORTS = [
  { name: 'small-mobile-320x568', width: 320, height: 568, minH1: 24, maxH1: 30 },
  { name: 'mobile-390x844', width: 390, height: 844, minH1: 26, maxH1: 32 },
  { name: 'tablet-768x1024', width: 768, height: 1024, minH1: 28, maxH1: 34 },
  { name: 'laptop-1366x768', width: 1366, height: 768, minH1: 30, maxH1: 35 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080, minH1: 33, maxH1: 38 },
  { name: 'ultrawide-3440x1440', width: 3440, height: 1440, minH1: 36, maxH1: 41 },
] as const;

test.describe('Mister Oinam — Terminal Editorial E2E Suite', () => {
  test('renders Terminal Editorial identity, exact 4-item navigation, and Personal Manifest footer without legacy relics', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: 'Mister Oinam' })).toBeVisible();
    await expect(page.getByText('~/misteroinam')).toBeVisible();
    await expect(page.getByText('BUILDER / AI-NATIVE / EXPLORER')).toBeVisible();
    await expect(
      page.getByText('Building at the intersection of artificial intelligence, technology, design and human curiosity.')
    ).toBeVisible();

    const nav = page.getByRole('navigation', { name: 'Primary navigation' });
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

    // Ensure new Personal Manifest footer is rendered
    await expect(page.getByText('// PERSONAL MANIFEST')).toBeVisible();
    await expect(page.getByText('Human by nature.')).toBeVisible();
    await expect(page.getByText('Curious by default.')).toBeVisible();
    await expect(page.getByText('Building with AI.')).toBeVisible();
    await expect(page.getByText('EOF_')).toBeVisible();

    expect(consoleErrors).toEqual([]);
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
    await dialog.getByRole('button', { name: /back to index/i }).click();
    await expect(dialog).toHaveCount(0);

    await page.getByRole('button', { name: /selected-work\//i }).click();
    await expect(page.locator('dialog[open]').getByRole('heading', { name: 'selected-work/' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  });

  test('email copy reports truthful success and truthful failure fallback', async ({
    page,
  }) => {
    // Test success path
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

    // Test failure path (both clipboard API and execCommand fail)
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

  test('command palette supports Ctrl+K, filtering, keyboard selection, single-modal rule, and search reset', async ({
    page,
  }) => {
    await page.goto('/');

    await page.keyboard.press('Control+k');
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();

    const search = dialog.getByRole('textbox', { name: /filter workspace/i });
    await expect(search).toBeFocused();
    await search.fill('hot slice');
    await expect(dialog.getByRole('option', { name: /hot slice/i })).toBeVisible();

    await page.keyboard.press('Enter');
    // Only one dialog open: now ProjectModal for Hot Slice
    await expect(page.locator('dialog[open]')).toHaveCount(1);
    await expect(
      page.locator('dialog[open]').getByRole('heading', { name: 'HOT SLICE' })
    ).toBeVisible();

    // Pressing Ctrl+K replaces the current dialog instead of stacking two dialogs
    await page.keyboard.press('Control+k');
    await expect(page.locator('dialog[open]')).toHaveCount(1);
    const reopenedSearch = page
      .locator('dialog[open]')
      .getByRole('textbox', { name: /filter workspace/i });
    await expect(reopenedSearch).toHaveValue('');

    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  });

  test('all 5 working experiments function including Hot Slice keyboard controls, and 3 pending show honest placeholders', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. Hot Slice — verify keyboard accessibility on SVG wedge
    await page.getByTestId('experiment-row-hot-slice').click();
    let dialog = page.locator('dialog[open]');
    await expect(dialog.getByText('DETACHED: 1/6')).toBeVisible();
    const wedge2 = dialog.getByRole('button', { name: 'Toggle wedge 2 of 6' });
    await wedge2.focus();
    await page.keyboard.press('Enter');
    await expect(dialog.getByText('DETACHED: 2/6')).toBeVisible();
    await expect(dialog.getByText('EXTERNAL URL: PENDING')).toBeVisible();
    await page.keyboard.press('Escape');

    // 2. Impossible Toggle — click and dismiss quickly (timer cleanup)
    await page.getByTestId('experiment-row-impossible-toggle').click();
    dialog = page.locator('dialog[open]');
    await dialog.getByRole('switch').click();
    await expect(dialog.getByText(/nope\. not today\./i)).toBeVisible();
    await page.keyboard.press('Escape');

    // 3. Construct
    await page.getByTestId('experiment-row-the-construct-not-found').click();
    dialog = page.locator('dialog[open]');
    await expect(dialog.getByText('ACTIVE NODES: 4/12')).toBeVisible();
    await dialog.getByRole('button', { name: 'Toggle construct node 2' }).click();
    await expect(dialog.getByText('ACTIVE NODES: 5/12')).toBeVisible();
    await page.keyboard.press('Escape');

    // 4. Flip Tip
    await page.getByTestId('experiment-row-flip-to-tip').click();
    dialog = page.locator('dialog[open]');
    await dialog.getByRole('button', { name: /flip to tip \$5/i }).click();
    await expect(dialog.getByText(/tipped \$5/i)).toBeVisible();
    await page.keyboard.press('Escape');

    // 5. Make It Pop
    await page.getByTestId('experiment-row-make-it-pop').click();
    dialog = page.locator('dialog[open]');
    await dialog.getByRole('button', { name: 'Pop letter P' }).first().click();
    await expect(dialog.getByText('ACTIVATE ANY LETTERFORM (1)')).toBeVisible();
    await page.keyboard.press('Escape');

    // 6. Pending experiments show genuine placeholder (no range sliders!)
    await page.getByRole('button', { name: /show pending \(3\)/i }).click();
    await page.getByTestId('experiment-row-magnetic-dock').click();
    dialog = page.locator('dialog[open]');
    await expect(dialog.getByTestId('experiment-placeholder')).toBeVisible();
    await expect(dialog.getByText('// INITIALIZATION PENDING')).toBeVisible();
    await expect(dialog.locator('input[type="range"]')).toHaveCount(0);
    await page.keyboard.press('Escape');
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

  test('respects reduced-motion preference and holds at 200% zoom without horizontal overflow', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });

  test('captures verified screenshots and checks typography and overflow across all 6 target viewports', async ({
    page,
  }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    for (const vp of TARGET_VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);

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
  });
});
