let array = [{
    id: 1,
    name: 'Nicolas',
}, {
    id: 2,
    name: 'Felipe',
}, {
    id: 3,
    name: 'Chanchito',
}];

function toPairs(arr) {
    let arrPar = [];
    // let i = 0;

    // for (indice of arr) {
    //     arrPar[i] = [indice.id, indice];
    //     i++;
    // }

    for (indice in arr) {
        arrPar[indice] = [arr[indice].id, arr[indice]]
    }

    return arrPar;
}

let resultado = toPairs(array);
console.log(resultado)