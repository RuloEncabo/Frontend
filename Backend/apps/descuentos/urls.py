from django.urls import path
from .views import DescuentoList, DescuentoCSVUpload, DescuentoPDF

urlpatterns = [
    path("", DescuentoList.as_view()),
    path("cargar-csv/", DescuentoCSVUpload.as_view()),
    path("<int:id>/generar-pdf/", DescuentoPDF.as_view()),
]
