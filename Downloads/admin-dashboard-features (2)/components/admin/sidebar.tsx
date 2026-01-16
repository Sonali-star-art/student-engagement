"use client"

import {
  LayoutDashboard,
  Users,
  TrendingUp,
  GraduationCap,
  Building2,
  Scale,
  Activity,
  AlertTriangle,
  Calendar,
  BarChart3,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

const navigation = [
  { id: "executive", label: "Executive Summary", icon: LayoutDashboard, badge: "WOW" },
  { id: "allocation", label: "Teacher Allocation", icon: Users },
  { id: "teacher-performance", label: "Teacher Performance", icon: TrendingUp, badge: "WOW" },
  { id: "class-performance", label: "Class Performance", icon: GraduationCap },
  { id: "institution-health", label: "Institution Health", icon: Building2 },
  { id: "workload", label: "Workload Balance", icon: Scale },
  { id: "adoption", label: "Adoption Intelligence", icon: Activity, badge: "WOW" },
  { id: "alerts", label: "Risk Alerts", icon: AlertTriangle },
  { id: "calendar", label: "Academic Calendar", icon: Calendar },
  { id: "impact", label: "Impact Analysis", icon: BarChart3, badge: "WOW" },
]

export function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-foreground">AMEP Admin</h1>
        <p className="text-sm text-muted-foreground mt-1">Management Portal</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              activeSection === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            <item.icon className="h-4 w-4" />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent text-accent-foreground font-semibold">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground">
          <div className="flex justify-between mb-1">
            <span>Platform Status</span>
            <span className="text-success">● Online</span>
          </div>
          <div className="text-[10px] text-muted-foreground/60">Last updated: Just now</div>
        </div>
      </div>
    </aside>
  )
}
