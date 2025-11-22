"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, TrendingUp } from "lucide-react"

const driverStats = [
  { nombre: "Juan Pérez", roturas: 5, ultimaRotura: "2024-01-20", costoTotal: "$145,000" },
  { nombre: "Carlos Rodríguez", roturas: 3, ultimaRotura: "2024-01-18", costoTotal: "$89,000" },
  { nombre: "Miguel Sánchez", roturas: 2, ultimaRotura: "2024-01-10", costoTotal: "$52,000" },
  { nombre: "Roberto López", roturas: 2, ultimaRotura: "2024-01-05", costoTotal: "$48,000" },
]

export function DriverBreakageStats() {
  const maxRoturas = Math.max(...driverStats.map((d) => d.roturas))

  return (
    <Card className="border-border">
      <CardHeader className="border-b border-border">
        <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-red-600" />
          Indicador de Roturas por Chofer
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {driverStats.map((driver) => (
            <div key={driver.nombre} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertTriangle
                    className={`w-5 h-5 ${driver.roturas >= 4 ? "text-red-600" : driver.roturas >= 2 ? "text-amber-600" : "text-muted-foreground"}`}
                  />
                  <div>
                    <p className="font-medium text-foreground">{driver.nombre}</p>
                    <p className="text-sm text-muted-foreground">Última rotura: {driver.ultimaRotura}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{driver.roturas} roturas</p>
                  <p className="text-sm text-muted-foreground">Total: {driver.costoTotal}</p>
                </div>
              </div>
              <Progress
                value={(driver.roturas / maxRoturas) * 100}
                className={`h-2 ${driver.roturas >= 4 ? "[&>div]:bg-red-600" : driver.roturas >= 2 ? "[&>div]:bg-amber-600" : ""}`}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
