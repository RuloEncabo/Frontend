import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { ComputersGrid } from "@/components/computers-grid"

export default function ComputadorasPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
                Gestión de PCs y Notebooks
            </h1>
            <p className="text-muted-foreground text-base mt-2">
                Administración centralizada de dispositivos TI
            </p>
          </div>

          <ComputersGrid />
        </main>
      </div>
    </div>
  )
}
