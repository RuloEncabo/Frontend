"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Download } from "lucide-react"
import { useState } from "react"

const lineHistory = [
  {
    id: 1,
    numeroLinea: "+54 11 1234-5678",
    usuario: "Juan Pérez",
    departamento: "Ventas",
    fechaAsignacion: "2024-01-15",
    fechaDevolucion: "2024-10-20",
    motivo: "Renuncia del empleado",
    estado: "Finalizada",
  },
  {
    id: 2,
    numeroLinea: "+54 11 2345-6789",
    usuario: "María González",
    departamento: "Marketing",
    fechaAsignacion: "2024-03-10",
    fechaDevolucion: null,
    motivo: "",
    estado: "Activa",
  },
  {
    id: 3,
    numeroLinea: "+54 11 3456-7890",
    usuario: "Carlos Rodríguez",
    departamento: "IT",
    fechaAsignacion: "2024-02-20",
    fechaDevolucion: null,
    motivo: "",
    estado: "Activa",
  },
  {
    id: 4,
    numeroLinea: "+54 11 4567-8901",
    usuario: "Ana López",
    departamento: "Recursos Humanos",
    fechaAsignacion: "2023-11-05",
    fechaDevolucion: "2024-09-15",
    motivo: "Cambio de posición",
    estado: "Finalizada",
  },
  {
    id: 5,
    numeroLinea: "+54 11 1234-5678",
    usuario: "Roberto Fernández",
    departamento: "Finanzas",
    fechaAsignacion: "2024-10-25",
    fechaDevolucion: null,
    motivo: "",
    estado: "Activa",
  },
]

export function LineHistoryTable() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredHistory = lineHistory.filter(
    (item) =>
      item.numeroLinea.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.departamento.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="text-xl">Historial de Asignación de Líneas</CardTitle>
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
              placeholder="Buscar por número, usuario o departamento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Número de Línea</TableHead>
                <TableHead>Usuario</TableHead>
                <TableHead>Departamento</TableHead>
                <TableHead>Fecha Asignación</TableHead>
                <TableHead>Fecha Devolución</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHistory.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{item.numeroLinea}</TableCell>
                  <TableCell>{item.usuario}</TableCell>
                  <TableCell>{item.departamento}</TableCell>
                  <TableCell>{item.fechaAsignacion}</TableCell>
                  <TableCell>{item.fechaDevolucion || "-"}</TableCell>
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
