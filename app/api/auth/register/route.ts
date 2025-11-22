import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()

    // TODO: Implementar lógica de registro real con base de datos
    // Validaciones que se deberían hacer:
    // 1. Verificar que el email no esté registrado
    // 2. Hashear la contraseña antes de guardarla
    // 3. Guardar el usuario en la base de datos
    // 4. Enviar email de confirmación (opcional)

    // Simular registro exitoso
    const newUser = {
      id: Date.now().toString(),
      email: formData.email,
      nombre: formData.nombre,
      apellido: formData.apellido,
      departamento: formData.departamento,
      cargo: formData.cargo,
      telefono: formData.telefono,
      estado: "activo",
      fechaIngreso: new Date().toISOString(),
    }

    console.log("[v0] Nuevo usuario registrado:", newUser)

    return NextResponse.json({
      success: true,
      message: "Usuario registrado exitosamente",
      user: newUser,
    })
  } catch (error) {
    console.error("[v0] Error en registro:", error)
    return NextResponse.json({ success: false, message: "Error al registrar usuario" }, { status: 500 })
  }
}
