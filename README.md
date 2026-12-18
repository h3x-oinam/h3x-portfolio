<div align="center">

<a href="https://github.com/h3x-oinam">
  <img src="./docs/assets/banner.webp" alt="H3X Oinam — Builder, AI-Native, Explorer" width="100%" />
</a>

<h1>H3X Oinam</h1>

<p><code>BUILDER / AI-NATIVE / EXPLORER</code></p>

<p>Building at the intersection of artificial intelligence, technology, design and human curiosity.</p>

<blockquote>Human by nature. Curious by default. Building with AI.</blockquote>

<p>
  <a href="#the-workspace">Workspace</a> &middot;
  <a href="#responsive-experience">Responsive</a> &middot;
  <a href="#experimental-workspace">Experiments</a> &middot;
  <a href="#interaction-craftsmanship">Interactions</a> &middot;
  <a href="#quick-start">Quick Start</a> &middot;
  <a href="#documentation">Docs</a> &middot;
  <a href="#license">MIT License</a>
</p>

</div>

---

A calm, static-first personal workspace built on Next.js 16 and React 19, pairing **Terminal Noir** editorial typography with **Quiet Intelligence** motion and zero backend complexity.

## The workspace

<img src="./docs/assets/laptop.webp" alt="H3X Oinam desktop workspace rendered at 1366x768" width="100%" />

Above the fold pairs the restrained serif identity and looping neural mark on the left with a monochrome GitHub portrait aligned flush to the `$ ls ./workspace` boundary, leaving subtle context-reactive code on the right margin.

## Responsive experience

<p align="center">
  <img src="./docs/assets/mobile.webp" alt="H3X Oinam mobile layout rendered at 390x844" width="340" />
</p>

On smaller screens, the composition collapses into a clean single column with generous negative space, naturally wrapping `>= 44px` navigation targets, immediate first-tap actions, and full zero-overflow support across narrow viewports and 200% browser zoom.

## Experimental workspace

<img src="./docs/assets/experiments.webp" alt="Inline concept cards inside experiments/: Swarm Orchestrator, MCP x Skill Runtime, and MD Directive Engine" width="100%" />

Inside `$ ls ./workspace` (`experiments/`), three inline visual concepts explore modern agentic engineering patterns using lightweight pure CSS and SVG loops rather than heavy interactive backends:

- **Swarm Orchestrator:** Concentric multi-agent orbits representing coordinator delegation across isolated worktrees and a shared message board.
- **MCP x Skill Runtime:** Sweeping radar signal illustrating lazy `SKILL.md` discovery paired with on-demand MCP schema binding.
- **MD Directive Engine:** Layered ripple emitter expressing deterministic precedence across `AGENTS.md`, design specifications, and verification hooks.

Hovering or focusing a concept card updates the quiet source-code excerpt in the desktop margin. The companion `selected-work/` and `field-notes/` entries preserve transparent placeholder states until published.

## Interaction craftsmanship

- **Autonomous Dot Delivery:** On load, refresh, or logo replay, an 8-node geometric lattice emblem masks a concealed `z-10` flight layer so a miniature drone emerges behind the `z-20` mark, carries and places the lowercase `i` dot in `H3X Oinam` along cubic Bézier paths, and returns out of sight.
- **Steam Reveal navigation:** Five cohesive `24x24` sage SVG icons rise calmly above `[ INDEX ] · GITHUB · EMAIL · TELEGRAM · X` in a staggered ambient loop, settle cleanly on hover or keyboard focus with zero text shift, and pause automatically in hidden tabs.
- **Command palette (`Cmd/Ctrl+K`):** Accessible combobox navigation inside a single-modal native `<dialog>` shell (`showModal()`) with active scroll tracking, Escape dismissal, focus return, and state reset on every close path.
- **Optional sound system & reduced motion:** Tactile Web Audio synthesis remains muted by default (`localStorage`), throttles bursts, caps concurrent voices, and disables ambient loops cleanly when `prefers-reduced-motion: reduce` is active.

Architectural and motion details live in [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) and [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

## Engineering foundation

Built static-first with **Next.js 16.5** (App Router, Turbopack), **React 19**, **Tailwind CSS v4**, **Framer Motion**, strict **TypeScript**, **Bun**, **ESLint 9**, and **Playwright** browser tests. Canonical package scripts and dependencies live in [package.json](./package.json), and semantic tokens live in [app/globals.css](./app/globals.css) and [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md).

## Quick start

Requires [Bun](https://bun.sh/) (`>= 1.3`). Runs completely statically with zero database or environment configuration required:

```sh
git clone https://github.com/h3x-oinam/h3x-oinam.git
cd h3x-oinam
bun install --frozen-lockfile
bun run dev
```

Verify types, lint, unit tests, production build, and Chromium Playwright tests locally:

```sh
bun run verify
bun run test:e2e -- --workers=2
```

## Fork and customize

Personal identity, navigation availability (`available` | `coming-soon` | `hidden`), workspace entries, and hero artwork are centralized outside layout components:

1. Identity, bio, links, manifesto, and changelog: [`lib/site-config.ts`](./lib/site-config.ts)
2. Workspace directories, concepts, and code excerpts: [`lib/portfolio-data.ts`](./lib/portfolio-data.ts)
3. Monochrome hero portrait: [`public/assets/github-profile.jpg`](./public/assets/github-profile.jpg)

## Documentation

- [`AGENTS.md`](./AGENTS.md): Operational instructions, engineering constraints, and verification rules
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md): Rendering boundaries, availability model, modal/audio lifecycle
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md): Visual tokens, typography, layout rules, Quiet Intelligence motion
- [`docs/DECISIONS.md`](./docs/DECISIONS.md): Architectural and creative decision record (`ADR-001` to `ADR-018`)
- [`CHANGELOG.md`](./CHANGELOG.md): Release history

## License

Released under the [MIT License](./LICENSE). The license only requires preserving the copyright and permission notice in copies or substantial portions of the software.

If you fork this workspace to build your own portfolio, please replace the personal bio, branding, and [`public/assets/github-profile.jpg`](./public/assets/github-profile.jpg) portrait with your own, and if you choose to credit the original work, a link back to [h3x-oinam](https://github.com/h3x-oinam/h3x-oinam) is appreciated.

<br />

`Human by nature. Curious by default. Building with AI.`
