// Ejercicio de Animal favorito con Node.js
// Evaluación Práctica 1 - Ejercicio 1.
// Desarrollado por: Marinelly Rodriguez.
// Fecha de creación: 07-12-2025.
// Nombre del archivo: servidor.js
// Función: Activación del Servidor de Node.js para realizar peticiones para el ejercicio.

// Creación y Configuración del del Servidor de Intercambio. 
// Declaración de las 
const express = require('express');         // Importamos el framework express. 
const bodyParser = require('body-parser');  // Importamos el modulo para analizar los cuerpos de las solicitudes.
const path = require('path');               // Importamos el modulo para trabajar con las rutas. 
const app = express();                      // Se crea una instancia de una aplicación Express con el nombre app
const PORT = 3000;                          // Se declara el Nro. de Puerto por donde se escuchraran los peticiones.

// Middleware del Framwork Express para parsear los datos del cuerpo de la solicitud HTTP.
app.use(bodyParser.urlencoded({ extended: true }));

// Declaración de la ruta para servir los archivos estáticos que se encuentran en la ubicacion 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Declaración de la ruta para servir la página principal '/' (index.html) 
app.get('/', (req, res) => { 
    res.sendFile(path.join(__dirname, 'index.html'));
});


// Declaración de las rutas para manejar el formulario (form.html) y redirigir a la página de resultados (view_salida.html)
app.post('/submit', (req, res) => {
    const name = req.body.name; 
    const animal = req.body.animal; 
    res.redirect(`/view_salida.html?name=${encodeURIComponent(name)}&animal=${encodeURIComponent(animal)}`)
});

// Ruta para mostrar la página de resultados
app.get('/view_salida.html', (req, res) => {
    const name = req.query.name;
    const animal = req.query.animal;
    res.sendFile(path.join(__dirname, 'public', 'view_salida.html'));
});

// Iniciar el servidor en el puerto 3000 - definido al inicio.
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
