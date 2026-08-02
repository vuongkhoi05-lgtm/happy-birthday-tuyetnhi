document.addEventListener('DOMContentLoaded', () => {

    // =========================
    // STEP 1: LOADING SCREEN
    // =========================
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');

        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
            }, 1000);
        }
    }, 6000);

    // =========================
    // STEP 2: OPEN MY GIFT
    // =========================
    const openBtn = document.getElementById('open-gift-btn');
    const heroSection = document.getElementById('hero-section');
    const mainContent = document.getElementById('main-content');

    if (openBtn) {
        openBtn.addEventListener('click', () => {

            if (typeof playMainMusic === "function") {
                playMainMusic();
            }

            if (typeof triggerShootingStar === "function") {
                triggerShootingStar();
            }

            heroSection?.classList.add('hidden');
            mainContent?.classList.remove('hidden');

            if (typeof confetti === "function") {
                confetti({
                    particleCount: 80,
                    spread: 60,
                    origin: { y: 0.7 }
                });
            }
        });
    }

    // =========================
    // STEP 3: COUNTDOWN
    // =========================
    const birthdayDate = new Date("September 1, 2026 00:00:00").getTime();

    const countdown = setInterval(() => {

        const now = new Date().getTime();
        const distance = birthdayDate - now;

        if (distance < 0) {

            clearInterval(countdown);

            document.getElementById('timer')?.classList.add('hidden');
            document.getElementById('birthday-celebration-text')?.classList.remove('hidden');

            if (typeof confetti === "function") {
                confetti({
                    particleCount: 150,
                    spread: 100
                });
            }

            return;
        }

        document.getElementById('days').innerText =
            String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');

        document.getElementById('hours').innerText =
            String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');

        document.getElementById('mins').innerText =
            String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');

        document.getElementById('secs').innerText =
            String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');

    }, 1000);

    // =========================
    // STEP 4: LETTER
    // =========================
    const letterText =
`Gửi em, cô gái bước sang tuổi 19...

Chúc mừng sinh nhật Trương Tuyết Nhi!

Chúc em luôn mạnh khỏe, hạnh phúc, bình an và luôn mỉm cười.

Hy vọng tuổi 19 sẽ là một hành trình thật đẹp với thật nhiều kỷ niệm đáng nhớ.

Chúc mừng sinh nhật! ❤️`;

    const openEnvelopeBtn = document.getElementById('open-envelope-btn');
    const letterContent = document.getElementById('letter-content');
    const typedText = document.getElementById('typed-text');

    let index = 0;

    if (openEnvelopeBtn) {

        openEnvelopeBtn.addEventListener('click', () => {

            openEnvelopeBtn.classList.add('hidden');
            letterContent?.classList.remove('hidden');

            function typeWriter() {

                if (index < letterText.length) {

                    typedText.innerHTML +=
                        letterText.charAt(index) === "\n"
                            ? "<br>"
                            : letterText.charAt(index);

                    index++;

                    setTimeout(typeWriter, 40);
                }
            }

            typeWriter();

        });

    }

    // =========================
    // STEP 5: CAKE
    // =========================
    const blowBtn = document.getElementById('blow-btn');
    const flame = document.getElementById('candle-flame');

    if (blowBtn) {

        blowBtn.addEventListener('click', () => {

            if (flame) {
                flame.style.display = "none";
            }

            if (typeof confetti === "function") {

                confetti({
                    particleCount: 120,
                    spread: 80
                });

            }

            alert("🕯 Chúc điều ước của em sẽ thành hiện thực!");

        });

    }

    // =========================
    // STEP 6: GIFT BOX
    // =========================
    const giftBox = document.getElementById('gift-box');
    const giftMessage = document.getElementById('gift-message');

    if (giftBox) {

        giftBox.addEventListener('click', () => {

            giftBox.classList.add('hidden');
            giftMessage?.classList.remove('hidden');

            for (let i = 0; i < 25; i++) {

                setTimeout(() => {

                    const heart = document.createElement("div");

                    heart.className = "floating-heart";
                    heart.innerHTML = "❤️";
                    heart.style.left = Math.random() * 100 + "vw";
                    heart.style.bottom = "0";

                    document.body.appendChild(heart);

                    setTimeout(() => {
                        heart.remove();
                    }, 4000);

                }, i * 150);

            }

        });

    }

    // =========================
    // STEP 7: ENDING
    // =========================
    const wishBtn = document.getElementById('wish-btn');
    const endingOverlay = document.getElementById('ending-overlay');

    if (wishBtn) {

        wishBtn.addEventListener('click', () => {

            if (typeof transitionToEndingMusic === "function") {
                transitionToEndingMusic();
            }

            for (let i = 0; i < 5; i++) {

                if (typeof triggerShootingStar === "function") {

                    setTimeout(triggerShootingStar, i * 300);

                }

            }

            setTimeout(() => {

                endingOverlay?.classList.remove('hidden');

                document.getElementById('ending-text-1').innerText =
                    "Có lẽ món quà đẹp nhất không phải là những gì anh có thể tặng...";

                setTimeout(() => {

                    document.getElementById('ending-text-2').innerText =
                        "Mà là được nhìn thấy em mỉm cười trong ngày đặc biệt này.";

                }, 3500);

                setTimeout(() => {

                    document.getElementById('ending-text-3').innerText =
                        "Chúc mừng sinh nhật tuổi 19 ❤️";

                    if (typeof confetti === "function") {

                        setInterval(() => {

                            confetti({
                                particleCount: 50,
                                spread: 360,
                                startVelocity: 30,
                                origin: {
                                    x: Math.random(),
                                    y: Math.random() - 0.2
                                }
                            });

                        }, 1500);

                    }

                }, 7000);

            }, 1500);

        });

    }

});