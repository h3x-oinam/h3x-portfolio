'use client';

import Link from 'next/link';

export default function RouteError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="flex min-h-dvh items-center px-6 py-16 md:pl-[9vw]">
      <section
        role="alert"
        aria-labelledby="error-heading"
        className="w-full max-w-[52ch] border border-[#27272A] bg-[#111113] p-6 sm:p-8"
      >
        <p className="font-mono text-[12px] tracking-[0.08em] text-[#A6B8A0]">
          {'// RUNTIME FAULT'}
        </p>
        <h1
          id="error-heading"
          className="mt-3 font-serif text-[clamp(2rem,6vw,2.75rem)] leading-[1.1] text-[#F4F4F5]"
        >
          Something went wrong.
        </h1>
        <p className="mt-4 font-sans text-[15px] leading-[1.65] text-[#D4D4D8]">
          This part of the workspace failed to render. Try again, or return to
          the index.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.08em]">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-[44px] cursor-pointer items-center border border-[#A6B8A0]/70 px-4 text-[#A6B8A0] transition-colors duration-150 hover:border-[#F4F4F5] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A6B8A0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center px-2 text-[#D4D4D8] underline-offset-4 transition-colors duration-150 hover:text-[#A6B8A0] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A6B8A0]"
          >
            Return to index
          </Link>
        </div>
      </section>
    </main>
  );
}
