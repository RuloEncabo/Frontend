"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Laptop, Monitor, Edit, UserPlus } from "lucide-react"
import { AddEditComputerModal } from "./add-edit-computer-modal"
import { AssignComputerModal } from "./assign-computer-modal"

const mockComputers = [
  {
    id: 1,
    type: "Notebook",
    brand: "Lenovo",
    model: "ThinkPad X1 Carbon",
    serialNumber: "PC1234567890",
    processor: "Intel i7-11th Gen",
    ram: "16GB",
    storage: "512GB SSD",
    status: "Disponible",
    assignedTo: null,
    purchaseDate: "2023-05-15",
    condition: "Excelente",
  },
  {
    id: 2,
    type: "PC Desktop",
    brand: "Dell",
    model: "OptiPlex 7090",
    serialNumber: "PC0987654321",
    processor: "Intel i5-11th Gen",
    ram: "8GB",
    storage: "256GB SSD",
    status: "Asignado",
    assignedTo: "María González",
    purchaseDate: "2023-03-20",
    condition: "Buena",
  },
  {
    id: 3,
    type: "Notebook",
    brand: "HP",
    model: "EliteBook 840",
    serialNumber: "PC5555666777",
    processor: "Intel i7-10th Gen",
    ram: "16GB",
    storage: "1TB SSD",
    status: "Asignado",
    assignedTo: "Carlos López",
    purchaseDate: "2022-11-10",
    condition: "Excelente",
  },
  {
    id: 4,
    type: "Notebook",
    brand: "Asus",
    model: "VivoBook 15",
    serialNumber: "PC8888999000",
    processor: "AMD Ryzen 5",
    ram: "8GB",
    storage: "512GB SSD",
    status: "En reparación",
    assignedTo: null,
    purchaseDate: "2023-01-08",
    condition: "Regular",
  },
]

export function ComputersGrid() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false)
  const [selectedComputer, setSelectedComputer] = useState<(typeof mockComputers)[0] | null>(null)

  const filteredComputers = mockComputers.filter((computer) => {
    const matchesSearch =
      computer.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      computer.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      computer.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || computer.type === filterType
    const matchesStatus = filterStatus === "all" || computer.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const handleEdit = (computer: (typeof mockComputers)[0]) => {
    setSelectedComputer(computer)
    setIsAddModalOpen(true)
  }

  const handleAssign = (computer: (typeof mockComputers)[0]) => {
    setSelectedComputer(computer)
    setIsAssignModalOpen(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Disponible":
        return "bg-green-500/10 text-green-700 border-green-200"
      case "Asignado":
        return "bg-blue-500/10 text-blue-700 border-blue-200"
      case "En reparación":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-200"
      case "Dado de baja":
        return "bg-red-500/10 text-red-700 border-red-200"
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Buscar por marca, modelo o número de serie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            <SelectItem value="Notebook">Notebook</SelectItem>
            <SelectItem value="PC Desktop">PC Desktop</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los estados</SelectItem>
            <SelectItem value="Disponible">Disponible</SelectItem>
            <SelectItem value="Asignado">Asignado</SelectItem>
            <SelectItem value="En reparación">En reparación</SelectItem>
            <SelectItem value="Dado de baja">Dado de baja</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={() => setIsAddModalOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Equipo
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredComputers.map((computer) => (
          <Card key={computer.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {computer.type === "Notebook" ? (
                    <Laptop className="h-8 w-8 text-primary" />
                  ) : (
                    <Monitor className="h-8 w-8 text-primary" />
                  )}
                  <div>
                    <CardTitle className="text-lg">{computer.brand}</CardTitle>
                    <p className="text-sm text-muted-foreground">{computer.model}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">S/N:</span>
                  <span className="font-medium">{computer.serialNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Procesador:</span>
                  <span className="font-medium">{computer.processor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">RAM:</span>
                  <span className="font-medium">{computer.ram}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Almacenamiento:</span>
                  <span className="font-medium">{computer.storage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Condición:</span>
                  <span className="font-medium">{computer.condition}</span>
                </div>
                {computer.assignedTo && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Asignado a:</span>
                    <span className="font-medium">{computer.assignedTo}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t">
                <Badge className={getStatusColor(computer.status)} variant="outline">
                  {computer.status}
                </Badge>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2 bg-transparent"
                  onClick={() => handleEdit(computer)}
                >
                  <Edit className="h-3 w-3" />
                  Editar
                </Button>
                {computer.status === "Disponible" && (
                  <Button size="sm" className="flex-1 gap-2" onClick={() => handleAssign(computer)}>
                    <UserPlus className="h-3 w-3" />
                    Asignar
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AddEditComputerModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false)
          setSelectedComputer(null)
        }}
        computer={selectedComputer}
      />

      <AssignComputerModal
        isOpen={isAssignModalOpen}
        onClose={() => {
          setIsAssignModalOpen(false)
          setSelectedComputer(null)
        }}
        computer={selectedComputer}
      />
    </div>
  )
}
