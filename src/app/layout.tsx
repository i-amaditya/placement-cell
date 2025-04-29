import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { SettingsProvider, useSettings } from '@/context/settings-context';

export const metadata: Metadata = {
  title: 'IIIT Pune Placements Hub',
  description: 'Placement statistics, success stories, and recruiters at IIIT Pune.',
  icons: {
    // icon: "/favicon.ico", // Avoid generating non-textual files per instructions
  },
};

// Inner component to access settings context for applying styles
function BodyStyling({ children }: { children: React.ReactNode }) {
  const { textSizeMultiplier, highlightLinks } = useSettings();

  return (
    <body
      className={cn(
        GeistSans.variable,
        GeistMono.variable,
        'antialiased min-h-screen flex flex-col font-sans'
      )}
      style={{ fontSize: `${textSizeMultiplier * 100}%` }} // Apply text size multiplier
      data-highlight-links={highlightLinks} // Apply link highlighting attribute
    >
      {children}
    </body>
  );
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
       {/* suppressHydrationWarning is recommended by next-themes */}
       <SettingsProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
           <BodyStyling>
              <Header />
              <main className="flex-grow"> {/* Ensure main content area can grow */}
                {children}
              </main>
              <Footer />
              <Toaster />
           </BodyStyling>
        </ThemeProvider>
      </SettingsProvider>
    </html>
  );
}
