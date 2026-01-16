"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Award, Users, Target } from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Bar, BarChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

console.log("[v0] Impact Analysis rendering")

const beforeAfterData = [
  { name: "Academic Performance", before: 68, after: 83 },
  { name: "Student Engagement", before: 62, after: 88 },
  { name: "Teacher Efficiency", before: 71, after: 91 },
  { name: "Homework Completion", before: 74, after: 90 },
  { name: "Quiz Participation", before: 69, after: 87 },
]

const impactTimeline = [
  { month: "Jan", traditional: 68, amep: 68 },
  { month: "Feb", traditional: 69, amep: 72 },
  { month: "Mar", traditional: 70, amep: 76 },
  { month: "Apr", traditional: 71, amep: 79 },
  { month: "May", traditional: 71, amep: 83 },
  { month: "Jun", traditional: 72, amep: 87 },
]

export function ImpactAnalysis() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Before–After Academic Impact Analysis</h1>
        <p className="text-muted-foreground mt-2">
          Measure the direct impact of AMEP adoption on institutional performance
        </p>
      </div>

      {/* Impact Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Award className="h-4 w-4" />
              Academic Improvement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">+22%</div>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>Since AMEP adoption</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Engagement Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">+42%</div>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>Student participation up</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="h-4 w-4" />
              Teacher Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">+28%</div>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>Time saved per week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Award className="h-4 w-4" />
              Overall Impact Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-4">9.2/10</div>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>Exceptional improvement</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Before vs After Comparison */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Before vs After AMEP Adoption</CardTitle>
          <CardDescription>Comparative analysis of key performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              before: {
                label: "Before AMEP",
                color: "hsl(var(--muted-foreground))",
              },
              after: {
                label: "After AMEP",
                color: "hsl(var(--chart-1))",
              },
              name: {
                label: "Metric",
                color: "transparent",
              },
            }}
            className="h-[350px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={beforeAfterData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="before" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="after" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Impact Timeline */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Impact Timeline</CardTitle>
          <CardDescription>Performance comparison: Traditional methods vs AMEP over 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              traditional: {
                label: "Traditional Methods",
                color: "hsl(var(--muted-foreground))",
              },
              amep: {
                label: "With AMEP",
                color: "hsl(var(--chart-2))",
              },
              month: {
                label: "Month",
                color: "transparent",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={impactTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="traditional"
                  stroke="hsl(var(--muted-foreground))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: "hsl(var(--muted-foreground))", r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="amep"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--chart-2))", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Detailed Impact Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Student Success Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-success/10 border border-success/20">
              <div>
                <p className="text-sm text-muted-foreground">Average Test Scores</p>
                <p className="text-2xl font-bold text-foreground mt-1">68% → 83%</p>
              </div>
              <Badge variant="outline" className="border-success text-success gap-1">
                <TrendingUp className="h-3 w-3" />
                +15%
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-success/10 border border-success/20">
              <div>
                <p className="text-sm text-muted-foreground">Homework Completion</p>
                <p className="text-2xl font-bold text-foreground mt-1">74% → 90%</p>
              </div>
              <Badge variant="outline" className="border-success text-success gap-1">
                <TrendingUp className="h-3 w-3" />
                +16%
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-success/10 border border-success/20">
              <div>
                <p className="text-sm text-muted-foreground">Student Engagement</p>
                <p className="text-2xl font-bold text-foreground mt-1">62% → 88%</p>
              </div>
              <Badge variant="outline" className="border-success text-success gap-1">
                <TrendingUp className="h-3 w-3" />
                +26%
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Teacher Effectiveness Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div>
                <p className="text-sm text-muted-foreground">Content Delivery Speed</p>
                <p className="text-2xl font-bold text-foreground mt-1">71% → 91%</p>
              </div>
              <Badge variant="outline" className="border-primary text-primary gap-1">
                <TrendingUp className="h-3 w-3" />
                +20%
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div>
                <p className="text-sm text-muted-foreground">Grading Efficiency</p>
                <p className="text-2xl font-bold text-foreground mt-1">Time reduced by 45%</p>
              </div>
              <Badge variant="outline" className="border-primary text-primary gap-1">
                <TrendingUp className="h-3 w-3" />
                +45%
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div>
                <p className="text-sm text-muted-foreground">Teacher Satisfaction</p>
                <p className="text-2xl font-bold text-foreground mt-1">6.8 → 9.1 / 10</p>
              </div>
              <Badge variant="outline" className="border-primary text-primary gap-1">
                <TrendingUp className="h-3 w-3" />
                +34%
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Insights */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Key Impact Insights</CardTitle>
          <CardDescription>What the data tells us about AMEP's effectiveness</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-success/10 border border-success/20">
              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-success mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Proven Academic Growth</p>
                  <p className="text-sm text-muted-foreground">
                    Students showed 22% improvement in academic performance within 6 months of AMEP adoption. The
                    platform's personalized learning approach directly correlates with better outcomes.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Engagement Revolution</p>
                  <p className="text-sm text-muted-foreground">
                    Student engagement increased by 42%, with passive learners becoming active participants. The
                    interactive tools and gamification elements proved highly effective.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
              <div className="flex items-start gap-3">
                <Target className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Teacher Empowerment</p>
                  <p className="text-sm text-muted-foreground">
                    Teachers saved 28% of their time on administrative tasks, allowing more focus on quality teaching.
                    Efficiency gains led to better work-life balance and job satisfaction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
