"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const replacements = [
  {
    id: 1,
    fechaPedido: "2024-10-15",
    fechaLlegada: "2024-10-22",
    numeroLinea: "+54 11 5678-9012",
  },
  {
    id: 2,
    fechaPedido: "2024-10-18",
    fechaLlegada: "2024-10-25",
    numeroLinea: "+54 11 6789-0123",
  },
]

export function ReplacementLog() {
  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Registro de Reposición de Líneas</CardTitle>
          <Button variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Registro
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Fecha de Pedido</TableHead>
                <TableHead>Fecha de Llegada de Chip</TableHead>
                <TableHead>Número de Línea</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {replacements.map((replacement) => (
                <TableRow key={replacement.id} className="hover:bg-muted/50">
                  <TableCell>{replacement.fechaPedido}</TableCell>
                  <TableCell>{replacement.fechaLlegada}</TableCell>
                  <TableCell className="font-medium">{replacement.numeroLinea}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
