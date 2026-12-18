<div id="top" align="center">
  <a href="https://github.com/h3x-oinam">
    <img src="./docs/assets/banner-editorial.webp" alt="H3X Oinam: Builder, AI-Native, Explorer" width="100%" />
  </a>

  <p>
    <strong>A personal portfolio and experimental digital workspace.</strong><br />
    Exploring artificial intelligence, software architecture, design and human curiosity.
  </p>

  <p>
    <a href="#whoami"><img src="./docs/assets/svg/badge-portfolio.svg" alt="Portfolio Source" height="24" /></a>&nbsp;
    <a href="#engineering"><img src="./docs/assets/svg/badge-static.svg" alt="Static-first" height="24" /></a>&nbsp;
    <a href="#license"><img src="./docs/assets/svg/badge-mit.svg" alt="MIT License" height="24" /></a>
  </p>

  <p>
    <a href="#whoami">Profile</a> &middot;
    <a href="#workspace">Workspace</a> &middot;
    <a href="#experiments">Experiments</a> &middot;
    <a href="#interactions">Interactions</a> &middot;
    <a href="#engineering">Engineering</a> &middot;
    <a href="#quick-start">Quick Start</a>
  </p>

  <img src="./docs/assets/svg/divider.svg" alt="" width="100%" />
</div>

<a id="whoami"></a>

## <img src="./docs/assets/svg/icon-terminal.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;01 / Whoami

<p align="center">
  <a href="https://github.com/h3x-oinam">
    <img src="./public/assets/github-profile.gif" width="208" height="208" alt="Monochrome animated pixel-art portrait of H3X Oinam coding in a rainy cafe" />
  </a>
</p>

**Builder. Experimenter. Thinker.** Operating across software architecture, AI-native interfaces, and interdisciplinary design.

`h3x-oinam/h3x-oinam` serves both as my GitHub profile home and the complete static-first source repository powering the H3X Oinam personal portfolio.

- [GitHub profile (@h3x-oinam)](https://github.com/h3x-oinam) &middot; [Static portrait fallback](./public/assets/github-profile.jpg) (paired with native reduced-motion `<picture>` selection inside the web app)

<a id="workspace"></a>

## <img src="./docs/assets/svg/icon-workspace.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;02 / The Workspace

**Terminal Noir. Quiet Intelligence. Intentional minimalism.**

A static-first Next.js 16 portfolio shaped by Instrument Serif, Inter and JetBrains Mono typography, subtle code textures and purposeful motion.

<a href="./docs/assets/laptop-and-mobile.webp">
  <img src="./docs/assets/laptop-and-mobile.webp" alt="H3X Oinam desktop and mobile responsive portfolio showcase" width="100%" />
</a>

<p align="center"><sub>ONE VISUAL IDENTITY &nbsp;/&nbsp; DESKTOP TO MOBILE</sub></p>

<a id="experiments"></a>

## <img src="./docs/assets/svg/icon-lattice.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;03 / Experiments

<a href="./docs/assets/experiments.webp">
  <img src="./docs/assets/experiments.webp" alt="Workspace experiments directory featuring Swarm Orchestrator, MCP x Skill Runtime, and MD Directive Engine" width="100%" />
</a>

- <img src="./docs/assets/svg/icon-swarm.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;**Swarm Orchestrator:** Coordinated autonomous coding agents across isolated worktrees.
- <img src="./docs/assets/svg/icon-mcp.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;**MCP x Skill Runtime:** Progressive skill discovery bound to structured tool schemas.
- <img src="./docs/assets/svg/icon-directives.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;**MD Directive Engine:** Layered instruction compilation across `AGENTS.md` and hooks.

These are interactive concept explorations embedded in `$ ls ./workspace/experiments`, not claims of deployed multi-agent production backends. Selected work and field notes remain honestly gated until published.

<a id="interactions"></a>

## <img src="./docs/assets/svg/icon-drone.svg" width="20" height="14" align="absmiddle" alt="" /> &nbsp;04 / Quiet Intelligence

- <img src="./docs/assets/svg/icon-drone.svg" width="18" height="13" align="absmiddle" alt="" /> &nbsp;**Autonomous Dot Delivery:** Concealed micro-drone completes the hero wordmark on load or logo replay.
- <img src="./docs/assets/svg/icon-steam.svg" width="16" height="16" align="absmiddle" alt="" /> &nbsp;**Steam Reveal Navigation:** Ambient looping iconography above clean typographic nav items with zero layout shift.
- <img src="./docs/assets/svg/icon-terminal.svg" width="16" height="16" align="absmiddle" alt="" /> &nbsp;**Command Index &amp; Audio:** Keyboard navigation via `Cmd/Ctrl + K`, accessible native `<dialog>` trapping, and opt-in Web Audio ticks.
- <img src="./docs/assets/svg/icon-lattice.svg" width="16" height="16" align="absmiddle" alt="" /> &nbsp;**Motion &amp; Contrast Parity:** Tab-visibility throttling, reduced-motion `<picture>` switching to JPEG, and WCAG 2.2 AA contrast.

<p align="left">
  <a href="./.agents/skills/h3x-engineering/SKILL.md"><img src="./docs/assets/svg/badge-a11y.svg" alt="WCAG 2.2 AA design target" height="24" /></a>
</p>

<a id="engineering"></a>

## <img src="./docs/assets/svg/icon-lattice.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;05 / AI-Native Engineering

**Human-directed. Skill-guided. Evidence-driven.**

<a href="./.agents/skills/h3x-engineering/SKILL.md">
  <img src="./docs/assets/svg/engineering-strip.svg" alt="Workflow: Intent, Orchestrate, Build, Verify, Review, Authorize (Owner gate), and Ship" width="100%" />
</a>

Engineering workflows run at development time using consolidated skills, automated unit and Chromium E2E gates, and Greptile PR review, while production deploys remain strictly static-first and gated by explicit human approval.

[Engineering skill](./.agents/skills/h3x-engineering/SKILL.md) &middot; [Agent contract](./AGENTS.md)

<details>
<summary>Methodology, CI &amp; review references</summary>

- [Matt Pocock Skills](https://github.com/mattpocock/skills): specification, design, and test-first decomposition.
- [Cursor Pstack](https://github.com/cursor/plugins/tree/main/pstack/skills): subtraction, diagnosis, and [eval discipline](https://github.com/cursor/plugins/blob/eb55343ae3a4756eb49fee9367d1e870992414b4/pstack/skills/poteto-mode/playbooks/eval.md).
- Automated checks: [GitHub Actions CI](./.github/workflows/ci.yml) &middot; [Playwright E2E config](./playwright.config.ts).

</details>

<div align="center">
  <img src="./docs/assets/svg/divider.svg" alt="" width="100%" />
</div>

<a id="quick-start"></a>

## <img src="./docs/assets/svg/icon-terminal.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;06 / Developer Resources

<p align="center">
  <a href="https://nextjs.org"><img src="./docs/assets/svg/badge-nextjs.svg" alt="Next.js" height="26" /></a>&nbsp;
  <a href="https://react.dev"><img src="./docs/assets/svg/badge-react.svg" alt="React" height="26" /></a>&nbsp;
  <a href="https://www.typescriptlang.org"><img src="./docs/assets/svg/badge-typescript.svg" alt="TypeScript" height="26" /></a>&nbsp;
  <a href="https://tailwindcss.com"><img src="./docs/assets/svg/badge-tailwind.svg" alt="Tailwind CSS" height="26" /></a>&nbsp;
  <a href="https://bun.sh"><img src="./docs/assets/svg/badge-bun.svg" alt="Bun" height="26" /></a>
</p>

### Quick start

Requires [Bun](https://bun.sh/) (`>= 1.3`). Runs statically with zero database or required environment variables:

```sh
git clone https://github.com/h3x-oinam/h3x-oinam.git
cd h3x-oinam
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000).

<details>
<summary>Verification &amp; Chromium E2E testing</summary>

```sh
bun run verify
bunx playwright install chromium
bun run test:e2e -- --workers=2
```

Runs `tsc --noEmit`, ESLint, Bun unit tests, production `next build`, and Chromium Playwright specs. On Linux CI or headless hosts, run `bunx playwright install --with-deps chromium` first.

</details>

<a id="customize"></a>

<details>
<summary>Customization, architecture &amp; source gallery</summary>

| Responsibility | Source |
| :--- | :--- |
| Identity, channels &amp; license | [`lib/site-config.ts`](./lib/site-config.ts) |
| Workspace &amp; experiment registry | [`lib/portfolio-data.ts`](./lib/portfolio-data.ts) |
| Availability filtering | [`lib/portfolio-utils.ts`](./lib/portfolio-utils.ts) |
| Palette &amp; typography tokens | [`app/globals.css`](./app/globals.css) |
| Motion durations &amp; snippets | [`lib/motion-tokens.ts`](./lib/motion-tokens.ts) |
| Hero portrait (animated &amp; static) | [`github-profile.gif`](./public/assets/github-profile.gif) &middot; [`github-profile.jpg`](./public/assets/github-profile.jpg) |
| Engineering rules &amp; workflow | [`AGENTS.md`](./AGENTS.md) &middot; [`SKILL.md`](./.agents/skills/h3x-engineering/SKILL.md) |
| Additional visual captures | [Grid banner](./docs/assets/banner.webp) &middot; [Hero crop](./docs/assets/hero-interface.webp) &middot; [Experiments crop](./docs/assets/experiments-interface.webp) &middot; [Footer crop](./docs/assets/footer-interface.webp) |

</details>

<a id="security"></a>

### <img src="./docs/assets/svg/icon-security.svg" width="16" height="16" align="absmiddle" alt="" /> &nbsp;Security &amp; governance

[Security policy](./SECURITY.md) &middot; [Pull request checklist](./.github/pull_request_template.md) &middot; [Bug report template](./.github/ISSUE_TEMPLATE/bug_report.yml) &middot; [Changelog](./CHANGELOG.md)

<a id="license"></a>

### License

Free to use, copy, modify and build upon for personal or commercial projects under the [MIT License](./LICENSE).

Under the MIT License, the only legal requirement is preserving the copyright and permission notice (which credits [H3X Oinam](https://github.com/h3x-oinam)). When adapting this project for your own portfolio, please replace the personal biography, branding and portrait with your own. Separate visible credit back to [@h3x-oinam on GitHub](https://github.com/h3x-oinam) is appreciated (not required beyond the MIT notice):

```text
Built on the H3X Oinam portfolio workspace by @h3x-oinam (https://github.com/h3x-oinam)
```

<br />

<div align="center">
  <a href="#top">
    <img src="./docs/assets/footer.webp" alt="Human by nature. Curious by default. Building with AI. EOF_" width="100%" />
  </a>
  <p><sub><a href="#top">Back to top</a></sub></p>
</div>
