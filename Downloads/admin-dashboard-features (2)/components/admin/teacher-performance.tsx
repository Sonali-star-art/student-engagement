"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Clock, BookOpen, Users, Target } from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

console.log("[v0] Teacher Performance rendering")

const performanceData = [
  { week: "W1", completion: 92, engagement: 88 },
  { week: "W2", completion: 89, engagement: 91 },
  { week: "W3", completion: 94, engagement: 87 },
  { week: "W4", completion: 91, engagement: 93 },
]

const teacherMetrics = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    lectureCompletion: 94,
    homeworkConsistency: 92,
    studentEngagement: 88,
    curriculumAdherence: 96,
    timeliness: 91,
    trend: "up",
  },
  {
    id: 2,
    name: "Prof. Michael Chen",
    lectureCompletion: 88,
    homeworkConsistency: 90,
    studentEngagement: 85,
    curriculumAdherence: 92,
    timeliness: 87,
    trend: "up",
  },
  {
    id: 3,
    name: "Ms. Emily Rodriguez",
    lectureCompletion: 96,
    homeworkConsistency: 94,
    studentEngagement: 92,
    curriculumAdherence: 95,
    timeliness: 93,
    trend: "up",
  },
]

export function TeacherPerformance() {
  const [timeFilter, setTimeFilter] = useState("monthly")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Teacher Performance & Engagement Analytics</h1>
        <p className="text-muted-foreground mt-2">Neutral, data-driven view of teacher activity and effectiveness</p>
      </div>

      {/* Time Filter */}
      <Tabs value={timeFilter} onValueChange={setTimeFilter} className="w-full">
        <TabsList className="bg-secondary border-border">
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
            value="quarterly"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Quarterly
          </TabsTrigger>
        </TabsList>

        <TabsContent value={timeFilter} className="space-y-6 mt-6">
          {/* Performance Trends */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Overall Performance Trends</CardTitle>
                <CardDescription>Lecture completion vs student engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    completion: {
                      label: "Completion Rate",
                      color: "hsl(var(--chart-1))",
                    },
                    engagement: {
                      label: "Engagement",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[250px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="completion"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--chart-1))", r: 3 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="engagement"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--chart-2))", r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Key Performance Indicators</CardTitle>
                <CardDescription>Institution-wide teacher metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Avg. Lecture Completion</p>
                    <p className="text-2xl font-bold text-success">92.7%</p>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      <span>+3.2%</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Homework Consistency</p>
                    <p className="text-2xl font-bold text-primary">91.5%</p>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      <span>+2.8%</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Student Engagement</p>
                    <p className="text-2xl font-bold text-warning">88.3%</p>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      <span>+1.5%</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Curriculum Adherence</p>
                    <p className="text-2xl font-bold text-chart-4">94.2%</p>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      <span>+4.1%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Individual Teacher Performance Cards */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Individual Teacher Performance</CardTitle>
              <CardDescription>Evidence-based, trend-focused insights (No ranking shame)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {teacherMetrics.map((teacher) => (
                <div key={teacher.id} className="p-4 rounded-lg border border-border bg-secondary/30">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-foreground">{teacher.name}</h3>
                      {teacher.trend === "up" && (
                        <Badge variant="outline" className="border-success text-success gap-1">
                          <TrendingUp className="h-3 w-3" />
                          Improving
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-foreground">
                        {Math.round(
                          (teacher.lectureCompletion +
                            teacher.homeworkConsistency +
                            teacher.studentEngagement +
                            teacher.curriculumAdherence +
                            teacher.timeliness) /
                            5,
                        )}
                        %
                      </p>
                      <p className="text-xs text-muted-foreground">Overall Score</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          Lecture Completion
                        </span>
                        <span className="text-foreground font-medium">{teacher.lectureCompletion}%</span>
                      </div>
                      <Progress value={teacher.lectureCompletion} className="h-1.5" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Target className="h-3 w-3" />
                          Homework Consistency
                        </span>
                        <span className="text-foreground font-medium">{teacher.homeworkConsistency}%</span>
                      </div>
                      <Progress value={teacher.homeworkConsistency} className="h-1.5" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          Student Engagement
                        </span>
                        <span className="text-foreground font-medium">{teacher.studentEngagement}%</span>
                      </div>
                      <Progress value={teacher.studentEngagement} className="h-1.5" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          Curriculum Adherence
                        </span>
                        <span className="text-foreground font-medium">{teacher.curriculumAdherence}%</span>
                      </div>
                      <Progress value={teacher.curriculumAdherence} className="h-1.5" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Timeliness
                        </span>
                        <span className="text-foreground font-medium">{teacher.timeliness}%</span>
                      </div>
                      <Progress value={teacher.timeliness} className="h-1.5" />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
