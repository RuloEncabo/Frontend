from rest_framework import viewsets
from django.contrib.auth.models import User
from .serializers import UserSerializer


class UsuarioViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by("id")
    serializer_class = UserSerializer
