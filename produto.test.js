const {
    calcularFrete,
    podeComprar,
    calcularDesconto,
    validarProduto,
    buscarProdutos,
    finalizarPedido,
    verificarEstoque,
    classificarCliente
} = require('./produto.js');

test('Frete valido para essa cidade', () => {
    const resultado = calcularFrete(201, 21, "premium");
    
});