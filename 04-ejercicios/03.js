function obtenerIndice(arr, idx){
    if (arr.length >= idx && idx >= 0) {
        return arr[idx];
    } else {
        return 'erroneo, no se encuentra en el rango estipulado';
    }
}

let resultado = obtenerIndice([1, 2], 1);
console.log('El número del índice es', resultado);