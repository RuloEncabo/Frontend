"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { User, Building2, Laptop, Smartphone, PhoneCall, Eye } from "lucide-react"

const userDevices = [
  {
    id: 1,
    usuario: "Juan Pérez",
    departamento: "Ventas",
    cargo: "Gerente de Ventas",
    dispositivos: {
      linea: "+54 11 1234-5678",
      celular: "Samsung Galaxy S21",
      notebook: "Dell Latitude 5420",
      pc: null,
    },
    estado: "Activo",
  },
  {
    id: 2,
    usuario: "María González",
    departamento: "Marketing",
    cargo: "Diseñadora",
    dispositivos: {
      linea: "+54 11 2345-6789",
      celular: "iPhone 14 Pro",
      notebook: null,
      pc: "HP ProDesk 400 G7",
    },
    estado: "Activo",
  },
  {
    id: 3,
    usuario: "Carlos Rodríguez",
    departamento: "IT",
    cargo: "Desarrollador",
    dispositivos: {
      linea: "+54 11 3456-7890",
      celular: "Motorola Edge 40",
      notebook: "Lenovo ThinkPad X1",
      pc: "Dell OptiPlex 7090",
    },
    estado: "Activo",
  },
  {
    id: 4,
    usuario: "Ana López",
    departamento: "Recursos Humanos",
    cargo: "Analista RRHH",
    dispositivos: {
      linea: null,
      celular: null,
      notebook: "HP EliteBook 840",
      pc: null,
    },
    estado: "Activo",
  },
  {
    id: 5,
    usuario: "Roberto Fernández",
    departamento: "Finanzas",
    cargo: "Contador",
    dispositivos: {
      linea: "+54 11 5678-9012",
      celular: "iPhone 13",
      notebook: null,
      pc: "Lenovo ThinkCentre M90",
    },
    estado: "Activo",
  },
  {
    id: 6,
    usuario: "Laura Martínez",
    departamento: "Operaciones",
    cargo: "Coordinadora",
    dispositivos: {
      linea: "+54 11 6789-0123",
      celular: "Xiaomi Redmi Note 12",
      notebook: "Asus VivoBook 15",
      pc: null,
    },
    estado: "Inactivo",
  },
]

export function UserDevicesGrid() {
  const countDevices = (dispositivos: any) => {
    let count = 0
    if (dispositivos.linea) count++
    if (dispositivos.celular) count++
    if (dispositivos.notebook) count++
    if (dispositivos.pc) count++
    return count
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Dispositivos Asignados por Usuario</CardTitle>
          <Badge variant="secondary" className="text-sm">
            {userDevices.length} usuarios
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {userDevices.map((user) => {
            const deviceCount = countDevices(user.dispositivos)
            return (
              <Card key={user.id} className="border-border hover:border-primary transition-colors">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-primary/10">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{user.usuario}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{user.cargo}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <Building2 className="w-3 h-3" />
                          {user.departamento}
                        </div>
                      </div>
                    </div>
                    <Badge variant={user.estado === "Activo" ? "default" : "secondary"} className="text-xs">
                      {user.estado}
                    </Badge>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="text-muted-foreground font-medium">Dispositivos asignados</span>
                      <Badge variant="outline" className="text-xs">
                        {deviceCount} {deviceCount === 1 ? "dispositivo" : "dispositivos"}
                      </Badge>
                    </div>

                    {user.dispositivos.linea && (
                      <div className="flex items-center gap-2.5 p-2 rounded-md bg-muted/40">
                        <PhoneCall className="w-4 h-4 text-primary" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">Línea telefónica</p>
                          <p className="text-sm font-medium text-foreground">{user.dispositivos.linea}</p>
                        </div>
                      </div>
                    )}

                    {user.dispositivos.celular && (
                      <div className="flex items-center gap-2.5 p-2 rounded-md bg-muted/40">
                        <Smartphone className="w-4 h-4 text-primary" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">Equipo celular</p>
                          <p className="text-sm font-medium text-foreground">{user.dispositivos.celular}</p>
                        </div>
                      </div>
                    )}

                    {user.dispositivos.notebook && (
                      <div className="flex items-center gap-2.5 p-2 rounded-md bg-muted/40">
                        <Laptop className="w-4 h-4 text-primary" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">Notebook</p>
                          <p className="text-sm font-medium text-foreground">{user.dispositivos.notebook}</p>
                        </div>
                      </div>
                    )}

                    {user.dispositivos.pc && (
                      <div className="flex items-center gap-2.5 p-2 rounded-md bg-muted/40">
                        <Laptop className="w-4 h-4 text-primary" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">PC de escritorio</p>
                          <p className="text-sm font-medium text-foreground">{user.dispositivos.pc}</p>
                        </div>
                      </div>
                    )}

                    {deviceCount === 0 && (
                      <div className="text-center py-4">
                        <p className="text-sm text-muted-foreground">Sin dispositivos asignados</p>
                      </div>
                    )}
                  </div>

                  <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                    <Eye className="w-3.5 h-3.5 mr-2" />
                    Ver Detalles
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
