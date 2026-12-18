<div id="top" align="center">

<a href="https://github.com/h3x-oinam">
  <img src="./docs/assets/banner.webp" alt="H3X Oinam | Builder, AI-Native, Explorer" width="100%" />
</a>

<br />

<p>
  <a href="#whoami"><img src="./docs/assets/svg/badge-portfolio.svg" alt="Portfolio Source" height="26" /></a>&nbsp;
  <a href="#engineering"><img src="./docs/assets/svg/badge-static.svg" alt="Static-First" height="26" /></a>&nbsp;
  <a href="#interactions"><img src="./docs/assets/svg/badge-a11y.svg" alt="WCAG 2.2 AA" height="26" /></a>&nbsp;
  <a href="https://nextjs.org"><img src="./docs/assets/svg/badge-nextjs.svg" alt="Next.js 16.5" height="26" /></a>&nbsp;
  <a href="https://react.dev"><img src="./docs/assets/svg/badge-react.svg" alt="React 19" height="26" /></a>&nbsp;
  <a href="https://www.typescriptlang.org"><img src="./docs/assets/svg/badge-typescript.svg" alt="TypeScript" height="26" /></a>&nbsp;
  <a href="https://tailwindcss.com"><img src="./docs/assets/svg/badge-tailwind.svg" alt="Tailwind v4" height="26" /></a>&nbsp;
  <a href="https://bun.sh"><img src="./docs/assets/svg/badge-bun.svg" alt="Bun 1.3" height="26" /></a>&nbsp;
  <a href="./LICENSE"><img src="./docs/assets/svg/badge-mit.svg" alt="MIT License" height="26" /></a>
</p>

<p>
  <a href="#whoami">Profile</a> &middot;
  <a href="#engineering">Engineering</a> &middot;
  <a href="#workspace">Workspace</a> &middot;
  <a href="#experiments">Experiments</a> &middot;
  <a href="#interactions">Interactions</a> &middot;
  <a href="#quick-start">Quick Start</a> &middot;
  <a href="#customize">Customize</a> &middot;
  <a href="#security">Security</a> &middot;
  <a href="#license">License</a>
</p>

<p>GitHub profile home of <a href="https://github.com/h3x-oinam"><strong>@h3x-oinam</strong></a> and the complete open-source codebase powering the <strong>H3X Oinam</strong> personal portfolio: static-first <strong>Terminal Noir</strong> design paired with <strong>Quiet Intelligence</strong> motion on Next.js 16, React 19, and Bun.</p>

<img src="./docs/assets/svg/divider.svg" alt="" width="100%" />

</div>

<a id="whoami"></a>

## <img src="./docs/assets/svg/icon-terminal.svg" width="18" height="18" align="absmiddle" alt="" /> Profile &amp; Portfolio Identity

<table width="100%">
  <tr>
    <td width="210" align="center" valign="middle">
      <a href="https://github.com/h3x-oinam">
        <img src="./public/assets/github-profile.gif" width="188" height="188" alt="H3X Oinam animated monochrome pixel-art rainy cafe coding portrait" />
      </a>
    </td>
    <td valign="top">
      <p><strong>H3X Oinam</strong> operates across three connected modes: <strong>The Builder</strong> designing calm software systems, <strong>The Experimenter</strong> prototyping AI-native interfaces, and <strong>The Thinker</strong> exploring interdisciplinary ideas.</p>
      <p><code>h3x-oinam/h3x-oinam</code> serves a dual role: it renders this GitHub profile home page and ships the full production source code for the H3X Oinam portfolio application.</p>
      <ul>
        <li><strong>Profile:</strong> <a href="https://github.com/h3x-oinam">github.com/h3x-oinam</a></li>
        <li><strong>Portrait Parity:</strong> Loops <a href="./public/assets/github-profile.gif"><code>github-profile.gif</code></a> by default and swaps cleanly to <a href="./public/assets/github-profile.jpg"><code>github-profile.jpg</code></a> under <code>prefers-reduced-motion: reduce</code></li>
        <li><strong>Design Posture:</strong> AA-verified monochrome palette with muted sage accent, tabular typography, and zero decorative chrome</li>
        <li><strong>Delivery Standard:</strong> Zero backend, zero runtime AI SDKs, zero fabricated telemetry, and explicit availability gating</li>
      </ul>
    </td>
  </tr>
</table>

<div align="center">
  <img src="./docs/assets/svg/divider.svg" alt="" width="100%" />
</div>

<a id="engineering"></a>

## <img src="./docs/assets/svg/icon-lattice.svg" width="18" height="18" align="absmiddle" alt="" /> Forward-Deployed Engineering

Every surface in this repository follows static-first discipline, explicit boundary handling, and automated regression checks:

| Pillar | Verification &amp; Implementation | Source |
| :--- | :--- | :--- |
| **Honest Status Gating** | Centralized profile data, external URL scheme validation, and strict `available` \| `coming-soon` \| `hidden` availability filtering so unverified links stay inactive. | [`lib/site-config.ts`](./lib/site-config.ts), [`lib/portfolio-utils.ts`](./lib/portfolio-utils.ts) |
| **Route &amp; Media Resilience** | Dedicated Next.js 16 route recovery boundaries (`error.tsx`, `global-error.tsx`, `not-found.tsx`), single-error portrait fallback, and `pagehide` voice cleanup. | [`app/error.tsx`](./app/error.tsx), [`app/not-found.tsx`](./app/not-found.tsx), [`lib/sound-engine.ts`](./lib/sound-engine.ts) |
| **Accessible Interaction** | Shared `useReducedMotionSafe` and `usePageVisible` hooks, native `<dialog>.showModal()` with keyboard focus-trapped fallback, and single-owner status state. | [`hooks/use-reduced-motion-safe.ts`](./hooks/use-reduced-motion-safe.ts), [`components/motion/hero-entrance.tsx`](./components/motion/hero-entrance.tsx) |
| **Frozen CI &amp; E2E Gate** | GitHub Actions pipeline enforcing `bun install --frozen-lockfile`, `bun run verify` (`tsc`, ESLint, Bun unit tests, `next build`), and Chromium Playwright specs. | [`.github/workflows/ci.yml`](./.github/workflows/ci.yml), [`playwright.config.ts`](./playwright.config.ts) |
| **Agent-Native Contract** | Consolidated single-source engineering invariants (`AGENTS.md` + `SKILL.md`) paired with Greptile noise filtering on generated visual assets. | [`AGENTS.md`](./AGENTS.md), [`.agents/skills/h3x-engineering/SKILL.md`](./.agents/skills/h3x-engineering/SKILL.md) |

<div align="center">
  <img src="./docs/assets/svg/divider.svg" alt="" width="100%" />
</div>

<a id="workspace"></a>

## <img src="./docs/assets/svg/icon-workspace.svg" width="18" height="18" align="absmiddle" alt="" /> Workspace

<a href="#workspace">
  <img src="./docs/assets/laptop-and-mobile.webp" alt="H3X Oinam desktop and mobile responsive workspace showcase" width="100%" />
</a>

| Viewport | Layout &amp; Interactive Behavior |
| :--- | :--- |
| **Desktop (`1366x768+`)** | Asymmetric hero pairing `H3X Oinam` identity and looping neural mark with the animated square portrait flush to `$ ls ./workspace`, plus subtle context-reactive code on the right margin. |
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

| Layer | Design &amp; Implementation |
| :--- | :--- |
| <img src="./docs/assets/svg/icon-drone.svg" width="16" height="11" align="absmiddle" alt="" /> **Autonomous Dot Delivery** | Concealed `z-10` flight layer behind the `z-20` hexagonal neural mark launches a micro-drone on load or replay along cubic Bezier arcs to deliver the `i` dot in `H3X Oinam`. |
| <img src="./docs/assets/svg/icon-steam.svg" width="15" height="15" align="absmiddle" alt="" /> **Steam Reveal Navigation** | Five `24x24` sage SVG icons (`[ INDEX ]`, `GITHUB`, `EMAIL`, `TELEGRAM`, `X`) ascend in a staggered idle loop, settle cleanly on hover or focus with zero text shift, and pause in hidden tabs. |
| <img src="./docs/assets/svg/icon-terminal.svg" width="15" height="15" align="absmiddle" alt="" /> **Command Index &amp; Audio** | `Cmd/Ctrl+K` native `<dialog>` combobox (`showModal()` plus keyboard-trapped fallback), single-owner clipboard feedback, and opt-in Web Audio synthesis (`h3x-oinam:sound-enabled`). |
| <img src="./docs/assets/svg/icon-lattice.svg" width="15" height="15" align="absmiddle" alt="" /> **Motion &amp; Portrait Parity** | Full `prefers-reduced-motion` parity switching the animated GIF portrait to its static JPEG counterpart alongside `error.tsx` / `global-error.tsx` / `not-found.tsx` recovery routes. |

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
| **Identity &amp; Links** | [`lib/site-config.ts`](./lib/site-config.ts) | Name, descriptor, bio, GitHub/contact/social status, manifesto, changelog |
| **Workspace &amp; Concepts** | [`lib/portfolio-data.ts`](./lib/portfolio-data.ts) | Directory states, concept cards, and reactive backdrop code snippets |
| **Hero Portrait Media** | [`public/assets/github-profile.gif`](./public/assets/github-profile.gif), [`public/assets/github-profile.jpg`](./public/assets/github-profile.jpg) | Animated square hero portrait and static reduced-motion fallback |

<details>
<summary>Repository layout, engineering skill, and CI workflow</summary>

```text
h3x-oinam/
├── .agents/skills/h3x-engineering/SKILL.md  # Canonical workflow & design invariants
├── .github/workflows/ci.yml                 # Frozen verify + Chromium E2E pipeline
├── .github/ISSUE_TEMPLATE/                  # Structured bug report form & link config
├── app/                                     # Static Server Components, tokens & error routes
├── components/                              # Shell, motion, navigation, dialogs, workspace
├── hooks/                                   # Reduced motion, page visibility, drone & timeouts
├── lib/                                     # Site config, portfolio data, audio & clipboard
├── public/assets/                           # Animated GIF hero portrait + static JPEG fallback
├── docs/assets/                             # README visuals and adaptive SVG iconography
├── AGENTS.md                                # Repository entry instructions
├── CHANGELOG.md                             # Release history
└── SECURITY.md                              # Vulnerability reporting policy
```

- Engineering protocol &amp; invariants: [`.agents/skills/h3x-engineering/SKILL.md`](./.agents/skills/h3x-engineering/SKILL.md)
- Agent operating contract: [`AGENTS.md`](./AGENTS.md)
- Semantic palette &amp; motion tokens: [`app/globals.css`](./app/globals.css) and [`lib/motion-tokens.ts`](./lib/motion-tokens.ts)
- Release history: [`CHANGELOG.md`](./CHANGELOG.md)

</details>

<a id="security"></a>

## <img src="./docs/assets/svg/icon-security.svg" width="18" height="18" align="absmiddle" alt="" /> Security &amp; Governance

- Coordinated vulnerability reporting and zero-secret posture: [`SECURITY.md`](./SECURITY.md)
- Verification-backed pull request checklist: [`.github/pull_request_template.md`](./.github/pull_request_template.md)
- Structured bug reporting template: [`.github/ISSUE_TEMPLATE/bug_report.yml`](./.github/ISSUE_TEMPLATE/bug_report.yml)

<a id="license"></a>

## License

Released under the [MIT License](./LICENSE). Copies or substantial portions of the software must retain the copyright and permission notice.

If you fork this workspace to build your own portfolio, please replace the personal bio, branding, and `public/assets/github-profile.{gif,jpg}` portraits with your own. Attribution back to [h3x-oinam](https://github.com/h3x-oinam/h3x-oinam) is appreciated.

<br />

<a href="#top">
  <img src="./docs/assets/footer.webp" alt="H3X Oinam Personal Manifest: Human by nature. Curious by default. Building with AI. EOF_" width="100%" />
</a>
