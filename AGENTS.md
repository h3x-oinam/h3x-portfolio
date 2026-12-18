# AGENTS.md — H3X Oinam

Personal portfolio (`h3x-oinam/h3x-portfolio`) built static-first on Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Bun.

- **Engineering workflow & invariants:** Before substantive implementation, refactoring, debugging, testing, or release work, load and follow [.agents/skills/h3x-engineering/SKILL.md](./.agents/skills/h3x-engineering/SKILL.md).
- **Non-negotiable boundaries:** Keep pages static-first with zero backend, database, Sentry, Macroscope, runtime secrets, or fabricated telemetry. Enforce honest `AvailabilityStatus` gating via `lib/portfolio-utils.ts`, Terminal Noir AA contrast, direct prose without em dashes, and single-modal `<dialog>` orchestration.
- **Verification & hygiene:** Use Bun exclusively (`bun install --frozen-lockfile`, `bun run ...`, `bun.lock`); never run `npm`, `pnpm`, or `yarn` or commit non-Bun lockfiles. Run `bun run verify` and `bun run test:e2e -- --workers=2` from [package.json](./package.json) before claiming completion. Never weaken tests or checks to pass, never commit secrets or `test-results/`, keep [CHANGELOG.md](./CHANGELOG.md) current, and require explicit owner approval before merging `main` or deploying to production.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
