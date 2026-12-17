# Changelog

All notable changes to the **Mister Oinam** personal digital workspace are documented in this file.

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
