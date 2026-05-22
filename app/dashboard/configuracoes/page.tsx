"use client";

import { useState } from "react";
import { SettingsNav } from "@/components/settings/settings-nav";
import { OrganizationIdentity } from "@/components/settings/organization-identity";
import { WhitelabelColor } from "@/components/settings/whitelabel-color";
import { CurrentPlan } from "@/components/settings/current-plan";
import { DangerZone } from "@/components/settings/danger-zone";

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState("organizacao");

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1A2332]">Configurações</h1>
          <p className="text-[#6B7280] mt-1">
            Gerencie sua organização, plano e preferências
          </p>
        </div>

        {/* Content Area */}
        <div className="flex gap-8">
          {/* Left Nav */}
          <SettingsNav activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Main Content */}
          <div className="flex-1 space-y-6 max-w-3xl">
            {activeTab === "organizacao" && (
              <>
                <OrganizationIdentity />
                <WhitelabelColor />
                <CurrentPlan />
                <DangerZone />
              </>
            )}

            {activeTab === "plano" && (
              <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 text-center">
                <p className="text-[#6B7280]">Seção de Plano e Cobrança em breve</p>
              </div>
            )}

            {activeTab === "notificacoes" && (
              <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 text-center">
                <p className="text-[#6B7280]">Seção de Notificações em breve</p>
              </div>
            )}

            {activeTab === "seguranca" && (
              <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 text-center">
                <p className="text-[#6B7280]">Seção de Segurança em breve</p>
              </div>
            )}

            {activeTab === "integracoes" && (
              <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 text-center">
                <p className="text-[#6B7280]">Seção de Integrações em breve</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
