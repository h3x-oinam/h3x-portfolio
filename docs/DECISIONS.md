# Architectural & Creative Decisions (ADR Log)

## ADR-001: Standardize on Next.js 16, React 19, and Bun
- **Status:** Active
- **Context:** The inherited prototype ran Next.js 15.4.9 with mismatched `eslint-config-next`, an outdated lockfile, unused packages, and suppressed build lint checks.
- **Decision:** Upgrade to patched Next.js 16.x (`16.5.3`) with React 19, matching `eslint-config-next`, ESLint 9 flat config, and Bun for install/scripts/tests.
- **Consequences:** Enforces strict TypeScript and ESLint cleanly on Turbopack with deterministic lockfile installs.

## ADR-002: Remove AMA Submission Form Instead of Building a Backend
- **Status:** Active
- **Context:** Inherited AMA modal stored questions in transient React state while claiming submissions were queued.
- **Decision:** Remove AMA completely and maintain a zero-backend, static-first architecture.
- **Consequences:** Visitors reach out via verified contact links without misleading persistence UI.

## ADR-003: Native `<dialog>` + Single Discriminated Modal State
- **Status:** Active
- **Context:** Independent boolean flags risked overlapping modals, missing focus traps, and stale search state.
- **Decision:** Consolidate all modals into one `ActiveDialog` union rendered inside `<dialog>` (`showModal()`), with CSS `overscroll-behavior: contain` and `closedBy` fallback.
- **Consequences:** Native browser top-layer containment, `Escape` handling, and automatic focus restoration.

## ADR-004: Remove Third-Party Reference Motifs & Clouded Leopard Mascot
- **Status:** Active
- **Context:** Early starter motifs (signature graphic, rotating diamond, floating bird, mascot sticker) clashed with an independent identity.
- **Decision:** Replace with an original geometric 8-node lattice mark (`AiBrandSymbol`) and monochrome artwork.
- **Consequences:** Cohesive, restrained visual identity free of borrowed branding.

## ADR-005: Preserve 5 Working Experiments + Honest Placeholders for 3 Pending Ones
- **Status:** Superseded by [ADR-013](#adr-013-replace-starter-copied-experiments-with-original-core-oinam-ai-native-tools)
- **Context:** Inherited portfolio had 8 placeholder experiments pointing to generic fallback URLs or stub sliders.
- **Decision:** Isolated 5 working interactive demos and added honest `// INITIALIZATION PENDING` placeholders for 3 incomplete stubs.
- **Consequences:** Eliminated broken fallback links prior to designing original H3X Oinam experiments.

## ADR-006: Replace Telemetry Footer with Personal Manifest
- **Status:** Active
- **Context:** Earlier prototype displayed hardcoded fake weather, gaming status, and static git commit hashes.
- **Decision:** Replace with the `// PERSONAL MANIFEST` footer, actual build date, Changelog dialog, sound toggle, `⌘K` index trigger, and `EOF_` marker.
- **Consequences:** Zero fabricated live telemetry on screen.

## ADR-007: Owner-Unverified External Profiles Stay Pending
- **Status:** Partially superseded by [ADR-017](#adr-017-h3x-oinam-identity-github-integration-repo-hygiene--mit-open-source-release) (`github` live; `telegram`, `x`, and `email` owner verification pending)
- **Context:** Personal profile URLs (`Telegram`, `X`) and custom domain email have not yet been finalized for production.
- **Decision:** Keep unverified channels in typed `'coming-soon'` state via `lib/site-config.ts` rather than guessing handles.
- **Consequences:** Pending profiles open an honest initialization screen instead of broken 404 routes.

## ADR-008: Quiet Intelligence Motion System Without GSAP or Canvas Overhead
- **Status:** Partially superseded by ADR-015, restored and Active per [ADR-016](#adr-016-compact-inline-svg-concept-cards-in-place-of-experiment-modals)
- **Context:** Motion architecture required coordinated reveals without multi-runtime JS bundle bloat.
- **Decision:** Implement motion with Framer Motion, CSS `@starting-style`/keyframes, inline SVG, `IntersectionObserver`, and centralized tokens (`lib/motion-tokens.ts`).
- **Consequences:** Lean initial bundle with full `prefers-reduced-motion` compliance.

## ADR-009: Lightweight Developer Inspection Mode via Command Palette
- **Status:** Active
- **Context:** Engineers exploring the Command Palette benefit from transparent stack inspection.
- **Decision:** Provide `InspectModal` inside `⌘K` surfacing stack, palette tokens, and motion timings with zero secrets.
- **Consequences:** Preserves minimalist primary viewport while exposing architecture metadata on demand.

## ADR-010: Ambient Looping Steam Reveal on Navigation Icons
- **Status:** Active (extended to 5 icons in [ADR-017](#adr-017-h3x-oinam-identity-github-integration-repo-hygiene--mit-open-source-release))
- **Context:** Owner requested idle looping Steam Reveal cues above primary nav items so the motif is perceptible without hover.
- **Decision:** Run a staggered `3.4s` GPU-composited loop that settles on hover/focus, pauses in hidden tabs, and turns static under reduced motion.
- **Consequences:** Communicates motion identity calmly at rest while remaining interruptible.

## ADR-011: Brand Rename to Core Oinam & Ambient Looping Neural Symbol
- **Status:** Partially superseded by [ADR-017](#adr-017-h3x-oinam-identity-github-integration-repo-hygiene--mit-open-source-release) (brand updated to **H3X Oinam**; looping neural symbol remains Active)
- **Context:** Transitional brand refinement away from initial template naming plus looping logo request.
- **Decision:** Animated the 8-node lattice sequentially in a `3.6s` tab-visibility-aware loop.
- **Consequences:** Established the ambient geometric centerpiece retained in H3X Oinam.

## ADR-012: Project I — Autonomous Dot Delivery via RAF Bézier Driver & Local Hex Occlusion
- **Status:** Active
- **Context:** Signature hero interaction launches a micro-drone from behind the neural symbol to place the lowercase `i` dot in the hero heading.
- **Decision:** Preserve semantic `<h1>` typography with a calibrated dot mask, embed a `#09090B` hexagonal mask inside `AiBrandSymbol` (`z-20`) above `drone-flight-layer` (`z-10`), and drive cubic Bézier flight via `requestAnimationFrame` DOM transforms (`hooks/use-drone-mission.ts`).
- **Consequences:** Zero per-frame React re-renders, native text accessibility, and clean docking concealment.

## ADR-013: Replace Starter Copied Experiments with Original Core Oinam AI-Native Tools
- **Status:** Superseded by [ADR-014](#adr-014-modern-agentic-stack-overhaul--minimalist-modal-craft)
- **Context:** Replaced 8 inherited starter toys (`Hot Slice`, etc.) with 3 initial original interactive demos (`Agent Workflow Visualizer`, `Prompt-to-SVG Studio`, `Contextual Refactor Lab`).
- **Decision:** Built client-only interactive demos before aligning concepts with the actual AI stack.
- **Consequences:** Removed starter sample remnants cleanly.

## ADR-014: Modern Agentic Stack Overhaul & Minimalist Modal Craft
- **Status:** Partially superseded by [ADR-016](#adr-016-compact-inline-svg-concept-cards-in-place-of-experiment-modals) (retains the 3 modern concepts; drops experiment dialogs)
- **Context:** Refocused workspace concepts on **Swarm Orchestrator**, **MCP × Skill Runtime**, and **MD Directive Engine**.
- **Decision:** Authored custom hairline UI stages grounded in modern agentic workflows without third-party UI registry dependencies.
- **Consequences:** Established the canonical 3 concepts and reactive backdrop code snippets in `lib/portfolio-data.ts`.

## ADR-015: Terminal Intelligence Lab V5.0 (Lazy GSAP + Canonical Simulation Clock)
- **Status:** Superseded by [ADR-016](#adr-016-compact-inline-svg-concept-cards-in-place-of-experiment-modals)
- **Context:** Full-screen topology simulations for Swarm Orchestrator, MCP × Skill Runtime, and MD Directive Engine required synchronized timeline scrubbing and SVG path drawing.
- **Decision:** Introduced a `1180px` Terminal Intelligence Lab modal environment powered by a canonical event-sourced simulation clock and dynamically imported GSAP (`DrawSVGPlugin`, `MotionPathPlugin`).
- **Consequences:** Added lazy-loaded GSAP chunk overhead for smooth timeline scrubbing until superseded by ADR-016.

## ADR-016: Compact Inline SVG Concept Cards in Place of Experiment Modals
- **Status:** Active
- **Context:** Large interactive experiment modals felt overly heavy compared to the calm editorial workspace.
- **Decision:** Remove GSAP and modal simulations (`ADR-015`) and render all three concepts inline inside `./workspace/experiments/` using compact CSS-animated SVG micro-graphics (`components/workspace/experiment-graphic.tsx`), keeping `CodeBackdrop` hover crossfades.
- **Consequences:** Zero dialog fatigue, zero GSAP dependency weight, and instant visual scannability.

## ADR-017: H3X Oinam Identity, GitHub Integration, Repo Hygiene & MIT Open-Source Release
- **Status:** Active
- **Context:** Published repository under `https://github.com/h3x-oinam/h3x-oinam`.
- **Decision:** Finalized **H3X Oinam** branding (`h3xoinam`), integrated the two-column monochrome portrait (`public/assets/github-profile.jpg`) linking to GitHub, added the 5th Octocat Steam Reveal nav item, switched local sound storage to `h3x-oinam:sound-enabled`, and released under the [MIT License](../LICENSE).
- **Consequences:** Unified public GitHub identity and open-source licensing.

## ADR-018: Repository Refinement, Documentation Consolidation & Review Hygiene
- **Status:** Partially superseded by [ADR-019](#adr-019-github-actions-continuous-integration-workflow) (CI workflow deferral resolved)
- **Context:** Pre-release repo accumulated overlapping design/motion/status docs, mixed asset formats (`.png`/`.jpg`), unused helper exports, minor hardcoded paths, and lacked Greptile configuration.
- **Decision:** Consolidated `DESIGN_DIRECTIVE.md` + `MOTION_DIRECTIVE.md` into concise `docs/DESIGN_SYSTEM.md`, trimmed redundant tokens/scripts from `README.md` and `AGENTS.md`, removed dead `getVisibleProjects` helper, standardized production `.webp` documentation captures in `docs/assets/`, normalized `package.json` version to `0.4.0`, and added `greptile.json` (deferring GitHub Actions workflow creation until `workflow` OAuth scope is granted).
- **Consequences:** Single source of truth per concern, smaller repo footprint, verified clean-clone reproducibility, and automated PR review configuration.

## ADR-019: GitHub Actions Continuous Integration Workflow
- **Status:** Active
- **Context:** The CI workflow deferred in ADR-018 can now be published using the workspace-isolated `h3x-oinam` MCP credentials with `workflow` scope.
- **Decision:** Added `.github/workflows/ci.yml` targeting `main` pushes, pull requests, and manual dispatch with least-privilege `contents: read` permissions, concurrency cancellation, Node.js `22`, Bun `1.3.14`, frozen dependency installation, `bun run verify` (`typecheck`, `lint`, unit tests, production build), and Chromium Playwright E2E (`bun run test:e2e -- --workers=2`) on `ubuntu-latest`, uploading `test-results/` and `playwright-report/` only on failure.
- **Consequences:** Automated end-to-end verification runs on every PR and push to `main` with minimal permission surface.
