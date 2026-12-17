# Architecture — Mister Oinam

## Overview

Static-first Next.js 16 App Router application with zero backend database dependencies. Server Components render initial metadata, layout, fonts, and structural framing; isolated Client Components manage interactive dialogs, clipboard state, workspace expansion, experiments, and optional Web Audio feedback.

## Directory & Module Boundaries

```text
app/
  layout.tsx             # Root HTML, Google Fonts (Instrument Serif, Inter, JetBrains Mono), Metadata, Viewport
  page.tsx               # Server entry point assembling static identity + PortfolioShell
  globals.css            # Tailwind v4 theme tokens, native <dialog> scroll containment, base focus rules
  icon.svg               # Original AI brand symbol favicon
  opengraph-image.tsx    # Dynamic static-generated OG/Twitter social card (1200x630)
  robots.ts              # Robots rules
  sitemap.ts             # Public routes sitemap (published routes only)

components/
  identity/
    ai-brand-symbol.tsx  # Original 8-node AI lattice with one-time 450ms neural initialization
    code-backdrop.tsx    # Context-aware decorative source-code texture + contextual preview host
  motion/
    steam-icon.tsx       # Shared interruptible Steam Reveal emergence/dissolution wrapper
    hero-entrance.tsx    # Non-blocking coordinated hero entrance choreography
  navigation/
    navigation-icon.tsx  # Four optically consistent 24x24 SVGs (Index, Email, Telegram, X)
    primary-nav.tsx      # Exact 4-item nav with session-once staggered Steam Reveal & hover/focus
  workspace/
    workspace-index.tsx  # $ ls ./workspace index with reactive row cues & direct experiment access
    contextual-preview.tsx # Lightweight deterministic geometric SVG previews per project
  experiments/
    experiment-stage.tsx # Registry-backed lazy experiment loader + genuine placeholder state
    demos/               # Isolated interactive experiment components (5 working demos)
  dialogs/
    modal-dialog.tsx     # Shared native <dialog> wrapper (showModal, light dismiss fallback, scroll containment)
    command-palette.tsx  # Cmd/Ctrl+K searchable index + Inspect workspace command
    project-modal.tsx    # Project & experiment preview dialog
    coming-soon-modal.tsx# Shared // INITIALIZATION PENDING dialog with [ RETURN TO INDEX ]
    changelog-modal.tsx  # Verified release notes dialog
    inspect-modal.tsx    # Optional developer workspace inspection modal (stack, tokens, motion)
  footer/
    manifest-footer.tsx  # // PERSONAL MANIFEST footer with one-time IntersectionObserver activation
  shared/
    sound-provider.tsx   # React context managing localStorage-persisted mute/unmute state
    portfolio-shell.tsx  # Top-level client coordinator owning single modal & preview state

lib/
  motion-tokens.ts       # Centralized Quiet Intelligence durations, easing, Steam Reveal bounds
  site-config.ts         # Centralized identity, bio, manifesto, verified contact/social profiles, build metadata
  portfolio-data.ts      # Centralized project registry, workspace directories & project code snippets
  portfolio-utils.ts     # Pure helpers (command filtering, project lookup by ID, workspace grouping)
  clipboard.ts           # Truthful clipboard helper (Clipboard API + execCommand fallback, returns boolean)
  sound-engine.ts        # Throttled, voice-capped Web Audio synthesizer with node cleanup

hooks/
  use-timeout.ts         # Safe single/keyed timer hook that clears timeouts on unmount and re-trigger
```

## Centralized Availability & Placeholder Model

Every external link, profile, workspace directory, and interactive demonstration declares an explicit `AvailabilityStatus`:

- `'available'`: Verified destination or working interactive implementation.
- `'coming-soon'`: Intentionally preserved item not yet live. Opens the shared `// INITIALIZATION PENDING` state with clear text and `[ Back to index ]` action. Never links to generic homepages or `href="#"`.
- `'hidden'`: Retained in code/config but omitted from rendered UI and sitemap.

Projects track two independent statuses:
- `demoStatus`: `'available' | 'coming-soon'` (whether an internal interactive demonstration exists).
- `liveUrlStatus`: `'available' | 'coming-soon'` + optional `liveUrl` (whether an external deployed URL is verified).

Activating a verified Telegram handle, X handle, email, or external project URL requires editing only `lib/site-config.ts` or `lib/portfolio-data.ts`.

## Modal State Architecture

`PortfolioShell` owns a single discriminated union:

```ts
type ActiveDialog =
  | null
  | { type: 'palette' }
  | { type: 'project'; projectId: string }
  | { type: 'placeholder'; title: string; label: string; detail: string }
  | { type: 'changelog' };
```

Only one dialog can be active at a time. `ModalDialog` renders a native `<dialog>` element opened via `showModal()`, providing browser-native top-layer rendering, inert background, focus trapping, `Escape` dismissal, and focus restoration to the triggering control.

## Audio Lifecycle

- Default state: muted (`false`), persisted under `mister-oinam:sound-enabled` in `localStorage`.
- `AudioContext` is instantiated lazily only after an explicit user click toggles sound on or triggers interaction while enabled.
- Rapid sounds (e.g., slider/hover ticks) are throttled (`45ms` minimum interval per kind), concurrent voices are capped (`max 4`), and every `OscillatorNode` and `GainNode` disconnects in `osc.onended`.
- All demo timers use `useTimeout` so closing a modal immediately cancels pending callbacks and prevents ghost sounds.

## Deployment Requirements

- Fully static-compatible for Vercel (`next build` succeeds with zero required runtime env vars).
- Build date (`NEXT_PUBLIC_BUILD_DATE`) is computed once at build time in `next.config.ts` so the footer displays an actual verified build date.
- `robots.ts` and `sitemap.ts` omit unfinished internal routes and use `NEXT_PUBLIC_SITE_URL` only when a verified domain is configured.
