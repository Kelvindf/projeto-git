/*Exemplos básicos de Arrays*/
// Exemplo 1: Declarando e iniciando um array vazio
let meuArrayVazio = [];
console.log ('Exemplo 1 - Array Vazio:' , meuArrayVazio);

//Exemplo 2: Um Array com diferentes tipos
let frutas = ['Maça','Laranja','Banana','Uva'];
console.log ('Exemplo 2 - Array de frutas', frutas);

let numeros = [10, 20, 30, 40, 50];
console.log ('Exemplo 2 - Array de números', numeros);

let misto = ['Texto', 123, true, null];
console.log ('Exemplo 2 - Array Misto', misto);

//Exemplo 3: Acessando Array pelo Índice 
console.log ('Exemplo 3 - Primeira frutas', frutas[0]);
console.log ('Exemplo 3 - Terceiro número:', frutas[2]);

//Exemplo 4: Modificando elementos do Array
frutas [1] = 'Pera';
console.log ('Exemplo 4 - Array de Frutas modificado:', frutas);

//Exemplo 5: Obtendo o tamanho de um Array
console.log ('Exemplo 5 - Tamanho do Array de frutas', frutas.length);

//Exemplo 6: Adicionando elementos ao final de um Array
frutas.push ('Morango');
console.log ('Exemplo 6 - Array de frutas adicionando:', frutas);

//Exemplo 7: Removendo último elemento de um Array
let ultimaFruta = frutas.pop();
console.log ('Exemplo 7 - Array de Frutas removendo:', ultimaFruta);

//Exemplo 8: Adicionar elemento ao ínicio de um Array
frutas.unshift ('Abacaxi');
console.log ('Exemplo 8 - Array de Frutas adicionando:', frutas);

//Exemplo 9: Remover o primeiro elemento de um Array
let primeiraFruta = frutas.shift();
console.log ('Exemplo 9: Remover primeiro item:', primeiraFruta);

//Exemplo 10: Interando sobre um Array com um loop tradicional 
console.log ('Exemplo 10 - Inteirando sobre um Array de números');

for (let i = 0; i < numeros.length; i ++) {
    console.log (numeros [i]);
}

//Exemplo 11: Interando sobre um array com for...of(mais moderno e simples)
console.log ('Exemplo 11 - Interando sobre um array de frutas com for...of');
for (let fruta of frutas) {
    console.log (fruta);
}


