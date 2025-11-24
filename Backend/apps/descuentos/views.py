import csv
from io import TextIOWrapper, BytesIO
from decimal import Decimal

from django.contrib.auth.models import User
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter

from .models import Descuento
from .serializers import DescuentoSerializer


class DescuentoList(generics.ListAPIView):
    queryset = Descuento.objects.all().order_by("-creado_en")
    serializer_class = DescuentoSerializer


class DescuentoCSVUpload(APIView):
    def post(self, request):
        csv_file = request.FILES.get("file")
        if not csv_file:
            return Response(
                {"detail": "Archivo CSV requerido en el campo 'file'"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        decoded = TextIOWrapper(csv_file.file, encoding="utf-8")
        reader = csv.DictReader(decoded)
        created = 0

        for row in reader:
            username = row.get("username") or row.get("usuario")
            periodo = row.get("periodo") or ""
            monto_str = row.get("monto") or row.get("monto_total") or "0"
            descripcion = row.get("descripcion") or ""

            usuario = None
            if username:
                usuario = User.objects.filter(username=username).first()

            try:
                monto = Decimal(monto_str)
            except Exception:
                monto = Decimal("0")

            Descuento.objects.create(
                usuario=usuario,
                periodo=periodo,
                monto_total=monto,
                descripcion=descripcion,
            )
            created += 1

        return Response({"detail": f"{created} descuentos creados"})


class DescuentoPDF(APIView):
    def get(self, request, id):
        descuento = get_object_or_404(Descuento, id=id)

        buffer = BytesIO()
        p = canvas.Canvas(buffer, pagesize=letter)
        p.setTitle(f"Descuento_{descuento.id}")

        y = 750
        p.drawString(100, y, f"Descuento ID: {descuento.id}")
        y -= 20
        if descuento.usuario:
            p.drawString(100, y, f"Usuario: {descuento.usuario.username}")
            y -= 20
        p.drawString(100, y, f"Periodo: {descuento.periodo}")
        y -= 20
        p.drawString(100, y, f"Monto total: {descuento.monto_total}")
        y -= 20
        if descuento.descripcion:
            p.drawString(100, y, f"Descripcion: {descuento.descripcion[:80]}")

        p.showPage()
        p.save()
        buffer.seek(0)

        response = HttpResponse(buffer, content_type="application/pdf")
        response["Content-Disposition"] = f'attachment; filename="descuento_{descuento.id}.pdf"'
        return response
