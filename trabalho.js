function calcularTotal(precoUnitario, quantidade) {
    return precoUnitario * quantidade;
}

function aplicarDesconto(valorTotal) {
    if (valorTotal > 100) {
    return valorTotal * 0.90; 
} else {
    return valorTotal; 
}
}

function exibirResumo(valorTotal, valorFinal) {
    console.log("Resumo da Compra:");
    console.log("------------------------");
    console.log(`Valor total (sem desconto): R$ ${valorTotal.toFixed(2)}`);
    console.log(`Valor final (com desconto): R$ ${valorFinal.toFixed(2)}`);
}
 let preco = parseFloat(prompt("Digite o preço unitário do produto:"));
let quantidade = parseInt(prompt("Digite a quantidade comprada:"));

let total = calcularTotal(preco, quantidade);
let totalComDesconto = aplicarDesconto(total);

exibirResumo(total, totalComDesconto);