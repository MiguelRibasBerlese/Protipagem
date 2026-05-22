"use client";

import { TrendingUp, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    title: "Receita Total",
    value: "R$ 87.400",
    icon: TrendingUp,
    iconColor: "text-[#1ABC9C]",
    iconBg: "bg-[#E8FAF6]",
    subtitle: "+23% vs mês anterior",
    subtitleColor: "text-[#1ABC9C]",
  },
  {
    title: "Recebido no Mês",
    value: "R$ 18.500",
    icon: CheckCircle,
    iconColor: "text-green-600",
    iconBg: "bg-green-50",
    subtitle: "3 pagamentos confirmados",
    subtitleColor: "text-gray-500",
  },
  {
    title: "A Receber",
    value: "R$ 24.900",
    icon: Clock,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
    subtitle: "4 parcelas pendentes",
    subtitleColor: "text-amber-600",
  },
  {
    title: "Em Atraso",
    value: "R$ 6.200",
    icon: AlertCircle,
    iconColor: "text-red-600",
    iconBg: "bg-red-50",
    subtitle: "2 parcelas vencidas",
    subtitleColor: "text-red-600",
  },
];

export function FinanceStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-[#E5E7EB]">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-[#1A2332] mt-1">{stat.value}</p>
                <p className={`text-xs mt-2 ${stat.subtitleColor}`}>{stat.subtitle}</p>
              </div>
              <div className={`p-2.5 rounded-lg ${stat.iconBg}`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
