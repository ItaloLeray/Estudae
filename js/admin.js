const formularioProduto = document.querySelector("#form-produto");
const listaProdutos = document.querySelector("#lista-produtos");
const listaUsuarios = document.querySelector("#lista-usuarios");

function carregarProdutosAdmin() {
    const produtos = obterProdutos();
    listaProdutos.innerHTML = "";

    produtos.forEach(produto => {
        const linha = document.createElement("tr");

        const nome = document.createElement("td");
        nome.textContent = produto.nome;

        const categoria = document.createElement("td");
        categoria.textContent = produto.categoria;

        const preco = document.createElement("td");
        preco.textContent = formatarPreco(produto.preco);

        const acao = document.createElement("td");
        const botao = document.createElement("button");
        botao.textContent = "Excluir";
        botao.addEventListener("click", function () {
            excluirProduto(produto.id);
        });

        acao.appendChild(botao);
        linha.append(nome, categoria, preco, acao);
        listaProdutos.appendChild(linha);
    });
}

function carregarUsuariosAdmin() {
    const usuarios = obterUsuarios();
    listaUsuarios.innerHTML = "";

    if (usuarios.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");
        celula.colSpan = 3;
        celula.textContent = "Nenhum usuário cadastrado.";
        linha.appendChild(celula);
        listaUsuarios.appendChild(linha);
        return;
    }

    usuarios.forEach(usuario => {
        const linha = document.createElement("tr");

        const nome = document.createElement("td");
        nome.textContent = usuario.nome;

        const email = document.createElement("td");
        email.textContent = usuario.email;

        const acao = document.createElement("td");
        const botao = document.createElement("button");
        botao.textContent = "Excluir";
        botao.addEventListener("click", function () {
            excluirUsuario(usuario.id);
        });

        acao.appendChild(botao);
        linha.append(nome, email, acao);
        listaUsuarios.appendChild(linha);
    });
}

function excluirProduto(id) {
    const confirmar = confirm("Deseja realmente excluir este produto?");

    if (!confirmar) {
        return;
    }

    const produtos = obterProdutos().filter(produto => produto.id !== id);
    salvarProdutos(produtos);
    carregarProdutosAdmin();
}

function excluirUsuario(id) {
    const confirmar = confirm("Deseja realmente excluir este usuário?");

    if (!confirmar) {
        return;
    }

    const usuarios = obterUsuarios().filter(usuario => usuario.id !== id);
    salvarUsuarios(usuarios);
    carregarUsuariosAdmin();
}

formularioProduto.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.querySelector("#nome-produto").value.trim();
    const categoria = document.querySelector("#categoria-produto").value.trim();
    const preco = Number(document.querySelector("#preco-produto").value);
    const imagem = document.querySelector("#imagem-produto").value.trim();
    const descricao = document.querySelector("#descricao-produto").value.trim();

    if (!nome || !categoria || !imagem || !descricao || preco <= 0) {
        document.querySelector("#mensagem-produto").textContent = "Preencha todos os campos corretamente.";
        return;
    }

    const produtos = obterProdutos();
    const novoId = produtos.length ? Math.max(...produtos.map(produto => produto.id)) + 1 : 1;

    produtos.push({
        id: novoId,
        nome: nome,
        categoria: categoria,
        preco: preco,
        imagem: imagem,
        descricao: descricao
    });

    salvarProdutos(produtos);
    formularioProduto.reset();
    document.querySelector("#mensagem-produto").textContent = "Produto cadastrado com sucesso!";
    carregarProdutosAdmin();
});

carregarProdutosAdmin();
carregarUsuariosAdmin();