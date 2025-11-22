"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, FileText, Download } from "lucide-react"

const mockDiscounts = [
  {
    id: 1,
    numeroLinea: "011-1234-5678",
    chofer: "Juan Pérez",
    periodo: "Enero 2024",
    importe: "$12,500",
    estado: "Pendiente",
    fechaCarga: "2024-01-25",
  },
  {
    id: 2,
    numeroLinea: "011-2345-6789",
    chofer: "Carlos Rodríguez",
    periodo: "Enero 2024",
    importe: "$8,300",
    estado: "Aplicado",
    fechaCarga: "2024-01-25",
  },
  {
    id: 3,
    numeroLinea: "011-3456-7890",
    chofer: "Miguel Sánchez",
    periodo: "Enero 2024",
    importe: "$15,200",
    estado: "Pendiente",
    fechaCarga: "2024-01-25",
  },
]

export function DiscountTable() {
  const [search, setSearch] = useState("")

  const filteredDiscounts = mockDiscounts.filter(
    (discount) => discount.chofer.toLowerCase().includes(search.toLowerCase()) || discount.numeroLinea.includes(search),
  )

  const handleExportPDF = (discount: (typeof mockDiscounts)[0]) => {
    console.log("[v0] Exportando PDF para:", discount.chofer)
    // Aquí se implementaría la generación del PDF
  }

  return (
    <Card className="border-border">
      <CardHeader className="border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Descuentos Cargados
          </CardTitle>
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por chofer o línea..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 w-full sm:w-[300px]"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Número de Línea</TableHead>
                <TableHead>Chofer Fletero</TableHead>
                <TableHead>Período</TableHead>
                <TableHead>Importe</TableHead>
                <TableHead>Fecha de Carga</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDiscounts.map((discount) => (
                <TableRow key={discount.id}>
                  <TableCell className="font-mono font-medium">{discount.numeroLinea}</TableCell>
                  <TableCell>{discount.chofer}</TableCell>
                  <TableCell>{discount.periodo}</TableCell>
                  <TableCell className="font-semibold text-red-600">{discount.importe}</TableCell>
                  <TableCell>{discount.fechaCarga}</TableCell>
                  <TableCell>
                    <Badge variant={discount.estado === "Aplicado" ? "default" : "secondary"}>{discount.estado}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleExportPDF(discount)} className="gap-2">
                      <Download className="w-4 h-4" />
                      Exportar PDF
                    </Button>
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
