"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp } from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Bar, BarChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

console.log("[v0] Class Performance rendering")

const masteryData = [
  { month: "Jan", class10A: 72, class10B: 68, class11A: 75 },
  { month: "Feb", class10A: 75, class10B: 71, class11A: 78 },
  { month: "Mar", class10A: 78, class10B: 74, class11A: 81 },
  { month: "Apr", class10A: 81, class10B: 77, class11A: 84 },
]

const engagementData = [
  { class: "10-A", active: 75, passive: 20, atRisk: 5 },
  { class: "10-B", active: 68, passive: 25, atRisk: 7 },
  { class: "11-A", active: 82, passive: 15, atRisk: 3 },
  { class: "11-B", active: 71, passive: 22, atRisk: 7 },
]

export function ClassPerformance() {
  const [timeFilter, setTimeFilter] = useState("monthly")
  const [selectedClass, setSelectedClass] = useState("all")

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground text-balance">Class-Level Academic Performance</h1>
          <p className="text-muted-foreground mt-2">
            Track mastery improvement, engagement trends, and participation rates
          </p>
        </div>
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-[180px] bg-card border-border text-foreground">
            <SelectValue placeholder="Select class" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="all">All Classes</SelectItem>
            <SelectItem value="10a">Class 10-A</SelectItem>
            <SelectItem value="10b">Class 10-B</SelectItem>
            <SelectItem value="11a">Class 11-A</SelectItem>
            <SelectItem value="11b">Class 11-B</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs value={timeFilter} onValueChange={setTimeFilter} className="w-full">
        <TabsList className="bg-secondary border-border">
          <TabsTrigger
            value="daily"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Daily
          </TabsTrigger>
          <TabsTrigger
            value="weekly"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Weekly
          </TabsTrigger>
          <TabsTrigger
            value="monthly"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Monthly
          </TabsTrigger>
          <TabsTrigger
            value="yearly"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Yearly
          </TabsTrigger>
        </TabsList>

        <TabsContent value={timeFilter} className="space-y-6 mt-6">
          {/* Mastery Improvement Trends */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Class-wise Mastery Improvement</CardTitle>
              <CardDescription>Academic growth trajectory over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  class10A: {
                    label: "Class 10-A",
                    color: "hsl(var(--chart-1))",
                  },
                  class10B: {
                    label: "Class 10-B",
                    color: "hsl(var(--chart-2))",
                  },
                  class11A: {
                    label: "Class 11-A",
                    color: "hsl(var(--chart-3))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={masteryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="class10A"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--chart-1))", r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="class10B"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--chart-2))", r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="class11A"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--chart-3))", r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Engagement Distribution */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Student Engagement Distribution</CardTitle>
              <CardDescription>Active, passive, and at-risk students by class</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  active: {
                    label: "Active",
                    color: "hsl(var(--chart-1))",
                  },
                  passive: {
                    label: "Passive",
                    color: "hsl(var(--chart-3))",
                  },
                  atRisk: {
                    label: "At Risk",
                    color: "hsl(var(--destructive))",
                  },
                  class: {
                    label: "Class",
                    color: "transparent",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={engagementData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="class" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="active" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="passive" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="atRisk" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Class Performance Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Quiz Participation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">87.5%</div>
                <div className="flex items-center gap-1 text-xs text-success mt-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>+4.2% from last period</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Project Completion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">92.3%</div>
                <div className="flex items-center gap-1 text-xs text-success mt-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>+2.8% from last period</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Homework Submission</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">89.7%</div>
                <div className="flex items-center gap-1 text-xs text-success mt-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>+1.5% from last period</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Engagement Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">84.1%</div>
                <div className="flex items-center gap-1 text-xs text-success mt-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>+3.7% from last period</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
