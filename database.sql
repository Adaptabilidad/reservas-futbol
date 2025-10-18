/* Script de Base de Datos para el Sprint 1 */
CREATE DATABASE ReservasFutbolDB;
GO

USE ReservasFutbolDB;
GO

/* Tabla de Usuarios: Almacena clientes y administradores */
CREATE TABLE Usuario (
    IdUsuario INT PRIMARY KEY IDENTITY(1,1),
    NombreCompleto VARCHAR(100) NOT NULL,
    Correo VARCHAR(80) NOT NULL UNIQUE,
    Contrasena VARCHAR(255) NOT NULL, /* Importante: Siempre almacenar contraseñas hasheadas */
    Rol VARCHAR(20) NOT NULL CHECK (Rol IN ('Cliente', 'Administrador')),
    Estado BIT NOT NULL DEFAULT 1,
    FechaCreacion DATETIME DEFAULT GETDATE()
);
GO

PRINT 'Tabla Usuario creada exitosamente.';
GO