from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import Equipo
from .serializers import EquipoSerializer
from apps.historial.models import HistorialTelefono


class EquipoViewSet(viewsets.ModelViewSet):
    queryset = Equipo.objects.all().order_by("id")
    serializer_class = EquipoSerializer

    @action(detail=False, methods=["post"])
    def asignar(self, request):
        equipo_id = request.data.get("equipo_id")
        usuario_id = request.data.get("usuario_id")

        if not equipo_id or not usuario_id:
            return Response(
                {"detail": "equipo_id y usuario_id son requeridos"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            equipo = Equipo.objects.get(id=equipo_id)
            usuario = User.objects.get(id=usuario_id)
        except (Equipo.DoesNotExist, User.DoesNotExist):
            return Response(
                {"detail": "Equipo o usuario no encontrado"},
                status=status.HTTP_404_NOT_FOUND,
            )

        equipo.usuario = usuario
        equipo.estado = "ASIGNADO"
        equipo.save()

        HistorialTelefono.objects.create(
            equipo=equipo,
            usuario=usuario,
            accion="ASIGNACION",
            detalle=f"Equipo asignado al usuario {usuario.username}",
        )

        return Response({"detail": "Equipo asignado correctamente"})
