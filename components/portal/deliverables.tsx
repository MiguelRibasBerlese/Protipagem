"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, MessageSquare } from "lucide-react";

interface Deliverable {
  id: string;
  name: string;
  status: "pending" | "approved";
  approvedDate?: string;
}

interface DeliverablesProps {
  deliverables: Deliverable[];
  onApprove?: (id: string) => void;
  onRequestChange?: (id: string) => void;
}

export function Deliverables({
  deliverables,
  onApprove,
  onRequestChange,
}: DeliverablesProps) {
  const pending = deliverables.filter((d) => d.status === "pending");
  const approved = deliverables.filter((d) => d.status === "approved");

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-[#1A2332] mb-4">
        Entregáveis Pendentes
      </h2>

      {pending.length > 0 ? (
        <div className="space-y-3 mb-6">
          {pending.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg border border-[#E5E7EB] bg-white"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-medium text-[#1A2332]">{item.name}</h3>
                  <Badge
                    variant="secondary"
                    className="bg-[#FEF3C7] text-[#D97706] hover:bg-[#FEF3C7] mt-1"
                  >
                    Aguardando sua aprovação
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="bg-[#1ABC9C] hover:bg-[#16A085] text-white"
                    onClick={() => onApprove?.(item.id)}
                  >
                    <Check className="h-4 w-4 mr-1" />
                    Aprovar
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-[#E5E7EB]"
                    onClick={() => onRequestChange?.(item.id)}
                  >
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Solicitar Ajuste
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-[#6B7280] mb-6">
          Nenhum entregável pendente de aprovação.
        </p>
      )}

      {approved.length > 0 && (
        <>
          <h3 className="text-sm font-medium text-[#6B7280] mb-3">
            Já aprovados
          </h3>
          <div className="space-y-2">
            {approved.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-[#1A2332]">{item.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-[#D1FAE5] text-[#059669] hover:bg-[#D1FAE5]"
                  >
                    Aprovado
                  </Badge>
                  {item.approvedDate && (
                    <span className="text-xs text-[#9CA3AF]">
                      {item.approvedDate}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
