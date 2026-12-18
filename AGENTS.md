# AGENTS.md — H3X Oinam

Operating instructions for engineers and AI coding agents in `h3x-oinam/h3x-oinam`.

## Canonical Reference Pointers

Load specific docs only when the task touches their domain:
- Visual rules, palette, typography, motion choreography, or accessibility -> [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md)
- Component boundaries, modal/audio lifecycles, or availability contract -> [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- Architectural history and superseded vs active decisions -> [docs/DECISIONS.md](./docs/DECISIONS.md)
- CSS variables and SVG keyframes -> [app/globals.css](./app/globals.css) and [lib/motion-tokens.ts](./lib/motion-tokens.ts)
- Scripts and dependencies -> [package.json](./package.json)

## Architecture & Engineering Constraints

- **Static-first:** Keep `app/page.tsx` and `app/layout.tsx` Server Components; isolate `'use client'` strictly to interactive components and hooks. Do not add databases, API routes, Sentry, Supabase, or Firebase without explicit owner approval.
- **Single source of truth for content:** Personal identity, GitHub/contact/social profiles, manifesto, and workspace/concept registries live in [lib/site-config.ts](./lib/site-config.ts) and [lib/portfolio-data.ts](./lib/portfolio-data.ts). Respect `AvailabilityStatus` (`'available' | 'coming-soon' | 'hidden'`) everywhere via [lib/portfolio-utils.ts](./lib/portfolio-utils.ts); never hardcode copy, `href="#"` placeholders, or fabricated telemetry.
- **Single-modal native `<dialog>`:** Route dialogs exclusively through `PortfolioShell`'s discriminated union and `ModalDialog` (`showModal()`). Keep `CommandPalette` inner state unmounted when closed so searches/selection reset reliably.
- **Hero stacking & motion hygiene:** Maintain `z-20` on the hero logo row directly inside `<header className="relative isolate">` (no intermediate `relative z-0` wrapper trapping it below `z-10` drone flight). Clean up all timers (`hooks/use-timeout.ts`), `requestAnimationFrame` loops, and Web Audio nodes; preserve full `prefers-reduced-motion` and `document.hidden` guards.
- **Design restraint:** Use the Terminal Noir palette tokens (`#09090B`, `#111113`, `#F4F4F5`, `#D4D4D8`, `#A1A1AA`, `#A6B8A0`, `#27272A`), square geometry, WCAG 2.2 AA contrast, and direct prose without em dashes.
- **Security & release boundaries:** Never commit `.env*`, tokens, or generated `test-results/`/`playwright-report/`. Do not force-push `main`, install untrusted skills, or deploy to production without explicit owner authorization.

## Verification & Documentation Discipline

Run verification from [package.json](./package.json) after substantive changes (`bun run verify` runs `typecheck`, `lint`, `test`, and `build`; `bun run test:e2e -- --workers=2` runs Chromium Playwright tests against the production server). Never silence TypeScript/ESLint errors or weaken assertions to pass checks. Keep `CHANGELOG.md` and canonical docs in sync when behavior, tooling, or architectural decisions change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
