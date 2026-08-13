const {usuarioPodeAcessar, produtoNoCarrinho, criarUsuario} = require('./funcoes');

test('Usuario ativo com email valido deve poder acessar', () => {
    const usuario = {
        email: 'john.doe@example.com',
        ativo: true
    };

    const resultado = usuarioPodeAcessar(usuario);
    expect(resultado).toBeTruthy();
    //expect(usuariopodeAcessar(usuario)).toBe(true);
})

test('Usuario inativo com email valido nao deve poder acessar', () => {
    const usuario = {
        email: 'john.doe@example.com',
        ativo: false
    };

    const resultado = usuarioPodeAcessar(usuario);
    expect(resultado).toBeFalsy();
    //expect(usuariopodeAcessar(usuario)).toBe(false);
})

test('Usuario ativo com email invalido nao deve poder acessar', () => {
    const usuario = {
        email: 'joao',
        ativo: true
    };

    const resultado = usuarioPodeAcessar(usuario);
    expect(resultado).toBeFalsy();
    //expect(usuariopodeAcessar(usuario)).toBe(false);
})

test('Adicionar produto ao carrinho', () => {
    const carrinho = [];
    const resultado = produtoNoCarrinho(carrinho, 'Abacaxi');

    // verifica se o item esta dentro da lista
    expect(carrinho).toContain('Abacaxi');
});

test('Criar usuario menor de idade', () => {
    const resultado = criarUsuario('João', 'joao@example.com', 15);
    expect(resultado).toEqual({
        nome: 'João',
        email: 'joao@example.com',
        idade: 15,
        permissao: false
    });
});

test('Criar usuario maior de idade', () => {
    const usuario = criarUsuario('Maria', 'maria@example.com', 20);
    expect(usuario).toEqual({
        nome: 'Maria',
        email: 'maria@example.com',
        idade: 20,
        permissao: true
    });
}); 