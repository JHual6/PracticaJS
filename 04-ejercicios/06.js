let array = [2, 5, 7, 15, -5, -100, 55];

function conteoPositivos(arr) {
    let conteo = 0;
    for (numero of arr) {
        if (numero > 0) {
            conteo++;
        }
    }
    
    return conteo;
}

let resultados = conteoPositivos(array)
console.log(resultados)