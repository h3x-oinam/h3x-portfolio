import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = path.join(process.cwd(), 'test-results', 'screenshots');
const VIDEO_DIR = path.join(process.cwd(), 'test-results', 'recordings');

const TARGET_VIEWPORTS = [
  {
    name: 'small-mobile-320x568',
    width: 320,
    height: 568,
    minH1: 36,
    maxH1: 42,
  },
  { name: 'mobile-390x844', width: 390, height: 844, minH1: 40, maxH1: 46 },
  { name: 'tablet-768x1024', width: 768, height: 1024, minH1: 34, maxH1: 40 },
  { name: 'laptop-1366x768', width: 1366, height: 768, minH1: 38, maxH1: 44 },
  {
    name: 'desktop-1920x1080',
    width: 1920,
    height: 1080,
    minH1: 40,
    maxH1: 46,
  },
  {
    name: 'ultrawide-3440x1440',
    width: 3440,
    height: 1440,
    minH1: 40,
    maxH1: 46,
  },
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

    const heading = page.getByRole('heading', {
      level: 1,
      name: 'Oliver Oinam',
    });
    await expect(heading).toBeVisible();
    await expect(page.getByTestId('identity-droid')).toHaveCount(0);
    const githubLink = page.getByTestId('github-profile-link');
    const portrait = page.getByTestId('github-profile-image');
    await expect(githubLink).toHaveAttribute(
      'href',
      'https://github.com/h3x-oinam'
    );
    await expect(githubLink).toHaveAttribute('target', '_blank');
    await expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(portrait).toBeVisible();
    await expect
      .poll(() =>
        portrait.evaluate((el) => (el as HTMLVideoElement).currentSrc)
      )
      .toMatch(/\/assets\/github-profile\.(webm|mp4)$/);
    await expect
      .poll(() =>
        portrait.evaluate((el) => ({
          tag: el.tagName,
          w: (el as HTMLVideoElement).videoWidth,
          h: (el as HTMLVideoElement).videoHeight,
          ready: (el as HTMLVideoElement).readyState,
        }))
      )
      .toMatchObject({ tag: 'VIDEO', w: 800, h: 800 });
    await expect
      .poll(() =>
        portrait.evaluate((el) => (el as HTMLVideoElement).readyState)
      )
      .toBeGreaterThanOrEqual(2);
    await expect
      .poll(() =>
        portrait.evaluate(
          (el) =>
            !(el as HTMLVideoElement).paused &&
            (el as HTMLVideoElement).currentTime > 0
        )
      )
      .toBe(true);

    // Hidden tab pauses hero video and visible tab resumes it
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', {
        configurable: true,
        get: () => true,
      });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expect
      .poll(() => portrait.evaluate((el) => (el as HTMLVideoElement).paused))
      .toBe(true);
    await page.evaluate(() => {
      delete (document as { hidden?: boolean }).hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expect
      .poll(() => portrait.evaluate((el) => !(el as HTMLVideoElement).paused))
      .toBe(true);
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
    expect(
      Math.abs(portraitBox!.width - portraitBox!.height)
    ).toBeLessThanOrEqual(2);
    expect(portraitBox!.x).toBeGreaterThan(h1Box!.x + h1Box!.width + 20);
    expect(portraitBox!.x).toBeGreaterThanOrEqual(
      bioBox!.x + bioBox!.width - 2
    );
    expect(
      Math.abs(
        portraitBox!.x + portraitBox!.width - (cardBox!.x + cardBox!.width)
      )
    ).toBeLessThanOrEqual(6);
    expect(portraitBox!.y + portraitBox!.height).toBeLessThanOrEqual(
      navBox!.y + 4
    );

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

    await expect(page.getByTestId('ai-brand-symbol')).toHaveAttribute(
      'data-logo-mode',
      'loop'
    );
    await expect(page.getByText('h3xoinam', { exact: true })).toBeVisible();
    await expect(
      page.getByText('SELF-TAUGHT BUILDER · AI-NATIVE SYSTEMS')
    ).toBeVisible();
    await expect(
      page.getByText(
        'Self-taught builder shipping production Next.js platforms, real-time Postgres backends, and local-first AI agent tooling with TypeScript, Bun, and MCP.'
      )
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
    await expect(navGithubLink).toHaveAttribute(
      'href',
      'https://github.com/h3x-oinam'
    );
    await expect(navGithubLink).toHaveAttribute('target', '_blank');
    await expect(navGithubLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(navGithubLink.locator('svg')).toHaveCount(0);

    await expect(nav.getByRole('button', { name: /index/i })).toBeVisible();
    await expect(
      nav.getByRole('button', { name: /copy email address/i })
    ).toBeVisible();
    const navTelegramLink = nav.getByRole('link', { name: /telegram/i });
    await expect(navTelegramLink).toHaveAttribute(
      'href',
      'https://t.me/h3xoinam'
    );
    await expect(navTelegramLink).toHaveAttribute('target', '_blank');
    await expect(navTelegramLink).toHaveAttribute('rel', 'noopener noreferrer');

    const navXLink = nav.getByRole('link', { name: /^x$/i });
    await expect(navXLink).toHaveAttribute('href', 'https://x.com/h3x_oinam');
    await expect(navXLink).toHaveAttribute('target', '_blank');
    await expect(navXLink).toHaveAttribute('rel', 'noopener noreferrer');

    // Ensure removed legacy items do not exist
    await expect(page.getByText('AMA', { exact: true })).toHaveCount(0);
    await expect(page.getByText('FOLLOW', { exact: true })).toHaveCount(0);
    await expect(page.getByText('NO RECENT GAME')).toHaveCount(0);
    await expect(page.getByText('24.2°C')).toHaveCount(0);
    await expect(page.getByText('REV 8C5B83A')).toHaveCount(0);

    // Ensure Personal Manifest footer is rendered and activates once
    await expect(page.getByText('// PERSONAL MANIFEST')).toBeVisible();
    await expect(
      page.getByText('Human-directed. AI-accelerated. Evidence-driven.')
    ).toBeVisible();
    await expect(page.getByText('Human by nature.')).toBeVisible();
    await expect(page.getByText('Curious by default.')).toBeVisible();
    await expect(page.getByText('Building with AI.')).toBeVisible();
    const footer = page.getByTestId('manifest-footer');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toHaveAttribute('data-footer-activated', 'true');
    await expect(
      footer.getByRole('link', { name: '© 2026 H3X Oinam' })
    ).toHaveAttribute('href', 'https://github.com/h3x-oinam');
    await expect(
      footer.getByRole('link', { name: 'MIT License' })
    ).toHaveAttribute(
      'href',
      'https://github.com/h3x-oinam/h3x-portfolio/blob/main/LICENSE'
    );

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
      {
        kind: 'email',
        locator: nav.getByRole('button', { name: /copy email address/i }),
      },
      {
        kind: 'telegram',
        locator: nav.getByRole('link', { name: /telegram/i }),
      },
      { kind: 'x', locator: nav.getByRole('link', { name: /^x$/i }) },
    ] as const;

    // In default idle state, all 5 icons are mounted in continuous ambient loop mode
    for (const item of items) {
      await expect(page.getByTestId(`steam-icon-${item.kind}`)).toHaveAttribute(
        'data-steam-mode',
        'loop'
      );
    }

    // Record idle bounding boxes of all four nav labels
    const idleBoxes = await Promise.all(
      items.map((item) => item.locator.boundingBox())
    );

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
    await expect(backdrop).toHaveAttribute(
      'data-code-context',
      'swarm-orchestrator'
    );

    // Focus MCP × Skill Runtime -> switches cleanly via keyboard
    const mcpCard = page.getByTestId('experiment-row-mcp-skill-runtime');
    await mcpCard.focus();
    await expect(backdrop).toHaveAttribute(
      'data-code-context',
      'mcp-skill-runtime'
    );

    // Hover MD Directive Engine -> switches cleanly
    await page.getByTestId('experiment-row-md-directive-engine').hover();
    await expect(backdrop).toHaveAttribute(
      'data-code-context',
      'md-directive-engine'
    );
  });

  test('opens coming-soon placeholder for field-notes/ and unlinked selected-work items', async ({
    page,
  }) => {
    await page.goto('/');

    // Selected work renders inline from GitHub Overview alignment
    const selectedList = page.getByTestId('selected-work-list');
    await expect(selectedList).toBeVisible();
    await expect(
      page.getByTestId('selected-work-row-h3x-portfolio')
    ).toHaveAttribute('href', 'https://github.com/h3x-oinam/h3x-portfolio');
    await page.getByTestId('selected-work-row-lyk').click();
    await expect(
      page.locator('dialog[open]').getByRole('heading', { name: 'LYK' })
    ).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);

    await page.getByRole('button', { name: /field-notes\//i }).click();
    await expect(
      page
        .locator('dialog[open]')
        .getByRole('heading', { name: 'field-notes/' })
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
    await expect(page.getByRole('status')).toContainText(
      'Email copied to clipboard'
    );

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

  test('command palette supports Ctrl+K, filtering, ARIA scroll-into-view, Tab/Enter correctness, and reset on every close path', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 640 });
    await page.goto('/');

    await page.keyboard.press('Control+k');
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();

    const search = dialog.getByRole('combobox', { name: /filter workspace/i });
    await expect(search).toBeFocused();
    await expect(search).toHaveAttribute(
      'aria-controls',
      'command-palette-listbox'
    );
    await expect(search).toHaveAttribute(
      'aria-activedescendant',
      'palette-option-project-swarm-orchestrator'
    );

    // Tabbing onto Close and pressing Enter must close cleanly without executing first option
    await page.keyboard.press('Tab');
    const closeBtn = dialog.getByRole('button', {
      name: /close command palette/i,
    });
    await expect(closeBtn).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await expect(
      page.getByTestId('experiment-row-swarm-orchestrator')
    ).toHaveAttribute('data-preview-active', 'false');

    // Ctrl+K reset test: type a query, close via Ctrl+K, reopen cleanly with empty query
    await page.keyboard.press('Control+k');
    await expect(search).toBeFocused();
    await search.fill('swarm');
    await page.keyboard.press('Control+k');
    await expect(page.locator('dialog[open]')).toHaveCount(0);

    await page.keyboard.press('Control+k');
    await expect(search).toHaveValue('');

    // ArrowDown updates aria-activedescendant and keeps last option scrolled into view
    await page.keyboard.press('ArrowDown');
    await expect(search).toHaveAttribute(
      'aria-activedescendant',
      'palette-option-project-mcp-skill-runtime'
    );
    const totalOptions = await dialog.getByRole('option').count();
    for (let i = 1; i < totalOptions - 1; i += 1) {
      await page.keyboard.press('ArrowDown');
    }
    const lastOption = dialog.getByRole('option').last();
    await expect(lastOption).toHaveAttribute('aria-selected', 'true');
    const scrollCheck = await dialog.evaluate((el) => {
      const scroller = el.querySelector(
        '.overflow-y-auto'
      ) as HTMLElement | null;
      const options = el.querySelectorAll('[role="option"]');
      const last = options[options.length - 1] as HTMLElement | undefined;
      if (!scroller || !last) return false;
      const s = scroller.getBoundingClientRect();
      const l = last.getBoundingClientRect();
      return l.top >= s.top - 1 && l.bottom <= s.bottom + 1;
    });
    expect(scrollCheck).toBe(true);

    // Pressing Enter while focused on a specific option button executes THAT option, not index 0
    const changelogOption = dialog.getByRole('option', {
      name: /view changelog/i,
    });
    await changelogOption.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('dialog[open]')).toHaveCount(1);
    await expect(
      page.locator('dialog[open]').getByRole('heading', { name: 'Changelog' })
    ).toBeVisible();

    // Ctrl+K replaces current dialog cleanly, then typing Inspect Workspace runs from input
    await page.keyboard.press('Control+k');
    await expect(page.locator('dialog[open]')).toHaveCount(1);
    const reopenedSearch = page
      .locator('dialog[open]')
      .getByRole('combobox', { name: /filter workspace/i });
    await expect(reopenedSearch).toHaveValue('');
    await reopenedSearch.fill('inspect workspace');
    await page.keyboard.press('Enter');
    await expect(
      page
        .locator('dialog[open]')
        .getByRole('heading', { name: /architecture & design system/i })
    ).toBeVisible();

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
      'obsidian-graph-memory',
    ] as const;

    for (const id of cardIds) {
      const card = page.getByTestId(`experiment-row-${id}`);
      await expect(card).toBeVisible();
      await expect(
        page.getByTestId(`experiment-graphic-${id}`)
      ).toHaveAttribute('data-graphic-mode', 'loop');

      // Verify compact inline sizing (never opens a large dialog box)
      const box = await card.boundingBox();
      expect(box?.width ?? 9999).toBeLessThan(640);
      expect(box?.height ?? 9999).toBeLessThan(150);

      await card.click();
      await expect(page.locator('dialog[open]')).toHaveCount(0);
      await expect(card).toHaveAttribute('data-preview-active', 'true');
      await expect(
        page.getByTestId(`experiment-graphic-${id}`)
      ).toHaveAttribute('data-graphic-active', 'true');
      await expect(page.getByTestId('experiments-active-label')).toContainText(
        id
      );
    }

    // Right-edge hover must not shift geometry or oscillate active state
    for (const id of cardIds) {
      const card = page.getByTestId(`experiment-row-${id}`);
      await card.scrollIntoViewIfNeeded();
      const before = await card.boundingBox();
      expect(before).not.toBeNull();
      await page.mouse.move(
        before!.x + before!.width - 1,
        before!.y + before!.height / 2
      );
      await page.waitForTimeout(250);
      const after = await card.boundingBox();
      expect(Math.abs(after!.x - before!.x)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(after!.height - before!.height)).toBeLessThanOrEqual(0.5);
      await expect(card).toHaveAttribute('data-preview-active', 'true');
      await page.mouse.move(10, 10);
      await page.waitForTimeout(100);
    }

    // Selecting an experiment from Command Palette focuses inline card without opening a modal
    await page.keyboard.press('Control+k');
    await expect(page.locator('dialog[open]')).toBeVisible();
    await page
      .locator('dialog[open]')
      .getByRole('combobox', { name: /filter workspace/i })
      .fill('mcp');
    await page.keyboard.press('Enter');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await expect(
      page.getByTestId('experiment-row-mcp-skill-runtime')
    ).toBeFocused();

    // Switching experiments via [ INDEX ] click must not let scroll-induced hover hijack active state
    await page
      .getByRole('button', { name: /open project and command index/i })
      .click();
    await page
      .locator('dialog[open]')
      .getByRole('option', { name: /swarm orchestrator/i })
      .click();
    await page.waitForTimeout(350);
    await expect(
      page.getByTestId('experiment-row-swarm-orchestrator')
    ).toHaveAttribute('data-preview-active', 'true');
    await expect(
      page.getByTestId('experiment-row-mcp-skill-runtime')
    ).toHaveAttribute('data-preview-active', 'false');
    await expect(page.getByTestId('code-backdrop')).toHaveAttribute(
      'data-code-context',
      'swarm-orchestrator'
    );

    await page
      .getByRole('button', { name: /open project and command index/i })
      .click();
    await page
      .locator('dialog[open]')
      .getByRole('option', { name: /mcp/i })
      .click();
    await page.waitForTimeout(350);
    await expect(
      page.getByTestId('experiment-row-mcp-skill-runtime')
    ).toHaveAttribute('data-preview-active', 'true');
    await expect(
      page.getByTestId('experiment-row-swarm-orchestrator')
    ).toHaveAttribute('data-preview-active', 'false');
    await expect(page.getByTestId('code-backdrop')).toHaveAttribute(
      'data-code-context',
      'mcp-skill-runtime'
    );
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
    await expect(
      dialog.getByRole('heading', { name: 'Changelog' })
    ).toBeVisible();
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
    await expect
      .poll(() =>
        page.getByTestId('github-profile-image').evaluate((el) => ({
          tag: el.tagName,
          src: (el as HTMLImageElement).currentSrc,
        }))
      )
      .toMatchObject({
        tag: 'IMG',
        src: expect.stringMatching(/\/assets\/github-profile\.png$/),
      });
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

    // First tap on unlinked item opens placeholder immediately (never gated behind hover reveal)
    await page.getByTestId('selected-work-row-lyk').click();
    await expect(page.locator('dialog[open]')).toBeVisible();
    await page.keyboard.press('Escape');

    // True 200% browser-zoom equivalent (683x384 CSS viewport = 1366x768 at 200% zoom)
    await page.setViewportSize({ width: 683, height: 384 });
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);

    // Check open dialogs also fit without horizontal overflow at 200% browser zoom
    await page.keyboard.press('Control+k');
    const paletteDialog = page.locator('dialog[open]');
    await expect(paletteDialog).toBeVisible();
    const paletteFits = await paletteDialog.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return (
        el.scrollWidth <= el.clientWidth + 1 &&
        r.left >= 0 &&
        r.right <= window.innerWidth + 1 &&
        r.height <= window.innerHeight + 1
      );
    });
    expect(paletteFits).toBe(true);
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Changelog' }).click();
    const changelogDialog = page.locator('dialog[open]');
    await expect(changelogDialog).toBeVisible();
    const changelogFits = await changelogDialog.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return (
        el.scrollWidth <= el.clientWidth + 1 &&
        r.left >= 0 &&
        r.right <= window.innerWidth + 1 &&
        r.height <= window.innerHeight + 1
      );
    });
    expect(changelogFits).toBe(true);
    await page.keyboard.press('Escape');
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

      expect(
        metrics.scrollWidth,
        `No horizontal overflow at ${vp.name}`
      ).toBeLessThanOrEqual(metrics.clientWidth);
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
    await page.getByRole('link', { name: /telegram/i }).hover();
    await page.waitForTimeout(420);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'active-interaction-laptop-1366x768.png'),
      fullPage: false,
    });
  });

  test('records real browser motion showcase video covering core Quiet Intelligence interactions', async ({
    browser,
  }) => {
    test.setTimeout(90000);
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
    await nav.getByRole('link', { name: /telegram/i }).hover();
    await page.waitForTimeout(450);
    await nav.getByRole('link', { name: /^x$/i }).hover();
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
    const heading = page.getByRole('heading', {
      level: 1,
      name: 'Oliver Oinam',
    });

    // 1. Concealed before activation (after 420ms hero settle, before 2000ms drone launch)
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(420);
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');
    await expect(page.getByTestId('drone-flight-layer')).toHaveCount(0);
    const boxBefore = await heading.boundingBox();

    // 2. Initial arrival mission executes automatically and completes cleanly
    await expect(hero).toHaveAttribute('data-missions-completed', '1', {
      timeout: 8500,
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
      timeout: 8500,
    });

    // 4. Logo click replays delivery & ignores overlapping rapid clicks
    const logoBtn = page.getByRole('button', {
      name: /replay autonomous assembly animation/i,
    });
    await logoBtn.click();
    await expect(hero).not.toHaveAttribute('data-drone-phase', 'DOCKED');
    await expect(page.getByTestId('autonomous-drone')).toHaveCount(1);

    // Neural logo row (z-20) must sit in hero stacking context above drone-flight-layer (z-10)
    const stackingValid = await page.evaluate(() => {
      const heroEl = document.querySelector('[data-testid="hero-assembly"]');
      const flightEl = document.querySelector(
        '[data-testid="drone-flight-layer"]'
      );
      const logoBtnEl = document.querySelector(
        'button[aria-label="Replay autonomous assembly animation"]'
      );
      const logoRow = logoBtnEl?.parentElement ?? null;
      if (!heroEl || !flightEl || !logoRow) return false;

      // Ensure no intermediate wrapper between heroEl and logoRow traps logoRow in a lower stacking context
      let cur: HTMLElement | null = logoRow.parentElement;
      while (cur && cur !== heroEl) {
        const s = window.getComputedStyle(cur);
        if (s.position !== 'static' && s.zIndex !== 'auto') {
          return false;
        }
        cur = cur.parentElement;
      }
      const logoZ = Number(window.getComputedStyle(logoRow).zIndex);
      const flightZ = Number(window.getComputedStyle(flightEl).zIndex);
      return (
        Number.isFinite(logoZ) && Number.isFinite(flightZ) && logoZ > flightZ
      );
    });
    expect(stackingValid).toBe(true);

    // Rapid second click during flight is ignored (no overlapping mission)
    await logoBtn.click();
    await expect(page.getByTestId('autonomous-drone')).toHaveCount(1);
    await expect(hero).toHaveAttribute('data-missions-completed', '2', {
      timeout: 6500,
    });
    await expect(hero).toHaveAttribute('data-drone-phase', 'DOCKED');

    // 5. Keyboard activation on focused logo replays cleanly
    await logoBtn.focus();
    await page.keyboard.press('Enter');
    await expect(hero).toHaveAttribute('data-missions-completed', '3', {
      timeout: 6500,
    });
    await expect(hero).toHaveAttribute('data-dot-detached', 'false');
  });

  test('Project I: ambient maintenance mission runs at most once without removing dot, and interruptions always restore complete heading', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      (
        window as unknown as { __H3X_OINAM_IDLE_MS__?: number }
      ).__H3X_OINAM_IDLE_MS__ = 7200;
    });

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    const hero = page.getByTestId('hero-assembly');

    // Initial delivery finishes (~6.05s), then ambient inspection fires once (~7.2s + ~3.0s)
    await expect(hero).toHaveAttribute('data-ambient-completed', 'true', {
      timeout: 15000,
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
    test.setTimeout(90000);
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
      timeout: 8500,
    });
    await page.waitForTimeout(350);

    // Trigger logo replay and capture an exact mid-flight hover/outbound frame
    const logoBtn = page.getByRole('button', {
      name: /replay autonomous assembly animation/i,
    });
    await logoBtn.click();
    await expect(hero).toHaveAttribute(
      'data-drone-phase',
      /OUTBOUND|HOVERING/,
      {
        timeout: 2800,
      }
    );
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'project-i-drone-midflight-1366x768.png'),
      fullPage: false,
    });

    await expect(hero).toHaveAttribute('data-missions-completed', '2', {
      timeout: 6500,
    });
    await page.waitForTimeout(450);

    // Capture a mobile (390x844) mid-flight frame verifying side-gutter routing around the portrait
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    await logoBtn.click();
    await expect(hero).toHaveAttribute('data-drone-phase', 'OUTBOUND', {
      timeout: 2800,
    });
    await page.waitForTimeout(480);
    await page.screenshot({
      path: path.join(
        SCREENSHOT_DIR,
        'project-i-drone-midflight-mobile-390x844.png'
      ),
      fullPage: false,
    });
    await expect(hero).toHaveAttribute('data-missions-completed', '3', {
      timeout: 6500,
    });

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

  test('renders custom Terminal Noir 404 route and returns cleanly to index', async ({
    page,
  }) => {
    const response = await page.goto('/does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { name: /404: route not found/i })
    ).toBeVisible();
    await page.getByRole('link', { name: /return to index/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole('heading', { name: 'Oliver Oinam' })
    ).toBeVisible();
  });

  test('renders accessible portrait fallback when GitHub artwork fails to load', async ({
    page,
  }) => {
    await page.route('**/assets/github-profile.{webm,mp4,gif,png}', (route) =>
      route.abort()
    );
    await page.goto('/');
    const fallback = page.getByTestId('github-profile-fallback');
    await expect(fallback).toBeVisible();
    await expect(fallback).toContainText('@h3x-oinam');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBe(false);
  });

  test('keeps audio toggle functional in-memory when localStorage throws SecurityError', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        get() {
          return {
            getItem() {
              throw new DOMException('Storage disabled', 'SecurityError');
            },
            setItem() {
              throw new DOMException('Storage disabled', 'SecurityError');
            },
          };
        },
      });
    });

    await page.goto('/');
    const soundBtn = page.getByRole('button', {
      name: /enable interface sound effects/i,
    });
    await expect(soundBtn).toHaveAttribute('aria-pressed', 'false');
    await soundBtn.click();
    await expect(
      page.getByRole('button', { name: /mute interface sound effects/i })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  test('traps Tab focus and handles Escape cleanly when native dialog showModal is unavailable', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
        configurable: true,
        value: undefined,
      });
      Object.defineProperty(HTMLDialogElement.prototype, 'close', {
        configurable: true,
        value: undefined,
      });
    });

    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Changelog' });
    await trigger.click();

    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');

    // Tabbing multiple times stays strictly inside the fallback dialog
    for (let i = 0; i < 4; i += 1) {
      await page.keyboard.press('Tab');
      const inside = await dialog.evaluate((el) =>
        el.contains(document.activeElement)
      );
      expect(inside).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
});
