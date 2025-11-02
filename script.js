function soma(a, b) {
  return a + b;
}

function subtracao(a, b) {
  return a - b;
}

function multiplicacao(a, b) {
  return a * b;
}

function divisao(a, b) {
  return b !== 0 ? a / b : "Erro: divisão por zero";
}

console.log("Soma:", soma(2, 6));
console.log("Subtração:", subtracao(30, 3));
console.log("Multiplicação:", multiplicacao(8, 6));
console.log("Divisão:", divisao(15, 5));

//

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const filtrarPares = function (arr) {
  let pares = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      pares.push(arr[i]);
    }
  }
  return pares;
};

const calcularMedia = arr => {
  let soma = 0;
  for (let i = 0; i < arr.length; i++) {
    soma += arr[i];
  }
  return soma / arr.length;
};

console.log("Números pares:", filtrarPares(numeros));
console.log("Média dos números:", calcularMedia(numeros));

//

function executarOperacao(a, b, operacao) {
  return operacao(a, b);
}

console.log("Usando callback (multiplicação):", executarOperacao(4, 5, multiplicacao));
console.log("Usando callback (divisão):", executarOperacao(20, 4, divisao));

const dobrar = num => num * 2;
console.log("Dobro de 8:", dobrar(8));