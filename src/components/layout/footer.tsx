import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary text-secondary-foreground py-6 mt-auto">
      <div className="container text-center text-sm">
        <p>&copy; {currentYear} Indian Institute of Information Technology, Pune. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
