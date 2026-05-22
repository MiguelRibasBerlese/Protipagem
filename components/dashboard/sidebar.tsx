"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  DollarSign,
  Globe,
  Settings,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Projetos", href: "/dashboard/projetos", icon: FolderKanban },
  { name: "Tarefas", href: "/dashboard/tarefas", icon: CheckSquare },
  { name: "Equipe", href: "/dashboard/equipe", icon: Users },
  { name: "Financeiro", href: "/dashboard/financeiro", icon: DollarSign },
  { name: "Portal do Cliente", href: "/dashboard/portal", icon: Globe },
  { name: "Configurações", href: "/dashboard/configuracoes", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-60 flex-col bg-[#1A2332]">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 px-6">
        <span className="text-xl font-bold text-white">MintBoard</span>
        <span className="text-xs text-[#1ABC9C]">by NexMint Labs</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "border-l-2 border-[#1ABC9C] bg-[#E8FAF6] text-[#1ABC9C]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src="/avatars/miguel.jpg" alt="Miguel" />
            <AvatarFallback className="bg-[#1ABC9C] text-white">MR</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Miguel Rocha</p>
            <Badge variant="secondary" className="mt-0.5 bg-[#1ABC9C]/20 text-[#1ABC9C] text-xs">
              Admin
            </Badge>
          </div>
        </div>
      </div>
    </aside>
  )
}
