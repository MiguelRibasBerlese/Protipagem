"use client"

import { Check } from "lucide-react"

export function CurrentPlanBanner() {
  return (
    <div className="bg-white border-l-4 border-[#1ABC9C] rounded-xl p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Left - Plan Info */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Plano Atual</p>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-[#1ABC9C]">Professional</h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              Ativo
            </span>
          </div>
        </div>

        {/* Middle - Next Billing */}
        <div className="lg:text-center">
          <p className="text-gray-600">
            Próxima cobrança: <span className="font-semibold">R$ 197,00</span> em 15 Jul 2026
          </p>
          <button className="text-sm text-red-500 hover:text-red-600 mt-1">
            Cancelar assinatura
          </button>
        </div>

        {/* Right - Usage Summary */}
        <div className="flex flex-wrap gap-6">
          <div className="min-w-[100px]">
            <p className="text-xs text-gray-500 mb-1">Usuários</p>
            <p className="text-sm font-medium text-[#1A2332] mb-1">4/10</p>
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#1ABC9C] rounded-full" style={{ width: "40%" }} />
            </div>
          </div>
          <div className="min-w-[100px]">
            <p className="text-xs text-gray-500 mb-1">Projetos</p>
            <p className="text-sm font-medium text-[#1A2332] mb-1">8/∞</p>
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#1ABC9C] rounded-full" style={{ width: "15%" }} />
            </div>
          </div>
          <div className="min-w-[100px]">
            <p className="text-xs text-gray-500 mb-1">Storage</p>
            <p className="text-sm font-medium text-[#1A2332] mb-1">2.1/10GB</p>
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#1ABC9C] rounded-full" style={{ width: "21%" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
