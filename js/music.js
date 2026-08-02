<<<<<<< HEAD
const bgMusic = document.getElementById('bg-music');
const endMusic = document.getElementById('end-music');

// Bắt đầu phát nhạc chính
function playMainMusic() {
    if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.log("Lỗi autoplay:", e));
    }
}

// Chuyển mượt sang nhạc kết thúc (Cross-fade)
function transitionToEndingMusic() {
    let fadeOut = setInterval(() => {
        if (bgMusic.volume > 0.05) {
            bgMusic.volume -= 0.05;
        } else {
            clearInterval(fadeOut);
            bgMusic.pause();
            if (endMusic) {
                endMusic.volume = 0.6;
                endMusic.play();
            }
        }
    }, 150);
=======
const bgMusic = document.getElementById('bg-music');
const endMusic = document.getElementById('end-music');

// Bắt đầu phát nhạc chính
function playMainMusic() {
    if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.log("Lỗi autoplay:", e));
    }
}

// Chuyển mượt sang nhạc kết thúc (Cross-fade)
function transitionToEndingMusic() {
    let fadeOut = setInterval(() => {
        if (bgMusic.volume > 0.05) {
            bgMusic.volume -= 0.05;
        } else {
            clearInterval(fadeOut);
            bgMusic.pause();
            if (endMusic) {
                endMusic.volume = 0.6;
                endMusic.play();
            }
        }
    }, 150);
>>>>>>> 4090006e13d7069a27c1239cf18938e99233ee2c
}