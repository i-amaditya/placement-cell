import Link from 'next/link';
import { Linkedin, Facebook, Twitter } from 'lucide-react'; // Import social media icons

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary text-secondary-foreground py-6 mt-auto">
      <div className="container text-center text-xs sm:text-sm px-4 sm:px-6 lg:px-8"> {/* Responsive padding and text size */}
        <p>&copy; {currentYear} Indian Institute of Information Technology, Pune. All rights reserved.</p>

        {/* Social Media Links */}
        <div className="flex justify-center space-x-4 mt-4 mb-2">
          <Link href="https://www.linkedin.com/company/cdcrciiitp/" aria-label="IIIT Pune LinkedIn" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link href="https://www.facebook.com/iiitpune" aria-label="IIIT Pune Facebook" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Facebook className="h-5 w-5" />
          </Link>
          <Link href="https://x.com/IIIT_Pune" aria-label="IIIT Pune Twitter" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Twitter className="h-5 w-5" /> {/* Using Twitter icon for X/Twitter */}
          </Link>
          {/* Add other social media links as needed */}
        </div>

        {/* Policy Links */}
        <div className="mt-2 flex flex-col sm:flex-row justify-center items-center space-y-1 sm:space-y-0 sm:space-x-4">
          <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
