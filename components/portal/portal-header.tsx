"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface PortalHeaderProps {
  agencyName: string;
  clientName: string;
}

export function PortalHeader({ agencyName, clientName }: PortalHeaderProps) {
  const initials = clientName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="w-full bg-white border-b border-[#E5E7EB] px-4 py-3 md:px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-lg" />
          <span className="font-semibold text-[#1A2332] hidden sm:block">
            {agencyName}
          </span>
        </div>

        <span className="text-sm text-[#1ABC9C] font-medium">MintBoard</span>

        <div className="flex items-center gap-3">
          <span className="text-sm text-[#1A2332] hidden sm:block">
            Olá, {clientName.split(" ")[0]}
          </span>
          <Avatar className="h-9 w-9 bg-[#1ABC9C]">
            <AvatarFallback className="bg-[#1ABC9C] text-white text-sm font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
