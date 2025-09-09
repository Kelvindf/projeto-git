let temperaturas = [
    25, 26, 28, 27, 29, 30, 28, 27, 26, 25, 24, 23
];

let frio = [];
console.log('Exemplo 1 - Array Vazio:', frio);
let agradavel = [];
console.log('Exemplo 1 - Array Vazio:', agradavel);
let quente = [];
console.log('Exemplo 1 - Array Vazio:', quente);

for (let i = 0; i < temperaturas.length; i++) {
    let temp = temperaturas[i];
    console.log(temp);
    if (temp < 25) {
        frio.push(temp);
    } else if (temp >= 25 && temp <= 28) {
        agradavel.push(temp);
    } else {
        quente.push(temp);
    }
}

console.log('Temperaturas frias:', frio);
console.log('Temperaturas agradáveis:', agradavel);
console.log('Temperaturas quentes:', quente);