// Archivo: backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Endpoint SIMULADO para Registro de Usuario
app.post('/api/auth/register', (req, res) => {
    const { nombreCompleto, correo, contrasena } = req.body;
    console.log('Intento de registro:', { nombreCompleto, correo });
    if (!nombreCompleto || !correo || !contrasena) {
        return res.status(400).json({ message: 'Todos los campos son requeridos.' });
    }
    // Simulación de guardado en base de datos
    res.status(201).json({ message: `Usuario ${nombreCompleto} registrado exitosamente.` });
});

// Endpoint SIMULADO para Inicio de Sesión
app.post('/api/auth/login', (req, res) => {
    const { correo, contrasena } = req.body;
    console.log('Intento de login:', { correo });
    if (correo === "admin@isil.pe" && contrasena === "admin123") {
         // Simulación de respuesta con token y rol
         res.json({ message: 'Login exitoso', token: 'jwt-token-simulado-admin', role: 'Administrador' });
    } else if (correo && contrasena) {
         res.json({ message: 'Login exitoso', token: 'jwt-token-simulado-cliente', role: 'Cliente' });
    } else {
        res.status(401).json({ message: 'Credenciales inválidas.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});