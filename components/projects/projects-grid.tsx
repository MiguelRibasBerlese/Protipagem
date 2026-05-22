"use client"

import { ProjectCard } from "./project-card"

const projects = [
  {
    id: "1",
    clientName: "Theodora Joias",
    clientInitials: "TJ",
    clientColor: "#8B5CF6",
    projectName: "Site Institucional",
    status: "Em andamento" as const,
    progress: 65,
    deadline: "30 Jun",
    taskCount: 12,
    team: [
      { initials: "ML", color: "#1ABC9C" },
      { initials: "CS", color: "#F59E0B" },
      { initials: "RP", color: "#3B82F6" },
    ],
  },
  {
    id: "2",
    clientName: "Dr. Santos",
    clientInitials: "DS",
    clientColor: "#3B82F6",
    projectName: "App Mobile Clínica",
    status: "Em andamento" as const,
    progress: 40,
    deadline: "15 Jul",
    taskCount: 18,
    team: [
      { initials: "RP", color: "#3B82F6" },
      { initials: "ML", color: "#1ABC9C" },
    ],
  },
  {
    id: "3",
    clientName: "Prof. Ana",
    clientInitials: "PA",
    clientColor: "#EC4899",
    projectName: "Landing Page Curso Online",
    status: "Em revisão" as const,
    progress: 90,
    deadline: "10 Jun",
    taskCount: 8,
    team: [
      { initials: "CS", color: "#F59E0B" },
      { initials: "ML", color: "#1ABC9C" },
    ],
  },
  {
    id: "4",
    clientName: "Loja Bella",
    clientInitials: "LB",
    clientColor: "#F59E0B",
    projectName: "E-commerce Moda",
    status: "Em andamento" as const,
    progress: 25,
    deadline: "30 Ago",
    taskCount: 24,
    team: [
      { initials: "ML", color: "#1ABC9C" },
      { initials: "RP", color: "#3B82F6" },
      { initials: "CS", color: "#F59E0B" },
    ],
  },
  {
    id: "5",
    clientName: "Empresa X",
    clientInitials: "EX",
    clientColor: "#6B7280",
    projectName: "Consultoria SEO",
    status: "Atrasado" as const,
    progress: 70,
    deadline: "01 Jun",
    isLate: true,
    taskCount: 6,
    team: [
      { initials: "CS", color: "#F59E0B" },
    ],
  },
  {
    id: "6",
    clientName: "Prefeitura",
    clientInitials: "PR",
    clientColor: "#1A2332",
    projectName: "Redesign Portal",
    status: "Em andamento" as const,
    progress: 15,
    deadline: "30 Set",
    taskCount: 32,
    team: [
      { initials: "ML", color: "#1ABC9C" },
      { initials: "RP", color: "#3B82F6" },
    ],
  },
  {
    id: "7",
    clientName: "StartupY",
    clientInitials: "SY",
    clientColor: "#10B981",
    projectName: "MVP SaaS",
    status: "Em revisão" as const,
    progress: 85,
    deadline: "20 Jun",
    taskCount: 15,
    team: [
      { initials: "RP", color: "#3B82F6" },
      { initials: "ML", color: "#1ABC9C" },
      { initials: "CS", color: "#F59E0B" },
    ],
  },
  {
    id: "8",
    clientName: "Clínica Zen",
    clientInitials: "CZ",
    clientColor: "#14B8A6",
    projectName: "Site + Agendamento",
    status: "Concluído" as const,
    progress: 100,
    deadline: "01 Mai",
    taskCount: 10,
    team: [
      { initials: "ML", color: "#1ABC9C" },
      { initials: "CS", color: "#F59E0B" },
    ],
  },
]

export function ProjectsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}
