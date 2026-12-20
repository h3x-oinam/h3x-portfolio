'use client';

import { useId } from 'react';
import { usePageVisible } from '@/hooks/use-page-visible';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import type { ExperimentId } from '@/lib/portfolio-data';

interface ExperimentGraphicProps {
  kind: ExperimentId;
  active?: boolean;
}

export function ExperimentGraphic({
  kind,
  active = false,
}: ExperimentGraphicProps) {
  const uid = useId();
  const reducedMotion = useReducedMotionSafe();
  const pageVisible = usePageVisible();
  const isHidden = !pageVisible;

  return (
    <span
      data-testid={`experiment-graphic-${kind}`}
      data-graphic-mode={reducedMotion ? 'reduced' : 'loop'}
      data-graphic-active={active ? 'true' : 'false'}
      data-anim-paused={isHidden ? 'true' : 'false'}
      aria-hidden="true"
      className="relative flex h-[44px] w-[48px] shrink-0 items-center justify-center min-[380px]:h-[50px] min-[380px]:w-[58px] sm:h-[58px] sm:w-[74px]"
    >
      {kind === 'swarm-orchestrator' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 70"
          focusable="false"
          className="h-full w-full overflow-visible"
        >
          {/* Faint orbital guide rings */}
          <circle
            cx="44"
            cy="35"
            r="23"
            fill="none"
            stroke="#A3AF9B"
            strokeOpacity="0.18"
            strokeWidth="0.85"
            strokeDasharray="2 3"
          />
          <circle
            cx="44"
            cy="35"
            r="13.5"
            fill="none"
            stroke="#A3AF9B"
            strokeOpacity="0.24"
            strokeWidth="0.85"
          />

          {/* Outer counter-clockwise / clockwise micro-agent swarm dots */}
          <g className="exp-origin-center exp-swarm-ring-outer">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const cx = Number((44 + 23 * Math.cos(rad)).toFixed(2));
              const cy = Number((35 + 23 * Math.sin(rad)).toFixed(2));
              return (
                <circle
                  key={deg}
                  cx={cx}
                  cy={cy}
                  r={idx % 2 === 0 ? 1.55 : 1.15}
                  fill="#A3AF9B"
                  className="exp-swarm-dot"
                  style={{ animationDelay: `${idx * -0.55}s` }}
                />
              );
            })}
          </g>

          {/* Inner agent ring */}
          <g className="exp-origin-center exp-swarm-ring-inner">
            {[24, 96, 168, 240, 312].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const cx = Number((44 + 13.5 * Math.cos(rad)).toFixed(2));
              const cy = Number((35 + 13.5 * Math.sin(rad)).toFixed(2));
              return (
                <circle
                  key={deg}
                  cx={cx}
                  cy={cy}
                  r="1.35"
                  fill="#C4C4C8"
                  fillOpacity="0.82"
                  className="exp-swarm-dot"
                  style={{ animationDelay: `${idx * -0.9}s` }}
                />
              );
            })}
          </g>

          {/* Coordinator radial link lattice */}
          <g stroke="#A3AF9B" strokeWidth="0.85" className="exp-active-accent">
            <line x1="44" y1="35" x2="44" y2="12" />
            <line x1="44" y1="35" x2="67" y2="35" />
            <line x1="44" y1="35" x2="44" y2="58" />
            <line x1="44" y1="35" x2="21" y2="35" />
          </g>

          {/* Coordinator core + halo */}
          <circle
            cx="44"
            cy="35"
            r="5.5"
            fill="none"
            stroke="#A3AF9B"
            strokeWidth="0.85"
            className="exp-active-accent"
          />
          <circle cx="44" cy="35" r="2.2" fill="#F0F0F0" />
        </svg>
      ) : kind === 'mcp-skill-runtime' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 70"
          focusable="false"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient
              id={`${uid}-radar-wedge`}
              x1="44"
              y1="10"
              x2="19"
              y2="35"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#A3AF9B" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#A3AF9B" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Static scope grid */}
          <g stroke="#A3AF9B" strokeOpacity="0.24" strokeWidth="1" fill="none">
            <circle cx="44" cy="35" r="25" vectorEffect="non-scaling-stroke" />
            <circle
              cx="44"
              cy="35"
              r="16.5"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="44" cy="35" r="8.2" vectorEffect="non-scaling-stroke" />
            <line x1="19" y1="35" x2="69" y2="35" strokeOpacity="0.16" />
            <line x1="44" y1="10" x2="44" y2="60" strokeOpacity="0.16" />
            <line
              x1="26.3"
              y1="17.3"
              x2="61.7"
              y2="52.7"
              strokeOpacity="0.12"
            />
            <line
              x1="61.7"
              y1="17.3"
              x2="26.3"
              y2="52.7"
              strokeOpacity="0.12"
            />
          </g>

          {/* Active scope lock ring */}
          <circle
            cx="44"
            cy="35"
            r="28.5"
            fill="none"
            stroke="#A3AF9B"
            strokeWidth="0.85"
            strokeDasharray="3 4"
            className="exp-active-accent"
          />

          {/* Origin point */}
          <circle cx="44" cy="35" r="1.65" fill="#F0F0F0" fillOpacity="0.85" />

          {/* Sweeping beam + sector fade */}
          <g className="exp-origin-center exp-radar-arm">
            <path
              d="M 44 35 L 44 10 A 25 25 0 0 0 19.8 28.5 Z"
              fill={`url(#${uid}-radar-wedge)`}
            />
            <line
              x1="44"
              y1="35"
              x2="44"
              y2="10"
              stroke="#A3AF9B"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeOpacity="0.92"
            />
          </g>

          {/* Staggered skill/tool radar blips synced to 6s sweep */}
          <circle
            cx="55.7"
            cy="23.3"
            r="1.7"
            fill="#A3AF9B"
            className="exp-self-center exp-radar-blip exp-radar-blip-primary"
            style={{ animationDelay: '0.75s' }}
          />
          <circle
            cx="60.2"
            cy="46.6"
            r="1.7"
            fill="#A3AF9B"
            className="exp-self-center exp-radar-blip"
            style={{ animationDelay: '2.15s' }}
          />
          <circle
            cx="32.3"
            cy="46.7"
            r="1.7"
            fill="#A3AF9B"
            className="exp-self-center exp-radar-blip"
            style={{ animationDelay: '3.75s' }}
          />
          <circle
            cx="31.8"
            cy="22.8"
            r="1.7"
            fill="#A3AF9B"
            className="exp-self-center exp-radar-blip"
            style={{ animationDelay: '5.15s' }}
          />
        </svg>
      ) : kind === 'obsidian-graph-memory' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 70"
          focusable="false"
          className="h-full w-full overflow-visible"
        >
          {/* Wikilink edges radiating from central Obsidian crystal hub */}
          <g
            fill="none"
            stroke="#A3AF9B"
            strokeWidth="0.85"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          >
            <line
              x1="44"
              y1="35"
              x2="23"
              y2="18"
              className="exp-graph-edge"
              style={{ animationDelay: '0s' }}
            />
            <line
              x1="44"
              y1="35"
              x2="65"
              y2="17"
              className="exp-graph-edge"
              style={{ animationDelay: '-1.1s' }}
            />
            <line
              x1="44"
              y1="35"
              x2="70"
              y2="37"
              className="exp-graph-edge"
              style={{ animationDelay: '-2.2s' }}
            />
            <line
              x1="44"
              y1="35"
              x2="61"
              y2="54"
              className="exp-graph-edge"
              style={{ animationDelay: '-3.3s' }}
            />
            <line
              x1="44"
              y1="35"
              x2="24"
              y2="52"
              className="exp-graph-edge"
              style={{ animationDelay: '-4.4s' }}
            />
            <line
              x1="44"
              y1="35"
              x2="18"
              y2="34"
              className="exp-graph-edge"
              style={{ animationDelay: '-5.5s' }}
            />
            <line
              x1="23"
              y1="18"
              x2="65"
              y2="17"
              strokeDasharray="2 3"
              strokeOpacity="0.28"
            />
            <line
              x1="70"
              y1="37"
              x2="61"
              y2="54"
              strokeDasharray="2 3"
              strokeOpacity="0.28"
            />
            <line
              x1="24"
              y1="52"
              x2="18"
              y2="34"
              strokeDasharray="2 3"
              strokeOpacity="0.28"
            />
          </g>

          {/* Outer knowledge-graph note nodes */}
          <circle
            cx="23"
            cy="18"
            r="2.1"
            fill="#A3AF9B"
            className="exp-self-center exp-graph-node"
            style={{ animationDelay: '0s' }}
          />
          <circle
            cx="65"
            cy="17"
            r="2.1"
            fill="#A3AF9B"
            className="exp-self-center exp-graph-node"
            style={{ animationDelay: '-1.1s' }}
          />
          <circle
            cx="70"
            cy="37"
            r="1.9"
            fill="#A3AF9B"
            className="exp-self-center exp-graph-node"
            style={{ animationDelay: '-2.2s' }}
          />
          <circle
            cx="61"
            cy="54"
            r="2.1"
            fill="#A3AF9B"
            className="exp-self-center exp-graph-node"
            style={{ animationDelay: '-3.3s' }}
          />
          <circle
            cx="24"
            cy="52"
            r="1.9"
            fill="#A3AF9B"
            className="exp-self-center exp-graph-node"
            style={{ animationDelay: '-4.4s' }}
          />
          <circle
            cx="18"
            cy="34"
            r="1.8"
            fill="#A3AF9B"
            className="exp-self-center exp-graph-node"
            style={{ animationDelay: '-5.5s' }}
          />

          {/* Central faceted Obsidian-inspired shard hub */}
          <g className="exp-origin-center exp-graph-core">
            <polygon
              points="44,21 53,29 50,45 41,49 35,38 37,27"
              fill="#0B0B0D"
              stroke="#A3AF9B"
              strokeWidth="1.2"
              strokeOpacity="0.88"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="44,21 43,35 50,45"
              fill="none"
              stroke="#A3AF9B"
              strokeWidth="0.85"
              strokeOpacity="0.58"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="37,27 43,35 53,29"
              fill="none"
              stroke="#A3AF9B"
              strokeWidth="0.85"
              strokeOpacity="0.45"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="43" cy="35" r="1.65" fill="#F0F0F0" />
          </g>
        </svg>
      ) : kind === 'attested-backup-pipeline' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 70"
          focusable="false"
          className="h-full w-full overflow-visible"
        >
          {/* Outer dashed Ed25519 attestation ring */}
          <circle
            cx="44"
            cy="35"
            r="26"
            fill="none"
            stroke="#A3AF9B"
            strokeOpacity="0.28"
            strokeWidth="0.85"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
            className="exp-origin-center exp-attest-ring"
          />

          {/* Zero-credential isolation anchor rails */}
          <g
            stroke="#A3AF9B"
            strokeWidth="0.85"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="exp-active-accent"
          >
            <line x1="12" y1="35" x2="21" y2="35" />
            <line x1="67" y1="35" x2="76" y2="35" />
            <circle cx="12" cy="35" r="1.4" fill="#A3AF9B" stroke="none" />
            <circle cx="76" cy="35" r="1.4" fill="#A3AF9B" stroke="none" />
          </g>

          {/* Three stacked encrypted offsite Restic snapshot layers */}
          <g
            fill="#0B0B0D"
            stroke="#A3AF9B"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          >
            <path
              d="M27 25 L44 17 L61 25 L44 33 Z"
              className="exp-attest-layer"
              style={{ animationDelay: '0s' }}
            />
            <path
              d="M27 35 L44 43 L61 35"
              fill="none"
              className="exp-attest-layer"
              style={{ animationDelay: '-1.6s' }}
            />
            <path
              d="M27 45 L44 53 L61 45"
              fill="none"
              className="exp-attest-layer"
              style={{ animationDelay: '-3.2s' }}
            />
          </g>

          {/* Central Ed25519 attestation seal */}
          <polygon
            points="44,25 53,30 53,40 44,45 35,40 35,30"
            fill="#0B0B0D"
            stroke="#A3AF9B"
            strokeWidth="1.2"
            strokeOpacity="0.92"
            vectorEffect="non-scaling-stroke"
            className="exp-origin-center exp-attest-seal"
          />

          {/* Verified attestation tick */}
          <polyline
            points="40,35.2 42.8,38 48.2,32.2"
            fill="none"
            stroke="#F0F0F0"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="exp-attest-tick"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 70"
          focusable="false"
          className="h-full w-full overflow-visible"
        >
          {/* Pulse Pair 1 (Concentric double hairline rings) */}
          <g className="exp-origin-center exp-ripple-ring exp-ripple-primary">
            <circle
              cx="44"
              cy="35"
              r="16.5"
              fill="none"
              stroke="#A3AF9B"
              strokeWidth="1"
              strokeOpacity="0.58"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx="44"
              cy="35"
              r="25"
              fill="none"
              stroke="#A3AF9B"
              strokeWidth="1.2"
              strokeOpacity="0.88"
              vectorEffect="non-scaling-stroke"
            />
          </g>

          {/* Pulse Pair 2 (Staggered half-cycle wave) */}
          <g
            className="exp-origin-center exp-ripple-ring exp-ripple-secondary"
            style={{ animationDelay: '-2.4s' }}
          >
            <circle
              cx="44"
              cy="35"
              r="16.5"
              fill="none"
              stroke="#A3AF9B"
              strokeWidth="1"
              strokeOpacity="0.58"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx="44"
              cy="35"
              r="25"
              fill="none"
              stroke="#A3AF9B"
              strokeWidth="1.2"
              strokeOpacity="0.88"
              vectorEffect="non-scaling-stroke"
            />
          </g>

          {/* Directive boundary bracket ticks */}
          <g
            fill="none"
            stroke="#A3AF9B"
            strokeWidth="1"
            strokeLinecap="square"
            className="exp-active-accent"
          >
            <path d="M18 14 H22.5 M18 14 V18.5" />
            <path d="M70 14 H65.5 M70 14 V18.5" />
            <path d="M18 56 H22.5 M18 56 V51.5" />
            <path d="M70 56 H65.5 M70 56 V51.5" />
          </g>

          {/* Central 5-dot '+' Directive Emitter with 9.6s mechanical quarter-turns */}
          <g className="exp-origin-center exp-emitter-core">
            <circle cx="44" cy="35" r="1.75" fill="#F0F0F0" />
            <circle
              cx="44"
              cy="29.5"
              r="1.5"
              fill="#A3AF9B"
              fillOpacity="0.62"
            />
            <circle
              cx="49.5"
              cy="35"
              r="1.5"
              fill="#A3AF9B"
              fillOpacity="0.62"
            />
            <circle
              cx="44"
              cy="40.5"
              r="1.5"
              fill="#A3AF9B"
              fillOpacity="0.62"
            />
            <circle
              cx="38.5"
              cy="35"
              r="1.5"
              fill="#A3AF9B"
              fillOpacity="0.62"
            />
          </g>
        </svg>
      )}
    </span>
  );
}
