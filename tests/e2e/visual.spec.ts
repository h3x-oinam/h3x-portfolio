import { expect, takeSnapshot, test } from '@chromatic-com/playwright';

// Keep visual snapshots deterministic: disable per-test auto-snapshots and
// settle motion/video to static frames so Chromatic diffs stay noise-free.
test.use({
  disableAutoSnapshot: true,
  prefersReducedMotion: 'reduce',
});

async function waitForPageReady(
  page: import('@playwright/test').Page
): Promise<void> {
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
}

test.describe('Chromatic Visual Regression Checkpoints', () => {
  test('captures desktop, laptop, and active preview states', async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await waitForPageReady(page);
    await takeSnapshot(page, 'desktop-1440x900', testInfo);

    await page.setViewportSize({ width: 1366, height: 768 });
    await waitForPageReady(page);
    await takeSnapshot(page, 'laptop-1366x768', testInfo);

    const swarmCard = page.getByTestId('experiment-row-swarm-orchestrator');
    await swarmCard.click();
    await expect(swarmCard).toHaveAttribute('data-preview-active', 'true');
    await takeSnapshot(page, 'laptop-active-preview', testInfo);
  });

  test('captures mobile and compact 320px layouts', async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await waitForPageReady(page);
    await takeSnapshot(page, 'mobile-390x844', testInfo);

    await page.setViewportSize({ width: 320, height: 568 });
    await waitForPageReady(page);
    await takeSnapshot(page, 'small-mobile-320x568', testInfo);
  });

  test('captures all four native dialogs across desktop and mobile', async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await waitForPageReady(page);

    await page
      .getByRole('button', { name: /open project and command index/i })
      .click();
    await expect(page.locator('dialog[open]')).toBeVisible();
    await takeSnapshot(page, 'dialog-index-desktop', testInfo);

    await page
      .locator('dialog[open]')
      .getByRole('option', { name: /inspect workspace/i })
      .click();
    await expect(
      page.getByRole('heading', { name: /architecture & design system/i })
    ).toBeVisible();
    await takeSnapshot(page, 'dialog-inspect-desktop', testInfo);
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);

    await page.getByRole('button', { name: 'Changelog' }).click();
    await expect(
      page.getByRole('heading', { name: 'Changelog' })
    ).toBeVisible();
    await takeSnapshot(page, 'dialog-changelog-desktop', testInfo);
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);

    await page.getByTestId('selected-work-row-lyk').click();
    await expect(page.getByRole('heading', { name: 'LYK' })).toBeVisible();
    await takeSnapshot(page, 'dialog-placeholder-desktop', testInfo);
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);

    await page.setViewportSize({ width: 390, height: 844 });
    await page
      .getByRole('button', { name: /open project and command index/i })
      .click();
    await expect(page.locator('dialog[open]')).toBeVisible();
    await takeSnapshot(page, 'dialog-index-mobile', testInfo);
  });
});
