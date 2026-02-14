import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { BreakageTable } from "@/components/breakage-table"
import { DriverBreakageStats } from "@/components/driver-breakage-stats"

export default function RoturasPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-foreground mb-2">Registro de Roturas</h1>
            <p className="text-muted-foreground">Control de equipos dañados y estadísticas por chofer</p>
          </div>

          <DriverBreakageStats />

          <div className="mt-8">
            <BreakageTable />
          </div>
        </main>
      </div>
    </div>
  )
}
