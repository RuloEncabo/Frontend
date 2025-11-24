from django.db import models
from django.contrib.auth.models import User
from apps.lineas.models import Linea
from apps.equipos.models import Equipo
from apps.computadoras.models import Computadora


class HistorialLinea(models.Model):
    linea = models.ForeignKey(Linea, on_delete=models.CASCADE, related_name="historial")
    usuario = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)
    accion = models.CharField(max_length=50)
    fecha = models.DateTimeField(auto_now_add=True)
    detalle = models.TextField(blank=True)

    def __str__(self):
        return f"{self.linea.numero} - {self.accion} - {self.fecha}"


class HistorialTelefono(models.Model):
    equipo = models.ForeignKey(Equipo, on_delete=models.CASCADE, related_name="historial")
    usuario = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)
    accion = models.CharField(max_length=50)
    fecha = models.DateTimeField(auto_now_add=True)
    detalle = models.TextField(blank=True)

    def __str__(self):
        return f"{self.equipo.imei} - {self.accion} - {self.fecha}"


class HistorialComputadora(models.Model):
    computadora = models.ForeignKey(Computadora, on_delete=models.CASCADE, related_name="historial")
    usuario = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)
    accion = models.CharField(max_length=50)
    fecha = models.DateTimeField(auto_now_add=True)
    detalle = models.TextField(blank=True)

    def __str__(self):
        return f"{self.computadora.hostname} - {self.accion} - {self.fecha}"
