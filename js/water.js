const gameContainer = document.getElementById("game-container");
const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");
const score1Elem = document.getElementById("score1"); // hambre jugador 1
const score2Elem = document.getElementById("score2"); // hambre jugador 2

const biteSound = document.getElementById("bite-sound");
const backSound = document.getElementById("back");
const dashSound = document.getElementById("dash");

backSound.volume = 0.5;

const playBtn = document.getElementById("play-btn");
const overlay = document.getElementById("overlay");

playBtn.addEventListener("click", () => {
    backSound.play();
    backSound.loop = true;
    overlay.style.display = "none"; // oculta el overlay y el botón
    update(); // inicia el juego
    setInterval(spawnFood, 2000);
});

let p1 = { x: 100, y: 500, frozen: false, hunger: 100, alive: true, facing: "right", dashing: false, dashCooldown: 0 };
let p2 = { x: 600, y: 500, frozen: false, hunger: 100, alive: true, facing: "left", dashing: false, dashCooldown: 0 };

const keys = {};

// 🎮 Detectar teclas (usa e.code para incluir numpad)
document.addEventListener("keydown", e => {
    if (e.code === "Tab") {
        e.preventDefault();
        return;
    }
    keys[e.code] = true;
});

document.addEventListener("keyup", e => {
    keys[e.code] = false;
});

// 🥩 Crear comida que cae
function spawnFood() {
    const food = document.createElement("img");
    const foodImages = [
        "../assets/Ghostpixxells_pixelfood/11_bun.png",
        "../assets/Ghostpixxells_pixelfood/95_steak.png",
        "../assets/Ghostpixxells_pixelfood/83_popcorn.png"
    ];
    food.src = foodImages[Math.floor(Math.random() * foodImages.length)];
    food.className = "food";
    food.style.left = Math.random() * (gameContainer.clientWidth - 30) + "px";
    food.style.top = "0px";
    gameContainer.appendChild(food);
    foods.push(food);
}

let foods = [];

// 🏆 Mostrar mensaje de victoria
function showWinner(text, winnerImgSrc) {
    const message = document.createElement("div");
    message.style.position = "absolute";
    message.style.top = "50%";
    message.style.left = "50%";
    message.style.transform = "translate(-50%, -50%)";
    message.style.fontSize = "48px";
    message.style.color = "#fff";
    message.style.fontWeight = "bold";
    message.style.textShadow = "0 0 15px black";
    message.style.background = "rgba(0,0,0,0.5)";
    message.style.padding = "20px 40px";
    message.style.borderRadius = "20px";
    message.style.transition = "opacity 1s ease";
    message.style.opacity = "0";
    message.style.textAlign = "center";

    const textNode = document.createElement("div");
    textNode.textContent = text;
    message.appendChild(textNode);

    if (winnerImgSrc) {
        const img = document.createElement("img");
        img.src = winnerImgSrc;
        img.style.width = "80px";
        img.style.height = "auto";
        img.style.marginTop = "10px";
        message.appendChild(img);
    }

    gameContainer.appendChild(message);
    setTimeout(() => { message.style.opacity = "1"; }, 50);
}

// ⚔️ Ataque
function attack(attacker, defender) {
    if (!attacker.alive || !defender.alive || attacker.frozen || defender.frozen) return;

    if (distance(attacker, defender) < 60) {
        defender.frozen = true;
        biteSound.currentTime = 0.5;
        biteSound.play();

        const el = attacker === p1 ? player1 : player2;
        el.classList.add("biting");
        setTimeout(() => el.classList.remove("biting"), 300);
        setTimeout(() => { defender.frozen = false; }, 2000);
    }
}

let gameOver = false;

// 🔁 Bucle principal
function update() {
    if (gameOver) return;

    // Hambre
    if (p1.alive) {
        p1.hunger -= 0.05;
        if (p1.hunger <= 0) {
            p1.alive = false;
            player1.style.display = "none";
            showWinner("Jugador 2 ganó 🏆", "../assets/Fishes/PNG/lantern_fish.png");
            gameOver = true;
            return;
        }
        score1Elem.style.width = p1.hunger + "%";
    }

    if (p2.alive) {
        p2.hunger -= 0.05;
        if (p2.hunger <= 0) {
            p2.alive = false;
            player2.style.display = "none";
            showWinner("Jugador 1 ganó 🏆", "../assets/Fishes/PNG/silverfin_snapper.png");
            gameOver = true;
            return;
        }
        score2Elem.style.width = p2.hunger + "%";
    }

    // --- Movimiento jugador 1 ---
    if (!p1.frozen && p1.alive) {
        let rotation = 0;
        if (keys.KeyW && p1.y > 0) p1.y -= 5;
        if (keys.KeyS && p1.y < gameContainer.clientHeight - 50) p1.y += 5;
        if (keys.KeyA && p1.x > 0) { p1.x -= 5; p1.facing = "left"; }
        if (keys.KeyD && p1.x < gameContainer.clientWidth - 50) { p1.x += 5; p1.facing = "right"; }

        if (keys.KeyW && keys.KeyD) rotation = -20;
        else if (keys.KeyW && keys.KeyA) rotation = -20;
        else if (keys.KeyS && keys.KeyD) rotation = 20;
        else if (keys.KeyS && keys.KeyA) rotation = 20;
        else if(keys.KeyW) rotation = -60;
        else if(keys.KeyS) rotation = 60

        player1.style.transform = `scaleX(${p1.facing === "left" ? -1 : 1}) rotate(${rotation}deg)`;
    }

    // --- Movimiento jugador 2 ---
    if (!p2.frozen && p2.alive) {
        let rotation = 0;
        if (keys.ArrowUp && p2.y > 0) p2.y -= 5;
        if (keys.ArrowDown && p2.y < gameContainer.clientHeight - 50) p2.y += 5;
        if (keys.ArrowLeft && p2.x > 0) { p2.x -= 5; p2.facing = "left"; }
        if (keys.ArrowRight && p2.x < gameContainer.clientWidth - 50) { p2.x += 5; p2.facing = "right"; }

        if (keys.ArrowUp && keys.ArrowRight) rotation = -20;
        else if (keys.ArrowUp && keys.ArrowLeft) rotation = -20;
        else if (keys.ArrowDown && keys.ArrowRight) rotation = 20;
        else if (keys.ArrowDown && keys.ArrowLeft) rotation = 20;
         else if(keys.ArrowUp) rotation = -60;
        else if(keys.ArrowDown) rotation = 60


        player2.style.transform = `scaleX(${p2.facing === "left" ? -1 : 1}) rotate(${rotation}deg)`;
    }

    // Actualizar posiciones
    player1.style.left = p1.x + "px";
    player1.style.top = p1.y + "px";
    player2.style.left = p2.x + "px";
    player2.style.top = p2.y + "px";

    // --- Comida ---
    for (let i = foods.length - 1; i >= 0; i--) {
        let f = foods[i];
        f.style.top = (parseInt(f.style.top) + 3) + "px";
        if (p1.alive && collides(p1, f)) {
            p1.hunger = Math.min(100, p1.hunger + 10);
            gameContainer.removeChild(f);
            foods.splice(i, 1);
        } else if (p2.alive && collides(p2, f)) {
            p2.hunger = Math.min(100, p2.hunger + 10);
            gameContainer.removeChild(f);
            foods.splice(i, 1);
        } else if (parseInt(f.style.top) > gameContainer.clientHeight) {
            gameContainer.removeChild(f);
            foods.splice(i, 1);
        }
    }

    // --- Ataques ---
    if (keys.KeyF) attack(p1, p2);
    if (keys.NumpadDecimal) attack(p2, p1);

    // --- Dash jugador 1 ---
    if (keys.KeyG) {
        let dirX = 0, dirY = 0;
        if (keys.KeyW) dirY = -1;
        else if (keys.KeyS) dirY = 1;
        if (keys.KeyA) dirX = -1;
        else if (keys.KeyD) dirX = 1;
        if (dirX !== 0 || dirY !== 0) dash(p1, dirX, dirY);
    }

    // --- Dash jugador 2 ---
    if (keys.NumpadEnter) {
        let dirX = 0, dirY = 0;
        if (keys.ArrowUp) dirY = -1;
        else if (keys.ArrowDown) dirY = 1;
        if (keys.ArrowLeft) dirX = -1;
        else if (keys.ArrowRight) dirX = 1;
        if (dirX !== 0 || dirY !== 0) dash(p2, dirX, dirY);
    }

    if (p1.dashCooldown > 0) p1.dashCooldown--;
    if (p2.dashCooldown > 0) p2.dashCooldown--;

    requestAnimationFrame(update);
}

// ⚡ Dash
function dash(player, dirX, dirY) {
    if (player.dashing || player.dashCooldown > 0) return;
    player.dashing = true;
    const dashDistance = 100;
    const dashSteps = 10;
    const dashSpeed = 10;
    let step = 0;
    const moveX = (dirX * dashDistance) / dashSteps;
    const moveY = (dirY * dashDistance) / dashSteps;
    dashSound.play();

    const dashInterval = setInterval(() => {
        player.x += moveX;
        player.y += moveY;
        player.x = Math.max(0, Math.min(gameContainer.clientWidth - 50, player.x));
        player.y = Math.max(0, Math.min(gameContainer.clientHeight - 50, player.y));
        step++;
        if (step >= dashSteps) {
            clearInterval(dashInterval);
            player.dashing = false;
            player.dashCooldown = 50;
        }
    }, dashSpeed);
}

// 💨 Burbujas
function spawnBubble() {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");
    bubble.style.left = Math.random() * (gameContainer.clientWidth - 10) + "px";
    bubble.style.animationDuration = 3 + Math.random() * 4 + "s";
    gameContainer.appendChild(bubble);
    setTimeout(() => { gameContainer.removeChild(bubble); }, parseFloat(bubble.style.animationDuration) * 1000);
}

setInterval(spawnBubble, 500 + Math.random() * 500);

// 📏 Utilidades
function collides(player, food) {
    const px = player.x, py = player.y, fw = 30, fh = 30;
    return !(px > food.offsetLeft + fw || px + 50 < food.offsetLeft || py > food.offsetTop + fh || py + 50 < food.offsetTop);
}

function distance(p1, p2) {
    return Math.hypot(p1.x - p2.x, p1.y - p2.y);
}


const skinsBtn = document.getElementById('skinsButton')
// ya esta olverlay como = overlay
// ya esta playBtn como = playBtn
const skins = document.getElementById('skins')
const skinsImg = document.getElementById('skinsImg')
const skinPreview1 = document.getElementById('skinPreview1')
const skinPreview2 = document.getElementById('skinPreview2')
const leftSkinBtn = document.getElementById('nextSkin1')
const rightSkinBtn = document.getElementById('nextSkin2')
//ya el menu
const skinsSelected = {

    s0: "../assets/Fishes/PNG/cod.png",
    s1:  "../assets/Fishes/PNG/eel.png",
    s2: "../assets/Fishes/PNG/Moonscale_Bass.png",
    s3: "../assets/Fishes/PNG/lantern_fish.png", // default 2
    s4: "../assets/Fishes/PNG/silverfin_snapper.png" // default 1
}

const ExitBtnSkins = document.getElementById("ExitSkin")

skinsBtn.addEventListener('click',()=>{

    playBtn.style.display = "none"
    skinsBtn.style.display = "none"
    skinsImg.style.display = "none"

    skins.style.display = "block"


})


ExitBtnSkins.addEventListener('click',()=>[

    skins.style.display = "none",
    playBtn.style.display = "block",
    skinsBtn.style.display = "block",
    skinsImg.style.display = "block"

])

const skinKeys = Object.keys(skinsSelected);

// índices separados para cada jugador
let skinIndex1 = 3; // jugador 1
let skinIndex2 = 4; // jugador 2

// actualizar previews
function updateSkin1() {
    skinPreview1.src = skinsSelected[skinKeys[skinIndex1]];
    player2.src = skinsSelected[skinKeys[skinIndex1]];
}
function updateSkin2() {
    skinPreview2.src = skinsSelected[skinKeys[skinIndex2]];
    player1.src = skinsSelected[skinKeys[skinIndex2]];
}

// jugador 2 ← izquierda
leftSkinBtn.addEventListener("click", () => {
    skinIndex2 = (skinIndex2 - 1 + skinKeys.length) % skinKeys.length;
    updateSkin2();
});

// jugador 1 → derecha
rightSkinBtn.addEventListener("click", () => {
    skinIndex1 = (skinIndex1 + 1) % skinKeys.length;
    updateSkin1();
});

// iniciar ambos con la primera skin
updateSkin1();
updateSkin2();