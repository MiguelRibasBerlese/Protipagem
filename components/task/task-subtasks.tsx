"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

const initialSubtasks: Subtask[] = [
  { id: "1", title: "Criar estrutura HTML semântica", completed: true },
  { id: "2", title: "Implementar seção Hero com animação", completed: true },
  { id: "3", title: "Desenvolver seção Sobre", completed: true },
  { id: "4", title: "Implementar seção Serviços", completed: false },
  { id: "5", title: "Adicionar formulário de contato", completed: false },
];

export function TaskSubtasks() {
  const [subtasks, setSubtasks] = useState<Subtask[]>(initialSubtasks);

  const completedCount = subtasks.filter((s) => s.completed).length;
  const progress = (completedCount / subtasks.length) * 100;

  const toggleSubtask = (id: string) => {
    setSubtasks((prev) =>
      prev.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s))
    );
  };

  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Subtarefas
          </h3>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">
              {completedCount}/{subtasks.length} concluídas
            </span>
            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1ABC9C] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {subtasks.map((subtask) => (
            <div
              key={subtask.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Checkbox
                id={subtask.id}
                checked={subtask.completed}
                onCheckedChange={() => toggleSubtask(subtask.id)}
                className="data-[state=checked]:bg-[#1ABC9C] data-[state=checked]:border-[#1ABC9C]"
              />
              <label
                htmlFor={subtask.id}
                className={`flex-1 cursor-pointer ${
                  subtask.completed
                    ? "text-gray-400 line-through"
                    : "text-gray-700"
                }`}
              >
                {subtask.title}
              </label>
            </div>
          ))}
        </div>

        <button className="flex items-center gap-2 text-[#1ABC9C] hover:text-[#17a589] text-sm font-medium pt-2">
          <Plus className="w-4 h-4" />
          Adicionar subtarefa
        </button>
      </CardContent>
    </Card>
  );
}
