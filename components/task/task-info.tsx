import { Calendar, Folder, AlertCircle } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export function TaskInfo() {
  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-5 space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Informações
        </h3>

        <div className="space-y-4">
          {/* Responsável */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Responsável</span>
            <div className="flex items-center gap-2">
              <Avatar className="w-6 h-6">
                <AvatarFallback className="bg-[#1ABC9C] text-white text-xs">
                  MB
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium text-[#1A2332]">
                Miguel Berlese
              </span>
              <button className="text-xs text-[#1ABC9C] hover:underline">
                alterar
              </button>
            </div>
          </div>

          {/* Projeto */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Projeto</span>
            <Link
              href="/dashboard/projetos/1"
              className="flex items-center gap-2 text-sm text-[#1ABC9C] hover:underline"
            >
              <Folder className="w-4 h-4" />
              Site Institucional — Theodora Joias
            </Link>
          </div>

          {/* Prazo */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Prazo</span>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-[#1A2332]">20 Jun 2026</span>
              <span className="flex items-center gap-1 text-xs text-red-600 font-medium">
                <AlertCircle className="w-3 h-3" />
                2 dias atrás
              </span>
            </div>
          </div>

          {/* Prioridade */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Prioridade</span>
            <span className="px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
              P0 — Urgente
            </span>
          </div>

          {/* Status */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Status</span>
            <span className="px-2.5 py-1 bg-[#E8FAF6] text-[#1ABC9C] rounded-full text-xs font-medium">
              Em Progresso
            </span>
          </div>

          {/* Criado em */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <span className="text-sm text-gray-500">Criado em</span>
            <span className="text-sm text-gray-600">
              10 Mai 2026 por Miguel
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
