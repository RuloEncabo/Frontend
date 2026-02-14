import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { DiscountUploader } from "@/components/discount-uploader"
import { DiscountTable } from "@/components/discount-table"

export default function DescuentosPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-foreground mb-2">Gestión de Descuentos</h1>
            <p className="text-muted-foreground">
              Cargar descuentos por consumo y generar reportes para choferes fleteros
            </p>
          </div>

          <DiscountUploader />

          <div className="mt-8">
            <DiscountTable />
          </div>
        </main>
      </div>
    </div>
  )
}
