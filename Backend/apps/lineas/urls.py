from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import LineaViewSet

router = DefaultRouter()
router.register("", LineaViewSet, basename="lineas")

urlpatterns = [
    path("", include(router.urls)),
]
