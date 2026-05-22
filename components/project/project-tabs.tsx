"use client"

import { cn } from "@/lib/utils"

const tabs = [
  { id: "kanban", label: "Kanban" },
  { id: "lista", label: "Lista" },
  { id: "calendario", label: "Calendário" },
  { id: "financeiro", label: "Financeiro" },
  { id: "chat", label: "Chat" },
]

interface ProjectTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function ProjectTabs({ activeTab, onTabChange }: ProjectTabsProps) {
  return (
    <div className="border-b border-gray-200 bg-white px-6">
      <nav className="flex gap-6" aria-label="Tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative py-3 text-sm font-medium transition-colors",
              activeTab === tab.id
                ? "text-[#1ABC9C]"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#1ABC9C]" />
            )}
          </button>
        ))}
      </nav>
    </div>
  )
}
