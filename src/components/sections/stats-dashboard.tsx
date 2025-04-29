'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"; // Import Tabs components
import { TrendingUp, Award, Building, BookOpen, UserCheck, GraduationCap } from 'lucide-react'; // Added icons
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"

const chartData = [
  { year: "2020", ctc: 12.5 },
  { year: "2021", ctc: 14.8 },
  { year: "2022", ctc: 16.2 },
  { year: "2023", ctc: 18.5 },
  { year: "2024", ctc: 20.1 },
  { year: "2025", ctc: 21.8 }, // Added 2025 data
  { year: "2026", ctc: 23.5 }, // Added 2026 data
];

const chartConfig = {
  ctc: {
    label: "Average CTC (LPA)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const recentPlacements = [
 { student: "Aditya Sharma", company: "Google", package: "35 LPA", role: "Software Engineer" },
 { student: "Priya Singh", company: "Microsoft", package: "32 LPA", role: "Data Scientist" },
 { student: "Rohan Verma", company: "Amazon", package: "30 LPA", role: "SDE" },
 { student: "Sneha Patil", company: "Flipkart", package: "28 LPA", role: "Product Analyst" },
 { student: "Amit Kumar", company: "Adobe", package: "29 LPA", role: "Frontend Developer" },
 { student: "Sunita Rao", company: "Salesforce", package: "31 LPA", role: "Backend Engineer" },
];

// Placeholder data for M.Tech and Internships
const mtechPlacements = [
  { student: "Rajesh Kumar", company: "Nvidia", package: "25 LPA", role: "AI Engineer" },
  { student: "Meera Desai", company: "Intel", package: "22 LPA", role: "VLSI Design Engineer" },
];
const internshipOffers = [
 { student: "Karan Mehta", company: "Google", stipend: "₹1 Lakh/month", duration: "6 Months" },
 { student: "Divya Joshi", company: "Microsoft", stipend: "₹90k/month", duration: "3 Months" },
];


export function StatsDashboard() {
  return (
    <section id="dashboard" className="container text-center">
      <h2 className="mb-8">Placement Statistics</h2>
      <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
        IIIT Pune boasts consistently high placement rates with students securing positions in top-tier companies across various sectors. Explore our key metrics below.
      </p>

       {/* Added Tabs */}
      <Tabs defaultValue="btech" className="w-full max-w-6xl mx-auto">
        <TabsList className="grid w-full grid-cols-3 mb-12">
          <TabsTrigger value="btech">
            <GraduationCap className="mr-2 h-4 w-4" /> B.Tech
          </TabsTrigger>
          <TabsTrigger value="mtech">
            <BookOpen className="mr-2 h-4 w-4" /> M.Tech
          </TabsTrigger>
          <TabsTrigger value="internship">
            <UserCheck className="mr-2 h-4 w-4" /> Internships
          </TabsTrigger>
        </TabsList>

        {/* B.Tech Content */}
        <TabsContent value="btech">
           {/* Stat Cards Grid */}
           <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12 max-w-6xl mx-auto"> {/* Centered and max-width */}
              <Card className="hover:shadow-lg transition-shadow duration-300 text-left">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Offers</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">450+</div>
                  <p className="text-xs text-muted-foreground">in the last placement season</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow duration-300 text-left">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Salary (LPA)</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">₹20.1</div>
                  <p className="text-xs text-muted-foreground">+9% from last year</p>
                </CardContent>
              </Card>
               <Card className="hover:shadow-lg transition-shadow duration-300 text-left">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Highest Salary (LPA)</CardTitle>
                  <TrendingUp className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">₹55.0</div>
                  <p className="text-xs text-muted-foreground">International Offer</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow duration-300 text-left">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Companies Visited</CardTitle>
                  <Building className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">150+</div>
                  <p className="text-xs text-muted-foreground">Including Fortune 500</p>
                </CardContent>
              </Card>
            </div>

            {/* Chart and Table Grid */}
            <div className="grid gap-8 lg:grid-cols-1 max-w-4xl mx-auto"> {/* Centered and max-width */}
               <Card className="hover:shadow-lg transition-shadow duration-300 w-full"> {/* Ensured chart card takes full width */}
                  <CardHeader className="text-center">
                      <CardTitle>Average CTC Trend</CardTitle>
                      <CardDescription>Lakhs Per Annum (LPA) over recent years</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px] w-full">
                         <ResponsiveContainer width="100%" height="100%">
                           <BarChart accessibilityLayer data={chartData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                              <CartesianGrid vertical={false} strokeDasharray="3 3" />
                              <XAxis
                                  dataKey="year"
                                  tickLine={false}
                                  tickMargin={10}
                                  axisLine={false}
                                  tickFormatter={(value) => value}
                                  fontSize={10}
                              />
                              <YAxis tickLine={false} axisLine={false} tickMargin={10} unit="L" fontSize={10}/>
                              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" nameKey="year" />} />
                              <Bar dataKey="ctc" fill="var(--color-ctc)" radius={4} />
                           </BarChart>
                         </ResponsiveContainer>
                      </ChartContainer>
                  </CardContent>
               </Card>

               <Card className="hover:shadow-lg transition-shadow duration-300 w-full overflow-hidden"> {/* Added overflow-hidden */}
                  <CardHeader className="text-center">
                      <CardTitle>Recent Placements Highlights</CardTitle>
                       <CardDescription>A glimpse of recent successful B.Tech placements.</CardDescription>
                  </CardHeader>
                  <CardContent>
                       {/* Added container div for responsive table scrolling */}
                       <div className="overflow-x-auto">
                           <Table className="min-w-[600px]">
                             <TableHeader>
                               <TableRow>
                                 <TableHead className="w-[25%] text-left">Student</TableHead>
                                 <TableHead className="w-[25%] text-left">Company</TableHead>
                                 <TableHead className="w-[20%] text-right">Package</TableHead>
                                 <TableHead className="w-[30%] text-left">Role</TableHead>
                               </TableRow>
                             </TableHeader>
                             <TableBody>
                               {recentPlacements.map((placement) => (
                                 <TableRow key={placement.student}>
                                   <TableCell className="font-medium text-left">{placement.student}</TableCell>
                                   <TableCell className="text-left">{placement.company}</TableCell>
                                   <TableCell className="text-right">{placement.package}</TableCell>
                                   <TableCell className="text-left">{placement.role}</TableCell>
                                 </TableRow>
                               ))}
                             </TableBody>
                           </Table>
                       </div>
                  </CardContent>
               </Card>
            </div>
        </TabsContent>

        {/* M.Tech Content */}
        <TabsContent value="mtech">
          <div className="grid gap-8 lg:grid-cols-1 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow duration-300 w-full overflow-hidden">
              <CardHeader className="text-center">
                <CardTitle>M.Tech Placement Highlights</CardTitle>
                <CardDescription>Key statistics for M.Tech graduates.</CardDescription>
              </CardHeader>
              <CardContent>
                 {/* Placeholder - Add M.Tech specific stats cards here if available */}
                 <p className="text-muted-foreground mb-4">Detailed M.Tech statistics coming soon.</p>
                 <div className="overflow-x-auto">
                  <Table className="min-w-[600px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[30%] text-left">Student</TableHead>
                        <TableHead className="w-[30%] text-left">Company</TableHead>
                        <TableHead className="w-[20%] text-right">Package</TableHead>
                        <TableHead className="w-[20%] text-left">Role</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mtechPlacements.map((placement) => (
                        <TableRow key={placement.student}>
                          <TableCell className="font-medium text-left">{placement.student}</TableCell>
                          <TableCell className="text-left">{placement.company}</TableCell>
                          <TableCell className="text-right">{placement.package}</TableCell>
                          <TableCell className="text-left">{placement.role}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                 </div>
              </CardContent>
            </Card>
             {/* Optionally add M.Tech specific charts */}
          </div>
        </TabsContent>

         {/* Internship Content */}
        <TabsContent value="internship">
          <div className="grid gap-8 lg:grid-cols-1 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow duration-300 w-full overflow-hidden">
              <CardHeader className="text-center">
                <CardTitle>Internship Offers</CardTitle>
                <CardDescription>Highlights of internship opportunities secured by students.</CardDescription>
              </CardHeader>
              <CardContent>
                 {/* Placeholder - Add Internship specific stats cards here if available */}
                 <p className="text-muted-foreground mb-4">Detailed internship statistics coming soon.</p>
                  <div className="overflow-x-auto">
                     <Table className="min-w-[600px]">
                       <TableHeader>
                         <TableRow>
                           <TableHead className="w-[30%] text-left">Student</TableHead>
                           <TableHead className="w-[30%] text-left">Company</TableHead>
                           <TableHead className="w-[20%] text-right">Stipend</TableHead>
                           <TableHead className="w-[20%] text-left">Duration</TableHead>
                         </TableRow>
                       </TableHeader>
                       <TableBody>
                         {internshipOffers.map((offer) => (
                           <TableRow key={offer.student}>
                             <TableCell className="font-medium text-left">{offer.student}</TableCell>
                             <TableCell className="text-left">{offer.company}</TableCell>
                             <TableCell className="text-right">{offer.stipend}</TableCell>
                             <TableCell className="text-left">{offer.duration}</TableCell>
                           </TableRow>
                         ))}
                       </TableBody>
                     </Table>
                  </div>
              </CardContent>
            </Card>
             {/* Optionally add Internship specific charts */}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
