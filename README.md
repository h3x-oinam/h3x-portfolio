<a id="top"></a>

<div align="center">
  <a href="https://github.com/h3x-oinam"><img src="./docs/assets/banner-editorial.webp" alt="H3X Oinam: Builder, AI-Native, Explorer" width="100%" /></a>
  <p>Static-first Next.js 16 portfolio and experimental digital workspace by Oliver Oinam.</p>
  <p>
    <a href="#whoami"><img src="./docs/assets/svg/badge-portfolio.svg" alt="Portfolio Source" height="28" /></a>&nbsp;
    <a href="#quick-start"><img src="./docs/assets/svg/badge-static.svg" alt="Static-First" height="28" /></a>&nbsp;
    <a href="#license"><img src="./docs/assets/svg/badge-mit.svg" alt="MIT License" height="28" /></a>
  </p>
  <p>
    <a href="#whoami">Identity</a> &middot;
    <a href="#workspace">Workspace</a> &middot;
    <a href="#experiments">Experiments</a> &middot;
    <a href="#interactions">Motion</a> &middot;
    <a href="#engineering">Workflow</a> &middot;
    <a href="#quick-start">Quick Start</a>
  </p>
</div>

<a id="whoami"></a>

## <img src="./docs/assets/svg/icon-terminal.svg" width="20" height="20" align="absmiddle" alt="" /> &nbsp;01 / Identity

<p align="left">
  <a href="https://github.com/h3x-oinam"><img src="./public/assets/github-profile.gif" width="144" alt="Animated monochrome pixel-art portrait of Oliver Oinam coding in a rainy cafe" /></a>
</p>

**Oliver Oinam** (`H3X Oinam`) &middot; <sub>BUILDER / AI-NATIVE / EXPLORER</sub>

Building at the intersection of artificial intelligence, software architecture, and calm editorial interfaces.

[@h3x-oinam](https://github.com/h3x-oinam) &middot; [oinam.labs@gmail.com](mailto:oinam.labs@gmail.com) &middot; [Static portrait](./public/assets/github-profile.jpg)

<a id="workspace"></a>

## <img src="./docs/assets/svg/icon-workspace.svg" width="20" height="20" align="absmiddle" alt="" /> &nbsp;02 / Workspace

Zero backend, zero database, zero runtime secrets. Just static-first React, editorial typography, and responsive precision.

<p><a href="./docs/assets/laptop-and-mobile.webp"><img src="./docs/assets/laptop-and-mobile.webp" alt="H3X Oinam desktop and mobile responsive portfolio showcase" width="100%" /></a></p>

<a id="experiments"></a>

## <img src="./docs/assets/svg/icon-lattice.svg" width="20" height="20" align="absmiddle" alt="" /> &nbsp;03 / Experiments

<p><img src="./docs/assets/svg/mark-swarm.svg" width="28" height="28" align="absmiddle" alt="" /> &nbsp;<strong>Swarm Orchestrator</strong> &middot; Multi-agent worktree coordination over a shared board.</p>
<p><img src="./docs/assets/svg/mark-mcp.svg" width="28" height="28" align="absmiddle" alt="" /> &nbsp;<strong>MCP &times; Skill Runtime</strong> &middot; Lazy skill loading bound to scoped JSON-RPC tools.</p>
<p><img src="./docs/assets/svg/mark-directives.svg" width="28" height="28" align="absmiddle" alt="" /> &nbsp;<strong>MD Directive Engine</strong> &middot; Layered instruction compilation from Markdown rules.</p>

<sub>Frontend-only concept explorations inside <code>$ ls ./workspace/experiments</code>, not deployed backends.</sub>

<a id="interactions"></a>

## <img src="./docs/assets/svg/icon-drone.svg" width="24" height="15" align="absmiddle" alt="" /> &nbsp;04 / Motion &amp; Craft

<p><img src="./docs/assets/svg/mark-drone.svg" width="28" align="absmiddle" alt="" /> &nbsp;<strong>Autonomous Dot Delivery</strong> &middot; Concealed micro-drone delivering the lowercase <code>i</code> dot.</p>
<p><img src="./docs/assets/svg/mark-steam.svg" width="28" height="28" align="absmiddle" alt="" /> &nbsp;<strong>Steam Reveal</strong> &middot; Ambient nav cues with settled hover states and zero layout shift.</p>
<p><img src="./docs/assets/svg/mark-terminal.svg" width="28" height="28" align="absmiddle" alt="" /> &nbsp;<strong>Command Index</strong> &middot; Keyboard navigation via <code>Cmd/Ctrl+K</code> with trapped focus.</p>
<p><img src="./docs/assets/svg/mark-lattice.svg" width="28" height="28" align="absmiddle" alt="" /> &nbsp;<strong>Reactive Workspace</strong> &middot; Context-aware code backdrop with reduced-motion media fallback.</p>

<a href="./.agents/skills/h3x-engineering/SKILL.md"><img src="./docs/assets/svg/badge-a11y.svg" alt="WCAG 2.2 AA target" height="26" /></a>

<a id="engineering"></a>

## <img src="./docs/assets/svg/icon-lattice.svg" width="20" height="20" align="absmiddle" alt="" /> &nbsp;05 / Workflow

<p><a href="./.agents/skills/h3x-engineering/SKILL.md"><img src="./docs/assets/svg/engineering-strip.svg" alt="Seven-stage workflow: Intent, Orchestrate, Build, Verify, Review, Authorize, Ship" width="100%" /></a></p>

Skill-guided development verified with TypeScript, ESLint, Bun unit tests, and Chromium Playwright E2E ([`AGENTS.md`](./AGENTS.md) &middot; [`SKILL.md`](./.agents/skills/h3x-engineering/SKILL.md)).

<a id="quick-start"></a>

## <img src="./docs/assets/svg/icon-terminal.svg" width="20" height="20" align="absmiddle" alt="" /> &nbsp;06 / Quick Start

<p align="left">
  <a href="https://nextjs.org"><img src="./docs/assets/svg/badge-nextjs.svg" alt="Next.js" height="26" /></a>&nbsp;
  <a href="https://react.dev"><img src="./docs/assets/svg/badge-react.svg" alt="React" height="26" /></a>&nbsp;
  <a href="https://www.typescriptlang.org"><img src="./docs/assets/svg/badge-typescript.svg" alt="TypeScript" height="26" /></a>&nbsp;
  <a href="https://tailwindcss.com"><img src="./docs/assets/svg/badge-tailwind.svg" alt="Tailwind CSS" height="26" /></a>&nbsp;
  <a href="https://bun.sh"><img src="./docs/assets/svg/badge-bun.svg" alt="Bun" height="26" /></a>
</p>

Requires [Bun](https://bun.sh/) 1.3+. No `.env` variables needed.

```sh
git clone https://github.com/h3x-oinam/h3x-oinam.git
cd h3x-oinam
bun install --frozen-lockfile
bun run dev
```

Verify locally with `bun run verify`. For Chromium E2E tests, install the browser first with `bunx playwright install chromium` (add `--with-deps` on Linux), then run `bun run test:e2e -- --workers=2`. Customize identity in [`lib/site-config.ts`](./lib/site-config.ts) and projects in [`lib/portfolio-data.ts`](./lib/portfolio-data.ts).

<a id="security"></a>

### <img src="./docs/assets/svg/icon-security.svg" width="18" height="18" align="absmiddle" alt="" /> &nbsp;Docs &amp; License

<a id="license"></a>

[Security](./SECURITY.md) &middot; [Contributing](./CONTRIBUTING.md) &middot; [Code of Conduct](./CODE_OF_CONDUCT.md) &middot; [Changelog](./CHANGELOG.md) &middot; [MIT License](./LICENSE)

Free to use and adapt under the [MIT License](./LICENSE) with credit to [Oliver Oinam / H3X Oinam](https://github.com/h3x-oinam). Replace personal branding, email, and portrait assets in forks.

<div align="center">
  <a href="#top"><img src="./docs/assets/svg/footer-manifesto.svg" alt="Personal Manifest: Human by nature. Curious by default. Building with AI. 2026 H3X Oinam MIT License EOF_" width="100%" /></a>
  <p><sub><a href="#top">Back to top</a></sub></p>
</div>
