import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function CurrentPlan() {
  const usageData = [
    { label: "Projetos", current: 8, max: "ilimitados", percentage: 20 },
    { label: "Usuários", current: 4, max: 10, percentage: 40 },
    { label: "Storage", current: "2.1GB", max: "10GB", percentage: 21 },
  ];

  return (
    <Card className="border-[#E5E7EB] rounded-xl border-l-4 border-l-[#1ABC9C]">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1A2332]">Plano Atual</h3>
          <Badge className="bg-[#1ABC9C] hover:bg-[#1ABC9C] text-white px-3 py-1">
            Professional
          </Badge>
        </div>

        <p className="text-sm text-[#6B7280] mb-6">
          Próxima cobrança: <span className="font-medium text-[#1A2332]">R$ 197,00</span> em 15 Jul 2026
        </p>

        {/* Usage Bars */}
        <div className="space-y-4 mb-6">
          {usageData.map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#6B7280]">{item.label}</span>
                <span className="text-[#1A2332] font-medium">
                  {item.current}/{item.max}
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1ABC9C] rounded-full transition-all"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            className="border-[#1ABC9C] text-[#1ABC9C] hover:bg-[#E8FAF6]"
          >
            Gerenciar Plano
          </Button>
          <button className="text-sm text-[#6B7280] hover:text-[#1ABC9C] transition-colors">
            Ver histórico de cobranças
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
