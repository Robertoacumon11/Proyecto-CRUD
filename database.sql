-- Script para crear la base de datos y tabla de contactos

-- Crear la base de datos
CREATE DATABASE crud_contactos;

-- Conectarse a la base de datos
\c crud_contactos

-- Crear la tabla de contactos
CREATE TABLE contactos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    ciudad VARCHAR(50),
    notas TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices para búsqueda más rápida
CREATE INDEX idx_nombre ON contactos(nombre);
CREATE INDEX idx_email ON contactos(email);
CREATE INDEX idx_telefono ON contactos(telefono);

-- Insertar contactos de ejemplo (opcional)
INSERT INTO contactos (nombre, email, telefono, ciudad, notas) VALUES
('Juan García López', 'juan.garcia@example.com', '+34 612 345 678', 'Madrid', 'Contacto de trabajo, gerente de proyectos'),
('María Rodríguez Pérez', 'maria.rodriguez@example.com', '+34 623 456 789', 'Barcelona', 'Amiga de la universidad'),
('Carlos Martínez González', 'carlos.martinez@example.com', '+34 634 567 890', 'Valencia', 'Proveedor de servicios'),
('Ana López Fernández', 'ana.lopez@example.com', '+34 645 678 901', 'Bilbao', 'Colega de trabajo');

-- Ver todos los contactos
SELECT * FROM contactos;
