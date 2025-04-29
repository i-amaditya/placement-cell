'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const imageUrls = [
  "https://picsum.photos/seed/iiitpune-banner1/1920/1080",
  "https://picsum.photos/seed/iiitpune-banner2/1920/1080",
  "https://picsum.photos/seed/iiitpune-banner3/1920/1080",
  "https://picsum.photos/seed/iiitpune-banner4/1920/1080",
];

const SLIDE_INTERVAL = 5000; // 5 seconds

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animation once the component mounts
    setIsLoaded(true);

    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % imageUrls.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, []);

  return (
    <section className={cn(
      "relative min-h-screen flex items-center justify-center overflow-hidden transition-opacity duration-1000 ease-in-out py-0", // Removed default section padding
       isLoaded ? "opacity-100" : "opacity-0" // Fade in on load
      )}>
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-[-1]">
        {imageUrls.map((url, index) => (
          <Image
            key={url}
            src={url}
            alt={`IIIT Pune Placements Banner ${index + 1}`}
            fill
            objectFit="cover"
            objectPosition="center"
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              index === currentIndex ? "opacity-20" : "opacity-0" // Dimmer opacity
            )}
            priority={index === 0}
            unoptimized // Using picsum, avoid optimization limits if applicable
          />
        ))}
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
      </div>

      {/* Centered Content */}
      <div className="container relative z-10 text-center px-4 py-16 sm:py-24 lg:py-32"> {/* Added padding inside container */}
        {/* Adjusted responsive heading sizes */}
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6">
          <span className="block xl:inline">Launch Your Career with</span>{' '}
          <span className="block text-primary xl:inline">IIIT Pune Placements</span>
        </h1>
        <p className="max-w-md mx-auto text-base sm:text-lg text-foreground/80 md:mt-5 md:max-w-3xl mb-10">
          Connecting bright minds with leading industries. Explore opportunities, success stories, and placement statistics at the Indian Institute of Information Technology, Pune.
        </p>
        {/* Responsive button layout */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform transform hover:scale-105 shadow-lg w-full sm:w-auto">
            <Link href="#dashboard">
              Explore Stats <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="transition-transform transform hover:scale-105 border-primary text-primary hover:bg-primary/10 bg-background/70 backdrop-blur-sm shadow-lg w-full sm:w-auto">
            <Link href="#recruiters">
              View Recruiters
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
