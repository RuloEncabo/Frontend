"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Download } from "lucide-react"

const mockComputerHistory = [
  {
    id: 1,
    computerType: "Notebook",
    brand: "Lenovo",
    model: "ThinkPad X1",
    serialNumber: "PC1234567890",
    userName: "Juan Pérez",
    assignmentDate: "2024-01-15",
    returnDate: null,
    reason: "Nueva incorporación",
    condition: "Excelente",
    status: "Activo",
    observations: "Equipo nuevo entregado",
  },
  {
    id: 2,
    computerType: "PC Desktop",
    brand: "Dell",
    model: "OptiPlex 7090",
    serialNumber: "PC0987654321",
    userName: "María González",
    assignmentDate: "2023-11-10",
    returnDate: null,
    reason: "Asignación permanente",
    condition: "Buena",
    status: "Activo",
    observations: "Para uso en oficina",
  },
  {
    id: 3,
    computerType: "Notebook",
    brand: "HP",
    model: "EliteBook 840",
    serialNumber: "PC5555666777",
    userName: "Carlos López",
    assignmentDate: "2023-09-20",
    returnDate: "2024-01-10",
    reason: "Trabajo remoto",
    condition: "Regular",
    status: "Devuelto",
    observations: "Devuelto por fin de contrato",
  },
]

export function ComputerHistoryTable() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredHistory = mockComputerHistory.filter(
    (record) =>
      record.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleExport = () => {
    console.log("[v0] Exporting computer history to CSV")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Historial de Asignación de PCs/Notebooks</CardTitle>
          <Button variant="outline" size="sm" onClick={handleExport} className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Exportar
          </Button>
        </div>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Buscar por usuario, marca, modelo o número de serie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Tipo</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Equipo</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">S/N</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Usuario</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Fecha Asignación</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Fecha Devolución</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Motivo</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Condición</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Estado</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.map((record) => (
                <tr key={record.id} className="border-b hover:bg-accent/50 transition-colors">
                  <td className="py-3 px-4 text-sm">{record.computerType}</td>
                  <td className="py-3 px-4 text-sm font-medium">
                    {record.brand} {record.model}
                  </td>
                  <td className="py-3 px-4 text-sm font-mono text-xs">{record.serialNumber}</td>
                  <td className="py-3 px-4 text-sm">{record.userName}</td>
                  <td className="py-3 px-4 text-sm">{new Date(record.assignmentDate).toLocaleDateString()}</td>
                  <td className="py-3 px-4 text-sm">
                    {record.returnDate ? new Date(record.returnDate).toLocaleDateString() : "-"}
                  </td>
                  <td className="py-3 px-4 text-sm">{record.reason}</td>
                  <td className="py-3 px-4 text-sm">
                    <Badge
                      variant="outline"
                      className={
                        record.condition === "Excelente"
                          ? "bg-green-500/10 text-green-700 border-green-200"
                          : record.condition === "Buena"
                            ? "bg-blue-500/10 text-blue-700 border-blue-200"
                            : "bg-yellow-500/10 text-yellow-700 border-yellow-200"
                      }
                    >
                      {record.condition}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <Badge
                      variant="outline"
                      className={
                        record.status === "Activo"
                          ? "bg-green-500/10 text-green-700 border-green-200"
                          : "bg-gray-500/10 text-gray-700 border-gray-200"
                      }
                    >
                      {record.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
