# Changelog

All notable changes to the **Core Oinam** personal digital workspace are documented in this file.

## [0.7.0] - 2026-12-17

### Changed
- **Minimalistic Inline Experiment Cards:** Removed large experiment modal dialogs (`ProjectModal`, `LabShell`, interactive simulation runners) and uninstalled `gsap` / `@gsap/react`. Replaced them with compact inline cards inside `./workspace/experiments/` fitting cleanly within the `58ch` column (`70×56px`–`76×60px` pure SVG + CSS `@keyframes` loops inspired by Macroscope's calm hero cards, paired with 1–2 line plain-English descriptions).
- Selecting an experiment in the `Cmd/Ctrl+K` Command Palette now focuses and highlights its inline card smoothly without opening any overlay dialog.

## [0.6.0] - 2026-12-17

### Added
- **Terminal Intelligence Lab V5.0:** Shared 7-part computational lab shell (`components/experiments/lab/lab-shell.tsx`), canonical deterministic simulation clock (`lib/lab/simulation-engine.ts`, `hooks/use-simulation-player.ts`), and lazy-loaded **GSAP 3.15+** (`DrawSVGPlugin`, `MotionPathPlugin`) isolated strictly inside experiment chunks.
- **Swarm Orchestrator V5.0:** 6-node SVG/HTML network (`720×300`) supporting `PARALLEL`, `SHARDED` (isolated git worktrees), and signature `STALL RECOVERY` (`stalled` watchdog alert -> `@monitor` escalation -> `recovering` retry worktree -> `completed`), live `@mention` board feed, and full timeline scrubbing.
- **MCP × Skill Runtime V5.0:** 8-stage S-circuit execution engine (`INTENT` -> `DISCOVERY` -> `SKILL.MD` -> `PLUGIN` -> `SCHEMA` -> `JSON-RPC` -> `RESPONSE` -> `VALIDATE`) with mathematical sample byte-size comparison and genuine browser-executed WCAG relative luminance check alongside clearly labeled simulated MCP payloads.
- **MD Directive Engine V5.0:** Interactive 5-layer instruction compiler (`AGENTS.md`, `DESIGN_DIRECTIVE.md`, `MOTION_DIRECTIVE.md`, `SKILL.md + plugins`, `hooks / checks`) with precedence conflict resolution, cross-layer dependency checks, live contract inspector, and baseline diff view.

## [0.5.0] - 2026-12-17

### Changed
- Overhauled `./workspace/experiments/` around Core Oinam's modern AI-native engineering stack: **Swarm Orchestrator** (multi-agent topology, isolated `share` worktrees, `@mention` board, stall recovery), **MCP × Skill Runtime** (progressive `SKILL.md` disclosure, plugin bundles, lazy MCP tool schemas, JSON-RPC inspector), and **MD Directive Engine** (`AGENTS.md`, design/motion directives, plugins, hooks compiler).
- Stripped nested-box clutter from `ProjectModal` in favor of an airy hairline-framed Terminal Editorial layout (`Instrument Serif` title, `./experiments/<slug>` eyebrow, full-bleed stage canvas) with Framer Motion `layoutId` gliding indicators, kinetic SVG signal beams, and SSR-safe `useReducedMotionSafe` support.

## [0.4.0] - 2026-12-17

### Added
- **Project I — Autonomous Dot Delivery:** Ultra-minimal geometric micro-drone (`components/identity/autonomous-drone.tsx`) emerging from a concealed `#09090B` hexagonal docking station behind the neural logo, transporting and placing the calibrated lowercase `i` dot in `Core Oinam` along distinct outbound/return cubic Bézier trajectories (`1.9s` delivery, `1.46s` ambient inspection), with zero per-frame React re-renders.
- Dynamic hero-local coordinate tracking (`hooks/use-flight-geometry.ts`) via `document.fonts.ready` and `ResizeObserver`, plus interruptible mission state machine (`hooks/use-drone-mission.ts`) supporting initial/refresh load, logo click/tap/keyboard replay (`aria-label="Replay autonomous assembly animation"`), one-time `35s` ambient inspection, and safe interruption recovery.
- Unit tests (`tests/unit/drone-config.test.ts`) and Playwright E2E regression tests + real browser recording (`autonomous-dot-delivery.webm`).

### Changed
- Replaced all 8 inherited starter sample experiments with 3 original Core Oinam AI-native interactive tools: **Agent Workflow Visualizer**, **Prompt-to-SVG Studio**, and **Contextual Refactor Lab** (complete with matching contextual previews and context-aware source-code snippets).
- Renamed personal display identity from Mister Oinam (`~/misteroinam`) to **Core Oinam** (`coreoinam`) and enabled calm continuous looping on the 8-node neural symbol (`3.6s`) and Steam Reveal navigation icons (`3.4s`) per owner direction.

## [0.3.0] - 2026-12-17

### Added
- **Quiet Intelligence** motion system (`docs/MOTION_DIRECTIVE.md`, `lib/motion-tokens.ts`) with centralized duration, easing (`cubic-bezier(0.22, 1, 0.36, 1)`), and reduced-motion rules.
- **Steam Reveal** signature navigation interaction (`components/navigation/navigation-icon.tsx`, `components/motion/steam-icon.tsx`): four optically consistent `24×24` sage SVG icons (`INDEX`, `EMAIL`, `TELEGRAM`, `X`) emerging upward `11px` with session-once staggered entry, independent hover/focus transitions, immediate mobile tap activation, and zero label layout shift.
- One-time `450ms` **Neural Initialization** animation for the 8-node AI brand symbol and non-blocking coordinated hero entrance choreography (`components/motion/hero-entrance.tsx`).
- **Reactive Workspace** (`components/workspace/contextual-preview.tsx` + upgraded `components/identity/code-backdrop.tsx`): lightweight deterministic geometric previews and project-specific illustrative code crossfades (`350ms`) on desktop/ultrawide hover and keyboard focus.
- One-time `IntersectionObserver` activation for the `// PERSONAL MANIFEST` footer and `EOF_` cursor.
- Optional lightweight `Inspect workspace` dialog (`components/dialogs/inspect-modal.tsx`) accessible from the `Cmd/Ctrl+K` command palette.

### Changed
- Styled subtle dark thin scrollbars across root and dialog containers so Windows browsers match the `#09090B` canvas.
- Widened `CodeBackdrop` right-edge fade so `// build, experiment, explore` remains cleanly legible at `1280px–1366px` laptop widths.
- Refined native `<dialog>` `@starting-style` transitions (`220ms`), coming-soon `[ RETURN TO INDEX ]` CTA, and Hot Slice description copy.

## [0.2.0] - 2026-12-17

### Changed
- Adopted the **Terminal Editorial** design system with centralized semantic color tokens, restrained responsive `Instrument Serif` identity typography, `Inter` editorial prose, and `JetBrains Mono` technical metadata.
- Upgraded framework baseline to Next.js 16 with aligned ESLint 9 flat config and Bun package management.
- Redesigned primary navigation to `INDEX · EMAIL · TELEGRAM · X` backed by a centralized availability model.
- Redesigned workspace section around `$ ls ./workspace` (`selected-work/`, `experiments/`, `field-notes/`) with direct one-click access to all 5 verified interactive experiments.
- Replaced the telemetry footer with the `// PERSONAL MANIFEST` footer, verified build date, changelog viewer, persisted sound control, command palette trigger, and `EOF_` closing marker.
- Consolidated all modals into a single discriminated state rendered with native `<dialog>` (`showModal()`) for focus containment, `Escape` dismissal, and trigger-focus restoration.
- Refactored Web Audio engine to persist mute preference in `localStorage`, throttle rapid sounds, cap concurrent voices, and disconnect completed audio nodes.

### Added
- Original geometric AI brand symbol SVG and matching favicon (`app/icon.svg`) plus generated Open Graph image (`app/opengraph-image.tsx`), `robots.ts`, and `sitemap.ts`.
- Subtle, accessible decorative source-code background layer for desktop and ultrawide negative space.
- Shared `// INITIALIZATION PENDING` placeholder architecture for unavailable external profiles, project links, and unfinished experiments (`Magnetic Dock`, `Sonic Scrubber`, `Dial-a-Shader`).
- Persistent repository documentation (`AGENTS.md`, `docs/DESIGN_DIRECTIVE.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/IMPLEMENTATION_STATUS.md`).
- Unit tests and Playwright end-to-end regression suite across responsive viewports.

### Removed
- Non-persistent AMA modal and fake submission state.
- Third-party-inspired signature SVG, floating bird icon, decorative underlines, clouded leopard mascot from main composition, and fabricated telemetry data.
- 11 unused template dependencies (`@google/genai`, `@hookform/resolvers`, `autoprefixer`, `class-variance-authority`, `clsx`, `lucide-react`, `motion`, `tailwind-merge`, `@tailwindcss/typography`, `firebase-tools`, `tw-animate-css`) and leftover AI Studio starter files.

## [0.1.0] - 2026-12-16

### Added
- Initial AI Studio / Codex portfolio prototype baseline (preserved in Git commit `12f9ab6`).
