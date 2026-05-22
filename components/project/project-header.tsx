"use client"

import Link from "next/link"
import { ArrowLeft, Calendar, User, FileText, Sparkles, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface ProjectHeaderProps {
  onToggleAI: () => void
}

export function ProjectHeader({ onToggleAI }: ProjectHeaderProps) {
  return (
    <div className="border-b border-gray-200 bg-white px-6 py-4">
      {/* Back link */}
      <Link 
        href="/dashboard/projetos" 
        className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-[#1ABC9C] hover:text-[#16a085] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Projetos
      </Link>

      {/* Main header row */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          {/* Title and badges */}
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h1 className="text-2xl font-bold text-[#1A2332]">
              Site Institucional — Theodora Joias
            </h1>
            <Badge variant="outline" className="border-gray-300 text-gray-600 gap-1">
              <User className="h-3 w-3" />
              Cliente: Theodora Joias
            </Badge>
            <Badge className="bg-[#1ABC9C] text-white hover:bg-[#16a085]">
              Em andamento
            </Badge>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-4 mb-2">
            <div className="flex items-center gap-2 flex-1 max-w-xs">
              <Progress value={65} className="h-2 bg-gray-200 [&>div]:bg-[#1ABC9C]" />
              <span className="text-sm font-medium text-gray-600 whitespace-nowrap">65% concluído</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              Prazo: 30 Jun 2026
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-[#1ABC9C] text-[#1ABC9C] hover:bg-[#E8FAF6]">
            <FileText className="h-4 w-4 mr-2" />
            Relatório PDF
          </Button>
          <Button 
            className="bg-[#1ABC9C] text-white hover:bg-[#16a085]"
            onClick={onToggleAI}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Resumo IA
          </Button>
          <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
            <UserPlus className="h-4 w-4 mr-2" />
            Convidar Cliente
          </Button>
        </div>
      </div>
    </div>
  )
}
