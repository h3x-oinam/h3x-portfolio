# AGENTS.md — Mister Oinam

Durable operating instructions for engineers and AI coding agents working on this repository.

## Mandatory Reading Order

Before editing code or UI, read these documents in order:

1. `AGENTS.md` (this file)
2. `docs/DESIGN_DIRECTIVE.md` (Terminal Editorial visual tokens, typography, accessibility, prohibited patterns)
3. `docs/MOTION_DIRECTIVE.md` (Quiet Intelligence motion language, Steam Reveal specs, durations, reduced-motion & lifecycle rules)
4. `docs/ARCHITECTURE.md` (component boundaries, centralized registries, modal/audio lifecycle, placeholder model)
5. `docs/DECISIONS.md` (recorded architectural and creative ADRs)
6. `docs/IMPLEMENTATION_STATUS.md` (verified baseline, audit remediation tracking, outstanding owner inputs)

## Technology Stack

- **Framework:** Next.js 16 (App Router, static-first, Turbopack)
- **Runtime & Package Manager:** Bun (`bun install`, `bun test`, `bun run ...`)
- **UI:** React 19, Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion (single motion library)
- **Icons:** `@phosphor-icons/react` (plus original inline SVG marks)
- **Typing:** Strict TypeScript (`strict: true`, zero suppressed build errors)
- **Linting:** ESLint 9 flat config (`eslint.config.mjs` with `eslint-config-next`)
- **Browser Testing:** Playwright (`tests/e2e/`)
- **Hosting Target:** Vercel (do not deploy to production without explicit owner approval)

## Engineering Conventions

- **Static-first:** Keep `app/page.tsx` and `app/layout.tsx` Server Components. Isolate `'use client'` boundaries to interactive shells and dialogs.
- **No unnecessary backends:** Do not add Supabase, Firebase, databases, or API routes without an explicit, justified product requirement.
- **Centralized configuration:** Manage personal identity, navigation profiles, manifesto copy, and workspace/project registries in `lib/site-config.ts` and `lib/portfolio-data.ts`. Never scatter hardcoded copy, social URLs, or array-index project lookups (`PROJECTS[3]`) across components.
- **Honest availability states:** Use the typed availability model (`available` | `coming-soon` | `hidden`) for external profiles, external project URLs, interactive demos, and workspace sections. Never fabricate live telemetry, profile handles, release dates, or generic homepage fallback links (`vercel.com`, `href="#"`).
- **One modal at a time:** All dialogs run through a single discriminated union state and render with native `<dialog>` (`showModal()`), guaranteeing top-layer stacking, focus trapping, `Escape` dismissal, and trigger-focus restoration.
- **Audio & timers:** Sound is muted by default, persisted in `localStorage`, throttled, voice-capped, and cleans up completed Web Audio nodes. Every `setTimeout` must be tracked in a ref/hook and cancelled on unmount or re-trigger.
- **Browser support policy:** Rely on native `<dialog>`, CSS `overscroll-behavior: contain` as progressive enhancement, and lightweight feature-detected click-outside fallback where `closedBy` is unsupported.

## Non-Negotiable Design Principles (Terminal Editorial)

- **Palette tokens only:** Canvas `#09090B`, Surface `#111113`, Primary `#F4F4F5`, Secondary `#D4D4D8`, Muted `#A1A1AA`, Syntax Accent `#A6B8A0` (sage green, selective use only), Structural Border `#27272A`.
- **Readable contrast:** All informational text must meet WCAG 2.2 AA (>= 4.5:1 normal, >= 3:1 large). Never use `#52525B` or `#71717A` for readable labels.
- **Typography discipline:** `Instrument Serif` (regular weight, restrained 26–40px across viewports) for personal identity; `Inter` for editorial prose; `JetBrains Mono` for navigation, workspace paths, technical metadata, and subtle background code texture.
- **Geometry:** Square/crisp surfaces, hairline structural borders, 4px/8px spacing grid, generous negative space. No SaaS rounded cards, glassmorphism, neon glow, background grids, or continuous decorative animation loops.
- **No third-party motifs:** Do not reintroduce handwritten signatures, rotating diamonds, floating bird icons, decorative red underlines, or telemetry footers.
- **Copy hygiene:** Avoid em dashes in UI prose; write direct, restrained human copy.

## Verification Requirements

Every substantive change must pass all checks before completion:

```sh
bun run typecheck   # tsc --noEmit
bun run lint        # eslint .
bun test            # unit tests (tests/unit/)
bun run build       # next build (production)
bun run test:e2e    # Playwright regression tests (tests/e2e/)
```

Never silence TypeScript or ESLint errors to get a green build. Do not weaken tests to make them pass.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
