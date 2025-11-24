from rest_framework import generics
from .models import HistorialLinea, HistorialTelefono, HistorialComputadora
from .serializers import (
    HistorialLineaSerializer,
    HistorialTelefonoSerializer,
    HistorialComputadoraSerializer,
)


class HistorialLineasView(generics.ListAPIView):
    queryset = HistorialLinea.objects.all().order_by("-fecha")
    serializer_class = HistorialLineaSerializer


class HistorialTelefonosView(generics.ListAPIView):
    queryset = HistorialTelefono.objects.all().order_by("-fecha")
    serializer_class = HistorialTelefonoSerializer


class HistorialComputadorasView(generics.ListAPIView):
    queryset = HistorialComputadora.objects.all().order_by("-fecha")
    serializer_class = HistorialComputadoraSerializer
