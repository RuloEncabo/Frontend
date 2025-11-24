from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import EquipoViewSet

router = DefaultRouter()
router.register("", EquipoViewSet, basename="equipos")

urlpatterns = [
    path("", include(router.urls)),
]
