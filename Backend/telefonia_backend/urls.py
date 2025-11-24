from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/v1/auth/", include("apps.auth_app.urls")),
    path("api/v1/usuarios/", include("apps.usuarios.urls")),
    path("api/v1/lineas/", include("apps.lineas.urls")),
    path("api/v1/equipos/", include("apps.equipos.urls")),
    path("api/v1/computadoras/", include("apps.computadoras.urls")),
    path("api/v1/historial/", include("apps.historial.urls")),
    path("api/v1/roturas/", include("apps.roturas.urls")),
    path("api/v1/descuentos/", include("apps.descuentos.urls")),
    path("api/v1/dashboard/", include("apps.dashboard.urls")),
]
