const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

// Servir archivos estáticos desde la carpeta Frontend
app.use(express.static(path.join(__dirname, '../Frontend')));

// Ruta raíz redirige al login
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../Frontend/login.html'));
});

// Manejar rutas que no existen (SPA fallback)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../Frontend/login.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor frontend corriendo en http://localhost:${PORT}`);
    console.log('Para probar la aplicación:');
    console.log('1. Asegúrate de que el backend esté corriendo en puerto 3000');
    console.log('2. Abre tu navegador en http://localhost:8080');
});

module.exports = app;
