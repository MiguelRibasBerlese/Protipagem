"use client"

import { Download } from "lucide-react"

const payments = [
  { date: "15 Jun 2026", description: "Plano Professional — Mensal", amount: "R$ 197,00", status: "Pago" },
  { date: "15 Mai 2026", description: "Plano Professional — Mensal", amount: "R$ 197,00", status: "Pago" },
  { date: "15 Abr 2026", description: "Plano Professional — Mensal", amount: "R$ 197,00", status: "Pago" },
  { date: "15 Mar 2026", description: "Plano Starter — Mensal", amount: "R$ 79,00", status: "Pago" },
]

export function PaymentHistory() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-[#1A2332]">Histórico de Cobranças</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#F4F6F8]">
            <tr>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                Data
              </th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                Descrição
              </th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                Valor
              </th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                Status
              </th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                Recibo
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map((payment, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">{payment.date}</td>
                <td className="px-6 py-4 text-sm text-[#1A2332] font-medium">{payment.description}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{payment.amount}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    {payment.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="inline-flex items-center gap-1 text-sm text-[#1ABC9C] hover:text-[#1ABC9C]/80">
                    <Download className="w-4 h-4" />
                    Baixar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
