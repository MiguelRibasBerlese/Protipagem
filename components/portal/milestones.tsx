"use client";

import { Calendar } from "lucide-react";

interface Milestone {
  id: string;
  date: string;
  name: string;
}

interface MilestonesProps {
  milestones: Milestone[];
}

export function Milestones({ milestones }: MilestonesProps) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-[#1A2332] mb-4">
        Próximos Marcos
      </h2>
      <div className="space-y-3">
        {milestones.map((milestone) => (
          <div
            key={milestone.id}
            className="flex items-center gap-3 p-3 rounded-lg border border-[#E5E7EB] bg-white"
          >
            <div className="w-8 h-8 rounded-lg bg-[#E8FAF6] flex items-center justify-center">
              <Calendar className="h-4 w-4 text-[#1ABC9C]" />
            </div>
            <div>
              <span className="text-sm font-medium text-[#1ABC9C]">
                {milestone.date}
              </span>
              <p className="text-sm text-[#1A2332]">{milestone.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
