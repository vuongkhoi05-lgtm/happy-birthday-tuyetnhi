/* =====================================
   MUSIC.JS
===================================== */

const bgMusic = document.getElementById("bg-music");
const endMusic = document.getElementById("end-music");

// Phát nhạc nền
function playMainMusic() {
    if (!bgMusic) return;

    bgMusic.volume = 0.5;

    bgMusic.play().catch((error) => {
        console.log("Không thể phát nhạc:", error);
    });
}

// Chuyển sang nhạc kết thúc (Cross Fade)
function transitionToEndingMusic() {

    if (!bgMusic || !endMusic) return;

    const fadeOut = setInterval(() => {

        if (bgMusic.volume > 0.05) {

            bgMusic.volume -= 0.05;

        } else {

            clearInterval(fadeOut);

            bgMusic.pause();
            bgMusic.currentTime = 0;

            endMusic.volume = 0;
            endMusic.play();

            const fadeIn = setInterval(() => {

                if (endMusic.volume < 0.6) {

                    endMusic.volume += 0.05;

                } else {

                    endMusic.volume = 0.6;
                    clearInterval(fadeIn);

                }

            }, 150);

        }

    }, 150);

}