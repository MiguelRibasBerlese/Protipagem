"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const invites = [
  {
    email: "ana.designer@gmail.com",
    daysAgo: 2,
  },
  {
    email: "pedro.dev@email.com",
    daysAgo: 5,
  },
]

export function PendingInvites() {
  return (
    <Card className="p-6 border-[#E5E7EB]">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="font-bold text-[#1A2332]">Convites Pendentes</h3>
        <Badge variant="secondary" className="bg-amber-100 text-amber-700">
          {invites.length}
        </Badge>
      </div>
      <div className="space-y-3">
        {invites.map((invite) => (
          <div
            key={invite.email}
            className="flex items-center justify-between py-3 border-b border-[#E5E7EB] last:border-0"
          >
            <div>
              <p className="font-medium text-[#1A2332]">{invite.email}</p>
              <p className="text-sm text-[#6B7280]">
                Convidado há {invite.daysAgo} dias
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-[#1ABC9C] hover:text-[#16a085]">
                Reenviar
              </Button>
              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600">
                Cancelar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
