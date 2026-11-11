document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Carrega os dados, cria usuário automático se vazio e renderiza foto/inicial
    function carregarDados() {
        let dadosUsuario = localStorage.getItem('usuarioCadastrado');

        // Cria perfil automático se o LocalStorage estiver limpo, evitando alertas de bloqueio
        if (!dadosUsuario) {
            const usuarioPadrao = {
                nome: "Usuário Teste",
                email: "teste@email.com",
                senha: "123",
                foto: ""
            };
            localStorage.setItem('usuarioCadastrado', JSON.stringify(usuarioPadrao));
            dadosUsuario = localStorage.getItem('usuarioCadastrado');
        }

        const usuario = JSON.parse(dadosUsuario);

        // Alimenta os campos de texto estruturais da página
        document.getElementById('perfilNome').textContent = usuario.nome;
        document.getElementById('perfilEmail').textContent = usuario.email;
        document.getElementById('inputNome').value = usuario.nome;
        document.getElementById('inputEmail').value = usuario.email;

        const elTextoAvatar = document.getElementById('avatarGrande');
        const elImagemAvatar = document.getElementById('avatarImagem');

        // Verifica se há foto em string Base64 salva
        if (usuario.foto) {
            elImagemAvatar.src = usuario.foto;
            elImagemAvatar.style.display = 'block';
            elTextoAvatar.style.display = 'none';
        } else {
            // Se não houver, mostra apenas a inicial do nome
            elTextoAvatar.textContent = usuario.nome.charAt(0);
            elTextoAvatar.style.display = 'flex';
            elImagemAvatar.style.display = 'none';
        }
    }

    carregarDados();

    // 2. Dispara a aba de seleção de arquivos ao clicar na foto de perfil
    document.getElementById('areaAvatar').addEventListener('click', function() {
        document.getElementById('inputFoto').click();
    });

    // 3. Processa a foto selecionada, transforma em Base64 e salva instantaneamente
    document.getElementById('inputFoto').addEventListener('change', function(event) {
        const arquivo = event.target.files[0]; 

        if (arquivo) {
            const leitor = new FileReader();

            leitor.onload = function(e) {
                const imagemBase64 = e.target.result;
                const dadosAtuais = JSON.parse(localStorage.getItem('usuarioCadastrado'));

                // Atualiza o objeto preservando os outros dados
                dadosAtuais.foto = imagemBase64;
                localStorage.setItem('usuarioCadastrado', JSON.stringify(dadosAtuais));

                // Recarrega o layout com a nova imagem na tela
                carregarDados();
            };

            leitor.readAsDataURL(arquivo);
        }
    });

    // 4. Salva as edições manuais feitas nos inputs textuais
    document.getElementById('formEditarPerfil').addEventListener('submit', function(event) {
        event.preventDefault();

        const novoNome = document.getElementById('inputNome').value.trim();
        const novoEmail = document.getElementById('inputEmail').value.trim();
        const dadosAtuais = JSON.parse(localStorage.getItem('usuarioCadastrado'));

        const usuarioAtualizado = {
            nome: novoNome,
            email: novoEmail,
            senha: dadosAtuais.senha,
            foto: dadosAtuais.foto // Preserva a foto escolhida no passo anterior
        };

        localStorage.setItem('usuarioCadastrado', JSON.stringify(usuarioAtualizado));
        carregarDados();
        alert("Alterações salvas com sucesso!");
    });

    // 5. Botões de ação do rodapé
    document.getElementById('btnVoltar').addEventListener('click', function() {
        window.location.href = "index.html"; 
    });

    document.getElementById('btnSair').addEventListener('click', function() {
        if(confirm("Deseja mesmo encerrar sua sessão?")) {
            localStorage.removeItem('usuarioCadastrado');
            window.location.href = "cadastro.html";
        }
    });
});
