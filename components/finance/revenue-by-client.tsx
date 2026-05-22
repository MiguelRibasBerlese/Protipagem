"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const clients = [
  { name: "Loja Bella", value: 18200 },
  { name: "Dr. Santos", value: 15400 },
  { name: "Theodora Joias", value: 12800 },
  { name: "Prof. Ana", value: 9600 },
  { name: "Empresa X", value: 7400 },
];

const maxValue = Math.max(...clients.map((c) => c.value));

export function RevenueByClient() {
  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-[#1A2332]">
          Receita por Cliente
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {clients.map((client) => (
          <div key={client.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-700 font-medium">{client.name}</span>
              <span className="text-[#1A2332] font-semibold">
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(client.value)}
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1ABC9C] rounded-full transition-all duration-500"
                style={{ width: `${(client.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
