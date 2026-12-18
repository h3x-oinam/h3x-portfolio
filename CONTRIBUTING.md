# Contributing to H3X Oinam

Thanks for exploring **H3X Oinam** (`h3x-oinam`), the personal portfolio and digital workspace of Oliver Oinam.

## Engineering Principles

This repository stays intentionally static-first and minimal:

- Zero runtime backend, database, authentication, Sentry, Macroscope, or live AI SDKs.
- Honest availability states (`available | coming-soon | hidden`) enforced via [`lib/portfolio-utils.ts`](./lib/portfolio-utils.ts).
- Direct, restrained prose without em dashes and accessible Terminal Noir contrast (`>= 4.5:1` body text).
- Engineering invariants and verification steps live in [`AGENTS.md`](./AGENTS.md) and [`.agents/skills/h3x-engineering/SKILL.md`](./.agents/skills/h3x-engineering/SKILL.md).

## Local Development

Requires [Bun](https://bun.sh/) 1.3 or later:

```sh
git clone https://github.com/h3x-oinam/h3x-oinam.git
cd h3x-oinam
bun install --frozen-lockfile
bun run dev
```

## Pull Request Checklist

1. Create a focused branch from `main` rather than committing directly to `main`.
2. Keep diffs scoped and free of secrets, `.env*` files, `test-results/`, or generated lockfile churn.
3. Run the full verification suite before opening a PR:

```sh
bun run verify
bun run test:e2e -- --workers=2
```

4. Update [`CHANGELOG.md`](./CHANGELOG.md) under `[Unreleased]` for notable changes.

## Adapting This Portfolio

This project is open source under the [MIT License](./LICENSE). When forking or adapting it for your own site, retain the MIT copyright notice crediting [Oliver Oinam / H3X Oinam](https://github.com/h3x-oinam) and replace the personal biography, branding, email (`lib/site-config.ts`), and portrait assets (`public/assets/`).
