import { Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export function TaskDeliverable() {
  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center gap-2 text-[#1A2332]">
          <Eye className="w-4 h-4" />
          <h3 className="text-sm font-semibold">Esta tarefa é um entregável</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Status</span>
            <span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
              Aguardando Aprovação do Cliente
            </span>
          </div>

          <Link
            href="/portal/theodora-joias"
            className="block text-sm text-[#1ABC9C] hover:underline"
          >
            Ver no Portal do Cliente
          </Link>

          <p className="text-xs text-gray-400">
            Enviado para aprovação há 1 dia
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
