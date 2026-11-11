// ==========================================================================
// 1. BANCO DE DADOS ESTRUTURADO EM PLAYLISTS (Organização por Humor/Tema)
// ==========================================================================
const dadosPlaylistsTopo = [
    {
        titulo: "Afraid - ",
        capa: "afraid.png",
        // Playlist Temática: Ritmos urbanos e batidas eletrônicas para agitar
        faixas: [
            { titulo: "Neste Domínio", artista: "Hit Eletrônico Alternativo", arquivo: "Afraid - The Neighbourhood.mp3", capa: "https://picsum.photos" },
            { titulo: "Batida do Front", artista: "Cyber DJ", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" },
            { titulo: "Drop Neon", artista: "Vibe Tech", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" }
        ]
    },
    {
        titulo: "Sleep",
        capa: "vibes.png",
        // Playlist de Momento: Clássicos retrô instrumentais para nostalgia
        faixas: [
            { titulo: "Sintetizador de Ouro", artista: "Clássico Retrô Instrumental", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" },
            { titulo: "Anos 80 Horizon", artista: "Tape Machine", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" },
            { titulo: "Neon Drive 1984", artista: "Pixel Arcade", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" }
        ]
    },
    {
        titulo: "🔥",
        capa: "gym.jpg",
        // Playlist de Descoberta: Lançamentos acelerados e novos ritmos de verão
        faixas: [
            { titulo: "Fogo no Baile", artista: "Beats de Verão", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" },
            { titulo: "Verão Infinito", artista: "Tropix Lord", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" },
            { titulo: "Subgrave Extremo", artista: "Glow Bass", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" }
        ]
    },
    {
        titulo: "Músicas Curtidas",
        capa: "curtidas.png",
        // Playlist de Relaxamento: Músicas calmas para foco ou desacelerar
        faixas: [
            { titulo: "Mar de Estrelas", artista: "Sua coleção relaxante", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" },
            { titulo: "Chuva Digital", artista: "Lo-Fi Beats PC", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" },
            { titulo: "Foco Profundo", artista: "Ambient Soundscapes", arquivo: "https://soundhelix.com", capa: "https://picsum.photos" }
        ]
    }
];

// MUDANÇA: Adicionado caminhos corretos de 'link' e arquivos de áudio válidos para teste
const dadosLancamentosBaixo = [
    { titulo: "🌹", artista: "Internacionais", capa: "spt1.png", link: "play.html", arquivo: "https://soundhelix.com" },
    { titulo: "Pagode", artista: "Welcome to Brasil with S", capa: "pagode.png", link: "pagode.html", arquivo: "https://soundhelix.com" },
    { titulo: "Vibes", artista: "Vibe Noturna", capa: "mar2.jpg", link: "vibes.html", arquivo: "https://soundhelix.com" },
    { titulo: "2026 🤷‍♂️", artista: "As Melhores", capa: "25.jpg", link: "26.html", arquivo: "https://soundhelix.com" }
];

// ==========================================================================
// 2. SELEÇÃO DE ELEMENTOS DO DOM
// ==========================================================================
const elementoAudio = document.getElementById('audio-player');
const btnPlayPrincipal = document.getElementById('btn-play-principal');
const btnAnterior = document.getElementById('btn-anterior');
const btnProximo = document.getElementById('btn-proximo');

const barraProgressoContainer = document.getElementById('barra-progresso-clique');
const progressoAtual = document.getElementById('barra-progresso-preenchimento');
const tempoAtualTexto = document.getElementById('tempo-atual');
const tempoTotalTexto = document.getElementById('tempo-total');

const btnVolume = document.getElementById('btn-volume');
const barraVolumeContainer = document.getElementById('barra-volume-clique');
const volumeAtualPreenchimento = document.getElementById('barra-volume-preenchimento');

// Variáveis de Controle da Fila de Áudio
let filaAtualReproducao = [];
let indiceFaixaAtiva = 0;

// ==========================================================================
// 3. RENDERIZAÇÃO DOS RETÂNGULOS DO TOPO (Como Playlists Reais)
// ==========================================================================
function renderizarPlaylistsTopo() {
    const gridAtalhos = document.getElementById('grid-atalhos');
    if (!gridAtalhos) return;
    gridAtalhos.innerHTML = "";

    dadosPlaylistsTopo.forEach(playlist => {
        const card = document.createElement('div');
        card.classList.add('card-retangular');
        
        card.innerHTML = `
            <img src="${playlist.capa}" alt="${playlist.titulo}">
            <h3>${playlist.titulo}</h3>
        `;
        
        // Ao clicar na playlist, carrega toda a sequência de faixas dela na fila
        card.addEventListener('click', () => {
            filaAtualReproducao = playlist.faixas;
            indiceFaixaAtiva = 0;
            carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
        });
        
        gridAtalhos.appendChild(card);
    });
}

// ==========================================================================
// 4. RENDERIZAÇÃO DOS CARDS QUADRADOS (Lançamentos/Descobertas)
// ==========================================================================
function renderizarLancamentosBaixo() {
    const gridLancamentos = document.getElementById('grid-lancamentos');
    if (!gridLancamentos) return;
    gridLancamentos.innerHTML = "";

    dadosLancamentosBaixo.forEach((faixa, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        
        // MUDANÇA: O href agora recebe dinamicamente o link especificado na lista
        card.innerHTML = `
             <a href="${faixa.link}">
                        <img src="${faixa.capa}" alt="${faixa.titulo}">
                        <h3>${faixa.titulo}</h3>
                        <p>${faixa.artista}</p>
             </a>
        `;
        
        // Clicar em uma faixa avulsa monta uma fila automática baseada nos lançamentos
        card.addEventListener('click', () => {
            // MUDANÇA: Se não possuir arquivo de áudio (caso do pagode que muda de página), interrompe a execução do player
            if (!faixa.arquivo || faixa.arquivo === "") return;

            filaAtualReproducao = dadosLancamentosBaixo;
            indiceFaixaAtiva = index;
            carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
        });
        
        gridLancamentos.appendChild(card);
    });
}

// ==========================================================================
// 5. SISTEMA DE REPRODUÇÃO DA FILA DE ÁUDIO
// ==========================================================================
function carregarETocarFaixa(faixa) {
    if (!faixa) return;
    
    document.getElementById('player-capa').src = faixa.capa;
    document.getElementById('player-titulo').innerText = faixa.titulo;
    document.getElementById('player-artista').innerText = faixa.artista;
    
    elementoAudio.src = faixa.arquivo;
    elementoAudio.load();
    
    elementoAudio.play().then(() => {
        btnPlayPrincipal.innerHTML = '<i class="fas fa-pause"></i>';
    }).catch(erro => console.log("Aguardando clique inicial para reprodução:", erro));
}

function alternarPlayPause() {
    if (!elementoAudio.src || elementoAudio.src === "" || elementoAudio.src.includes('sua-musica.mp3')) {
        // Se nada estiver carregado, inicia tocando a primeira faixa da primeira playlist
        filaAtualReproducao = dadosPlaylistsTopo[0].faixas;
        indiceFaixaAtiva = 0;
        carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
        return;
    }

    if (elementoAudio.paused) {
        elementoAudio.play();
        btnPlayPrincipal.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        elementoAudio.pause();
        btnPlayPrincipal.innerHTML = '<i class="fas fa-play"></i>';
    }
}

// Funções para os botões Avançar (Próximo) e Voltar (Anterior)
function faixaProxima() {
    if (filaAtualReproducao.length === 0) return;
    indiceFaixaAtiva++;
    if (indiceFaixaAtiva >= filaAtualReproducao.length) {
        indiceFaixaAtiva = 0; // Dá loop se chegar no fim da playlist
    }
    carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
}

function faixaAnterior() {
    if (filaAtualReproducao.length === 0) return;
    indiceFaixaAtiva--;
    if (indiceFaixaAtiva < 0) {
        indiceFaixaAtiva = filaAtualReproducao.length - 1; // Vai para a última se voltar da primeira
    }
    carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
}

// Event Listeners dos botões de controle de mídia
if (btnPlayPrincipal) btnPlayPrincipal.addEventListener('click', alternarPlayPause);
if (btnProximo) btnProximo.addEventListener('click', faixaProxima);
if (btnAnterior) btnAnterior.addEventListener('click', faixaAnterior);

// ==========================================================================
// 6. ATUALIZAÇÃO DE CRONÔMETRO E BARRA DE PROGRESSO
// ==========================================================================
function formatarTempo(segundos) {
    if (isNaN(segundos) || segundos === Infinity) return "0:00";
    const mins = Math.floor(segundos / 60);
    const segs = Math.floor(segundos % 60);
    return `${mins}:${segs < 10 ? '0' : ''}${segs}`;
}

if (elementoAudio) {
    elementoAudio.addEventListener('timeupdate', () => {
        const tempoAtual = elementoAudio.currentTime;
        const tempoTotal = elementoAudio.duration || 0;
        
        if (tempoAtualTexto) tempoAtualTexto.innerText = formatarTempo(tempoAtual);
        if (tempoTotalTexto) tempoTotalTexto.innerText = formatarTempo(tempoTotal);
        
        if (tempoTotal > 0 && progressoAtual) {
            const porcentagemProgresso = (tempoAtual / tempoTotal) * 100;
            progressoAtual.style.width = `${porcentagemProgresso}%`;
        }
    });
}

        // Descoberta e Sequência Automática: Avança de faixa sozinho quando o som acabar
    elementoAudio.addEventListener('ended', faixaProxima);

if (barraProgressoContainer) {
    barraProgressoContainer.addEventListener('click', (evento) => {
        const larguraTotalBarra = barraProgressoContainer.clientWidth;
        const cliqueX = evento.offsetX;
        const tempoTotalMusica = elementoAudio.duration || 0;
        if (tempoTotalMusica > 0) {
            elementoAudio.currentTime = (cliqueX / larguraTotalBarra) * tempoTotalMusica;
        }
    });
}


// ==========================================================================
// 7. GERENCIADOR DE VOLUME
// ==========================================================================
if (barraVolumeContainer) {
    barraVolumeContainer.addEventListener('click', (evento) => {
        const larguraVolume = barraVolumeContainer.clientWidth;
        const cliqueX = evento.offsetX;
        
        let novoVolume = cliqueX / larguraVolume;
        if (novoVolume < 0) novoVolume = 0;
        if (novoVolume > 1) novoVolume = 1;

        elementoAudio.volume = novoVolume;
        if (volumeAtualPreenchimento) volumeAtualPreenchimento.style.width = `${novoVolume * 100}%`;

        if (btnVolume) {
            if (novoVolume === 0) {
                btnVolume.className = "fas fa-volume-mute";
            } else if (novoVolume < 0.5) {
                btnVolume.className = "fas fa-volume-down";
            } else {
                btnVolume.className = "fas fa-volume-up";
            }
        }
    });
}
let volumeMemoria = 0.5;
if (btnVolume) {
    btnVolume.addEventListener('click', () => {
        if (elementoAudio.volume > 0) {
            volumeMemoria = elementoAudio.volume;
            elementoAudio.volume = 0;
            if (volumeAtualPreenchimento) volumeAtualPreenchimento.style.width = '0%';
            btnVolume.className = "fas fa-volume-mute";
        } else {
            elementoAudio.volume = volumeMemoria;
            if (volumeAtualPreenchimento) volumeAtualPreenchimento.style.width = `${volumeMemoria * 100}%`;
            btnVolume.className = volumeMemoria > 0.5 ? "fas fa-volume-up" : "fas fa-volume-down";
        }
    });
}

// ==========================================================================
// 8. INICIALIZAÇÃO
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
if (elementoAudio) elementoAudio.volume = 0.5;
// Executa as funções de renderização na tela
renderizarPlaylistsTopo();
renderizarLancamentosBaixo();
});

// ==========================================================================
// 9. CONFIGURAÇÃO DO FAVICON DINÂMICO (Nuvem Azul e Roxa)
// ==========================================================================
function aplicarFaviconNuvem() {
    const linkFavicon = document.getElementById('favicon');
    if (!linkFavicon) return;

    // Código SVG corrigido e limpo
    const stringSVG = `
    <svg xmlns="http://w3.org" viewBox="0 0 24 24">
        <defs>
            <linearGradient id="degradeNuvem" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#00d2ff" />
                <stop offset="100%" stop-color="#9b51e0" />
            </linearGradient>
        </defs>
        <path fill="url(#degradeNuvem)" d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
    </svg>
    `.trim();

    // Injeta diretamente como SVG codificado (Abordagem moderna e mais segura)
    linkFavicon.href = `data:image/svg+xml;utf8,${encodeURIComponent(stringSVG)}`;
}

// Certifique-se de manter a chamada dentro do seu DOMContentLoaded:
document.addEventListener("DOMContentLoaded", () => {
    if (elementoAudio) elementoAudio.volume = 0.5;
    renderizarPlaylistsTopo();
    renderizarLancamentosBaixo();
    aplicarFaviconNuvem(); 
});
