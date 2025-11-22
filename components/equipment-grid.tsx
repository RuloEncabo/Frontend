"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Smartphone, Plus } from "lucide-react"
import { AssignEquipmentModal } from "@/components/assign-equipment-modal"

const equipment = [
  {
    id: 1,
    equipo: "iPhone 14 Pro",
    imei: "352094087982345",
    marca: "Apple",
    modelo: "A2890",
    estado: "Stock",
    fechaIngreso: "2024-09-15",
  },
  {
    id: 2,
    equipo: "Samsung Galaxy S23",
    imei: "352094087982346",
    marca: "Samsung",
    modelo: "SM-S911B",
    estado: "Asignado",
    fechaIngreso: "2024-09-20",
  },
  {
    id: 3,
    equipo: "Motorola Edge 40",
    imei: "352094087982347",
    marca: "Motorola",
    modelo: "XT2301-4",
    estado: "Stock",
    fechaIngreso: "2024-10-01",
  },
  {
    id: 4,
    equipo: "Xiaomi Redmi Note 12",
    imei: "352094087982348",
    marca: "Xiaomi",
    modelo: "23013RK75G",
    estado: "Stock",
    fechaIngreso: "2024-10-05",
  },
  {
    id: 5,
    equipo: "iPhone 13",
    imei: "352094087982349",
    marca: "Apple",
    modelo: "A2633",
    estado: "Asignado",
    fechaIngreso: "2024-08-15",
  },
  {
    id: 6,
    equipo: "Samsung Galaxy A54",
    imei: "352094087982350",
    marca: "Samsung",
    modelo: "SM-A546B",
    estado: "Stock",
    fechaIngreso: "2024-10-10",
  },
]

export function EquipmentGrid() {
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false)

  return (
    <>
      <div className="mb-6 flex justify-end">
        <Button onClick={() => setIsAssignModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Asignar Equipo
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipment.map((item) => (
          <Card key={item.id} className="border-border hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground">{item.equipo}</h3>
                    <Badge variant={item.estado === "Stock" ? "secondary" : "default"}>{item.estado}</Badge>
                  </div>

                  <div className="space-y-1 text-sm">
                    <p className="text-muted-foreground">
                      <span className="font-medium">IMEI:</span> {item.imei}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-medium">Marca:</span> {item.marca}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-medium">Modelo:</span> {item.modelo}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-medium">Ingreso:</span> {item.fechaIngreso}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AssignEquipmentModal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} />
    </>
  )
}
