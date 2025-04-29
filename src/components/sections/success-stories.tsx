import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from 'lucide-react';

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
    <section id="stories" className="bg-secondary py-12 md:py-16 lg:py-20"> {/* Added standard section padding */}
      <div className="container text-center"> {/* Ensure container text is centered */}
        <h2 className="text-3xl font-bold mb-8">Student Success Stories</h2>
        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto"> {/* text-center inherited */}
          Hear directly from our alumni about their journey at IIIT Pune and how it shaped their careers.
        </p>
        {/* Adjusted grid to center content by using max-width and mx-auto */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"> {/* Reset text align for cards */}
          {stories.map((story) => (
            <Card key={story.name} className="flex flex-col hover:shadow-lg transition-shadow duration-300 text-left"> {/* Card content remains text-left */}
              <CardHeader className="flex-row gap-4 items-center">
                 <Avatar className="h-12 w-12">
                   <AvatarImage src={story.image} alt={story.name} />
                   <AvatarFallback>{story.avatarFallback}</AvatarFallback>
                 </Avatar>
                 <div>
                    <CardTitle>{story.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">Batch of {story.batch} | {story.company}</p>
                 </div>
              </CardHeader>
              <CardContent className="flex-grow">
                 <Quote className="h-6 w-6 text-primary mb-2" />
                <p className="text-muted-foreground italic">"{story.quote}"</p>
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
