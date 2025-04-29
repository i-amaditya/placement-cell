
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, Award, Building } from 'lucide-react'; // Removed unused Users icon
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

export function StatsDashboard() {
  return (
    <section id="dashboard" className="container text-center py-12 md:py-16 lg:py-20"> {/* Added standard section padding */}
      <h2 className="text-3xl font-bold mb-8">Placement Statistics</h2>
      <p className="text-muted-foreground mb-12 max-w-2xl mx-auto"> {/* text-center inherited */}
        IIIT Pune boasts consistently high placement rates with students securing positions in top-tier companies across various sectors. Explore our key metrics below.
      </p>
      {/* Stat Cards Grid - Removed text-left, allow text-center from section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
        {/* Individual cards remain text-left internally for readability */}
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

      {/* Chart and Table Grid - Removed text-left, allow text-center from section */}
      <div className="grid gap-8">
         <Card className="hover:shadow-lg transition-shadow duration-300">
            {/* Card Header explicitly centered */}
            <CardHeader className="text-center">
                <CardTitle>Average CTC Trend</CardTitle>
                <CardDescription>Lakhs Per Annum (LPA) over recent years</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full max-w-3xl mx-auto"> {/* Added max-width and mx-auto for chart centering */}
                   <ResponsiveContainer width="100%" height="100%">
                     <BarChart accessibilityLayer data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis
                            dataKey="year"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tickFormatter={(value) => value} // Show full year
                        />
                        <YAxis tickLine={false} axisLine={false} tickMargin={10} unit="L"/>
                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" nameKey="year" />} />
                        <Bar dataKey="ctc" fill="var(--color-ctc)" radius={4} />
                     </BarChart>
                   </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
         </Card>

         <Card className="hover:shadow-lg transition-shadow duration-300 max-w-4xl mx-auto w-full"> {/* Added max-width and mx-auto for table centering */}
             {/* Card Header explicitly centered */}
            <CardHeader className="text-center">
                <CardTitle>Recent Placements Highlights</CardTitle>
                 <CardDescription>A glimpse of recent successful placements.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                   <TableHeader>
                     <TableRow>
                       {/* Table headers aligned for readability */}
                       <TableHead className="w-[30%] text-left">Student</TableHead>
                       <TableHead className="w-[30%] text-left">Company</TableHead>
                       <TableHead className="w-[20%] text-right">Package</TableHead>
                       <TableHead className="w-[20%] text-left">Role</TableHead>
                     </TableRow>
                   </TableHeader>
                   <TableBody>
                     {recentPlacements.map((placement) => (
                       <TableRow key={placement.student}>
                         {/* Table cells aligned for readability */}
                         <TableCell className="font-medium text-left">{placement.student}</TableCell>
                         <TableCell className="text-left">{placement.company}</TableCell>
                         <TableCell className="text-right">{placement.package}</TableCell>
                         <TableCell className="text-left">{placement.role}</TableCell>
                       </TableRow>
                     ))}
                   </TableBody>
                 </Table>
            </CardContent>
         </Card>
      </div>
    </section>
  );
}
