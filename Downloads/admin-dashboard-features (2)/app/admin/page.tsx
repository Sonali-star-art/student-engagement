"use client"

import { useState } from "react"
import { Sidebar } from "@/components/admin/sidebar"
import { ExecutiveDashboard } from "@/components/admin/executive-dashboard"
import { TeacherAllocation } from "@/components/admin/teacher-allocation"
import { TeacherPerformance } from "@/components/admin/teacher-performance"
import { ClassPerformance } from "@/components/admin/class-performance"
import { InstitutionHealth } from "@/components/admin/institution-health"
import { WorkloadBalance } from "@/components/admin/workload-balance"
import { AdoptionIntelligence } from "@/components/admin/adoption-intelligence"
import { RiskAlerts } from "@/components/admin/risk-alerts"
import { AcademicCalendar } from "@/components/admin/academic-calendar"
import { ImpactAnalysis } from "@/components/admin/impact-analysis"

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("executive")

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          {activeSection === "executive" && <ExecutiveDashboard />}
          {activeSection === "allocation" && <TeacherAllocation />}
          {activeSection === "teacher-performance" && <TeacherPerformance />}
          {activeSection === "class-performance" && <ClassPerformance />}
          {activeSection === "institution-health" && <InstitutionHealth />}
          {activeSection === "workload" && <WorkloadBalance />}
          {activeSection === "adoption" && <AdoptionIntelligence />}
          {activeSection === "alerts" && <RiskAlerts />}
          {activeSection === "calendar" && <AcademicCalendar />}
          {activeSection === "impact" && <ImpactAnalysis />}
        </div>
      </main>
    </div>
  )
}
