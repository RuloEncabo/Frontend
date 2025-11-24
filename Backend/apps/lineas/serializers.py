from rest_framework import serializers
from .models import Linea


class LineaSerializer(serializers.ModelSerializer):
    usuario_username = serializers.CharField(source="usuario.username", read_only=True)

    class Meta:
        model = Linea
        fields = ["id", "numero", "operadora", "plan", "usuario", "usuario_username", "estado", "fecha_alta"]
