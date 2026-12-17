'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { ExperimentDemoProps } from '@/components/experiments/experiment-stage';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { useSimulationPlayer } from '@/hooks/use-simulation-player';
import { useTimeout } from '@/hooks/use-timeout';
import { copyTextToClipboard } from '@/lib/clipboard';
import { gsap, MotionPathPlugin, useGSAP } from '@/lib/lab/gsap-setup';
import { LAB_STATE_META, LAB_TIMING } from '@/lib/lab/lab-tokens';
import {
  compileDirectives,
  DEFAULT_ENABLED_BY_SCENARIO,
  DIRECTIVE_SCENARIOS,
  LAYER_SPECS,
  type CompilerNodeId,
  type DirectiveScenarioId,
  type LayerId,
} from '@/lib/lab/directive-compiler';
import { LabShell } from '@/components/experiments/lab/lab-shell';
import { useSound } from '@/components/shared/sound-provider';

const LAYER_COORDS: Record<LayerId, { x: number; y: number; edgeId: string }> = {
  agents: { x: 114, y: 30, edgeId: 'bus-agents' },
  design: { x: 114, y: 85, edgeId: 'bus-design' },
  motion: { x: 114, y: 140, edgeId: 'bus-motion' },
  skills: { x: 114, y: 195, edgeId: 'bus-skills' },
  hooks: { x: 114, y: 250, edgeId: 'bus-hooks' },
};

const COMPILER_COORDS: Array<{
  id: CompilerNodeId;
  order: string;
  label: string;
  x: number;
  y: number;
}> = [
  { id: 'extract', order: '01', label: 'EXTRACT', x: 334, y: 140 },
  { id: 'resolve', order: '02', label: 'RESOLVE', x: 476, y: 140 },
  { id: 'emit', order: '03', label: 'CONTRACT', x: 616, y: 140 },
];

const PIPELINE_EDGES = [
  { id: 'pipe-extract-resolve', d: 'M 388 140 L 422 140' },
  { id: 'pipe-resolve-emit', d: 'M 530 140 L 562 140' },
] as const;

export default function MdDirectiveEngine({
  project,
  onClose,
}: ExperimentDemoProps) {
  const { triggerSound } = useSound();
  const reducedMotion = useReducedMotionSafe();
  const uid = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const packetRefs = useRef<Record<string, SVGGElement | null>>({});
  const packetTweensRef = useRef<Record<string, gsap.core.Tween>>({});

  const [scenarioId, setScenarioId] = useState<DirectiveScenarioId>('baseline');
  const [enabledByLayer, setEnabledByLayer] = useState<Record<LayerId, boolean>>(
    DEFAULT_ENABLED_BY_SCENARIO.baseline
  );
  const [inspectorTab, setInspectorTab] = useState<
    'contract' | 'conflicts' | 'diff'
  >('contract');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copyTimer = useTimeout();

  const scenario =
    DIRECTIVE_SCENARIOS.find((s) => s.id === scenarioId) ?? DIRECTIVE_SCENARIOS[0];

  const player = useSimulationPlayer({
    scenario,
    autoPlay: true,
    reducedMotion,
  });

  const { snapshot, subscribeFrame } = player;

  const compiled = useMemo(
    () => compileDirectives(enabledByLayer, scenarioId),
    [enabledByLayer, scenarioId]
  );

  const busEdges = useMemo(
    () =>
      LAYER_SPECS.map((layer) => {
        const c = LAYER_COORDS[layer.id];
        return {
          id: c.edgeId,
          layerId: layer.id,
          d: `M 214 ${c.y} C 248 ${c.y}, 244 140, 280 140`,
        };
      }),
    []
  );

  const allEdgeIds = useMemo(
    () => [...busEdges.map((e) => e.id), ...PIPELINE_EDGES.map((e) => e.id)],
    [busEdges]
  );

  // Assemble compiler SVG bus with DrawSVGPlugin & attach MotionPath packets
  useGSAP(
    () => {
      for (const key of Object.keys(packetTweensRef.current)) {
        packetTweensRef.current[key]?.kill();
      }
      packetTweensRef.current = {};

      if (!reducedMotion) {
        gsap.fromTo(
          '.md-bus-edge',
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: LAB_TIMING.graphAssemblySec,
            stagger: 0.04,
            ease: 'power2.out',
          }
        );
      } else {
        gsap.set('.md-bus-edge', { drawSVG: '100%' });
      }

      void MotionPathPlugin;
      for (const edgeId of allEdgeIds) {
        const pathEl = pathRefs.current[edgeId];
        const packetEl = packetRefs.current[edgeId];
        if (!pathEl || !packetEl) continue;

        const tween = gsap.to(packetEl, {
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
          duration: 1,
          ease: 'none',
          paused: true,
        });
        packetTweensRef.current[edgeId] = tween;
      }
    },
    { scope: stageRef, dependencies: [scenario.id, reducedMotion, allEdgeIds] }
  );

  useEffect(() => {
    return subscribeFrame(({ timeMs }) => {
      const durationMs = Math.max(1, scenario.durationMs);
      const activeByEdge = new Map<string, { progress: number; color: string }>();

      if (!reducedMotion && timeMs < durationMs) {
        for (const ev of scenario.events) {
          if (!ev.edgeId) continue;
          const evDur = Math.max(1, ev.durationMs);
          if (ev.atMs <= timeMs && timeMs < ev.atMs + evDur) {
            const p = Math.max(0, Math.min(1, (timeMs - ev.atMs) / evDur));
            const color = LAB_STATE_META[ev.resultingState].color;
            // On fan-in load step, pulse all enabled layer traces together
            if (ev.edgeId === 'bus-agents' || ev.edgeId === 'bus-skills') {
              for (const b of busEdges) {
                if (enabledByLayer[b.layerId]) {
                  activeByEdge.set(b.id, { progress: p, color });
                }
              }
            } else {
              activeByEdge.set(ev.edgeId, { progress: p, color });
            }
          }
        }
      }

      for (const edgeId of allEdgeIds) {
        const packetEl = packetRefs.current[edgeId];
        const tween = packetTweensRef.current[edgeId];
        if (!packetEl) continue;
        const active = activeByEdge.get(edgeId);
        if (active && tween) {
          tween.progress(active.progress);
          packetEl.style.opacity = '1';
          packetEl.style.color = active.color;
        } else {
          packetEl.style.opacity = '0';
        }
      }
    });
  }, [allEdgeIds, busEdges, enabledByLayer, reducedMotion, scenario, subscribeFrame]);

  const handleToggleLayer = (layerId: LayerId) => {
    triggerSound('toggle');
    setEnabledByLayer((prev) => ({
      ...prev,
      [layerId]: !prev[layerId],
    }));
  };

  const handleCopyContract = async () => {
    const ok = await copyTextToClipboard(compiled.compiledMarkdown);
    if (ok) {
      triggerSound('confirm');
      setCopyState('copied');
      copyTimer.schedule(() => setCopyState('idle'), 2000);
    } else {
      triggerSound('toggle');
      setCopyState('failed');
      copyTimer.schedule(() => setCopyState('idle'), 2600);
    }
  };

  const validationColor =
    compiled.validationState === 'warn'
      ? LAB_STATE_META.stalled.color
      : compiled.validationState === 'resolved'
        ? LAB_STATE_META.recovering.color
        : LAB_STATE_META.completed.color;

  const stage = (
    <div ref={stageRef} className="space-y-3">
      {/* Honest separated status counters */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
        <div className="flex flex-wrap items-center gap-3">
          <span data-testid="md-layers-included" className="text-[#F4F4F5]">
            LAYERS INCLUDED:{' '}
            <span className="text-[#A6B8A0] tabular-nums">
              {compiled.includedLayers.length}/{compiled.totalLayers}
            </span>
          </span>
          <span
            data-testid="md-validation-status"
            style={{ color: validationColor }}
          >
            SIMULATED CHECK: {compiled.validationLabel}
          </span>
        </div>
        <span className="text-[#A1A1AA]">{snapshot.state.activePhaseLabel}</span>
      </div>

      {/* Desktop Compiler Graph (680x280) */}
      <div className="relative hidden aspect-[680/280] w-full overflow-hidden border border-[#27272A] bg-[#09090B] md:block">
        <svg
          viewBox="0 0 680 280"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          <defs>
            <filter id={`${uid}-md-glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {busEdges.map((edge) => {
            const isOn = enabledByLayer[edge.layerId];
            const st = isOn
              ? snapshot.state.activeLayerStates[edge.layerId]
              : 'idle';
            const color = !isOn
              ? '#27272A'
              : st === 'idle'
                ? '#3F3F46'
                : LAB_STATE_META[st].color;

            return (
              <g key={edge.id}>
                <path
                  ref={(el) => {
                    pathRefs.current[edge.id] = el;
                  }}
                  d={edge.d}
                  fill="none"
                  stroke={color}
                  strokeWidth={isOn ? 1.35 : 1}
                  strokeOpacity={isOn ? 0.88 : 0.45}
                  strokeDasharray={!isOn ? '4 4' : undefined}
                  className="md-bus-edge transition-colors duration-200"
                />
                <g
                  ref={(el) => {
                    packetRefs.current[edge.id] = el;
                  }}
                  style={{ opacity: 0, color: '#91B8D6' }}
                  filter={`url(#${uid}-md-glow)`}
                >
                  <circle r="3.6" fill="currentColor" />
                </g>
              </g>
            );
          })}

          {PIPELINE_EDGES.map((edge) => {
            const color =
              compiled.validationState === 'warn'
                ? LAB_STATE_META.stalled.color
                : snapshot.state.compilerNodes.emit === 'completed'
                  ? LAB_STATE_META.completed.color
                  : snapshot.state.compilerNodes.resolve !== 'idle'
                    ? LAB_STATE_META[snapshot.state.compilerNodes.resolve].color
                    : '#27272A';

            return (
              <g key={edge.id}>
                <path
                  ref={(el) => {
                    pathRefs.current[edge.id] = el;
                  }}
                  d={edge.d}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.5}
                  className="md-bus-edge transition-colors duration-200"
                />
                <g
                  ref={(el) => {
                    packetRefs.current[edge.id] = el;
                  }}
                  style={{ opacity: 0, color: '#91B8D6' }}
                  filter={`url(#${uid}-md-glow)`}
                >
                  <circle r="3.8" fill="currentColor" />
                </g>
              </g>
            );
          })}
        </svg>

        {/* Left Bank: 5 Interactive Markdown Layer Plates */}
        {LAYER_SPECS.map((layer) => {
          const isOn = enabledByLayer[layer.id];
          const c = LAYER_COORDS[layer.id];
          const st = isOn ? snapshot.state.activeLayerStates[layer.id] : 'idle';
          const stMeta = LAB_STATE_META[st];

          return (
            <div
              key={layer.id}
              style={{
                left: `${(c.x / 680) * 100}%`,
                top: `${(c.y / 280) * 100}%`,
                borderColor: !isOn
                  ? '#27272A'
                  : st === 'idle'
                    ? '#3F3F46'
                    : stMeta.color,
              }}
              className={`absolute z-20 flex w-[198px] -translate-x-1/2 -translate-y-1/2 items-center justify-between gap-1.5 border px-2.5 py-2 transition-opacity ${
                isOn ? 'bg-[#111113]' : 'bg-[#09090B] opacity-55'
              }`}
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: isOn ? stMeta.color : '#27272A' }}
                className="absolute inset-y-0 left-0 w-[2px]"
              />
              <div className="min-w-0 pl-1">
                <p
                  className={`truncate text-[10px] font-medium ${
                    isOn ? 'text-[#F4F4F5]' : 'text-[#A1A1AA] line-through'
                  }`}
                >
                  {layer.order} {layer.file}
                </p>
                <p className="text-[8.5px] text-[#A1A1AA]">
                  R{layer.rank} · {layer.rules.length} rules
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                aria-label={`Toggle ${layer.file}`}
                onClick={() => handleToggleLayer(layer.id)}
                className={`relative flex h-4 w-7 shrink-0 cursor-pointer items-center border transition-colors ${
                  isOn
                    ? 'border-[#A6B8A0] bg-[#A6B8A0]/20'
                    : 'border-[#27272A] bg-[#09090B]'
                }`}
              >
                <span
                  className={`block h-2.5 w-2.5 transition-all ${
                    isOn ? 'ml-auto mr-[2px] bg-[#A6B8A0]' : 'ml-[2px] bg-[#A1A1AA]'
                  }`}
                />
              </button>
            </div>
          );
        })}

        {/* Right Bank: 3 Compiler Stage Nodes */}
        {COMPILER_COORDS.map((node) => {
          const st = snapshot.state.compilerNodes[node.id];
          const stMeta = LAB_STATE_META[st];
          return (
            <div
              key={node.id}
              data-testid={`compiler-node-${node.id}`}
              data-node-state={st}
              style={{
                left: `${(node.x / 680) * 100}%`,
                top: `${(node.y / 280) * 100}%`,
                borderColor: st === 'idle' ? '#27272A' : stMeta.color,
              }}
              className="absolute z-20 flex w-[108px] -translate-x-1/2 -translate-y-1/2 flex-col border bg-[#111113]"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: stMeta.color }}
                className="absolute inset-y-0 left-0 w-[2px]"
              />
              <div className="flex items-center justify-between px-2 pt-1.5 pb-1 pl-2.5 text-[10px]">
                <span className="font-medium text-[#F4F4F5]">{node.label}</span>
                <span style={{ color: stMeta.color }} aria-hidden="true">
                  {stMeta.symbol}
                </span>
              </div>
              <div className="border-t border-[#27272A] px-2 py-1 pl-2.5 text-[8.5px] uppercase text-[#A1A1AA]">
                {stMeta.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Compact Layer Stack (<md) */}
      <div className="space-y-1.5 md:hidden">
        {LAYER_SPECS.map((layer) => {
          const isOn = enabledByLayer[layer.id];
          return (
            <div
              key={layer.id}
              className="flex items-center justify-between border border-[#27272A] bg-[#111113] px-3 py-2 text-[10.5px]"
            >
              <span className={isOn ? 'text-[#F4F4F5]' : 'text-[#A1A1AA] line-through'}>
                {layer.order} {layer.file} (R{layer.rank})
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                aria-label={`Toggle ${layer.file}`}
                onClick={() => handleToggleLayer(layer.id)}
                className={`border px-2 py-0.5 text-[9.5px] ${
                  isOn
                    ? 'border-[#A6B8A0] text-[#A6B8A0]'
                    : 'border-[#27272A] text-[#A1A1AA]'
                }`}
              >
                {isOn ? 'ON' : 'OFF'}
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-[10px] text-[#A1A1AA]">
        Constrained local rule demonstration. Illustrates deterministic rank
        precedence on sample files rather than enforcing arbitrary instructions
        against live language models.
      </p>
    </div>
  );

  const inspector = (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-3">
        <div
          role="tablist"
          aria-label="Compiler output views"
          className="flex items-center gap-4 border-b border-[#27272A] pb-2 text-[10.5px] uppercase tracking-[0.08em]"
        >
          {(
            [
              { id: 'contract', label: 'CONTRACT' },
              {
                id: 'conflicts',
                label: `CONFLICTS (${compiled.conflicts.length + compiled.warnings.length})`,
              },
              { id: 'diff', label: 'DIFF' },
            ] as const
          ).map((tab) => {
            const active = inspectorTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  triggerSound('tick');
                  setInspectorTab(tab.id);
                }}
                className={`relative cursor-pointer pb-0.5 ${
                  active
                    ? 'text-[#A6B8A0]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {tab.label}
                {active ? (
                  <motion.span
                    layoutId={`md-inspector-tab-${uid}`}
                    transition={{
                      duration: reducedMotion ? 0 : LAB_TIMING.nodeFeedbackSec,
                    }}
                    className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#A6B8A0]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {inspectorTab === 'contract' ? (
          <div data-testid="md-contract-view" className="space-y-2">
            <p className="text-[10px] text-[#A1A1AA]">
              EFFECTIVE BOUND RULES ({compiled.resolvedRules.length})
            </p>
            <ul className="max-h-56 space-y-1.5 overflow-y-auto text-[10.5px]">
              {compiled.resolvedRules.map((rule) => (
                <li
                  key={rule.key}
                  className="border border-[#27272A] bg-[#09090B] px-2.5 py-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[#A6B8A0]">{rule.key}</span>
                    <span className="text-[9.5px] text-[#A1A1AA]">
                      {rule.source}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[#F4F4F5]">{rule.value}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : inspectorTab === 'conflicts' ? (
          <div data-testid="md-conflicts-view" className="space-y-2">
            {compiled.conflicts.length === 0 && compiled.warnings.length === 0 ? (
              <p className="text-[11px] text-[#A6B8A0]">
                ✓ Zero rule conflicts or unmet layer dependencies detected.
              </p>
            ) : null}

            {compiled.conflicts.map((conflict) => (
              <div
                key={conflict.key}
                className="space-y-1 border border-[#E6B16C]/60 bg-[#09090B] p-2.5 text-[10.5px]"
              >
                <div className="flex items-center justify-between text-[#E6B16C]">
                  <span>▲ {conflict.key}</span>
                  <span className="text-[#C2AEDC]">RESOLVED</span>
                </div>
                <p className="text-[#A1A1AA]">
                  Overridden ({conflict.overriddenLayer}):{' '}
                  <span className="line-through">{conflict.overriddenValue}</span>
                </p>
                <p className="text-[#A6B8A0]">
                  Winner ({conflict.winnerLayer}): {conflict.winnerValue}
                </p>
                <p className="text-[9.5px] text-[#D4D4D8]">
                  {conflict.precedenceRule}
                </p>
              </div>
            ))}

            {compiled.warnings.map((warn) => (
              <div
                key={`${warn.layerFile}-${warn.missingDependency}`}
                className="space-y-1 border border-[#E6B16C]/60 bg-[#09090B] p-2.5 text-[10.5px]"
              >
                <p className="text-[#E6B16C]">
                  ▲ DEPENDENCY GAP: {warn.missingDependency}
                </p>
                <p className="font-sans text-[11.5px] text-[#D4D4D8]">
                  {warn.detail}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <pre
            data-testid="md-diff-view"
            className="max-h-56 overflow-y-auto border border-[#27272A] bg-[#09090B] p-2.5 text-[10px] leading-[1.6]"
          >
            {compiled.diffLines.map((line, i) => (
              <div
                key={`${line.kind}-${i}`}
                className={
                  line.kind === 'remove'
                    ? 'text-[#E58A8A]'
                    : line.kind === 'add'
                      ? 'text-[#E6B16C]'
                      : 'text-[#A1A1AA]'
                }
              >
                <span>
                  {line.kind === 'remove' ? '- ' : line.kind === 'add' ? '+ ' : '  '}
                </span>
                {line.text}
              </div>
            ))}
          </pre>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#27272A] pt-3 text-[10.5px]">
        <button
          type="button"
          onClick={handleCopyContract}
          className="cursor-pointer text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
        >
          {copyState === 'copied'
            ? '[ CONTRACT COPIED ✓ ]'
            : copyState === 'failed'
              ? '[ CLIPBOARD UNAVAILABLE ]'
              : '[ COPY CONTRACT ]'}
        </button>

        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            setEnabledByLayer(DEFAULT_ENABLED_BY_SCENARIO[scenarioId]);
          }}
          className="cursor-pointer text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
        >
          RESTORE LAYERS
        </button>
      </div>
    </div>
  );

  return (
    <LabShell
      project={project}
      scenarios={DIRECTIVE_SCENARIOS}
      activeScenarioId={scenarioId}
      onSelectScenario={(id) => {
        const nextId = id as DirectiveScenarioId;
        setScenarioId(nextId);
        setEnabledByLayer(DEFAULT_ENABLED_BY_SCENARIO[nextId]);
        if (nextId === 'conflict') {
          setInspectorTab('conflicts');
        } else if (nextId === 'degraded') {
          setInspectorTab('diff');
        } else {
          setInspectorTab('contract');
        }
      }}
      scenario={scenario}
      player={player}
      stage={stage}
      inspector={inspector}
      onClose={onClose}
      reducedMotion={reducedMotion}
      stageMeta={`PRECEDENCE: 5-RANK COMPILER`}
    />
  );
}
