'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const imageUrls = [
  // Use the provided valid image URLs
  "https://upload.wikimedia.org/wikipedia/commons/7/71/View_of_Academic_Building%2C_IIITP.jpg",
  "https://www.iiitp.ac.in/sites/default/files/styles/banner_image/public/2024-05/DSC05640%20%281%29%20%281%29%20%281%29.jpg?itok=65QKNdDp",
  // Reuse one or add another relevant image if available
  // Using the wikimedia image again for variety
  "https://upload.wikimedia.org/wikipedia/commons/7/71/View_of_Academic_Building%2C_IIITP.jpg",
  // Optional: Add another image if needed
  // "https://picsum.photos/seed/iiitpune-banner4/1920/1080", // Kept one placeholder for now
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
    <section
      id="hero" // Added ID for potential navigation
      className={cn(
        "relative min-h-screen flex items-center justify-center overflow-hidden transition-opacity duration-1000 ease-in-out py-0", // Removed default section padding
        isLoaded ? "opacity-100" : "opacity-0" // Fade in on load
      )}
    >
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-[-1]">
        {imageUrls.map((url, index) => (
          <Image
            key={url + index} // Added index to key for potential duplicate URLs
            src={url}
            alt={`IIIT Pune Campus Banner ${index + 1}`}
            fill
            sizes="100vw" // Ensure image covers viewport width
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              // Increased opacity in light mode for better visibility, kept darker in dark mode
              index === currentIndex ? "opacity-40 dark:opacity-20" : "opacity-0"
            )}
            priority={index === 0} // Prioritize loading the first image
            // Removed unoptimized unless specific issues arise with these URLs
          />
        ))}
        {/* Gradient Overlay - Less intense in light mode */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background dark:from-background/80 dark:via-background/50 dark:to-background"></div>
      </div>

      {/* Centered Content */}
      <div className="container relative z-10 text-center px-4 py-16 sm:py-24 lg:py-32"> {/* Use container for centering and padding */}
        {/* Adjusted responsive heading sizes */}
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6">
          <span className="block xl:inline">Launch Your Career with</span>{' '}
          <span className="block text-primary xl:inline">IIIT Pune Placements</span>
        </h1>
        {/* Increased max-width for the paragraph to span wider */}
        <p className="max-w-xl mx-auto text-base sm:text-lg text-foreground/80 md:mt-5 md:max-w-4xl mb-10">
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
