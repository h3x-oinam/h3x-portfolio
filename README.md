# Mister Oinam

Personal digital workspace for Mister Oinam, designed with the **Terminal Editorial** system on a static-first Next.js 16 + React 19 + Tailwind CSS v4 + Bun stack.

> Human by nature. Curious by default. Building with AI.

## Prerequisites

- [Bun](https://bun.sh/) (`>= 1.3`)

## Setup & Commands

```sh
# Install dependencies
bun install

# Start development server
bun run dev

# Run checks individually
bun run typecheck
bun run lint
bun run test
bun run build

# Run Playwright browser regression tests
bun run test:e2e
```

## Documentation

Before making changes, review the architecture and design specifications in order:

1. [AGENTS.md](./AGENTS.md)
2. [docs/DESIGN_DIRECTIVE.md](./docs/DESIGN_DIRECTIVE.md)
3. [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
4. [docs/DECISIONS.md](./docs/DECISIONS.md)
5. [docs/IMPLEMENTATION_STATUS.md](./docs/IMPLEMENTATION_STATUS.md)

## Configuration

All profile details, navigation availability (`available` / `coming-soon` / `hidden`), manifesto copy, and workspace items are centralized in:

- `lib/site-config.ts`
- `lib/portfolio-data.ts`
