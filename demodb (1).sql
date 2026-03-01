-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 22-02-2026 a las 21:59:43
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `demodb`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `carrera`
--

CREATE TABLE `carrera` (
  `id` int(11) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` varchar(300) DEFAULT NULL,
  `user_create` int(11) NOT NULL,
  `user_update` int(11) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_update` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `carrera`
--

INSERT INTO `carrera` (`id`, `codigo`, `nombre`, `descripcion`, `user_create`, `user_update`, `date_created`, `date_update`) VALUES
(1, 'ING-SI', 'Ingeniería de Sistemas', 'Formación en desarrollo de software y gestión de TI', 1, NULL, '2026-02-22 17:54:04', '2026-02-22 20:51:56'),
(2, 'ING-CIV', 'Ingeniería Civil', 'Diseño y construcción de obras civiles', 1, NULL, '2026-02-22 17:54:04', NULL),
(3, 'MED', 'Medicina Humana', 'Formación de profesionales de la salud', 1, NULL, '2026-02-22 17:54:04', NULL),
(4, 'DER', 'Derecho', 'Ciencias jurídicas y legales', 1, NULL, '2026-02-22 17:54:04', NULL),
(5, 'ADM', 'Administración de Empresas', 'Gestión empresarial y negocios', 1, NULL, '2026-02-22 17:54:04', NULL),
(6, 'CONT', 'Contabilidad', 'Ciencias contables y financieras', 1, NULL, '2026-02-22 17:54:04', NULL),
(7, 'ARQ', 'Arquitectura', 'Diseño y construcción de espacios', 1, NULL, '2026-02-22 17:54:04', NULL),
(8, 'PSIC', 'Psicología', 'Estudio del comportamiento humano', 1, NULL, '2026-02-22 17:54:04', NULL),
(9, 'ENFER', 'Enfermería', 'Cuidado de la salud', 1, NULL, '2026-02-22 17:54:04', NULL),
(10, 'COM', 'Comunicaciones', 'Periodismo y comunicación social', 1, NULL, '2026-02-22 17:54:04', NULL),
(11, 'MARK', 'Marketing', 'Estrategias de mercado y publicidad', 1, NULL, '2026-02-22 17:54:04', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `contacto_tipo`
--

CREATE TABLE `contacto_tipo` (
  `id` int(11) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  `descripcion` varchar(50) NOT NULL,
  `user_create` int(11) NOT NULL,
  `user_update` int(11) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_update` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `contacto_tipo`
--

INSERT INTO `contacto_tipo` (`id`, `codigo`, `descripcion`, `user_create`, `user_update`, `date_created`, `date_update`) VALUES
(1, 'EMAI', 'Correo Electrónico', 1, NULL, '2026-02-22 17:54:04', '2026-02-22 20:54:42'),
(2, 'TEL', 'Teléfono', 1, NULL, '2026-02-22 17:54:04', NULL),
(3, 'CEL', 'Celular', 1, NULL, '2026-02-22 17:54:04', NULL),
(4, 'FAX', 'Fax', 1, NULL, '2026-02-22 17:54:04', NULL),
(5, 'WEB', 'Página Web', 1, NULL, '2026-02-22 17:54:04', NULL),
(6, 'FACE', 'Facebook', 1, NULL, '2026-02-22 17:54:04', NULL),
(7, 'TW', 'Twitter', 1, NULL, '2026-02-22 17:54:04', NULL),
(8, 'IG', 'Instagram', 1, NULL, '2026-02-22 17:54:04', NULL),
(9, 'LINK', 'LinkedIn', 1, NULL, '2026-02-22 17:54:04', NULL),
(10, 'WAPP', 'WhatsApp', 1, NULL, '2026-02-22 17:54:04', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `curso`
--

CREATE TABLE `curso` (
  `id` int(11) NOT NULL,
  `id_carrera` int(11) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  `nombre` varchar(200) NOT NULL,
  `creditos` int(11) NOT NULL,
  `user_create` int(11) NOT NULL,
  `user_update` int(11) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_update` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `curso`
--

INSERT INTO `curso` (`id`, `id_carrera`, `codigo`, `nombre`, `creditos`, `user_create`, `user_update`, `date_created`, `date_update`) VALUES
(1, 1, 'SIS101', 'Programación I', 4, 1, NULL, '2026-02-22 17:54:04', NULL),
(2, 1, 'SIS102', 'Base de Datos', 4, 1, NULL, '2026-02-22 17:54:04', NULL),
(3, 1, 'SIS103', 'Redes de Computadoras', 3, 1, NULL, '2026-02-22 17:54:04', NULL),
(4, 2, 'CIV101', 'Mecánica de Suelos', 4, 1, NULL, '2026-02-22 17:54:04', NULL),
(5, 2, 'CIV102', 'Resistencia de Materiales', 4, 1, NULL, '2026-02-22 17:54:04', NULL),
(6, 3, 'MED101', 'Anatomía Humana', 5, 1, NULL, '2026-02-22 17:54:04', NULL),
(7, 3, 'MED102', 'Fisiología', 4, 1, NULL, '2026-02-22 17:54:04', NULL),
(8, 4, 'DER101', 'Derecho Civil', 3, 1, NULL, '2026-02-22 17:54:04', NULL),
(9, 4, 'DER102', 'Derecho Penal', 3, 1, NULL, '2026-02-22 17:54:04', NULL),
(10, 5, 'ADM101', 'Administración General', 4, 1, NULL, '2026-02-22 17:54:04', NULL),
(11, 5, 'ADM102', 'Marketing', 3, 1, NULL, '2026-02-22 17:54:04', NULL),
(12, 6, 'CONT101', 'Contabilidad Básica', 4, 1, NULL, '2026-02-22 17:54:04', NULL),
(13, 7, 'ARQ101', 'Diseño Arquitectónico', 5, 1, NULL, '2026-02-22 17:54:04', NULL),
(14, 8, 'PSIC101', 'Psicología General', 4, 1, NULL, '2026-02-22 17:54:04', NULL),
(15, 9, 'ENF101', 'Cuidados Básicos', 4, 1, NULL, '2026-02-22 17:54:04', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `estudiante`
--

CREATE TABLE `estudiante` (
  `id` int(11) NOT NULL,
  `id_persona` int(11) NOT NULL,
  `id_carrera` int(11) NOT NULL,
  `matricula` varchar(50) NOT NULL,
  `user_create` int(11) NOT NULL,
  `user_update` int(11) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_update` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `estudiante`
--

INSERT INTO `estudiante` (`id`, `id_persona`, `id_carrera`, `matricula`, `user_create`, `user_update`, `date_created`, `date_update`) VALUES
(2, 2, 3, '20230002', 1, NULL, '2026-02-22 17:54:04', NULL),
(3, 3, 2, '20230003', 1, NULL, '2026-02-22 17:54:04', NULL),
(4, 4, 1, '20230004', 1, NULL, '2026-02-22 17:54:04', NULL),
(5, 5, 5, '20230005', 1, NULL, '2026-02-22 17:54:04', NULL),
(6, 6, 6, '20230006', 1, NULL, '2026-02-22 17:54:04', NULL),
(7, 7, 7, '20230007', 1, NULL, '2026-02-22 17:54:04', NULL),
(8, 9, 4, '20230008', 1, NULL, '2026-02-22 17:54:04', NULL),
(9, 10, 8, '20230009', 1, NULL, '2026-02-22 17:54:04', NULL),
(10, 11, 9, '20230010', 1, NULL, '2026-02-22 17:54:04', NULL),
(11, 12, 1, '20230011', 1, NULL, '2026-02-22 17:54:04', NULL),
(12, 13, 10, '20230012', 1, NULL, '2026-02-22 17:54:04', NULL),
(13, 14, 2, '20230013', 1, NULL, '2026-02-22 17:54:04', NULL),
(14, 15, 5, '20230014', 1, NULL, '2026-02-22 17:54:04', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `matricula`
--

CREATE TABLE `matricula` (
  `id` int(11) NOT NULL,
  `id_estudiante` int(11) NOT NULL,
  `id_curso` int(11) NOT NULL,
  `nota` decimal(5,2) DEFAULT NULL,
  `user_create` int(11) NOT NULL,
  `user_update` int(11) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_update` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `matricula`
--

INSERT INTO `matricula` (`id`, `id_estudiante`, `id_curso`, `nota`, `user_create`, `user_update`, `date_created`, `date_update`) VALUES
(3, 2, 6, 17.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(4, 2, 7, 14.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(5, 3, 4, 12.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(6, 3, 5, 13.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(7, 4, 1, 18.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(8, 4, 3, 16.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(9, 5, 10, 14.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(10, 6, 12, 11.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(11, 7, 13, 19.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(12, 8, 8, 13.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(13, 9, 14, 15.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(14, 10, 15, 12.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(15, 11, 2, 17.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(16, 12, 10, 14.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(17, 13, 4, 10.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(18, 14, 11, 16.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(20, 2, 6, 15.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(21, 3, 4, 13.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(22, 4, 2, 17.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(23, 5, 11, 15.50, 1, NULL, '2026-02-22 17:54:05', NULL),
(24, 6, 12, 14.00, 1, NULL, '2026-02-22 17:54:05', NULL),
(25, 7, 13, 18.50, 1, NULL, '2026-02-22 17:54:05', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `persona`
--

CREATE TABLE `persona` (
  `id` int(11) NOT NULL,
  `id_tipo_documento` int(11) NOT NULL,
  `nombres` varchar(100) NOT NULL,
  `apellido_paterno` varchar(100) NOT NULL,
  `apellido_materno` varchar(100) DEFAULT NULL,
  `direccion` varchar(300) DEFAULT NULL,
  `telefono` varchar(30) DEFAULT NULL,
  `user_create` int(11) NOT NULL,
  `user_update` int(11) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_update` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `persona`
--

INSERT INTO `persona` (`id`, `id_tipo_documento`, `nombres`, `apellido_paterno`, `apellido_materno`, `direccion`, `telefono`, `user_create`, `user_update`, `date_created`, `date_update`) VALUES
(2, 1, 'María Elena', 'López', 'Martínez', 'Calle Los Olivos 456', '555-1002', 1, NULL, '2026-02-22 17:54:04', NULL),
(3, 2, 'John', 'Smith', 'Johnson', '123 Main Street', '555-1003', 1, NULL, '2026-02-22 17:54:04', NULL),
(4, 1, 'Carlos', 'Rodríguez', 'Fernández', 'Jr. Las Flores 789', '555-1004', 1, NULL, '2026-02-22 17:54:04', NULL),
(5, 3, 'Ana', 'García', 'Torres', 'Urb. El Golf 234', '555-1005', 1, NULL, '2026-02-22 17:54:04', NULL),
(6, 1, 'Luis', 'Martínez', 'Díaz', 'Av. Los Pinos 567', '555-1006', 1, NULL, '2026-02-22 17:54:04', NULL),
(7, 1, 'Patricia', 'Sánchez', 'Ramos', 'Calle Las Palmas 890', '555-1007', 1, NULL, '2026-02-22 17:54:04', NULL),
(8, 4, 'Roberto', 'González', 'SA', 'Av. Industrial 1234', '555-1008', 1, NULL, '2026-02-22 17:54:04', NULL),
(9, 1, 'Carmen', 'Flores', 'Mendoza', 'Jr. Los Jazmines 345', '555-1009', 1, NULL, '2026-02-22 17:54:04', NULL),
(10, 1, 'José', 'Torres', 'Vega', 'Urb. Santa Catalina 678', '555-1010', 1, NULL, '2026-02-22 17:54:04', NULL),
(11, 2, 'Maria', 'Fernandez', 'Lopez', 'Calle 123', '555-1011', 1, NULL, '2026-02-22 17:54:04', NULL),
(12, 1, 'Pedro', 'Infante', 'Cruz', 'Av. Reforma 901', '555-1012', 1, NULL, '2026-02-22 17:54:04', NULL),
(13, 1, 'Sofía', 'Vargas', 'Llosa', 'Calle Los Cedros 234', '555-1013', 1, NULL, '2026-02-22 17:54:04', NULL),
(14, 3, 'Diego', 'Maradona', '', 'Calle Fútbol 10', '555-1014', 1, NULL, '2026-02-22 17:54:04', NULL),
(15, 1, 'Laura', 'Boza', 'Ríos', 'Av. Las Américas 567', '555-1015', 1, NULL, '2026-02-22 17:54:04', NULL),
(16, 1, 'Pepe', 'Pérez', 'El pepe', 'Av. Principal 123', '33333333333', 0, 0, '2026-02-23 00:32:38', NULL),
(17, 1, 'pepe', 'pepe', 'pepe', 'dsakdsakdl', '372197821', 0, 0, '2026-02-23 01:25:08', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `persona_contacto`
--

CREATE TABLE `persona_contacto` (
  `id` int(11) NOT NULL,
  `id_persona` int(11) NOT NULL,
  `id_contacto_tipo` int(11) NOT NULL,
  `valor` varchar(300) DEFAULT NULL,
  `user_create` int(11) NOT NULL,
  `user_update` int(11) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_update` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `persona_contacto`
--

INSERT INTO `persona_contacto` (`id`, `id_persona`, `id_contacto_tipo`, `valor`, `user_create`, `user_update`, `date_created`, `date_update`) VALUES
(3, 2, 1, 'maria.lopez@email.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(4, 2, 3, '987654322', 1, NULL, '2026-02-22 17:54:04', NULL),
(5, 3, 1, 'john.smith@email.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(6, 3, 2, '123-456-7890', 1, NULL, '2026-02-22 17:54:04', NULL),
(7, 4, 1, 'carlos.rodriguez@email.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(8, 4, 3, '987654323', 1, NULL, '2026-02-22 17:54:04', NULL),
(9, 5, 1, 'ana.garcia@email.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(10, 5, 7, '@anagarcia', 1, NULL, '2026-02-22 17:54:04', NULL),
(11, 6, 1, 'luis.martinez@email.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(12, 6, 3, '987654324', 1, NULL, '2026-02-22 17:54:04', NULL),
(13, 7, 1, 'patricia.sanchez@email.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(14, 7, 8, '@patysanchez', 1, NULL, '2026-02-22 17:54:04', NULL),
(15, 8, 1, 'ventas@gonzalezsa.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(16, 8, 4, '555-1009', 1, NULL, '2026-02-22 17:54:04', NULL),
(17, 9, 1, 'carmen.flores@email.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(18, 9, 3, '987654325', 1, NULL, '2026-02-22 17:54:04', NULL),
(19, 10, 1, 'jose.torres@email.com', 1, NULL, '2026-02-22 17:54:04', NULL),
(20, 10, 10, '987654326', 1, NULL, '2026-02-22 17:54:04', NULL),
(25, 17, 1, '6889888888', 1, NULL, '2026-02-22 20:25:46', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `persona_tipo_documento`
--

CREATE TABLE `persona_tipo_documento` (
  `id` int(11) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  `descripcion` varchar(50) NOT NULL,
  `user_create` int(11) NOT NULL,
  `user_update` int(11) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_update` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `persona_tipo_documento`
--

INSERT INTO `persona_tipo_documento` (`id`, `codigo`, `descripcion`, `user_create`, `user_update`, `date_created`, `date_update`) VALUES
(1, 'DNI', 'Documento Nacional de Identidad', 1, NULL, '2026-02-22 17:54:04', NULL),
(2, 'PAS', 'Pasaporte', 1, NULL, '2026-02-22 17:54:04', NULL),
(3, 'CE', 'Carné de Extranjería', 1, NULL, '2026-02-22 17:54:04', NULL),
(4, 'RUC', 'Registro Único de Contribuyentes', 1, NULL, '2026-02-22 17:54:04', NULL),
(5, 'OTRO', 'Otro tipo de documento', 1, NULL, '2026-02-22 17:54:04', NULL),
(6, 'CI', 'Cédula de Identidad', 1, NULL, '2026-02-22 17:54:04', NULL),
(7, 'TI', 'Tarjeta de Identidad', 1, NULL, '2026-02-22 17:54:04', NULL),
(8, 'CC', 'Cédula de Ciudadanía', 1, NULL, '2026-02-22 17:54:04', NULL),
(9, 'NIT', 'Número de Identificación Tributaria', 1, NULL, '2026-02-22 17:54:04', NULL),
(10, 'PPT', 'Permiso Provisional de Trabajo', 1, NULL, '2026-02-22 17:54:04', NULL);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `carrera`
--
ALTER TABLE `carrera`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `contacto_tipo`
--
ALTER TABLE `contacto_tipo`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `curso`
--
ALTER TABLE `curso`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_curso_carrera` (`id_carrera`);

--
-- Indices de la tabla `estudiante`
--
ALTER TABLE `estudiante`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_estudiante_carrera` (`id_carrera`),
  ADD KEY `fk_estudiante_persona` (`id_persona`);

--
-- Indices de la tabla `matricula`
--
ALTER TABLE `matricula`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_matricula_curso` (`id_curso`),
  ADD KEY `fk_matricula_estudiante` (`id_estudiante`);

--
-- Indices de la tabla `persona`
--
ALTER TABLE `persona`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_persona_tipo_documento` (`id_tipo_documento`);

--
-- Indices de la tabla `persona_contacto`
--
ALTER TABLE `persona_contacto`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_persona_contacto_persona` (`id_persona`),
  ADD KEY `fk_persona_contacto_tipo` (`id_contacto_tipo`);

--
-- Indices de la tabla `persona_tipo_documento`
--
ALTER TABLE `persona_tipo_documento`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `carrera`
--
ALTER TABLE `carrera`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `contacto_tipo`
--
ALTER TABLE `contacto_tipo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `curso`
--
ALTER TABLE `curso`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT de la tabla `estudiante`
--
ALTER TABLE `estudiante`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT de la tabla `matricula`
--
ALTER TABLE `matricula`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT de la tabla `persona`
--
ALTER TABLE `persona`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT de la tabla `persona_contacto`
--
ALTER TABLE `persona_contacto`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT de la tabla `persona_tipo_documento`
--
ALTER TABLE `persona_tipo_documento`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `curso`
--
ALTER TABLE `curso`
  ADD CONSTRAINT `fk_curso_carrera` FOREIGN KEY (`id_carrera`) REFERENCES `carrera` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `estudiante`
--
ALTER TABLE `estudiante`
  ADD CONSTRAINT `fk_estudiante_carrera` FOREIGN KEY (`id_carrera`) REFERENCES `carrera` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_estudiante_persona` FOREIGN KEY (`id_persona`) REFERENCES `persona` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `matricula`
--
ALTER TABLE `matricula`
  ADD CONSTRAINT `fk_matricula_curso` FOREIGN KEY (`id_curso`) REFERENCES `curso` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_matricula_estudiante` FOREIGN KEY (`id_estudiante`) REFERENCES `estudiante` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `persona`
--
ALTER TABLE `persona`
  ADD CONSTRAINT `fk_persona_tipo_documento` FOREIGN KEY (`id_tipo_documento`) REFERENCES `persona_tipo_documento` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `persona_contacto`
--
ALTER TABLE `persona_contacto`
  ADD CONSTRAINT `fk_persona_contacto_persona` FOREIGN KEY (`id_persona`) REFERENCES `persona` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_persona_contacto_tipo` FOREIGN KEY (`id_contacto_tipo`) REFERENCES `contacto_tipo` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
