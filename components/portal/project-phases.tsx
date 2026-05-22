"use client";

import { Check } from "lucide-react";

interface Phase {
  id: string;
  name: string;
  taskCount: number;
  completedTasks: number;
  status: "done" | "active" | "pending";
}

interface ProjectPhasesProps {
  phases: Phase[];
}

export function ProjectPhases({ phases }: ProjectPhasesProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-[#1A2332] mb-4">
        Etapas do Projeto
      </h2>
      <div className="space-y-3">
        {phases.map((phase) => {
          const percentage =
            phase.taskCount > 0
              ? Math.round((phase.completedTasks / phase.taskCount) * 100)
              : 0;

          return (
            <div
              key={phase.id}
              className={`p-4 rounded-lg border ${
                phase.status === "active"
                  ? "border-[#1ABC9C] bg-[#E8FAF6]"
                  : "border-[#E5E7EB] bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  {phase.status === "done" ? (
                    <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  ) : phase.status === "active" ? (
                    <div className="w-6 h-6 rounded-full bg-[#1ABC9C] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-[#E5E7EB]" />
                  )}
                  <span
                    className={`font-medium ${
                      phase.status === "pending"
                        ? "text-[#9CA3AF]"
                        : "text-[#1A2332]"
                    }`}
                  >
                    {phase.name}
                  </span>
                </div>
                <span className="text-sm text-[#6B7280]">
                  {phase.completedTasks}/{phase.taskCount} tarefas
                </span>
              </div>
              <div className="ml-9">
                <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      phase.status === "done"
                        ? "bg-[#10B981]"
                        : phase.status === "active"
                          ? "bg-[#1ABC9C]"
                          : "bg-[#E5E7EB]"
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-xs text-[#9CA3AF] mt-1 block">
                  {percentage}% concluído
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
