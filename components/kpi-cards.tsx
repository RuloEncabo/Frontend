"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Phone, PhoneOff, Smartphone, Package, Truck, Users, AlertTriangle, Laptop, Monitor } from "lucide-react"

const kpis = [
  {
    title: "Líneas Activas",
    value: "245",
    icon: Phone,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
  },
  {
    title: "Líneas Suspendidas",
    value: "18",
    icon: PhoneOff,
    color: "text-amber-600",
    bgColor: "bg-amber-50 dark:bg-amber-950/20",
  },
  {
    title: "Celulares Asignados",
    value: "198",
    icon: Smartphone,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/20",
  },
  {
    title: "Celulares en Stock",
    value: "47",
    icon: Package,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
  },
  {
    title: "PCs en Stock",
    value: "32",
    icon: Monitor,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 dark:bg-indigo-950/20",
  },
  {
    title: "Notebooks en Stock",
    value: "28",
    icon: Laptop,
    color: "text-violet-600",
    bgColor: "bg-violet-50 dark:bg-violet-950/20",
  },
  {
    title: "Líneas Flota Propia",
    value: "156",
    icon: Truck,
    color: "text-cyan-600",
    bgColor: "bg-cyan-50 dark:bg-cyan-950/20",
  },
  {
    title: "Líneas Fleteros",
    value: "89",
    icon: Users,
    color: "text-pink-600",
    bgColor: "bg-pink-50 dark:bg-pink-950/20",
  },
  {
    title: "Equipos Rotos",
    value: "23",
    icon: AlertTriangle,
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-950/20",
  },
]

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpis.map((kpi) => (
        <Card key={kpi.title} className="border-border">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-2">{kpi.title}</p>
                <p className="text-3xl font-semibold text-foreground">{kpi.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
