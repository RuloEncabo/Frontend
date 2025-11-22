"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Phone, User, Building2, Edit } from "lucide-react"

const assignments = [
  {
    id: 1,
    usuario: "Juan Pérez",
    departamento: "Ventas",
    telefono: "Samsung Galaxy S21",
    numeroLinea: "+54 11 1234-5678",
    estado: "Activo",
  },
  {
    id: 2,
    usuario: "María González",
    departamento: "Marketing",
    telefono: "iPhone 14 Pro",
    numeroLinea: "+54 11 2345-6789",
    estado: "Activo",
  },
  {
    id: 3,
    usuario: "Carlos Rodríguez",
    departamento: "IT",
    telefono: "Motorola Edge 40",
    numeroLinea: "+54 11 3456-7890",
    estado: "Activo",
  },
  {
    id: 4,
    usuario: "Ana López",
    departamento: "Recursos Humanos",
    telefono: "Samsung Galaxy A54",
    numeroLinea: "+54 11 4567-8901",
    estado: "Inactivo",
  },
  {
    id: 5,
    usuario: "Roberto Fernández",
    departamento: "Finanzas",
    telefono: "iPhone 13",
    numeroLinea: "+54 11 5678-9012",
    estado: "Activo",
  },
  {
    id: 6,
    usuario: "Laura Martínez",
    departamento: "Operaciones",
    telefono: "Xiaomi Redmi Note 12",
    numeroLinea: "+54 11 6789-0123",
    estado: "Activo",
  },
]

export function AssignmentGrid() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-xl">Asignaciones Actuales</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {assignments.map((assignment) => (
            <Card key={assignment.id} className="border-border hover:border-primary transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{assignment.usuario}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                        <Building2 className="w-3 h-3" />
                        {assignment.departamento}
                      </div>
                    </div>
                  </div>
                  <Badge variant={assignment.estado === "Activo" ? "default" : "secondary"} className="text-xs">
                    {assignment.estado}
                  </Badge>
                </div>

                <div className="space-y-2 pt-3 border-t border-border">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground font-medium">{assignment.telefono}</span>
                  </div>
                  <div className="text-sm text-muted-foreground ml-6">{assignment.numeroLinea}</div>
                </div>

                <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                  <Edit className="w-3 h-3 mr-2" />
                  Modificar Asignación
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
