const canvas = document.getElementById('marioCanvas');
const ctx = canvas.getContext('2d');

const coinDisplay = document.getElementById('coin-display');
const livesDisplay = document.getElementById('lives-display');
const scoreDisplay = document.getElementById('score-display');

// Constantes de Simulação Física Realista
const GRAVITY = 0.35;
const WORLD_WIDTH = 4000;

let score = 0;
let coins = 0;
let lives = 3;
let cameraX = 0;
let gameActive = true;

let particles = [];
let floatingTexts = [];
let ambientFog = [];

// Configuração Física Baseada em Massa e Atrito do Personagem
const player = {
    x: 100, y: 200,
    width: 16, height: 28, // Proporções humanas mais realistas
    vx: 0, vy: 0,
    maxSpeed: 3.5,
    acceleration: 0.12,
    friction: 0.88,
    jumpForce: 8.2,
    grounded: false,
    facing: 'right',
    stretchX: 1, stretchY: 1, // Para animações orgânicas de deformação
    angle: 0
};

let platforms = [];
let scenery = { layers: [[], [], []] }; // Multi-camadas de parallax cinematográfico

function initGame() {
    platforms = [];
    particles = [];
    floatingTexts = [];
    ambientFog = [];
    
    // Gerar atmosfera realista (Névoa/Poeira Volumétrica suspensa)
    for (let i = 0; i < 40; i++) {
        ambientFog.push({
            x: Math.random() * canvas.width * 2,
            y: Math.random() * canvas.height,
            size: Math.random() * 40 + 20,
            speed: Math.random() * 0.2 + 0.05,
            opacity: Math.random() * 0.08 + 0.02
        });
    }

    // Camadas de montanhas com gradientes suaves de profundidade
    for (let i = 0; i < WORLD_WIDTH; i += 180) {
        scenery.layers[0].push({ x: i, y: 140, w: 250, h: 150, color: '#2c2541' }); // Distante
        scenery.layers[1].push({ x: i + 50, y: 180, w: 180, h: 100, color: '#43375a' }); // Intermediário
    }

    // Construção Orgânica do Terreno (Grama e Terra Realista)
    for (let i = 0; i < WORLD_WIDTH; i += 32) {
        // Abismos realistas
        if ((i >= 500 && i <= 620) || (i >= 1500 && i <= 1650) || (i >= 2600 && i <= 2750)) continue;
        platforms.push({ x: i, y: 290, w: 32, h: 70, type: 'ground' });
    }

    // Blocos de concreto, metal e ruínas misteriosas (substitutos dos blocos flutuantes)
    addStructure(250, 200, 'ironBlock', true);
    addStructure(282, 200, 'stoneBlock', false);
    addStructure(314, 200, 'ironBlock', true);
    addStructure(346, 200, 'stoneBlock', false);

    // Canos realistas industriais oxidados
    addIndustrialPipe(750, 226, 64);
    addIndustrialPipe(1200, 210, 80);
    addIndustrialPipe(2000, 194, 96);
    
    // Ruínas de Pilares no Cenário
    for(let h = 0; h < 4; h++) {
        platforms.push({ x: 1700, y: 258 - h*32, w: 32, h: 32, type: 'stoneBlock' });
        platforms.push({ x: 1732, y: 258 - h*32, w: 32, h: 32, type: 'stoneBlock' });
    }
}

function addStructure(x, y, type, hasItem) {
    platforms.push({ x: x, y: y, w: 32, h: 32, type: type, hasItem: hasItem, hitOffset: 0 });
}

function addIndustrialPipe(x, y, height) {
    platforms.push({ x: x, y: y, w: 48, h: height, type: 'pipe' });
}

let enemies = [];
function initEnemies() {
    enemies = [
        { x: 450, y: 250, w: 24, h: 24, vx: -0.6, state: 'alive', type: 'creature', pulse: 0 },
        { x: 950, y: 250, w: 24, h: 24, vx: -0.8, state: 'alive', type: 'creature', pulse: Math.PI },
        { x: 1850, y: 250, w: 24, h: 24, vx: -0.5, state: 'alive', type: 'creature', pulse: 1 }
    ];
}

const keys = { right: false, left: false, up: false };
window.addEventListener('keydown', (e) => handleKey(e, true));
window.addEventListener('keyup', (e) => handleKey(e, false));

function handleKey(e, status) {
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = status;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = status;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') keys.up = status;
}

function getCollisionDirection(r1, r2) {
    let dx = (r1.x + r1.w / 2) - (r2.x + r2.w / 2);
    let dy = (r1.y + r1.h / 2) - (r2.y + r2.h / 2);
    let widthHalf = (r1.w / 2) + (r2.w / 2);
    let heightHalf = (r1.h / 2) + (r2.h / 2);

    if (Math.abs(dx) < widthHalf && Math.abs(dy) < heightHalf) {
        let overlapX = widthHalf - Math.abs(dx);
        let overlapY = heightHalf - Math.abs(dy);
        if (overlapX >= overlapY) {
            return dy > 0 ? { dir: 'top', overlap: overlapY } : { dir: 'bottom', overlap: overlapY };
        } else {
            return dx > 0 ? { dir: 'left', overlap: overlapX } : { dir: 'right', overlap: overlapX };
        }
    }
    return null;
}

function spawnSparks(x, y, color) {
    for (let i = 0; i < 12; i++) {
        particles.push({
            x: x, y: y,
            vx: (Math.random() - 0.5) * 5,
            vy: (Math.random() - 0.5) * 5 - 2,
            size: Math.random() * 3 + 1,
            color: color || '#ffcc00',
            alpha: 1,
            life: 30 + Math.random() * 20
        });
    }
}

function updateGame() {
    if (!gameActive) return;

    // Física de Inércia Realista
    if (keys.right) {
        player.vx = Math.min(player.vx + player.acceleration, player.maxSpeed);
        player.facing = 'right';
    } else if (keys.left) {
        player.vx = Math.max(player.vx - player.acceleration, -player.maxSpeed);
        player.facing = 'left';
    } else {
        player.vx *= player.friction;
    }

    // Amortecimento de animações orgânicas (Suavização do impacto)
    player.stretchX += (1 - player.stretchX) * 0.15;
    player.stretchY += (1 - player.stretchY) * 0.15;
    player.angle = player.vx * 0.03; // Inclinação realista ao correr

    if (keys.up && player.grounded) {
        player.vy = -player.jumpForce;
        player.grounded = false;
        player.stretchX = 0.7; // Estica ao pular
        player.stretchY = 1.3;
    }

    player.vy += GRAVITY;
    player.x += player.vx;
    player.y += player.vy;

    if (player.x < cameraX) { player.x = cameraX; player.vx = 0; }

    player.grounded = false;

    // Sistema de Colisões do Terreno
    for (let block of platforms) {
        // Retornar blocos atingidos à posição original suavemente
        if(block.hitOffset !== undefined && block.hitOffset < 0) {
            block.hitOffset += 0.5;
        }

        let blockRect = { x: block.x, y: block.y + (block.hitOffset || 0), w: block.w, h: block.h };
        let playerRect = { x: player.x, y: player.y, w: player.width, h: player.height };
        let collision = getCollisionDirection(playerRect, blockRect);

        if (collision) {
            if (collision.dir === 'bottom') {
                if(!player.grounded && player.vy > 1) {
                    player.stretchX = 1.3; // Amassa realisticamente ao tocar o solo
                    player.stretchY = 0.7;
                }
                player.y -= collision.overlap; player.vy = 0; player.grounded = true;
            } else if (collision.dir === 'top') {
                player.y += collision.overlap; player.vy = 0.5;
                
                if (block.hitOffset !== undefined) block.hitOffset = -6; // Impacto físico no bloco
                
                if (block.type === 'ironBlock' && block.hasItem) {
                    block.hasItem = false; block.type = 'stoneBlock';
                    coins++; score += 250;
                    spawnSparks(block.x + 16, block.y, '#ffffff');
                    floatingTexts.push({ text: "+CORE ENERGY", x: block.x, y: block.y - 15, alpha: 1 });
                    updateUI();
                } else {
                    spawnSparks(block.x + 16, block.y, '#7a7a8a');
                }
            } else if (collision.dir === 'right') {
                player.x -= collision.overlap; player.vx = 0;
            } else if (collision.dir === 'left') {
                player.x += collision.overlap; player.vx = 0;
            }
        }
    }

    // Inteligência e Animação de Criaturas (Inimigos)
    for (let enemy of enemies) {
        if (enemy.state === 'dead') {
            enemy.y += 4; enemy.alpha -= 0.05;
            if(enemy.alpha <= 0) enemies = enemies.filter(e => e !== enemy);
            continue;
        }

        enemy.x += enemy.vx;
        enemy.pulse += 0.07; // Movimento biológico realista de respiração

        platforms.forEach(b => {
            let col = getCollisionDirection(enemy, {x: b.x, y: b.y, w: b.w, h: b.h});
            if(col && (col.dir === 'left' || col.dir === 'right')) enemy.vx *= -1;
        });

        let colPlayerEnemy = getCollisionDirection(
            { x: player.x, y: player.y, w: player.width, h: player.height },
            { x: enemy.x, y: enemy.y, w: enemy.w, h: enemy.h }
        );

        if (colPlayerEnemy) {
            if (colPlayerEnemy.dir === 'bottom' && player.vy > 0) {
                enemy.state = 'dead'; enemy.alpha = 1;
                player.vy = -player.jumpForce * 0.7;
                score += 150;
                spawnSparks(enemy.x + 12, enemy.y + 12, '#ff3333');
                updateUI();
            } else {
                playerHit();
            }
        }
    }

    // Partículas reais com dissipação física e Alfa
    particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.alpha -= 0.02; p.life--;
    });
    particles = particles.filter(p => p.life > 0 && p.alpha > 0);

    // Textos Dinâmicos Flutuantes
    floatingTexts.forEach(t => { t.y -= 0.5; t.alpha -= 0.02; });
    floatingTexts = floatingTexts.filter(t => t.alpha > 0);

    // Atualização da Névoa Cinemática
    ambientFog.forEach(f => {
        f.x -= f.speed;
        if(f.x + f.size < 0) f.x = WORLD_WIDTH + f.size;
    });

    // Câmera Fluída com Interpolação Linear (Lerp) para Suavização Cinematográfica
    let targetCameraX = player.x - canvas.width / 3;
    cameraX += (targetCameraX - cameraX) * 0.08;
cameraX = Math.max(0, Math.min(cameraX, WORLD_WIDTH - canvas.width));
if (player.y > canvas.height) playerHit();
}
function playerHit() {
lives--; updateUI();
if (lives <= 0) {
alert("SIMULAÇÃO CONCLUÍDA. Reiniciando núcleo...");
lives = 3; score = 0; coins = 0; initGame(); initEnemies(); updateUI();
}
player.x = cameraX + 50; player.y = 100; player.vx = 0; player.vy = 0;
}
function updateUI() {
coinDisplay.innerText = String(coins).padStart(2, '0');
livesDisplay.innerText = String(lives).padStart(2, '0');
scoreDisplay.innerText = String(score).padStart(6, '0');
}
function drawGame() {
ctx.clearRect(0, 0, canvas.width, canvas.height);
// 1. Renderização do Fundo Parallax Cinemático
for (let layerIndex = 0; layerIndex < scenery.layers.length; layerIndex++) {
ctx.save();
let speedFactor = [0.15, 0.3][layerIndex];
ctx.translate(-cameraX * speedFactor, 0);
scenery.layers[layerIndex].forEach(m => {
let grad = ctx.createLinearGradient(m.x, m.y, m.x, m.y + m.h);
grad.addColorStop(0, m.color);
grad.addColorStop(1, '#1f1c2c');
ctx.fillStyle = grad;
ctx.beginPath();
ctx.moveTo(m.x, m.y + m.h);
ctx.quadraticCurveTo(m.x + m.w/2, m.y - 20, m.x + m.w, m.y + m.h);
ctx.fill();
});
ctx.restore();
}
// 2. Translação do Cenário Físico Ativo
ctx.save();
ctx.translate(-cameraX, 0);
for (let block of platforms) {
let currentY = block.y + (block.hitOffset || 0);
if (block.type === 'ground') {
// Textura Realista de Solo Orgânico (Grama + Terra)
let groundGrad = ctx.createLinearGradient(block.x, currentY, block.x, currentY + block.h);
groundGrad.addColorStop(0, '#556b2f'); // Grama musgo escura
groundGrad.addColorStop(0.15, '#3d2314'); // Terra rica escura
groundGrad.addColorStop(1, '#1c110b');
ctx.fillStyle = groundGrad;
ctx.fillRect(block.x, currentY, block.w, block.h);
// Detalhe de iluminação de borda da grama
ctx.fillStyle = 'rgba(255,255,255,0.08)';
ctx.fillRect(block.x, currentY, block.w, 2);
} else if (block.type === 'ironBlock') {
// Metal escovado tecnológico futurista
let ironGrad = ctx.createLinearGradient(block.x, currentY, block.x + block.w, currentY + block.h);
ironGrad.addColorStop(0, '#616173'); ironGrad.addColorStop(0.5, '#3a3a45'); ironGrad.addColorStop(1, '#1e1e24');
ctx.fillStyle = ironGrad; ctx.fillRect(block.x, currentY, block.w, block.h);
ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.strokeRect(block.x + 2, currentY + 2, block.w - 4, block.h - 4);
} else if (block.type === 'stoneBlock') {
// Pedra Bruta com Sombra e Ranhuras
ctx.fillStyle = '#2d2d35'; ctx.fillRect(block.x, currentY, block.w, block.h);
ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(block.x, currentY + block.h - 4, block.w, 4);
} else if (block.type === 'pipe') {
// Metal industrial volumétrico cilíndrico
let pipeGrad = ctx.createLinearGradient(block.x, currentY, block.x + block.w, currentY);
pipeGrad.addColorStop(0, '#2e4232'); pipeGrad.addColorStop(0.3, '#527359'); pipeGrad.addColorStop(0.7, '#1b2b1e'); pipeGrad.addColorStop(1, '#0d170f');
ctx.fillStyle = pipeGrad; ctx.fillRect(block.x, currentY, block.w, block.h);
// Flange industrial (Borda superior)
ctx.fillRect(block.x - 4, currentY, block.w + 8, 12);
}
}
// Criaturas Biológicas (Inimigos) com Pulsação de Vida
for (let enemy of enemies) {
ctx.save();
ctx.globalAlpha = enemy.alpha || 1;
let pulseFactor = Math.sin(enemy.pulse) * 2;
// Corpo orgânico alienígena sombrio com núcleo brilhante
let enemyGrad = ctx.createRadialGradient(enemy.x + 12, enemy.y + 12, 2, enemy.x + 12, enemy.y + 12, 12);
enemyGrad.addColorStop(0, '#ff3333');
enemyGrad.addColorStop(0.4, '#4a0d0d');
enemyGrad.addColorStop(1, '#140303');
ctx.fillStyle = enemyGrad;
ctx.beginPath();
ctx.arc(enemy.x + 12, enemy.y + 12 + (enemy.state === 'dead' ? 6 : 0), 12 + pulseFactor/2, 0, Math.PI * 2);
ctx.fill();
ctx.restore();
}
// 3. Renderização Avançada do Jogador (Deformações Orgânicas e Luz Interna)
ctx.save();
ctx.translate(player.x + player.width / 2, player.y + player.height / 2);
ctx.rotate(player.angle);
ctx.scale(player.stretchX, player.stretchY);
// Corpo Humanoide Minimalista de Alta Costura (Traje de Alta Tecnologia)
let bodyGrad = ctx.createLinearGradient(-player.width/2, -player.height/2, player.width/2, player.height/2);
bodyGrad.addColorStop(0, '#ff2e2e'); // Vermelho Fosco Realista
bodyGrad.addColorStop(0.6, '#aa1111');
bodyGrad.addColorStop(1, '#1a0505'); // Sombras profundas
ctx.fillStyle = bodyGrad;
// Forma curvada e realista do corpo macio
ctx.beginPath();
ctx.roundRect(-player.width / 2, -player.height / 2, player.width, player.height, [8, 8, 4, 4]);
ctx.fill();
// Detalhe de Visor Iluminado de Tecnologia Avançada (Olhos)
ctx.fillStyle = '#ffffff';
let offsetX = player.facing === 'right' ? 2 : -5;
ctx.shadowBlur = 10; ctx.shadowColor = '#00ffff'; // Brilho neon nos olhos
ctx.fillRect(offsetX, -10, 3, 2);
ctx.restore();
// Partículas e Efeitos Especiais de Brilho
particles.forEach(p => {
ctx.save();
ctx.globalAlpha = p.alpha;
ctx.shadowBlur = 8; ctx.shadowColor = p.color;
ctx.fillStyle = p.color;
ctx.beginPath();
ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
ctx.fill();
ctx.restore();
});
// Textos Técnicos Flutuantes
floatingTexts.forEach(t => {
ctx.save();
ctx.globalAlpha = t.alpha;
ctx.fillStyle = '#ffffff';
ctx.font = 'bold 9px "Segoe UI", sans-serif';
ctx.fillText(t.text, t.x - 10, t.y);
ctx.restore();
});
ctx.restore(); // Fim do espaço físico principal
// 4. Efeito Atmosférico Global (Névoa sobreposta de iluminação)
ambientFog.forEach(f => {
ctx.save();
ctx.globalAlpha = f.opacity;
let fogGrad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size);
fogGrad.addColorStop(0, '#928dab');
fogGrad.addColorStop(1, 'transparent');
ctx.fillStyle = fogGrad;
ctx.beginPath(); ctx.arc(f.x, f.y, f.size, 0, Math.PI*2); ctx.fill();
ctx.restore();
});
}
function mainLoop() {
updateGame();
drawGame();
requestAnimationFrame(mainLoop);
}
initGame();
initEnemies();
updateUI();
mainLoop();