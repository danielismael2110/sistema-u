-- Crear base de datos
CREATE DATABASE IF NOT EXISTS universidad;
USE universidad;

-- Tabla estudiantes
CREATE TABLE estudiantes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    ci VARCHAR(20) UNIQUE,
    email VARCHAR(100) UNIQUE
);

-- Tabla materias
CREATE TABLE materias (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL
);

-- Tabla notas
CREATE TABLE notas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    estudiante_id INT NOT NULL,
    materia_id INT NOT NULL,
    nota DECIMAL(4,2) NOT NULL,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (materia_id) REFERENCES materias(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- Insertar SOLO UN ESTUDIANTE
INSERT INTO estudiantes (nombre, ci, email) VALUES 
('Daniel Ismael Rojas Ugalde', '12345678', 'daniel.rojas@updscbba.com');

INSERT INTO materias (nombre) VALUES 
('Matemáticas'),
('Física'),
('Química'),
('Historia'),
('Literatura'),
('Programación'),
('Base de Datos'),
('Inglés');

-- Insertar algunas notas de ejemplo solo para Daniel
INSERT INTO notas (estudiante_id, materia_id, nota) VALUES 
(1, 1, 85.5),
(1, 2, 90.0),
(1, 6, 95.0);