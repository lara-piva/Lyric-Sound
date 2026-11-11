// Banco de dados unificado contendo todas as músicas do seu projeto
const filaDeReproducao = [
  {
    num: 1,
    titulo: "Sailor Song",
    artista: "Gigi Perez",
    album: "NIGHTS LIKE THIS - Single",
    data: "5 de ago. de 2024",
    duracao: "2:38",
    capa: "sailor.png",
    arquivo: "The Kid LAROI - NIGHTS LIKE THIS (Lyrics).mp3",
    letra:
      "Hold my hand until we turn to ashes, Love me 'til they put me in my casket, I got all these feelings that I'm maskin', Can I lay it on you? That's what I'm askin'.\nRed wine kissin' in the house that your parentsGot for you, rented, how'd you forget it? I think about you and nothin' else, So if you would just come over, I could show you for myself.\n And it's nights like this when I need your love, When I need someone that'll heal my soul, It's nights like this, Nights like, nights like this, ooh, ooh \n Nights like this, Ooh, ooh. \n And it's nights like this when I need your love. When I need someone that'll heal my soul, It's nights like this, Nights like, nights like this, ooh, ooh",
  },

  {
    num: 2,
    titulo: "Evergreen",
    artista: "Rich Mitch & The Coal Miners",
    album: "Beast Single",
    data: "12 de set. de 2024",
    duracao: "3:45",
    capa: "evergreen.png",
    arquivo: "Mia Martina feat. Waka Flocka - Beast (Official Video).mp3",
    letra:
      "Hey baby, you know I'mma turn you up. Waka Flame. I got you! You know! \n Nowhere to run boy, run come here right now. Here right now, here right now. There's only one thing that I wanna feel right now. Feel right now, feel right now. \n You all over my skin, I'm anxious. Paint my body boy, I'll be your canvas. Don't talk to me, just show me your talent. Your talent, oh.\n One look and your're mine. Keep your eyes on me now. 'Cause when the stars align. You might bring the beast out. \n Nowhere to run boy, run come here right now. Right now, right now.'Cause when the sun goes down, the beast comes out. Comes out, comes out. \n 'Cause when the stars align. You might bring the beast out. One look and your're mine. Keep your eyes on me. Nowhere to run boy, run come here right now .Right now, right now. \n Keep my eyes on you.Keepin' ties to you. Keep aside, I keep a sight, I be inside of you. Between your thighs I woop. We gon' slide by in that coupe. We gon' weave through all that traffic. I wear ones and I work magic. Too much passion can end up tragic. Just attraction, no attachment, Flocka! \n Nowhere to run boy, run come here right now, Right now, right now, 'Cause when the sun goes down, the beast comes out, Comes out, comes out. \n 'Cause when the stars align, You might bring the beast out, One look in your mind, Keep your eyes on me, Nowhere to run boy run, come here right now, Right now, right now. \n I'll take you down, down can you keep it up all night, Up all night, up all night? Want you run run run baby give me what I like, What I like, what I like. \n You all over my skin, I'm anxious, Paint my body boy, I'll be your canvas, Don't talk to me, just show me your talent, Your talent (oh). \n Nowhere to run boy, run come here right now, Right now, right now, 'Cause when the sun goes down, the beast comes out, Comes out, comes out. \n 'Cause when the stars align, You might bring the beast out, One look in your mind, Keep your eyes on m, Nowhere to run boy run, come here right now, Right now, right now. \n Nowhere to run boy run, come here right now (right now)",
  },
  {
    num: 3,
    titulo: "Sign of the Times",
    artista: "Harry Styles",
    album: "I Am a Woman",
    data: "20 de out. de 2024",
    duracao: "3:18",
    capa: "sing.png",
    arquivo:
      "Sevdaliza - Ride Or Die Pt. 2 Ft. Tokischa & Villano Antillano (LetraLyrics).mp3",
    letra:
      "There's beauty in the way that you are, When I'm all alone, I can call on you, Guess I'm haunted too, You illuminate as a star, Shine a little light on my solitude, Guess you're haunted too. \n Come past the dark, take my hand, Cover for my enemies, my ride or die, 'til the end, No negative energy hit my head against the wall, Bounce back stronger than life, ride or die, 'til the end. \n Te tengo todo pa mí, Estoy segura que tú no te quiere' ir, Dice: 'Toki, mami, estoy puesto pa ti' , Espérame 'esnuíta, que esta noche no te dejo dormir. \n Bésalo, que este pussy es tuyo, Tú eres mi papi, lo digo con orgullo, Tus ojos, tu boca, tus besos, me pertenecen, Papi, tú eres mi refugio. \n Yo no quiero perderte, tú eres mi buena suerte, Mi polvo mágico, soy adicta a tocarte, Me puse lip gloss Dior pa besarte,Tengo las uñas largas, papi, quiero arruñarte. \n Come past the dark, take my hand, Cover for my enemies, my ride or die, 'til the end, No negative energy hit my head against the wall, Bounce back stronger than life, ride or die, 'til the end. \n Blessings, the fire, inside you, I see you, You cannot hide from me, baby, I'll be you, We got hooked, that was just a preview, We had a taste, and now I can't leave you. \n Yo no sé mucho, pero te siento, Allá en el fondo, en mis adentros, Algo me dice que yo estoy en lo correcto, Que mi estrógeno requiere de tu testo. \n Yo vengo puesta pa echarnos el resto, Aunque sea tóxico como el asbesto, A tu canal me sintonizo, me conecto, Esto es amor, puedo ver, lo detecto. \n Aquí nadie dijo que iba a ser perfecto, Pero te gustan hasta nuestros defectos, Te embrujé y sé que tengo ese efecto, A mis amantes, de mí los infecto ",
  },
  {
    num: 4,
    titulo: "Fine Line",
    artista: "Harry Styles",
    album: "Favorite EP",
    data: "01 de nov. de 2024",
    duracao: "2:24",
    capa: "fine.png",
    arquivo: "Favorite (sped up) - Isabel LaRosa.mp3",
    letra:
      "Say my name, I want the neighbors to hear it, Want your body to feel itBoy, you know if there's a heaven, I'm near it, Yeah, I promise, my dear, it's, Only you who has my body and heals it, I'm the one, can you feel it? (I'm the one, can you feel it?). \n Darlin', can I be your favorite? I'll be your girl, let you taste it, I know what you want, yeah, just take it (take it) Darlin', can I be your favorite? Want you to tell me you crave it, My name's whatever you make it (make it). \n Ay, cariño, sé que tú eres mío, Quiero pasarme la raya, Mi paciencia se acaba, te digo 'Tá chiquita como mi saya' Ellas no tienen lo que yo tengo, Soy celosa, lo siento (Soy celosa, lo siento). \n Darlin', can I be your favorite? I'll be your girl, let you taste it, I know what you want, yeah, just take it (take it), Darlin', can I be your favorite?, Want you to tell me you crave it, My name's whatever you make it (make it). \n I swear you're heaven, but boy, you're no angel, You take me places only we go, You're so pretty, God, I swear that it's painful, I whisper things only we know, Put your hands around my neck, make me faithful, Soy celosa, lo siento (Soy celosa, lo siento). \n Darlin', can I be your favorite?, I'll be your girl, let you taste it, I know what you want, yeah, just take it (take it), Darlin', can I be your favorite?, Want you to tell me you crave it, My name's whatever you make it (make it)",
  },
  {
    num: 5,
    titulo: "As it Was",
    artista: "Harry Styles",
    album: "Chase Atlantic",
    data: "15 de nov. de 2024",
    duracao: "3:48",
    capa: "was.png",
    arquivo: "Chase Atlantic - Swim.mp3",
    letra:
      "Swim, swim, swim into the deep end\nWe don't need a reason, losing our defense\nFloating through the static, caught up in the magic\nYeah, you like it dramatic...",
  },
  {
    num: 6,
    titulo: "Golden Hour",
    artista: "JVKE",
    album: "Outrun Destiny",
    data: "22 de nov. de 2024",
    duracao: "3:56",
    capa: "golden.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Instrumental - Sintetizadores Intensos]\nCorrendo pelas sombras da cidade cibernética...",
  },
  {
    num: 7,
    titulo: "Ladyfingers",
    artista: "Herb Alpert & The Tijuana Brass",
    album: "Shibuya Lights",
    data: "05 de dez. de 2024",
    duracao: "4:12",
    capa: "lady.png",
    arquivo: "https://soundhelix.com",
    letra: "[Vocal Drop]\nLuzes de Tóquio piscando à meia-noite...",
  },
  {
    num: 8,
    titulo: "Freaks",
    artista: "Surf Curse",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "freaks.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 9,
    titulo: "Swing Lynn",
    artista: "Harmless",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "swing.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 10,
    titulo: "Chamber Of Reflection",
    artista: "Mac DeMarco",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "chamber.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 11,
    titulo: "Shut up My Moms Calling",
    artista: "Hotel Ugly",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "shut.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 12,
    titulo: "Moral os the Stoty",
    artista: "Ashe",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 13,
    titulo: " my Love Mine All Mine",
    artista: "Mitski",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 14,
    titulo: "Yellow",
    artista: "Coldplay",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 15,
    titulo: "Je te laisserai des mots",
    artista: "Patrick Watson",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 16,
    titulo: "rises the moon",
    artista: "Liana Flores",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 17,
    titulo: "we fell in love in october",
    artista: "girl in red",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 18,
    titulo: "Dark Red",
    artista: "Steve Lacy",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 19,
    titulo: "K.",
    artista: "Cigarettes After Sex",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 20,
    titulo: "Let Go - Slowed",
    artista: "Dybbukk",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 21,
    titulo: "death bed (coffee for your head)",
    artista: "Powful, beabadoobee",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 22,
    titulo: "Swing Lynn (Slowed Version)",
    artista: "Harmless",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 23,
    titulo: "In My Room",
    artista: "Chance Peña",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 24,
    titulo: " Comfort Chain",
    artista: "Instupendo",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 25,
    titulo: "Quando Bate Aquela Saudade",
    artista: "Rubel",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 26,
    titulo: "YKWIM?",
    artista: "Yot Club",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 27,
    titulo: "Golden Brown - Slowed Dowm Version",
    artista: "The Stranglers",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 28,
    titulo: "i walk this earth all by myself",
    artista: "EKKSTACY",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "gym.jpg",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
];

let indiceMusicaAtual = 0; // Começa na primeira faixa por padrão

// Seleção de elementos do DOM
const elementoAudio = document.getElementById("audio-player");
const btnPlayPrincipal = document.getElementById("btn-play-principal");
const btnPlayVerde = document.getElementById("btn-play-verde");
const barraProgressoContainer = document.querySelector(".barra-progresso");
const progressoAtual = document.querySelector(".progresso-atual");
const tempoAtualTexto = document.getElementById("tempo-atual");
const tempoTotalTexto = document.getElementById("tempo-total");

// Renderiza a lista diretamente dentro da tabela HTML estruturada
function renderizarTabelaMusicas() {
  const corpoTabela = document.getElementById("lista-faixas-tabela");
  if (!corpoTabela) return;
  corpoTabela.innerHTML = "";

  filaDeReproducao.forEach((musica, index) => {
    const tr = document.createElement("tr");
    tr.classList.add("linha-musica-tabela");

    // Adiciona classe de destaque se for a música ativa
    if (
      index === indiceMusicaAtual &&
      elementoAudio.src &&
      !elementoAudio.src.includes(
        window.location.host + window.location.pathname,
      )
    ) {
      tr.classList.add("tocando-agora");
    }

    tr.innerHTML = `
      <td class="col-num">${musica.num}</td>
      <td class="col-titulo">
          <img src="${musica.capa}" class="tabela-capa-musica" alt="Capa">
          <div class="tabela-detalhe-musica">
              <h4>${musica.titulo}</h4>
              <p>${musica.artista}</p>
          </div>
      </td>
      <td class="col-album">${musica.album}</td>
      <td class="col-data">${musica.data}</td>
      <td class="col-duracao">${musica.duracao}</td>
    `;

    // Clique direto na linha carrega e reproduz a faixa selecionada
    tr.addEventListener("click", () => carregarETocarMusica(index));
    corpoTabela.appendChild(tr);
  });
}

// Controla as atualizações de metadados em todas as colunas simultaneamente
function carregarETocarMusica(index) {
  if (index < 0 || index >= filaDeReproducao.length) return;

  indiceMusicaAtual = index;
  const musica = filaDeReproducao[index];

  // 1. Atualiza o rodapé inferior (Player)
  document.getElementById("player-capa").src = musica.capa;
  document.getElementById("player-titulo").innerText = musica.titulo;
  document.getElementById("player-artista").innerText = musica.artista;

  // 2. Atualiza a coluna da direita (Fila / Capa Expandida / Letra)
  document.getElementById("painel-direita-capa").src = musica.capa;
  document.getElementById("painel-direita-titulo").innerText = musica.titulo;
  document.getElementById("painel-direita-artista").innerText = musica.artista;

  const elementoLetra = document.querySelector(".card-letra-previa p");
  if (elementoLetra && musica.letra) {
    elementoLetra.innerHTML = musica.letra.replace(/\n/g, "<br>");
  }

  // 3. Atualiza a fonte e inicia a execução
  elementoAudio.src = musica.arquivo;
  elementoAudio.load();

  elementoAudio
    .play()
    .then(() => alternarIconesPlay(true))
    .catch((erro) =>
      console.log(
        "Aguardando clique manual do usuário para iniciar áudio:",
        erro,
      ),
    );

  renderizarTabelaMusicas();
}

// Sincroniza o ícone de Pause/Play entre os dois botões da tela
function alternarIconesPlay(estaTocando) {
  const icone = estaTocando
    ? '<i class="fas fa-pause"></i>'
    : '<i class="fas fa-play"></i>';
  if (btnPlayPrincipal) btnPlayPrincipal.innerHTML = icone;
  if (btnPlayVerde) btnPlayVerde.innerHTML = icone;
}

// Centraliza a ação de alternar reprodução
function gerenciarPlayPause() {
  // Se nenhuma trilha foi carregada, inicia a primeira da fila
  if (
    !elementoAudio.src ||
    elementoAudio.src === "" ||
    elementoAudio.src.includes(window.location.host + window.location.pathname)
  ) {
    carregarETocarMusica(indiceMusicaAtual);
    return;
  }

  if (elementoAudio.paused) {
    elementoAudio
      .play()
      .then(() => alternarIconesPlay(true))
      .catch((erro) => console.log("Erro ao reproduzir:", erro));
  } else {
    elementoAudio.pause();
    alternarIconesPlay(false);
  }
}

// Vincula a ação de clique nos dois controladores de Play da tela
if (btnPlayPrincipal)
  btnPlayPrincipal.addEventListener("click", gerenciarPlayPause);
if (btnPlayVerde) btnPlayVerde.addEventListener("click", gerenciarPlayPause);

// Formata segundos em padrão de relógio digital de música
function formatarTempo(segundos) {
  if (isNaN(segundos) || segundos === Infinity) return "0:00";
  const mins = Math.floor(segundos / 60);
  const segs = Math.floor(segundos % 60);
  return `${mins}:${segs < 10 ? "0" : ""}${segs}`;
}

// Monitora o progresso do elemento nativo de áudio
if (elementoAudio) {
  elementoAudio.addEventListener("timeupdate", () => {
    const tempoAtual = elementoAudio.currentTime;
    const tempoTotal = elementoAudio.duration || 0;

    if (tempoAtualTexto) tempoAtualTexto.innerText = formatarTempo(tempoAtual);
    if (tempoTotalTexto) tempoTotalTexto.innerText = formatarTempo(tempoTotal);

    if (tempoTotal > 0 && progressoAtual) {
      const porcentagemProgresso = (tempoAtual / tempoTotal) * 100;
      progressoAtual.style.width = `${porcentagemProgresso}%`;
    }
  });

  // Salta para a próxima música sequencialmente (Estilo Spotify)
  elementoAudio.addEventListener("ended", () => {
    const proximoIndice = (indiceMusicaAtual + 1) % filaDeReproducao.length;
    carregarETocarMusica(proximoIndice);
  });
}

// Mapeia cliques sobre a linha de progresso do player
if (barraProgressoContainer) {
  barraProgressoContainer.addEventListener("click", (evento) => {
    const larguraTotalBarra = barraProgressoContainer.clientWidth;
    const cliqueX = evento.offsetX;
    const tempoTotalMusica = elementoAudio.duration || 0;

    if (tempoTotalMusica > 0) {
      elementoAudio.currentTime =
        (cliqueX / larguraTotalBarra) * tempoTotalMusica;
    }
  });
}

// Executa na inicialização do documento carregando a estrutura e estados padrão
document.addEventListener("DOMContentLoaded", () => {
  renderizarTabelaMusicas();

  // Deixa a interface preenchida visualmente com a primeira faixa ao carregar a página
  const musicaInicial = filaDeReproducao[indiceMusicaAtual];
  if (musicaInicial) {
    document.getElementById("player-capa").src = musicaInicial.capa;
    document.getElementById("player-titulo").innerText = musicaInicial.titulo;
    document.getElementById("player-artista").innerText = musicaInicial.artista;
    document.getElementById("painel-direita-capa").src = musicaInicial.capa;
    document.getElementById("painel-direita-titulo").innerText =
      musicaInicial.titulo;
    document.getElementById("painel-direita-artista").innerText =
      musicaInicial.artista;

    const elementoLetraInicial = document.querySelector(".card-letra-previa p");
    if (elementoLetraInicial && musicaInicial.letra) {
      elementoLetraInicial.innerHTML = musicaInicial.letra.replace(
        /\n/g,
        "<br>",
      );
    }
  }
}); // <--- O fechamento correto ");" que estava faltando fica aqui!
