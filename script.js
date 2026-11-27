// ==========================================================================
// 1. BANCO DE DADOS ESTRUTURADO EM PLAYLISTS
// ==========================================================================
const dadosPlaylistsTopo = [
  {
    titulo: "Afraid ",
    capa: "images/afraid.png",
    faixas: [
      {
        titulo: "Afraid",
        artista: "The Neighbourhood",
        arquivo: "music/Afraid - The Neighbourhood.mp3",
        capa: "images/afraid.png",
      },
    ],
  },
  {
    titulo: "Freaks",
    capa: "images/freaks.png",
    faixas: [
      {
        titulo: "Freaks",
        artista: "Surf Curse",
        arquivo: "music/Freaks.mp3",
        capa: "images/freaks.png",
      },
    ],
  },
  {
    titulo: "Swim",
    capa: "images/claseAtlantic.png",
    faixas: [
      {
        titulo: "Swim",
        artista: "Chase Atlantic",
        arquivo: "music/Chase Atlantic - Swim.mp3",
        capa: "images/claseAtlantic.png",
      },
    ],
  },
  {
    titulo: "Músicas Curtidas",
    capa: "images/curtidas.png",
    faixas: [
      {
        titulo: "Golden Brown - Slowed Dowm Version",
        artista: "The Stranglers",
        arquivo: "music/Golden Brown.mp3",
        capa: "images/brown.png",
      },
      {
        titulo: "Slow Down",
        artista: "Chase Atlantic",
        arquivo: "music/show down.mp3",
        capa: "images/spt1.png",
      },
      {
        titulo: "Hear Me Now",
        artista: "Alok, Zeeba, Bruno Martini",
        arquivo: "music/Hear me now.mp3",
        capa: "images/hear.png",
      },
    ],
  },
];

const dadosLancamentosBaixo = [
  {
    titulo: "🌹",
    artista: "Internacionais ",
    capa: "images/spt1.png",
    link: "play.html",
    arquivo: "https://soundhelix.com",
  },
  {
    titulo: "Pagode",
    artista: "(EM ANDAMENTO) Welcome to Brasil with S",
    capa: "images/pagode.png",
    link: "pagode.html",
    arquivo: "https://soundhelix.com",
  },
  {
    titulo: "Vibes",
    artista: "Vibe Noturna",
    capa: "images/mar2.jpg",
    link: "vibes.html",
    arquivo: "https://soundhelix.com",
  },
  {
    titulo: "2026 🤷‍♂️",
    artista: "(EM ANDAMENTO) As Melhores",
    capa: "images/25.jpg",
    link: "26.html",
    arquivo: "https://soundhelix.com",
  },
];

// ==========================================================================
// 2. ÍCONES SVG DO PLAYER E SELEÇÃO DO DOM
// ==========================================================================
const svgPlay = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"></path></svg>';
const svgPause = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"></path></svg>';
const svgMais = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"></path><path d="M11.75 8a.75.75 0 0 1-.75.75H8.75V11a.75.75 0 0 1-1.5 0V8.75H5a.75.75 0 0 1 0-1.5h2.25V5a.75.75 0 0 1 1.5 0v2.25H11a.75.75 0 0 1 .75.75z"></path></svg>';
const svgCheck = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm11.748-1.97a.75.75 0 0 0-1.06-1.06l-4.47 4.47-1.405-1.406a.75.75 0 1 0-1.061 1.06l2.466 2.467 5.53-5.53z"></path></svg>';
const svgSomAlto = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.139 2.139 0 0 0 0 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88z"></path><path d="M11.5 13.614a5.752 5.752 0 0 0 0-11.228v1.55a4.252 4.252 0 0 1 0 8.127v1.55z"></path></svg>';
const svgMudo = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06z"></path><path d="M10.116 1.5A.75.75 0 0 0 8.991.85l-6.925 4a3.642 3.642 0 0 0-1.33 4.967 3.639 3.639 0 0 0 1.33 1.332l6.925 4a.75.75 0 0 0 1.125-.649v-1.906a4.73 4.73 0 0 1-1.5-.694v1.3L2.817 9.852a2.141 2.141 0 0 1-.781-2.92c.187-.324.456-.594.78-.782l5.8-3.35v1.3c.45-.313.956-.55 1.5-.694V1.5z"></path></svg>';

const elementoAudio = document.getElementById("audio-player");
const btnPlayPrincipal = document.getElementById("btn-play-principal");
const btnAnterior = document.getElementById("btn-anterior");
const btnProximo = document.getElementById("btn-proximo");

const btnAleatorio = document.querySelector(".botoes-midia button[title='Aleatório']");
const btnRepetir = document.querySelector(".botoes-midia button[title='Repetir']");
const btnAdicionar = document.querySelector(".btn-adicionar");
const btnTelaCheia = document.querySelector(".controles-volume button[title='Tela cheia']");

const barraProgressoContainer = document.getElementById("barra-progresso-clique");
const progressoAtual = document.getElementById("barra-progresso-preenchimento");
const tempoAtualTexto = document.getElementById("tempo-atual");
const tempoTotalTexto = document.getElementById("tempo-total");

const btnVolume = document.getElementById("btn-volume");
const barraVolumeContainer = document.getElementById("barra-volume-clique");
const volumeAtualPreenchimento = document.getElementById("barra-volume-preenchimento");

let filaAtualReproducao = [];
let indiceFaixaAtiva = 0;
let modoAleatorio = false;
let modoRepetir = false;
let faixaCurtida = false;

// ==========================================================================
// 3. RENDERIZAÇÃO DOS RETÂNGULOS DO TOPO
// ==========================================================================
function renderizarPlaylistsTopo() {
  const gridAtalhos = document.getElementById("grid-atalhos");
  if (!gridAtalhos) return;
  gridAtalhos.innerHTML = "";

  dadosPlaylistsTopo.forEach((playlist) => {
    const card = document.createElement("div");
    card.classList.add("card-retangular");

    card.innerHTML =
      '<img src="' + playlist.capa + '" alt="' + playlist.titulo + '">' +
      '<h3>' + playlist.titulo + '</h3>';

    card.addEventListener("click", () => {
      filaAtualReproducao = playlist.faixas;
      indiceFaixaAtiva = 0;
      carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
    });

    gridAtalhos.appendChild(card);
  });
}

// ==========================================================================
// 4. RENDERIZAÇÃO DOS CARDS QUADRADOS
// ==========================================================================
function renderizarLancamentosBaixo() {
  const gridLancamentos = document.getElementById("grid-lancamentos");
  if (!gridLancamentos) return;
  gridLancamentos.innerHTML = "";

  dadosLancamentosBaixo.forEach((faixa, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML =
      '<a href="' + faixa.link + '">' +
      '<img src="' + faixa.capa + '" alt="' + faixa.titulo + '">' +
      '<h3>' + faixa.titulo + '</h3>' +
      '<p>' + faixa.artista + '</p>' +
      '</a>';

    card.addEventListener("click", () => {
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

  document.getElementById("player-capa").src = faixa.capa;
  document.getElementById("player-titulo").innerText = faixa.titulo;
  document.getElementById("player-artista").innerText = faixa.artista;

  faixaCurtida = false;
  if (btnAdicionar) {
    btnAdicionar.innerHTML = svgMais;
    btnAdicionar.style.color = "#8f9cae";
  }

  elementoAudio.src = faixa.arquivo;
  elementoAudio.load();

  elementoAudio
    .play()
    .then(() => {
      btnPlayPrincipal.innerHTML = svgPause;
    })
    .catch((erro) =>
      console.log("Aguardando clique inicial para reprodução:", erro)
    );
}

function alternarPlayPause() {
  if (
    !elementoAudio.src ||
    elementoAudio.src === "" ||
    elementoAudio.src.includes("sua-musica.mp3")
  ) {
    filaAtualReproducao = dadosPlaylistsTopo[0].faixas;
    indiceFaixaAtiva = 0;
    carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
    return;
  }

  if (elementoAudio.paused) {
    elementoAudio.play();
    btnPlayPrincipal.innerHTML = svgPause;
  } else {
    elementoAudio.pause();
    btnPlayPrincipal.innerHTML = svgPlay;
  }
}

function faixaProxima() {
  if (filaAtualReproducao.length === 0) return;

  if (modoAleatorio && filaAtualReproducao.length > 1) {
    let novoIndice;
    do {
      novoIndice = Math.floor(Math.random() * filaAtualReproducao.length);
    } while (novoIndice === indiceFaixaAtiva);
    indiceFaixaAtiva = novoIndice;
  } else {
    indiceFaixaAtiva++;
    if (indiceFaixaAtiva >= filaAtualReproducao.length) {
      indiceFaixaAtiva = 0;
    }
  }

  carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
}

function faixaAnterior() {
if (filaAtualReproducao.length === 0) return;
indiceFaixaAtiva--;
if (indiceFaixaAtiva < 0) {
indiceFaixaAtiva = filaAtualReproducao.length - 1;
}
carregarETocarFaixa(filaAtualReproducao[indiceFaixaAtiva]);
}
if (btnPlayPrincipal) btnPlayPrincipal.addEventListener("click", alternarPlayPause);
if (btnProximo) btnProximo.addEventListener("click", faixaProxima);
if (btnAnterior) btnAnterior.addEventListener("click", faixaAnterior);
// ==========================================================================
// 6. BOTÕES EXTRAS (ALEATÓRIO, REPETIR, CURTIR E TELA CHEIA)
// ==========================================================================
if (btnAleatorio) {
btnAleatorio.addEventListener("click", () => {
modoAleatorio = !modoAleatorio;
btnAleatorio.style.color = modoAleatorio ? "#00d2ff" : "#8f9cae";
});
}
if (btnRepetir) {
btnRepetir.addEventListener("click", () => {
modoRepetir = !modoRepetir;
elementoAudio.loop = modoRepetir;
btnRepetir.style.color = modoRepetir ? "#00d2ff" : "#8f9cae";
});
}
if (btnAdicionar) {
btnAdicionar.addEventListener("click", () => {
faixaCurtida = !faixaCurtida;
btnAdicionar.innerHTML = faixaCurtida ? svgCheck : svgMais;
btnAdicionar.style.color = faixaCurtida ? "#00d2ff" : "#8f9cae";
});
}
if (btnTelaCheia) {
btnTelaCheia.addEventListener("click", () => {
if (!document.fullscreenElement) {
document.documentElement.requestFullscreen().catch(() => {});
} else {
document.exitFullscreen().catch(() => {});
}
});
}
// ==========================================================================
// 7. ATUALIZAÇÃO DE CRONÔMETRO E BARRA DE PROGRESSO
// ==========================================================================
function formatarTempo(segundos) {
if (isNaN(segundos) || segundos === Infinity) return "0:00";
const mins = Math.floor(segundos / 60);
const segs = Math.floor(segundos % 60);
return mins + ":" + (segs < 10 ? "0" : "") + segs;
}
if (elementoAudio) {
elementoAudio.addEventListener("timeupdate", () => {
const tempoAtual = elementoAudio.currentTime;
const tempoTotal = elementoAudio.duration || 0;
if (tempoAtualTexto) tempoAtualTexto.innerText = formatarTempo(tempoAtual);
if (tempoTotalTexto) tempoTotalTexto.innerText = formatarTempo(tempoTotal);
if (tempoTotal > 0 && progressoAtual) {
const porcentagemProgresso = (tempoAtual / tempoTotal) * 100;
progressoAtual.style.width = porcentagemProgresso + "%";
}
});
elementoAudio.addEventListener("ended", () => {
if (!modoRepetir) {
faixaProxima();
}
});
}
if (barraProgressoContainer) {
barraProgressoContainer.addEventListener("click", (evento) => {
const larguraTotalBarra = barraProgressoContainer.clientWidth;
const cliqueX = evento.offsetX;
const tempoTotalMusica = elementoAudio.duration || 0;
if (tempoTotalMusica > 0) {
elementoAudio.currentTime = (cliqueX / larguraTotalBarra) * tempoTotalMusica;
}
});
}
// ==========================================================================
// 8. GERENCIADOR DE VOLUME
// ==========================================================================
if (barraVolumeContainer) {
barraVolumeContainer.addEventListener("click", (evento) => {
const larguraVolume = barraVolumeContainer.clientWidth;
const cliqueX = evento.offsetX;
let novoVolume = cliqueX / larguraVolume;
if (novoVolume < 0) novoVolume = 0;
if (novoVolume > 1) novoVolume = 1;
elementoAudio.volume = novoVolume;
if (volumeAtualPreenchimento) {
volumeAtualPreenchimento.style.width = (novoVolume * 100) + "%";
}
if (btnVolume) {
btnVolume.innerHTML = novoVolume === 0 ? svgMudo : svgSomAlto;
}
});
}
let volumeMemoria = 0.5;
if (btnVolume) {
btnVolume.addEventListener("click", () => {
if (elementoAudio.volume > 0) {
volumeMemoria = elementoAudio.volume;
elementoAudio.volume = 0;
if (volumeAtualPreenchimento) volumeAtualPreenchimento.style.width = "0%";
btnVolume.innerHTML = svgMudo;
} else {
elementoAudio.volume = volumeMemoria;
if (volumeAtualPreenchimento) {
volumeAtualPreenchimento.style.width = (volumeMemoria * 100) + "%";
}
btnVolume.innerHTML = svgSomAlto;
}
});
}
// ==========================================================================
// 9. INICIALIZAÇÃO E FAVICON DINÂMICO
// ==========================================================================
function aplicarFaviconNuvem() {
const linkFavicon = document.getElementById("favicon");
if (!linkFavicon) return;
const stringSVG =
'' +
'' +
'' +
'' +
'' +
'' +
'' +
'' +
'';
linkFavicon.href = "data:image/svg+xml;utf8," + encodeURIComponent(stringSVG);
}
document.addEventListener("DOMContentLoaded", () => {
if (elementoAudio) elementoAudio.volume = 0.5;
renderizarPlaylistsTopo();
renderizarLancamentosBaixo();
aplicarFaviconNuvem();
});