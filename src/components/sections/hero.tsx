import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-secondary via-background to-background py-20 md:py-32">
       {/* Subtle background pattern or element if desired */}
       {/* <div className="absolute inset-0 opacity-5 bg-[url('/path/to/pattern.svg')]"></div> */}

      <div className="container relative z-10 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6">
          <span className="block xl:inline">Launch Your Career with</span>{' '}
          <span className="block text-primary xl:inline">IIIT Pune Placements</span>
        </h1>
        <p className="max-w-md mx-auto text-lg text-muted-foreground sm:text-xl md:mt-5 md:max-w-3xl mb-10">
          Connecting bright minds with leading industries. Explore opportunities, success stories, and placement statistics at the Indian Institute of Information Technology, Pune.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform transform hover:scale-105">
            <Link href="#dashboard">
              Explore Stats <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="transition-transform transform hover:scale-105 border-primary text-primary hover:bg-primary/10">
            <Link href="#recruiters">
              View Recruiters
            </Link>
          </Button>
        </div>
         {/* Optional: Add a subtle image or graphic */}
         {/* <div className="mt-16">
            <Image
              src="https://picsum.photos/seed/campus/1200/400" // Placeholder image
              alt="IIIT Pune Campus illustration"
              width={1200}
              height={400}
              className="rounded-lg shadow-lg mx-auto opacity-80"
              priority // Load hero image faster
            />
          </div> */}
      </div>
    </section>
  );
}
