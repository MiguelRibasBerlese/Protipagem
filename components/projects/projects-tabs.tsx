"use client"

import { useState } from "react"

const tabs = [
  { id: "all", label: "Todos", count: 8 },
  { id: "active", label: "Em andamento", count: 4 },
  { id: "review", label: "Em revisão", count: 2 },
  { id: "done", label: "Concluídos", count: 1 },
  { id: "late", label: "Atrasados", count: 1 },
]

export function ProjectsTabs() {
  const [activeTab, setActiveTab] = useState("all")

  return (
    <div className="border-b border-[#E5E7EB]">
      <div className="flex gap-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? "text-[#1ABC9C]"
                : "text-[#6B7280] hover:text-[#1A2332]"
            }`}
          >
            {tab.label} ({tab.count})
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1ABC9C]" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
