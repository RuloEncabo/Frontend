"use client"

import { useState } from "react"
import { Search, Plus, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { AddEditUserModal } from "@/components/add-edit-user-modal"

interface User {
  id: string
  nombre: string
  apellido: string
  email: string
  departamento: string
  cargo: string
  estado: "activo" | "inactivo"
  fechaIngreso: string
}

const mockUsers: User[] = [
  {
    id: "1",
    nombre: "Juan",
    apellido: "Pérez",
    email: "juan.perez@empresa.com",
    departamento: "Tecnología",
    cargo: "Desarrollador Senior",
    estado: "activo",
    fechaIngreso: "2022-03-15",
  },
  {
    id: "2",
    nombre: "María",
    apellido: "González",
    email: "maria.gonzalez@empresa.com",
    departamento: "Recursos Humanos",
    cargo: "Gerente",
    estado: "activo",
    fechaIngreso: "2021-07-20",
  },
  {
    id: "3",
    nombre: "Carlos",
    apellido: "Rodríguez",
    email: "carlos.rodriguez@empresa.com",
    departamento: "Ventas",
    cargo: "Ejecutivo",
    estado: "activo",
    fechaIngreso: "2023-01-10",
  },
  {
    id: "4",
    nombre: "Ana",
    apellido: "Martínez",
    email: "ana.martinez@empresa.com",
    departamento: "Marketing",
    cargo: "Coordinadora",
    estado: "inactivo",
    fechaIngreso: "2020-11-05",
  },
]

export function UsersTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | undefined>()

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.departamento.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  const handleAddNew = () => {
    setSelectedUser(undefined)
    setIsModalOpen(true)
  }

  return (
    <>
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Lista de Usuarios</h2>
          <Button onClick={handleAddNew} className="gap-2">
            <Plus className="w-4 h-4" />
            Agregar Usuario
          </Button>
        </div>

        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, email o departamento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Departamento</TableHead>
                <TableHead>Cargo</TableHead>
                <TableHead>Fecha Ingreso</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    {user.nombre} {user.apellido}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>{user.departamento}</TableCell>
                  <TableCell>{user.cargo}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(user.fechaIngreso).toLocaleDateString("es-ES")}
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.estado === "activo" ? "default" : "secondary"}>{user.estado}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(user)} className="h-8 w-8 p-0">
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <AddEditUserModal user={selectedUser} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  )
}
