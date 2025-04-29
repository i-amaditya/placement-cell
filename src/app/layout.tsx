import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans'; // Import GeistSans from geist/font/sans
import { GeistMono } from 'geist/font/mono';   // Import GeistMono from geist/font/mono
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

const geistSans = GeistSans({
  variable: '--font-geist-sans',
  // subsets aren't needed for Geist fonts in this manner
});

const geistMono = GeistMono({
  variable: '--font-geist-mono',
  // subsets aren't needed for Geist fonts in this manner
});

export const metadata: Metadata = {
  title: 'IIIT Pune Placements Hub',
  description: 'Placement statistics, success stories, and recruiters at IIIT Pune.',
  icons: {
    // It's generally better to have a favicon, but per instructions, we avoid generating non-textual files.
    // icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          geistSans.variable, // Apply Geist Sans variable
          geistMono.variable,  // Apply Geist Mono variable
          'antialiased min-h-screen flex flex-col font-sans' // Use font-sans which will default to --font-geist-sans
        )}
      >
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
