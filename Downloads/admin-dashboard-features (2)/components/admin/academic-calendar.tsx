"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Plus, Edit, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const calendarEvents = [
  {
    id: 1,
    name: "Summer Break",
    type: "holiday",
    startDate: "Jun 1, 2024",
    endDate: "Jun 30, 2024",
    status: "upcoming",
  },
  {
    id: 2,
    name: "Mid-Term Exams",
    type: "exam",
    startDate: "Jul 15, 2024",
    endDate: "Jul 25, 2024",
    status: "upcoming",
  },
  {
    id: 3,
    name: "Teacher Training Week",
    type: "event",
    startDate: "Aug 5, 2024",
    endDate: "Aug 9, 2024",
    status: "upcoming",
  },
  {
    id: 4,
    name: "Winter Break",
    type: "holiday",
    startDate: "Dec 20, 2024",
    endDate: "Jan 5, 2025",
    status: "planned",
  },
  {
    id: 5,
    name: "Annual Day Celebration",
    type: "event",
    startDate: "Mar 15, 2025",
    endDate: "Mar 15, 2025",
    status: "planned",
  },
]

export function AcademicCalendar() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground text-balance">Academic Calendar & Policy Control</h1>
          <p className="text-muted-foreground mt-2">Manage school holidays, exam periods, and academic timelines</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Event
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">Add Calendar Event</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Create a new academic calendar event
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="event-name" className="text-foreground">
                  Event Name
                </Label>
                <Input
                  id="event-name"
                  placeholder="e.g., Winter Break"
                  className="bg-background border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-type" className="text-foreground">
                  Event Type
                </Label>
                <Select>
                  <SelectTrigger id="event-type" className="bg-background border-border text-foreground">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="holiday">Holiday</SelectItem>
                    <SelectItem value="exam">Exam Period</SelectItem>
                    <SelectItem value="event">School Event</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start-date" className="text-foreground">
                    Start Date
                  </Label>
                  <Input id="start-date" type="date" className="bg-background border-border text-foreground" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-date" className="text-foreground">
                    End Date
                  </Label>
                  <Input id="end-date" type="date" className="bg-background border-border text-foreground" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
                className="border-border text-foreground"
              >
                Cancel
              </Button>
              <Button onClick={() => setIsAddDialogOpen(false)}>Create Event</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Holidays</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">24 days</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Exam Periods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">3</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Teaching Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">180</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">12</div>
          </CardContent>
        </Card>
      </div>

      {/* Calendar Events */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Academic Year Events</CardTitle>
          <CardDescription>Manage holidays, exams, and important dates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {calendarEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className={`p-2 rounded-lg ${
                      event.type === "holiday"
                        ? "bg-success/20"
                        : event.type === "exam"
                          ? "bg-warning/20"
                          : "bg-primary/20"
                    }`}
                  >
                    <Calendar
                      className={`h-5 w-5 ${
                        event.type === "holiday"
                          ? "text-success"
                          : event.type === "exam"
                            ? "text-warning"
                            : "text-primary"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{event.name}</h3>
                      <Badge
                        variant="outline"
                        className={
                          event.type === "holiday"
                            ? "border-success text-success"
                            : event.type === "exam"
                              ? "border-warning text-warning"
                              : "border-primary text-primary"
                        }
                      >
                        {event.type}
                      </Badge>
                      <Badge variant="outline" className="border-border text-muted-foreground">
                        {event.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {event.startDate} {event.startDate !== event.endDate && `- ${event.endDate}`}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Impact */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">System-Wide Impact</CardTitle>
          <CardDescription>How calendar changes propagate through the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Automatic Schedule Adjustment</p>
                  <p className="text-sm text-muted-foreground">
                    All teacher schedules and student plans automatically adjust based on calendar changes
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-success/10 border border-success/20">
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-success mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Notification System</p>
                  <p className="text-sm text-muted-foreground">
                    All users receive instant notifications when calendar events are added or modified
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Syllabus Recalculation</p>
                  <p className="text-sm text-muted-foreground">
                    Curriculum timelines automatically recalculate to accommodate holiday and exam schedule changes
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
