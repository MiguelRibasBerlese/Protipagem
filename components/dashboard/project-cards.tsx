import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const projects = [
  {
    id: 1,
    client: "TechStart",
    name: "Redesign do E-commerce",
    progress: 75,
    deadline: "15 Jun 2026",
    status: "Em andamento",
    statusColor: "bg-[#1ABC9C]",
    responsible: { name: "Ana Silva", initials: "AS", avatar: "/avatars/ana.jpg" },
  },
  {
    id: 2,
    client: "Café Aroma",
    name: "Landing Page Promocional",
    progress: 90,
    deadline: "28 Mai 2026",
    status: "Em revisão",
    statusColor: "bg-amber-500",
    responsible: { name: "Pedro Costa", initials: "PC", avatar: "/avatars/pedro.jpg" },
  },
  {
    id: 3,
    client: "FitLife",
    name: "App Mobile Fitness",
    progress: 35,
    deadline: "10 Mai 2026",
    status: "Atrasado",
    statusColor: "bg-red-500",
    responsible: { name: "Carla Mendes", initials: "CM", avatar: "/avatars/carla.jpg" },
  },
]

export function ProjectCards() {
  return (
    <Card className="border-[#E5E7EB] shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold text-[#1A2332]">Projetos Ativos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-lg border border-[#E5E7EB] p-4 transition-colors hover:bg-[#E8FAF6]/30"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">{project.client}</p>
                <p className="mt-0.5 font-medium text-[#1A2332]">{project.name}</p>
              </div>
              <Badge className={`${project.statusColor} text-white text-xs`}>
                {project.status}
              </Badge>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <span>Progresso</span>
                <span>{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="mt-1.5 h-2 bg-[#E5E7EB] [&>div]:bg-[#1ABC9C]" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-xs text-[#6B7280]">Entrega: {project.deadline}</p>
              <Avatar className="h-6 w-6">
                <AvatarImage src={project.responsible.avatar} alt={project.responsible.name} />
                <AvatarFallback className="bg-[#1ABC9C] text-xs text-white">
                  {project.responsible.initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        ))}
        <Link
          href="/dashboard/projetos"
          className="mt-2 inline-block text-sm font-medium text-[#1ABC9C] hover:underline"
        >
          Ver todos os projetos &rarr;
        </Link>
      </CardContent>
    </Card>
  )
}
