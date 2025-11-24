from rest_framework import serializers
from .models import Computadora


class ComputadoraSerializer(serializers.ModelSerializer):
    usuario_username = serializers.CharField(source="usuario.username", read_only=True)

    class Meta:
        model = Computadora
        fields = "__all__"
