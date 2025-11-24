from django.db import models
from django.contrib.auth.models import User


class Equipo(models.Model):
    ESTADOS = [
        ("STOCK", "En stock"),
        ("ASIGNADO", "Asignado"),
        ("BAJA", "De baja"),
    ]

    imei = models.CharField(max_length=50, unique=True)
    marca = models.CharField(max_length=50)
    modelo = models.CharField(max_length=50)
    usuario = models.ForeignKey(
        User, null=True, blank=True, on_delete=models.SET_NULL, related_name="equipos"
    )
    estado = models.CharField(max_length=20, choices=ESTADOS, default="STOCK")
    fecha_ingreso = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.marca} {self.modelo} ({self.imei})"
