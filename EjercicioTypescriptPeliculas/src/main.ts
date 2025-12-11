// Docemnetación del Archvio:
// Archivo: main.ts
// Función: Muestra la salida de la enumeracion de los Generos y Paises de Peliculas.
// Deasarrollado por: Marinelly Rodriguez.
// Fecha de Creación: 08-12-2025
// Ubicación: src/main.ts

// Importar los datos de los generos y paises de las Peliculas que 
// se encuentran en el archivo index.ts
import { GeneroPelicula, PaisPelicula } from './index';

// Se crea la función para generar las enumeraciones de los Generos de Peliculas y Paises.
function mostrarEnumeraciones() {
    // Muestra por consola el encabezado de identificación del Genero de Peliculas.
    console.log("***************************");
    console.log("Nro.- Géneros de Películas:");
    console.log("***************************");
    
    // Inicio del Ciclo FOR para la enumeracion de los Generos de Peliculas.
    for (let genero in GeneroPelicula) {
        if (isNaN(Number(genero))) {
            console.log(`(${GeneroPelicula[genero as keyof typeof GeneroPelicula]}) - ${genero} `);
        }
    }

    // Muestra por consola el encabezado de identificación de los Paises de Peliculas.
    console.log("\n");
    console.log("############################");
    console.log("Nro.- Países de Películas:");
    console.log("############################");
   
    // Inicio del Cilo FOR para la enumeracion de los Paises de Peliculas.
    for (let pais in PaisPelicula) {
        if (isNaN(Number(pais))) { 
            console.log(`(${PaisPelicula[pais as keyof typeof PaisPelicula]}) - ${pais} `); 
        }
    }
}

mostrarEnumeraciones();

