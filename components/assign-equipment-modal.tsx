"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface AssignEquipmentModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AssignEquipmentModal({ isOpen, onClose }: AssignEquipmentModalProps) {
  const [formData, setFormData] = useState({
    usuario: "",
    imei: "",
    motivo: "",
    condicion: "",
    observaciones: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement API call to assign equipment
    console.log("Equipo asignado:", formData)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Asignar Celular a Usuario</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="usuario">Seleccionar Usuario</Label>
            <Select value={formData.usuario} onValueChange={(value) => setFormData({ ...formData, usuario: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar usuario" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Juan Pérez - Chofer Flota</SelectItem>
                <SelectItem value="2">María González - Chofer Fletero</SelectItem>
                <SelectItem value="3">Carlos Rodríguez - Chofer Flota</SelectItem>
                <SelectItem value="4">Ana Martínez - Chofer Fletero</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imei">Seleccionar Equipo (IMEI)</Label>
            <Select value={formData.imei} onValueChange={(value) => setFormData({ ...formData, imei: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar equipo disponible" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="352094087982345">352094087982345 - iPhone 14 Pro</SelectItem>
                <SelectItem value="352094087982347">352094087982347 - Motorola Edge 40</SelectItem>
                <SelectItem value="352094087982348">352094087982348 - Xiaomi Redmi Note 12</SelectItem>
                <SelectItem value="352094087982350">352094087982350 - Samsung Galaxy A54</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="motivo">Motivo de Asignación</Label>
            <Select value={formData.motivo} onValueChange={(value) => setFormData({ ...formData, motivo: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar motivo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nuevo_ingreso">Nuevo Ingreso</SelectItem>
                <SelectItem value="reemplazo">Reemplazo</SelectItem>
                <SelectItem value="equipo_dañado">Equipo Dañado</SelectItem>
                <SelectItem value="actualizacion">Actualización</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="condicion">Condición del Equipo</Label>
            <Select
              value={formData.condicion}
              onValueChange={(value) => setFormData({ ...formData, condicion: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar condición" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nuevo">Nuevo</SelectItem>
                <SelectItem value="usado_excelente">Usado - Excelente</SelectItem>
                <SelectItem value="usado_bueno">Usado - Bueno</SelectItem>
                <SelectItem value="usado_regular">Usado - Regular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="observaciones">Observaciones</Label>
            <Textarea
              id="observaciones"
              placeholder="Notas adicionales sobre la asignación..."
              value={formData.observaciones}
              onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Asignar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
