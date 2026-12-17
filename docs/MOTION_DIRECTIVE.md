# Motion Directive — Quiet Intelligence

Permanent source of truth for motion design, SVG animation, interaction choreography, accessibility, and performance engineering for **Mister Oinam**.

> **Alive when touched. Calm when untouched.**

---

## 1. Philosophy — Quiet Intelligence

Mister Oinam balances **80% visual stillness** with **20% purposeful motion**. When untouched, the interface rests in calm editorial silence with zero continuous JavaScript animation loops. When explored by pointer, keyboard, or touch, precise micro-interactions reveal structure, geometry, and technical craftsmanship.

Every animation must serve at least one purpose:
1. Communicate interaction state.
2. Reveal contextual information.
3. Reinforce original visual identity.
4. Improve spatial understanding.
5. Demonstrate creative engineering.

---

## 2. Technology Stack & Responsibilities

| Layer | Responsibility |
| --- | --- |
| CSS | Hover/focus color transitions, native `<dialog>` `@starting-style` reveals, dark scrollbars, static layout rules |
| Framer Motion | Coordinated choreography, Steam Reveal state transitions, neural SVG path reveals, contextual preview/code crossfades |
| SVG | Consistent 24×24 navigation symbols, 8-node AI lattice, lightweight contextual project previews |
| Intersection Observer | One-time Personal Manifest footer activation |
| Web Audio | Optional muted-by-default tactile feedback (explicit clicks/confirmations only; never auto-played on entry or repetitive hovers) |
| GSAP / Canvas / WebGL | Not installed; deferred unless a concrete future requirement justifies the bundle cost |

---

## 3. Centralized Motion Tokens (`lib/motion-tokens.ts`)

### Durations

| Category | Token | Duration |
| --- | --- | ---: |
| Immediate feedback | `immediate` | `80ms` |
| Micro-interaction | `micro` | `150ms` |
| Standard transition | `standard` | `220ms` |
| Content reveal | `reveal` | `300ms` |
| Contextual crossfade | `crossfade` | `350ms` |
| Steam Reveal | `steamReveal` | `400ms` |
| Neural initialization | `neuralInit` | `450ms` |
| Footer activation | `footerActivation` | `500ms` |
| Complete entrance sequence | `entranceTotal` | `850ms` |

### Easing

- **Primary emergence:** `cubic-bezier(0.22, 1, 0.36, 1)` (`MOTION_EASE.primary`)
- **Controlled dissolution:** `cubic-bezier(0.4, 0, 1, 1)` (`MOTION_EASE.dissolve`)
- Avoid exaggerated spring bounce, cartoon overshoot, or elastic wobble on structural UI.

---

## 4. Signature Interaction — Steam Reveal (`INDEX · EMAIL · TELEGRAM · X`)

Four visually cohesive geometric SVG icons (`24×24` viewBox, `15px` display size, `~1.5px` optical stroke weight, `#A6B8A0` sage accent) emerge upward (`11px` rise, max `15px` total decorative travel on dissolve) from a reserved overhead track without shifting navigation text or hit targets.

| Item | Symbol | Emergence Detail |
| --- | --- | --- |
| **INDEX** | 3 aligned directory lines with compact index markers | Lines draw left-to-right in a tight 35ms stagger |
| **EMAIL** | Geometric envelope outline + top flap | Frame resolves first, followed by subtle flap crease reveal |
| **TELEGRAM** | Recognizable paper-plane mark | Rises with a subtle `-3deg` upward tilt before settling level |
| **X** | Recognizable X diagonal brand mark | Primary diagonal pair reveals progressively upward |

### States & Triggers (Owner Override — Ambient Loop)
- **Idle default (ambient loop):** All four icons automatically rise and dissolve in a calm, staggered continuous loop (`3.4s` cycle, `0.75s` phase offset per item: `INDEX` → `EMAIL` → `TELEGRAM` → `X`, peak idle opacity `0.86`, `11px` rise + `4px` gentle dissolution) so the Steam Reveal signature is immediately perceptible without requiring hover.
- **Desktop / Keyboard active hold:** Hovering or focusing a specific nav item smoothly settles its icon at full `opacity: 1`, `y: 0`, `scale: 1` for crisp legibility, then resumes the ambient loop on pointer leave/blur.
- **Visibility & Reduced Motion:** Loop pauses automatically when `document.hidden` is true, and disables completely under `prefers-reduced-motion: reduce` (rendering static `opacity: 0.72` / `1` icons with zero vertical movement).
- **Mobile / Touch:** Taps execute navigation immediately on the first tap—never gated behind a decorative reveal.
- **Layout Stability:** Icons live inside an `aria-hidden="true"`, `pointer-events-none` absolute overhead layer (`pt-4 sm:pt-5` reserved clearance) so zero CLS occurs.

---

## 5. Additional Choreographed Surfaces

1. **AI Brand Symbol — Ambient Neural Pulse Loop (`3.6s`, Owner Override ADR-011):** Core node, internal pathways, outer hexagonal lattice, and 6 peripheral constellation nodes pulse gently in a continuous staggered wave (`3.6s` cycle). Pauses automatically when `document.hidden` is true, renders statically under `prefers-reduced-motion: reduce`, and keeps the favicon static.
2. **Coordinated Non-Blocking Hero Entrance (`0–850ms`):** Server-rendered identity and biography are immediately visible (`opacity` never starts at `0` hiding critical text from SSR/LCP); subtle `4px` refinement and staged decorative cues complete within `900ms`.
3. **Reactive Workspace Previews & Context-Aware Code Backdrop (`300–350ms`):** On viewports with ample desktop/ultrawide negative space (`lg:`+ and fine hover/keyboard focus), hovering or focusing any project row crossfades the right-side illustrative code snippet to project-specific code with 1–2 sage-highlighted lines and reveals a lightweight geometric SVG preview aligned with that experiment's real behavior (or an honest `// INITIALIZATION PENDING` wireframe for the 3 deferred experiments).
4. **Dialogs & Command Palette (`180–240ms`):** Native `<dialog>` (`showModal()`) with restrained opacity + `6px` / `0.985 → 1` reveal, immediate keyboard focus, zero per-keystroke list re-animation, and deterministic cleanup.
5. **Personal Manifest Footer (`500ms`, once):** One-time `IntersectionObserver` triggers a quiet `// PERSONAL MANIFEST` prefix activation and single `EOF_` cursor blink, then resolves permanently static. Manifesto prose is always visible prior to intersection.

---

## 6. Responsive Motion Policy

- **320×568 & 390×844 (Mobile):** Lightweight Steam Reveal on first session visit, compact neural init, immediate touch navigation, zero background code or contextual preview panel.
- **768×1024 (Tablet):** Moderate motion density, clean single editorial column without crowding.
- **1366×768 (Laptop):** Restrained spacing, compact Steam Reveal, contextual preview + code constrained strictly to right negative space with zero overlap.
- **1920×1080 & 3440×1440 (Desktop / Ultrawide):** Full Quiet Intelligence choreography with generous separation between editorial content and reactive preview/code column.

---

## 7. Accessibility & Reduced Motion (`prefers-reduced-motion`)

- Wrapped in `<MotionConfig reducedMotion="user">` and synced via `useReducedMotion()`.
- When reduced motion is active:
  - AI symbol renders immediately in final static geometry.
  - Initial Steam Reveal stagger is skipped; hover/focus icons switch cleanly with opacity only (no upward translation).
  - Hero entrance, project previews, code swaps, and dialogs use instant/opacity-only states with zero spatial motion.
  - Footer `EOF_` cursor never blinks.
- All decorative SVGs and code backdrops carry `aria-hidden="true"` and `pointer-events-none`.

---

## 8. Lifecycle & Performance Budgets

- Animate GPU-composited `transform` and `opacity` (plus selective short SVG `pathLength` reveals).
- Zero permanent `will-change`, zero continuous `requestAnimationFrame` loops while idle, zero global pointer-move React rerenders.
- Cancel all timers (`useTimeout`), disconnect `IntersectionObserver` after first trigger, and guard `document.hidden` visibility state so hidden tabs do not run decorative entrance sequences.
- Target budgets: `CLS <= 0.1` (0 animation-induced shift), `INP <= 200ms`, `LCP <= 2.5s`, zero idle JS animation loops.

---

## 9. Prohibited Patterns

Matrix rain, full-screen loaders, scroll hijacking, custom cursors, constant logo rotation, continuous floating/bouncing icons, literal smoke/particle effects, neon glow, excessive blur, repetitive typewriter effects, oversized animated headlines, or layout-shifting hovers.

---

## 10. Project I — Autonomous Dot Delivery (V4.0)

**Creative Direction:** Ambient Autonomy × Quiet Intelligence  
**Motto:** *Invisible when idle. Intelligent when active. Precise by design.*

### Micro-Drone Design (`components/identity/autonomous-drone.tsx`)
- Ultra-minimal 5-primitive geometric vector SVG (`24×14` viewBox, `18px` desktop / `14px` compact mobile, `0.95–1.0px` stroke, `#A6B8A0` primary sage chassis + thruster fins, `#A1A1AA` outriggers, `#F4F4F5` miniature optical core).
- Zero robotic arms, claws, wires, propellers, smoke, trails, shadows, or automatic audio.
- Completely unmounted/invisible when `DOCKED`.

### Concealed Docking Station (`components/identity/ai-brand-symbol.tsx`)
- Uses a canvas-matched `#09090B` hexagonal occlusion polygon directly behind the 8-node lattice strokes inside the `z-20` neural logo button.
- The `z-10` flight layer passes physically behind the `z-20` logo without any visible rectangular patch, creating continuous spatial departure from and return to the lower-right lattice perimeter.

### Typographic Dot Precision (`lib/drone-config.ts`, `hooks/use-flight-geometry.ts`)
- Preserves literal semantic `<h1>Core Oinam</h1>` typography, kerning, width, text selection, and assistive technology output.
- Empirically calibrated against Chromium `Instrument Serif` rasterization (`dotCenterXRatio = 0.49`, `dotCenterYRatio = 0.145`, `dotDiameterRatio = 0.107`).
- Visual dot mask (`#09090B`, `maskTopRatio = 0.02`, `maskHeightRatio = 0.24`) mounts strictly during delivery detachment (`PREPARING` → `DELIVERING`) and unmounts immediately upon landing or cancellation—guaranteeing zero missing or duplicate dots.

### Mission State Machine & Triggers (`hooks/use-drone-mission.ts`)
- States: `DOCKED` → `PREPARING` → `EMERGING` → `OUTBOUND` → `HOVERING` → `DELIVERING` / `INSPECTING` → `RETURNING` → `DOCKING` → `DOCKED`.
- Driven via `requestAnimationFrame` direct DOM transforms (`translate3d` + `rotate` + `scale` + `opacity`) on refs for zero per-frame React re-renders.
- **Timings:** Delivery `1900ms` (with `750ms` initial delay); ambient inspection `1460ms`. Distinct cubic Bézier outbound and return curves with clamped `±5.5°` directional tilt and `easeInQuad` vertical payload release.
- **Activations:**
  1. Initial arrival & browser refresh (`initial-delivery`, once per document load).
  2. Neural logo click, tap, or keyboard activation (`user-delivery`, `aria-label="Replay autonomous assembly animation"`, overlapping clicks ignored).
  3. One-time ambient maintenance inspection (`ambient-inspection`, after `35s` continuous idle, inspects completed `i` without hiding the dot).
- **Interruption Rules:** Automatically cancels and restores the complete heading on open dialog, hidden tab, hero leaving viewport, scroll/typing during automatic missions, viewport resize mid-flight, or `prefers-reduced-motion: reduce`.

---

## 11. Terminal Intelligence Lab V5.0 (Experiment Environment)

Complementing homepage **Terminal Editorial** stillness, opened experiment dialogs transition into the **Terminal Intelligence Lab** environment (`#0D0E10` stage, `#111113` inspector, `JetBrains Mono` throughout):

- **Library Ownership Boundary:** Framer Motion handles modal entrances and crisp `layoutId` tab indicators. **GSAP 3.15+ (`DrawSVGPlugin`, `MotionPathPlugin`, `@gsap/react`)** is lazy-loaded strictly inside the dynamically imported experiment modules (`lib/lab/gsap-setup.ts`), never shipped in the homepage initial chunk.
- **Canonical Clock Sync:** `hooks/use-simulation-player.ts` drives packet coordinates via direct `MotionPathPlugin` tween `.progress()` inside `requestAnimationFrame` subscribers so scrubber rewinds, pauses, and steps stay 100% deterministic with zero per-frame React state churn.
- **Semantic State Palette (subordinate to `#09090B` / `#F4F4F5`):**
  - `Idle`: `#A1A1AA` (`○`)
  - `Executing / Queued`: `#91B8D6` (`●` / `◌`)
  - `Complete`: `#A6B8A0` (`✓`)
  - `Warning / Stalled / Conflict`: `#E6B16C` (`▲`)
  - `Resolving / Waiting`: `#C2AEDC` (`◆` / `◷`)
  - `Failed`: `#E58A8A` (`✕`)
- **Hidden-Tab & Reduced Motion:** `document.visibilitychange` automatically pauses active playback when the tab hides, and `prefers-reduced-motion: reduce` disables DrawSVG/packet motion and resolves scenarios immediately.


