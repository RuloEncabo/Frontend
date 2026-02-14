"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface AssignLineModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AssignLineModal({ isOpen, onClose }: AssignLineModalProps) {
  const [formData, setFormData] = useState({
    usuario: "",
    linea: "",
    motivo: "",
    observaciones: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement API call to assign line
    console.log("Línea asignada:", formData)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Asignar Línea Telefónica</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="usuario">Seleccionar Usuario</Label>
            <Select value={formData.usuario} onValueChange={(value) => setFormData({ ...formData, usuario: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar usuario" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Juan Pérez - Operaciones</SelectItem>
                <SelectItem value="2">María González - Ventas</SelectItem>
                <SelectItem value="3">Carlos Rodríguez - Soporte</SelectItem>
                <SelectItem value="4">Ana Martínez - Logística</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="linea">Seleccionar Línea</Label>
            <Select value={formData.linea} onValueChange={(value) => setFormData({ ...formData, linea: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar línea disponible" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1155556780">11 5555-6780 - Claro</SelectItem>
                <SelectItem value="1155556785">11 5555-6785 - Personal</SelectItem>
                <SelectItem value="1155556790">11 5555-6790 - Movistar</SelectItem>
                <SelectItem value="1155556795">11 5555-6795 - Claro</SelectItem>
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
                <SelectItem value="cambio_area">Cambio de Área</SelectItem>
                <SelectItem value="linea_adicional">Línea Adicional</SelectItem>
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
            <Button type="submit">Asignar Línea</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
