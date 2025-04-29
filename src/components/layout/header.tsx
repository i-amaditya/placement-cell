import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { SettingsButton } from '@/components/settings-button'; // Import the SettingsButton
import Image from 'next/image'; // Import Image component

// Placeholder SVG for IIITP Logo
const IiitpLogoPlaceholder = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100" // Simple square viewBox
    className="h-8 w-8 text-primary" // Adjust size as needed
    fill="currentColor" // Use primary color
  >
    <title>IIIT Pune Logo Placeholder</title>
    {/* Simple shield shape */}
    <path d="M50 10 L10 30 L10 70 L50 90 L90 70 L90 30 Z" stroke="currentColor" strokeWidth="5" fill="none" />
    {/* Placeholder text */}
    <text x="50" y="55" fontSize="15" textAnchor="middle" fill="hsl(var(--primary-foreground))">IIITP</text>
  </svg>
);


export function Header() {
  const navItems = [
    { name: 'Home', href: '#hero'}, // Changed href to #hero or simply /
    // { name: 'Overview', href: '#overview'}, // Removed
    // { name: 'Mission & Vision', href: '#mission-vision'}, // Removed
    { name: 'Placement Statistics', href: '#dashboard' },
    { name: 'Our Recruiters', href: '#recruiters' }, // Renamed from Recruiters
    { name: 'Important Links', href: '#important-links' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4 sm:px-6 lg:px-8"> {/* Added responsive padding */}
        <Link href="/" className="mr-4 flex items-center space-x-2"> {/* Reduced margin-right */}
           {/* Replace Briefcase with IIITP Logo Placeholder */}
           {/* <Briefcase className="h-6 w-6 text-primary shrink-0" /> */}
           {/* If you have the logo file at public/logos/iiitp-logo.png */}
           {/* <Image src="/logos/iiitp-logo.png" alt="IIIT Pune Logo" width={32} height={32} className="h-8 w-8 shrink-0" /> */}
           <IiitpLogoPlaceholder /> {/* Using the placeholder SVG */}
          <span className="font-bold sm:inline-block text-primary text-sm sm:text-base whitespace-nowrap"> {/* Adjusted text size, added nowrap */}
            IIIT Pune Placements
          </span>
        </Link>
        {/* Main navigation */}
        <nav className="hidden lg:flex flex-1 items-center justify-center gap-4 lg:gap-6"> {/* Centered nav on large screens, adjusted gap */}
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-xs lg:text-sm font-medium text-muted-foreground transition-colors hover:text-primary whitespace-nowrap" // Added whitespace-nowrap and responsive text size
            >
              {item.name}
            </Link>
          ))}
        </nav>
        {/* Right-aligned section */}
        <div className="flex items-center justify-end space-x-2 sm:space-x-4 ml-auto"> {/* Adjusted space and added ml-auto */}
          <Button variant="outline" size="sm" className="hidden sm:inline-flex text-xs sm:text-sm"> {/* Responsive text size */}
            Recruiter Login
          </Button>
          <SettingsButton /> {/* Add the Settings Button */}
           {/* Mobile/Tablet Menu Trigger */}
           <Sheet>
             <SheetTrigger asChild>
               <Button variant="ghost" size="icon" className="lg:hidden"> {/* Hide on large screens */}
                 <Menu className="h-5 w-5" />
                 <span className="sr-only">Toggle Menu</span>
               </Button>
             </SheetTrigger>
             <SheetContent side="right" className="w-[240px] sm:w-[300px]"> {/* Adjusted width */}
               <nav className="flex flex-col gap-4 mt-8">
                 {navItems.map((item) => (
                   <Link
                     key={item.name}
                     href={item.href}
                     // Use SheetClose for smooth closing on navigation (optional)
                     // asChild
                     className="block px-2 py-1 text-base font-medium hover:text-primary" // Adjusted text size
                     // onClick={() => { /* Add logic to close sheet if not using SheetClose */ }}
                   >
                     {/* <SheetClose> */}
                       {item.name}
                     {/* </SheetClose> */}
                   </Link>
                 ))}
                 <Button variant="outline" className="mt-4 w-full"> {/* Made button full width */}
                    Recruiter Login
                 </Button>
               </nav>
             </SheetContent>
           </Sheet>
        </div>
      </div>
    </header>
  );
}
