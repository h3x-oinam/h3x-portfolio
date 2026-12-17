'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTimeout } from '@/hooks/use-timeout';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { useSound } from '@/components/shared/sound-provider';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';

type IntentId = 'ui-craft' | 'db-audit' | 'motion-spec';
type StageIndex = 0 | 1 | 2 | 3;

interface RuntimeScenario {
  id: IntentId;
  command: string;
  prompt: string;
  skillFile: string;
  pluginBundle: string;
  mcpServer: string;
  mcpTool: string;
  tokensSaved: string;
  resultSummary: string;
  rpcPayload: string;
}

const STAGES = ['INTENT', 'SKILL.MD', 'MCP TOOL', 'VERIFIED'] as const;

const SCENARIOS: readonly RuntimeScenario[] = [
  {
    id: 'ui-craft',
    command: 'ui.craft',
    prompt: 'Refine modal components using semantic tokens and zero card bloat.',
    skillFile: 'skills/antislop-ui/SKILL.md',
    pluginBundle: 'plugin://modern-web-guidance',
    mcpServer: 'shadcn-registry (stdio)',
    mcpTool: 'search_items_in_registries',
    tokensSaved: '74% via lazy schema',
    resultSummary: 'Verified hairline geometry, WCAG 2.2 AA contrast >= 7.7:1.',
    rpcPayload:
      '{"jsonrpc":"2.0","method":"tools/call","params":{"name":"search_items_in_registries","arguments":{"query":"dialog hairline"}}}',
  },
  {
    id: 'db-audit',
    command: 'db.audit',
    prompt: 'Inspect Postgres RLS policies and slow query plans before deploy.',
    skillFile: 'skills/supabase-postgres-best-practices/SKILL.md',
    pluginBundle: 'plugin://supabase',
    mcpServer: 'supabase (http)',
    mcpTool: 'get_advisors',
    tokensSaved: '81% via progressive load',
    resultSummary: '0 missing RLS policies, 2 composite index recommendations.',
    rpcPayload:
      '{"jsonrpc":"2.0","method":"tools/call","params":{"name":"get_advisors","arguments":{"type":"security"}}}',
  },
  {
    id: 'motion-spec',
    command: 'motion.spec',
    prompt: 'Coordinate SVG path reveal with reduced-motion fallback.',
    skillFile: 'skills/modern-web-guidance/SKILL.md',
    pluginBundle: 'plugin://chrome-devtools',
    mcpServer: 'devtools-trace (stdio)',
    mcpTool: 'inspect_compositor_frames',
    tokensSaved: '68% via scoped skill',
    resultSummary: '0 layout shifts, compositor-only transform/opacity at 60 FPS.',
    rpcPayload:
      '{"jsonrpc":"2.0","method":"tools/call","params":{"name":"inspect_compositor_frames","arguments":{"reducedMotion":"check"}}}',
  },
];

export default function McpSkillRuntime() {
  const { triggerSound } = useSound();
  const reducedMotion = useReducedMotionSafe();
  const [scenarioId, setScenarioId] = useState<IntentId>('ui-craft');
  const [activeStage, setActiveStage] = useState<StageIndex>(3);
  const [showRpc, setShowRpc] = useState(false);
  const [isTracing, setIsTracing] = useState(false);
  const timer = useTimeout();

  const scenario = SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0];

  const runTrace = (targetId: IntentId) => {
    timer.cancel();
    setScenarioId(targetId);
    setIsTracing(true);
    setActiveStage(0);

    const stepDelay = reducedMotion ? 80 : 210;
    const advance = (stage: StageIndex) => {
      setActiveStage(stage);
      if (stage === 3) {
        triggerSound('confirm');
        setIsTracing(false);
        return;
      }
      timer.schedule(() => advance((stage + 1) as StageIndex), stepDelay);
    };

    timer.schedule(() => advance(1), stepDelay);
  };

  const progressFraction = activeStage / 3;

  return (
    <div className="space-y-5">
      {/* Minimal intent selector with gliding underline */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] pb-3 font-mono text-[11px]">
        <div
          role="group"
          aria-label="Select runtime intent"
          className="flex items-center gap-4"
        >
          {SCENARIOS.map((item) => {
            const active = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  triggerSound('tick');
                  runTrace(item.id);
                }}
                className={`relative cursor-pointer pb-1 tracking-[0.06em] transition-colors ${
                  active ? 'text-[#F4F4F5]' : 'text-[#A1A1AA] hover:text-[#D4D4D8]'
                }`}
              >
                {item.command}
                {active ? (
                  <motion.span
                    layoutId="runtime-intent-indicator"
                    transition={{
                      duration: reducedMotion ? 0 : MOTION_DURATION.standard,
                      ease: MOTION_EASE.primary,
                    }}
                    className="absolute inset-x-0 -bottom-[13px] h-[1.5px] bg-[#A6B8A0]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={isTracing}
          onClick={() => {
            triggerSound('pop');
            runTrace(scenarioId);
          }}
          className="cursor-pointer text-[#A6B8A0] transition-colors hover:text-[#F4F4F5] disabled:opacity-50"
        >
          {isTracing ? '[ RESOLVING... ]' : '[ REPLAY TRACE ]'}
        </button>
      </div>

      {/* Kinetic 4-stage horizontal rail — zero boxes */}
      <div className="py-2">
        <div className="relative flex items-center justify-between">
          {/* Base hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-[9px] h-px bg-[#27272A]"
          />
          {/* Animated active signal beam */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ scaleX: progressFraction }}
            transition={{
              duration: reducedMotion ? 0 : MOTION_DURATION.reveal,
              ease: MOTION_EASE.primary,
            }}
            style={{ transformOrigin: '0% 50%' }}
            className="absolute inset-x-4 top-[9px] h-[1.5px] bg-[#A6B8A0]"
          />

          {STAGES.map((label, idx) => {
            const stageIdx = idx as StageIndex;
            const reached = activeStage >= stageIdx;
            const current = activeStage === stageIdx;

            return (
              <button
                key={label}
                type="button"
                aria-pressed={current}
                onClick={() => {
                  timer.cancel();
                  setIsTracing(false);
                  triggerSound('tick');
                  setActiveStage(stageIdx);
                }}
                className="relative z-10 flex cursor-pointer flex-col items-center gap-2 font-mono focus-visible:outline-offset-4"
              >
                <span className="relative flex h-[18px] w-[18px] items-center justify-center bg-[#09090B]">
                  <span
                    className={`h-2.5 w-2.5 border transition-colors duration-200 ${
                      current
                        ? 'border-[#F4F4F5] bg-[#A6B8A0]'
                        : reached
                          ? 'border-[#A6B8A0] bg-[#A6B8A0]/30'
                          : 'border-[#27272A] bg-[#09090B]'
                    }`}
                  />
                </span>
                <span
                  className={`text-[10px] tracking-[0.09em] transition-colors ${
                    current
                      ? 'text-[#F4F4F5]'
                      : reached
                        ? 'text-[#A6B8A0]'
                        : 'text-[#A1A1AA]'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hairline key-value runtime readout — airy, editorial, scannable */}
      <AnimatePresence mode="wait">
        <motion.dl
          key={`${scenario.id}-${activeStage}`}
          data-testid="mcp-runtime-readout"
          initial={reducedMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
          transition={{
            duration: reducedMotion ? 0 : MOTION_DURATION.micro,
            ease: MOTION_EASE.primary,
          }}
          className="divide-y divide-[#27272A] border-t border-[#27272A] font-mono text-[11px]"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 py-2">
            <dt className="text-[#A1A1AA]">SKILL</dt>
            <dd className="text-[#F4F4F5]">{scenario.skillFile}</dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 py-2">
            <dt className="text-[#A1A1AA]">PLUGIN × MCP</dt>
            <dd className="text-[#A6B8A0]">
              {scenario.pluginBundle} · {scenario.mcpServer}
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 py-2">
            <dt className="text-[#A1A1AA]">TOOL / CONTEXT</dt>
            <dd className="text-[#D4D4D8]">
              {scenario.mcpTool} ({scenario.tokensSaved})
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 py-2">
            <dt className="text-[#A1A1AA]">OUTPUT</dt>
            <dd className="text-[#F4F4F5]">{scenario.resultSummary}</dd>
          </div>
        </motion.dl>
      </AnimatePresence>

      {/* Progressive disclosure JSON-RPC inspector */}
      <div className="space-y-2 border-t border-[#27272A] pt-3 font-mono text-[10.5px]">
        <div className="flex items-center justify-between">
          <span className="text-[#A1A1AA]">PROMPT: {scenario.prompt}</span>
          <button
            type="button"
            aria-expanded={showRpc}
            onClick={() => {
              triggerSound('tick');
              setShowRpc((prev) => !prev);
            }}
            className="shrink-0 cursor-pointer text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
          >
            {showRpc ? '[ HIDE RPC ]' : '[ JSON-RPC ]'}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showRpc ? (
            <motion.pre
              initial={reducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{
                duration: reducedMotion ? 0 : MOTION_DURATION.standard,
                ease: MOTION_EASE.primary,
              }}
              className="whitespace-pre-wrap break-all border-l border-[#A6B8A0] py-1 pl-3 text-[10.5px] leading-[1.6] text-[#D4D4D8]"
            >
              {scenario.rpcPayload}
            </motion.pre>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
