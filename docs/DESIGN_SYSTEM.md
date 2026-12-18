# Design System — Terminal Noir & Quiet Intelligence

Visual and interaction specification for **H3X Oinam** (`h3xoinam`).

## Brand Identity

H3X Oinam brings together three disciplines:
- **The Builder:** Meaningful software, products, and intelligent systems.
- **The Experimenter:** AI-native engineering, creative interfaces, and tooling.
- **The Thinker:** Philosophy, curiosity, and interdisciplinary craft.

> Human by nature. Curious by default. Building with AI.

---

## Tokens & Typography

Canonical tokens live in [app/globals.css](../app/globals.css) (`@theme inline` & `:root`) and [lib/motion-tokens.ts](../lib/motion-tokens.ts). Do not duplicate token values across components or introduce ad-hoc palettes.

- **Palette:** Canvas `#09090B`, Surface `#111113`, Primary FG `#F4F4F5` (18.10:1), Secondary FG `#D4D4D8` (13.46:1), Muted FG `#A1A1AA` (7.76:1), Syntax Accent `#A6B8A0` (9.46:1, selective emphasis only), Structural Border `#27272A`. All readable text meets WCAG 2.2 AA (`>= 4.5:1` normal, `>= 3:1` large). Never use `#52525B` or `#71717A` for readable labels.
- **Typography:**
  - `Instrument Serif` (regular `400`, `--text-identity` fluid clamp `26px–40px`) for personal identity.
  - `Inter` (`15px–17px`, line-height `1.65`) for editorial prose and descriptions.
  - `JetBrains Mono` (`11px–14px`) for navigation, workspace paths, technical hints, metadata, and subtle background code (`3.5%–5%` opacity).
- **Geometry:** Crisp `0px` square primary surfaces, hairline `1px` structural dividers, `4px`/`8px` spacing grid, generous negative space.

---

## Layout & Responsive Breakpoints

- Asymmetric left-anchored editorial column (`max-w-[58ch]`) in normal document flow (`overflow-x` clean across `320×568` to `3440×1440` and at `683×384` / 200% zoom).
- Desktop/tablet (`sm+`): two-column hero pairing the identity column with the square monochrome portrait (`SITE_CONFIG.github.avatarSrc`) aligned flush with the workspace right edge; subtle background code sits independently in the right margin on `lg+`.
- Mobile (`320px–639px`): single column with `>= 44px` touch targets, natural wrapping nav, and hidden background code.

---

## Motion System — Quiet Intelligence

> Alive when touched. Calm when untouched.

- **Runtime:** Framer Motion (`<MotionConfig reducedMotion="user">`) for navigation reveals, hero entrance, and crossfades; CSS `@starting-style` for `<dialog>` top-layer transitions; CSS `@keyframes` for inline experiment micro-graphics; `IntersectionObserver` for one-time footer activation; `requestAnimationFrame` DOM transforms (`hooks/use-drone-mission.ts`) for Autonomous Dot Delivery.
- **Durations & Easing:** Defined in `lib/motion-tokens.ts` (`MOTION_DURATION` `80ms–850ms`, primary easing `cubic-bezier(0.22, 1, 0.36, 1)`). Only GPU-composited `transform`/`opacity` and short SVG `pathLength` animations are permitted.

### Key Signatures
1. **Autonomous Dot Delivery (`components/identity/autonomous-drone.tsx`, `components/identity/ai-brand-symbol.tsx`):** Concealed `#09090B` hexagonal occlusion inside the `z-20` 8-node neural logo masks the `z-10` flight layer. Launches on initial load/refresh, logo replay click/Enter, and at most one idle maintenance inspection (`35s`), delivering the calibrated lowercase `i` dot via cubic Bézier arcs (`lib/drone-config.ts`) with full interruption recovery.
2. **Steam Reveal Navigation (`components/motion/steam-icon.tsx`, `components/navigation/navigation-icon.tsx`):** Five `24×24` `#A6B8A0` SVG marks (`INDEX · GITHUB · EMAIL · TELEGRAM · X`) run a staggered `3.4s` ambient loop (`11px` rise), settle crisply on hover/focus without label shift, execute on first tap on mobile, and pause when `document.hidden`.
3. **Inline Concept Cards (`components/workspace/experiment-graphic.tsx`):** Compact CSS/SVG graphics (`Swarm Orchestrator`, `MCP × Skill Runtime`, `MD Directive Engine`) inline inside `experiments/` (`$ ls ./workspace`), driving subtle backdrop code crossfades on hover/focus.

---

## Accessibility & Prohibited Patterns

- **Accessibility:** Native `<dialog>` (`showModal()`) for focus trapping, `Escape` dismissal, and trigger focus return; combobox/listbox ARIA (`aria-activedescendant`, `scrollIntoView`) in `CommandPalette`; `2px` `#A6B8A0` `:focus-visible` outlines; instant static rendering under `prefers-reduced-motion: reduce`.
- **Prohibited:** Glassmorphism, neon glow, rounded SaaS cards, background grids, Matrix rain, fake live telemetry, oversized marketing headlines, em dashes in UI prose, or floating third-party mascots.
