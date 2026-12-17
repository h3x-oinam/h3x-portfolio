'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { copyTextToClipboard } from '@/lib/clipboard';
import { useTimeout } from '@/hooks/use-timeout';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { useSound } from '@/components/shared/sound-provider';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';

interface DirectiveLayer {
  id: string;
  order: string;
  file: string;
  scope: string;
  rules: readonly string[];
}

const LAYERS: readonly DirectiveLayer[] = [
  {
    id: 'agents',
    order: '01',
    file: 'AGENTS.md',
    scope: 'Durable repo operating rules & verification gates',
    rules: ['static-first Server Components', 'single native <dialog> union'],
  },
  {
    id: 'design',
    order: '02',
    file: 'DESIGN_DIRECTIVE.md',
    scope: 'Terminal Editorial tokens, typography, WCAG 2.2 AA',
    rules: ['palette: #09090B / #A6B8A0', 'hairline geometry, zero SaaS bloat'],
  },
  {
    id: 'motion',
    order: '03',
    file: 'MOTION_DIRECTIVE.md',
    scope: 'Quiet Intelligence durations & reduced-motion guards',
    rules: ['ease: cubic-bezier(0.22,1,0.36,1)', 'SSR-safe reduced-motion parity'],
  },
  {
    id: 'skills',
    order: '04',
    file: 'SKILL.md + plugins',
    scope: 'Progressive domain expertise & MCP tool bindings',
    rules: ['lazy schema loading', 'namespaced plugin capabilities'],
  },
  {
    id: 'hooks',
    order: '05',
    file: 'hooks / checks',
    scope: 'Automated pre-ship verification pipeline',
    rules: ['typecheck + lint + unit + Playwright E2E'],
  },
];

export default function MdDirectiveEngine() {
  const { triggerSound } = useSound();
  const reducedMotion = useReducedMotionSafe();
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    agents: true,
    design: true,
    motion: true,
    skills: true,
    hooks: true,
  });
  const [focusedId, setFocusedId] = useState<string>('agents');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copyTimer = useTimeout();

  const activeLayers = useMemo(
    () => LAYERS.filter((layer) => enabled[layer.id]),
    [enabled]
  );

  const compiledManifest = useMemo(() => {
    const header = `# CORE OINAM COMPILED DIRECTIVE (${activeLayers.length}/${LAYERS.length} layers)`;
    const body = activeLayers
      .map((layer) => `## ${layer.order} ${layer.file}\n- ${layer.rules.join('\n- ')}`)
      .join('\n\n');
    return `${header}\n\n${body || '// No active layers selected.'}`;
  }, [activeLayers]);

  const focusedLayer = LAYERS.find((l) => l.id === focusedId) ?? LAYERS[0];
  const coverageRatio = activeLayers.length / LAYERS.length;

  const toggleLayer = (id: string) => {
    triggerSound('toggle');
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
    setFocusedId(id);
  };

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(compiledManifest);
    if (ok) {
      triggerSound('confirm');
      setCopyState('copied');
      copyTimer.schedule(() => setCopyState('idle'), 2000);
    } else {
      triggerSound('toggle');
      setCopyState('failed');
      copyTimer.schedule(() => setCopyState('idle'), 2800);
    }
  };

  return (
    <div className="space-y-4">
      {/* Precision coverage bar */}
      <div className="space-y-1.5 font-mono text-[10.5px]">
        <div className="flex items-center justify-between">
          <span className="uppercase tracking-[0.09em] text-[#A1A1AA]">
            COMPILED GUARDRAIL COVERAGE
          </span>
          <span
            data-testid="directive-layer-count"
            className="text-[#A6B8A0] tabular-nums"
          >
            {activeLayers.length}/{LAYERS.length} LAYERS ACTIVE
          </span>
        </div>
        <div className="h-[2px] w-full bg-[#27272A]">
          <motion.div
            initial={false}
            animate={{ scaleX: coverageRatio }}
            transition={{
              duration: reducedMotion ? 0 : MOTION_DURATION.standard,
              ease: MOTION_EASE.primary,
            }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[#A6B8A0]"
          />
        </div>
      </div>

      {/* Clean hairline stack — zero nested boxes */}
      <div className="divide-y divide-[#27272A] border-y border-[#27272A]">
        {LAYERS.map((layer) => {
          const isOn = Boolean(enabled[layer.id]);
          const isFocused = focusedId === layer.id;

          return (
            <div
              key={layer.id}
              onMouseEnter={() => setFocusedId(layer.id)}
              className={`flex items-center justify-between gap-3 py-2.5 transition-colors duration-150 ${
                isFocused ? 'bg-[#111113]/70' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setFocusedId(layer.id)}
                className="flex min-w-0 flex-1 cursor-pointer items-baseline gap-3 text-left font-mono"
              >
                <span className="text-[10px] text-[#A1A1AA] tabular-nums">
                  {layer.order}
                </span>
                <span
                  className={`truncate text-[12px] transition-colors ${
                    isOn ? 'text-[#F4F4F5]' : 'text-[#A1A1AA] line-through'
                  }`}
                >
                  {layer.file}
                </span>
                <span className="hidden truncate font-sans text-[12px] text-[#A1A1AA] sm:inline">
                  {layer.scope}
                </span>
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                aria-label={`Toggle ${layer.file}`}
                onClick={() => toggleLayer(layer.id)}
                className={`relative flex h-4 w-8 shrink-0 cursor-pointer items-center border transition-colors ${
                  isOn
                    ? 'border-[#A6B8A0] bg-[#A6B8A0]/20'
                    : 'border-[#27272A] bg-[#09090B]'
                }`}
              >
                <motion.span
                  layout={!reducedMotion}
                  transition={{
                    duration: reducedMotion ? 0 : MOTION_DURATION.micro,
                    ease: MOTION_EASE.primary,
                  }}
                  className={`block h-2.5 w-2.5 ${
                    isOn ? 'ml-auto mr-[2px] bg-[#A6B8A0]' : 'ml-[2px] bg-[#A1A1AA]'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Live rule inspector for hovered/selected layer */}
      <div
        data-testid="directive-compiled-preview"
        className="space-y-1.5 border-l border-[#A6B8A0] pl-3 font-mono text-[11px]"
      >
        <p className="text-[#F4F4F5]">
          {focusedLayer.file}{' '}
          <span className="text-[#A1A1AA]">
            ({enabled[focusedLayer.id] ? 'bound' : 'disabled'})
          </span>
        </p>
        <ul className="space-y-0.5 text-[#D4D4D8]">
          {focusedLayer.rules.map((rule) => (
            <li key={rule}>
              <span className="mr-2 text-[#A6B8A0]" aria-hidden="true">
                +
              </span>
              {rule}
            </li>
          ))}
        </ul>
      </div>

      {/* Minimal footer actions */}
      <div className="flex items-center justify-between pt-1 font-mono text-[11px]">
        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
        >
          {copyState === 'copied'
            ? '[ MANIFEST COPIED ✓ ]'
            : copyState === 'failed'
              ? '[ CLIPBOARD UNAVAILABLE ]'
              : '[ COPY MANIFEST ]'}
        </button>

        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            setEnabled({
              agents: true,
              design: true,
              motion: true,
              skills: true,
              hooks: true,
            });
            setFocusedId('agents');
          }}
          className="cursor-pointer text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
        >
          RESET
        </button>
      </div>
    </div>
  );
}
