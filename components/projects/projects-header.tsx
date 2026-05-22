"use client"

import { Search, Plus, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface ProjectsHeaderProps {
  onNewProject: () => void
}

export function ProjectsHeader({ onNewProject }: ProjectsHeaderProps) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-[#1A2332]">Projetos</h1>
        <p className="text-sm text-[#6B7280]">Todos os projetos da sua organização</p>
      </div>
      <div className="flex items-center gap-3 mt-4 sm:mt-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
          <Input
            placeholder="Buscar projeto..."
            className="pl-9 w-[200px] border-[#E5E7EB] focus-visible:ring-[#1ABC9C]"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="border-[#E5E7EB] text-[#6B7280]">
              Status
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Todos</DropdownMenuItem>
            <DropdownMenuItem>Em andamento</DropdownMenuItem>
            <DropdownMenuItem>Em revisão</DropdownMenuItem>
            <DropdownMenuItem>Concluídos</DropdownMenuItem>
            <DropdownMenuItem>Atrasados</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button 
          onClick={onNewProject}
          className="bg-[#1ABC9C] hover:bg-[#17a88a] text-white"
        >
          <Plus className="mr-2 h-4 w-4" />
          Novo Projeto
        </Button>
      </div>
    </div>
  )
}
