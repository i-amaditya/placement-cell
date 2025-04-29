import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="bg-background">
      <div className="container">
        <h2 className="text-center mb-12">Get in Touch</h2>
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary mt-1 shrink-0" />
              <div>
                <h4 className="font-medium">Address</h4>
                <p className="text-muted-foreground text-sm">
                  Indian Institute of Information Technology, Pune,<br />
                  Survey No. 9/1/3, Ambegaon Budruk,<br />
                  Sinhgad Institute Road, Pune - 411041,<br />
                  Maharashtra, India
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="h-6 w-6 text-primary mt-1 shrink-0" />
              <div>
                <h4 className="font-medium">Phone</h4>
                <p className="text-muted-foreground text-sm">+91-20-24376170 / +91-989045640</p>
                 <p className="text-muted-foreground text-sm">(Placement Cell)</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="h-6 w-6 text-primary mt-1 shrink-0" />
              <div>
                <h4 className="font-medium">Email</h4>
                <p className="text-muted-foreground text-sm">placements@iiitp.ac.in</p>
                 <p className="text-muted-foreground text-sm">cdcrc@iiitp.ac.in (CDCRC Office)</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
             <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             <div className="space-y-2">
                               <Label htmlFor="name">Name</Label>
                               <Input id="name" placeholder="Your Name" />
                             </div>
                             <div className="space-y-2">
                               <Label htmlFor="email">Email</Label>
                               <Input id="email" type="email" placeholder="Your Email" />
                             </div>
                        </div>
                         <div className="space-y-2">
                           <Label htmlFor="subject">Subject</Label>
                           <Input id="subject" placeholder="Subject" />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="message">Message</Label>
                           <Textarea id="message" placeholder="Your Message" rows={4} />
                         </div>
                         <Button type="submit" className="w-full">Send Message</Button>
                    </form>
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
