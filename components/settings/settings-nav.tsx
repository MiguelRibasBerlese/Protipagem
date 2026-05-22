"use client";

import { Building2, CreditCard, Bell, Shield, Puzzle } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "organizacao", label: "Organização", icon: Building2 },
  { id: "plano", label: "Plano e Cobrança", icon: CreditCard },
  { id: "notificacoes", label: "Notificações", icon: Bell },
  { id: "seguranca", label: "Segurança", icon: Shield },
  { id: "integracoes", label: "Integrações", icon: Puzzle },
];

interface SettingsNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function SettingsNav({ activeTab, onTabChange }: SettingsNavProps) {
  return (
    <nav className="w-[220px] flex-shrink-0 space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left",
              isActive
                ? "bg-[#E8FAF6] text-[#1A2332] border-l-[3px] border-[#1ABC9C]"
                : "text-[#6B7280] hover:bg-gray-50 hover:text-[#1A2332]"
            )}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
