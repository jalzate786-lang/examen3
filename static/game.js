const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = {
    x: 100,
    y: 100,
    size: 40,
    color: "lime",
    speed: 5
};

const enemy = {
    x: 600,
    y: 300,
    size: 40,
    color: "red",
    speed: 2
};

const keys = {};

document.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
});

document.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

function movePlayer() {

    if(keys["w"]) player.y -= player.speed;
    if(keys["s"]) player.y += player.speed;
    if(keys["a"]) player.x -= player.speed;
    if(keys["d"]) player.x += player.speed;

}

function moveEnemy() {

    if(enemy.x < player.x) enemy.x += enemy.speed;
    if(enemy.x > player.x) enemy.x -= enemy.speed;

    if(enemy.y < player.y) enemy.y += enemy.speed;
    if(enemy.y > player.y) enemy.y -= enemy.speed;
}

function collision(a, b) {
    return (
        a.x < b.x + b.size &&
        a.x + a.size > b.x &&
        a.y < b.y + b.size &&
        a.y + a.size > b.y
    );
}

function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.size, player.size);

    ctx.fillStyle = enemy.color;
    ctx.fillRect(enemy.x, enemy.y, enemy.size, enemy.size);

    movePlayer();
    moveEnemy();

    if(collision(player, enemy)) {
        alert("💀 Perdiste");
        location.reload();
    }

    requestAnimationFrame(draw);
}

draw();
