from django.db import models
from django.contrib.auth.models import User


class Linea(models.Model):
    ESTADOS = [
        ("ACTIVA", "Activa"),
        ("SUSPENDIDA", "Suspendida"),
        ("BAJA", "Baja"),
    ]

    numero = models.CharField(max_length=20, unique=True)
    operadora = models.CharField(max_length=50)
    plan = models.CharField(max_length=100)
    usuario = models.ForeignKey(
        User, null=True, blank=True, on_delete=models.SET_NULL, related_name="lineas"
    )
    estado = models.CharField(max_length=20, choices=ESTADOS, default="ACTIVA")
    fecha_alta = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.numero
