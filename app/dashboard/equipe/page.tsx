"use client"

import { useState } from "react"
import { UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TeamStats } from "@/components/team/team-stats"
import { MemberGrid } from "@/components/team/member-grid"
import { PendingInvites } from "@/components/team/pending-invites"
import { InviteModal } from "@/components/team/invite-modal"

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState<"members" | "clients">("members")
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(true)

  return (
    <div className="flex-1 p-8 bg-[#F9FAFB] overflow-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1A2332]">Equipe</h1>
          <p className="text-[#6B7280] mt-1">
            Gerencie os membros e clientes da sua organização
          </p>
        </div>
        <Button
          className="bg-[#1ABC9C] hover:bg-[#16a085] text-white"
          onClick={() => setIsInviteModalOpen(true)}
        >
          <UserPlus className="h-4 w-4 mr-2" />
          Convidar Membro
        </Button>
      </div>

      {/* Stats */}
      <TeamStats />

      {/* Tabs */}
      <div className="flex items-center gap-6 mt-8 mb-6 border-b border-[#E5E7EB]">
        <button
          onClick={() => setActiveTab("members")}
          className={`pb-3 text-sm font-medium transition-colors relative ${
            activeTab === "members"
              ? "text-[#1ABC9C]"
              : "text-[#6B7280] hover:text-[#1A2332]"
          }`}
        >
          Membros da Equipe
          {activeTab === "members" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1ABC9C]" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("clients")}
          className={`pb-3 text-sm font-medium transition-colors relative ${
            activeTab === "clients"
              ? "text-[#1ABC9C]"
              : "text-[#6B7280] hover:text-[#1A2332]"
          }`}
        >
          Clientes com Acesso
          {activeTab === "clients" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1ABC9C]" />
          )}
        </button>
      </div>

      {/* Content */}
      {activeTab === "members" && (
        <div className="space-y-6">
          <MemberGrid />
          <PendingInvites />
        </div>
      )}

      {activeTab === "clients" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: "TechCorp Brasil",
              initials: "TC",
              email: "contato@techcorp.com.br",
              lastAccess: "Há 2 horas",
              avatarBg: "bg-indigo-500",
            },
            {
              name: "StartupX",
              initials: "SX",
              email: "admin@startupx.io",
              lastAccess: "Há 1 dia",
              avatarBg: "bg-pink-500",
            },
            {
              name: "Agência Criativa",
              initials: "AC",
              email: "team@agenciacriativa.com",
              lastAccess: "Há 3 dias",
              avatarBg: "bg-orange-500",
            },
          ].map((client) => (
            <div
              key={client.email}
              className="bg-white p-6 rounded-xl border border-[#E5E7EB]"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full ${client.avatarBg} flex items-center justify-center text-white font-semibold`}
                >
                  {client.initials}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-[#1A2332]">{client.name}</h3>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                      Cliente
                    </span>
                  </div>
                  <p className="text-sm text-[#6B7280]">{client.email}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                <p className="text-sm text-[#6B7280]">
                  Último acesso: {client.lastAccess}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Invite Modal */}
      <InviteModal
        open={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
      />
    </div>
  )
}
