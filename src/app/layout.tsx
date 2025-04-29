import type {Metadata} from 'next';
import { Geist, Geist_Mono } from 'next/font/google'; // Changed to Geist
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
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
          geistSans.variable,
          geistMono.variable,
          'antialiased min-h-screen flex flex-col'
        )}
      >
        <Header />
        {/* Removed flex-grow from main to allow Hero to take full screen */}
        <main>
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
