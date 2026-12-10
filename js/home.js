const listaProdutos = document.querySelector("#lista-produtos");
const produtos = obterProdutos();

if (produtos.length === 0) {
    listaProdutos.textContent = "Nenhum produto cadastrado no momento.";
}

produtos.forEach(function(produto) {
    const card = document.createElement("article");
    card.className = "produto";

    const areaImagem = document.createElement("div");
    areaImagem.className = "produto-imagem";

    const imagem = document.createElement("img");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;
    imagem.onerror = function() {
        imagem.alt = "Imagem indisponível";
    };

    const informacoes = document.createElement("div");
    informacoes.className = "produto-informacoes";

    const categoria = document.createElement("span");
    categoria.className = "categoria";
    categoria.textContent = produto.categoria;

    const nome = document.createElement("h3");
    nome.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.className = "preco";
    preco.textContent = formatarPreco(produto.preco);

    const link = document.createElement("a");
    link.href = "pages/produto.html?id=" + produto.id;
    link.className = "botao-produto";
    link.textContent = "Ver produto";

    areaImagem.appendChild(imagem);
    informacoes.appendChild(categoria);
    informacoes.appendChild(nome);
    informacoes.appendChild(preco);
    informacoes.appendChild(link);
    card.appendChild(areaImagem);
    card.appendChild(informacoes);
    listaProdutos.appendChild(card);
});

const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

if (usuarioLogado) {
    const saudacao = document.createElement("p");
    saudacao.textContent = "Olá, " + usuarioLogado.nome + "!";
    document.querySelector(".apresentacao").appendChild(saudacao);

    const sair = document.createElement("a");
    sair.href = "#";
    sair.textContent = "Sair";
    sair.addEventListener("click", function(evento) {
        evento.preventDefault();
        localStorage.removeItem("usuarioLogado");
        window.location.reload();
    });

    document.querySelector(".menu").appendChild(sair);
}
