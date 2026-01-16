"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, BookOpen, CheckCircle2, Users, Target } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

console.log("[v0] Institution Health rendering")

const subjectQuizData = [
  { subject: "Math", quizzes: 45 },
  { subject: "Physics", quizzes: 38 },
  { subject: "Chemistry", quizzes: 42 },
  { subject: "English", quizzes: 51 },
  { subject: "History", quizzes: 33 },
]

const engagementDistribution = [
  { category: "Active", count: 2145, percentage: 75 },
  { category: "Passive", count: 571, percentage: 20 },
  { category: "At Risk", count: 129, percentage: 5 },
]

export function InstitutionHealth() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Institution-Wide Learning Health</h1>
        <p className="text-muted-foreground mt-2">
          Unified view of academic activity, engagement, and learning adoption
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="h-4 w-4" />
              Total Quizzes Conducted
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">2,847</div>
            <p className="text-xs text-muted-foreground mt-1">Across all subjects</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Homework Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">89.7%</div>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+3.2% this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Project-Based Learning
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">567</div>
            <p className="text-xs text-muted-foreground mt-1">Active projects</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Active Students
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">2,145</div>
            <p className="text-xs text-muted-foreground mt-1">75% of total students</p>
          </CardContent>
        </Card>
      </div>

      {/* Quiz Activity by Subject */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Quiz Activity by Subject/Class</CardTitle>
          <CardDescription>Total quizzes conducted across different subjects</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              quizzes: {
                label: "Quizzes",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectQuizData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="subject" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="quizzes" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Engagement Distribution */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Student Engagement Distribution</CardTitle>
          <CardDescription>Institution-wide engagement health metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {engagementDistribution.map((item) => (
              <div key={item.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        item.category === "Active"
                          ? "bg-success"
                          : item.category === "Passive"
                            ? "bg-warning"
                            : "bg-destructive"
                      }`}
                    />
                    <span className="text-sm font-medium text-foreground">{item.category} Students</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-foreground">{item.count}</span>
                    <span className="text-sm text-muted-foreground ml-2">({item.percentage}%)</span>
                  </div>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Activity Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Homework Trends</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Assigned this week</span>
              <span className="text-lg font-bold text-foreground">342</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Completed</span>
              <span className="text-lg font-bold text-success">307</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Completion Rate</span>
              <span className="text-lg font-bold text-foreground">89.7%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Project-Based Learning</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Active Projects</span>
              <span className="text-lg font-bold text-foreground">567</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Completed</span>
              <span className="text-lg font-bold text-success">1,234</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Adoption Rate</span>
              <span className="text-lg font-bold text-primary">78.3%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Engagement Tools</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Quiz Participation</span>
              <span className="text-lg font-bold text-foreground">87.5%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Discussion Posts</span>
              <span className="text-lg font-bold text-warning">1,892</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Peer Reviews</span>
              <span className="text-lg font-bold text-chart-4">743</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
