"use client"

import { AlertCircle, Sparkles, UserPlus, CreditCard, Check, Eye, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const notificationsData = {
  today: [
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
  ],
  yesterday: [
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
      time: "1d atrás",
    },
    {
      id: 8,
      unread: false,
      type: "payment",
      icon: CreditCard,
      iconColor: "text-[#6B7280] bg-gray-100",
      title: "Pagamento confirmado — Plano Professional",
      subtitle: "",
      time: "1d atrás",
    },
  ],
  thisWeek: [
    {
      id: 9,
      unread: false,
      type: "completed",
      avatar: "BC",
      avatarColor: "bg-pink-500",
      title: "Beatriz Costa finalizou revisão do projeto",
      subtitle: "Landing Page — Consultoria Finanças",
      time: "3d atrás",
    },
    {
      id: 10,
      unread: false,
      type: "ai",
      icon: Sparkles,
      iconColor: "text-[#1ABC9C] bg-[#E8FAF6]",
      title: "Relatório semanal gerado",
      subtitle: "Resumo de produtividade — Semana 21",
      time: "4d atrás",
    },
    {
      id: 11,
      unread: false,
      type: "system",
      icon: Bell,
      iconColor: "text-[#6B7280] bg-gray-100",
      title: "Lembrete: Reunião com cliente amanhã",
      subtitle: "Theodora Joias — 14:00",
      time: "5d atrás",
    },
    {
      id: 12,
      unread: false,
      type: "approval",
      avatar: "LM",
      avatarColor: "bg-purple-500",
      title: "Cliente aprovou todas as entregas",
      subtitle: "Identidade Visual — Café Aroma",
      time: "6d atrás",
    },
  ],
}

type Notification = (typeof notificationsData.today)[0]

function NotificationRow({ notification }: { notification: Notification }) {
  return (
    <div
      className={cn(
        "flex items-start gap-4 px-4 py-4 border-b border-[#E5E7EB] last:border-0 group hover:bg-gray-50 transition-colors",
        notification.unread ? "bg-[#E8FAF6]" : "bg-white"
      )}
    >
      {/* Unread indicator */}
      <div className="flex-shrink-0 pt-2">
        {notification.unread ? (
          <div className="h-2.5 w-2.5 rounded-full bg-[#1ABC9C]" />
        ) : (
          <div className="h-2.5 w-2.5" />
        )}
      </div>

      {/* Avatar or Icon */}
      {notification.avatar ? (
        <div
          className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0",
            notification.avatarColor
          )}
        >
          {notification.avatar}
        </div>
      ) : notification.icon ? (
        <div
          className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0",
            notification.iconColor
          )}
        >
          <notification.icon className="h-5 w-5" />
        </div>
      ) : null}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={cn("text-sm text-[#1A2332]", notification.unread && "font-medium")}>
          {notification.title}
        </p>
        {notification.subtitle && (
          <p className="text-sm text-[#6B7280] mt-0.5">{notification.subtitle}</p>
        )}
        <span className="text-xs text-[#9CA3AF] mt-1 block">{notification.time}</span>
      </div>

      {/* Actions (visible on hover) */}
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {notification.unread && (
          <Button variant="ghost" size="sm" className="text-[#6B7280] hover:text-[#1A2332] h-8">
            <Check className="h-4 w-4 mr-1" />
            Marcar como lida
          </Button>
        )}
        <Button variant="ghost" size="sm" className="text-[#1ABC9C] hover:text-[#16A085] h-8">
          <Eye className="h-4 w-4 mr-1" />
          Ver
        </Button>
      </div>
    </div>
  )
}

function NotificationGroup({ title, notifications }: { title: string; notifications: Notification[] }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-[#6B7280] uppercase tracking-wide px-4 mb-2">
        {title}
      </h3>
      <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
        {notifications.map((notification) => (
          <NotificationRow key={notification.id} notification={notification} />
        ))}
      </div>
    </div>
  )
}

export function NotificationsList() {
  return (
    <div className="mt-6">
      <NotificationGroup title="Hoje" notifications={notificationsData.today} />
      <NotificationGroup title="Ontem" notifications={notificationsData.yesterday} />
      <NotificationGroup title="Esta semana" notifications={notificationsData.thisWeek} />

      {/* Empty state card */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#E8FAF6] flex items-center justify-center">
          <Bell className="h-8 w-8 text-[#1ABC9C]" />
        </div>
        <h4 className="text-lg font-semibold text-[#1A2332] mb-1">Você está em dia!</h4>
        <p className="text-[#6B7280]">Nenhuma notificação antiga para exibir</p>
      </div>
    </div>
  )
}
