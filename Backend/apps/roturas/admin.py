from django.contrib import admin
from .models import Rotura


@admin.register(Rotura)
class RoturaAdmin(admin.ModelAdmin):
    list_display = ("dispositivo_tipo", "estado", "fecha_reporte", "reportado_por")
    list_filter = ("dispositivo_tipo", "estado")
