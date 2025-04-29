import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Briefcase } from 'lucide-react';
import { SettingsButton } from '@/components/settings-button'; // Import the SettingsButton

export function Header() {
  const navItems = [
    { name: 'Overview', href: '#overview'},
    { name: 'Mission & Vision', href: '#mission-vision'},
    { name: 'Placement Statistics', href: '#dashboard' }, // Renamed from Dashboard
    { name: 'Success Stories', href: '#stories' },
    { name: 'Recruiters', href: '#recruiters' },
    { name: 'Important Links', href: '#important-links' }, // Added Important Links
    { name: 'Contact', href: '#contact' }, // Added Contact
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4 sm:px-6 lg:px-8"> {/* Added responsive padding */}
        <Link href="/" className="mr-4 flex items-center space-x-2"> {/* Reduced margin-right */}
           <Briefcase className="h-6 w-6 text-primary shrink-0" /> {/* Added shrink-0 */}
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
                     className="block px-2 py-1 text-base font-medium hover:text-primary" // Adjusted text size
                   >
                     {item.name}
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
