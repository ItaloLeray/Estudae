const usuarioLogadoAdmin = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuarioLogadoAdmin || usuarioLogadoAdmin.tipo !== "admin") {
    window.location.replace("login.html");
} else {
    const formularioProduto = document.querySelector("#form-produto");
    const listaProdutosAdmin = document.querySelector("#lista-produtos-admin");
    const listaUsuariosAdmin = document.querySelector("#lista-usuarios-admin");
    const tituloFormulario = document.querySelector("#titulo-formulario");
    const botaoSalvar = document.querySelector("#botao-salvar");
    const botaoCancelar = document.querySelector("#cancelar-edicao");
    const mensagemVazia = document.querySelector("#mensagem-vazia");
    const mensagemUsuariosVazia = document.querySelector("#mensagem-usuarios-vazia");
    const tabelaProdutos = document.querySelector("#tabela-produtos");
    const tabelaUsuarios = document.querySelector("#tabela-usuarios");
    const formularioUsuario = document.querySelector("#form-usuario");
    const areaEdicaoUsuario = document.querySelector("#area-edicao-usuario");
    
    function listarProdutosAdmin() {
        const produtos = obterProdutosAdm();
        listaProdutosAdmin.innerHTML = "";
    
        mensagemVazia.style.display = produtos.length === 0 ? "block" : "none";
        tabelaProdutos.style.display = produtos.length === 0 ? "none" : "table";
    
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
            listaProdutosAdmin.appendChild(linha);
        });
    
        document.querySelectorAll(".botao-editar").forEach(botao => {
            botao.addEventListener("click", function () {
                editarProduto(Number(this.dataset.id));
            });
        });
    
        document.querySelectorAll(".botao-excluir").forEach(botao => {
            botao.addEventListener("click", function () {
                excluirProduto(Number(this.dataset.id));
            });
        });
    }
    
    function listarUsuariosAdmin() {
        const usuarios = obterUsuarios();
        listaUsuariosAdmin.innerHTML = "";
    
        mensagemUsuariosVazia.style.display = usuarios.length === 0 ? "block" : "none";
        tabelaUsuarios.style.display = usuarios.length === 0 ? "none" : "table";
    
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
            listaUsuariosAdmin.appendChild(linha);
        });
    
        listaUsuariosAdmin.querySelectorAll(".botao-editar").forEach(botao => {
            botao.addEventListener("click", function () {
                editarUsuario(Number(this.dataset.id));
            });
        });
    
        listaUsuariosAdmin.querySelectorAll(".botao-excluir").forEach(botao => {
            botao.addEventListener("click", function () {
                excluirUsuario(Number(this.dataset.id));
            });
        });
    }
    
    function editarProduto(id) {
        const produto = obterProdutosAdm().find(item => item.id === id);
    
        if (!produto) return;
    
        document.querySelector("#produto-id").value = produto.id;
        document.querySelector("#nome").value = produto.nome;
        document.querySelector("#categoria").value = produto.categoria;
        document.querySelector("#preco").value = produto.preco;
    
        tituloFormulario.textContent = "Editar produto";
        botaoSalvar.textContent = "Salvar alterações";
        botaoCancelar.hidden = false;
    
        window.scrollTo(0, 0);
    }
    
    function excluirProduto(id) {
        const produtos = obterProdutosAdm().filter(produto => produto.id !== id);
    
        salvarProdutosAdm(produtos);
    
        if (Number(document.querySelector("#produto-id").value) === id) {
            limparFormulario();
        }
    
        listarProdutosAdmin();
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
    
        const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
    
        if (usuarioLogado && usuarioLogado.id === id) {
            localStorage.removeItem("usuarioLogado");
        }
    
        if (Number(document.querySelector("#usuario-id").value) === id) {
            limparFormularioUsuario();
        }
    
        listarUsuariosAdmin();
    }
    
    function limparFormulario() {
        formularioProduto.reset();
        document.querySelector("#produto-id").value = "";
        tituloFormulario.textContent = "Cadastrar produto";
        botaoSalvar.textContent = "Cadastrar produto";
        botaoCancelar.hidden = true;
    }
    
    function limparFormularioUsuario() {
        formularioUsuario.reset();
        document.querySelector("#usuario-id").value = "";
        areaEdicaoUsuario.hidden = true;
    }
    
    formularioProduto.addEventListener("submit", function (evento) {
        evento.preventDefault();
    
        const produtos = obterProdutosAdm();
        const idAtual = document.querySelector("#produto-id").value;
        const todosProdutos = obterTodosProdutos();
    
        const dadosProduto = {
            id: idAtual ? Number(idAtual) : Math.max(4, ...todosProdutos.map(item => item.id)) + 1,
            nome: document.querySelector("#nome").value.trim(),
            categoria: document.querySelector("#categoria").value.trim(),
            preco: Number(document.querySelector("#preco").value),
            imagem: "",
            descricao: ""
        };
    
        if (!dadosProduto.nome || !dadosProduto.categoria || dadosProduto.preco <= 0) {
            alert("Preencha todos os campos corretamente.");
            return;
        }
    
        if (idAtual) {
            const indice = produtos.findIndex(item => item.id === Number(idAtual));
    
            if (indice !== -1) {
                produtos[indice] = {
                    ...produtos[indice],
                    ...dadosProduto
                };
            }
        } else {
            produtos.push(dadosProduto);
        }
    
        salvarProdutosAdm(produtos);
        limparFormulario();
        listarProdutosAdmin();
    
        alert(idAtual ? "Produto atualizado!" : "Produto cadastrado!");
    });
    
    formularioUsuario.addEventListener("submit", function (evento) {
        evento.preventDefault();
    
        const id = Number(document.querySelector("#usuario-id").value);
        const nome = document.querySelector("#usuario-nome").value.trim();
        const email = document.querySelector("#usuario-email").value.trim().toLowerCase();
        const senha = document.querySelector("#usuario-senha").value;
        const usuarios = obterUsuarios();
        const indice = usuarios.findIndex(usuario => usuario.id === id);
    
        if (indice === -1) return;
    
        const emailExiste = usuarios.some(usuario => usuario.email === email && usuario.id !== id);
    
        if (emailExiste) {
            alert("Este e-mail já está sendo usado por outro usuário.");
            return;
        }
    
        usuarios[indice].nome = nome;
        usuarios[indice].email = email;
    
        if (senha) {
            usuarios[indice].senha = senha;
        }
    
        salvarUsuarios(usuarios);
    
        const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
    
        if (usuarioLogado && usuarioLogado.id === id) {
            usuarioLogado.nome = nome;
            usuarioLogado.email = email;
            localStorage.setItem("usuarioLogado", JSON.stringify(usuarioLogado));
        }
    
        limparFormularioUsuario();
        listarUsuariosAdmin();
        alert("Usuário atualizado!");
    });
    
    botaoCancelar.addEventListener("click", limparFormulario);
    document.querySelector("#cancelar-edicao-usuario").addEventListener("click", limparFormularioUsuario);
    
    listarProdutosAdmin();
    listarUsuariosAdmin();
    
}
