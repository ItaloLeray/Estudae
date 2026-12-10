const administrador = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!administrador || administrador.tipo !== "admin") {
    window.location.replace("login.html");
} else {
    const formularioProduto = document.querySelector("#form-produto");
    const listaProdutosAdmin = document.querySelector("#lista-produtos-admin");
    const campoImagem = document.querySelector("#produto-imagem");
    const previaImagem = document.querySelector("#previa-imagem");
    
    campoImagem.addEventListener("input", function() {
        previaImagem.src = "../" + campoImagem.value.trim();
        previaImagem.hidden = campoImagem.value.trim() === "";
    });
    
    previaImagem.onerror = function() {
        previaImagem.hidden = true;
    };
    
    function mostrarProdutosAdmin() {
        const produtos = obterProdutos();
        listaProdutosAdmin.innerHTML = "";
    
        document.querySelector("#mensagem-produtos-vazia").style.display = produtos.length ? "none" : "block";
    
        produtos.forEach(function(produto) {
            const linha = document.createElement("tr");
            const nome = document.createElement("td");
            const categoria = document.createElement("td");
            const preco = document.createElement("td");
            const imagem = document.createElement("td");
            const acao = document.createElement("td");
    
            nome.textContent = produto.nome;
            categoria.textContent = produto.categoria;
            preco.textContent = formatarPreco(produto.preco);
    
            const foto = document.createElement("img");
            foto.src = "../" + produto.imagem;
            foto.alt = produto.nome;
            foto.width = 55;
            foto.onerror = function() {
                foto.alt = "Imagem indisponível";
            };
    
            const botao = document.createElement("button");
            botao.textContent = "Remover";
            botao.className = "botao-excluir";
            botao.addEventListener("click", function() {
                removerProdutoCatalogo(produto.id);
            });
    
            imagem.appendChild(foto);
            acao.appendChild(botao);
            linha.appendChild(nome);
            linha.appendChild(categoria);
            linha.appendChild(preco);
            linha.appendChild(imagem);
            linha.appendChild(acao);
            listaProdutosAdmin.appendChild(linha);
        });
    }
    
    function removerProdutoCatalogo(id) {
        if (!confirm("Deseja remover este produto?")) {
            return;
        }
    
        const produtos = obterProdutos().filter(function(produto) {
            return produto.id !== id;
        });
    
        salvarProdutos(produtos);
        mostrarProdutosAdmin();
    }
    
    formularioProduto.addEventListener("submit", function(evento) {
        evento.preventDefault();
    
        const nome = document.querySelector("#produto-nome").value.trim();
        const categoria = document.querySelector("#produto-categoria").value.trim();
        const descricao = document.querySelector("#produto-descricao").value.trim();
        const preco = Number(document.querySelector("#produto-preco").value);
        const imagem = campoImagem.value.trim();
    
        if (!nome || !categoria || !descricao || !imagem || !preco || preco < 0) {
            alert("Preencha todos os campos e informe um preço válido.");
            return;
        }
    
        if (imagem.indexOf("imagens/") !== 0) {
            alert("Informe o caminho da imagem começando com imagens/.");
            return;
        }
    
        const produtos = obterProdutos();
    
        produtos.push({
            id: Date.now(),
            nome: nome,
            categoria: categoria,
            descricao: descricao,
            preco: preco,
            imagem: imagem
        });
    
        salvarProdutos(produtos);
        formularioProduto.reset();
        previaImagem.hidden = true;
        mostrarProdutosAdmin();
        alert("Produto cadastrado com sucesso!");
    });
    
    mostrarProdutosAdmin();
    
}
