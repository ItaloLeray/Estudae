const produtos = [
    {
        id: 1,
        nome: "Caderno Universitário",
        categoria: "Cadernos",
        preco: 24.90,
        imagem: "../imagens/produtos/caderno.JPG",
        descricao: "Caderno universitário ideal para organizar suas anotações, atividades e ideias durante os estudos."
    },
    {
        id: 2,
        nome: "Marca-texto Pastel",
        categoria: "Escrita",
        preco: 12.90,
        imagem: "../imagens/produtos/marca.JPG",
        descricao: "Marca-textos em tons pastel para destacar informações importantes e deixar seus estudos mais organizados."
    },
    {
        id: 3,
        nome: "Kit de Canetas",
        categoria: "Escrita",
        preco: 19.90,
        imagem: "../imagens/produtos/canetas.JPG",
        descricao: "Kit de canetas para escrever, fazer anotações e soltar a criatividade no dia a dia."
    },
    {
        id: 4,
        nome: "Kit de Papelaria",
        categoria: "Acessórios",
        preco: 34.90,
        imagem: "../imagens/produtos/lapis.JPG",
        descricao: "Um kit de papelaria para acompanhar sua rotina de estudos e ajudar a manter tudo em ordem."
    }
];

const paginaProduto = document.querySelector("[data-produto-id]");
const idProduto = Number(paginaProduto.dataset.produtoId);
const produto = produtos.find(item => item.id === idProduto);

if (produto) {
    document.title = produto.nome + " | Estudaê";
    document.querySelector("#produto-categoria").textContent = produto.categoria;
    document.querySelector("#produto-nome").textContent = produto.nome;
    document.querySelector("#produto-preco").textContent = formatarPreco(produto.preco);
    document.querySelector("#produto-descricao").textContent = produto.descricao;
    document.querySelector("#produto-imagem").src = produto.imagem;
    document.querySelector("#produto-imagem").alt = produto.nome;

    document.querySelector("#adicionar-carrinho").addEventListener("click", function () {
        const quantidade = Number(document.querySelector("#quantidade").value);

        if (quantidade < 1 || !Number.isInteger(quantidade)) {
            alert("Escolha uma quantidade válida.");
            return;
        }

        adicionarAoCarrinho(produto, quantidade);
        alert("Produto adicionado ao carrinho!");
    });
} else {
    paginaProduto.innerHTML = "<h2>Produto não encontrado.</h2><a href='../index.html'>Voltar para a Home</a>";
}