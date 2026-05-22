import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
  {
    id: 1,
    user: { name: "Ana Silva", initials: "AS", avatar: "/avatars/ana.jpg" },
    action: "completou a tarefa",
    target: "Design do header",
    project: "TechStart",
    time: "há 15 min",
  },
  {
    id: 2,
    user: { name: "Pedro Costa", initials: "PC", avatar: "/avatars/pedro.jpg" },
    action: "comentou em",
    target: "Briefing da landing page",
    project: "Café Aroma",
    time: "há 1 hora",
  },
  {
    id: 3,
    user: { name: "Carla Mendes", initials: "CM", avatar: "/avatars/carla.jpg" },
    action: "adicionou arquivo em",
    target: "Assets finais",
    project: "FitLife",
    time: "há 2 horas",
  },
  {
    id: 4,
    user: { name: "Miguel Rocha", initials: "MR", avatar: "/avatars/miguel.jpg" },
    action: "criou novo projeto",
    target: "Branding Completo",
    project: "Nova Energia",
    time: "há 3 horas",
  },
]

export function RecentActivity() {
  return (
    <Card className="border-[#E5E7EB] shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-[#1A2332]">Atividade Recente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-4">
          {/* Timeline line */}
          <div className="absolute bottom-0 left-3 top-0 w-px bg-[#E5E7EB]" />

          {activities.map((activity, index) => (
            <div key={activity.id} className="relative flex gap-3 pl-8">
              {/* Timeline dot */}
              <div className="absolute left-[7px] top-1 h-2.5 w-2.5 rounded-full border-2 border-[#1ABC9C] bg-white" />

              <Avatar className="h-8 w-8 shrink-0">
                <AvatarImage src={activity.user.avatar} alt={activity.user.name} />
                <AvatarFallback className="bg-[#1ABC9C] text-xs text-white">
                  {activity.user.initials}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <p className="text-sm text-[#1A2332]">
                  <span className="font-medium">{activity.user.name}</span>{" "}
                  <span className="text-[#6B7280]">{activity.action}</span>{" "}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="mt-0.5 text-xs text-[#6B7280]">
                  {activity.project} &middot; {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
