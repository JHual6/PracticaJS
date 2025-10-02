let longitud = 7;

function crearArray(n) {
    let arregloN = [];
    
    if (n <= 0) {
        return [];
    }
    for(i = 0; i < n; i++) {
        arregloN[i] = i + 1;
    }

    return arregloN;
}

let resultado = crearArray(longitud);
console.log(resultado);