from django.contrib import admin
from .models import Equipo


@admin.register(Equipo)
class EquipoAdmin(admin.ModelAdmin):
    list_display = ("imei", "marca", "modelo", "usuario", "estado", "fecha_ingreso")
    search_fields = ("imei", "marca", "modelo")
