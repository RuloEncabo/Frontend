from django.contrib import admin
from .models import Computadora


@admin.register(Computadora)
class ComputadoraAdmin(admin.ModelAdmin):
    list_display = ("hostname", "usuario", "marca", "modelo", "estado", "fecha_ingreso")
    search_fields = ("hostname", "marca", "modelo", "nro_serie")
