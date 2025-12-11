"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("./index");
function mostrarEnumeraciones() {
    console.log("***************************");
    console.log("Nro.- Géneros de Películas:");
    console.log("***************************");
    for (let genero in index_1.GeneroPelicula) {
        if (isNaN(Number(genero))) {
            console.log(`(${index_1.GeneroPelicula[genero]}) - ${genero} `);
        }
    }
    console.log("\n");
    console.log("############################");
    console.log("Nro.- Países de Películas:");
    console.log("############################");
    for (let pais in index_1.PaisPelicula) {
        if (isNaN(Number(pais))) {
            console.log(`(${index_1.PaisPelicula[pais]}) - ${pais} `);
        }
    }
}
mostrarEnumeraciones();
