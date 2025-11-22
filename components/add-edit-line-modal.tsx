"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface AddEditLineModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AddEditLineModal({ isOpen, onClose }: AddEditLineModalProps) {
  const [formData, setFormData] = useState({
    numero: "",
    operadora: "",
    plan: "",
    imei: "",
    marca: "",
    modelo: "",
    estado: "",
    usuario: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement API call to save line data
    console.log("Formulario enviado:", formData)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Añadir Línea o Celular</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="numero">Número de Teléfono</Label>
              <Input
                id="numero"
                placeholder="+54 11 1234-5678"
                value={formData.numero}
                onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="operadora">Operadora</Label>
              <Select
                value={formData.operadora}
                onValueChange={(value) => setFormData({ ...formData, operadora: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar operadora" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="movistar">Movistar</SelectItem>
                  <SelectItem value="claro">Claro</SelectItem>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="tuenti">Tuenti</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="plan">Plan</Label>
              <Input
                id="plan"
                placeholder="Empresarial 50GB"
                value={formData.plan}
                onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imei">IMEI</Label>
              <Input
                id="imei"
                placeholder="352094087982345"
                value={formData.imei}
                onChange={(e) => setFormData({ ...formData, imei: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="marca">Marca</Label>
              <Input
                id="marca"
                placeholder="Samsung"
                value={formData.marca}
                onChange={(e) => setFormData({ ...formData, marca: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="modelo">Modelo</Label>
              <Input
                id="modelo"
                placeholder="Galaxy S23"
                value={formData.modelo}
                onChange={(e) => setFormData({ ...formData, modelo: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="estado">Estado</Label>
              <Select value={formData.estado} onValueChange={(value) => setFormData({ ...formData, estado: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="activa">Activa</SelectItem>
                  <SelectItem value="suspendida">Suspendida</SelectItem>
                  <SelectItem value="baja">Baja</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="usuario">Usuario Asignado</Label>
              <Select value={formData.usuario} onValueChange={(value) => setFormData({ ...formData, usuario: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar usuario" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Juan Pérez</SelectItem>
                  <SelectItem value="2">María González</SelectItem>
                  <SelectItem value="3">Carlos Rodríguez</SelectItem>
                  <SelectItem value="4">Ana Martínez</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
