import { Card, CardContent } from "@/components/ui/card";

const activities = [
  {
    id: "1",
    text: "Status alterado para Em Progresso",
    author: "Miguel",
    time: "2d atrás",
  },
  {
    id: "2",
    text: "Subtarefa concluída",
    author: "Miguel",
    time: "1d atrás",
  },
  {
    id: "3",
    text: "Comentário adicionado",
    author: "Beatriz",
    time: "1h atrás",
  },
  {
    id: "4",
    text: "Enviado para aprovação",
    author: "Miguel",
    time: "1d atrás",
  },
];

export function TaskActivity() {
  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-5 space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Atividade
        </h3>

        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-gray-300 mt-1.5" />
                {index < activities.length - 1 && (
                  <div className="w-px h-6 bg-gray-200" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-600 leading-tight">
                  {activity.text}{" "}
                  <span className="text-gray-400">
                    · {activity.author} · {activity.time}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
