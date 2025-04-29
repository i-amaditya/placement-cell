import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-[-1]">
        <Image
          src="https://picsum.photos/seed/iiitpune-banner/1920/1080" // Placeholder banner image
          alt="IIIT Pune Placements Banner"
          layout="fill"
          objectFit="cover"
          objectPosition="center"
          className="opacity-20" // Adjust opacity as needed
          priority // Load hero image faster
        />
         {/* Gradient Overlay */}
         <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
      </div>


      <div className="container relative z-10 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6">
          <span className="block xl:inline">Launch Your Career with</span>{' '}
          <span className="block text-primary xl:inline">IIIT Pune Placements</span>
        </h1>
        <p className="max-w-md mx-auto text-lg text-foreground/80 sm:text-xl md:mt-5 md:max-w-3xl mb-10">
          Connecting bright minds with leading industries. Explore opportunities, success stories, and placement statistics at the Indian Institute of Information Technology, Pune.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform transform hover:scale-105 shadow-lg">
            <Link href="#dashboard">
              Explore Stats <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="transition-transform transform hover:scale-105 border-primary text-primary hover:bg-primary/10 bg-background/70 backdrop-blur-sm shadow-lg">
            <Link href="#recruiters">
              View Recruiters
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
