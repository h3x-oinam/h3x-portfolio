# Changelog

All notable changes to the **Mister Oinam** personal digital workspace are documented in this file.

## [0.3.0] - 2026-12-17

### Added
- **Quiet Intelligence** motion system (`docs/MOTION_DIRECTIVE.md`, `lib/motion-tokens.ts`) with centralized duration, easing (`cubic-bezier(0.22, 1, 0.36, 1)`), and reduced-motion rules.
- **Steam Reveal** signature navigation interaction (`components/navigation/navigation-icon.tsx`, `components/motion/steam-icon.tsx`): four optically consistent `24×24` sage SVG icons (`INDEX`, `EMAIL`, `TELEGRAM`, `X`) emerging upward `11px` with session-once staggered entry, independent hover/focus transitions, immediate mobile tap activation, and zero label layout shift.
- One-time `450ms` **Neural Initialization** animation for the 8-node AI brand symbol and non-blocking coordinated hero entrance choreography (`components/motion/hero-entrance.tsx`).
- **Reactive Workspace** (`components/workspace/contextual-preview.tsx` + upgraded `components/identity/code-backdrop.tsx`): lightweight deterministic geometric previews and project-specific illustrative code crossfades (`350ms`) on desktop/ultrawide hover and keyboard focus.
- One-time `IntersectionObserver` activation for the `// PERSONAL MANIFEST` footer and `EOF_` cursor.
- Optional lightweight `Inspect workspace` dialog (`components/dialogs/inspect-modal.tsx`) accessible from the `Cmd/Ctrl+K` command palette.

### Changed
- Styled subtle dark thin scrollbars across root and dialog containers so Windows browsers match the `#09090B` canvas.
- Widened `CodeBackdrop` right-edge fade so `// build, experiment, explore` remains cleanly legible at `1280px–1366px` laptop widths.
- Refined native `<dialog>` `@starting-style` transitions (`220ms`), coming-soon `[ RETURN TO INDEX ]` CTA, and Hot Slice description copy.

## [0.2.0] - 2026-12-17

### Changed
- Adopted the **Terminal Editorial** design system with centralized semantic color tokens, restrained responsive `Instrument Serif` identity typography, `Inter` editorial prose, and `JetBrains Mono` technical metadata.
- Upgraded framework baseline to Next.js 16 with aligned ESLint 9 flat config and Bun package management.
- Redesigned primary navigation to `INDEX · EMAIL · TELEGRAM · X` backed by a centralized availability model.
- Redesigned workspace section around `$ ls ./workspace` (`selected-work/`, `experiments/`, `field-notes/`) with direct one-click access to all 5 verified interactive experiments.
- Replaced the telemetry footer with the `// PERSONAL MANIFEST` footer, verified build date, changelog viewer, persisted sound control, command palette trigger, and `EOF_` closing marker.
- Consolidated all modals into a single discriminated state rendered with native `<dialog>` (`showModal()`) for focus containment, `Escape` dismissal, and trigger-focus restoration.
- Refactored Web Audio engine to persist mute preference in `localStorage`, throttle rapid sounds, cap concurrent voices, and disconnect completed audio nodes.

### Added
- Original geometric AI brand symbol SVG and matching favicon (`app/icon.svg`) plus generated Open Graph image (`app/opengraph-image.tsx`), `robots.ts`, and `sitemap.ts`.
- Subtle, accessible decorative source-code background layer for desktop and ultrawide negative space.
- Shared `// INITIALIZATION PENDING` placeholder architecture for unavailable external profiles, project links, and unfinished experiments (`Magnetic Dock`, `Sonic Scrubber`, `Dial-a-Shader`).
- Persistent repository documentation (`AGENTS.md`, `docs/DESIGN_DIRECTIVE.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/IMPLEMENTATION_STATUS.md`).
- Unit tests and Playwright end-to-end regression suite across responsive viewports.

### Removed
- Non-persistent AMA modal and fake submission state.
- Third-party-inspired signature SVG, floating bird icon, decorative underlines, clouded leopard mascot from main composition, and fabricated telemetry data.
- 11 unused template dependencies (`@google/genai`, `@hookform/resolvers`, `autoprefixer`, `class-variance-authority`, `clsx`, `lucide-react`, `motion`, `tailwind-merge`, `@tailwindcss/typography`, `firebase-tools`, `tw-animate-css`) and leftover AI Studio starter files.

## [0.1.0] - 2026-12-16

### Added
- Initial AI Studio / Codex portfolio prototype baseline (preserved in Git commit `12f9ab6`).
