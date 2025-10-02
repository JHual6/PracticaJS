let pairs = [
    [1, { name: "Nicolas"}],
    [2, { name: "Felipe"}],
    [3, { name: "Chanchito"}],
]

function toCollection(arr) {
    let arrObj = [];

    for (indice in arr) {
        let elemento = arr[indice];
        arrObj[indice] = elemento[1];
        arrObj[indice].id = elemento[0];
    }
    return arrObj;
}

let resultado = toCollection(pairs);
console.log(resultado);