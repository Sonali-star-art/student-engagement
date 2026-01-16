"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, TrendingDown, Clock, Bell, ArrowRight } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "engagement",
    severity: "high",
    title: "Sharp Engagement Drop - Class 10-B",
    description:
      "Student engagement has dropped by 18% in the last week. Multiple students showing reduced participation.",
    metric: "-18%",
    timestamp: "2 hours ago",
    affected: "Class 10-B (28 students)",
  },
  {
    id: 2,
    type: "teacher",
    severity: "medium",
    title: "Teacher Activity Below Threshold",
    description: "Prof. Michael Chen's activity has fallen below expected levels. No homework assigned in 5 days.",
    metric: "42%",
    timestamp: "5 hours ago",
    affected: "Prof. Michael Chen",
  },
  {
    id: 3,
    type: "syllabus",
    severity: "high",
    title: "Syllabus Completion Risk - Physics Dept",
    description: "Physics department is 12% behind schedule. Risk of not completing curriculum before exams.",
    metric: "-12%",
    timestamp: "1 day ago",
    affected: "Physics (3 classes)",
  },
  {
    id: 4,
    type: "engagement",
    severity: "medium",
    title: "Declining Quiz Participation",
    description: "Quiz participation in Class 11-A has decreased from 92% to 76% over the past 2 weeks.",
    metric: "-16%",
    timestamp: "1 day ago",
    affected: "Class 11-A",
  },
  {
    id: 5,
    type: "teacher",
    severity: "low",
    title: "Homework Grading Delay",
    description: "Ms. Rodriguez has 47 ungraded assignments pending for more than 3 days.",
    metric: "47",
    timestamp: "2 days ago",
    affected: "Ms. Emily Rodriguez",
  },
]

export function RiskAlerts() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground text-balance">Early Risk & Alert System</h1>
          <p className="text-muted-foreground mt-2">Proactive monitoring for early administrative intervention</p>
        </div>
        <Button variant="outline" className="gap-2 border-border text-foreground bg-transparent">
          <Bell className="h-4 w-4" />
          Configure Alerts
        </Button>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-destructive/10 border-destructive/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-destructive flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              High Priority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">2</div>
            <p className="text-xs text-muted-foreground mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>

        <Card className="bg-warning/10 border-warning/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-warning flex items-center gap-2">
              <TrendingDown className="h-4 w-4" />
              Medium Priority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">2</div>
            <p className="text-xs text-muted-foreground mt-1">Action recommended soon</p>
          </CardContent>
        </Card>

        <Card className="bg-primary/10 border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-primary flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Low Priority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">1</div>
            <p className="text-xs text-muted-foreground mt-1">Monitor and track</p>
          </CardContent>
        </Card>
      </div>

      {/* Alert List */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Active Alerts</CardTitle>
          <CardDescription>Real-time system alerts requiring administrative review</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                  alert.severity === "high"
                    ? "bg-destructive/5 border-destructive/30"
                    : alert.severity === "medium"
                      ? "bg-warning/5 border-warning/30"
                      : "bg-primary/5 border-primary/30"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className={`p-2 rounded-lg ${
                        alert.severity === "high"
                          ? "bg-destructive/20"
                          : alert.severity === "medium"
                            ? "bg-warning/20"
                            : "bg-primary/20"
                      }`}
                    >
                      <AlertTriangle
                        className={`h-5 w-5 ${
                          alert.severity === "high"
                            ? "text-destructive"
                            : alert.severity === "medium"
                              ? "text-warning"
                              : "text-primary"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{alert.title}</h3>
                        <Badge
                          variant="outline"
                          className={
                            alert.severity === "high"
                              ? "border-destructive text-destructive"
                              : alert.severity === "medium"
                                ? "border-warning text-warning"
                                : "border-primary text-primary"
                          }
                        >
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {alert.timestamp}
                        </span>
                        <span>Affected: {alert.affected}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 ml-4">
                    <div className="text-right">
                      <div
                        className={`text-2xl font-bold ${
                          alert.severity === "high"
                            ? "text-destructive"
                            : alert.severity === "medium"
                              ? "text-warning"
                              : "text-primary"
                        }`}
                      >
                        {alert.metric}
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="gap-1 border-border text-foreground bg-transparent">
                      View Details
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alert Configuration */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Alert Thresholds</CardTitle>
          <CardDescription>Configure when the system should trigger alerts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-border bg-secondary/30">
              <h4 className="font-semibold text-foreground mb-2">Engagement Drop Alert</h4>
              <p className="text-sm text-muted-foreground mb-3">Trigger when class engagement drops by more than:</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-destructive">15%</span>
                <span className="text-sm text-muted-foreground">in 7 days</span>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border bg-secondary/30">
              <h4 className="font-semibold text-foreground mb-2">Teacher Activity Alert</h4>
              <p className="text-sm text-muted-foreground mb-3">Trigger when activity falls below threshold:</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-warning">50%</span>
                <span className="text-sm text-muted-foreground">of expected</span>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border bg-secondary/30">
              <h4 className="font-semibold text-foreground mb-2">Syllabus Completion Alert</h4>
              <p className="text-sm text-muted-foreground mb-3">Trigger when behind schedule by more than:</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-destructive">10%</span>
                <span className="text-sm text-muted-foreground">of timeline</span>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border bg-secondary/30">
              <h4 className="font-semibold text-foreground mb-2">Grading Delay Alert</h4>
              <p className="text-sm text-muted-foreground mb-3">Trigger when assignments ungraded for:</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">3</span>
                <span className="text-sm text-muted-foreground">days or more</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
