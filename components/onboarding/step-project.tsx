"use client";

import { FolderPlus, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface StepProjectProps {
  onComplete: () => void;
  onSkip: () => void;
}

export function StepProject({ onComplete, onSkip }: StepProjectProps) {
  return (
    <div className="w-full max-w-[480px] mx-auto space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-[#E8FAF6] rounded-full flex items-center justify-center mb-4">
          <FolderPlus className="w-8 h-8 text-[#1ABC9C]" />
        </div>
        <h1 className="text-[28px] font-bold text-[#1A2332]">Crie seu primeiro projeto</h1>
        <p className="text-[#6B7280] mt-1">
          Vamos começar com o que importa
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="projectName">Nome do projeto</Label>
          <Input
            id="projectName"
            placeholder="Ex: Redesign Site Institucional"
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="client">Cliente</Label>
          <Input
            id="client"
            placeholder="Nome do cliente"
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="deadline">Prazo</Label>
          <div className="relative">
            <Input
              id="deadline"
              type="date"
              className="h-11"
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-4">
        <Button
          onClick={onComplete}
          className="w-full h-11 bg-[#1ABC9C] hover:bg-[#17a589] text-white font-bold"
        >
          Criar projeto e entrar →
        </Button>
        <button
          onClick={onSkip}
          className="w-full text-sm text-gray-500 hover:text-gray-700"
        >
          Explorar o MintBoard primeiro
        </button>
      </div>
    </div>
  );
}
