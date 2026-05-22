"use client"

import { X, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface NewProjectModalProps {
  isOpen: boolean
  onClose: () => void
}

const clients = [
  { id: "1", name: "Theodora Joias" },
  { id: "2", name: "Dr. Santos" },
  { id: "3", name: "Prof. Ana" },
  { id: "4", name: "Loja Bella" },
  { id: "5", name: "Empresa X" },
]

const team = [
  { id: "1", name: "Mariana Lima", initials: "ML", color: "#1ABC9C" },
  { id: "2", name: "Carlos Silva", initials: "CS", color: "#F59E0B" },
  { id: "3", name: "Rafael Pereira", initials: "RP", color: "#3B82F6" },
]

export function NewProjectModal({ isOpen, onClose }: NewProjectModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-[#E5E7EB]">
          <h2 className="text-lg font-semibold text-[#1A2332]">Novo Projeto</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-4 w-4 text-[#6B7280]" />
          </Button>
        </div>

        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium text-[#1A2332]">
              Nome do Projeto
            </Label>
            <Input
              id="name"
              placeholder="Ex: Site Institucional"
              className="border-[#E5E7EB] focus-visible:ring-[#1ABC9C]"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-[#1A2332]">
              Cliente
            </Label>
            <Select>
              <SelectTrigger className="border-[#E5E7EB] focus:ring-[#1ABC9C]">
                <SelectValue placeholder="Selecione um cliente" />
              </SelectTrigger>
              <SelectContent>
                {clients.map((client) => (
                  <SelectItem key={client.id} value={client.id}>
                    {client.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-[#1A2332]">
              Responsável
            </Label>
            <Select>
              <SelectTrigger className="border-[#E5E7EB] focus:ring-[#1ABC9C]">
                <SelectValue placeholder="Selecione o responsável" />
              </SelectTrigger>
              <SelectContent>
                {team.map((member) => (
                  <SelectItem key={member.id} value={member.id}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-semibold"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.initials}
                      </div>
                      {member.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="deadline" className="text-sm font-medium text-[#1A2332]">
              Prazo de Entrega
            </Label>
            <div className="relative">
              <Input
                id="deadline"
                type="date"
                className="border-[#E5E7EB] focus-visible:ring-[#1ABC9C]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="value" className="text-sm font-medium text-[#1A2332]">
              Valor Contratado
            </Label>
            <Input
              id="value"
              placeholder="R$ 0,00"
              className="border-[#E5E7EB] focus-visible:ring-[#1ABC9C]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags" className="text-sm font-medium text-[#1A2332]">
              Tags
            </Label>
            <Input
              id="tags"
              placeholder="Digite e pressione Enter"
              className="border-[#E5E7EB] focus-visible:ring-[#1ABC9C]"
            />
            <p className="text-xs text-[#6B7280]">
              Pressione Enter para adicionar uma tag
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-5 border-t border-[#E5E7EB]">
          <Button variant="ghost" onClick={onClose} className="text-[#6B7280]">
            Cancelar
          </Button>
          <Button className="bg-[#1ABC9C] hover:bg-[#17a88a] text-white">
            Criar Projeto
          </Button>
        </div>
      </div>
    </div>
  )
}
