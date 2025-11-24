from django.contrib import admin
from .models import Descuento


@admin.register(Descuento)
class DescuentoAdmin(admin.ModelAdmin):
    list_display = ("usuario", "periodo", "monto_total", "creado_en")
    search_fields = ("usuario__username", "periodo")
