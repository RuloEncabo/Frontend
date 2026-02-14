"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Download, AlertTriangle } from "lucide-react"
import { AddBreakageModal } from "./add-breakage-modal"

const mockBreakages = [
  {
    id: 1,
    fecha: "2024-01-15",
    chofer: "Juan Pérez",
    equipo: "Samsung Galaxy A54",
    imei: "352094123456789",
    tipoRotura: "Pantalla rota",
    descripcion: "Caída durante entrega",
    costoReparacion: "$45,000",
    estado: "Reparado",
    responsable: "Chofer",
  },
  {
    id: 2,
    fecha: "2024-01-18",
    chofer: "Carlos Rodríguez",
    equipo: "Motorola G52",
    imei: "358240123456789",
    tipoRotura: "Daño por agua",
    descripcion: "Lluvia durante reparto",
    costoReparacion: "$32,000",
    estado: "En reparación",
    responsable: "Chofer",
  },
  {
    id: 3,
    fecha: "2024-01-20",
    chofer: "Juan Pérez",
    equipo: "Samsung A04",
    imei: "354789123456789",
    tipoRotura: "Batería hinchada",
    descripcion: "Defecto de fábrica",
    costoReparacion: "$0",
    estado: "Reemplazado",
    responsable: "Fabricante",
  },
]

export function BreakageTable() {
  const [search, setSearch] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const filteredBreakages = mockBreakages.filter(
    (breakage) =>
      breakage.chofer.toLowerCase().includes(search.toLowerCase()) ||
      breakage.equipo.toLowerCase().includes(search.toLowerCase()) ||
      breakage.tipoRotura.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <>
      <Card className="border-border">
        <CardHeader className="border-b border-border">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Historial de Roturas
            </CardTitle>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar roturas..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 w-full sm:w-[250px]"
                />
              </div>
              <Button onClick={() => setIsAddModalOpen(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Registrar Rotura
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Exportar
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Chofer</TableHead>
                  <TableHead>Equipo</TableHead>
                  <TableHead>IMEI</TableHead>
                  <TableHead>Tipo de Rotura</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Costo</TableHead>
                  <TableHead>Responsable</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBreakages.map((breakage) => (
                  <TableRow key={breakage.id}>
                    <TableCell className="font-medium">{breakage.fecha}</TableCell>
                    <TableCell>{breakage.chofer}</TableCell>
                    <TableCell>{breakage.equipo}</TableCell>
                    <TableCell className="font-mono text-sm">{breakage.imei}</TableCell>
                    <TableCell>{breakage.tipoRotura}</TableCell>
                    <TableCell className="max-w-xs truncate">{breakage.descripcion}</TableCell>
                    <TableCell className="font-semibold">{breakage.costoReparacion}</TableCell>
                    <TableCell>
                      <Badge variant={breakage.responsable === "Chofer" ? "destructive" : "secondary"}>
                        {breakage.responsable}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          breakage.estado === "Reparado"
                            ? "default"
                            : breakage.estado === "En reparación"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {breakage.estado}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AddBreakageModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </>
  )
}
