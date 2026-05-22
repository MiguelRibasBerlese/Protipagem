"use client";

import { ArrowLeft, MoreHorizontal, ChevronDown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statuses = [
  { label: "A Fazer", color: "bg-gray-100 text-gray-700" },
  { label: "Em Progresso", color: "bg-[#E8FAF6] text-[#1ABC9C]" },
  { label: "Em Revisão", color: "bg-purple-100 text-purple-700" },
  { label: "Aprovado", color: "bg-blue-100 text-blue-700" },
  { label: "Concluído", color: "bg-green-100 text-green-700" },
];

export function TaskHeader() {
  return (
    <div className="space-y-3">
      <Link
        href="/dashboard/projetos/1"
        className="inline-flex items-center gap-1 text-[#1ABC9C] hover:text-[#17a589] text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Kanban
      </Link>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          <span className="hover:text-[#1ABC9C] cursor-pointer">Projetos</span>
          <span className="mx-2">/</span>
          <span className="hover:text-[#1ABC9C] cursor-pointer">
            Site Institucional — Theodora Joias
          </span>
          <span className="mx-2">/</span>
          <span className="text-gray-700 font-medium">Desenvolver Homepage</span>
        </p>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-8 px-3 bg-[#E8FAF6] text-[#1ABC9C] hover:bg-[#d0f5ed] font-medium text-sm"
              >
                Em Progresso
                <ChevronDown className="w-4 h-4 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {statuses.map((status) => (
                <DropdownMenuItem key={status.label} className="cursor-pointer">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}
                  >
                    {status.label}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <span className="px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
            P0 Urgente
          </span>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Duplicar tarefa</DropdownMenuItem>
              <DropdownMenuItem>Mover para outro projeto</DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                Excluir tarefa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
