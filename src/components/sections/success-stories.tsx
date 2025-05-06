// src/components/sections/success-stories.tsx
'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import * as React from 'react'; // Import React

const stories = [
  {
    name: "Ananya Desai",
    batch: "2023",
    company: "Adobe",
    role: "Member of Technical Staff",
    quote: "IIIT Pune's rigorous curriculum and supportive faculty prepared me exceptionally well for the industry. The placement cell was instrumental in connecting us with top companies.",
    image: "https://picsum.photos/seed/ananya/400/400",
    avatarFallback: "AD",
  },
  {
    name: "Vikram Rathod",
    batch: "2023",
    company: "Salesforce",
    role: "Software Engineer",
    quote: "The focus on practical projects and competitive programming at IIIT Pune gave me a significant edge during interviews. I'm grateful for the opportunities.",
    image: "https://picsum.photos/seed/vikram/400/400",
    avatarFallback: "VR",
  },
  {
    name: "Neha Gupta",
    batch: "2022",
    company: "Deloitte",
    role: "Consultant",
    quote: "Beyond technical skills, IIIT Pune nurtured my problem-solving and communication abilities. The placement process was smooth and encouraging.",
    image: "https://picsum.photos/seed/neha/400/400",
    avatarFallback: "NG",
  },
  {
    name: "Rohan Mehra",
    batch: "2024",
    company: "Google",
    role: "Software Development Engineer",
    quote: "The collaborative environment and access to cutting-edge resources at IIIT Pune were invaluable. I felt well-prepared for the challenges of the tech industry.",
    image: "https://picsum.photos/seed/rohan/400/400",
    avatarFallback: "RM",
  },
  {
    name: "Priya Sharma",
    batch: "2022",
    company: "Microsoft",
    role: "Data Scientist",
    quote: "The institute's emphasis on research and innovation allowed me to explore my interests deeply. The CDCRC provided excellent guidance throughout the placement process.",
    image: "https://picsum.photos/seed/priya/400/400",
    avatarFallback: "PS",
  },
  {
    name: "Amit Singh",
    batch: "2023",
    company: "Amazon",
    role: "Cloud Support Associate",
    quote: "IIIT Pune provided a strong foundation in computer science fundamentals and encouraged practical application through various projects and hackathons.",
    image: "https://picsum.photos/seed/amit/400/400",
    avatarFallback: "AS",
  }
];

// Duplicate stories for seamless loop
const duplicatedStories = [...stories, ...stories];

export function SuccessStories() {
  const [selectedStoryIndex, setSelectedStoryIndex] = React.useState<number | null>(null);

  const handleCardClick = (index: number) => {
    // Deselect if the same card is clicked again, otherwise select the new card
    setSelectedStoryIndex(prevIndex => (prevIndex === index % stories.length ? null : index % stories.length));
  };


  return (
    <section id="stories" className="bg-secondary py-16 md:py-20 lg:py-24 overflow-hidden"> {/* Use section padding from globals, add overflow-hidden */}
      <div className="container text-center">
        <h2 className="mb-8">Student Success Stories</h2>
        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
          Hear directly from our alumni about their journey at IIIT Pune and how it shaped their careers.
        </p>
      </div>
      {/* Horizontal Scrolling Container */}
      <div
        className="relative w-full max-w-full" // Ensure full width and prevent container overflow issues
      >
         <div className="flex animate-scroll-horizontal hover:[animation-play-state:paused]">
           {/* Render duplicated stories for seamless loop */}
           {duplicatedStories.map((story, index) => (
            <div key={index} className="flex-shrink-0 w-[90%] sm:w-[60%] md:w-[45%] lg:w-[30%] px-3 sm:px-4"> {/* Adjust width and padding */}
                <Card
                 onClick={() => handleCardClick(index)}
                 className={cn(
                   "flex flex-col text-left h-full cursor-pointer", // Added cursor-pointer
                   "transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1", // Existing hover effect
                    // Apply scaling if this card is selected
                   selectedStoryIndex === index % stories.length ? "ring-2 ring-primary ring-offset-2 scale-105 shadow-2xl z-10" : "shadow-lg"
                 )}
                >
                 <CardHeader className="flex-row gap-4 items-center">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={story.image} alt={story.name} data-ai-hint="person profile"/>
                      <AvatarFallback>{story.avatarFallback}</AvatarFallback>
                    </Avatar>
                    <div>
                       <CardTitle className="text-lg sm:text-xl">{story.name}</CardTitle>
                       <p className="text-sm text-muted-foreground">Batch of {story.batch} | {story.company}</p>
                    </div>
                 </CardHeader>
                 <CardContent className="flex-grow">
                    <Quote className="h-6 w-6 text-primary mb-2" />
                   <p className="text-muted-foreground italic text-sm sm:text-base">"{story.quote}"</p>
                 </CardContent>
                  <CardFooter>
                    <p className="text-sm font-medium">Placed as: {story.role}</p>
                  </CardFooter>
                </Card>
            </div>
           ))}
         </div>
      </div>
       {selectedStoryIndex !== null && (
         <div className="mt-4 text-center text-sm text-muted-foreground">
           Click the card again to deselect.
         </div>
       )}
    </section>
  );
}
