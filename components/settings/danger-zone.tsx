import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function DangerZone() {
  return (
    <Card className="border-[#E5E7EB] rounded-xl border-l-4 border-l-red-500">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[#1A2332] mb-2">
              Zona de Perigo
            </h3>
            <h4 className="text-sm font-medium text-[#1A2332] mb-1">
              Excluir Organização
            </h4>
            <p className="text-sm text-[#6B7280] mb-4">
              Esta ação é irreversível. Todos os projetos, tarefas e dados serão permanentemente excluídos.
            </p>
            <Button
              variant="outline"
              className="border-red-500 text-red-500 hover:bg-red-50"
            >
              Excluir Organização
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
