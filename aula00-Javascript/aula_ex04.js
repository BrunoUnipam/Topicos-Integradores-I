//Exemplo 4

function exibirInfoProduto(produto) {
    return `- Produto: ${produto.nome}, \n- Preço: ${produto.preco}, \n- Estoque: ${produto.estoque} unidade(s)`
}

const produto1 = {
    nome: "Sabão em Pó",
    preco: 32,
    estoque: 40
}

const produto2 = {
    nome: "Gelatina",
    preco: 5,
    estoque: 35
}

console.log(exibirInfoProduto(produto1))
console.log(exibirInfoProduto(produto2))