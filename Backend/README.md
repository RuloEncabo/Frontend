# Backend Telefonía / Dispositivos ELTA

Backend en **Django + Django REST Framework + JWT** para administrar:

- Usuarios
- Líneas telefónicas
- Equipos (teléfonos)
- Computadoras
- Historial de asignaciones
- Roturas
- Descuentos (con carga CSV y generación de PDF)
- Dashboard de estadísticas

## Instalación rápida

```bash
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate

pip install -r requirements.txt

cp .env.example .env
# editar .env con tus credenciales de Postgres

python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser

python manage.py runserver
```
