import { SITE_CONFIG } from '@/lib/site-config';

export function CodeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-6 z-0 hidden select-none items-start justify-end pt-28 lg:flex xl:right-12 xl:pt-32 2xl:right-16"
    >
      <div
        className="font-mono text-[12px] leading-[1.9] text-[#A6B8A0]/[0.11] xl:text-[13px] xl:text-[#A6B8A0]/[0.13]"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 96%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 96%, transparent 100%)',
        }}
      >
        <ol className="space-y-0.5">
          {SITE_CONFIG.decorativeCodeLines.map((line, idx) => (
            <li key={idx} className="flex items-baseline gap-4 whitespace-pre">
              <span className="w-5 text-right text-[#A1A1AA]/[0.16] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{line || ' '}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
