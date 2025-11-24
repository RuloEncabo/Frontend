from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import ComputadoraViewSet

router = DefaultRouter()
router.register("", ComputadoraViewSet, basename="computadoras")

urlpatterns = [
    path("", include(router.urls)),
]
