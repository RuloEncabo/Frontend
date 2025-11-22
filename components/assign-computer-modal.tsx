"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface AssignComputerModalProps {
  isOpen: boolean
  onClose: () => void
  computer?: {
    id: number
    brand: string
    model: string
    serialNumber: string
  } | null
}

export function AssignComputerModal({ isOpen, onClose, computer }: AssignComputerModalProps) {
  const [formData, setFormData] = useState({
    userId: "",
    assignmentReason: "",
    condition: "Excelente",
    observations: "",
  })

  const mockUsers = [
    { id: "1", name: "Juan Pérez" },
    { id: "2", name: "María González" },
    { id: "3", name: "Carlos López" },
    { id: "4", name: "Ana Martínez" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Computer assignment submitted:", formData)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Asignar Equipo</DialogTitle>
          {computer && (
            <p className="text-sm text-muted-foreground">
              {computer.brand} {computer.model} - S/N: {computer.serialNumber}
            </p>
          )}
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userId">Usuario</Label>
            <Select value={formData.userId} onValueChange={(value) => setFormData({ ...formData, userId: value })}>
              <SelectTrigger id="userId">
                <SelectValue placeholder="Seleccionar colaborador" />
              </SelectTrigger>
              <SelectContent>
                {mockUsers.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="assignmentReason">Motivo de Asignación</Label>
            <Select
              value={formData.assignmentReason}
              onValueChange={(value) => setFormData({ ...formData, assignmentReason: value })}
            >
              <SelectTrigger id="assignmentReason">
                <SelectValue placeholder="Seleccionar motivo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Nueva incorporación">Nueva incorporación</SelectItem>
                <SelectItem value="Reemplazo">Reemplazo</SelectItem>
                <SelectItem value="Actualización">Actualización</SelectItem>
                <SelectItem value="Trabajo remoto">Trabajo remoto</SelectItem>
                <SelectItem value="Otro">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition">Condición del Equipo</Label>
            <Select
              value={formData.condition}
              onValueChange={(value) => setFormData({ ...formData, condition: value })}
            >
              <SelectTrigger id="condition">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Excelente">Excelente</SelectItem>
                <SelectItem value="Buena">Buena</SelectItem>
                <SelectItem value="Regular">Regular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="observations">Observaciones</Label>
            <Textarea
              id="observations"
              value={formData.observations}
              onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
              placeholder="Notas sobre la asignación..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Asignar Equipo</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
