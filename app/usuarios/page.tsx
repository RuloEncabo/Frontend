import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { UsersTable } from "@/components/users-table"

export default function UsuariosPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-foreground mb-2">Gestión de Usuarios</h1>
            <p className="text-muted-foreground">Administra los usuarios del sistema</p>
          </div>

          <UsersTable />
        </main>
      </div>
    </div>
  )
}
