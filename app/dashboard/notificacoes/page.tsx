"use client"

import { useState } from "react"
import { NotificationsHeader } from "@/components/notifications/notifications-header"
import { NotificationsFilters } from "@/components/notifications/notifications-filters"
import { NotificationsList } from "@/components/notifications/notifications-list"

export default function NotificacoesPage() {
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "approvals" | "tasks" | "ai" | "system">("all")

  return (
    <div className="p-6 max-w-5xl">
      <NotificationsHeader />
      <div className="mt-6">
        <NotificationsFilters activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
      <NotificationsList />
    </div>
  )
}
