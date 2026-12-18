import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 | H3X Oinam',
  description: 'Requested workspace route not found.',
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center px-6 py-16 md:pl-[9vw]">
      <section
        aria-labelledby="not-found-heading"
        className="w-full max-w-[52ch] space-y-5"
      >
        <p className="font-mono text-[13px] tracking-[0.04em] text-[#D4D4D8]">
          <span className="text-[#A6B8A0]" aria-hidden="true">
            ${' '}
          </span>
          ls ./route
        </p>
        <h1
          id="not-found-heading"
          className="font-serif text-[clamp(2.25rem,7vw,3rem)] leading-[1.08] text-[#F4F4F5]"
        >
          404: route not found
        </h1>
        <p className="font-sans text-[15px] leading-[1.65] text-[#D4D4D8]">
          Nothing lives at this path in the workspace.
        </p>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center border-b border-[#A6B8A0]/70 font-mono text-[12px] uppercase tracking-[0.08em] text-[#A6B8A0] transition-colors duration-150 hover:border-[#F4F4F5] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A6B8A0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090B]"
        >
          Return to index
        </Link>
      </section>
    </main>
  );
}
