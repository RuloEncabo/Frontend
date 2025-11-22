"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Filter } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { AddEditLineModal } from "@/components/add-edit-line-modal"

// Datos de ejemplo
const phoneLines = [
  {
    id: 1,
    numero: "+54 11 2345-6789",
    operadora: "Movistar",
    plan: "Empresarial 50GB",
    usuario: "Juan Pérez",
    imei: "352094087982345",
    estado: "Activa",
    fechaAlta: "2024-01-15",
  },
  {
    id: 2,
    numero: "+54 11 3456-7890",
    operadora: "Claro",
    plan: "Premium 100GB",
    usuario: "María González",
    imei: "352094087982346",
    estado: "Activa",
    fechaAlta: "2024-01-20",
  },
  {
    id: 3,
    numero: "+54 11 4567-8901",
    operadora: "Personal",
    plan: "Básico 20GB",
    usuario: "Carlos Rodríguez",
    imei: "352094087982347",
    estado: "Suspendida",
    fechaAlta: "2024-02-10",
  },
]

export function PhoneLinesTable() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <>
      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Líneas Telefónicas</CardTitle>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Registro
            </Button>
          </div>

          <div className="flex gap-4 mt-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por número..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Número</TableHead>
                  <TableHead>Operadora</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Usuario Asignado</TableHead>
                  <TableHead>IMEI</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Fecha de Alta</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {phoneLines.map((line) => (
                  <TableRow key={line.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{line.numero}</TableCell>
                    <TableCell>{line.operadora}</TableCell>
                    <TableCell>{line.plan}</TableCell>
                    <TableCell>{line.usuario}</TableCell>
                    <TableCell className="font-mono text-sm">{line.imei}</TableCell>
                    <TableCell>
                      <Badge variant={line.estado === "Activa" ? "default" : "secondary"}>{line.estado}</Badge>
                    </TableCell>
                    <TableCell>{line.fechaAlta}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AddEditLineModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
