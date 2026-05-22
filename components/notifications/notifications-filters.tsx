"use client"

import { useState } from "react"
import { Calendar, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type FilterTab = "all" | "unread" | "approvals" | "tasks" | "ai" | "system"

const tabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "Todas" },
  { key: "unread", label: "Não lidas" },
  { key: "approvals", label: "Aprovações" },
  { key: "tasks", label: "Tarefas" },
  { key: "ai", label: "IA" },
  { key: "system", label: "Sistema" },
]

export function NotificationsFilters({
  activeTab,
  onTabChange,
}: {
  activeTab: FilterTab
  onTabChange: (tab: FilterTab) => void
}) {
  return (
    <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
      <div className="flex gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={cn(
              "px-4 py-2 text-sm rounded-lg transition-colors",
              activeTab === tab.key
                ? "bg-[#E8FAF6] text-[#1ABC9C] font-medium"
                : "text-[#6B7280] hover:bg-gray-50"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <Button variant="outline" className="text-[#6B7280] border-[#E5E7EB]">
        <Calendar className="h-4 w-4 mr-2" />
        Período
        <ChevronDown className="h-4 w-4 ml-2" />
      </Button>
    </div>
  )
}
