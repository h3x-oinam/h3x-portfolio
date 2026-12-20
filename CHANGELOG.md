# Changelog

All notable releases for **H3X Oinam** (`h3x-oinam`), following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.8.0] - 2026-12-20

### Added

- Added **ATTESTED BACKUP PIPELINE** (`attested-backup-pipeline`) as the fifth experiment inside `./workspace/experiments/` highlighting three-repo isolation (encrypted offsite Restic snapshots, Ed25519 attestation checks, zero-credential read-only monitoring), with a custom monochrome SVG loop, reduced-motion static fallback, and synced right-rail snippet (`lib/portfolio-data.ts`, `components/workspace/experiment-graphic.tsx`, `app/globals.css`).
- Added dedicated Chromatic visual regression suite (`tests/e2e/visual.spec.ts`) using `@chromatic-com/playwright` with deterministic reduced-motion snapshots (`disableAutoSnapshot: true`), Bun scripts (`test:visual`, `chromatic`), and `.gitignore` coverage for `chromatic-archives/` and `build-archive.log`.

### Changed

- Switched the `Oliver Oinam` wordmark from `Geist Mono` to `Geist` SemiBold (`600`, `-0.035em` tracking) with recalibrated lowercase `i` tittle ratios (`app/layout.tsx`, `components/motion/hero-entrance.tsx`, `lib/drone-config.ts`).
- Rewrote hero descriptor, bio, metadata description, `selected-work/`, and `experiments/` copy in a direct technical tone highlighting self-taught, AI-native workflows; added `TAC-XPRESS` (`tac-xps/tac-xpress-logistic`) to `selected-work/` and a verified cross-project `ECOSYSTEM` matrix to `InspectModal` (`lib/site-config.ts`, `lib/portfolio-data.ts`, `components/dialogs/inspect-modal.tsx`).
- Wired automated Chromatic visual regression publishing into GitHub Actions CI using `secrets.CHROMATIC_PROJECT_TOKEN` and Bun (`.github/workflows/ci.yml`).
- Applied Terminal Noir Precision refinement pass: migrated typography from `Instrument Serif`/`Inter`/`JetBrains Mono` to `Geist Mono` and `Geist Sans`, centralized calibrated Tailwind v4 `@theme inline` tokens (`#0B0B0D`, `#111113`, `#161618`, `#F0F0F0`, `#C4C4C8`, `#9898A0`, `#A3AF9B`, `#262629`, `#3A3A40`), smoothed scrollbar hover transition, and recalibrated Geist Mono `i` tittle ratios (`app/layout.tsx`, `app/globals.css`, `app/opengraph-image.tsx`, `components/identity/ai-brand-symbol.tsx`, `components/motion/hero-entrance.tsx`, `lib/drone-config.ts`).
- Tuned spacing, hierarchy, and semantic tokens across primary navigation, manifesto backdrop frame, `$ ls ./workspace`, `selected-work/`, `experiments/` readability, and footer rhythm; normalized experiment SVG stroke weights from 7 widths to 3 (`0.85`, `1`, `1.2`) (`components/navigation/primary-nav.tsx`, `components/identity/code-backdrop.tsx`, `components/workspace/workspace-index.tsx`, `components/workspace/experiment-graphic.tsx`, `components/footer/manifest-footer.tsx`).
- Unified all 4 `<dialog>` modals (stronger border contrast, matching close controls, uppercase `[ CLOSE ]`, single-`<h1>` semantics via `<h2>`, balanced 8-token Inspect grid, tighter `v0.7.0` changelog highlights, and compact mobile `[ INDEX ]` rows so all 13 items fit without scroll clipping) (`components/dialogs/*.tsx`, `lib/site-config.ts`).

## [0.7.0] - 2026-12-19

### Added

- Added **OBSIDIAN GRAPH MEMORY** (`obsidian-graph-memory`) as the fourth experiment inside `./workspace/experiments/` with a custom faceted knowledge-graph SVG animation, reduced-motion static fallback, and synced right-rail snippet (`lib/portfolio-data.ts`, `components/workspace/experiment-graphic.tsx`, `app/globals.css`).
- Added inline `selected-work/` entries (`H3X Portfolio`, `LYK`, `Core OS / Learning`) with honest `AvailabilityStatus` gating inside `components/workspace/workspace-index.tsx` and aligned hero bio, manifest philosophy, and inspect-modal stack copy with the `h3x-oinam` GitHub Overview (`lib/site-config.ts`, `components/footer/manifest-footer.tsx`, `components/dialogs/inspect-modal.tsx`).

### Changed

- Upgraded the hero portrait to 800x800 V4 WebM/MP4 video with an instant 800x800 PNG poster and reduced-motion static fallback, and updated public/assets/github-profile.gif to OINAM_GitHub_V4.gif (400x400, 4.94 MiB) for README compatibility.
- Delayed initial drone launch to `2000ms`, slowed delivery (`4050ms`) and ambient inspection (`3000ms`) cadence for clear readability, enlarged and sharpened the micro-drone silhouette, and routed compact mobile flights around the centered portrait through opposite dark side gutters (`lib/drone-config.ts`, `hooks/use-flight-geometry.ts`, `components/identity/autonomous-drone.tsx`).
- Activated live Telegram (`https://t.me/h3xoinam`) and X (`https://x.com/h3x_oinam`) profile links in `lib/site-config.ts`.
- Simplified the `[ INDEX ]` command palette (`components/dialogs/command-palette.tsx`) to a quieter monochrome list with compact mobile hints, directory scroll navigation for available directories, and keyboard/pointer selection guards.

### Fixed

- Fixed experiment card hover oscillation and height collapse by removing horizontal hover translation and reserving consistent description height in `components/workspace/workspace-index.tsx`.
- Fixed scroll-induced pointer-hover hijacking between `[ INDEX ]` selection and inline experiment preview state (`components/shared/portfolio-shell.tsx`, `components/workspace/workspace-index.tsx`).

## [0.6.0] - 2026-12-18

### Changed

- Added a fixed-size monochrome atmospheric terminal backdrop with a slow seamless `28s` CSS scroll loop (`15%` idle code opacity, `9%` border, tab-visibility pause, and reduced-motion static fallback) in `components/identity/code-backdrop.tsx`, `lib/motion-tokens.ts`, and `app/globals.css`.
- Rebuilt the mobile (`< 640px`) layout as a centered editorial stack (prominent `156px`/`172px` portrait, enlarged `38px`/`42px` `Oliver Oinam` masthead, single-line descriptor, single-line nav at `390px` with tight `[ INDEX ]` underline, and balanced two-row footer) while keeping desktop/laptop layout unchanged; aligned mobile H1 viewport assertions in `tests/e2e/portfolio.spec.ts`.
- Migrated the portfolio repository from `h3x-oinam/h3x-oinam` to `h3x-oinam/h3x-portfolio` (`package.json`, `lib/site-config.ts`, `SECURITY.md`, `AGENTS.md`, tests, and agent metadata) to separate the portfolio app from the future profile repository.
- Replaced `eslint`, `eslint-config-next`, and `eslint.config.mjs` with unified `@biomejs/biome` linting/formatting (`biome.json`, `.editorconfig`).
- Redesigned `README.md` with Nordic Lagom Pixel Noir layout (`h3x-banner.webp`, `h3x-workspace.webp`, `h3x-footer.webp`).
- Upgraded inline `experiments/` cards with live directory status readouts, category/stack metadata, active technical-note reveal, inset active indicator, and reactive SVG telemetry (`components/workspace/workspace-index.tsx`, `components/workspace/experiment-graphic.tsx`, `app/globals.css`).
- Trimmed `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `.github/pull_request_template.md`, and `CHANGELOG.md` to bare-minimum essentials.

### Removed

- Pruned 8 unreferenced legacy WebP captures and `docs/assets/svg/` (23 SVGs) superseded by the Pixel Noir `README.md` assets.

## [0.5.0] - 2026-12-18

- Pinned GitHub Actions CI dependencies to immutable commit SHAs and added `.github/dependabot.yml`.
- Unified display identity (`Oliver Oinam` / `H3X Oinam`), verified contact `oinam.labs@gmail.com`, and borderless profile `README.md`.
- Added Next.js error/404 boundaries, animated GIF + reduced-motion fallback, modal focus trap fallback, community health docs, and pruned 6 unused SVGs.

## [0.4.0] - 2026-12-17

- Added monochrome GitHub hero portrait, 5-item Steam Reveal navigation, MIT license, and production WebP README captures.
- Scoped Command Palette keyboard handling and enforced `available | coming-soon | hidden` availability gating.

## [0.3.0] - 2026-12-17

- Added 8-node neural mark with RAF autonomous micro-drone dot delivery and inline SVG experiment cards.

## [0.2.0] - 2026-12-17

- Established Terminal Editorial static-first Next.js 16 + React 19 + Tailwind CSS v4 architecture and `Cmd/Ctrl+K` palette.

## [0.1.0] - 2026-12-16

- Initial Next.js and TypeScript workspace scaffold.
