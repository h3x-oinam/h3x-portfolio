import { PortfolioShell } from '@/components/portfolio-shell';
import { PROFILE } from '@/lib/portfolio-data';

export default function HomePage() {
  const headerIdentity = (
    <div className="min-w-0">
      <h1 className="flex flex-col">
        <span className="text-[22px] font-medium leading-[1.05] tracking-[-0.025em] text-[#F4F4F5] sm:text-[24px]">
          {PROFILE.firstName}
        </span>
        <span className="font-serif text-[26px] font-normal italic leading-[1.02] tracking-[-0.015em] text-[#F4F4F5] sm:text-[28px]">
          {PROFILE.lastName}
        </span>
      </h1>

      <div className="mt-3 font-mono text-[10px] uppercase leading-[1.6] tracking-[0.075em] text-[#A1A1AA] sm:text-[11px] sm:tracking-[0.12em]">
        {PROFILE.roles.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );

  return <PortfolioShell headerIdentity={headerIdentity} />;
}
