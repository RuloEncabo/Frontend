# Configuración del Backend Django

## Requisitos

\`\`\`bash
pip install django
pip install djangorestframework
pip install djangorestframework-simplejwt
pip install django-cors-headers
pip install django-filter
\`\`\`

## Configuración en settings.py

\`\`\`python
INSTALLED_APPS = [
    # ... apps de Django por defecto
    'rest_framework',
    'rest_framework_simplejwt',
    'corsheaders',
    'django_filters',
    # ... tus apps
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # Debe estar primero
    'django.middleware.common.CommonMiddleware',
    # ... resto del middleware
]

# CORS Configuration para desarrollo
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# Django REST Framework Configuration
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
    'DEFAULT_FILTER_BACKENDS': [
        'django_filters.rest_framework.DjangoFilterBackend',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 50,
}

# JWT Configuration
from datetime import timedelta

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(hours=24),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
}
\`\`\`

## Estructura de URLs recomendada

\`\`\`python
# urls.py principal
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include([
        path('auth/', include('apps.authentication.urls')),
        path('usuarios/', include('apps.usuarios.urls')),
        path('lineas/', include('apps.lineas.urls')),
        path('equipos/', include('apps.equipos.urls')),
        path('computadoras/', include('apps.computadoras.urls')),
        path('historial/', include('apps.historial.urls')),
        path('roturas/', include('apps.roturas.urls')),
        path('descuentos/', include('apps.descuentos.urls')),
        path('dashboard/', include('apps.dashboard.urls')),
    ])),
]
\`\`\`

## Endpoints Esperados

### Autenticación
- POST `/api/v1/auth/login/` - Login
- POST `/api/v1/auth/register/` - Registro
- POST `/api/v1/auth/logout/` - Logout
- POST `/api/v1/auth/token/refresh/` - Refrescar token

### Usuarios
- GET `/api/v1/usuarios/` - Lista de usuarios
- POST `/api/v1/usuarios/` - Crear usuario
- GET `/api/v1/usuarios/{id}/` - Detalle de usuario
- PUT `/api/v1/usuarios/{id}/` - Actualizar usuario
- DELETE `/api/v1/usuarios/{id}/` - Eliminar usuario

### Líneas Telefónicas
- GET `/api/v1/lineas/` - Lista de líneas
- POST `/api/v1/lineas/` - Crear línea
- POST `/api/v1/lineas/asignar/` - Asignar línea a usuario

### Equipos (Teléfonos)
- GET `/api/v1/equipos/` - Lista de equipos
- POST `/api/v1/equipos/` - Crear equipo
- POST `/api/v1/equipos/asignar/` - Asignar equipo a usuario

### Computadoras
- GET `/api/v1/computadoras/` - Lista de computadoras
- POST `/api/v1/computadoras/` - Crear computadora
- POST `/api/v1/computadoras/asignar/` - Asignar computadora a usuario

### Historial
- GET `/api/v1/historial/lineas/` - Historial de líneas
- GET `/api/v1/historial/telefonos/` - Historial de teléfonos
- GET `/api/v1/historial/computadoras/` - Historial de computadoras

### Roturas
- GET `/api/v1/roturas/` - Lista de roturas
- POST `/api/v1/roturas/` - Registrar rotura
- GET `/api/v1/roturas/estadisticas/` - Estadísticas de roturas

### Descuentos
- GET `/api/v1/descuentos/` - Lista de descuentos
- POST `/api/v1/descuentos/cargar-csv/` - Cargar CSV de descuentos
- GET `/api/v1/descuentos/{id}/generar-pdf/` - Generar PDF

### Dashboard
- GET `/api/v1/dashboard/estadisticas/` - Estadísticas del dashboard

## Iniciar el servidor Django

\`\`\`bash
python manage.py runserver
\`\`\`

El servidor estará disponible en `http://localhost:8000`
