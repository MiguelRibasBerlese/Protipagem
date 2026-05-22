"use client"

import { useState } from "react"
import { Search, Bell, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NotificationsDropdown } from "./notifications-dropdown"

export function DashboardHeader({ title = "Dashboard" }: { title?: string }) {
  const [showNotifications, setShowNotifications] = useState(true)

  return (
    <header className="h-16 border-b border-[#E5E7EB] bg-white flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold text-[#1A2332]">{title}</h1>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-[#6B7280] hover:text-[#1A2332]">
          <Search className="h-5 w-5" />
        </Button>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="text-[#6B7280] hover:text-[#1A2332] relative"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-red-500 text-white text-xs font-medium flex items-center justify-center">
              5
            </span>
          </Button>

          {showNotifications && (
            <NotificationsDropdown onClose={() => setShowNotifications(false)} />
          )}
        </div>

        <div className="flex items-center gap-2 ml-2 cursor-pointer hover:bg-gray-50 rounded-lg px-2 py-1">
          <div className="h-8 w-8 rounded-full bg-[#1A2332] flex items-center justify-center text-white text-sm font-medium">
            MB
          </div>
          <span className="text-sm font-medium text-[#1A2332]">Miguel Berlese</span>
          <ChevronDown className="h-4 w-4 text-[#6B7280]" />
        </div>
      </div>
    </header>
  )
}
