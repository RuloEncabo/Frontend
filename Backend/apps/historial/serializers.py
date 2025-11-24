from rest_framework import serializers
from .models import HistorialLinea, HistorialTelefono, HistorialComputadora


class HistorialLineaSerializer(serializers.ModelSerializer):
    class Meta:
        model = HistorialLinea
        fields = "__all__"


class HistorialTelefonoSerializer(serializers.ModelSerializer):
    class Meta:
        model = HistorialTelefono
        fields = "__all__"


class HistorialComputadoraSerializer(serializers.ModelSerializer):
    class Meta:
        model = HistorialComputadora
        fields = "__all__"
