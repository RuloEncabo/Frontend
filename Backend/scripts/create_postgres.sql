-- Crear base de datos y usuario para el backend de telefonía

CREATE DATABASE telefonia_db;

CREATE USER telefonia_user WITH PASSWORD 'telefonia_pass';

GRANT ALL PRIVILEGES ON DATABASE telefonia_db TO telefonia_user;
