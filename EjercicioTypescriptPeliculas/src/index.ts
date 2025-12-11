// Docemnetación del Archivo:
// Archivo: main.ts
// Función: Muestra la salida de la enumeracion de los Generos y Paises de Peliculas.
// Deasarrollado por: Marinelly Rodriguez.
// Fecha de Creación: 08-12-2025
// Ubicación: src/main.ts
// src/index.ts

// Se define una enumeración para GeneroPelicula
export enum GeneroPelicula {
    Accion = 1, // Se inicia el numero para la enumaración del Genero de Pelicula
    Comedia,
    Drama,
    Fantasia,
    Melodrama,
    Musical,
    Romance,
    Suspenso,
    Terror,
    Ciencia_Ficcion,
    Documental
}

// Se define una enumeración para PaisPelicula
export enum PaisPelicula {
    Estados_Unidos = 1, // Se inicia el numero para la enumaración del Pais de Pelicula
    Reino_Unido,
    Francia,
    España,
    Japon,
    Venezuela,
    China,
    Colombia,
    India
}
