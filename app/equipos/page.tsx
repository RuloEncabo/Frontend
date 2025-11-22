import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { EquipmentGrid } from "@/components/equipment-grid"

export default function EquiposPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-foreground mb-2">Stock de Equipos</h1>
            <p className="text-muted-foreground">Gestión de celulares y dispositivos</p>
          </div>

          <EquipmentGrid />
        </main>
      </div>
    </div>
  )
}
