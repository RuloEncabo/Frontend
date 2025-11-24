from django.contrib import admin
from .models import HistorialLinea, HistorialTelefono, HistorialComputadora


@admin.register(HistorialLinea)
class HistorialLineaAdmin(admin.ModelAdmin):
    list_display = ("linea", "usuario", "accion", "fecha")
    search_fields = ("linea__numero", "usuario__username", "accion")


@admin.register(HistorialTelefono)
class HistorialTelefonoAdmin(admin.ModelAdmin):
    list_display = ("equipo", "usuario", "accion", "fecha")
    search_fields = ("equipo__imei", "usuario__username", "accion")


@admin.register(HistorialComputadora)
class HistorialComputadoraAdmin(admin.ModelAdmin):
    list_display = ("computadora", "usuario", "accion", "fecha")
    search_fields = ("computadora__hostname", "usuario__username", "accion")
