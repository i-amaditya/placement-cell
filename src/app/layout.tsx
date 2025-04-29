import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { SettingsProvider } from '@/context/settings-context';
import { BodyWrapper } from '@/components/layout/body-wrapper'; // Import the new client component

export const metadata: Metadata = {
  title: 'IIIT Pune Placements Hub',
  description: 'Placement statistics, success stories, and recruiters at IIIT Pune.',
  icons: {
    // icon: "/favicon.ico", // Avoid generating non-textual files per instructions
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
       {/* suppressHydrationWarning is recommended by next-themes */}
       <body
          className={cn(
            GeistSans.variable,
            GeistMono.variable,
            'antialiased min-h-screen flex flex-col font-sans' // Static classes remain here
          )}
        >
          <SettingsProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              {/* BodyWrapper now handles dynamic styles from context */}
              <BodyWrapper>
                <Header />
                <main className="flex-grow"> {/* Ensure main content area can grow */}
                  {children}
                </main>
                <Footer />
                <Toaster />
              </BodyWrapper>
            </ThemeProvider>
          </SettingsProvider>
       </body>
    </html>
  );
}
