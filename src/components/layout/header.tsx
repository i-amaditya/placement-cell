import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { SettingsButton } from '@/components/settings-button'; // Import the SettingsButton
import Image from 'next/image'; // Import Image component

// Placeholder SVG for IIITP Logo - No longer needed, replaced by Image
// const IiitpLogoPlaceholder = () => ( ... );


export function Header() {
  const navItems = [
    { name: 'Home', href: '#hero'}, // Changed href to #hero or simply /
    { name: 'Placement Statistics', href: '#dashboard' },
    { name: 'Our Recruiters', href: '#recruiters' }, // Renamed from Recruiters
    { name: 'Important Links', href: '#important-links' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4 sm:px-6 lg:px-8"> {/* Added responsive padding */}
        <Link href="/" className="mr-4 flex items-center space-x-2"> {/* Reduced margin-right */}
           {/* Replace placeholder with actual logo */}
           <Image
             src="https://scontent.fpnq9-1.fna.fbcdn.net/v/t39.30808-1/301138980_572104734613251_5693460100897116243_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=101&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=H-Bw6ymkSg4Q7kNvwGA3Ny9&_nc_oc=Adm34ln8ouCrNb7K2UKdBJ574fw46wOBwhPHGmslzix6i0hj_1V7Vh2OVr9OyiVFe5w&_nc_zt=24&_nc_ht=scontent.fpnq9-1.fna&_nc_gid=6pNSviZqcNuh2_tk68bL7w&oh=00_AfGT_sJuDok7Pgg9VysBOqa919pS0QcmawayW4klGOfFJw&oe=681653D9"
             alt="IIIT Pune Logo"
             width={32} // Adjust width as needed
             height={32} // Adjust height as needed
             className="h-8 w-8 shrink-0 rounded-full" // Added rounded-full for potentially better look
             unoptimized={false} // Allow optimization unless issues arise
           />
           {/* <IiitpLogoPlaceholder /> */} {/* Placeholder removed */}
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
