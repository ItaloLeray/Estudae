const paginaProduto = document.querySelector(".pagina-produto");
const idProduto = Number(paginaProduto.getAttribute("data-produto-id"));
const produtos = obterProdutos();
const produto = produtos.find(function(item) {
    return item.id === idProduto;
});

if (produto) {
    document.querySelector("#produto-categoria").textContent = produto.categoria;
    document.querySelector("#produto-nome").textContent = produto.nome;
    document.querySelector("#produto-preco").textContent = formatarPreco(produto.preco);
    document.querySelector("#produto-descricao").textContent = produto.descricao;

    const imagem = document.querySelector("#produto-imagem");
    imagem.src = "../" + produto.imagem;
    imagem.alt = produto.nome;

    document.querySelector("#adicionar-carrinho").addEventListener("click", function() {
        const quantidade = Number(document.querySelector("#quantidade").value);

        if (quantidade < 1 || quantidade % 1 !== 0) {
            alert("Escolha uma quantidade válida.");
            return;
        }

        const produtoCarrinho = {
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: "../" + produto.imagem
        };

        adicionarAoCarrinho(produtoCarrinho, quantidade);
        alert("Produto adicionado ao carrinho!");
    });
} else {
    document.querySelector("main").innerHTML = "<h2>Produto não encontrado.</h2><a href='../index.html'>Voltar para a Home</a>";
}
