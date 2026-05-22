"use client"

import { MoreHorizontal } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const members = [
  {
    name: "Miguel Berlese",
    initials: "MB",
    role: "Admin",
    roleColor: "bg-[#1A2332] text-white",
    email: "miguel@nexmint.com.br",
    since: "Jan 2024",
    projects: 6,
    tasks: 12,
    online: true,
    avatarBg: "bg-[#1ABC9C]",
  },
  {
    name: "João Silva",
    initials: "JS",
    role: "Membro",
    roleColor: "bg-[#E8FAF6] text-[#1ABC9C]",
    email: "joao@nexmint.com.br",
    since: "Fev 2024",
    projects: 4,
    tasks: 8,
    online: true,
    avatarBg: "bg-blue-500",
  },
  {
    name: "Beatriz Costa",
    initials: "BC",
    role: "Membro",
    roleColor: "bg-[#E8FAF6] text-[#1ABC9C]",
    email: "beatriz@nexmint.com.br",
    since: "Mar 2024",
    projects: 3,
    tasks: 15,
    online: false,
    avatarBg: "bg-purple-500",
  },
  {
    name: "Carlos Mendes",
    initials: "CM",
    role: "Membro",
    roleColor: "bg-[#E8FAF6] text-[#1ABC9C]",
    email: "carlos@nexmint.com.br",
    since: "Abr 2024",
    projects: 2,
    tasks: 5,
    online: false,
    avatarBg: "bg-amber-500",
  },
]

export function MemberGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {members.map((member) => (
        <Card key={member.email} className="p-6 border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div
                  className={`w-14 h-14 rounded-full ${member.avatarBg} flex items-center justify-center text-white font-semibold text-lg`}
                >
                  {member.initials}
                </div>
                {member.online && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-[#1A2332]">{member.name}</h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${member.roleColor}`}
                  >
                    {member.role}
                  </span>
                </div>
                <p className="text-sm text-[#6B7280]">{member.email}</p>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Membro desde {member.since}
                </p>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Editar</DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">
                  Desativar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="mt-4 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-[#6B7280]">
              <span>{member.projects} projetos ativos</span>
              <span className="text-[#E5E7EB]">|</span>
              <span>{member.tasks} tarefas abertas</span>
            </div>
            <Button variant="ghost" size="sm" className="text-[#1ABC9C] hover:text-[#16a085]">
              Ver perfil
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
