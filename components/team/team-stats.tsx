"use client"

import { Users, Eye, Mail } from "lucide-react"
import { Card } from "@/components/ui/card"

const stats = [
  {
    label: "Membros Ativos",
    value: 4,
    icon: Users,
    color: "text-[#1ABC9C]",
    bg: "bg-[#E8FAF6]",
  },
  {
    label: "Clientes no Portal",
    value: 3,
    icon: Eye,
    color: "text-[#1ABC9C]",
    bg: "bg-[#E8FAF6]",
  },
  {
    label: "Convites Pendentes",
    value: 2,
    icon: Mail,
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
]

export function TeamStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-5 border-[#E5E7EB]">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-lg ${stat.bg}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1A2332]">{stat.value}</p>
              <p className="text-sm text-[#6B7280]">{stat.label}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
