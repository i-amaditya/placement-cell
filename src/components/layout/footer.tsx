import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary text-secondary-foreground py-6 mt-auto">
      <div className="container text-center text-xs sm:text-sm px-4 sm:px-6 lg:px-8"> {/* Responsive padding and text size */}
        <p>&copy; {currentYear} Indian Institute of Information Technology, Pune. All rights reserved.</p>
        {/* Links stack vertically on small screens */}
        <div className="mt-2 flex flex-col sm:flex-row justify-center items-center space-y-1 sm:space-y-0 sm:space-x-4">
          <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
