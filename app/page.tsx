import { AiBrandSymbol } from '@/components/identity/ai-brand-symbol';
import { CodeBackdrop } from '@/components/identity/code-backdrop';
import { PortfolioShell } from '@/components/shared/portfolio-shell';
import { SITE_CONFIG } from '@/lib/site-config';

export default function HomePage() {
  const heroIdentity = (
    <header className="space-y-5">
      <div className="flex items-center gap-3">
        <AiBrandSymbol className="h-7 w-7 shrink-0 text-[#A6B8A0]" />
        <p className="font-mono text-[12px] tracking-[0.06em] text-[#A1A1AA] sm:text-[13px]">
          {SITE_CONFIG.workspacePath}
        </p>
      </div>

      <div className="space-y-2.5">
        <h1
          className="font-serif font-normal leading-[1.08] tracking-[-0.01em] text-[#F4F4F5]"
          style={{ fontSize: 'var(--text-identity)' }}
        >
          {SITE_CONFIG.name}
        </h1>

        <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#A6B8A0] sm:text-[12px]">
          {SITE_CONFIG.descriptor}
        </p>
      </div>

      <p className="max-w-[50ch] font-sans text-[15px] leading-[1.68] text-[#D4D4D8] sm:text-[16px] lg:text-[16.5px]">
        {SITE_CONFIG.bio}
      </p>
    </header>
  );

  return (
    <div className="relative min-h-dvh w-full bg-[#09090B]">
      <div className="relative mx-auto min-h-dvh w-full max-w-[1440px]">
        <CodeBackdrop />

        <main className="relative z-10 w-full px-4 py-9 min-[380px]:px-6 sm:py-12 md:pl-[9vw] md:pr-8 lg:py-12 lg:pl-[7vw] xl:py-16 xl:pl-[9vw] 2xl:pl-[10vw]">
          <PortfolioShell heroIdentity={heroIdentity} />
        </main>
      </div>
    </div>
  );
}
