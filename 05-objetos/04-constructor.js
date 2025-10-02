// Constructoras : UpperCamelCase

// { id: 1, recuperarClave: function(){}}
function Usuario() {
    this.id = 1;
    this.recuperarClase = function () { // Método
        console.log('Recuperando clase...');
    }
}

let usuario = new Usuario();

console.log(usuario)