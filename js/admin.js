const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuarioLogado || usuarioLogado.tipo !== "admin") {
    window.location.replace("login.html");
} else {
    const formularioUsuario = document.querySelector("#form-usuario");
    const listaUsuarios = document.querySelector("#lista-usuarios-admin");
    const areaEdicaoUsuario = document.querySelector("#area-edicao-usuario");

    function mostrarUsuarios() {
        const usuarios = obterUsuarios();

        listaUsuarios.innerHTML = "";

        document.querySelector("#mensagem-usuarios-vazia").style.display = usuarios.length ? "none" : "block";
        document.querySelector("#tabela-usuarios").style.display = usuarios.length ? "table" : "none";

        usuarios.forEach(function(usuario) {
            const linha = document.createElement("tr");
            const colunaId = document.createElement("td");
            const colunaNome = document.createElement("td");
            const colunaEmail = document.createElement("td");
            const colunaAcoes = document.createElement("td");

            colunaId.textContent = usuario.id;
            colunaNome.textContent = usuario.nome;
            colunaEmail.textContent = usuario.email;

            const botaoEditar = document.createElement("button");
            botaoEditar.textContent = "Editar";
            botaoEditar.className = "botao-editar";

            botaoEditar.addEventListener("click", function() {
                editarUsuario(usuario.id);
            });

            const botaoExcluir = document.createElement("button");
            botaoExcluir.textContent = "Excluir";
            botaoExcluir.className = "botao-excluir";

            botaoExcluir.addEventListener("click", function() {
                excluirUsuario(usuario.id);
            });

            colunaAcoes.appendChild(botaoEditar);
            colunaAcoes.appendChild(botaoExcluir);

            linha.appendChild(colunaId);
            linha.appendChild(colunaNome);
            linha.appendChild(colunaEmail);
            linha.appendChild(colunaAcoes);

            listaUsuarios.appendChild(linha);
        });
    }

    function editarUsuario(id) {
        const usuarios = obterUsuarios();
        const usuario = usuarios.find(function(item) {
            return item.id === id;
        });

        if (!usuario) {
            return;
        }

        document.querySelector("#usuario-id").value = usuario.id;
        document.querySelector("#usuario-nome").value = usuario.nome;
        document.querySelector("#usuario-email").value = usuario.email;

        areaEdicaoUsuario.hidden = false;
    }

    function excluirUsuario(id) {
        const usuarios = obterUsuarios();
        const novaLista = usuarios.filter(function(usuario) {
            return usuario.id !== id;
        });

        salvarUsuarios(novaLista);

        const usuarioAtual = JSON.parse(localStorage.getItem("usuarioLogado"));

        if (usuarioAtual && usuarioAtual.id === id) {
            localStorage.removeItem("usuarioLogado");
        }

        if (Number(document.querySelector("#usuario-id").value) === id) {
            limparFormulario();
        }

        mostrarUsuarios();
    }

    function limparFormulario() {
        formularioUsuario.reset();
        document.querySelector("#usuario-id").value = "";
        areaEdicaoUsuario.hidden = true;
    }

    formularioUsuario.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const id = Number(document.querySelector("#usuario-id").value);
        const nome = document.querySelector("#usuario-nome").value.trim();
        const email = document.querySelector("#usuario-email").value.trim().toLowerCase();

        const usuarios = obterUsuarios();
        const usuario = usuarios.find(function(item) {
            return item.id === id;
        });

        if (!usuario) {
            return;
        }

        const emailExiste = usuarios.some(function(item) {
            return item.email.toLowerCase() === email && item.id !== id;
        });

        if (emailExiste) {
            alert("Este e-mail já está sendo usado por outro usuário.");
            return;
        }

        usuario.nome = nome;
        usuario.email = email;


        salvarUsuarios(usuarios);

        const usuarioAtual = JSON.parse(localStorage.getItem("usuarioLogado"));

        if (usuarioAtual && usuarioAtual.id === id) {
            usuarioAtual.nome = nome;
            usuarioAtual.email = email;
            localStorage.setItem("usuarioLogado", JSON.stringify(usuarioAtual));
        }

        limparFormulario();
        mostrarUsuarios();
        alert("Usuário atualizado!");
    });

    document.querySelector("#cancelar-edicao-usuario").addEventListener("click", limparFormulario);

    document.querySelector("#sair-admin").addEventListener("click", function(evento) {
        evento.preventDefault();
        localStorage.removeItem("usuarioLogado");
        window.location.href = "login.html";
    });

    mostrarUsuarios();
}
