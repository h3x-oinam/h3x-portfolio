'use client';

import { useMemo, useState } from 'react';
import { copyTextToClipboard } from '@/lib/clipboard';
import { useTimeout } from '@/hooks/use-timeout';
import { useSound } from '@/components/shared/sound-provider';

type MotifKind = 'lattice' | 'orbit' | 'prism';

const PRESETS = [
  'neural lattice hex',
  'orbital signal rings',
  'minimal prism grid',
] as const;

function resolveMotif(prompt: string): MotifKind {
  const lower = prompt.toLowerCase();
  if (lower.includes('orbit') || lower.includes('ring') || lower.includes('signal')) {
    return 'orbit';
  }
  if (lower.includes('prism') || lower.includes('grid') || lower.includes('cube')) {
    return 'prism';
  }
  return 'lattice';
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function buildSvgMarkup(prompt: string, nodes: number, density: number): {
  motif: MotifKind;
  elements: string;
  markup: string;
} {
  const motif = resolveMotif(prompt);
  const seed = hashSeed(prompt.trim() || 'coreoinam');
  const cx = 60;
  const cy = 60;
  const parts: string[] = [];

  if (motif === 'lattice') {
    const r = 36;
    const pts: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < nodes; i += 1) {
      const angle = (i * (360 / nodes) - 90 + (seed % 15)) * (Math.PI / 180);
      pts.push({
        x: Number((cx + r * Math.cos(angle)).toFixed(1)),
        y: Number((cy + r * Math.sin(angle)).toFixed(1)),
      });
    }
    const polygon = pts.map((p) => `${p.x},${p.y}`).join(' ');
    parts.push(
      `<polygon points="${polygon}" stroke="#A6B8A0" stroke-opacity="0.48" stroke-width="1.15" fill="none" />`
    );
    const step = Math.max(1, Math.min(nodes - 1, density));
    for (let i = 0; i < pts.length; i += 1) {
      const next = pts[(i + step) % pts.length];
      parts.push(
        `<line x1="${pts[i].x}" y1="${pts[i].y}" x2="${next.x}" y2="${next.y}" stroke="#A6B8A0" stroke-opacity="0.72" stroke-width="1" />`
      );
      parts.push(
        `<circle cx="${pts[i].x}" cy="${pts[i].y}" r="2.2" fill="#A6B8A0" />`
      );
    }
    parts.push(`<circle cx="${cx}" cy="${cy}" r="3" fill="#F4F4F5" />`);
  } else if (motif === 'orbit') {
    const rings = Math.max(2, Math.min(4, density + 1));
    for (let rIdx = 1; rIdx <= rings; rIdx += 1) {
      const rad = 12 + rIdx * 10;
      parts.push(
        `<circle cx="${cx}" cy="${cy}" r="${rad}" stroke="#A6B8A0" stroke-opacity="${(0.28 + rIdx * 0.14).toFixed(2)}" stroke-width="1" fill="none" />`
      );
    }
    for (let i = 0; i < nodes; i += 1) {
      const ringRad = 22 + (i % rings) * 10;
      const angle = ((i * 360) / nodes + (seed % 40)) * (Math.PI / 180);
      const x = Number((cx + ringRad * Math.cos(angle)).toFixed(1));
      const y = Number((cy + ringRad * Math.sin(angle)).toFixed(1));
      parts.push(
        `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#A1A1AA" stroke-opacity="0.35" stroke-width="0.9" />`
      );
      parts.push(`<circle cx="${x}" cy="${y}" r="2.3" fill="#A6B8A0" />`);
    }
    parts.push(`<circle cx="${cx}" cy="${cy}" r="3.2" fill="#F4F4F5" />`);
  } else {
    const span = 34;
    const layers = Math.max(2, Math.min(4, density + 1));
    for (let l = 0; l < layers; l += 1) {
      const size = span - l * 7;
      const offset = (l - 1) * 4;
      parts.push(
        `<rect x="${cx - size + offset}" y="${cy - size - offset}" width="${size * 2}" height="${size * 2}" stroke="#A6B8A0" stroke-opacity="${(0.35 + l * 0.18).toFixed(2)}" stroke-width="1.1" fill="none" />`
      );
    }
    for (let i = 0; i < Math.min(nodes, 6); i += 1) {
      const x = 32 + i * 11;
      const y = 32 + ((i * 19 + seed) % 56);
      parts.push(`<circle cx="${x}" cy="${y}" r="2" fill="#F4F4F5" />`);
    }
  }

  const elements = parts.join('\n  ');
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">\n  ${elements}\n</svg>`;
  return { motif, elements, markup };
}

export default function PromptSvgStudio() {
  const { triggerSound } = useSound();
  const [prompt, setPrompt] = useState<string>(PRESETS[0]);
  const [nodes, setNodes] = useState(6);
  const [density, setDensity] = useState(2);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle'
  );
  const resetTimer = useTimeout();

  const generated = useMemo(
    () => buildSvgMarkup(prompt, nodes, density),
    [prompt, nodes, density]
  );

  const handleCopySvg = async () => {
    const ok = await copyTextToClipboard(generated.markup);
    if (ok) {
      triggerSound('confirm');
      setCopyState('copied');
      resetTimer.schedule(() => setCopyState('idle'), 2000);
    } else {
      triggerSound('toggle');
      setCopyState('failed');
      resetTimer.schedule(() => setCopyState('idle'), 3000);
    }
  };

  return (
    <div className="space-y-4 py-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[140px_1fr]">
        <div className="flex flex-col items-center justify-center border border-[#27272A] bg-[#111113] p-3">
          <svg
            viewBox="0 0 120 120"
            fill="none"
            className="h-[112px] w-[112px]"
            role="img"
            aria-label={`Generated ${generated.motif} SVG mark`}
            dangerouslySetInnerHTML={{ __html: generated.elements }}
          />
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A6B8A0]">
            {generated.motif} · {nodes} nodes
          </span>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <label
              htmlFor="svg-prompt-input"
              className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#A1A1AA]"
            >
              PROMPT SEED
            </label>
            <input
              id="svg-prompt-input"
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. neural lattice, orbital signal, prism grid"
              className="w-full border border-[#27272A] bg-[#111113] px-2.5 py-1.5 font-mono text-[12px] text-[#F4F4F5] placeholder-[#A1A1AA] focus:border-[#A6B8A0] focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    triggerSound('tick');
                    setPrompt(preset);
                  }}
                  className={`cursor-pointer border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                    prompt === preset
                      ? 'border-[#A6B8A0] text-[#A6B8A0]'
                      : 'border-[#27272A] text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-[10.5px] text-[#A1A1AA]">
            <label className="space-y-1">
              <span className="flex justify-between">
                <span>NODES</span>
                <span className="text-[#F4F4F5] tabular-nums">{nodes}</span>
              </span>
              <input
                type="range"
                min={3}
                max={9}
                value={nodes}
                aria-label="Node count"
                onChange={(e) => setNodes(Number(e.target.value))}
                className="w-full accent-[#A6B8A0]"
              />
            </label>

            <label className="space-y-1">
              <span className="flex justify-between">
                <span>TOPOLOGY</span>
                <span className="text-[#F4F4F5] tabular-nums">{density}</span>
              </span>
              <input
                type="range"
                min={1}
                max={3}
                value={density}
                aria-label="Topology density"
                onChange={(e) => setDensity(Number(e.target.value))}
                className="w-full accent-[#A6B8A0]"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#27272A] pt-3 font-mono text-[11px]">
        <button
          type="button"
          onClick={handleCopySvg}
          className="cursor-pointer border border-[#A6B8A0]/70 px-2.5 py-1 uppercase tracking-[0.06em] text-[#A6B8A0] transition-colors hover:border-[#F4F4F5] hover:text-[#F4F4F5]"
        >
          {copyState === 'copied'
            ? 'SVG COPIED ✓'
            : copyState === 'failed'
              ? 'CLIPBOARD UNAVAILABLE'
              : 'COPY SVG'}
        </button>

        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            setPrompt(PRESETS[0]);
            setNodes(6);
            setDensity(2);
          }}
          className="cursor-pointer border-b border-[#27272A] uppercase text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#A6B8A0]"
        >
          RESET
        </button>
      </div>
    </div>
  );
}
