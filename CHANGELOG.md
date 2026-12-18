# Changelog

All notable releases for **Oliver Oinam / H3X Oinam** (`h3x-oinam`) are documented here, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.5.0] - 2026-12-18

### Added
- **CI Supply-Chain Hardening & Dependabot:** Pinned all four actions in `.github/workflows/ci.yml` to immutable 40-char commit SHAs and added `.github/dependabot.yml` for weekly `bun` and `github-actions` security updates.
- **Complete Community Health Suite:** Added `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `.github/ISSUE_TEMPLATE/feature_request.md` alongside `SECURITY.md`, `.github/pull_request_template.md`, and `.github/ISSUE_TEMPLATE/bug_report.yml`.
- **Animated Portrait & Reduced-Motion Fallback:** Added looping monochrome pixel-art hero portrait (`public/assets/github-profile.gif`) paired with automatic static fallback (`public/assets/github-profile.jpg`) under `prefers-reduced-motion: reduce`, with Playwright verification in `tests/e2e/portfolio.spec.ts`.
- **Modal Fallback Accessibility:** Trapped `Tab`/`Shift+Tab` focus, `Escape` dismissal, `aria-modal="true"`, and trigger focus restoration when native `<dialog>.showModal()` is unavailable.
- **Canonical Engineering Workflow:** Added `.agents/skills/h3x-engineering/SKILL.md` consolidating architectural invariants, design restraints, verification protocol, and release discipline.
- **Error Boundaries & Operational Resilience:** Added Next.js 16 `app/error.tsx`, `app/global-error.tsx`, and `app/not-found.tsx`, `onError` monochrome fallback on the hero GitHub portrait, `parseOptionalSiteUrl()` validation, and `dialog.showModal` guard.
- **GitHub Actions CI Workflow:** Added `.github/workflows/ci.yml` running `bun install --frozen-lockfile`, `bun run verify`, and Chromium Playwright E2E (`bun run test:e2e -- --workers=2`) on `main` pushes, pull requests, and manual triggers with `contents: read` permissions and failure-only artifact uploads.

### Changed
- **Canonical Identity & Verified Contact Alignment:** Unified `SITE_CONFIG.heroName` (`Oliver Oinam`), brand (`H3X Oinam`), verified contact email (`oinam.labs@gmail.com` with `ownerVerified: true`), and metadata description in `lib/site-config.ts` and unit tests (`tests/unit/portfolio-utils.test.ts`).
- **Borderless Profile README & Navigation Polish:** Removed the bordered HTML `<table>` wrapper from `01 / Identity` in `README.md`, aligned identity/contact/governance links, updated footer license attribution to `Oliver Oinam / H3X Oinam`, and refined `docs/assets/svg/engineering-strip.svg`.
- **README & Visual Assets Redesign:** Replaced `docs/assets/` captures with unified Terminal Noir WebP renders (`banner.webp`, `laptop-and-mobile.webp`, `experiments.webp`, `footer.webp`), adaptive Light/Dark SVG badges and iconography (`docs/assets/svg/`), and streamlined documentation in `README.md`.
- **Hook & State Consolidation:** Shared `hooks/use-page-visible.ts` and `hooks/use-reduced-motion-safe.ts`, centralized email clipboard status inside `PortfolioShell`, memoized `SoundProvider` context, and cleaned up dead motion tokens and redundant palette state resets.

### Fixed
- Prevented `lib/sound-engine.ts` from acquiring/leaking concurrent voice slots while `AudioContext` is suspended or before oscillator creation succeeds, and cleared cached context in test resets.

### Removed
- Pruned 6 unreferenced SVG assets from `docs/assets/svg/` (`divider.svg`, `engineering-workflow.svg`, `icon-directives.svg`, `icon-mcp.svg`, `icon-steam.svg`, `icon-swarm.svg`).
- Consolidated `docs/DESIGN_SYSTEM.md`, `docs/ARCHITECTURE.md`, and `docs/DECISIONS.md` into `AGENTS.md` and `.agents/skills/h3x-engineering/SKILL.md` (keeping `docs/assets/` intact), and removed the unused direct `postcss` devDependency.

## [0.4.0] - 2026-12-17

### Added
- **GitHub Identity Integration:** Two-column monochrome GitHub portrait (`public/assets/github-profile.jpg`), 5-item `[ INDEX ] · GITHUB · EMAIL · TELEGRAM · X` navigation bar, and Octocat Steam Reveal animation.
- **Open-Source Release & Review Hygiene:** Added MIT `LICENSE`, `greptile.json`, Terminal Noir `README.md`, and consolidated `docs/DESIGN_SYSTEM.md` alongside production WebP previews in `docs/assets/`.

### Changed
- Aligned `package.json`, `bun.lock`, `CHANGELOG.md`, `SITE_CONFIG`, and `localStorage` sound preference key (`h3x-oinam:sound-enabled`) around `h3x-oinam` `0.4.0`.
- Consolidated `DESIGN_DIRECTIVE.md` and `MOTION_DIRECTIVE.md` into `docs/DESIGN_SYSTEM.md` and recorded supersession status across historical ADRs in `docs/DECISIONS.md`.
- Referenced `@theme inline` CSS variables directly inside `@layer base` rules and parameterized hero portrait metadata from `SITE_CONFIG`.

### Fixed
- Scoped Command Palette `Enter` handling strictly to the combobox input, added `aria-activedescendant` + scroll-into-view, and unmounted inner palette state cleanly on every close path.
- Removed intermediate `z-0` stacking barrier above `AiBrandSymbol` so the autonomous micro-drone launches and docks cleanly behind the neural lattice.
- Enforced `available` / `coming-soon` / `hidden` status gating consistently across workspace directories, demo counts, palette items, navigation items, and hero portrait rendering.

### Removed
- Removed unused `getVisibleProjects` helper, outdated `docs/IMPLEMENTATION_STATUS.md`, redundant `docs/DESIGN_DIRECTIVE.md` and `docs/MOTION_DIRECTIVE.md`, and oversized `.png`/`.jpg` documentation captures replaced by `.webp`.

## [0.3.0] - 2026-12-17

### Added
- **Autonomous Dot Delivery & Inline Concept Cards:** Added 8-node looping neural mark with `#09090B` hexagonal docking occlusion, RAF cubic Bézier micro-drone dot delivery, ambient Steam Reveal navigation cues, reactive backdrop code crossfades, and pure-SVG inline concept cards (`Swarm Orchestrator`, `MCP × Skill Runtime`, `MD Directive Engine`).

## [0.2.0] - 2026-12-17

### Added
- **Terminal Editorial Baseline:** Implemented Next.js 16 + React 19 + Tailwind CSS v4 static-first architecture, `$ ls ./workspace` layout, Personal Manifest footer, `Cmd/Ctrl+K` palette, native `<dialog>` shell, and opt-in Web Audio feedback.

## [0.1.0] - 2026-12-16

### Added
- Initial Next.js and TypeScript workspace structure and editorial layout exploration.
