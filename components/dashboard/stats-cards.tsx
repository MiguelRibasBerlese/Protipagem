import { FolderOpen, CheckSquare, DollarSign, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    label: "Projetos Ativos",
    value: "8",
    icon: FolderOpen,
    trend: "+2 este mês",
    trendType: "positive" as const,
  },
  {
    label: "Tarefas em Aberto",
    value: "34",
    icon: CheckSquare,
    trend: "12 atrasadas",
    trendType: "warning" as const,
  },
  {
    label: "Receita do Mês",
    value: "R$ 18.500",
    icon: DollarSign,
    trend: "+15% vs mês anterior",
    trendType: "positive" as const,
  },
  {
    label: "Clientes Ativos",
    value: "6",
    icon: Users,
    trend: "1 novo esta semana",
    trendType: "positive" as const,
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-[#E5E7EB] shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#6B7280]">{stat.label}</p>
              <stat.icon className="h-5 w-5 text-[#1ABC9C]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1A2332]">{stat.value}</p>
            <p
              className={`mt-1 text-xs ${
                stat.trendType === "positive" ? "text-[#1ABC9C]" : "text-amber-500"
              }`}
            >
              {stat.trend}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
