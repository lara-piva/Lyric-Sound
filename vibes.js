// Banco de dados unificado contendo todas as músicas do seu projeto
const filaDeReproducao = [
  {
    num: 1,
    titulo: "Sailor Song",
    artista: "Gigi Perez",
    album: "NIGHTS LIKE THIS - Single",
    data: "5 de ago. de 2024",
    duracao: "2:38",
    capa: "images/sailor.png",
    arquivo: "music/Sailor Song.mp3",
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
    capa: "images/evergreen.png",
    arquivo: "music/Evergreen.mp3",
    letra:
      "Hey baby, you know I'mma turn you up. Waka Flame. I got you! You know! \n Nowhere to run boy, run come here right now. Here right now, here right now. There's only one thing that I wanna feel right now. Feel right now, feel right now. \n You all over my skin, I'm anxious. Paint my body boy, I'll be your canvas. Don't talk to me, just show me your talent. Your talent, oh.\n One look and your're mine. Keep your eyes on me now. 'Cause when the stars align. You might bring the beast out. \n Nowhere to run boy, run come here right now. Right now, right now.'Cause when the sun goes down, the beast comes out. Comes out, comes out. \n 'Cause when the stars align. You might bring the beast out. One look and your're mine. Keep your eyes on me. Nowhere to run boy, run come here right now .Right now, right now. \n Keep my eyes on you.Keepin' ties to you. Keep aside, I keep a sight, I be inside of you. Between your thighs I woop. We gon' slide by in that coupe. We gon' weave through all that traffic. I wear ones and I work magic. Too much passion can end up tragic. Just attraction, no attachment, Flocka! \n Nowhere to run boy, run come here right now, Right now, right now, 'Cause when the sun goes down, the beast comes out, Comes out, comes out. \n 'Cause when the stars align, You might bring the beast out, One look in your mind, Keep your eyes on me, Nowhere to run boy run, come here right now, Right now, right now. \n I'll take you down, down can you keep it up all night, Up all night, up all night? Want you run run run baby give me what I like, What I like, what I like. \n You all over my skin, I'm anxious, Paint my body boy, I'll be your canvas, Don't talk to me, just show me your talent, Your talent (oh). \n Nowhere to run boy, run come here right now, Right now, right now, 'Cause when the sun goes down, the beast comes out, Comes out, comes out. \n 'Cause when the stars align, You might bring the beast out, One look in your mind, Keep your eyes on m, Nowhere to run boy run, come here right now, Right now, right now. \n Nowhere to run boy run, come here right now (right now)",
  },
  {
    num: 3,
    titulo: "Freaks",
    artista: "Surf Curse",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/freaks.png",
    arquivo: "music/Freaks.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 4,
    titulo: "Swing Lynn",
    artista: "Harmless",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/swing.png",
    arquivo: "music/Swing.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 5,
    titulo: "Chamber Of Reflection",
    artista: "Mac DeMarco",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/chamber.png",
    arquivo: "music/Chamber.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 6,
    titulo: "Shut up My Moms Calling",
    artista: "Hotel Ugly",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/shut.png",
    arquivo: "music/Shut up.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 7,
    titulo: "Je te laisserai des mots",
    artista: "Patrick Watson",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/jete.png",
    arquivo: "music/Je te.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 8,
    titulo: "Let Go - Slowed",
    artista: "Dybbukk",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/let.png",
    arquivo: "music/Let go.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 9,
    titulo: "death bed (coffee for your head)",
    artista: "Powful, beabadoobee",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/bed.png",
    arquivo: "music/Death bed.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
    {
    num: 10,
    titulo: "In My Room",
    artista: "Chance Peña",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/room.png",
    arquivo: "music/In my room.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
    {
    num: 11,
    titulo: "YKWIM?",
    artista: "Yot Club",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/yk.png",
    arquivo: "music/YKWIM.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 12,
    titulo: "Golden Brown - Slowed Dowm Version",
    artista: "The Stranglers",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/brown.png",
    arquivo: "music/Golden Brown.mp3",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 13,
    titulo: "Swing Lynn (Slowed Version)",
    artista: "Harmless",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/swingslowed.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 14,
    titulo: " Comfort Chain",
    artista: "Instupendo",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/comfort.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 16,
    titulo: "i walk this earth all by myself",
    artista: "EKKSTACY",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/iwalk.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 17,
    titulo: "Sign of the Times",
    artista: "Harry Styles",
    album: "I Am a Woman",
    data: "20 de out. de 2024",
    duracao: "3:18",
    capa: "images/sing.png",
    arquivo:"Sevdaliza - Ride Or Die Pt. 2 Ft. Tokischa & Villano Antillano (LetraLyrics).mp3",
    letra:
      "There's beauty in the way that you are, When I'm all alone, I can call on you, Guess I'm haunted too, You illuminate as a star, Shine a little light on my solitude, Guess you're haunted too. \n Come past the dark, take my hand, Cover for my enemies, my ride or die, 'til the end, No negative energy hit my head against the wall, Bounce back stronger than life, ride or die, 'til the end. \n Te tengo todo pa mí, Estoy segura que tú no te quiere' ir, Dice: 'Toki, mami, estoy puesto pa ti' , Espérame 'esnuíta, que esta noche no te dejo dormir. \n Bésalo, que este pussy es tuyo, Tú eres mi papi, lo digo con orgullo, Tus ojos, tu boca, tus besos, me pertenecen, Papi, tú eres mi refugio. \n Yo no quiero perderte, tú eres mi buena suerte, Mi polvo mágico, soy adicta a tocarte, Me puse lip gloss Dior pa besarte,Tengo las uñas largas, papi, quiero arruñarte. \n Come past the dark, take my hand, Cover for my enemies, my ride or die, 'til the end, No negative energy hit my head against the wall, Bounce back stronger than life, ride or die, 'til the end. \n Blessings, the fire, inside you, I see you, You cannot hide from me, baby, I'll be you, We got hooked, that was just a preview, We had a taste, and now I can't leave you. \n Yo no sé mucho, pero te siento, Allá en el fondo, en mis adentros, Algo me dice que yo estoy en lo correcto, Que mi estrógeno requiere de tu testo. \n Yo vengo puesta pa echarnos el resto, Aunque sea tóxico como el asbesto, A tu canal me sintonizo, me conecto, Esto es amor, puedo ver, lo detecto. \n Aquí nadie dijo que iba a ser perfecto, Pero te gustan hasta nuestros defectos, Te embrujé y sé que tengo ese efecto, A mis amantes, de mí los infecto ",
  },
  {
    num: 18,
    titulo: "Fine Line",
    artista: "Harry Styles",
    album: "Favorite EP",
    data: "01 de nov. de 2024",
    duracao: "2:24",
    capa: "images/fine.png",
    arquivo: "Favorite (sped up) - Isabel LaRosa.mp3",
    letra:
      "Say my name, I want the neighbors to hear it, Want your body to feel itBoy, you know if there's a heaven, I'm near it, Yeah, I promise, my dear, it's, Only you who has my body and heals it, I'm the one, can you feel it? (I'm the one, can you feel it?). \n Darlin', can I be your favorite? I'll be your girl, let you taste it, I know what you want, yeah, just take it (take it) Darlin', can I be your favorite? Want you to tell me you crave it, My name's whatever you make it (make it). \n Ay, cariño, sé que tú eres mío, Quiero pasarme la raya, Mi paciencia se acaba, te digo 'Tá chiquita como mi saya' Ellas no tienen lo que yo tengo, Soy celosa, lo siento (Soy celosa, lo siento). \n Darlin', can I be your favorite? I'll be your girl, let you taste it, I know what you want, yeah, just take it (take it), Darlin', can I be your favorite?, Want you to tell me you crave it, My name's whatever you make it (make it). \n I swear you're heaven, but boy, you're no angel, You take me places only we go, You're so pretty, God, I swear that it's painful, I whisper things only we know, Put your hands around my neck, make me faithful, Soy celosa, lo siento (Soy celosa, lo siento). \n Darlin', can I be your favorite?, I'll be your girl, let you taste it, I know what you want, yeah, just take it (take it), Darlin', can I be your favorite?, Want you to tell me you crave it, My name's whatever you make it (make it)",
  },
  {
    num: 19,
    titulo: "As it Was",
    artista: "Harry Styles",
    album: "Chase Atlantic",
    data: "15 de nov. de 2024",
    duracao: "3:48",
    capa: "images/was.png",
    arquivo: "Chase Atlantic - Swim.mp3",
    letra:
      "Swim, swim, swim into the deep end\nWe don't need a reason, losing our defense\nFloating through the static, caught up in the magic\nYeah, you like it dramatic...",
  },
    {
    num: 20,
    titulo: "Quando Bate Aquela Saudade",
    artista: "Rubel",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/saudade.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
   {
    num: 21,
    titulo: "Ladyfingers",
    artista: "Herb Alpert & The Tijuana Brass",
    album: "Shibuya Lights",
    data: "05 de dez. de 2024",
    duracao: "4:12",
    capa: "images/lady.png",
    arquivo: "https://soundhelix.com",
    letra: "[Vocal Drop]\nLuzes de Tóquio piscando à meia-noite...",
  },
  {
    num: 22,
    titulo: "Golden Hour",
    artista: "JVKE",
    album: "Outrun Destiny",
    data: "22 de nov. de 2024",
    duracao: "3:56",
    capa: "images/golden.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Instrumental - Sintetizadores Intensos]\nCorrendo pelas sombras da cidade cibernética...",
  },
    {
    num: 23,
    titulo: "rises the moon",
    artista: "Liana Flores",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/rises.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 24,
    titulo: "we fell in love in october",
    artista: "girl in red",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/we.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 25,
    titulo: "Dark Red",
    artista: "Steve Lacy",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/dark.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 26,
    titulo: "K.",
    artista: "Cigarettes After Sex",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/k.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
    {
    num: 27,
    titulo: "Moral os the Stoty",
    artista: "Ashe",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/moral.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 28,
    titulo: " my Love Mine All Mine",
    artista: "Mitski",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/mylove.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
  {
    num: 29,
    titulo: "Yellow",
    artista: "Coldplay",
    album: "Club Classics",
    data: "18 de dez. de 2024",
    duracao: "3:48",
    capa: "images/yellow.png",
    arquivo: "https://soundhelix.com",
    letra:
      "[Batida Bassline]\nO clube já fechou, mas a música continua nas profundezas...",
  },
];
let indiceMusicaAtual = 0;
let modoAleatorio = false;
let modoRepetir = false;
let faixaCurtida = false;

const svgPlay = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"></path></svg>';
const svgPause = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"></path></svg>';
const svgMais = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"></path><path d="M11.75 8a.75.75 0 0 1-.75.75H8.75V11a.75.75 0 0 1-1.5 0V8.75H5a.75.75 0 0 1 0-1.5h2.25V5a.75.75 0 0 1 1.5 0v2.25H11a.75.75 0 0 1 .75.75z"></path></svg>';
const svgCheck = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm11.748-1.97a.75.75 0 0 0-1.06-1.06l-4.47 4.47-1.405-1.406a.75.75 0 1 0-1.061 1.06l2.466 2.467 5.53-5.53z"></path></svg>';
const svgSomAlto = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.139 2.139 0 0 0 0 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88z"></path><path d="M11.5 13.614a5.752 5.752 0 0 0 0-11.228v1.55a4.252 4.252 0 0 1 0 8.127v1.55z"></path></svg>';
const svgMudo = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06z"></path><path d="M10.116 1.5A.75.75 0 0 0 8.991.85l-6.925 4a3.642 3.642 0 0 0-1.33 4.967 3.639 3.639 0 0 0 1.33 1.332l6.925 4a.75.75 0 0 0 1.125-.649v-1.906a4.73 4.73 0 0 1-1.5-.694v1.3L2.817 9.852a2.141 2.141 0 0 1-.781-2.92c.187-.324.456-.594.78-.782l5.8-3.35v1.3c.45-.313.956-.55 1.5-.694V1.5z"></path></svg>';

// Seleção de elementos do DOM
const elementoAudio = document.getElementById("audio-player");
const btnPlayPrincipal = document.getElementById("btn-play-principal");
const btnPlayVerde = document.getElementById("btn-play-verde");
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

// Renderiza a tabela de músicas
function renderizarTabelaMusicas() {
  const corpoTabela = document.getElementById("lista-faixas-tabela");
  if (!corpoTabela) return;
  corpoTabela.innerHTML = "";

  filaDeReproducao.forEach((musica, index) => {
    const tr = document.createElement("tr");
    tr.classList.add("linha-musica-tabela");

    if (index === indiceMusicaAtual && elementoAudio && elementoAudio.src && !elementoAudio.src.includes(window.location.host + window.location.pathname)) {
      tr.classList.add("tocando-agora");
    }

    tr.innerHTML =
      '<td class="col-num">' + musica.num + '</td>' +
      '<td class="col-titulo">' +
      '<img src="' + musica.capa + '" class="tabela-capa-musica" alt="Capa">' +
      '<div class="tabela-detalhe-musica">' +
      '<h4>' + musica.titulo + '</h4>' +
      '<p>' + musica.artista + '</p>' +
      '</div>' +
      '</td>' +
      '<td class="col-album">' + musica.album + '</td>' +
      '<td class="col-data">' + musica.data + '</td>' +
      '<td class="col-duracao">' + musica.duracao + '</td>';

    tr.addEventListener("click", () => carregarETocarMusica(index));
    corpoTabela.appendChild(tr);
  });
}

// Atualiza player inferior, painel direito e toca a música
function carregarETocarMusica(index) {
  if (index < 0 || index >= filaDeReproducao.length) return;

  indiceMusicaAtual = index;
  const musica = filaDeReproducao[index];

  document.getElementById("player-capa").src = musica.capa;
  document.getElementById("player-titulo").innerText = musica.titulo;
  document.getElementById("player-artista").innerText = musica.artista;

  const painelCapa = document.getElementById("painel-direita-capa");
  const painelTitulo = document.getElementById("painel-direita-titulo");
  const painelArtista = document.getElementById("painel-direita-artista");

  if (painelCapa) painelCapa.src = musica.capa;
  if (painelTitulo) painelTitulo.innerText = musica.titulo;
  if (painelArtista) painelArtista.innerText = musica.artista;

  const elementoLetra = document.querySelector(".card-letra-previa p");
  if (elementoLetra && musica.letra) {
    elementoLetra.innerHTML = musica.letra.replace(/\n/g, "<br>");
  }

  faixaCurtida = false;
  if (btnAdicionar) {
    btnAdicionar.innerHTML = svgMais;
    btnAdicionar.style.color = "#8f9cae";
  }

  elementoAudio.src = musica.arquivo;
  elementoAudio.load();

  elementoAudio.play()
    .then(() => alternarIconesPlay(true))
    .catch((erro) => console.log("Aguardando clique manual:", erro));

  renderizarTabelaMusicas();
}

function alternarIconesPlay(estaTocando) {
  if (btnPlayPrincipal) {
    btnPlayPrincipal.innerHTML = estaTocando ? svgPause : svgPlay;
  }
  if (btnPlayVerde) {
    btnPlayVerde.innerHTML = estaTocando ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
  }
}

function gerenciarPlayPause() {
  if (!elementoAudio.src || elementoAudio.src === "" || elementoAudio.src.includes(window.location.host + window.location.pathname)) {
    carregarETocarMusica(indiceMusicaAtual);
    return;
  }

  if (elementoAudio.paused) {
    elementoAudio.play()
      .then(() => alternarIconesPlay(true))
      .catch((erro) => console.log("Erro ao reproduzir:", erro));
  } else {
    elementoAudio.pause();
    alternarIconesPlay(false);
  }
}

function faixaProxima() {
  if (filaDeReproducao.length === 0) return;

  if (modoAleatorio && filaDeReproducao.length > 1) {
    let novoIndice;
    do {
      novoIndice = Math.floor(Math.random() * filaDeReproducao.length);
    } while (novoIndice === indiceMusicaAtual);
    carregarETocarMusica(novoIndice);
  } else {
    const proximoIndice = (indiceMusicaAtual + 1) % filaDeReproducao.length;
    carregarETocarMusica(proximoIndice);
  }
}

function faixaAnterior() {
  if (filaDeReproducao.length === 0) return;
  let anteriorIndice = indiceMusicaAtual - 1;
  if (anteriorIndice < 0) {
    anteriorIndice = filaDeReproducao.length - 1;
  }
  carregarETocarMusica(anteriorIndice);
}

// Eventos dos botões principais
if (btnPlayPrincipal) btnPlayPrincipal.addEventListener("click", gerenciarPlayPause);
if (btnPlayVerde) btnPlayVerde.addEventListener("click", gerenciarPlayPause);
if (btnProximo) btnProximo.addEventListener("click", faixaProxima);
if (btnAnterior) btnAnterior.addEventListener("click", faixaAnterior);

// Botões extras (Aleatório, Repetir, Curtir e Tela Cheia)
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

// Cronômetro e Barra de Progresso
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

// Controle de Volume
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
// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  if (elementoAudio) elementoAudio.volume = 0.5;
  renderizarTabelaMusicas();

  const musicaInicial = filaDeReproducao[indiceMusicaAtual];
  if (musicaInicial) {
    document.getElementById("player-capa").src = musicaInicial.capa;
    document.getElementById("player-titulo").innerText = musicaInicial.titulo;
    document.getElementById("player-artista").innerText = musicaInicial.artista;

    const painelCapa = document.getElementById("painel-direita-capa");
    const painelTitulo = document.getElementById("painel-direita-titulo");
    const painelArtista = document.getElementById("painel-direita-artista");

    if (painelCapa) painelCapa.src = musicaInicial.capa;
    if (painelTitulo) painelTitulo.innerText = musicaInicial.titulo;
    if (painelArtista) painelArtista.innerText = musicaInicial.artista;

    const elementoLetraInicial = document.querySelector(".card-letra-previa p");
    if (elementoLetraInicial && musicaInicial.letra) {
      elementoLetraInicial.innerText = musicaInicial.letra;
    }
  }
});