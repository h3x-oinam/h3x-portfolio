# Architectural & Creative Decisions (ADR Log)

## ADR-001: Standardize on Next.js 16, React 19, and Bun
- **Context:** The inherited prototype ran Next.js 15.4.9 with a mismatched `eslint-config-next` 16.0.8, a `lockfileVersion: 2` `bun.lock` incompatible with local Bun 1.3.14, 11 unused template dependencies, and `eslint.ignoreDuringBuilds: true`.
- **Decision:** Upgrade to patched stable Next.js 16.x (`16.5.3`) with matching `eslint-config-next` (`16.5.3`), standardize on Bun for install/scripts/unit tests, remove all verified unused dependencies, delete legacy `.eslintrc.json`, and enforce lint and TypeScript checks cleanly.
- **Trade-off:** Requires removing the legacy Next 15 `eslint` key and `webpack` override from `next.config.ts` to embrace Next 16 Turbopack cleanly.

## ADR-002: Remove AMA Submission Form Instead of Building a Backend
- **Context:** Audit Finding 01 identified that the inherited AMA modal stored submissions in local React state while telling users their questions were "queued".
- **Decision:** Remove AMA completely per the Master Directive (Sections 07 and 16). Maintain a static-first architecture with zero unnecessary backend or database dependencies.
- **Trade-off:** Visitors contact Mister Oinam via the verified Email action (and Telegram/X once configured) rather than an in-page form.

## ADR-003: Native `<dialog>` + Single Discriminated Modal State
- **Context:** Audit Finding 06 showed three independent boolean modal states could overlap at `z-50`, lacked focus traps, and leaked stale search state.
- **Decision:** Consolidate all modals into a single `ActiveDialog` union state rendered inside a shared native `<dialog>` component using `showModal()`, paired with CSS `overscroll-behavior: contain` scroll containment and a lightweight `closedBy` click-outside fallback.
- **Trade-off:** Native `<dialog>` top-layer animation uses CSS transitions rather than Framer Motion `AnimatePresence` exit unmount wrappers, trading flashy bounce exits for rock-solid browser accessibility, focus containment, and focus return.

## ADR-004: Remove Third-Party Reference Motifs & Clouded Leopard Mascot
- **Context:** Section 12 directs removing the handwritten signature, rotating diamond, decorative underlines, floating bird icon, and third-party-inspired telemetry footer, and reviewing the clouded leopard sticker.
- **Decision:** Remove all third-party-inspired elements, including the clouded leopard sticker from the main composition, because the cartoon laptop-cat sticker conflicts with the calm Terminal Editorial aesthetic and original geometric AI symbol.
- **Trade-off:** Main page becomes more restrained and cohesive; any future mascot experiment can live inside `experiments/` if desired later.

## ADR-005: Preserve All 5 Working Experiments + Honest Placeholders for 3 Pending Ones
- **Context:** Audit Findings 02 and 05 found placeholder `https://vercel.com` URLs on all 8 projects and a stub intensity slider shared by `Magnetic Dock`, `Sonic Scrubber`, and `Dial-a-Shader`.
- **Decision:** Extract each working experiment (`Construct`, `Flip Tip`, `Hot Slice`, `Impossible Toggle`, `Make It Pop`) into an isolated component with cleanup and keyboard support (fixing Hot Slice keyboard accessibility and timer leaks), and replace the 3 unfinished stubs with the shared `// INITIALIZATION PENDING` placeholder state. Keep `selected-work/` and `field-notes/` in `$ ls ./workspace` as honest coming-soon directories while surfacing direct one-click access to all 5 working experiments.
- **Trade-off:** Clicking `Magnetic Dock`, `Sonic Scrubber`, or `Dial-a-Shader` shows an honest status screen instead of a non-functional slider.

## ADR-006: Replace Telemetry Footer with Personal Manifest
- **Context:** Audit Finding 11 and Section 20 identified hardcoded fake weather (`24.2°C`), fake gaming status, and hardcoded git hash (`REV 8C5B83A`) copied from a third-party reference.
- **Decision:** Replace the telemetry footer with the `// PERSONAL MANIFEST` footer (`Human by nature. Curious by default. Building with AI.`), an actual build-time date, Changelog modal trigger, optional sound toggle, `⌘K` index trigger, and `EOF_` marker.
- **Trade-off:** Drops the IST clock and viewport readout in favor of an original, non-derivative identity footer with zero fake data.

## ADR-007: Owner-Unverified External Profiles Stay Intentionally Pending
- **Context:** No verified personal email, Telegram URL, X profile URL, production domain, or external project demo URLs have been confirmed by the owner beyond placeholder values in the starter repo (`hello@misteroinam.dev`, `https://x.com/misteroinam`).
- **Decision:** Mark Telegram and X as `coming-soon` in `lib/site-config.ts` until verified URLs are provided, and clearly mark the contact email in `lib/site-config.ts` as pending owner verification while keeping the truthful copy-to-clipboard behavior fully functional (with honest fallback error messaging if clipboard access fails). Document every pending owner input in `docs/IMPLEMENTATION_STATUS.md`.
- **Trade-off:** External profile clicks open the shared `// INITIALIZATION PENDING` dialog instead of risking broken 404s or unverified third-party handles.

## ADR-008: Quiet Intelligence Motion System Without GSAP or Canvas Overhead
- **Context:** Master Motion Directive v3.0 specifies Steam Reveal navigation iconography, 450ms AI neural initialization, non-blocking hero choreography, contextual project previews, context-aware source-code crossfades, refined dialog transitions, and one-time footer activation.
- **Decision:** Implement the entire motion system using the existing stack (`framer-motion` + CSS `@starting-style` + inline SVG + `IntersectionObserver`) with centralized tokens in `lib/motion-tokens.ts` and zero additional animation packages (no GSAP, no WebGL/Canvas).
- **Trade-off:** Avoids duplicate animation runtimes and keeps initial JS delta minimal while delivering interruptible state transitions and full `prefers-reduced-motion` compliance.

## ADR-009: Lightweight Developer Inspection Mode via Command Palette
- **Context:** Section 23 proposes an optional, visually subordinate `Inspect workspace` experience if core motion phases are stable.
- **Decision:** Ship a lightweight static `InspectModal` accessible solely via the `Cmd/Ctrl+K` command palette (`INSPECT WORKSPACE`), exposing verified stack, Terminal Editorial color tokens, and Quiet Intelligence motion tokens with zero secrets, environment variables, or backend dependencies.
- **Trade-off:** Zero impact on primary page visual stillness while rewarding curious engineers exploring the command palette.

## ADR-010: Owner Override — Ambient Looping Steam Reveal on Navigation Icons
- **Context:** After live preview review at `http://localhost:3005`, the owner explicitly directed that the four Steam Reveal navigation icons (`INDEX`, `EMAIL`, `TELEGRAM`, `X`) should steam upward automatically in a loop by default in the idle state rather than waiting for pointer hover.
- **Decision:** Run a restrained, staggered `3.4s` ambient loop (`0.75s` phase offset per icon, GPU-composited `transform`/`opacity` only) across all four navigation icons by default. Hover or keyboard focus settles the active item crisply at full opacity, `visibilitychange` pauses hidden tabs, and `prefers-reduced-motion: reduce` disables looping in favor of static icons.
- **Trade-off:** Intentionally overrides the earlier "no idle decorative loop" rule for the signature navigation motif alone while keeping all other page surfaces calm and static.

## ADR-011: Brand Rename to Core Oinam & Ambient Looping Neural Symbol
- **Context:** The owner updated the personal display identity from "Mister Oinam" (`~/misteroinam`) to **Core Oinam** (`coreoinam`) and directed the 8-node AI lattice logo to animate continuously in a calm loop.
- **Decision:** Updated centralized identity/metadata strings in `lib/site-config.ts`, updated `HeroEntrance` to render `coreoinam` cleanly, and updated `AiBrandSymbol` with a restrained `3.6s` sequential node-and-lattice pulse loop that pauses in hidden tabs (`visibilitychange`) and renders statically under `prefers-reduced-motion: reduce`.
- **Trade-off:** Kept `hello@misteroinam.dev` unchanged until the owner confirms a new email domain rather than inventing an unverified address.

## ADR-012: Project I — Autonomous Dot Delivery via RAF Bézier Driver & Local Hex Occlusion
- **Context:** Directive V4.0 introduces a signature autonomous micro-drone that emerges from behind the 8-node neural logo, transports the lowercase `i` dot in `Core Oinam` onto its exact Instrument Serif position, and returns behind the logo.
- **Decision:** Keep the literal semantic `<h1>Core Oinam</h1>` intact with a calibrated temporary dot mask during detachment, add a `#09090B` hexagonal occlusion polygon inside `AiBrandSymbol` (`z-20`) so the `z-10` drone physically clears and enters the logo without a rectangular patch, and run cubic Bézier flight + gravity release through a `requestAnimationFrame` DOM-transform driver (`use-drone-mission.ts`) with zero per-frame React state updates and zero added dependencies.
- **Trade-off:** Uses empirical Instrument Serif glyph-box ratios calibrated in Chromium rather than custom font path parsing, keeping bundle overhead tiny and text selection/accessibility 100% native.

## ADR-013: Replace Starter Copied Experiments with Original Core Oinam AI-Native Tools
- **Context:** The owner identified that the 8 inherited sample experiment names (`The Construct: Not Found`, `Flip to Tip`, `Hot Slice`, `Impossible Toggle`, `Make It Pop`, `Magnetic Dock`, `Sonic Scrubber`, `Dial-a-Shader`) originated from a third-party starter template and requested original Core Oinam AI-native engineering tools instead.
- **Decision:** Removed all 8 starter samples and implemented 3 original, static-first interactive client-side tools inside `experiments/`: **Agent Workflow Visualizer** (featured flagship pipeline simulator with injectable failure/retry routing), **Prompt-to-SVG Studio** (deterministic seeded vector synthesizer with SVG clipboard export), and **Contextual Refactor Lab** (Before/Diff/After TypeScript refactoring inspector with copyable output).
- **Trade-off:** Zero external API keys or backend services needed; all 3 tools work offline and instantaneously while expressing Core Oinam's AI-native engineering identity honestly.


## ADR-014 — Modern Agentic Stack Overhaul & Minimalist Modal Craft

- **Decision:** Replace the initial 3 experiment concepts (`Agent Workflow Visualizer`, `Prompt-to-SVG Studio`, `Contextual Refactor Lab`) and their multi-box modal layouts with 3 minimalist, high-craft experiences grounded in Core Oinam's actual modern AI-native stack: **Swarm Orchestrator** (multi-agent coordinator, isolated worktrees, shared `@mention` board, stall recovery), **MCP × Skill Runtime** (progressive `SKILL.md` disclosure, plugin bundles, lazy MCP schemas, JSON-RPC tracing), and **MD Directive Engine** (layered `AGENTS.md`, design/motion directives, skills, and verification hooks).
- **Rationale:** Owner review found the earlier concepts outdated relative to modern swarm/MCP/skill/plugin/MD-directive workflows and flagged nested bordered containers inside the project dialogs as visually bloated. Stripping double borders, introducing hairline dividers, `Instrument Serif` dialog titles, Framer Motion `layoutId` micro-indicators, and kinetic SVG signal pulses delivers a calm, coding-vibe Terminal Editorial experience without adding external UI registry runtime dependencies.
- **Trade-off:** External registries (`@react-bits`, `@reui`) were evaluated and remain optional via `components.json` + `shadcn` MCP; authoring bespoke zero-bloat Framer Motion stages preserves strict token fidelity (`#09090B` / `#A6B8A0` / `#27272A`), zero bundle bloat, and SSR-safe `prefers-reduced-motion` parity.


## ADR-015 — Terminal Intelligence Lab V5.0 (Lazy GSAP + Canonical Simulation Clock + Custom SVG Topologies)

- **Decision:** Introduce a complementary **Terminal Intelligence Lab** modal environment (`1180px` max width, `#0D0E10` stage, `JetBrains Mono`) powered by a pure TypeScript canonical event-sourced simulation engine (`lib/lab/simulation-engine.ts`), `hooks/use-simulation-player.ts`, and **GSAP 3.15+** (`DrawSVGPlugin`, `MotionPathPlugin`) isolated strictly inside dynamically imported experiment chunks (`lib/lab/gsap-setup.ts`), using custom SVG connectors + semantic HTML node cards rather than React Flow, WebGL, or Canvas.
- **Rationale:** These three fixed computational topologies (`6`-node Swarm network, `8`-stage MCP S-circuit, `5`-to-`3` Directive Compiler bus) benefit from exact graph-coordinate precision, zero React Flow viewport-pan boilerplate, effortless vertical mobile reflow, and deterministic `00:00.00` backward-scrubbing state fidelity via pure reducer folding. Keeping GSAP in lazy experiment imports ensures the homepage `/` initial JS bundle remains lean while giving GSAP `MotionPathPlugin` + `DrawSVGPlugin` direct DOM/SVG ownership at 60fps.
- **Trade-off:** Introducing `gsap` and `@gsap/react` increases lazy chunk weight for experiment dialogs in exchange for smooth path construction and frame-accurate packet scrubbing; homepage load time stays unaffected.


## ADR-016 — Compact Inline SVG Concept Cards in Place of Experiment Modals

- **Decision:** Replace modal experiment overlays (`ProjectModal`, `LabShell`, interactive timeline simulations, `ContextualPreview`, and `gsap` / `@gsap/react`) with three compact inline concept cards directly inside `experiments/` (`components/workspace/workspace-index.tsx` + `components/workspace/experiment-graphic.tsx`), each strictly bounded within the existing `58ch` column (`56×48px`–`74×58px` pure SVG/CSS micro-animation + `JetBrains Mono` title + 1–2 line plain-English summary).
- **Rationale:** Keeping all three concepts directly visible inline removes dialog fatigue, drops unnecessary JS animation weight back to near zero, preserves `CodeBackdrop` hover crossfades, and honors `prefers-reduced-motion` + `visibilitychange` natively.
- **Trade-off:** Interactive multi-step playback and node scrubbing are traded for instant visual scannability and editorial quietness.


## ADR-017: H3X Oinam Identity, GitHub Integration, Repo Hygiene & MIT Open-Source Release

- **Decision:** Finalize external branding around **H3X Oinam** (`h3xoinam`, `https://github.com/h3x-oinam`), integrate the monochrome hero GitHub portrait (`public/assets/github-profile.jpg`) and 5-item Octocat Steam Reveal navigation bar, remove `docs/IMPLEMENTATION_STATUS.md`, standardize `package.json` / `bun.lock` / `localStorage` key (`h3x-oinam:sound-enabled`), and release the portfolio workspace under the **MIT License** (`LICENSE`) with clear contributor attribution guidance and visual assets under `docs/assets/`.
- **Rationale:** Consolidating naming across code, docs, and open-source metadata removes transitional template drift, while releasing under MIT with clear attribution lets developers fork and study the architecture cleanly without leaving personal assets or stale status trackers behind.
- **Trade-off:** Changing the `localStorage` sound preference key resets any prior opt-in audio preference from earlier local development sessions back to the default muted state.
