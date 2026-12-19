---
name: h3x-engineering
description: Governs architecture, implementation, refactoring, debugging, verification, documentation, and controlled releases for the H3X Oinam portfolio. Use for substantive engineering work, refactors, bug fixes, tests, reviews, and release prep in this repository.
license: MIT
metadata:
  repo: https://github.com/h3x-oinam/h3x-portfolio
  upstream_mattpocock_skills: 61703f8f71d668e40369940cc95e0d758d02e67b
  upstream_cursor_pstack: afb86ec1a63782b2fbf7c7baa77753f5b232135d
  upstream_poteto_eval: eb55343ae3a4756eb49fee9367d1e870992414b4
---

# H3X Oinam Engineering Protocol

Canonical engineering workflow and durable invariants for `h3x-oinam/h3x-portfolio`, usable offline with zero external network assumptions.

## 1. Project Invariants & Design Restraints

- **Static-first zero-backend:** Keep `app/page.tsx`, `app/layout.tsx`, and `app/not-found.tsx` as Server Components; isolate `'use client'` inside `PortfolioShell` and leaf interactive hooks. Build and run with zero required env vars (`NEXT_PUBLIC_SITE_URL` optional, `NEXT_PUBLIC_BUILD_DATE` injected in `next.config.ts`). Keep backend APIs, databases, auth, Sentry, Macroscope, Docker, and runtime AI SDKs out unless the owner explicitly approves them.
- **Terminal Noir & Accessibility:** Preserve square `0px` primary surfaces, `1px` borders, generous negative space, and WCAG 2.2 AA contrast (`>= 4.5:1` normal, `>= 3:1` large). Never use `#52525B` or `#71717A` for readable labels; use `#A6B8A0` for selective emphasis only. Enforce zero `overflow-x` from `320x568` to `3440x1440` and at `683x384` (200% zoom), `>= 44px` mobile touch targets, first-tap immediate actions, and direct prose without em dashes.
- **Honest Availability (`'available' | 'coming-soon' | 'hidden'`):** Route unready targets (`coming-soon`) to `// INITIALIZATION PENDING` via `ModalDialog`; omit `hidden` entries consistently across navigation, workspace directories, demo counts, command palette, hero portrait, and sitemap via `lib/portfolio-utils.ts`. Never fabricate social handles, `href="#"` links, client-only form submissions, or fake telemetry.
- **Hero Stacking & Motion Hygiene:** Keep `AiBrandSymbol` (`z-20` with `#09090B` hex occlusion) directly inside `<header className="relative isolate">` above `drone-flight-layer` (`z-10`) with no intermediate `relative z-0` wrapper. Run drone flights strictly via GPU-composited RAF transforms, capped at one ambient inspection (`35s`), yielding cleanly on `prefers-reduced-motion`, `document.hidden`, scroll, keydown, or open dialog. Limit all animations to CSS/Motion `transform`, `opacity`, and SVG `pathLength` (never reintroduce GSAP or `1180px` experiment modals).
- **Single-Modal & Audio Lifecycle:** Manage dialogs exclusively through `PortfolioShell`'s `ActiveDialog` union and `ModalDialog` (`showModal()`). Keep `CommandPalette` inner body unmounted when closed. Keep Web Audio muted by default (`h3x-oinam:sound-enabled`), initialize `AudioContext` only after explicit user action while `state === 'running'`, throttle bursts, cap concurrent voices, disconnect completed nodes, and route timers through `hooks/use-timeout.ts`.

## 2. Architecture Ownership & Seams

| Boundary | Owns |
|---|---|
| `lib/site-config.ts`, `lib/portfolio-data.ts` | Personal identity, channels, changelog, workspace directories, experiments, snippets |
| `lib/portfolio-utils.ts`, `lib/drone-config.ts`, `lib/sound-engine.ts`, `lib/clipboard.ts` | Pure filtering/availability logic, Bezier flight math, audio engine, clipboard fallback |
| `hooks/use-reduced-motion-safe.ts`, `hooks/use-page-visible.ts`, `hooks/use-timeout.ts` | Shared SSR-safe browser media/visibility subscriptions and timer cleanup |
| `components/shared/portfolio-shell.tsx` | Single `ActiveDialog` coordinator, shared clipboard status, keyboard shortcut |
| `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx` | Next.js 16 route recovery boundaries and styled 404 fallback |

## 3. Upstream Skill Routing

Invoke globally installed skills rather than duplicating their text locally (grounded in `mattpocock/skills@61703f8`, `cursor/plugins@afb86ec`, and `eval.md@eb55343`):

- **Deepening & Seams:** `codebase-design` + `ponytail` (apply Laziness Protocol, Subtract Before You Add, Minimize Reader Load, Boundary & Type System Discipline).
- **Behavioral Changes & Tests:** `tdd` (vertical red-green slices through public seams; test observable behavior, never internal call order).
- **Failure Diagnosis:** `diagnosing-bugs` (build a fast red-capable repro first, isolate root cause, fix at the origin).
- **Agent Docs Maintenance:** `writing-for-agents` (context pointers, no config caching, progressive disclosure).
- **Pre-PR Review & Scope Checks:** `ponytail-review` / `grilling` (only when requirements remain materially ambiguous).
- **Scoped Visual & Copy Polish:** `design-taste-frontend` (browser check via `look.mjs`, visual rhythm, spacing, typography line breaks, SVG/motion polish only) + `taste-copywriting` (tightening microcopy and labels) + `antislop` (`antislop-ui`, `antislop-human`, `antislop-layoutmobile`). Preserve `h3x-portfolio` Terminal Noir identity (single-column workspace, `0px` square geometry, `1px` hairlines, `Instrument Serif` masthead, uppercase mono labels, `AiBrandSymbol`, and existing layout structure); skip `taste-skill` greenfield layout generation (`style.mjs`), kit scaffolding, and 8-section quotas. Keep `.taste-skill/` out of Git.

## 4. Canonical Workflow

1. **Discover:** Inspect target files, git state, and existing callers; ask only if blocking ambiguity exists.
2. **Architect:** Choose core data/domain shapes first; make illegal states unrepresentable; keep client/server seams clean.
3. **Subtract:** Delete confirmed dead code, duplicate hooks/markup, unused dependencies, and stale rules before adding new code.
4. **Implement:** Make minimal scoped diffs; drive behavior changes and confirmed bug fixes test-first at the public seam.
5. **Verify (`LAUNCH / DOCTOR / DRIVE / EVIDENCE / CLEANUP`):** Run scripts from `package.json`: `bun run verify` (`typecheck`, `lint`, unit tests, `next build`) and `bun run test:e2e -- --workers=2` against production `next start`. Verify clean-clone install/build/serve after structural changes; keep proof artifacts out of Git and clean up only task-spawned processes.
6. **Review:** Run independent Standards + Spec review across `git diff` plus Greptile PR review; fix valid defects and re-verify the latest commit SHA.
7. **Ship:** Validate preview builds and exact commit SHA; obtain explicit owner authorization before merging to `main` or deploying to production; keep commits clean for instant `git revert`.
8. **Learn:** Convert recurring defects into deterministic tests, lint/type rules, or targeted edits to this skill. Run blinded Poteto A/B evaluation (`eval.md@eb55343`, sanitized workspaces, organic prompt, transcript + diff inspection) when materially changing workflow instructions.

## 5. Error-Handling Baseline

- Validate external boundaries (`NEXT_PUBLIC_SITE_URL`, `navigator.clipboard`, `localStorage`, `AudioContext`, `<img>` load, `dialog.showModal`) without blanket `try/catch` masking logic bugs.
- Next.js 16 `error.tsx` and `global-error.tsx` accept `{ error, retry }: { error: unknown; retry: () => void }`, display accessible Terminal Noir recovery UI, and never expose stack traces or raw internal messages.
