from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import Linea
from .serializers import LineaSerializer
from apps.historial.models import HistorialLinea


class LineaViewSet(viewsets.ModelViewSet):
    queryset = Linea.objects.all().order_by("id")
    serializer_class = LineaSerializer

    @action(detail=False, methods=["post"])
    def asignar(self, request):
        linea_id = request.data.get("linea_id")
        usuario_id = request.data.get("usuario_id")

        if not linea_id or not usuario_id:
            return Response(
                {"detail": "linea_id y usuario_id son requeridos"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            linea = Linea.objects.get(id=linea_id)
            usuario = User.objects.get(id=usuario_id)
        except (Linea.DoesNotExist, User.DoesNotExist):
            return Response(
                {"detail": "Línea o usuario no encontrado"},
                status=status.HTTP_404_NOT_FOUND,
            )

        linea.usuario = usuario
        linea.save()

        HistorialLinea.objects.create(
            linea=linea,
            usuario=usuario,
            accion="ASIGNACION",
            detalle=f"Línea asignada al usuario {usuario.username}",
        )

        return Response({"detail": "Línea asignada correctamente"})
