// Factory function : camelCase
function crearUsuario(name, email) {
    return {
        email,
        name,
        activo: true,
        recuperarClave: function () {
            console.log('Recuperando clave...');
        },
    };    
}

let user1 = crearUsuario('Jonathan', 'jo@huala.cl');
let user2 = crearUsuario('Victoria', 'vik@oyarzun.cl');

console.log(user1, user2)