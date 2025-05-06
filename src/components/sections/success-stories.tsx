import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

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
];

export function SuccessStories() {
  return (
    <section id="stories" className="bg-secondary"> {/* Removed default py padding, use section padding from globals */}
      <div className="container text-center">
        <h2 className="mb-8">Student Success Stories</h2>
        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
          Hear directly from our alumni about their journey at IIIT Pune and how it shaped their careers.
        </p>
        {/* Adjusted grid for responsiveness */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1 lg:grid-cols-3 max-w-6xl mx-auto">
          {stories.map((story, index) => (
            <Card
              key={story.name}
              className={cn(
                "flex flex-col text-left h-full",
                "transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1", // Enhanced hover effect
                "animate-subtle-float" // Added continuous float animation
              )}
              style={{ animationDelay: `${index * 0.2}s` }} // Stagger animation start
            >
              <CardHeader className="flex-row gap-4 items-center">
                 <Avatar className="h-12 w-12">
                   {/* Added data-ai-hint */}
                   <AvatarImage src={story.image} alt={story.name} data-ai-hint="person profile"/>
                   <AvatarFallback>{story.avatarFallback}</AvatarFallback>
                 </Avatar>
                 <div>
                    <CardTitle className="text-lg sm:text-xl">{story.name}</CardTitle> {/* Responsive title */}
                    <p className="text-sm text-muted-foreground">Batch of {story.batch} | {story.company}</p>
                 </div>
              </CardHeader>
              <CardContent className="flex-grow"> {/* Allow content to grow */}
                 <Quote className="h-6 w-6 text-primary mb-2" />
                <p className="text-muted-foreground italic text-sm sm:text-base">"{story.quote}"</p> {/* Responsive quote text */}
              </CardContent>
               <CardFooter>
                 <p className="text-sm font-medium">Placed as: {story.role}</p>
               </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
