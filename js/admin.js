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
            limparFormulario();
        }

        mostrarUsuarios();
    }

    function limparFormulario() {
        formularioUsuario.reset();
        document.querySelector("#usuario-id").value = "";
        areaEdicaoUsuario.hidden = true;
    }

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

        limparFormulario();
        mostrarUsuarios();
        alert("Usuário atualizado!");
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

    document.querySelector("#cancelar-edicao-usuario").addEventListener("click", limparFormulario);

    mostrarUsuarios();
}
