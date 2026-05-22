"use client"

import { useState } from "react"
import Link from "next/link"
import { AlertCircle, Sparkles, UserPlus, CreditCard } from "lucide-react"
import { cn } from "@/lib/utils"

const notifications = [
  {
    id: 1,
    unread: true,
    type: "approval",
    avatar: "BC",
    avatarColor: "bg-pink-500",
    title: "Beatriz Costa aprovou o entregável",
    subtitle: "Design do Header — Site Theodora Joias",
    time: "2 min atrás",
  },
  {
    id: 2,
    unread: true,
    type: "adjustment",
    avatar: "TS",
    avatarColor: "bg-amber-500",
    title: "Theodora Joias solicitou ajuste",
    subtitle: "Versão Mobile do Footer — precisa de mais espaçamento",
    time: "15 min atrás",
  },
  {
    id: 3,
    unread: true,
    type: "overdue",
    icon: AlertCircle,
    iconColor: "text-amber-500 bg-amber-50",
    title: "Tarefa com prazo vencido",
    subtitle: "Integrar formulário de contato — venceu há 2 dias",
    time: "1h atrás",
  },
  {
    id: 4,
    unread: true,
    type: "completed",
    avatar: "JS",
    avatarColor: "bg-blue-500",
    title: "João Silva concluiu uma tarefa",
    subtitle: "Desenvolver seção Sobre — Site Theodora Joias",
    time: "3h atrás",
  },
  {
    id: 5,
    unread: true,
    type: "ai",
    icon: Sparkles,
    iconColor: "text-[#1ABC9C] bg-[#E8FAF6]",
    title: "Resumo IA gerado",
    subtitle: "Site Institucional Theodora Joias — pronto para enviar",
    time: "5h atrás",
  },
  {
    id: 6,
    unread: false,
    type: "created",
    avatar: "MB",
    avatarColor: "bg-[#1A2332]",
    title: "Você criou o projeto E-commerce Loja Bella",
    subtitle: "",
    time: "1d atrás",
  },
  {
    id: 7,
    unread: false,
    type: "invite",
    icon: UserPlus,
    iconColor: "text-[#1ABC9C] bg-[#E8FAF6]",
    title: "João Silva aceitou o convite",
    subtitle: "",
    time: "2d atrás",
  },
  {
    id: 8,
    unread: false,
    type: "payment",
    icon: CreditCard,
    iconColor: "text-[#6B7280] bg-gray-100",
    title: "Pagamento confirmado — Plano Professional",
    subtitle: "",
    time: "3d atrás",
  },
]

type FilterTab = "all" | "unread" | "mentions"

export function NotificationsDropdown({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<FilterTab>("all")

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "unread") return n.unread
    if (activeTab === "mentions") return n.type === "approval" || n.type === "adjustment"
    return true
  })

  const tabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: "Todas (8)" },
    { key: "unread", label: "Não lidas (5)" },
    { key: "mentions", label: "Menções (2)" },
  ]

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-0 top-full mt-2 w-[360px] bg-white rounded-xl shadow-xl border border-[#E5E7EB] z-50 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E7EB]">
          <h3 className="font-semibold text-[#1A2332]">Notificações</h3>
          <button className="text-sm text-[#1ABC9C] hover:text-[#16A085] font-medium">
            Marcar todas como lidas
          </button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 px-4 py-2 border-b border-[#E5E7EB]">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "px-3 py-1.5 text-sm rounded-md transition-colors",
                activeTab === tab.key
                  ? "bg-[#E8FAF6] text-[#1ABC9C] font-medium"
                  : "text-[#6B7280] hover:bg-gray-50"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Notification list */}
        <div className="max-h-[400px] overflow-y-auto">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={cn(
                "flex items-start gap-3 px-4 py-3 border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50 transition-colors",
                notification.unread ? "bg-[#E8FAF6]" : "bg-white"
              )}
            >
              {/* Unread indicator */}
              <div className="flex-shrink-0 pt-2">
                {notification.unread ? (
                  <div className="h-2 w-2 rounded-full bg-[#1ABC9C]" />
                ) : (
                  <div className="h-2 w-2" />
                )}
              </div>

              {/* Avatar or Icon */}
              {notification.avatar ? (
                <div
                  className={cn(
                    "h-9 w-9 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0",
                    notification.avatarColor
                  )}
                >
                  {notification.avatar}
                </div>
              ) : notification.icon ? (
                <div
                  className={cn(
                    "h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0",
                    notification.iconColor
                  )}
                >
                  <notification.icon className="h-4 w-4" />
                </div>
              ) : null}

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className={cn("text-sm text-[#1A2332]", notification.unread && "font-medium")}>
                  {notification.title}
                </p>
                {notification.subtitle && (
                  <p className="text-sm text-[#6B7280] truncate">{notification.subtitle}</p>
                )}
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-[#9CA3AF]">{notification.time}</span>
                  <button className="text-xs text-[#1ABC9C] hover:text-[#16A085] font-medium">
                    Ver
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-[#E5E7EB] px-4 py-3">
          <Link
            href="/dashboard/notificacoes"
            className="text-sm text-[#1ABC9C] hover:text-[#16A085] font-medium flex items-center justify-center gap-1"
          >
            Ver todas as notificações →
          </Link>
        </div>
      </div>
    </>
  )
}
