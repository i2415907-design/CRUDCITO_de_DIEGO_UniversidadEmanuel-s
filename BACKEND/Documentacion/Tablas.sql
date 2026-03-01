
-- Script para crear la base de datos y tablas (MySQL)
CREATE DATABASE IF NOT EXISTS `demodb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `demodb`;

-- Tabla de tipos de documento
CREATE TABLE IF NOT EXISTS persona_tipo_documento
(
    id INT AUTO_INCREMENT,
    codigo VARCHAR(20) NOT NULL,
    descripcion VARCHAR(50) NOT NULL,
    /*CAMPOS DE AUDITORIA*/
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Tabla de tipos de contacto
CREATE TABLE IF NOT EXISTS contacto_tipo
(
    id INT AUTO_INCREMENT,
    codigo VARCHAR(20) NOT NULL,
    descripcion VARCHAR(50) NOT NULL,
    /*CAMPOS DE AUDITORIA*/
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Carreras y cursos
CREATE TABLE IF NOT EXISTS carrera
(
    id INT AUTO_INCREMENT,
    codigo VARCHAR(20) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(300) NULL,
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS curso
(
    id INT AUTO_INCREMENT,
    id_carrera INT NOT NULL,
    codigo VARCHAR(20) NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    creditos INT NOT NULL,
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_curso_carrera FOREIGN KEY (id_carrera) REFERENCES carrera(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Tabla principal persona
CREATE TABLE IF NOT EXISTS persona
(
    id INT AUTO_INCREMENT,
    id_tipo_documento INT NOT NULL,
    nombres VARCHAR(100),
    apellido_paterno VARCHAR(100),
    apellido_materno VARCHAR(100),
    direccion VARCHAR(300),
    telefono VARCHAR(30),
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_persona_tipo_documento FOREIGN KEY (id_tipo_documento) REFERENCES persona_tipo_documento(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Contactos asociados a persona
CREATE TABLE IF NOT EXISTS persona_contacto
(
    id INT AUTO_INCREMENT,
    id_persona INT NOT NULL,
    id_contacto_tipo INT NOT NULL,
    valor VARCHAR(300),
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_persona_contacto_persona FOREIGN KEY (id_persona) REFERENCES persona(id),
    CONSTRAINT fk_persona_contacto_tipo FOREIGN KEY (id_contacto_tipo) REFERENCES contacto_tipo(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Estudiantes y matrículas (dependientes de persona, carrera y curso)
CREATE TABLE IF NOT EXISTS estudiante
(
    id INT AUTO_INCREMENT,
    id_persona INT NOT NULL,
    id_carrera INT NOT NULL,
    matricula VARCHAR(50) NULL,
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_estudiante_persona FOREIGN KEY (id_persona) REFERENCES persona(id),
    CONSTRAINT fk_estudiante_carrera FOREIGN KEY (id_carrera) REFERENCES carrera(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS matricula
(
    id INT AUTO_INCREMENT,
    id_estudiante INT NOT NULL,
    id_curso INT NOT NULL,
    nota DECIMAL(5,2) NULL,
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_matricula_estudiante FOREIGN KEY (id_estudiante) REFERENCES estudiante(id),
    CONSTRAINT fk_matricula_curso FOREIGN KEY (id_curso) REFERENCES curso(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;




