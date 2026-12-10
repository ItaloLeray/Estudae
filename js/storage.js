function obterCarrinho() {
    return JSON.parse(localStorage.getItem("carrinho")) || [];
}

function salvarCarrinho(carrinho) {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function adicionarAoCarrinho(produto, quantidade) {
    const carrinho = obterCarrinho();
    const itemExistente = carrinho.find(item => item.id === produto.id);

    if (itemExistente) {
        itemExistente.quantidade += quantidade;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: quantidade
        });
    }

    salvarCarrinho(carrinho);
}

function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function obterProdutos() {
    let produtos = JSON.parse(localStorage.getItem("produtos"));

    if (!produtos) {
        produtos = [
            {
                id: 1,
                nome: "Caderno Universitário",
                categoria: "Cadernos",
                preco: 24.90,
                imagem: "imagens/produtos/caderno.JPG",
                descricao: "Caderno universitário ideal para organizar suas anotações, atividades e ideias durante os estudos."
            },
            {
                id: 2,
                nome: "Marca-texto Pastel",
                categoria: "Escrita",
                preco: 12.90,
                imagem: "imagens/produtos/marca.JPG",
                descricao: "Marca-textos em tons pastel para destacar informações importantes e deixar seus estudos mais organizados."
            },
            {
                id: 3,
                nome: "Kit de Canetas",
                categoria: "Escrita",
                preco: 19.90,
                imagem: "imagens/produtos/canetas.JPG",
                descricao: "Kit de canetas para escrever, fazer anotações e soltar a criatividade no dia a dia."
            },
            {
                id: 4,
                nome: "Kit de Papelaria",
                categoria: "Acessórios",
                preco: 34.90,
                imagem: "imagens/produtos/lapis.JPG",
                descricao: "Um kit de papelaria para acompanhar sua rotina de estudos e ajudar a manter tudo em ordem."
            }
        ];

        salvarProdutos(produtos);
    }

    return produtos.filter(produto => produto.id >= 1 && produto.id <= 4);
}

function salvarProdutos(produtos) {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function obterProdutosAdm() {
    return JSON.parse(localStorage.getItem("produtos-adm")) || [];
}

function salvarProdutosAdm(produtos) {
    localStorage.setItem("produtos-adm", JSON.stringify(produtos));
}

function obterTodosProdutos() {
    return obterProdutos().concat(obterProdutosAdm());
}

function obterUsuarios() {
    return JSON.parse(localStorage.getItem("usuarios")) || [];
}

function salvarUsuarios(usuarios) {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}
