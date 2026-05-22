"use client"

import { Plus, MoreHorizontal, Eye, GripVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type Priority = "P0" | "P1" | "P2" | "P3"

interface Task {
  id: string
  title: string
  description?: string
  priority: Priority
  assignee?: { name: string; initials: string; color: string }
  deadline?: string
  hasDeliverable?: boolean
  awaitingApproval?: boolean
  clientApproved?: boolean
  completed?: boolean
}

interface Column {
  id: string
  title: string
  tasks: Task[]
}

const priorityStyles: Record<Priority, string> = {
  P0: "bg-red-100 text-red-700 border-red-200",
  P1: "bg-amber-100 text-amber-700 border-amber-200",
  P2: "bg-blue-100 text-blue-700 border-blue-200",
  P3: "bg-gray-100 text-gray-600 border-gray-200",
}

const priorityLabels: Record<Priority, string> = {
  P0: "URGENTE",
  P1: "P1",
  P2: "P2",
  P3: "P3",
}

const columns: Column[] = [
  {
    id: "todo",
    title: "A Fazer",
    tasks: [
      { id: "1", title: "Definir paleta de cores", priority: "P2", assignee: { name: "Beatriz", initials: "BL", color: "bg-pink-500" } },
      { id: "2", title: "Criar wireframes mobile", priority: "P1", assignee: { name: "Miguel", initials: "MR", color: "bg-[#1ABC9C]" }, deadline: "25 Jun" },
      { id: "3", title: "Revisar brief do cliente", priority: "P3" },
    ],
  },
  {
    id: "in-progress",
    title: "Em Progresso",
    tasks: [
      { id: "4", title: "Desenvolver homepage", description: "Implementar layout responsivo com animações", priority: "P0", assignee: { name: "Miguel", initials: "MR", color: "bg-[#1ABC9C]" }, deadline: "20 Jun" },
      { id: "5", title: "Integrar formulário de contato", priority: "P2", assignee: { name: "João", initials: "JP", color: "bg-indigo-500" }, deadline: "28 Jun" },
    ],
  },
  {
    id: "review",
    title: "Em Revisão",
    tasks: [
      { id: "6", title: "Design do header", priority: "P1", assignee: { name: "Beatriz", initials: "BL", color: "bg-pink-500" }, hasDeliverable: true },
      { id: "7", title: "Versão mobile do footer", priority: "P2", assignee: { name: "Beatriz", initials: "BL", color: "bg-pink-500" }, awaitingApproval: true },
    ],
  },
  {
    id: "approved",
    title: "Aprovado",
    tasks: [
      { id: "8", title: "Logotipo aprovado pelo cliente", priority: "P1", clientApproved: true },
    ],
  },
  {
    id: "done",
    title: "Concluído",
    tasks: [
      { id: "9", title: "Definição do escopo", priority: "P2", completed: true },
      { id: "10", title: "Contrato assinado", priority: "P1", completed: true },
      { id: "11", title: "Kickoff meeting", priority: "P2", completed: true },
    ],
  },
]

function TaskCard({ task }: { task: Task }) {
  return (
    <div
      className={cn(
        "group relative rounded-lg border bg-white p-3 shadow-sm transition-shadow hover:shadow-md",
        task.completed ? "opacity-60" : "border-gray-200"
      )}
    >
      {/* Drag handle */}
      <div className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
        <GripVertical className="h-4 w-4 text-gray-400" />
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <Badge variant="outline" className={cn("text-xs font-medium", priorityStyles[task.priority])}>
          {priorityLabels[task.priority]}
        </Badge>
        <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      {/* Title */}
      <h4 className={cn(
        "text-sm font-medium text-[#1A2332] mb-1",
        task.completed && "line-through text-gray-500"
      )}>
        {task.title}
      </h4>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-gray-500 mb-2 line-clamp-2">{task.description}</p>
      )}

      {/* Status badges */}
      <div className="flex flex-wrap gap-1.5 mb-2">
        {task.awaitingApproval && (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-xs">
            Aguardando aprovação
          </Badge>
        )}
        {task.clientApproved && (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
            Aprovado pelo cliente
          </Badge>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {task.assignee && (
            <Avatar className="h-6 w-6">
              <AvatarFallback className={cn("text-xs text-white", task.assignee.color)}>
                {task.assignee.initials}
              </AvatarFallback>
            </Avatar>
          )}
          {task.deadline && (
            <span className={cn(
              "text-xs",
              task.priority === "P0" ? "text-red-600 font-medium" : "text-gray-500"
            )}>
              {task.deadline}
            </span>
          )}
        </div>
        {task.hasDeliverable && (
          <Eye className="h-4 w-4 text-[#1ABC9C]" />
        )}
      </div>
    </div>
  )
}

export function KanbanBoard() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 px-6 py-4">
      {columns.map((column) => (
        <div
          key={column.id}
          className="flex-shrink-0 w-72 rounded-xl bg-[#F4F6F8] p-3"
        >
          {/* Column header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#1A2332]">{column.title}</h3>
              <Badge variant="secondary" className="bg-gray-200 text-gray-600 text-xs">
                {column.tasks.length}
              </Badge>
            </div>
          </div>

          {/* Tasks */}
          <div className="space-y-2 min-h-[200px]">
            {column.tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>

          {/* Add task button */}
          <Button
            variant="ghost"
            className="w-full mt-2 text-[#1ABC9C] hover:text-[#16a085] hover:bg-[#E8FAF6]"
          >
            <Plus className="h-4 w-4 mr-1" />
            Adicionar tarefa
          </Button>
        </div>
      ))}
    </div>
  )
}
