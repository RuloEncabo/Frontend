from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Count
from .models import Rotura
from .serializers import RoturaSerializer


class RoturasListCreate(generics.ListCreateAPIView):
    queryset = Rotura.objects.all().order_by("-fecha_reporte")
    serializer_class = RoturaSerializer


class EstadisticasRoturas(APIView):
    def get(self, request):
        por_estado = list(Rotura.objects.values("estado").annotate(total=Count("id")))
        por_tipo = list(Rotura.objects.values("dispositivo_tipo").annotate(total=Count("id")))
        return Response(
            {
                "por_estado": por_estado,
                "por_dispositivo": por_tipo,
            }
        )
