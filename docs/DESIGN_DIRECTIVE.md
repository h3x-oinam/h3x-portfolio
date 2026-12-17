# Design Directive — Terminal Editorial

This document is the visual and interaction specification for **H3X Oinam**, combining Nordic Lagom restraint, editorial typography, terminal-inspired structure, and AI-native clarity.

## Brand Identity

H3X Oinam represents three interconnected identities:
- **The Builder:** Designing and developing meaningful software, products, and intelligent systems.
- **The Experimenter:** Exploring AI, creative engineering, interactive interfaces, and emerging technologies.
- **The Thinker:** Exploring philosophy, human curiosity, and interdisciplinary ideas.

Core manifesto:
> **Human by nature. Curious by default. Building with AI.**

## Semantic Color Tokens

Defined in `app/globals.css` via Tailwind v4 `@theme inline`:

| Token | CSS Variable | Hex | Role | Contrast vs `#09090B` |
| --- | --- | --- | --- | --- |
| Canvas | `--color-canvas` | `#09090B` | Primary page background | — |
| Surface | `--color-surface` | `#111113` | Dialogs, experiment stages, hover states | 1.05:1 |
| Primary FG | `--color-fg-primary` | `#F4F4F5` | Identity name, primary interactive labels | 18.10:1 (AAA) |
| Secondary FG | `--color-fg-secondary` | `#D4D4D8` | Biography prose, descriptions | 13.46:1 (AAA) |
| Muted FG | `--color-fg-muted` | `#A1A1AA` | Metadata, workspace paths, hints, footer labels | 7.76:1 (AAA) |
| Syntax Accent | `--color-accent-syntax` | `#A6B8A0` | Selective emphasis: symbol, `$` prefix, active/focus states, descriptor | 9.46:1 (AAA) |
| Border | `--color-border-structural` | `#27272A` | Structural hairline dividers (non-text only) | 1.34:1 |

**Accent discipline:** Use `#A6B8A0` selectively for the AI identity mark, identity descriptor, `[ INDEX ]` brackets/underline, `$` command prefix, focus rings, and active/verified indicators. Never flood full backgrounds or paragraphs with accent color.

## Typography System

| Role | Font Family | Weight | Scale |
| --- | --- | --- | --- |
| Personal identity (`H3X Oinam`) | `Instrument Serif` | `400` (regular) | `clamp(1.625rem, 1.45rem + 0.65vw, 2.5rem)` (~26px at 320px, ~28px at 390px, ~31px at 768px, ~33px at 1366px, ~36px at 1920px, capped at 40px on 3440px ultrawide) |
| Biography & editorial prose | `Inter` | `400`, `500` | `15px–17px`, line-height `1.65` |
| Navigation (`INDEX · GITHUB · EMAIL · TELEGRAM · X`) | `JetBrains Mono` | `400`, `500` | `12px–13px`, uppercase, tracking `0.08em` |
| Workspace & project index | `JetBrains Mono` | `400`, `500` | `13px–14px` |
| Technical metadata & footer | `JetBrains Mono` | `400` | `11px–12px` |
| Decorative background code | `JetBrains Mono` | `400` | `12px`, `3.5%–5%` opacity, `aria-hidden="true"` |

The heading must establish identity quietly without overpowering the biography or workspace index. Allow natural wrapping under 200% browser zoom or narrow viewports.

## Original AI Identity Mark

- Independent geometric SVG (`components/identity/ai-brand-symbol.tsx` and `app/icon.svg`).
- Depicts an interconnected 6-node constellation inside a subtle architectural hex/lattice frame, representing human-machine collaboration and networked curiosity.
- Sized `24px–30px` (`h-6 w-6 sm:h-7 sm:w-7`), rendered statically by default with subtle hover opacity/node emphasis only (no continuous rotation, no neon glow).

## Layout & Responsive Breakpoints

- **Asymmetric left-anchored editorial column** (`max-w-[58ch]`), two-column hero grid above the fold on `sm+` aligning the square monochrome GitHub portrait (`public/assets/github-profile.jpg`) flush with the workspace right boundary, generous negative space, and normal document flow (never `overflow: hidden` on the root scroll container, never fixed bottom footer).
- **Small mobile (`320×568`):** Single column, `px-4`, zero background code texture, naturally wrapping 44px touch targets, zero horizontal overflow.
- **Mobile (`390×844`):** Clean single column, `px-5`, comfortable vertical rhythm, 44px touch targets, natural footer wrap.
- **Tablet (`768×1024`):** Comfortable left-offset editorial column (`md:pl-[10vw]`), generous whitespace.
- **Laptop (`1366×768`):** Critical working view. Restrained ~33px name, ~16px biography, comfortable vertical spacing, natural scrolling, subtle non-overlapping code texture on the right (`lg:block` carefully positioned beyond the editorial column).
- **Desktop (`1920×1080`):** Asymmetric left offset (`xl:pl-[14vw]`), editorial column stays compact (~58ch), decorative code layer occupies right negative space with soft edge masking.
- **Ultrawide (`3440×1440`):** Name capped at 40px, editorial column remains readable (~58ch) anchored left-of-center (`2xl:pl-[18vw]` with max container width so content never stretches across 3440px), decorative code sits independently in the right negative space.

## Geometry, Motion & Accessibility

- **Geometry:** Crisp `0px`–`2px` radii (`rounded-none` / `rounded-[2px]`), hairline `1px` structural borders (`#27272A`), 4px/8px spacing foundation.
- **Motion:** Governed by `docs/MOTION_DIRECTIVE.md` (**Quiet Intelligence**). Single library (`framer-motion`), wrapped in `<MotionConfig reducedMotion="user">`, centralized tokens in `lib/motion-tokens.ts`. Zero continuous decorative loops. Micro-interactions `150–220ms`; Steam Reveal `400ms`; dialog reveals `180–240ms`.
- **Accessibility (WCAG 2.2 AA):** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), visible 2px sage focus rings (`#A6B8A0`), keyboard-operable experiments (including Hot Slice), native `<dialog>` focus containment & `Escape` dismissal, >= 44px mobile touch targets, 200% zoom support.

## Prohibited Patterns

- Glassmorphism, neon hacker aesthetics, Matrix rain, glowing borders, heavy shadows, rounded SaaS cards.
- Oversized marketing headlines or crowded monochrome walls.
- Background grids, blueprint lines, dot patterns.
- Handwritten signature, rotating diamond, floating bird icon, decorative red underlines, clouded leopard mascot in main composition.
- Fake terminal windows, fake live telemetry (weather, clock, gaming status, fake git hash), fabricated links or dates.
