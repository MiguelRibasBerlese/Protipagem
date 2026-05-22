"use client"

import { CreditCard, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PaymentMethod() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-[#1A2332] mb-4">Método de Pagamento</h3>
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* Visa Icon */}
          <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold italic">VISA</span>
          </div>
          <div>
            <p className="text-sm font-medium text-[#1A2332]">•••• •••• •••• 4242</p>
            <p className="text-xs text-gray-500">Expira 12/27</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" className="text-[#1ABC9C] hover:text-[#1ABC9C]/80 hover:bg-[#E8FAF6]">
            Alterar cartão
          </Button>
          <Button variant="ghost" className="text-gray-600 hover:text-gray-800">
            <Plus className="w-4 h-4 mr-1" />
            Adicionar método
          </Button>
        </div>
      </div>
    </div>
  )
}
