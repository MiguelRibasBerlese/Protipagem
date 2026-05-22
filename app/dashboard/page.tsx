import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { ProjectCards } from "@/components/dashboard/project-cards"
import { OverdueTasks } from "@/components/dashboard/overdue-tasks"
import { RecentActivity } from "@/components/dashboard/recent-activity"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A2332]">Bom dia, Miguel 👋</h1>
          <p className="mt-1 text-[#6B7280]">Aqui está o resumo da sua agência hoje.</p>
        </div>
        <Button className="w-fit bg-[#1ABC9C] text-white hover:bg-[#1ABC9C]/90">
          <Plus className="mr-2 h-4 w-4" />
          Novo Projeto
        </Button>
      </div>

      {/* Stats */}
      <StatsCards />

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column - Projects */}
        <ProjectCards />

        {/* Right Column - Tasks + Activity */}
        <div className="space-y-6">
          <OverdueTasks />
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
