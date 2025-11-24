from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.db.models import Count

from apps.lineas.models import Linea
from apps.equipos.models import Equipo
from apps.computadoras.models import Computadora
from apps.roturas.models import Rotura


class EstadisticasDashboard(APIView):
    def get(self, request):
        data = {
            "usuarios_total": User.objects.count(),
            "lineas_total": Linea.objects.count(),
            "lineas_por_estado": list(
                Linea.objects.values("estado").annotate(total=Count("id"))
            ),
            "equipos_total": Equipo.objects.count(),
            "equipos_por_estado": list(
                Equipo.objects.values("estado").annotate(total=Count("id"))
            ),
            "computadoras_total": Computadora.objects.count(),
            "computadoras_por_estado": list(
                Computadora.objects.values("estado").annotate(total=Count("id"))
            ),
            "roturas_abiertas": Rotura.objects.filter(estado="ABIERTA").count(),
            "roturas_totales": Rotura.objects.count(),
        }
        return Response(data)
