const formularioCadastro = document.querySelector("#cadastro-form");

if (formularioCadastro) {
    formularioCadastro.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim().toLowerCase();
        const senha = document.querySelector("#senha").value;
        const mensagem = document.querySelector("#mensagem-cadastro");
        const usuarios = obterUsuarios();

        const emailExiste = usuarios.some(function(usuario) {
            return usuario.email === email;
        });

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
    formularioLogin.addEventListener("submit", function(evento) {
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

        const usuario = obterUsuarios().find(function(item) {
            return item.email === email;
        });

        if (!usuario || usuario.senha !== senha) {
            mensagem.textContent = "E-mail não cadastrado ou senha incorreta.";
            return;
        }

        localStorage.setItem("usuarioLogado", JSON.stringify({
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            tipo: "usuario"
        }));

        window.location.href = "../index.html";
    });
}
