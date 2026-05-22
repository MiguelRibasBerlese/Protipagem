"use client";

import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User } from "lucide-react";

interface PortalHeroProps {
  projectName: string;
  status: string;
  progress: number;
  startDate: string;
  deadline: string;
  responsible: string;
}

export function PortalHero({
  projectName,
  status,
  progress,
  startDate,
  deadline,
  responsible,
}: PortalHeroProps) {
  return (
    <section className="bg-[#E8FAF6] px-4 py-8 md:px-6 md:py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <h1 className="text-2xl md:text-[32px] font-bold text-[#1A2332] text-balance">
            {projectName}
          </h1>
          <Badge className="bg-[#1ABC9C] hover:bg-[#1ABC9C] text-white w-fit">
            {status}
          </Badge>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#6B7280]">Progresso do projeto</span>
            <span className="text-lg font-bold text-[#1A2332]">
              {progress}% concluído
            </span>
          </div>
          <div className="w-full h-3 bg-white rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1ABC9C] rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm">
            <Calendar className="h-4 w-4 text-[#6B7280]" />
            <span className="text-[#1A2332]">Início: {startDate}</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm">
            <Clock className="h-4 w-4 text-[#6B7280]" />
            <span className="text-[#1A2332]">Prazo: {deadline}</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm">
            <User className="h-4 w-4 text-[#6B7280]" />
            <span className="text-[#1A2332]">Responsável: {responsible}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
