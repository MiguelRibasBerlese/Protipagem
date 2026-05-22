"use client"

import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PlansGridProps {
  isAnnual: boolean
}

const starterFeatures = [
  "Até 3 projetos ativos",
  "Até 2 usuários",
  "Portal do cliente básico",
  "Kanban e Lista",
  "Controle financeiro simples",
  "Suporte por e-mail",
]

const professionalFeatures = [
  "Projetos ilimitados",
  "Até 10 usuários",
  "Clientes ilimitados",
  "IA assistente inclusa",
  "Relatório PDF automático",
  "Dashboard avançado",
  "White-label básico",
  "Chat de projeto",
  "Suporte via WhatsApp",
]

const businessFeatures = [
  "Tudo do Professional, mais:",
  "Usuários ilimitados",
  "White-label completo",
  "API access",
  "Integrações (Slack, Drive)",
  "Time tracking",
  "Gestor de conta dedicado",
]

export function PlansGrid({ isAnnual }: PlansGridProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Starter Plan */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col">
        <h3 className="text-xl font-bold text-[#1A2332]">Starter</h3>
        <div className="mt-4 mb-2">
          <span className="text-4xl font-bold text-[#1A2332]">
            R$ {isAnnual ? "759" : "79"}
          </span>
          <span className="text-gray-500">/{isAnnual ? "ano" : "mês"}</span>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Para freelancers e pequenos negócios
        </p>
        <div className="border-t border-gray-200 my-4" />
        <ul className="space-y-3 flex-1">
          {starterFeatures.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <Check className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <Button variant="outline" className="mt-6 w-full">
          Fazer downgrade
        </Button>
      </div>

      {/* Professional Plan - Current */}
      <div className="relative bg-white border-2 border-[#1ABC9C] rounded-xl p-6 flex flex-col">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-[#1ABC9C] text-white text-xs font-medium px-3 py-1 rounded-full">
            Mais popular
          </span>
        </div>
        <h3 className="text-xl font-bold text-[#1ABC9C]">Professional</h3>
        <div className="mt-4 mb-2">
          <span className="text-4xl font-bold text-[#1ABC9C]">
            R$ {isAnnual ? "1.892" : "197"}
          </span>
          <span className="text-gray-500">/{isAnnual ? "ano" : "mês"}</span>
        </div>
        <p className="text-sm text-gray-500 mb-6">Para agências e studios</p>
        <div className="border-t border-[#1ABC9C]/30 my-4" />
        <ul className="space-y-3 flex-1">
          {professionalFeatures.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <Check className="w-4 h-4 text-[#1ABC9C] mt-0.5 shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <Button 
          disabled 
          className="mt-6 w-full bg-[#1ABC9C] hover:bg-[#1ABC9C] text-white"
        >
          <Check className="w-4 h-4 mr-2" />
          Plano atual
        </Button>
      </div>

      {/* Business Plan */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col">
        <h3 className="text-xl font-bold text-[#1A2332]">Business</h3>
        <div className="mt-4 mb-2">
          <span className="text-4xl font-bold text-[#1A2332]">
            R$ {isAnnual ? "3.804" : "397"}
          </span>
          <span className="text-gray-500">/{isAnnual ? "ano" : "mês"}</span>
        </div>
        <p className="text-sm text-gray-500 mb-6">Para PMEs e agências em escala</p>
        <div className="border-t border-gray-200 my-4" />
        <ul className="space-y-3 flex-1">
          {businessFeatures.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <Check className="w-4 h-4 text-[#1A2332] mt-0.5 shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <Button className="mt-6 w-full bg-[#1A2332] hover:bg-[#1A2332]/90 text-white">
          Fazer upgrade
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
