"use client"

import { Settings } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NotificationsHeader() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-[#1A2332]">Notificações</h1>
        <p className="text-[#6B7280] mt-1">Central de avisos e atualizações</p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          className="border-[#1ABC9C] text-[#1ABC9C] hover:bg-[#E8FAF6]"
        >
          Marcar todas como lidas
        </Button>
        <Button variant="ghost" className="text-[#6B7280] hover:text-[#1A2332]">
          <Settings className="h-4 w-4 mr-2" />
          Configurações
        </Button>
      </div>
    </div>
  )
}
