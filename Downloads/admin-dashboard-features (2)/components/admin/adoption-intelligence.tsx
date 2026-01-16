"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Users, BookOpen, Target, Zap } from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

console.log("[v0] Adoption Intelligence rendering")

const adoptionTrendData = [
  { week: "W1", teachers: 68, students: 72 },
  { week: "W2", teachers: 73, students: 76 },
  { week: "W3", teachers: 78, students: 81 },
  { week: "W4", teachers: 85, students: 87 },
  { week: "W5", teachers: 91, students: 92 },
]

const featureUtilization = [
  { feature: "Homework", usage: 94 },
  { feature: "Quiz", usage: 87 },
  { feature: "Projects", usage: 72 },
  { feature: "Engagement", usage: 85 },
]

export function AdoptionIntelligence() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Adoption & Usage Intelligence</h1>
        <p className="text-muted-foreground mt-2">
          Track platform adoption, feature utilization, and engagement metrics
        </p>
      </div>

      {/* Key Adoption Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Teacher Adoption Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">91.3%</div>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+7.8% this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Student Active Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">92.1%</div>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+6.4% this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Daily Active Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">2,687</div>
            <p className="text-xs text-muted-foreground mt-1">94% of total users</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="h-4 w-4" />
              Feature Adoption Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-4">84.5%</div>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+5.2% this month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Adoption Trends */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Adoption Rate Trends</CardTitle>
          <CardDescription>Teacher and student platform adoption over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              teachers: {
                label: "Teachers",
                color: "hsl(var(--chart-1))",
              },
              students: {
                label: "Students",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={adoptionTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="teachers"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-1))", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="students"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-2))", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Feature Utilization */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Feature Utilization Analysis</CardTitle>
          <CardDescription>Usage rates across platform features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {featureUtilization.map((item) => (
              <div key={item.feature}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">{item.feature}</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">{item.usage}%</span>
                </div>
                <Progress value={item.usage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Usage Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Homework Feature</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Teachers Using</span>
              <span className="text-lg font-bold text-foreground">119/127</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Adoption Rate</span>
              <span className="text-lg font-bold text-success">94%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Avg. Usage/Week</span>
              <span className="text-lg font-bold text-primary">8.3</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Quiz Feature</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Teachers Using</span>
              <span className="text-lg font-bold text-foreground">110/127</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Adoption Rate</span>
              <span className="text-lg font-bold text-warning">87%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Avg. Usage/Week</span>
              <span className="text-lg font-bold text-primary">6.7</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Projects Feature</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Teachers Using</span>
              <span className="text-lg font-bold text-foreground">91/127</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Adoption Rate</span>
              <span className="text-lg font-bold text-chart-4">72%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Avg. Usage/Week</span>
              <span className="text-lg font-bold text-primary">4.2</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Engagement Insights */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Platform Engagement Insights</CardTitle>
          <CardDescription>What's working and what needs attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-success/10 border border-success/20">
              <div className="flex items-start gap-2">
                <TrendingUp className="h-4 w-4 text-success mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">High Engagement</p>
                  <p className="text-sm text-muted-foreground">
                    Homework feature has 94% adoption with consistent daily usage. Teachers report high satisfaction.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <div className="flex items-start gap-2">
                <Target className="h-4 w-4 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Growth Opportunity</p>
                  <p className="text-sm text-muted-foreground">
                    Project-based learning feature at 72%. Consider additional training sessions to boost adoption.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-start gap-2">
                <Zap className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Trending Feature</p>
                  <p className="text-sm text-muted-foreground">
                    Engagement tools showing 23% increase in usage this week after recent updates.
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
