'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import * as React from 'react'; // Import React

// Example recruiter data - replace with actual logos and links
// Note: The logo paths like '/logos/google.svg' require corresponding image files
// to exist in the `public/logos` directory of your project.
// Without these files, the placeholder will be shown.
const recruiters = [
  { name: "Google", logo: "/logos/google.svg", website: "https://careers.google.com/" },
  { name: "Microsoft", logo: "/logos/microsoft.svg", website: "https://careers.microsoft.com/" },
  { name: "Amazon", logo: "/logos/amazon.svg", website: "https://www.amazon.jobs/" },
  { name: "Adobe", logo: "/logos/adobe.svg", website: "https://careers.adobe.com/" },
  { name: "Salesforce", logo: "/logos/salesforce.svg", website: "https://www.salesforce.com/company/careers/" },
  { name: "Flipkart", logo: "/logos/flipkart.svg", website: "https://www.flipkartcareers.com/" },
  { name: "Deloitte", logo: "/logos/deloitte.svg", website: "https://www2.deloitte.com/us/en/careers.html" },
  { name: "Infosys", logo: "/logos/infosys.svg", website: "https://www.infosys.com/careers/" },
  { name: "TCS", logo: "/logos/tcs.svg", website: "https://www.tcs.com/careers" },
  { name: "Wipro", logo: "/logos/wipro.svg", website: "https://careers.wipro.com/" },
  { name: "Accenture", logo: "/logos/accenture.svg", website: "https://www.accenture.com/us-en/careers" },
  { name: "Capgemini", logo: "/logos/capgemini.svg", website: "https://www.capgemini.com/careers/" },
];

// Placeholder SVG function for missing logos
const PlaceholderLogo = ({ name }: { name: string }) => (
  <div className="w-full h-16 bg-muted flex items-center justify-center rounded">
    <span className="text-xs sm:text-sm text-muted-foreground font-semibold text-center px-1">{name}</span> {/* Added text-center and padding */}
  </div>
);

// Simple Image component wrapper to handle errors
const RecruiterLogo = ({ src, alt, name }: { src: string, alt: string, name: string }) => {
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    setError(false); // Reset error state when src changes
  }, [src]);

  // Check if src is valid (starts with /) or if an error occurred
  if (error || !src || typeof src !== 'string' || !src.startsWith('/')) {
    return <PlaceholderLogo name={name} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={100}
      height={64}
      className="h-12 sm:h-16 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300" // Adjusted height for smaller screens
      onError={() => setError(true)}
      style={{ width: 'auto' }} // Allow natural aspect ratio scaling
      data-ai-hint="company logo" // Added data-ai-hint
    />
  );
};


export function RecruitersShowcase() {
  return (
    <section id="recruiters" className="container text-center"> {/* Removed default py padding, use section padding from globals */}
      <h2 className="mb-8">Our Esteemed Recruiters</h2>
      <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
        We are proud to partner with a diverse range of leading companies from various industries who recognize the talent at IIIT Pune.
      </p>
      {/* Adjusted grid for better responsiveness */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 sm:gap-6 max-w-6xl mx-auto">
        {recruiters.map((recruiter) => (
          <Card key={recruiter.name} className="overflow-hidden group hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-3 sm:p-4 flex flex-col items-center justify-center aspect-square relative"> {/* Adjusted padding */}
               <RecruiterLogo
                 src={recruiter.logo}
                 alt={`${recruiter.name} logo`}
                 name={recruiter.name}
               />

              {/* Link overlay - appears on hover */}
              <Link href={recruiter.website} target="_blank" rel="noopener noreferrer"
                    className="absolute inset-0 bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg p-2"> {/* Added padding */}
                 <Button variant="secondary" size="sm" className="text-primary-foreground bg-primary hover:bg-primary/90 text-xs sm:text-sm"> {/* Adjusted text size */}
                   Careers <ExternalLink className="ml-1 h-3 w-3 sm:h-4 sm:w-4" /> {/* Adjusted icon size */}
                 </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
       <div className="text-center mt-12">
         <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
           Become a Recruiter
         </Button>
       </div>
    </section>
  );
}
