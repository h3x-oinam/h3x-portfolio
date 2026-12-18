<div id="top" align="center">

<a href="https://github.com/h3x-oinam">
  <img src="./docs/assets/banner.webp" alt="H3X Oinam | Builder, AI-Native, Explorer" width="100%" />
</a>

<br />

<p>
  <a href="https://nextjs.org"><img src="./docs/assets/svg/badge-nextjs.svg" alt="Next.js 16.5" height="26" /></a>&nbsp;
  <a href="https://react.dev"><img src="./docs/assets/svg/badge-react.svg" alt="React 19" height="26" /></a>&nbsp;
  <a href="https://www.typescriptlang.org"><img src="./docs/assets/svg/badge-typescript.svg" alt="TypeScript" height="26" /></a>&nbsp;
  <a href="https://tailwindcss.com"><img src="./docs/assets/svg/badge-tailwind.svg" alt="Tailwind v4" height="26" /></a>&nbsp;
  <a href="https://bun.sh"><img src="./docs/assets/svg/badge-bun.svg" alt="Bun 1.3" height="26" /></a>&nbsp;
  <a href="./LICENSE"><img src="./docs/assets/svg/badge-mit.svg" alt="MIT License" height="26" /></a>
</p>

<p>
  <a href="#workspace">Workspace</a> &middot;
  <a href="#experiments">Experiments</a> &middot;
  <a href="#interactions">Interactions</a> &middot;
  <a href="#quick-start">Quick Start</a> &middot;
  <a href="#customize">Customize</a> &middot;
  <a href="#license">License</a>
</p>

<p>Static-first personal workspace pairing <strong>Terminal Noir</strong> editorial restraint with <strong>Quiet Intelligence</strong> motion, built on Next.js 16 and React 19 with zero backend complexity.</p>

<img src="./docs/assets/svg/divider.svg" alt="" width="100%" />

</div>

<a id="workspace"></a>

## <img src="./docs/assets/svg/icon-workspace.svg" width="18" height="18" align="absmiddle" alt="" /> Workspace

<a href="#workspace">
  <img src="./docs/assets/laptop-and-mobile.webp" alt="H3X Oinam desktop and mobile responsive workspace showcase" width="100%" />
</a>

| Viewport | Layout & Interactive Behavior |
| :--- | :--- |
| **Desktop (`1366x768+`)** | Asymmetric hero pairing `H3X Oinam` identity and looping neural mark with a monochrome portrait flush to `$ ls ./workspace`, plus subtle context-reactive code on the right margin. |
| **Mobile (`320px-639px`)** | Collapses into an airy single column with `>= 44px` tap targets, wrapped navigation, immediate first-tap actions, and zero horizontal overflow up to 200% zoom. |

<div align="center">
  <img src="./docs/assets/svg/divider.svg" alt="" width="100%" />
</div>

<a id="experiments"></a>

## <img src="./docs/assets/svg/icon-lattice.svg" width="18" height="18" align="absmiddle" alt="" /> Experiments

<a href="#experiments">
  <img src="./docs/assets/experiments.webp" alt="H3X Oinam workspace experiments directory: Swarm Orchestrator, MCP x Skill Runtime, and MD Directive Engine" width="100%" />
</a>

Inside `$ ls ./workspace`, `experiments/` presents three inline pure CSS and SVG micro-graphics without heavy modal bloat. Hovering or focusing a concept updates the desktop source-code backdrop live, while `selected-work/` and `field-notes/` keep honest `(coming soon)` placeholders until published.

| Mark | Concept | Architecture Focus |
| :---: | :--- | :--- |
| <img src="./docs/assets/svg/icon-swarm.svg" width="18" height="18" alt="Swarm Orchestrator" /> | **Swarm Orchestrator** | Concentric orbits modeling coordinator delegation across isolated worktrees and a shared message board. |
| <img src="./docs/assets/svg/icon-mcp.svg" width="18" height="18" alt="MCP x Skill Runtime" /> | **MCP x Skill Runtime** | Sweeping radar illustrating progressive `SKILL.md` discovery bound to scoped JSON-RPC MCP tool schemas. |
| <img src="./docs/assets/svg/icon-directives.svg" width="18" height="18" alt="MD Directive Engine" /> | **MD Directive Engine** | Layered ripple emitter expressing deterministic instruction precedence across `AGENTS.md`, skills, and checks. |

<div align="center">
  <img src="./docs/assets/svg/divider.svg" alt="" width="100%" />
</div>

<a id="interactions"></a>

## <img src="./docs/assets/svg/icon-drone.svg" width="20" height="14" align="absmiddle" alt="" /> Interactions

| Layer | Design & Implementation |
| :--- | :--- |
| <img src="./docs/assets/svg/icon-drone.svg" width="16" height="11" align="absmiddle" alt="" /> **Autonomous Dot Delivery** | Concealed `z-10` flight layer behind the `z-20` hexagonal neural mark launches a micro-drone on load or replay along cubic Bezier arcs to deliver the `i` dot in `H3X Oinam`. |
| <img src="./docs/assets/svg/icon-steam.svg" width="15" height="15" align="absmiddle" alt="" /> **Steam Reveal Navigation** | Five `24x24` sage SVG icons (`[ INDEX ]`, `GITHUB`, `EMAIL`, `TELEGRAM`, `X`) ascend in a staggered idle loop, settle cleanly on hover or focus with zero text shift, and pause in hidden tabs. |
| <img src="./docs/assets/svg/icon-terminal.svg" width="15" height="15" align="absmiddle" alt="" /> **Command Index & Audio** | `Cmd/Ctrl+K` native `<dialog>` combobox (`showModal()` plus keyboard-trapped fallback), single-owner clipboard feedback, and opt-in Web Audio synthesis (`h3x-oinam:sound-enabled`). |
| <img src="./docs/assets/svg/icon-lattice.svg" width="15" height="15" align="absmiddle" alt="" /> **Resilience & Boundaries** | Full `prefers-reduced-motion` parity, native Next.js 16 `error.tsx` / `global-error.tsx` / `not-found.tsx` recovery routes, `onError` portrait fallback, and URL validation. |

<div align="center">
  <img src="./docs/assets/svg/divider.svg" alt="" width="100%" />
</div>

<a id="quick-start"></a>

## Quick Start

Requires [Bun](https://bun.sh/) (`>= 1.3`). Runs statically with zero database or required environment variables:

```sh
git clone https://github.com/h3x-oinam/h3x-oinam.git
cd h3x-oinam
bun install --frozen-lockfile
bun run dev
```

Run full typechecking, linting, unit tests, production build, and Chromium Playwright verification locally:

```sh
bun run verify
bun run test:e2e -- --workers=2
```

<a id="customize"></a>

## Customize

Identity, availability status (`available` | `coming-soon` | `hidden`), workspace entries, and hero artwork are centralized outside layout components:

| Customization Target | Source File | What It Controls |
| :--- | :--- | :--- |
| **Identity & Links** | [`lib/site-config.ts`](./lib/site-config.ts) | Name, descriptor, bio, GitHub/contact/social status, manifesto, changelog |
| **Workspace & Concepts** | [`lib/portfolio-data.ts`](./lib/portfolio-data.ts) | Directory states, concept cards, and reactive backdrop code snippets |
| **Hero Artwork** | [`public/assets/github-profile.jpg`](./public/assets/github-profile.jpg) | Monochrome square workspace portrait |

<details>
<summary>Repository layout, engineering skill, and CI workflow</summary>

```text
h3x-oinam/
├── .agents/skills/h3x-engineering/SKILL.md  # Canonical workflow & design invariants
├── .github/workflows/ci.yml                 # Frozen verify + Chromium E2E pipeline
├── app/                                     # Static Server Components, tokens & error routes
├── components/                              # Shell, motion, navigation, dialogs, workspace
├── hooks/                                   # Reduced motion, page visibility, drone & timeouts
├── lib/                                     # Site config, portfolio data, audio & clipboard
├── docs/assets/                             # README visuals and adaptive SVG iconography
├── AGENTS.md                                # Repository entry instructions
└── CHANGELOG.md                             # Release history
```

- Engineering protocol & invariants: [`.agents/skills/h3x-engineering/SKILL.md`](./.agents/skills/h3x-engineering/SKILL.md)
- Agent operating contract: [`AGENTS.md`](./AGENTS.md)
- Semantic palette & motion tokens: [`app/globals.css`](./app/globals.css) and [`lib/motion-tokens.ts`](./lib/motion-tokens.ts)
- Release history: [`CHANGELOG.md`](./CHANGELOG.md)

</details>

<a id="license"></a>

## License

Released under the [MIT License](./LICENSE). Copies or substantial portions of the software must retain the copyright and permission notice.

If you fork this workspace to build your own portfolio, please replace the personal bio, branding, and [`public/assets/github-profile.jpg`](./public/assets/github-profile.jpg) portrait with your own. Attribution back to [h3x-oinam](https://github.com/h3x-oinam/h3x-oinam) is appreciated.

<br />

<a href="#top">
  <img src="./docs/assets/footer.webp" alt="H3X Oinam Personal Manifest: Human by nature. Curious by default. Building with AI. EOF_" width="100%" />
</a>
