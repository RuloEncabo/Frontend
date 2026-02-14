import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { KpiCards } from "@/components/kpi-cards"
import { PhoneLinesTable } from "@/components/phone-lines-table"
import { ReplacementLog } from "@/components/replacement-log"
import { UserDevicesGrid } from "@/components/user-devices-grid"

export default function HomePage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-primary">
                Gestión de Dispositivos
            </h1>

            <p className="text-muted-foreground mt-2">
              Panel de control y administración de dispositivos TI
            </p>
          </div>

          <KpiCards />

          <div className="mt-8">
            <UserDevicesGrid />
          </div>

          <div className="mt-8">
            <PhoneLinesTable />
          </div>

          <div className="mt-8">
            <ReplacementLog />
          </div>
        </main>
      </div>
    </div>
  )
}
