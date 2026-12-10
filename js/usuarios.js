const formularioCadastro = document.querySelector("#cadastro-form");

if (formularioCadastro) {
    formularioCadastro.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim().toLowerCase();
        const senha = document.querySelector("#senha").value;
        const confirmarSenha = document.querySelector("#confirmar-senha").value;
        const mensagem = document.querySelector("#mensagem-cadastro");

        if (senha !== confirmarSenha) {
            mensagem.textContent = "As senhas não coincidem.";
            return;
        }

        const usuarios = obterUsuarios();
        const emailExiste = usuarios.some(usuario => usuario.email === email);

        if (emailExiste) {
            mensagem.textContent = "Este e-mail já está cadastrado.";
            return;
        }

        usuarios.push({
            id: Date.now(),
            nome: nome,
            email: email,
            senha: senha
        });

        salvarUsuarios(usuarios);
        formularioCadastro.reset();
        mensagem.textContent = "Cadastro realizado com sucesso!";
    });
}

const formularioLogin = document.querySelector("#login-form");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const email = document.querySelector("#login-email").value.trim().toLowerCase();
        const senha = document.querySelector("#login-senha").value;
        const mensagem = document.querySelector("#mensagem-login");
        if (email === "admin@adm" && senha === "adm123") {
            localStorage.setItem("usuarioLogado", JSON.stringify({
                id: "admin",
                nome: "Administrador",
                email: "admin@adm",
                tipo: "admin"
            }));

            window.location.href = "admin.html";
            return;
        }

        const usuarios = obterUsuarios();

        const usuarioEncontrado = usuarios.find(usuario =>
            usuario.email === email && usuario.senha === senha
        );

        if (!usuarioEncontrado) {
            mensagem.textContent = "E-mail ou senha incorretos.";
            return;
        }

        localStorage.setItem("usuarioLogado", JSON.stringify({
            id: usuarioEncontrado.id,
            nome: usuarioEncontrado.nome,
            email: usuarioEncontrado.email,
            tipo: "usuario"
        }));

        window.location.href = "../index.html";
    });
}