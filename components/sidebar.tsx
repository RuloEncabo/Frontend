"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Smartphone, Settings, Users, History, AlertTriangle, FileText, Laptop } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Inicio", href: "/", icon: Home },
  { name: "Equipos Moviles", href: "/equipos", icon: Smartphone },
  { name: "PCs/Notebooks", href: "/computadoras", icon: Laptop },
  { name: "Usuarios", href: "/usuarios", icon: Users },
  { name: "Historial", href: "/historial", icon: History },
  { name: "Roturas", href: "/roturas", icon: AlertTriangle },
  { name: "Descuentos", href: "/descuentos", icon: FileText },
  { name: "Configuración", href: "/configuracion", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col">
      <div className="p-6 border-b border-border shadow bg-sidebar-border">
        <h2 className="text-xl text-foreground font-sans font-normal">Gestion Dispositivos</h2>
      </div>

      <nav className="flex-1 p-4 bg-sidebar-border">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors flex-row justify-start font-sans",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
