import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpenCheck } from "lucide-react";

export function OverviewSection() {
  return (
    <section id="overview" className="bg-secondary">
      <div className="container text-center">
        <h2 className="mb-8">Placement Overview</h2>
        {/* Centered the card and increased max-width */}
        <Card className="max-w-4xl mx-auto shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
             <div className="flex items-center justify-center mb-4">
               <BookOpenCheck className="h-10 w-10 text-primary" />
             </div>
             {/* Centered the title */}
            <CardTitle className="text-center text-xl sm:text-2xl">Excellence in Placements</CardTitle>
          </CardHeader>
          {/* Kept content text left-aligned for readability but within the centered card */}
          <CardContent className="text-muted-foreground space-y-4 text-sm sm:text-base text-left">
            <p>
              Indian Institute of Information Technology Pune is well known for its excellence and is often considered as the 'first stop' for a large number of industries and other organizations for recruiting undergraduate and post-graduate students. We truly appreciate the faith conferred on us from several organizations and we look forward to continuing our relationship with them.
            </p>
            <p>
              The Career Development and Corporate Relations Cell (CDCRC) provides a window of opportunities to the students over a wide variety of careers in a broad spectrum of Industries/Organizations in India and abroad. It serves as a single point of contact for the organizations on various Industry-Institute initiatives like Industrial Training, Guest Lectures, Faculty Development Programs (FDPs), Alumni Lectures and Webinar Series.
            </p>
            <p>
              The Cell provides necessary guidance to the students for career planning and personality development. Orientation programs for placements and career guidance seminars on Higher Education are organized to help students plan their careers effectively.
            </p>
             <p>
               IIIT Pune invites various public and private sector organizations for campus recruitment of final year students. Along with core-sector jobs, students show a keen interest for jobs in IT and Software, Management and Consultancy firms, Educational Organizations, and even in Start-Ups. While core disciplines attract students with strong technical know-how, other sectors invariably open doors to students interested in dynamic work-profiles and aptitude-based skill requirements.
             </p>
             <p className="font-medium text-foreground">
                The CDCRC team extends its hearty welcome to all the esteemed corporations who participate in our Campus Recruitment Programme. We congratulate you all and look forward to meeting you.
             </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
