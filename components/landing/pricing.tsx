"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "Starter",
      description: "Para freelancers e pequenas equipes",
      monthlyPrice: 67,
      annualPrice: 54,
      features: [
        "Até 3 usuários",
        "10 projetos ativos",
        "Portal do cliente",
        "Suporte por email",
      ],
      highlighted: false,
      cta: "Começar grátis",
    },
    {
      name: "Professional",
      description: "Para agências em crescimento",
      monthlyPrice: 197,
      annualPrice: 158,
      features: [
        "Até 10 usuários",
        "Projetos ilimitados",
        "Portal white-label",
        "IA integrada",
        "Financeiro completo",
        "Suporte prioritário",
      ],
      highlighted: true,
      cta: "Começar grátis",
      badge: "Mais popular",
    },
    {
      name: "Business",
      description: "Para agências estabelecidas",
      monthlyPrice: 397,
      annualPrice: 318,
      features: [
        "Usuários ilimitados",
        "Tudo do Professional",
        "API access",
        "SSO / SAML",
        "Onboarding dedicado",
        "SLA garantido",
      ],
      highlighted: false,
      cta: "Falar com vendas",
    },
  ];

  return (
    <section id="precos" className="bg-[#F4F6F8] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A2332] mb-4">
            Preços simples, em BRL, sem surpresas
          </h2>
          <p className="text-gray-500">
            14 dias grátis em qualquer plano. Sem cartão de crédito.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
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
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-xl p-6 ${
                plan.highlighted
                  ? "border-2 border-[#1ABC9C] shadow-xl"
                  : "border border-gray-200"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#1ABC9C] text-white">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-[#1A2332] mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-500">{plan.description}</p>
              </div>

              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-sm text-gray-500">R$</span>
                  <span className="text-4xl font-bold text-[#1A2332]">
                    {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-500">/mês</span>
                </div>
                {isAnnual && (
                  <p className="text-xs text-gray-400 mt-1">
                    Cobrado anualmente
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#E8FAF6] flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#1ABC9C]" />
                    </div>
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.highlighted
                    ? "bg-[#1ABC9C] hover:bg-[#16A085] text-white"
                    : "bg-white border border-gray-200 text-[#1A2332] hover:bg-gray-50"
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500">
          Tem dúvidas sobre qual plano escolher?{" "}
          <a href="#" className="text-[#1ABC9C] hover:underline">
            Fale com a gente no WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
