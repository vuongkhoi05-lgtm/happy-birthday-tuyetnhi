<<<<<<< HEAD
const canvas = document.getElementById('galaxy-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
let shootingStars = [];

// Tạo danh sách các vì sao
for (let i = 0; i < 250; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        alpha: Math.random(),
        speed: Math.random() * 0.01 + 0.005
    });
}

// Hàm kích hoạt sao băng
function triggerShootingStar() {
    shootingStars.push({
        x: Math.random() * canvas.width,
        y: 0,
        length: Math.random() * 80 + 50,
        speed: Math.random() * 10 + 6,
        alpha: 1
    });
}

function drawGalaxy() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Vẽ sao đêm
    stars.forEach(star => {
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) star.speed = -star.speed;
    });

    // Vẽ sao băng
    shootingStars.forEach((star, index) => {
        ctx.strokeStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x - star.length, star.y + star.length);
        ctx.stroke();

        star.x += star.speed;
        star.y += star.speed;
        star.alpha -= 0.01;

        if (star.alpha <= 0) shootingStars.splice(index, 1);
    });

    requestAnimationFrame(drawGalaxy);
}

drawGalaxy();
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
=======
const canvas = document.getElementById('galaxy-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
let shootingStars = [];

// Tạo danh sách các vì sao
for (let i = 0; i < 250; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        alpha: Math.random(),
        speed: Math.random() * 0.01 + 0.005
    });
}

// Hàm kích hoạt sao băng
function triggerShootingStar() {
    shootingStars.push({
        x: Math.random() * canvas.width,
        y: 0,
        length: Math.random() * 80 + 50,
        speed: Math.random() * 10 + 6,
        alpha: 1
    });
}

function drawGalaxy() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Vẽ sao đêm
    stars.forEach(star => {
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) star.speed = -star.speed;
    });

    // Vẽ sao băng
    shootingStars.forEach((star, index) => {
        ctx.strokeStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x - star.length, star.y + star.length);
        ctx.stroke();

        star.x += star.speed;
        star.y += star.speed;
        star.alpha -= 0.01;

        if (star.alpha <= 0) shootingStars.splice(index, 1);
    });

    requestAnimationFrame(drawGalaxy);
}

drawGalaxy();
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
>>>>>>> 4090006e13d7069a27c1239cf18938e99233ee2c
});