function exibirCarrinho() {
    const carrinho = obterCarrinho();
    const lista = document.querySelector("#lista-carrinho");
    const totalElemento = document.querySelector("#valor-total");
    const resumo = document.querySelector("#resumo-carrinho");

    lista.innerHTML = "";

    if (carrinho.length === 0) {
        lista.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
        totalElemento.textContent = formatarPreco(0);
        resumo.style.display = "none";
        return;
    }

    resumo.style.display = "block";

    let total = 0;

    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;

        const produto = document.createElement("article");
        produto.className = "item-carrinho";

        produto.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <div class="item-dados">
                <h3>${item.nome}</h3>
                <p>${formatarPreco(item.preco)} cada</p>
                <div class="controles-quantidade">
                    <button class="diminuir" data-id="${item.id}">−</button>
                    <span>${item.quantidade}</span>
                    <button class="aumentar" data-id="${item.id}">+</button>
                </div>
            </div>
            <div class="item-final">
                <strong>${formatarPreco(subtotal)}</strong>
                <button class="remover-item" data-id="${item.id}">Remover</button>
            </div>
        `;

        lista.appendChild(produto);
    });

    totalElemento.textContent = formatarPreco(total);

    document.querySelectorAll(".diminuir").forEach(botao => {
        botao.addEventListener("click", function () {
            alterarQuantidade(Number(this.dataset.id), -1);
        });
    });

    document.querySelectorAll(".aumentar").forEach(botao => {
        botao.addEventListener("click", function () {
            alterarQuantidade(Number(this.dataset.id), 1);
        });
    });

    document.querySelectorAll(".remover-item").forEach(botao => {
        botao.addEventListener("click", function () {
            removerProduto(Number(this.dataset.id));
        });
    });
}

function alterarQuantidade(id, alteracao) {
    const carrinho = obterCarrinho();
    const item = carrinho.find(produto => produto.id === id);

    if (!item) return;

    item.quantidade += alteracao;

    if (item.quantidade <= 0) {
        salvarCarrinho(carrinho.filter(produto => produto.id !== id));
    } else {
        salvarCarrinho(carrinho);
    }

    exibirCarrinho();
}

function removerProduto(id) {
    const carrinho = obterCarrinho().filter(item => item.id !== id);
    salvarCarrinho(carrinho);
    exibirCarrinho();
}

document.querySelector("#limpar-carrinho").addEventListener("click", function () {
    salvarCarrinho([]);
    exibirCarrinho();
});

exibirCarrinho();