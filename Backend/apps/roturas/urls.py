from django.urls import path
from .views import RoturasListCreate, EstadisticasRoturas

urlpatterns = [
    path("", RoturasListCreate.as_view()),
    path("estadisticas/", EstadisticasRoturas.as_view()),
]
