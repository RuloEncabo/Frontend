from django.db import models
from django.contrib.auth.models import User


class Computadora(models.Model):
    ESTADOS = [
        ("STOCK", "En stock"),
        ("ASIGNADA", "Asignada"),
        ("BAJA", "De baja"),
    ]

    hostname = models.CharField(max_length=100, unique=True)
    usuario = models.ForeignKey(
        User, null=True, blank=True, on_delete=models.SET_NULL, related_name="computadoras"
    )
    marca = models.CharField(max_length=50, blank=True)
    modelo = models.CharField(max_length=50, blank=True)
    nro_serie = models.CharField(max_length=100, blank=True)
    estado = models.CharField(max_length=20, choices=ESTADOS, default="STOCK")
    fecha_ingreso = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.hostname
