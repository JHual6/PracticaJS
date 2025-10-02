let array = [2, 5, 7, 15, -5, -100, 55];
// let resultados= [null, null];

// function obtenerMenorMayor(array) {
//     for (i = 0; i <= array.length; i++) {
//         if (resultados[0] > array[i]){
//             resultados[0] = array[i];    
//         } else if (resultados[1] < array[i]){
//             resultados[1] = array[i];         
//         }
//     }
//     return resultados;
// }

// let numeros = obtenerMenorMayor(array);
// console.log(numeros);

function obtenerMenorMayor(array) {
    let menor;
    let mayor;

    for (numero of array) {
        menor = menor < numero ? menor : numero;
        mayor = mayor > numero ? mayor : numero;
    }

    return [menor, mayor];
}

let numeros = obtenerMenorMayor(array);
console.log(numeros);