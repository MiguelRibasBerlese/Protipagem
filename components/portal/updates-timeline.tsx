"use client";

import {
  Code,
  CheckCircle,
  FileText,
  Rocket,
} from "lucide-react";

interface Update {
  id: string;
  text: string;
  timeAgo: string;
  icon: "code" | "check" | "file" | "rocket";
}

interface UpdatesTimelineProps {
  updates: Update[];
}

const iconMap = {
  code: Code,
  check: CheckCircle,
  file: FileText,
  rocket: Rocket,
};

export function UpdatesTimeline({ updates }: UpdatesTimelineProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-[#1A2332] mb-4">
        Últimas Atualizações
      </h2>
      <div className="relative">
        <div className="absolute left-3 top-3 bottom-3 w-px bg-[#E5E7EB]" />
        <div className="space-y-4">
          {updates.map((update) => {
            const Icon = iconMap[update.icon];
            return (
              <div key={update.id} className="flex gap-4 relative">
                <div className="w-6 h-6 rounded-full bg-[#F3F4F6] flex items-center justify-center z-10">
                  <Icon className="h-3.5 w-3.5 text-[#6B7280]" />
                </div>
                <div className="flex-1 pb-1">
                  <p className="text-sm text-[#1A2332]">{update.text}</p>
                  <span className="text-xs text-[#9CA3AF]">{update.timeAgo}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
