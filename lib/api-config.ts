export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
}

export const getAuthHeaders = (token?: string) => {
  if (!token) {
    const storedToken = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null
    token = storedToken || undefined
  }

  return {
    ...API_CONFIG.headers,
    // Django REST Framework usa "Token" o "Bearer" dependiendo de la configuración
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

export const apiEndpoints = {
  // Auth endpoints (Django REST Framework)
  login: "/auth/login/",
  register: "/auth/register/",
  logout: "/auth/logout/",
  refreshToken: "/auth/token/refresh/",

  // Users
  users: "/usuarios/",
  userById: (id: string | number) => `/usuarios/${id}/`,

  // Phone Lines
  phoneLines: "/lineas/",
  phoneLineById: (id: string | number) => `/lineas/${id}/`,
  assignPhoneLine: "/lineas/asignar/",

  // Equipment (Mobile Phones)
  equipment: "/equipos/",
  equipmentById: (id: string | number) => `/equipos/${id}/`,
  assignEquipment: "/equipos/asignar/",

  // Computers (PC & Notebooks)
  computers: "/computadoras/",
  computerById: (id: string | number) => `/computadoras/${id}/`,
  assignComputer: "/computadoras/asignar/",

  // History
  lineHistory: "/historial/lineas/",
  phoneHistory: "/historial/telefonos/",
  computerHistory: "/historial/computadoras/",

  // Breakages (Roturas)
  breakages: "/roturas/",
  breakageById: (id: string | number) => `/roturas/${id}/`,
  breakageStats: "/roturas/estadisticas/",

  // Discounts (Descuentos)
  discounts: "/descuentos/",
  uploadDiscounts: "/descuentos/cargar-csv/",
  discountPdf: (id: string | number) => `/descuentos/${id}/generar-pdf/`,

  // Dashboard Stats
  dashboardStats: "/dashboard/estadisticas/",
}
