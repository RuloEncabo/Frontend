from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import Computadora
from .serializers import ComputadoraSerializer
from apps.historial.models import HistorialComputadora


class ComputadoraViewSet(viewsets.ModelViewSet):
    queryset = Computadora.objects.all().order_by("id")
    serializer_class = ComputadoraSerializer

    @action(detail=False, methods=["post"])
    def asignar(self, request):
        computadora_id = request.data.get("computadora_id")
        usuario_id = request.data.get("usuario_id")

        if not computadora_id or not usuario_id:
            return Response(
                {"detail": "computadora_id y usuario_id son requeridos"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            computadora = Computadora.objects.get(id=computadora_id)
            usuario = User.objects.get(id=usuario_id)
        except (Computadora.DoesNotExist, User.DoesNotExist):
            return Response(
                {"detail": "Computadora o usuario no encontrado"},
                status=status.HTTP_404_NOT_FOUND,
            )

        computadora.usuario = usuario
        computadora.estado = "ASIGNADA"
        computadora.save()

        HistorialComputadora.objects.create(
            computadora=computadora,
            usuario=usuario,
            accion="ASIGNACION",
            detalle=f"Computadora asignada al usuario {usuario.username}",
        )

        return Response({"detail": "Computadora asignada correctamente"})
