import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { FinanceStats } from "@/components/finance/finance-stats";
import { RevenueChart } from "@/components/finance/revenue-chart";
import { InstallmentsTable } from "@/components/finance/installments-table";
import { RevenueByClient } from "@/components/finance/revenue-by-client";
import { ProfitableProjects } from "@/components/finance/profitable-projects";

export default function FinancePage() {
  return (
    <div className="flex-1 p-6 lg:p-8 bg-[#F9FAFB] min-h-screen overflow-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A2332]">Financeiro</h1>
          <p className="text-gray-500 text-sm mt-1">
            Controle de receita e parcelas dos seus projetos
          </p>
        </div>
        <Button className="bg-[#1ABC9C] hover:bg-[#16A085] text-white">
          <Plus className="w-4 h-4 mr-2" />
          Registrar Parcela
        </Button>
      </div>

      {/* Stats Cards */}
      <FinanceStats />

      {/* Revenue Chart */}
      <div className="mt-6">
        <RevenueChart />
      </div>

      {/* Main Content - Two Columns */}
      <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Table */}
        <div className="xl:col-span-2">
          <InstallmentsTable />
        </div>

        {/* Right Column - Charts */}
        <div className="space-y-6">
          <RevenueByClient />
          <ProfitableProjects />
        </div>
      </div>
    </div>
  );
}
