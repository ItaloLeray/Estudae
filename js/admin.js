const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuarioLogado || usuarioLogado.tipo !== "admin") {
    window.location.replace("login.html");
} else {
    const formularioProduto = document.querySelector("#form-produto");
    const formularioUsuario = document.querySelector("#form-usuario");
    const listaProdutos = document.querySelector("#lista-produtos-admin");
    const listaUsuarios = document.querySelector("#lista-usuarios-admin");
    const areaEdicaoUsuario = document.querySelector("#area-edicao-usuario");

    function mostrarProdutos() {
        const produtos = obterProdutosAdm();

        listaProdutos.innerHTML = "";
        document.querySelector("#mensagem-vazia").style.display = produtos.length ? "none" : "block";
        document.querySelector("#tabela-produtos").style.display = produtos.length ? "table" : "none";

        produtos.forEach(produto => {
            const linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${produto.id}</td>
                <td></td>
                <td></td>
                <td>${formatarPreco(produto.preco)}</td>
                <td>
                    <button class="botao-editar" data-id="${produto.id}">Editar</button>
                    <button class="botao-excluir" data-id="${produto.id}">Excluir</button>
                </td>
            `;

            linha.children[1].textContent = produto.nome;
            linha.children[2].textContent = produto.categoria;
            listaProdutos.appendChild(linha);
        });
    }

    function mostrarUsuarios() {
        const usuarios = obterUsuarios();

        listaUsuarios.innerHTML = "";
        document.querySelector("#mensagem-usuarios-vazia").style.display = usuarios.length ? "none" : "block";
        document.querySelector("#tabela-usuarios").style.display = usuarios.length ? "table" : "none";

        usuarios.forEach(usuario => {
            const linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${usuario.id}</td>
                <td></td>
                <td></td>
                <td>
                    <button class="botao-editar" data-id="${usuario.id}">Editar</button>
                    <button class="botao-excluir" data-id="${usuario.id}">Excluir</button>
                </td>
            `;

            linha.children[1].textContent = usuario.nome;
            linha.children[2].textContent = usuario.email;
            listaUsuarios.appendChild(linha);
        });
    }

    function limparFormularioProduto() {
        formularioProduto.reset();
        document.querySelector("#produto-id").value = "";
        document.querySelector("#titulo-formulario").textContent = "Cadastrar produto";
        document.querySelector("#botao-salvar").textContent = "Cadastrar produto";
        document.querySelector("#cancelar-edicao").hidden = true;
    }

    function limparFormularioUsuario() {
        formularioUsuario.reset();
        document.querySelector("#usuario-id").value = "";
        areaEdicaoUsuario.hidden = true;
    }

    function editarProduto(id) {
        const produto = obterProdutosAdm().find(item => item.id === id);

        if (!produto) return;

        document.querySelector("#produto-id").value = produto.id;
        document.querySelector("#nome").value = produto.nome;
        document.querySelector("#categoria").value = produto.categoria;
        document.querySelector("#preco").value = produto.preco;
        document.querySelector("#titulo-formulario").textContent = "Editar produto";
        document.querySelector("#botao-salvar").textContent = "Salvar alterações";
        document.querySelector("#cancelar-edicao").hidden = false;

        window.scrollTo(0, 0);
    }

    function excluirProduto(id) {
        const produtos = obterProdutosAdm().filter(produto => produto.id !== id);

        salvarProdutosAdm(produtos);

        if (Number(document.querySelector("#produto-id").value) === id) {
            limparFormularioProduto();
        }

        mostrarProdutos();
    }

    function editarUsuario(id) {
        const usuario = obterUsuarios().find(item => item.id === id);

        if (!usuario) return;

        document.querySelector("#usuario-id").value = usuario.id;
        document.querySelector("#usuario-nome").value = usuario.nome;
        document.querySelector("#usuario-email").value = usuario.email;
        document.querySelector("#usuario-senha").value = "";

        areaEdicaoUsuario.hidden = false;
        window.scrollTo(0, areaEdicaoUsuario.offsetTop);
    }

    function excluirUsuario(id) {
        const usuarios = obterUsuarios().filter(usuario => usuario.id !== id);

        salvarUsuarios(usuarios);

        const usuarioAtual = JSON.parse(localStorage.getItem("usuarioLogado"));

        if (usuarioAtual && usuarioAtual.id === id) {
            localStorage.removeItem("usuarioLogado");
        }

        if (Number(document.querySelector("#usuario-id").value) === id) {
            limparFormularioUsuario();
        }

        mostrarUsuarios();
    }

    formularioProduto.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const produtos = obterProdutosAdm();
        const id = document.querySelector("#produto-id").value;
        const nome = document.querySelector("#nome").value.trim();
        const categoria = document.querySelector("#categoria").value.trim();
        const preco = Number(document.querySelector("#preco").value);

        if (!nome || !categoria || preco <= 0) {
            alert("Preencha todos os campos corretamente.");
            return;
        }

        if (id) {
            const produto = produtos.find(item => item.id === Number(id));

            if (produto) {
                produto.nome = nome;
                produto.categoria = categoria;
                produto.preco = preco;
            }
        } else {
            const todosProdutos = obterTodosProdutos();
            const novoId = Math.max(4, ...todosProdutos.map(item => item.id)) + 1;

            produtos.push({
                id: novoId,
                nome: nome,
                categoria: categoria,
                preco: preco,
                imagem: "",
                descricao: ""
            });
        }

        salvarProdutosAdm(produtos);
        limparFormularioProduto();
        mostrarProdutos();

        alert(id ? "Produto atualizado!" : "Produto cadastrado!");
    });

    formularioUsuario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const id = Number(document.querySelector("#usuario-id").value);
        const nome = document.querySelector("#usuario-nome").value.trim();
        const email = document.querySelector("#usuario-email").value.trim().toLowerCase();
        const senha = document.querySelector("#usuario-senha").value;
        const usuarios = obterUsuarios();
        const usuario = usuarios.find(item => item.id === id);

        if (!usuario) return;

        const emailExiste = usuarios.some(item =>
            item.email.toLowerCase() === email && item.id !== id
        );

        if (emailExiste) {
            alert("Este e-mail já está sendo usado por outro usuário.");
            return;
        }

        usuario.nome = nome;
        usuario.email = email;

        if (senha) {
            usuario.senha = senha;
        }

        salvarUsuarios(usuarios);

        const usuarioAtual = JSON.parse(localStorage.getItem("usuarioLogado"));

        if (usuarioAtual && usuarioAtual.id === id) {
            usuarioAtual.nome = nome;
            usuarioAtual.email = email;
            localStorage.setItem("usuarioLogado", JSON.stringify(usuarioAtual));
        }

        limparFormularioUsuario();
        mostrarUsuarios();
        alert("Usuário atualizado!");
    });

    listaProdutos.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button");

        if (!botao) return;

        const id = Number(botao.dataset.id);

        if (botao.classList.contains("botao-editar")) {
            editarProduto(id);
        }

        if (botao.classList.contains("botao-excluir")) {
            excluirProduto(id);
        }
    });

    listaUsuarios.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button");

        if (!botao) return;

        const id = Number(botao.dataset.id);

        if (botao.classList.contains("botao-editar")) {
            editarUsuario(id);
        }

        if (botao.classList.contains("botao-excluir")) {
            excluirUsuario(id);
        }
    });

    document.querySelector("#cancelar-edicao").addEventListener("click", limparFormularioProduto);
    document.querySelector("#cancelar-edicao-usuario").addEventListener("click", limparFormularioUsuario);

    mostrarProdutos();
    mostrarUsuarios();
}
