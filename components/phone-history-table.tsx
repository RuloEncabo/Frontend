"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Download } from "lucide-react"
import { useState } from "react"

const phoneHistory = [
  {
    id: 1,
    equipo: "Samsung Galaxy S21",
    imei: "352025111234567",
    usuario: "Juan Pérez",
    departamento: "Ventas",
    fechaAsignacion: "2024-01-15",
    fechaDevolucion: "2024-10-20",
    condicion: "Buen estado",
    motivo: "Renuncia del empleado",
    estado: "Finalizada",
  },
  {
    id: 2,
    equipo: "iPhone 14 Pro",
    imei: "358520111234567",
    usuario: "María González",
    departamento: "Marketing",
    fechaAsignacion: "2024-03-10",
    fechaDevolucion: null,
    condicion: "Excelente",
    motivo: "",
    estado: "Activa",
  },
  {
    id: 3,
    equipo: "Motorola Edge 40",
    imei: "356789012345678",
    usuario: "Carlos Rodríguez",
    departamento: "IT",
    fechaAsignacion: "2024-02-20",
    fechaDevolucion: null,
    condicion: "Excelente",
    motivo: "",
    estado: "Activa",
  },
  {
    id: 4,
    equipo: "Samsung Galaxy A54",
    imei: "352025987654321",
    usuario: "Ana López",
    departamento: "Recursos Humanos",
    fechaAsignacion: "2023-11-05",
    fechaDevolucion: "2024-09-15",
    condicion: "Pantalla rota",
    motivo: "Cambio de posición",
    estado: "Finalizada",
  },
  {
    id: 5,
    equipo: "iPhone 13",
    imei: "358520987654321",
    usuario: "Roberto Fernández",
    departamento: "Finanzas",
    fechaAsignacion: "2024-10-25",
    fechaDevolucion: null,
    condicion: "Excelente",
    motivo: "",
    estado: "Activa",
  },
]

export function PhoneHistoryTable() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredHistory = phoneHistory.filter(
    (item) =>
      item.equipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.imei.includes(searchTerm) ||
      item.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.departamento.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="text-xl">Historial de Asignación de Teléfonos</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por equipo, IMEI, usuario o departamento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="rounded-lg border border-border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Equipo</TableHead>
                <TableHead>IMEI</TableHead>
                <TableHead>Usuario</TableHead>
                <TableHead>Departamento</TableHead>
                <TableHead>Fecha Asignación</TableHead>
                <TableHead>Fecha Devolución</TableHead>
                <TableHead>Condición</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHistory.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{item.equipo}</TableCell>
                  <TableCell className="font-mono text-sm">{item.imei}</TableCell>
                  <TableCell>{item.usuario}</TableCell>
                  <TableCell>{item.departamento}</TableCell>
                  <TableCell>{item.fechaAsignacion}</TableCell>
                  <TableCell>{item.fechaDevolucion || "-"}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.condicion === "Excelente" || item.condicion === "Buen estado" ? "default" : "destructive"
                      }
                    >
                      {item.condicion}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{item.motivo || "-"}</TableCell>
                  <TableCell>
                    <Badge variant={item.estado === "Activa" ? "default" : "secondary"}>{item.estado}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
