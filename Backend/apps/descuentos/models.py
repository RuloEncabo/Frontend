from django.db import models
from django.contrib.auth.models import User


class Descuento(models.Model):
    usuario = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)
    periodo = models.CharField(max_length=20)
    monto_total = models.DecimalField(max_digits=10, decimal_places=2)
    creado_en = models.DateTimeField(auto_now_add=True)
    descripcion = models.TextField(blank=True)

    def __str__(self):
        return f"{self.usuario} - {self.periodo} - {self.monto_total}"
