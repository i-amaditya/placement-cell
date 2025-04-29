import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, CheckCircle } from "lucide-react";

const missionPoints = [
  "To Nurture industry practices with focus on development, cultivating skills and innovation that builds problem-solving skills.",
  "To associate with academic institutes and research centres for collaborative engagement and industries for the development of technology.",
  "To foster research that engages technology and be the preferred institute for knowledge seekers."
];

export function MissionVisionSection() {
  return (
    <section id="mission-vision" className="bg-background">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Mission Section */}
          <div className="text-center md:text-left">
            <h2 className="mb-8 flex items-center justify-center md:justify-start gap-2">
              <Target className="h-8 w-8 text-primary" /> Our Mission
            </h2>
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="pt-6 space-y-4">
                {missionPoints.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                     <CheckCircle className="h-5 w-5 text-accent mt-1 shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base">{point}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Vision Section */}
          <div className="text-center md:text-left">
             <h2 className="mb-8 flex items-center justify-center md:justify-start gap-2">
              <Eye className="h-8 w-8 text-primary" /> Our Vision
            </h2>
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
               <CardContent className="pt-6">
                 <div className="flex items-start gap-3">
                    <Eye className="h-5 w-5 text-accent mt-1 shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base">
                      To be a centre of eminence, globally recognized for its academic excellence through research and innovation, industry engagement and inculcating professional culture.
                    </p>
                 </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
