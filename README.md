<div align="center">

<a href="https://github.com/h3x-oinam">
  <img src="./docs/assets/readme-hero-banner.jpg" alt="H3X Oinam — Builder, AI-Native, Explorer" width="100%" />
</a>

<br />

**Human by nature. Curious by default. Building with AI.**

An open-source personal digital workspace built on Next.js 16, combining **Terminal Editorial** restraint with **Quiet Intelligence** motion and zero backend bloat.

<p>
  <img src="https://img.shields.io/badge/Next.js-16.5-111113?style=flat-square&labelColor=09090B&color=A6B8A0" alt="Next.js 16.5" />
  <img src="https://img.shields.io/badge/React-19-111113?style=flat-square&labelColor=09090B&color=A6B8A0" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-111113?style=flat-square&labelColor=09090B&color=A6B8A0" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-111113?style=flat-square&labelColor=09090B&color=A6B8A0" alt="TypeScript Strict" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-111113?style=flat-square&labelColor=09090B&color=A6B8A0" alt="MIT License" />
  </a>
</p>

<p>
  <a href="#preview">Preview</a> &middot;
  <a href="#craft">Highlights</a> &middot;
  <a href="#architecture">Architecture</a> &middot;
  <a href="#quickstart">Quick Start</a> &middot;
  <a href="#customize">Fork &amp; Customize</a> &middot;
  <a href="#license">License &amp; Credit</a>
</p>

</div>

---

<a id="preview"></a>

## Interface Preview

Verified static production renders captured across desktop (`1366x768`) and mobile (`390x844`):

| Desktop (`1366x768`) | Mobile (`390x844`) |
| :---: | :---: |
| <img src="./docs/assets/preview-desktop.png" alt="H3X Oinam desktop portfolio view" width="100%" /> | <img src="./docs/assets/preview-mobile.png" alt="H3X Oinam mobile portfolio view" width="240" /> |

---

<a id="craft"></a>

## What Sets It Apart

Designed to feel like an independent creative engineering instrument rather than a generic SaaS landing page or badge wall:

| System | Implementation | Details |
| :--- | :--- | :--- |
| **Autonomous Dot Delivery** | `AiBrandSymbol` + `AutonomousDrone` + `requestAnimationFrame` | Concealed `#09090B` hexagonal docking behind an 8-node neural symbol (`z-20` over `z-10`), launching a 5-primitive micro-drone along cubic Bézier arcs to deliver the lowercase `i` dot in `H3X Oinam`. |
| **Steam Reveal Navigation** | `[ INDEX ] · GITHUB · EMAIL · TELEGRAM · X` | Five `24x24` sage SVG icons (`#A6B8A0`) rising cleanly in a staggered `3.4s` loop with zero label shift, crisp focus/hover settling, and first-tap execution on mobile. |
| **Inline Experiment Concepts** | `$ ls ./workspace` + `ExperimentGraphic` | Three lightweight pure CSS/SVG loops (**Swarm Orchestrator**, **MCP x Skill Runtime**, **MD Directive Engine**) paired with context-aware background code crossfades. |
| **Single-Modal `⌘K` Index** | `CommandPalette` + native `<dialog>` | Combobox/listbox ARIA navigation (`Ctrl/Cmd+K`), active item scroll-into-view, focus trapping, Escape dismissal, and state reset on every close path. |
| **Calm Accessibility & Audio** | `MotionConfig` + `SoundProvider` | WCAG 2.2 AA contrast tokens, `683x384` (200% browser zoom) overflow verification, full `prefers-reduced-motion` support, hidden-tab pause, and opt-in throttled Web Audio SFX. |

---

<a id="architecture"></a>

## Architecture & Visual System

<p align="center">
  <img src="./docs/assets/readme-system-blueprint.jpg" alt="H3X Oinam static-first architecture and motion blueprint" width="100%" />
</p>

### Semantic Design Tokens

| Token | Hex | Role | Contrast vs `#09090B` |
| :--- | :--- | :--- | :--- |
| **Canvas** | `#09090B` | Primary matte background | Base |
| **Surface** | `#111113` | Dialogs, hovered concept rows | `1.05:1` |
| **Primary Text** | `#F4F4F5` | Identity heading, active labels | `18.10:1` (AAA) |
| **Secondary Text** | `#D4D4D8` | Editorial bio, navigation links | `13.46:1` (AAA) |
| **Muted Text** | `#A1A1AA` | Paths, timestamps, placeholders | `7.76:1` (AAA) |
| **Syntax Accent** | `#A6B8A0` | Neural lattice, drone, `$`, focus rings | `9.46:1` (AAA) |
| **Structural Border** | `#27272A` | Hairline `1px` dividers | Non-text |

### Core Stack

- **Framework & Rendering:** Next.js 16.5 (App Router, Turbopack, Server Components at `app/page.tsx` & `app/layout.tsx`)
- **UI & Motion:** React 19, Tailwind CSS v4, Framer Motion, `@phosphor-icons/react`, pure SVG keyframes, RAF geometry driver
- **Quality Gates:** Strict TypeScript (`tsc --noEmit`), ESLint 9 (`eslint-config-next`), Bun unit tests (`node:test`), Chromium Playwright regression suite

---

<a id="quickstart"></a>

## Quick Start

Requires [Bun](https://bun.sh/) (`>= 1.3`). Runs completely statically with zero database, backend, or API keys needed.

```sh
# 1. Clone the repository
git clone https://github.com/h3x-oinam/h3x-oinam.git
cd h3x-oinam

# 2. Install dependencies
bun install

# 3. Start local development server
bun run dev
```

### Verification Commands

```sh
bun run typecheck   # TypeScript strict check
bun run lint        # ESLint 9 flat config check
bun run test        # Unit test suite (tests/unit/)
bun run build       # Production static build
bun run verify      # Runs typecheck + lint + test + build
bun run test:e2e    # Playwright E2E regression tests (Chromium)
```

---

<a id="customize"></a>

## Fork & Customize in Three Files

Everything personal and configurable lives outside presentation components, making forks straightforward:

1. **Identity, Links & Changelog** -> Edit [`lib/site-config.ts`](./lib/site-config.ts) (`name`, `workspacePath`, `descriptor`, `bio`, `github`, `email`, `channels`, `manifesto`, and `changelog` using typed `'available' | 'coming-soon' | 'hidden'` states).
2. **Workspace Concepts & Backdrop Code** -> Edit [`lib/portfolio-data.ts`](./lib/portfolio-data.ts) (`WORKSPACE_DIRECTORIES`, `PROJECTS`, `PROJECT_CODE_SNIPPETS`).
3. **Hero Portrait** -> Replace [`public/assets/github-profile.jpg`](./public/assets/github-profile.jpg) with your own square portrait image.

<details>
<summary><strong>Repository Structure & Specification Docs</strong></summary>

```text
app/
  globals.css                # Terminal Editorial @theme tokens, dark scrollbars, dialog transitions
  layout.tsx & page.tsx      # Server Components loading fonts, metadata & PortfolioShell
  icon.svg, opengraph-image.tsx, robots.ts, sitemap.ts
components/
  identity/                  # ai-brand-symbol.tsx, autonomous-drone.tsx, code-backdrop.tsx
  motion/                    # hero-entrance.tsx, steam-icon.tsx
  navigation/                # navigation-icon.tsx (5 SVGs), primary-nav.tsx
  workspace/                 # workspace-index.tsx, experiment-graphic.tsx
  dialogs/                   # modal-dialog.tsx, command-palette.tsx, inspect/changelog/coming-soon
  footer/                    # manifest-footer.tsx
  shared/                    # portfolio-shell.tsx, sound-provider.tsx
hooks/                       # use-drone-mission.ts, use-flight-geometry.ts, use-timeout.ts, reduced-motion
lib/                         # site-config.ts, portfolio-data.ts, portfolio-utils.ts, motion-tokens.ts, drone-config.ts
docs/                        # Design, Motion, Architecture, Decisions & visual assets
tests/                       # Unit (tests/unit/) & Playwright E2E suite (tests/e2e/)
```

Architectural and visual specifications preserved in-repo:
- [`AGENTS.md`](./AGENTS.md)
- [`docs/DESIGN_DIRECTIVE.md`](./docs/DESIGN_DIRECTIVE.md)
- [`docs/MOTION_DIRECTIVE.md`](./docs/MOTION_DIRECTIVE.md)
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- [`docs/DECISIONS.md`](./docs/DECISIONS.md)
- [`CHANGELOG.md`](./CHANGELOG.md)

</details>

---

<a id="license"></a>

## Open-Source License & Attribution

Released under the **[MIT License](./LICENSE)** (`Copyright (c) 2026 H3X Oinam`).

You are welcome to fork, learn from, modify, and deploy this template for your own personal portfolio. If you publish or share a derivative site built from this codebase, please keep the [MIT copyright notice](./LICENSE) intact, replace personal branding/assets (`H3X Oinam`, bio, and [`github-profile.jpg`](./public/assets/github-profile.jpg)) with your own, and give visible credit:

```markdown
Workspace design & codebase based on [h3x-oinam](https://github.com/h3x-oinam/h3x-oinam) (MIT).
```

---

<div align="center">

If this architecture or minimalist motion system inspired your own workspace, consider giving the repo a star or forking it to build your version.

`Human by nature. Curious by default. Building with AI.`

</div>
