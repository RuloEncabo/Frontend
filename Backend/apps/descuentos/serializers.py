from rest_framework import serializers
from .models import Descuento


class DescuentoSerializer(serializers.ModelSerializer):
    usuario_username = serializers.CharField(source="usuario.username", read_only=True)

    class Meta:
        model = Descuento
        fields = "__all__"
