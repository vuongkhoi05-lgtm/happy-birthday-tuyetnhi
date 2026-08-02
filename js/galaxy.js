/* =====================================
   GALAXY.JS
   Galaxy Background + Shooting Stars
===================================== */

const canvas = document.getElementById("galaxy-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
let shootingStars = [];

// Tạo bầu trời sao
function createStars() {
    stars = [];

    for (let i = 0; i < 250; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.2,
            alpha: Math.random(),
            speed: (Math.random() * 0.02) - 0.01
        });
    }
}

// Tạo sao băng
function triggerShootingStar() {
    shootingStars.push({
        x: Math.random() * canvas.width,
        y: -50,
        length: Math.random() * 80 + 60,
        speed: Math.random() * 8 + 6,
        alpha: 1
    });
}

// Vẽ toàn bộ galaxy
function drawGalaxy() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Vẽ sao
    stars.forEach(star => {

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.fill();

        star.alpha += star.speed;

        if (star.alpha >= 1 || star.alpha <= 0.2) {
            star.speed *= -1;
        }

    });

    // Vẽ sao băng
    for (let i = shootingStars.length - 1; i >= 0; i--) {

        const star = shootingStars[i];

        ctx.beginPath();
        ctx.strokeStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.lineWidth = 2;
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x - star.length, star.y + star.length);
        ctx.stroke();

        star.x += star.speed;
        star.y += star.speed;
        star.alpha -= 0.01;

        if (star.alpha <= 0) {
            shootingStars.splice(i, 1);
        }
    }

    requestAnimationFrame(drawGalaxy);
}

// Khởi tạo
createStars();
drawGalaxy();

// 3 giây xuất hiện sao băng
setInterval(triggerShootingStar, 3000);

// Resize màn hình
window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    createStars();

});