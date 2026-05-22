"use client"

import { useState } from "react"
import { CurrentPlanBanner } from "@/components/billing/current-plan-banner"
import { PlansGrid } from "@/components/billing/plans-grid"
import { PaymentHistory } from "@/components/billing/payment-history"
import { PaymentMethod } from "@/components/billing/payment-method"

export default function PlansPage() {
  const [isAnnual, setIsAnnual] = useState(true)

  return (
    <div className="p-8 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1A2332]">Planos e Cobrança</h1>
        <p className="text-gray-500 mt-1">
          Gerencie sua assinatura e histórico de pagamentos
        </p>
      </div>

      {/* Current Plan Banner */}
      <div className="mb-8">
        <CurrentPlanBanner />
      </div>

      {/* Billing Toggle */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <span
          className={`text-sm font-medium transition-colors cursor-pointer ${
            !isAnnual ? "text-[#1A2332]" : "text-gray-400"
          }`}
          onClick={() => setIsAnnual(false)}
        >
          Mensal
        </span>
        <button
          onClick={() => setIsAnnual(!isAnnual)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
            isAnnual ? "bg-[#1ABC9C]" : "bg-gray-300"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ease-in-out ${
              isAnnual ? "translate-x-5" : "translate-x-0.5"
            }`}
          />
        </button>
        <span
          className={`text-sm font-medium transition-colors cursor-pointer ${
            isAnnual ? "text-[#1A2332]" : "text-gray-400"
          }`}
          onClick={() => setIsAnnual(true)}
        >
          Anual
        </span>
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 transition-opacity duration-200 ${
            isAnnual ? "opacity-100" : "opacity-0"
          }`}
        >
          Economize 20%
        </span>
      </div>

      {/* Plans Grid */}
      <div className="mb-12">
        <PlansGrid isAnnual={isAnnual} />
      </div>

      {/* Payment History */}
      <div className="mb-8">
        <PaymentHistory />
      </div>

      {/* Payment Method */}
      <PaymentMethod />
    </div>
  )
}
