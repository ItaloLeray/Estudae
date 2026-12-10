function exibirCarrinho() {
    const carrinho = obterCarrinho();
    const lista = document.querySelector("#lista-carrinho");
    const resumo = document.querySelector("#resumo-carrinho");
    const totalElemento = document.querySelector("#valor-total");

    lista.innerHTML = "";
    let total = 0;
    let quantidadeTotal = 0;

    if (carrinho.length === 0) {
        lista.textContent = "Seu carrinho está vazio.";
        totalElemento.textContent = formatarPreco(0);
        document.querySelector("#quantidade-total").textContent = 0;
        resumo.style.display = "block";
        return;
    }

    resumo.style.display = "block";

    carrinho.forEach(function(item) {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;
        quantidadeTotal += item.quantidade;

        const produto = document.createElement("article");
        produto.className = "item-carrinho";

        const imagem = document.createElement("img");
        imagem.src = item.imagem;
        imagem.alt = item.nome;
        imagem.onerror = function() {
            imagem.alt = "Imagem indisponível";
        };

        const dados = document.createElement("div");
        dados.className = "item-dados";

        const nome = document.createElement("h3");
        nome.textContent = item.nome;

        const preco = document.createElement("p");
        preco.textContent = formatarPreco(item.preco) + " cada";

        const quantidade = document.createElement("div");
        quantidade.className = "controles-quantidade";

        const diminuir = document.createElement("button");
        diminuir.textContent = "-";
        diminuir.type = "button";
        diminuir.disabled = item.quantidade <= 1;
        diminuir.addEventListener("click", function() {
            alterarQuantidade(item.id, -1);
        });

        const numeroQuantidade = document.createElement("span");
        numeroQuantidade.textContent = item.quantidade;

        const aumentar = document.createElement("button");
        aumentar.textContent = "+";
        aumentar.type = "button";
        aumentar.addEventListener("click", function() {
            alterarQuantidade(item.id, 1);
        });

        quantidade.appendChild(diminuir);
        quantidade.appendChild(numeroQuantidade);
        quantidade.appendChild(aumentar);

        const final = document.createElement("div");
        final.className = "item-final";

        const valor = document.createElement("strong");
        valor.textContent = formatarPreco(subtotal);

        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.className = "remover-item";
        botaoRemover.addEventListener("click", function() {
            removerProduto(item.id);
        });

        dados.appendChild(nome);
        dados.appendChild(preco);
        dados.appendChild(quantidade);
        final.appendChild(valor);
        final.appendChild(botaoRemover);
        produto.appendChild(imagem);
        produto.appendChild(dados);
        produto.appendChild(final);
        lista.appendChild(produto);
    });

    totalElemento.textContent = formatarPreco(total);
    document.querySelector("#quantidade-total").textContent = quantidadeTotal;
}

function alterarQuantidade(id, alteracao) {
    const carrinho = obterCarrinho();

    carrinho.forEach(function(item) {
        if (item.id === id) {
            item.quantidade += alteracao;
        }
    });

    salvarCarrinho(carrinho);
    exibirCarrinho();
}

function removerProduto(id) {
    const carrinho = obterCarrinho().filter(function(item) {
        return item.id !== id;
    });

    salvarCarrinho(carrinho);
    exibirCarrinho();
}

document.querySelector("#limpar-carrinho").addEventListener("click", function() {
    salvarCarrinho([]);
    exibirCarrinho();
});

exibirCarrinho();
