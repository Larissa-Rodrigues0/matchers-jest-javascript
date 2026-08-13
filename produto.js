function calcularFrete(valorCompra, distancia, tipoCliente) {
    if (valorCompra >= 200) {
        return 0;
    }

    if (tipoCliente === "premium" && distancia <= 20) {
        return 0;
    }

    if (distancia <= 10) {
        return 15;
    }

    if (distancia <= 30) {
        return 25;
    }

    return 40;
}

function podeComprar(idade, possuiCadastro, bloqueado) {
    if (idade < 18) {
        return false;
    }

    if (!possuiCadastro) {
        return false;
    }

    if (bloqueado) {
        return false;
    }

    return true;
}

function calcularDesconto(valor, quantidade, tipoCliente) {
    let desconto = 0;

    if (valor >= 500) {
        desconto = 0.10;
    }

    if (quantidade >= 5) {
        desconto += 0.05;
    }

    if (tipoCliente === "premium") {
        desconto += 0.05;
    }

    if (desconto > 0.20) {
        desconto = 0.20;
    }

    return valor - (valor * desconto);
}

function validarProduto(produto) {
    if (!produto) {
        return false;
    }

    if (!produto.nome || produto.nome.trim() === "") {
        return false;
    }

    if (produto.preco <= 0) {
        return false;
    }

    if (produto.estoque < 0) {
        return false;
    }

    if (!produto.categoria) {
        return false;
    }

    return true;
}

function buscarProdutos(produtos, termo, categoria) {
    return produtos.filter(produto => {
        const nomeEncontrado =
            produto.nome.toLowerCase().includes(termo.toLowerCase());

        const categoriaEncontrada =
            !categoria || produto.categoria === categoria;

        return nomeEncontrado && categoriaEncontrada;
    });
}

function finalizarPedido(produtos, cliente) {
    if (!cliente) {
        return {
            sucesso: false,
            mensagem: "Cliente não informado"
        };
    }

    if (!cliente.cadastrado) {
        return {
            sucesso: false,
            mensagem: "Cliente não cadastrado"
        };
    }

    if (cliente.bloqueado) {
        return {
            sucesso: false,
            mensagem: "Cliente bloqueado"
        };
    }

    if (!produtos || produtos.length === 0) {
        return {
            sucesso: false,
            mensagem: "Carrinho vazio"
        };
    }

    const total = produtos.reduce((soma, produto) => {
        return soma + produto.preco * produto.quantidade;
    }, 0);

    if (total <= 0) {
        return {
            sucesso: false,
            mensagem: "Valor do pedido inválido"
        };
    }

    return {
        sucesso: true,
        total: total,
        quantidadeItens: produtos.length
    };
}

function verificarEstoque(produto, quantidade) {
    if (!produto) {
        return false;
    }

    if (quantidade <= 0) {
        return false;
    }

    if (produto.estoque === 0) {
        return false;
    }

    if (quantidade > produto.estoque) {
        return false;
    }

    return true;
}

function classificarCliente(compras, valorTotal) {
    if (compras >= 20 && valorTotal >= 5000) {
        return "VIP";
    }

    if (compras >= 10 || valorTotal >= 2500) {
        return "PREMIUM";
    }

    if (compras >= 3) {
        return "REGULAR";
    }

    return "NOVO";
}

module.exports = {
    calcularFrete,
    podeComprar,
    calcularDesconto,
    validarProduto,
    buscarProdutos,
    finalizarPedido,
    verificarEstoque,
    classificarCliente
};