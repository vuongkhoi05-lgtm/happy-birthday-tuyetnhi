document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // DOM ELEMENTS
    // =========================

    const loadingScreen = document.getElementById("loading-screen");
    const heroSection = document.getElementById("hero-section");
    const mainContent = document.getElementById("main-content");

    const openBtn = document.getElementById("open-gift-btn");

    const timer = document.getElementById("timer");
    const birthdayText = document.getElementById("birthday-celebration-text");

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const mins = document.getElementById("mins");
    const secs = document.getElementById("secs");

    // =========================
    // STEP 1
    // LOADING
    // =========================

    setTimeout(() => {

        if (!loadingScreen) return;

        loadingScreen.style.opacity = "0";

        setTimeout(() => {

            loadingScreen.classList.add("hidden");

            if (heroSection) {
                heroSection.classList.remove("hidden");
            }

        },1000);

    },6000);

    // =========================
    // STEP 2
    // OPEN GIFT
    // =========================

    if(openBtn){

        openBtn.addEventListener("click",()=>{

            if(typeof playMainMusic==="function"){
                playMainMusic();
            }

            if(typeof triggerShootingStar==="function"){
                triggerShootingStar();
            }

            heroSection?.classList.add("hidden");
            mainContent?.classList.remove("hidden");

            if(typeof confetti==="function"){

                confetti({
                    particleCount:80,
                    spread:70,
                    origin:{y:0.7}
                });

            }

        });

    }

    // =========================
    // STEP 3
    // COUNTDOWN
    // =========================

    const birthdayDate = new Date("September 1, 2026 00:00:00").getTime();

    const countdown = setInterval(()=>{

        const now = Date.now();

        const distance = birthdayDate - now;

        if(distance<=0){

            clearInterval(countdown);

            timer?.classList.add("hidden");
            birthdayText?.classList.remove("hidden");

            if(typeof confetti==="function"){

                confetti({
                    particleCount:200,
                    spread:120
                });

            }

            return;

        }

        days.textContent = String(Math.floor(distance/(1000*60*60*24))).padStart(2,"0");

        hours.textContent = String(
            Math.floor(
                (distance%(1000*60*60*24))
                /(1000*60*60)
            )
        ).padStart(2,"0");

        mins.textContent = String(
            Math.floor(
                (distance%(1000*60*60))
                /(1000*60)
            )
        ).padStart(2,"0");

        secs.textContent = String(
            Math.floor(
                (distance%(1000*60))
                /1000
            )
        ).padStart(2,"0");

    },1000);
    // =========================
    // STEP 4
    // LETTER
    // =========================

    const letterText = `
Gửi Nhi – cô gái bước sang tuổi 19.

Chúc mừng sinh nhật em!

Hôm nay em chính thức bước sang tuổi 19 – độ tuổi đẹp nhất của thanh xuân, nơi những ước mơ còn dang dở và cả một bầu trời tương lai đang rộng mở phía trước.

Từ tận đáy lòng, anh chỉ mong em luôn mạnh khỏe, bình an và mãi giữ được nụ cười trong trẻo như bây giờ.

Cuộc sống sẽ có những ngày nắng đẹp, cũng sẽ có những lúc giông bão, nhưng anh hy vọng em sẽ luôn đủ mạnh mẽ để vượt qua tất cả và đủ dịu dàng để yêu thương chính mình.

Cảm ơn em vì đã xuất hiện.

Để thanh xuân của ai đó có thêm một người đáng nhớ.

Dù sau này mỗi người có đi trên một con đường riêng, anh vẫn mong em sẽ gặp được những điều tốt đẹp nhất.

Gặp đúng người biết trân trọng em.

Và sống một cuộc đời thật hạnh phúc.

Tuổi 19 chỉ đến một lần trong đời.

Hãy sống hết mình.

Cười thật nhiều.

Theo đuổi những điều em yêu thích.

Đừng bao giờ từ bỏ ước mơ của mình.

❤️ Chúc mừng sinh nhật tuổi 19 ❤️

Mong rằng mỗi ngọn nến em thổi hôm nay sẽ mang theo một điều ước thành hiện thực.

Sinh nhật vui vẻ nhé!

🎂 Trương Tuyết Nhi 🎂
`;

    const openEnvelopeBtn = document.getElementById("open-envelope-btn");
    const letterContent = document.getElementById("letter-content");
    const typedText = document.getElementById("typed-text");

    let typingIndex = 0;
    let typingRunning = false;

    function typeWriter(){

        if(!typedText) return;

        if(typingIndex >= letterText.length){
            typingRunning = false;
            return;
        }

        const char = letterText.charAt(typingIndex);

        typedText.innerHTML +=
            char === "\n"
                ? "<br>"
                : char;

        typingIndex++;

        setTimeout(typeWriter,35);

    }

    if(openEnvelopeBtn){

        openEnvelopeBtn.addEventListener("click",()=>{

            if(typingRunning) return;

            typingRunning = true;

            openEnvelopeBtn.classList.add("hidden");

            letterContent?.classList.remove("hidden");

            typedText.innerHTML="";

            typingIndex=0;

            typeWriter();

        });

    }
        // =========================
    // STEP 5
    // BIRTHDAY CAKE
    // =========================

    const blowBtn = document.getElementById("blow-btn");
    const flame = document.getElementById("candle-flame");

    if (blowBtn) {

        blowBtn.addEventListener("click", () => {

            if (flame) {
                flame.style.display = "none";
            }

            if (typeof confetti === "function") {

                confetti({
                    particleCount: 150,
                    spread: 100,
                    origin: {
                        y: 0.7
                    }
                });

            }

            setTimeout(() => {

                alert("🕯 Chúc điều ước của em sẽ thành hiện thực ❤️");

            }, 300);

        });

    }

    // =========================
    // STEP 6
    // GIFT BOX
    // =========================

    const giftBox = document.getElementById("gift-box");
    const giftMessage = document.getElementById("gift-message");

    if (giftBox) {

        giftBox.addEventListener("click", () => {

            giftBox.classList.add("hidden");

            giftMessage?.classList.remove("hidden");

            // =====================
            // Floating Hearts
            // =====================

            for (let i = 0; i < 30; i++) {

                setTimeout(() => {

                    const heart = document.createElement("div");

                    heart.className = "floating-heart";

                    heart.innerHTML = ["❤️","💖","💕","💗","💝"][
                        Math.floor(Math.random()*5)
                    ];

                    heart.style.left = Math.random()*100 + "vw";

                    heart.style.fontSize =
                        (18 + Math.random()*20) + "px";

                    heart.style.bottom = "-20px";

                    document.body.appendChild(heart);

                    setTimeout(()=>{

                        heart.remove();

                    },4000);

                },i*120);

            }

            // =====================
            // Confetti
            // =====================

            if(typeof confetti==="function"){

                confetti({

                    particleCount:180,

                    spread:120

                });

            }

            // =====================
            // Open Gift Link
            // =====================

            setTimeout(()=>{

                window.open(

                    "https://cinelove.me/s/80ebc615-6e06-4034-a0df-f5ea96f46a10",

                    "_blank"

                );

            },2500);

        });

    }
        // =========================
    // STEP 7
    // MAKE A WISH
    // =========================

    const wishBtn = document.getElementById("wish-btn");
    const endingOverlay = document.getElementById("ending-overlay");

    const endingText1 = document.getElementById("ending-text-1");
    const endingText2 = document.getElementById("ending-text-2");
    const endingText3 = document.getElementById("ending-text-3");

    if (wishBtn) {

        wishBtn.addEventListener("click", () => {

            // Đổi nhạc kết thúc
            if (typeof transitionToEndingMusic === "function") {
                transitionToEndingMusic();
            }

            // Bắn sao
            if (typeof triggerShootingStar === "function") {

                for (let i = 0; i < 8; i++) {

                    setTimeout(() => {

                        triggerShootingStar();

                    }, i * 250);

                }

            }

            // Hiệu ứng confetti mở đầu
            if (typeof confetti === "function") {

                confetti({

                    particleCount: 250,

                    spread: 180,

                    origin: {
                        y: 0.6
                    }

                });

            }

            // Hiện overlay

            setTimeout(() => {

                endingOverlay?.classList.remove("hidden");

                if (endingText1)
                    endingText1.innerHTML =
                        "Có lẽ món quà đẹp nhất không phải là những gì anh có thể tặng...";

            }, 1200);

            // Câu 2

            setTimeout(() => {

                if (endingText2)
                    endingText2.innerHTML =
                        "Mà là được nhìn thấy em mỉm cười trong ngày đặc biệt này ❤️";

            }, 4500);

            // Câu 3

            setTimeout(() => {

                if (endingText3)
                    endingText3.innerHTML =
                        "🎂 Happy Birthday Trương Tuyết Nhi 🎂";

            }, 8000);

            // Pháo hoa liên tục

            if (typeof confetti === "function") {

                const interval = setInterval(() => {

                    confetti({

                        particleCount: 35,

                        spread: 360,

                        startVelocity: 35,

                        origin: {

                            x: Math.random(),

                            y: Math.random() - 0.2

                        }

                    });

                }, 1500);

                // Sau 30 giây dừng

                setTimeout(() => {

                    clearInterval(interval);

                }, 30000);

            }

        });

    }

});
    // =========================
    // STEP 8
    // GALLERY LIGHTBOX
    // =========================

    const galleryImages = document.querySelectorAll(".gallery-img");

    galleryImages.forEach(img => {

        img.addEventListener("click", () => {

            const overlay = document.createElement("div");

            overlay.style.position = "fixed";
            overlay.style.left = "0";
            overlay.style.top = "0";
            overlay.style.width = "100%";
            overlay.style.height = "100%";
            overlay.style.background = "rgba(0,0,0,.9)";
            overlay.style.display = "flex";
            overlay.style.justifyContent = "center";
            overlay.style.alignItems = "center";
            overlay.style.zIndex = "99999";
            overlay.style.cursor = "zoom-out";

            const image = document.createElement("img");

            image.src = img.src;
            image.style.maxWidth = "90%";
            image.style.maxHeight = "90%";
            image.style.borderRadius = "15px";
            image.style.boxShadow = "0 0 30px rgba(255,255,255,.4)";

            overlay.appendChild(image);

            overlay.addEventListener("click", () => {

                overlay.remove();

            });

            document.body.appendChild(overlay);

        });

    });

    // =========================
    // STEP 9
    // AUTO SHOOTING STAR
    // =========================

    if (typeof triggerShootingStar === "function") {

        setInterval(() => {

            triggerShootingStar();

        }, 12000);

    }

    // =========================
    // STEP 10
    // SECTION FADE IN
    // =========================

    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.animate([
                    {
                        opacity: 0,
                        transform: "translateY(60px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ], {

                    duration: 900,
                    fill: "forwards"

                });

            }

        });

    }, {

        threshold: .2

    });

    sections.forEach(section => {

        observer.observe(section);

    });

    // =========================
    // STEP 11
    // PRELOAD IMAGES
    // =========================

    const preloadImages = [

        "images/baby.jpg",
        "images/now.jpg",
        "images/photo1.jpg",
        "images/photo2.jpg",
        "images/photo3.jpg",
        "images/photo4.jpg",
        "images/photo5.jpg",
        "images/photo6.jpg"

    ];

    preloadImages.forEach(src => {

        const img = new Image();

        img.src = src;

    });

    // =========================
    // STEP 12
    // PRELOAD MUSIC
    // =========================

    const bgMusic = document.getElementById("bg-music");
    const endMusic = document.getElementById("end-music");

    if (bgMusic) bgMusic.load();
    if (endMusic) endMusic.load();

    console.log(
        "%c🎂 Happy Birthday Website Loaded Successfully ❤️",
        "color:#ff4b72;font-size:18px;font-weight:bold;"
    );

