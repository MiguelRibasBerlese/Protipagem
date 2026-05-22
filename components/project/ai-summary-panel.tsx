"use client"

import { X, Sparkles, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AISummaryPanelProps {
  onClose: () => void
}

export function AISummaryPanel({ onClose }: AISummaryPanelProps) {
  return (
    <aside className="w-80 border-l border-gray-200 bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#1ABC9C]" />
          <h2 className="font-semibold text-[#1A2332]">Resumo IA</h2>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {/* Summary text */}
          <div className="text-sm text-gray-600 leading-relaxed space-y-3">
            <p>
              O projeto <strong className="text-[#1A2332]">Site Institucional da Theodora Joias</strong> está 
              com <strong className="text-[#1ABC9C]">65% de conclusão</strong> e progredindo conforme o cronograma.
            </p>
            <p>
              A equipe está focada no desenvolvimento da homepage, que é a tarefa mais crítica no momento. 
              O design do header já está em revisão e aguarda aprovação do cliente.
            </p>
            <p>
              <strong className="text-[#1A2332]">Principais entregas concluídas:</strong> escopo definido, 
              contrato assinado e logotipo aprovado pelo cliente.
            </p>
            <p>
              <strong className="text-[#1A2332]">Próximos passos:</strong> finalizar homepage até 20 Jun 
              e preparar wireframes mobile para revisão.
            </p>
          </div>

          {/* Edit button */}
          <Button className="w-full bg-[#1ABC9C] text-white hover:bg-[#16a085]">
            Editar e enviar ao cliente
          </Button>

          {/* Alerts section */}
          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-[#1A2332] mb-3">Alertas</h3>
            <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
              <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                2 tarefas com prazo vencendo em 3 dias
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
