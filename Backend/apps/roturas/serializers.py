from rest_framework import serializers
from .models import Rotura


class RoturaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Rotura
        fields = "__all__"
