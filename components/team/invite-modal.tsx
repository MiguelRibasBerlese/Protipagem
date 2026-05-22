"use client"

import { X, Info } from "lucide-react"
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

interface InviteModalProps {
  open: boolean
  onClose: () => void
}

export function InviteModal({ open, onClose }: InviteModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md p-6 mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#1A2332]">Convidar Membro</h2>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#1A2332]">
              E-mail
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="email@exemplo.com"
              className="border-[#E5E7EB] focus:border-[#1ABC9C] focus:ring-[#1ABC9C]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role" className="text-[#1A2332]">
              Perfil de acesso
            </Label>
            <Select defaultValue="member">
              <SelectTrigger className="border-[#E5E7EB] focus:border-[#1ABC9C] focus:ring-[#1ABC9C]">
                <SelectValue placeholder="Selecione o perfil" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="member">Membro</SelectItem>
                <SelectItem value="client">Cliente</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-start gap-3 p-4 bg-[#E8FAF6] rounded-lg">
            <Info className="h-5 w-5 text-[#1ABC9C] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[#1A2332]">
              O convidado receberá um e-mail com link de acesso. O link expira
              em 48 horas.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 mt-6">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button className="bg-[#1ABC9C] hover:bg-[#16a085] text-white">
            Enviar Convite
          </Button>
        </div>
      </div>
    </div>
  )
}
