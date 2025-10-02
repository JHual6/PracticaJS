// Personajes de TV
let nombre = "Eren";
let edad = 19;
let anime = "Attack on Titan";

let personaje = {
    nombre: "Eren", 
    edad: 19, 
    anime: "Attack on Titan",
};

console.log(personaje);
console.log(personaje.nombre);
console.log(personaje['anime']);

personaje.edad = 20;

let llave = 'edad';
personaje[llave] = 21;

delete personaje.anime;

console.log(personaje);
