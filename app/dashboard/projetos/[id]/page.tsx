"use client"

import { useState } from "react"
import { ProjectHeader } from "@/components/project/project-header"
import { ProjectTabs } from "@/components/project/project-tabs"
import { KanbanBoard } from "@/components/project/kanban-board"
import { AISummaryPanel } from "@/components/project/ai-summary-panel"

export default function ProjectDetailPage() {
  const [activeTab, setActiveTab] = useState("kanban")
  const [showAIPanel, setShowAIPanel] = useState(false)

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col min-w-0">
        <ProjectHeader onToggleAI={() => setShowAIPanel(!showAIPanel)} />
        <ProjectTabs activeTab={activeTab} onTabChange={setActiveTab} />
        
        <main className="flex-1 overflow-auto bg-gray-50">
          {activeTab === "kanban" && <KanbanBoard />}
          {activeTab === "lista" && (
            <div className="p-6 text-gray-500">Visualização em lista - em breve</div>
          )}
          {activeTab === "calendario" && (
            <div className="p-6 text-gray-500">Calendário do projeto - em breve</div>
          )}
          {activeTab === "financeiro" && (
            <div className="p-6 text-gray-500">Informações financeiras - em breve</div>
          )}
          {activeTab === "chat" && (
            <div className="p-6 text-gray-500">Chat do projeto - em breve</div>
          )}
        </main>
      </div>

      {showAIPanel && <AISummaryPanel onClose={() => setShowAIPanel(false)} />}
    </div>
  )
}
