"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertCircle, CheckCircle2, TrendingUp } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

console.log("[v0] Workload Balance rendering")

const workloadData = [
  { teacher: "Dr. Johnson", classes: 5, students: 142, hours: 28, status: "optimal" },
  { teacher: "Prof. Chen", classes: 3, students: 87, hours: 18, status: "optimal" },
  { teacher: "Ms. Rodriguez", classes: 6, students: 178, hours: 35, status: "high" },
  { teacher: "Mr. Kumar", classes: 4, students: 112, hours: 24, status: "optimal" },
  { teacher: "Dr. Williams", classes: 2, students: 56, hours: 12, status: "low" },
]

const teacherLoadChart = [
  { teacher: "Johnson", load: 85 },
  { teacher: "Chen", load: 68 },
  { teacher: "Rodriguez", load: 95 },
  { teacher: "Kumar", load: 75 },
  { teacher: "Williams", load: 45 },
]

export function WorkloadBalance() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Teacher Workload & Coverage Balance</h1>
        <p className="text-muted-foreground mt-2">
          Monitor teacher load, prevent burnout, and ensure quality distribution
        </p>
      </div>

      {/* Workload Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Optimal Workload</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">89</div>
            <p className="text-xs text-muted-foreground mt-1">Teachers (70%)</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Overloaded</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">23</div>
            <p className="text-xs text-muted-foreground mt-1">Teachers (18%)</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Underutilized</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">15</div>
            <p className="text-xs text-muted-foreground mt-1">Teachers (12%)</p>
          </CardContent>
        </Card>
      </div>

      {/* Teacher Load Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Teacher Load Distribution</CardTitle>
          <CardDescription>Workload percentage across teaching staff</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              load: {
                label: "Workload %",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teacherLoadChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="teacher" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="load" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Detailed Teacher Workload */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Individual Teacher Workload Analysis</CardTitle>
          <CardDescription>Detailed breakdown of teaching assignments and hours</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {workloadData.map((teacher) => (
              <div
                key={teacher.teacher}
                className="p-4 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-foreground">{teacher.teacher}</h3>
                    {teacher.status === "optimal" && (
                      <Badge variant="outline" className="border-success text-success gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Optimal
                      </Badge>
                    )}
                    {teacher.status === "high" && (
                      <Badge variant="outline" className="border-warning text-warning gap-1">
                        <AlertCircle className="h-3 w-3" />
                        High Load
                      </Badge>
                    )}
                    {teacher.status === "low" && (
                      <Badge variant="outline" className="border-primary text-primary gap-1">
                        <TrendingUp className="h-3 w-3" />
                        Available
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{teacher.hours}h</p>
                    <p className="text-xs text-muted-foreground">per week</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Classes</p>
                    <p className="text-lg font-semibold text-foreground">{teacher.classes}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total Students</p>
                    <p className="text-lg font-semibold text-foreground">{teacher.students}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Avg. per Class</p>
                    <p className="text-lg font-semibold text-foreground">
                      {Math.round(teacher.students / teacher.classes)}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Workload Capacity</span>
                    <span className="text-foreground font-medium">{Math.round((teacher.hours / 40) * 100)}%</span>
                  </div>
                  <Progress value={(teacher.hours / 40) * 100} className="h-1.5" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Workload Balancing Recommendations</CardTitle>
          <CardDescription>AI-driven suggestions for optimal distribution</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">High Load Alert</p>
                  <p className="text-sm text-muted-foreground">
                    Ms. Rodriguez is at 95% capacity. Consider redistributing 1-2 classes to Dr. Williams.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-start gap-2">
                <TrendingUp className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Optimization Opportunity</p>
                  <p className="text-sm text-muted-foreground">
                    Dr. Williams has capacity for 2 more classes. Consider assigning senior-level courses.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-success/10 border border-success/20">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-success mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Balanced Department</p>
                  <p className="text-sm text-muted-foreground">
                    Mathematics department workload is well-distributed across 8 teachers.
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
