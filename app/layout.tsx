import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mister Oinam — Developer, Builder & Maker',
  description:
    'Minimalist editorial developer portfolio for Mister Oinam — crafting AI web & mobile apps, interactive prototypes, and kinetic experiments from Manipur, India.',
  openGraph: {
    title: 'Mister Oinam — Developer, Builder & Maker',
    description:
      'Crafting web & mobile interfaces, prototypes, and playful experiments with AI tools. Hosted on Vercel.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mister Oinam — Developer, Builder & Maker',
    description:
      'Crafting web & mobile interfaces, prototypes, and playful experiments with AI tools. Hosted on Vercel.',
  },
};

export const viewport: Viewport = {
  themeColor: '#09090B',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-dvh bg-[#09090B] font-sans text-[#F4F4F5] antialiased"
      >
        {children}
      </body>
    </html>
  );
}
