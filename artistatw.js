document.addEventListener("DOMContentLoaded", function () {
    
    // 1. CARREGAMENTO DAS MÚSICAS POPULARES
    const popularTracks = [
        { 
            id: 1, 
            title: "One Of The Girls (with JENNIE, Lily-Rose Depp)", 
            artists: "The Weeknd, JENNIE, Lily-Rose Depp", 
            plays: "2.939.114.234", 
            duration: "4:04",
            img: "images/OneoftheGirls.png"
        },
        { 
            id: 2, 
            title: "Starboy", 
            artists: "The Weeknd, Daft Punk", 
            plays: "4.847.128.296", 
            duration: "3:50",
            img: "images/Starboy.png"
        },
        { 
            id: 3, 
            title: "Blinding Lights", 
            artists: "The Weeknd", 
            plays: "5.665.446.760", 
            duration: "3:20",
            img: "images/Starboy.png"
        }
    ];

    const tracksContainer = document.getElementById('popularTracksContainer');

    if (tracksContainer) {
        popularTracks.forEach(track => {
            const row = document.createElement('div');
            row.className = 'popular-row';
            row.innerHTML = `
                <div class="track-index">${track.id}</div>
                <div class="track-info">
                    <img class="track-img" src="${track.img}" alt="Capa">
                    <div class="track-meta">
                        <span class="track-title">${track.title}</span>
                        <span class="track-artists">${track.artists}</span>
                    </div>
                </div>
                <div class="track-plays">${track.plays}</div>
                <div class="track-duration">
                    <span class="verified-icon-check" style="display:inline-block; margin-right:20px;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                    </span>
                    ${track.duration}
                </div>
            `;
            tracksContainer.appendChild(row);
        });
    }

    // 2. CARREGAMENTO DA SEÇÃO DISCOGRAFIA
    const albunsDiscografia = [
        {
            titulo: "After Hours",
            ano: "2020",
            tipo: "Álbum",
            img: "images/Blinding.png"
        },
        {
            titulo: "Starboy",
            ano: "2016",
            tipo: "Álbum",
            img: "images/Starboy.png"
        },
        {
            titulo: "Hurry Up Tomorrow",
            ano: "2025",
            tipo: "Álbum",
            img: "images/Hurry.png"
        },
        {
            titulo: "Beauty Behind The Madness",
            ano: "2015",
            tipo: "Álbum",
            img: "images/Beauty.png"
        },
        {
            titulo: "The Idol Episode 4 (Music from the HBO...",
            ano: "2023",
            tipo: "Single",
            img: "images/OneoftheGirls.png"
        },
        {
            titulo: "House Of Balloons (Original)",
            ano: "2011",
            tipo: "Álbum",
            img: "images/House.png"
        },
        {
            titulo: "Dawn FM",
            ano: "2022",
            tipo: "Álbum",
            img: "images/Dawn.png"
        }
    ];

    const discografiaContainer = document.getElementById('discografiaGridContainer');

    if (discografiaContainer) {
        albunsDiscografia.forEach(album => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img class="card-img" src="${album.img}" alt="${album.titulo}">
                <div class="card-title" title="${album.titulo}">${album.titulo}</div>
                <div class="card-desc">${album.ano} • ${album.tipo}</div>
            `;
            discografiaContainer.appendChild(card);
        });
    }

    // 3. COMPORTAMENTO DO BOTÃO PLAY PRINCIPAL
    const playBtn = document.getElementById('mainPlayBtn');
    let isPlaying = false;

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            isPlaying = !isPlaying;
            playBtn.innerHTML = isPlaying 
                ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`
                : `<svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M8 5v14l11-7z"/></svg>`;
        });
    }
});
