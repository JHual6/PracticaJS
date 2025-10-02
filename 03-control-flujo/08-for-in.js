let user = {
    id: 1,
    name: 'Jonathan',
    age: 23,
};

for (let prop in user) {
    console.log(prop, ':', user[prop]);
}

let animales = ['perro', 'gato', 'pez'];

for (let animal in animales) {
    console.log(animal, ':', animales[animal]);
}