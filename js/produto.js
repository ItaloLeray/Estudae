const paginaProduto = document.querySelector("[data-produto-id]");
const parametros = new URLSearchParams(window.location.search);
const idProduto = paginaProduto
    ? Number(paginaProduto.dataset.produtoId)
    : Number(parametros.get("id"));

const produto = obterProdutos().find(item => item.id === idProduto);

if (produto) {
    document.title = produto.nome + " | Estudaê";
    document.querySelector("#produto-categoria").textContent = produto.categoria;
    document.querySelector("#produto-nome").textContent = produto.nome;
    document.querySelector("#produto-preco").textContent = formatarPreco(produto.preco);
    document.querySelector("#produto-descricao").textContent = produto.descricao;

    const imagemProduto = document.querySelector("#produto-imagem");
    imagemProduto.src = produto.imagem.startsWith("http")
        ? produto.imagem
        : "../" + produto.imagem;
    imagemProduto.alt = produto.nome;

    document.querySelector("#adicionar-carrinho").addEventListener("click", function () {
        const quantidade = Number(document.querySelector("#quantidade").value);

        if (quantidade < 1 || !Number.isInteger(quantidade)) {
            alert("Escolha uma quantidade válida.");
            return;
        }

        const produtoCarrinho = {
            ...produto,
            imagem: produto.imagem.startsWith("http")
                ? produto.imagem
                : "../" + produto.imagem
        };

        adicionarAoCarrinho(produtoCarrinho, quantidade);
        alert("Produto adicionado ao carrinho!");
    });
} else {
    document.querySelector("main").innerHTML = "<h2>Produto não encontrado.</h2><a href='../index.html'>Voltar para a Home</a>";
}