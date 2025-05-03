import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link as LinkIcon, ExternalLink } from "lucide-react";
import Link from 'next/link';
import { Button } from "../ui/button";

// Updated links data
const links = [
  {
    title: "Placement Brochure",
    description: "Download the latest placement brochure.",
    href: "https://placements.iiitp.ac.in/placement8/broc.pdf", // Updated link
    icon: <LinkIcon className="h-5 w-5 text-primary" />
  },
  {
    title: "Placement Policy",
    description: "Read the official placement policy document.",
    href: "https://placements.iiitp.ac.in/placement8/policy.pdf", // Updated link
    icon: <LinkIcon className="h-5 w-5 text-primary" />
  },
  {
    title: "Job Announcement Form", // Updated title
    description: "Access the form for job announcements.", // Updated description slightly
    href: "https://placements.iiitp.ac.in/placement8/anouce.pdf", // Updated link
    icon: <LinkIcon className="h-5 w-5 text-primary" />
  },
  {
    title: "Alumni Network",
    description: "Connect with IIIT Pune alumni.",
    href: "#", // Placeholder - update if a link is available
    icon: <LinkIcon className="h-5 w-5 text-primary" />
  },
  {
    title: "Academic Calendar",
    description: "View the current academic schedule.",
    href: "https://www.iiitp.ac.in/page/odd-semester-ay-2024-25", // Updated link
    icon: <LinkIcon className="h-5 w-5 text-primary" />
  },
];

export function ImportantLinksSection() {
  return (
    <section id="important-links" className="bg-secondary">
      <div className="container text-center">
        <h2 className="mb-8">Important Links</h2>
        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
          Access key resources and documents related to placements and the institute.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {links.map((link) => (
            <Card key={link.title} className="text-left hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {link.icon}
                    <CardTitle className="text-lg">{link.title}</CardTitle>
                  </div>
                  <Button asChild variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                    <Link href={link.href} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary" />
                       <span className="sr-only">Open link</span>
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{link.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
