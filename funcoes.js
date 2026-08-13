/*


Validar um email e se o usuario esta ativo
*/
function usuarioPodeAcessar(usuario){
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(usuario.email) && usuario.ativo
}

function produtoNoCarrinho(carrinho, produto) {
    carrinho.push(produto);
    return carrinho;
}

//funcao criar usuario
// Usuario menor que idade vai ter uma flag de permissão
function criarUsuario(nome,email,idade){
    if(idade < 18){
        return {
            nome,
            email,
            idade,
            permissao: false
        }
    }else{
        return {
            nome,
            email,
            idade,
            permissao: true
        }
    }
}

module.exports = {
    usuarioPodeAcessar,
    produtoNoCarrinho,
    criarUsuario
}