from django.urls import path
from .views import EstadisticasDashboard

urlpatterns = [
    path("estadisticas/", EstadisticasDashboard.as_view()),
]
