"use client"

import { useState } from "react"
import { ProjectsHeader } from "@/components/projects/projects-header"
import { ProjectsTabs } from "@/components/projects/projects-tabs"
import { ProjectsGrid } from "@/components/projects/projects-grid"
import { NewProjectModal } from "@/components/projects/new-project-modal"

export default function ProjectsPage() {
  const [isModalOpen, setIsModalOpen] = useState(true)

  return (
    <div className="flex-1 p-6 lg:p-8 overflow-auto">
      <div className="max-w-7xl mx-auto space-y-6">
        <ProjectsHeader onNewProject={() => setIsModalOpen(true)} />
        <ProjectsTabs />
        <ProjectsGrid />
      </div>

      <NewProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  )
}
