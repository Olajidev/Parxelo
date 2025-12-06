"use client"

import Link from "next/link"
import { useState } from "react"
import Image from "next/image"
import {
  DashboardIcon,
  VerificationsIcon,
  AgentsIcon,
  CompaniesIcon,
  DeliveriesIcon,
  MessagesIcon,
  WalletIcon,
  SettingsIcon,
} from "./icons/sidebar-icons"

const menuItems = [
  { icon: DashboardIcon, label: "Dashboard", href: "#" },
  { icon: VerificationsIcon, label: "Verifications", href: "#" },
  { icon: AgentsIcon, label: "Agents", href: "#" },
  { icon: CompaniesIcon, label: "Companies", href: "#" },
  { icon: DeliveriesIcon, label: "Deliveries", href: "#" },
  { icon: MessagesIcon, label: "Messages", href: "#" },
  { icon: WalletIcon, label: "Wallet", href: "#" },
  { icon: SettingsIcon, label: "Settings", href: "#" },
]

export function Sidebar() {
  const [activeMenu, setActiveMenu] = useState("Agents")

  return (
    <div className="w-56 bg-white border-r border-border">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Image src="/parxelo-logo.png" alt="Parxelo" width={180} height={48} className="w-full h-auto" />
      </div>

      {/* Menu Items */}
      <nav className="mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = item.label === activeMenu
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setActiveMenu(item.label)}
              className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                isActive
                  ? "text-blue-600 bg-blue-50 border-l-2 border-blue-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
