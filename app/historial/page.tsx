"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { LineHistoryTable } from "@/components/line-history-table"
import { PhoneHistoryTable } from "@/components/phone-history-table"
import { ComputerHistoryTable } from "@/components/computer-history-table"
import { AssignLineModal } from "@/components/assign-line-modal"
import { AssignEquipmentModal } from "@/components/assign-equipment-modal"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function HistorialPage() {
  const [isLineModalOpen, setIsLineModalOpen] = useState(false)
  const [isEquipmentModalOpen, setIsEquipmentModalOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6 lg:p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-foreground mb-2">Historial de Asignaciones</h1>
              <p className="text-muted-foreground">Registro completo de asignaciones y cambios</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setIsLineModalOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Asignar Línea
              </Button>
              <Button onClick={() => setIsEquipmentModalOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Asignar Equipo
              </Button>
            </div>
          </div>

          <div className="space-y-8">
            <LineHistoryTable />
            <PhoneHistoryTable />
            <ComputerHistoryTable />
          </div>
        </main>
      </div>

      <AssignLineModal isOpen={isLineModalOpen} onClose={() => setIsLineModalOpen(false)} />
      <AssignEquipmentModal isOpen={isEquipmentModalOpen} onClose={() => setIsEquipmentModalOpen(false)} />
    </div>
  )
}
