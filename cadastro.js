const form = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', function (e) {
    e.preventDefault(); // Evita recarregar a página

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    if (senha.length < 6) {
        mensagem.style.color = 'red';
        mensagem.textContent = 'A senha deve ter pelo menos 6 caracteres.';
        return;
    }

    // Salvando os dados no LocalStorage do navegador
    const usuario = { nome, email, senha };
    localStorage.setItem('usuarioCadastrado', JSON.stringify(usuario));

    mensagem.style.color = 'green';
    mensagem.textContent = 'Cadastro realizado com sucesso!';
    
    form.reset(); // Limpa os campos

    // Redireciona para a segunda página após 1,5 segundos (1500 milissegundos)
    setTimeout(function() {
        window.location.href = "index.html"; 
    }, 1500);
});
