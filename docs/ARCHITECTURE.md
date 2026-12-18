# Architecture — H3X Oinam

Static-first Next.js 16 (App Router, Turbopack) application with zero backend databases, external inference APIs, or runtime secrets.

## Rendering & Component Boundaries

`app/page.tsx` and `app/layout.tsx` remain Server Components handling fonts (`Instrument Serif`, `Inter`, `JetBrains Mono`), metadata, and structural framing. Client state (`'use client'`) is isolated under `PortfolioShell` (`components/shared/portfolio-shell.tsx`).

```text
app/                Root Server Components, @theme CSS tokens, SVG icon, OG image, robots, sitemap
components/
  identity/         8-node neural symbol, concealed-docking micro-drone SVG, context code backdrop
  motion/           Coordinated two-column hero entrance & Steam Reveal wrapper
  navigation/       5 cohesive 24x24 SVGs & PrimaryNav ([ INDEX ] · GITHUB · EMAIL · TELEGRAM · X)
  workspace/        $ ls ./workspace directory list & pure-SVG inline concept graphics
  dialogs/          Native <dialog> wrapper, CommandPalette, Inspect, Changelog, ComingSoon modals
  footer/           // PERSONAL MANIFEST footer with one-time IntersectionObserver activation
  shared/           PortfolioShell (single modal + preview coordinator) & SoundProvider
hooks/              useDroneMission, useFlightGeometry, useTimeout, useReducedMotionSafe
lib/                site-config, portfolio-data, portfolio-utils, motion-tokens, drone-config, sound-engine, clipboard
tests/              Bun unit tests (tests/unit/) & Playwright E2E suite (tests/e2e/)
```

## Centralized Data & Availability Contract

All personal identity fields, contact links, manifesto lines, changelog items, and workspace/concept entries live in [lib/site-config.ts](../lib/site-config.ts) and [lib/portfolio-data.ts](../lib/portfolio-data.ts). Every profile link, navigation entry, directory, and project declares an explicit `AvailabilityStatus`:

- `'available'`: Active destination, copy action, or inline concept card.
- `'coming-soon'`: Rendered transparently and opens the shared `// INITIALIZATION PENDING` dialog with zero fabricated URLs.
- `'hidden'`: Omitted from rendered navigation, workspace directories, demo counts, hero portrait, command palette, and sitemap (`lib/portfolio-utils.ts` enforces this consistently).

## Modal & Audio Lifecycle

- **Single Active Dialog:** `PortfolioShell` tracks one `ActiveDialog` union (`null | 'palette' | 'placeholder' | 'changelog' | 'inspect'`) rendered through native `<dialog>` (`showModal()`), guaranteeing top-layer stacking, focus trap, `Escape` dismissal, `closedBy` outside-click fallback, and trigger focus return. `CommandPalette` unmounts its inner body on close so queries/selection always reset cleanly.
- **Tactile Web Audio:** Muted by default (`h3x-oinam:sound-enabled` in `localStorage`). `AudioContext` initializes lazily only after explicit user interaction; `lib/sound-engine.ts` throttles bursts (`45ms`), caps concurrent voices (`max 4`), and disconnects completed nodes. Every timer uses `hooks/use-timeout.ts`.

## Deployment Profile

- Purely static production output (`bun run build`); requires no environment variables to run locally.
- Optional `NEXT_PUBLIC_SITE_URL` configures canonical `metadataBase`, `robots.txt`, and `sitemap.xml` for Vercel deployment. `NEXT_PUBLIC_BUILD_DATE` is injected at build time via `next.config.ts`.
