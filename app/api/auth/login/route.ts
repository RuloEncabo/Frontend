import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // TODO: Implementar lógica de autenticación real con base de datos
    // Por ahora, simulamos una autenticación exitosa para ciertos usuarios

    // Usuario demo para pruebas
    if (email === "admin@empresa.com" && password === "admin123") {
      return NextResponse.json({
        success: true,
        user: {
          id: "1",
          email: "admin@empresa.com",
          nombre: "Administrador",
          apellido: "Sistema",
          role: "admin",
        },
      })
    }

    // Simular credenciales incorrectas
    return NextResponse.json({ success: false, message: "Credenciales inválidas" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error en el servidor" }, { status: 500 })
  }
}
