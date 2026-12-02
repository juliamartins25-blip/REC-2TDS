//G3: Júlia, Iara, Camila.
//Tema: Loja de informática.

//1. Criar 6 variáveis (string, number, boolean)
const nomeDaLoja = "InfoGames";
const produto = "tablet";
const precoDoProduto = 2500;
let qtdEstoque = 20;
const temDesconto = true;
const desconto = 10;

//2. Saída interpolada com uma etiqueta
console.log(`=== ETIQUETA DA ${nomeDaLoja} ===`);
console.log(`O produto ${produto} custa ${precoDoProduto} e possui apenas ${qtdEstoque} em estoque.`);

//4. Adione duas condicionais
if (temDesconto) {
    console.log(`O produto ${produto} está com desconto de ${desconto}%.`);
} else {
    console.log(`O produto ${produto} produto não possui desconto.`);
}

//3. Adicione dois operadores aritmeticos (+, -, /, *)
const valorTotal = precoDoProduto - ((desconto/100) * precoDoProduto);
console.log(`O produto ${produto} com desconto custa ${valorTotal}.`);

//5. Criar uma lista (array) com 6 itens
const listaDeProdutos = ["Tablet", "Celular", "Carregaodor", "Fone de ouvido", "Notebook", "Mouse"];

//6. Criar uma saída para informar um item da lista
console.log(`Nesta loja também vendemos ${listaDeProdutos[1]}`);