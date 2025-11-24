from django.db import models
from django.contrib.auth.models import User
from apps.lineas.models import Linea
from apps.equipos.models import Equipo
from apps.computadoras.models import Computadora


class Rotura(models.Model):
    TIPOS_DISPOSITIVO = [
        ("LINEA", "Línea"),
        ("EQUIPO", "Equipo"),
        ("COMPUTADORA", "Computadora"),
    ]

    ESTADOS = [
        ("ABIERTA", "Abierta"),
        ("EN_PROCESO", "En proceso"),
        ("CERRADA", "Cerrada"),
    ]

    dispositivo_tipo = models.CharField(max_length=20, choices=TIPOS_DISPOSITIVO)
    linea = models.ForeignKey(Linea, null=True, blank=True, on_delete=models.SET_NULL)
    equipo = models.ForeignKey(Equipo, null=True, blank=True, on_delete=models.SET_NULL)
    computadora = models.ForeignKey(Computadora, null=True, blank=True, on_delete=models.SET_NULL)
    descripcion = models.TextField()
    fecha_reporte = models.DateTimeField(auto_now_add=True)
    fecha_resolucion = models.DateTimeField(null=True, blank=True)
    estado = models.CharField(max_length=20, choices=ESTADOS, default="ABIERTA")
    reportado_por = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)

    def __str__(self):
        return f"{self.dispositivo_tipo} - {self.estado} - {self.fecha_reporte}"
