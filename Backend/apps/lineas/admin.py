from django.contrib import admin
from .models import Linea


@admin.register(Linea)
class LineaAdmin(admin.ModelAdmin):
    list_display = ("numero", "operadora", "plan", "usuario", "estado", "fecha_alta")
    search_fields = ("numero", "operadora", "plan")
