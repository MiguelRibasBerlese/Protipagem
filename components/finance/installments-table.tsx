"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const installments = [
  {
    project: "Site Theodora Joias",
    client: "Theodora Joias",
    value: "R$ 3.500",
    dueDate: "15 Jun 2026",
    status: "paid",
  },
  {
    project: "App Mobile Clínica",
    client: "Dr. Santos",
    value: "R$ 5.000",
    dueDate: "20 Jun 2026",
    status: "pending",
  },
  {
    project: "Landing Page Curso",
    client: "Prof. Ana",
    value: "R$ 2.800",
    dueDate: "10 Jun 2026",
    status: "overdue",
  },
  {
    project: "E-commerce Moda",
    client: "Loja Bella",
    value: "R$ 7.200",
    dueDate: "30 Jun 2026",
    status: "pending",
  },
  {
    project: "Consultoria SEO",
    client: "Empresa X",
    value: "R$ 1.900",
    dueDate: "05 Jul 2026",
    status: "pending",
  },
  {
    project: "Redesign Portal",
    client: "Prefeitura",
    value: "R$ 4.500",
    dueDate: "15 Jul 2026",
    status: "pending",
  },
];

const statusConfig = {
  paid: { label: "Pago", className: "bg-green-100 text-green-700 hover:bg-green-100" },
  pending: { label: "Pendente", className: "bg-amber-100 text-amber-700 hover:bg-amber-100" },
  overdue: { label: "Atrasado", className: "bg-red-100 text-red-700 hover:bg-red-100" },
};

export function InstallmentsTable() {
  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-[#1A2332]">
          Parcelas por Projeto
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F4F6F8] border-y border-[#E5E7EB]">
                <th className="text-left text-xs font-semibold text-gray-600 px-5 py-3">
                  Projeto
                </th>
                <th className="text-left text-xs font-semibold text-gray-600 px-5 py-3">
                  Cliente
                </th>
                <th className="text-left text-xs font-semibold text-gray-600 px-5 py-3">
                  Valor
                </th>
                <th className="text-left text-xs font-semibold text-gray-600 px-5 py-3">
                  Vencimento
                </th>
                <th className="text-left text-xs font-semibold text-gray-600 px-5 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-semibold text-gray-600 px-5 py-3">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {installments.map((item, index) => {
                const status = statusConfig[item.status as keyof typeof statusConfig];
                return (
                  <tr
                    key={index}
                    className="border-b border-[#E5E7EB] last:border-b-0 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <span className="text-sm font-medium text-[#1A2332]">
                        {item.project}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm text-gray-600">{item.client}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm font-semibold text-[#1A2332]">
                        {item.value}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm text-gray-600">{item.dueDate}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge variant="secondary" className={status.className}>
                        {status.label}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5">
                      {item.status !== "paid" && (
                        <Button variant="ghost" size="sm" className="text-[#1ABC9C] hover:text-[#16A085] hover:bg-[#E8FAF6] h-8 px-3 text-xs">
                          Marcar Pago
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
