import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Briefcase } from 'lucide-react';

export function Header() {
  const navItems = [
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'Success Stories', href: '#stories' },
    { name: 'Recruiters', href: '#recruiters' },
    // { name: 'Contact', href: '#contact' }, // Example future link
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
           <Briefcase className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block text-primary">
            IIIT Pune Placements
          </span>
        </Link>
        {/* Removed flex-1 to allow the right section to push the button to the end */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        {/* This div now correctly pushes content to the right due to flex-1 */}
        <div className="flex flex-1 items-center justify-end space-x-4">
          {/* Placeholder for potential future elements like Auth */}
          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
            Recruiter Login
          </Button>
           {/* Mobile Menu */}
           <Sheet>
             <SheetTrigger asChild>
               <Button variant="ghost" size="icon" className="md:hidden">
                 <Menu className="h-5 w-5" />
                 <span className="sr-only">Toggle Menu</span>
               </Button>
             </SheetTrigger>
             <SheetContent side="right" className="w-[300px] sm:w-[400px]">
               <nav className="flex flex-col gap-4 mt-8">
                 {navItems.map((item) => (
                   <Link
                     key={item.name}
                     href={item.href}
                     className="block px-2 py-1 text-lg font-medium hover:text-primary"
                   >
                     {item.name}
                   </Link>
                 ))}
                 <Button variant="outline" className="mt-4">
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
