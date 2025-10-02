// function cualEsMayor(a, b){
//     if (a > b) {
//         console.log('El número mayor es a:', a);
//     } else if (a < b) {
//         console.log('El número mayor es b:', b);
//     } else {
//         console.log('Los números son iguales');
//     }
// }

// let mayor = cualEsMayor(10, 5);
// console.log(mayor);

function cualEsMayor(a, b) {
    return (a > b) ? a : b;
}

let mayor = cualEsMayor(10, 5);
console.log(mayor);