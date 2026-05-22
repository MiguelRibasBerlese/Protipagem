"use client";

import { useState } from "react";
import { Users, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TeamMember {
  email: string;
  role: string;
}

interface StepTeamProps {
  onNext: () => void;
  onSkip: () => void;
}

export function StepTeam({ onNext, onSkip }: StepTeamProps) {
  const [members, setMembers] = useState<TeamMember[]>([
    { email: "joao@nexmint.com.br", role: "member" },
    { email: "beatriz@nexmint.com.br", role: "member" },
    { email: "", role: "member" },
  ]);

  const addMember = () => {
    setMembers([...members, { email: "", role: "member" }]);
  };

  const removeMember = (index: number) => {
    setMembers(members.filter((_, i) => i !== index));
  };

  const updateMember = (index: number, field: keyof TeamMember, value: string) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  return (
    <div className="w-full max-w-[480px] mx-auto space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-[#E8FAF6] rounded-full flex items-center justify-center mb-4">
          <Users className="w-8 h-8 text-[#1ABC9C]" />
        </div>
        <h1 className="text-[28px] font-bold text-[#1A2332]">Convide sua equipe</h1>
        <p className="text-[#6B7280] mt-1">
          Adicione membros agora ou depois
        </p>
      </div>

      <div className="space-y-3">
        {members.map((member, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="flex-1">
              <Input
                placeholder="email@empresa.com.br"
                value={member.email}
                onChange={(e) => updateMember(index, "email", e.target.value)}
                className="h-11"
              />
            </div>
            <Select
              value={member.role}
              onValueChange={(value) => updateMember(index, "role", value)}
            >
              <SelectTrigger className="w-28 h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="member">Membro</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
            {members.length > 1 && (
              <button
                onClick={() => removeMember(index)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}

        <button
          onClick={addMember}
          className="flex items-center gap-2 text-sm text-[#1ABC9C] hover:text-[#17a589] font-medium"
        >
          <Plus className="w-4 h-4" />
          Adicionar outro
        </button>
      </div>

      <div className="space-y-3 pt-4">
        <Button
          onClick={onNext}
          className="w-full h-11 bg-[#1ABC9C] hover:bg-[#17a589] text-white font-bold"
        >
          Convidar e continuar →
        </Button>
        <button
          onClick={onSkip}
          className="w-full text-sm text-gray-500 hover:text-gray-700"
        >
          Fazer isso depois
        </button>
      </div>
    </div>
  );
}
