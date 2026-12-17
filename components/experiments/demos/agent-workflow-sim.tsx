'use client';

import { useState } from 'react';
import { useTimeout } from '@/hooks/use-timeout';
import { useSound } from '@/components/shared/sound-provider';

type NodeId = 'intent' | 'planner' | 'executor' | 'verifier';
type NodeStatus = 'idle' | 'running' | 'passed' | 'retrying';

interface WorkflowNode {
  id: NodeId;
  label: string;
  role: string;
}

const NODES: readonly WorkflowNode[] = [
  { id: 'intent', label: '01 INTENT', role: 'Parse goal & constraints' },
  { id: 'planner', label: '02 PLANNER', role: 'Build ordered execution graph' },
  { id: 'executor', label: '03 EXECUTOR', role: 'Run deterministic tool steps' },
  { id: 'verifier', label: '04 VERIFIER', role: 'Assert build, types & tests' },
];

export default function AgentWorkflowSim() {
  const { triggerSound } = useSound();
  const [statuses, setStatuses] = useState<Record<NodeId, NodeStatus>>({
    intent: 'idle',
    planner: 'idle',
    executor: 'idle',
    verifier: 'idle',
  });
  const [injectFailure, setInjectFailure] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [trace, setTrace] = useState<string>('Ready. Run pipeline or toggle failure injection.');
  const stepTimer = useTimeout();

  const resetAll = () => {
    stepTimer.cancel();
    setIsRunning(false);
    setStatuses({
      intent: 'idle',
      planner: 'idle',
      executor: 'idle',
      verifier: 'idle',
    });
    setTrace('Ready. Run pipeline or toggle failure injection.');
  };

  const runSequence = () => {
    if (isRunning) return;
    triggerSound('pop');
    setIsRunning(true);

    const sequence: Array<{
      delayMs: number;
      next: Record<NodeId, NodeStatus>;
      log: string;
      done?: boolean;
    }> = injectFailure
      ? [
          {
            delayMs: 0,
            next: { intent: 'running', planner: 'idle', executor: 'idle', verifier: 'idle' },
            log: '[INTENT] Parsed scope and safety constraints.',
          },
          {
            delayMs: 320,
            next: { intent: 'passed', planner: 'running', executor: 'idle', verifier: 'idle' },
            log: '[PLANNER] Drafted 3-step implementation plan.',
          },
          {
            delayMs: 660,
            next: { intent: 'passed', planner: 'passed', executor: 'running', verifier: 'idle' },
            log: '[EXECUTOR] Applied code edits.',
          },
          {
            delayMs: 1020,
            next: { intent: 'passed', planner: 'passed', executor: 'passed', verifier: 'retrying' },
            log: '[VERIFIER] Check failed — routing recovery back to PLANNER.',
          },
          {
            delayMs: 1440,
            next: { intent: 'passed', planner: 'running', executor: 'idle', verifier: 'retrying' },
            log: '[PLANNER] Patched root cause on retry #1.',
          },
          {
            delayMs: 1800,
            next: { intent: 'passed', planner: 'passed', executor: 'running', verifier: 'idle' },
            log: '[EXECUTOR] Re-applied minimal fix.',
          },
          {
            delayMs: 2180,
            next: { intent: 'passed', planner: 'passed', executor: 'passed', verifier: 'passed' },
            log: '[VERIFIER] All checks passed after 1 autonomous retry.',
            done: true,
          },
        ]
      : [
          {
            delayMs: 0,
            next: { intent: 'running', planner: 'idle', executor: 'idle', verifier: 'idle' },
            log: '[INTENT] Parsed scope and safety constraints.',
          },
          {
            delayMs: 320,
            next: { intent: 'passed', planner: 'running', executor: 'idle', verifier: 'idle' },
            log: '[PLANNER] Drafted ordered execution plan.',
          },
          {
            delayMs: 660,
            next: { intent: 'passed', planner: 'passed', executor: 'running', verifier: 'idle' },
            log: '[EXECUTOR] Completed build & code updates.',
          },
          {
            delayMs: 1020,
            next: { intent: 'passed', planner: 'passed', executor: 'passed', verifier: 'passed' },
            log: '[VERIFIER] Typecheck, lint, and tests passed (0 retries).',
            done: true,
          },
        ];

    const runStep = (idx: number) => {
      const current = sequence[idx];
      if (!current) return;
      setStatuses(current.next);
      setTrace(current.log);
      if (current.done) {
        triggerSound('confirm');
        setIsRunning(false);
        return;
      }
      const nextStep = sequence[idx + 1];
      if (nextStep) {
        stepTimer.schedule(() => runStep(idx + 1), nextStep.delayMs - current.delayMs);
      }
    };

    runStep(0);
  };

  return (
    <div className="space-y-4 py-4">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {NODES.map((node) => {
          const st = statuses[node.id];
          return (
            <div
              key={node.id}
              data-node-status={st}
              className={`border px-3 py-2 font-mono transition-colors duration-150 ${
                st === 'running'
                  ? 'border-[#F4F4F5] bg-[#111113]'
                  : st === 'passed'
                    ? 'border-[#A6B8A0] bg-[#A6B8A0]/10'
                    : st === 'retrying'
                      ? 'border-[#D4D4D8] bg-[#111113]'
                      : 'border-[#27272A] bg-[#09090B]'
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#F4F4F5]">{node.label}</span>
                <span
                  className={
                    st === 'passed'
                      ? 'text-[#A6B8A0]'
                      : st === 'running'
                        ? 'text-[#F4F4F5]'
                        : 'text-[#A1A1AA]'
                  }
                >
                  {st.toUpperCase()}
                </span>
              </div>
              <p className="mt-1 font-sans text-[12px] text-[#A1A1AA]">
                {node.role}
              </p>
            </div>
          );
        })}
      </div>

      <p
        aria-live="polite"
        data-testid="agent-workflow-trace"
        className="border border-[#27272A] bg-[#111113] px-3 py-2 font-mono text-[11px] text-[#D4D4D8]"
      >
        {trace}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isRunning}
            onClick={runSequence}
            className="cursor-pointer border border-[#A6B8A0] px-2.5 py-1 uppercase tracking-[0.06em] text-[#A6B8A0] transition-colors hover:border-[#F4F4F5] hover:text-[#F4F4F5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? 'RUNNING...' : 'RUN PIPELINE'}
          </button>

          <button
            type="button"
            aria-pressed={injectFailure}
            disabled={isRunning}
            onClick={() => {
              triggerSound('tick');
              setInjectFailure((prev) => !prev);
            }}
            className={`cursor-pointer border px-2.5 py-1 uppercase tracking-[0.05em] transition-colors disabled:opacity-50 ${
              injectFailure
                ? 'border-[#F4F4F5] text-[#F4F4F5]'
                : 'border-[#27272A] text-[#A1A1AA] hover:text-[#F4F4F5]'
            }`}
          >
            RETRY EDGE CASE: {injectFailure ? 'ON' : 'OFF'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            resetAll();
          }}
          className="cursor-pointer border-b border-[#27272A] uppercase text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#A6B8A0]"
        >
          RESET
        </button>
      </div>
    </div>
  );
}
