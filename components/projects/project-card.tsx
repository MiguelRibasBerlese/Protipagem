"use client"

import { Calendar, MoreVertical, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

interface ProjectCardProps {
  project: {
    id: string
    clientName: string
    clientInitials: string
    clientColor: string
    projectName: string
    status: "Em andamento" | "Em revisão" | "Concluído" | "Atrasado"
    progress: number
    deadline: string
    isLate?: boolean
    taskCount: number
    team: { initials: string; color: string }[]
  }
}

const statusStyles = {
  "Em andamento": "bg-[#E8FAF6] text-[#1ABC9C]",
  "Em revisão": "bg-amber-50 text-amber-600",
  "Concluído": "bg-green-50 text-green-600",
  "Atrasado": "bg-red-50 text-red-600",
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold"
            style={{ backgroundColor: project.clientColor }}
          >
            {project.clientInitials}
          </div>
          <span className="text-sm text-[#6B7280]">{project.clientName}</span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4 text-[#6B7280]" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Editar</DropdownMenuItem>
            <DropdownMenuItem>Duplicar</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">Arquivar</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h3 className="font-semibold text-[#1A2332] mb-3 line-clamp-2">
        {project.projectName}
      </h3>

      <div className="flex items-center gap-2 mb-4">
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[project.status]}`}>
          {project.status}
        </span>
        <span className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs ${
          project.isLate ? "bg-red-50 text-red-600" : "bg-gray-100 text-[#6B7280]"
        }`}>
          <Calendar className="h-3 w-3" />
          {project.deadline}
        </span>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-[#6B7280]">Progresso</span>
          <span className="font-medium text-[#1A2332]">{project.progress}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${project.status === "Concluído" ? "bg-green-500" : "bg-[#1ABC9C]"}`}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {project.team.slice(0, 3).map((member, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-semibold"
                style={{ backgroundColor: member.color }}
              >
                {member.initials}
              </div>
            ))}
          </div>
          <span className="text-xs text-[#6B7280]">{project.taskCount} tarefas</span>
        </div>
        <Link
          href={`/dashboard/projetos/${project.id}`}
          className="text-[#1ABC9C] text-sm font-medium hover:underline flex items-center gap-1"
        >
          Ver projeto
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  )
}
