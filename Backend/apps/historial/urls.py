from django.urls import path
from .views import HistorialLineasView, HistorialTelefonosView, HistorialComputadorasView

urlpatterns = [
    path("lineas/", HistorialLineasView.as_view()),
    path("telefonos/", HistorialTelefonosView.as_view()),
    path("computadoras/", HistorialComputadorasView.as_view()),
]
