import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

// These are objects containing font information, including the CSS variable name.
// They are not functions to be called.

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
          GeistSans.variable, // Apply Geist Sans variable directly
          GeistMono.variable,  // Apply Geist Mono variable directly
          'antialiased min-h-screen flex flex-col font-sans' // font-sans will use --font-geist-sans
        )}
      >
        <Header />
        <main className="flex-grow"> {/* Ensure main content area can grow */}
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
