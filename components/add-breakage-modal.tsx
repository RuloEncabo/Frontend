"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface AddBreakageModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddBreakageModal({ open, onOpenChange }: AddBreakageModalProps) {
  const [formData, setFormData] = useState({
    fecha: "",
    chofer: "",
    equipo: "",
    imei: "",
    tipoRotura: "",
    descripcion: "",
    costoReparacion: "",
    responsable: "",
    estado: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Registrando rotura:", formData)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Registrar Rotura de Equipo</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fecha">Fecha</Label>
              <Input
                id="fecha"
                type="date"
                value={formData.fecha}
                onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="chofer">Chofer</Label>
              <Select value={formData.chofer} onValueChange={(value) => setFormData({ ...formData, chofer: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar chofer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Juan Pérez">Juan Pérez</SelectItem>
                  <SelectItem value="Carlos Rodríguez">Carlos Rodríguez</SelectItem>
                  <SelectItem value="Miguel Sánchez">Miguel Sánchez</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="equipo">Equipo</Label>
              <Input
                id="equipo"
                value={formData.equipo}
                onChange={(e) => setFormData({ ...formData, equipo: e.target.value })}
                placeholder="Samsung Galaxy A54"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imei">IMEI</Label>
              <Input
                id="imei"
                value={formData.imei}
                onChange={(e) => setFormData({ ...formData, imei: e.target.value })}
                placeholder="352094123456789"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tipoRotura">Tipo de Rotura</Label>
              <Select
                value={formData.tipoRotura}
                onValueChange={(value) => setFormData({ ...formData, tipoRotura: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pantalla rota">Pantalla rota</SelectItem>
                  <SelectItem value="Daño por agua">Daño por agua</SelectItem>
                  <SelectItem value="Batería hinchada">Batería hinchada</SelectItem>
                  <SelectItem value="Daño en puerto">Daño en puerto</SelectItem>
                  <SelectItem value="Robo/Pérdida">Robo/Pérdida</SelectItem>
                  <SelectItem value="Otro">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="costoReparacion">Costo de Reparación</Label>
              <Input
                id="costoReparacion"
                value={formData.costoReparacion}
                onChange={(e) => setFormData({ ...formData, costoReparacion: e.target.value })}
                placeholder="$45,000"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="responsable">Responsable</Label>
              <Select
                value={formData.responsable}
                onValueChange={(value) => setFormData({ ...formData, responsable: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar responsable" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Chofer">Chofer</SelectItem>
                  <SelectItem value="Fabricante">Fabricante</SelectItem>
                  <SelectItem value="Garantía">Garantía</SelectItem>
                  <SelectItem value="Desgaste normal">Desgaste normal</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="estado">Estado</Label>
              <Select value={formData.estado} onValueChange={(value) => setFormData({ ...formData, estado: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pendiente">Pendiente</SelectItem>
                  <SelectItem value="En reparación">En reparación</SelectItem>
                  <SelectItem value="Reparado">Reparado</SelectItem>
                  <SelectItem value="Reemplazado">Reemplazado</SelectItem>
                  <SelectItem value="Dado de baja">Dado de baja</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción del Incidente</Label>
            <Textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              placeholder="Describe cómo ocurrió el daño..."
              rows={3}
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Registrar Rotura</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
