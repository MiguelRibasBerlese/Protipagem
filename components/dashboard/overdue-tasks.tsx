import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const overdueTasks = [
  {
    id: 1,
    name: "Revisar wireframes homepage",
    project: "TechStart",
    daysOverdue: 3,
    assignee: { name: "Ana Silva", initials: "AS", avatar: "/avatars/ana.jpg" },
  },
  {
    id: 2,
    name: "Implementar checkout mobile",
    project: "TechStart",
    daysOverdue: 2,
    assignee: { name: "Pedro Costa", initials: "PC", avatar: "/avatars/pedro.jpg" },
  },
  {
    id: 3,
    name: "Criar assets para redes sociais",
    project: "Café Aroma",
    daysOverdue: 5,
    assignee: { name: "Carla Mendes", initials: "CM", avatar: "/avatars/carla.jpg" },
  },
  {
    id: 4,
    name: "Testes de usabilidade",
    project: "FitLife",
    daysOverdue: 1,
    assignee: { name: "Lucas Ferreira", initials: "LF", avatar: "/avatars/lucas.jpg" },
  },
]

export function OverdueTasks() {
  return (
    <Card className="border-[#E5E7EB] shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-[#1A2332]">Tarefas Atrasadas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {overdueTasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between rounded-lg border border-[#E5E7EB] p-3 transition-colors hover:bg-[#E8FAF6]/30"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-[#1A2332]">{task.name}</p>
              <p className="text-xs text-[#6B7280]">{task.project}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="destructive" className="text-xs">
                {task.daysOverdue} {task.daysOverdue === 1 ? "dia" : "dias"}
              </Badge>
              <Avatar className="h-6 w-6">
                <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} />
                <AvatarFallback className="bg-[#1ABC9C] text-xs text-white">
                  {task.assignee.initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
