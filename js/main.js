<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', () => {

    // STEP 1: LOADING SCREEN (Tự tắt sau 6s)
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => loadingScreen.classList.add('hidden'), 1000);
    }, 6000);

    // STEP 2: NHẤN "OPEN MY GIFT"
    const openBtn = document.getElementById('open-gift-btn');
    const heroSection = document.getElementById('hero-section');
    const mainContent = document.getElementById('main-content');

    openBtn.addEventListener('click', () => {
        playMainMusic(); // Bật nhạc
        triggerShootingStar(); // Bắt đầu hiệu ứng sao băng

        heroSection.classList.add('hidden');
        mainContent.classList.remove('hidden');
        
        // Pháo hoa nhỏ chúc mừng
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
    });

    // STEP 3: ĐỒNG HỒ ĐẾM NGƯỢC
    const birthdayDate = new Date("September 1, 2026 00:00:00").getTime();
    
    const countdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = birthdayDate - now;

        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById('timer').classList.add('hidden');
            document.getElementById('birthday-celebration-text').classList.remove('hidden');
            confetti({ particleCount: 150, spread: 100 });
            return;
        }

        document.getElementById('days').innerText = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
        document.getElementById('hours').innerText = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        document.getElementById('mins').innerText = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        document.getElementById('secs').innerText = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');
    }, 1000);

    // STEP 6: LÁ THƯ GÕ CHỮ (Bạn thay đổi nội dung thư ở đây)
    const letterText = `Gửi em, cô gái bước sang tuổi 19...\n\n` +
    `Chúc mừng sinh nhật Trương Tuyết Nhi! Hôm nay em chính thức bước sang tuổi 19 – độ tuổi đẹp nhất của thanh xuân, nơi những ước mơ còn dang dở và cả một bầu trời tương lai đang rộng mở phía trước.\n\n` +
    `Từ tận đáy lòng, anh mong em luôn mạnh khỏe, bình an và mãi giữ được nụ cười trong trẻo như bây giờ. Cuộc sống dù có lúc nắng đẹp hay giông bão, hy vọng em sẽ luôn đủ mạnh mẽ để vượt qua tất cả.\n\n` +
    `Cảm ơn em vì đã xuất hiện. Hãy sống hết mình, cười thật nhiều và theo đuổi những điều em yêu thích nhé.\n\n` +
    `Chúc mừng sinh nhật tuổi 19, cô gái đặc biệt! ❤️`;
    
    const openEnvelopeBtn = document.getElementById('open-envelope-btn');
    const letterContent = document.getElementById('letter-content');
    const typedTextElement = document.getElementById('typed-text');
    let charIdx = 0;

    openEnvelopeBtn.addEventListener('click', () => {
        openEnvelopeBtn.classList.add('hidden');
        letterContent.classList.remove('hidden');
        
        function typeWriter() {
            if (charIdx < letterText.length) {
                typedTextElement.innerHTML += letterText.charAt(charIdx) === '\n' ? '<br>' : letterText.charAt(charIdx);
                charIdx++;
                setTimeout(typeWriter, 45);
            }
        }
        typeWriter();
    });

    // STEP 7: BÁNH SINH NHẬT & THỔI NẾN
    const blowBtn = document.getElementById('blow-btn');
    const flame = document.getElementById('candle-flame');

    blowBtn.addEventListener('click', () => {
        flame.style.display = 'none'; // Tắt ngọn lửa
        confetti({ particleCount: 120, spread: 80 });
        alert("🕯 Ngọn nến đã tắt! Điều ước của Tuyết Nhi đang bay lên bầu trời sao... ✨");
    });

    // STEP 8: HỘP QUÀ & TRÁI TIM BAY
    const giftBox = document.getElementById('gift-box');
    const giftMessage = document.getElementById('gift-message');

    giftBox.addEventListener('click', () => {
        giftBox.classList.add('hidden');
        giftMessage.classList.remove('hidden');
        
        // Tạo 25 trái tim bay lên
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'floating-heart';
                heart.innerHTML = '❤️';
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.bottom = '0';
                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), 4000);
            }, i * 150);
        }
    });

    // STEP 10: MAKE A WISH & ENDING OVERLAY
    const wishBtn = document.getElementById('wish-btn');
    const endingOverlay = document.getElementById('ending-overlay');

    wishBtn.addEventListener('click', () => {
        // Bắn liên tiếp sao băng & chuyển nhạc
        for(let i = 0; i < 5; i++) setTimeout(triggerShootingStar, i * 300);
        
        transitionToEndingMusic(); // Chuyển sang nhạc nhẹ ending

        setTimeout(() => {
            endingOverlay.classList.remove('hidden');
            
            // Hiện 3 câu kết thúc lần lượt
            const t1 = "Có lẽ món quà đẹp nhất không phải là những gì anh có thể tặng...";
            const t2 = "Mà là được nhìn thấy em mỉm cười trong ngày đặc biệt này.";
            const t3 = "Chúc mừng sinh nhật tuổi 19, Trương Tuyết Nhi! ❤️";

            document.getElementById('ending-text-1').innerText = t1;
            setTimeout(() => document.getElementById('ending-text-2').innerText = t2, 3500);
            setTimeout(() => {
                document.getElementById('ending-text-3').innerText = t3;
                // Bắn pháo hoa đại tiệc ở màn kết thúc
                setInterval(() => {
                    confetti({ particleCount: 50, startVelocity: 30, spread: 360, origin: { x: Math.random(), y: Math.random() - 0.2 } });
                }, 1500);
            }, 7000);
        }, 1500);
    });
=======
document.addEventListener('DOMContentLoaded', () => {

    // STEP 1: LOADING SCREEN (Tự tắt sau 6s)
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => loadingScreen.classList.add('hidden'), 1000);
    }, 6000);

    // STEP 2: NHẤN "OPEN MY GIFT"
    const openBtn = document.getElementById('open-gift-btn');
    const heroSection = document.getElementById('hero-section');
    const mainContent = document.getElementById('main-content');

    openBtn.addEventListener('click', () => {
        playMainMusic(); // Bật nhạc
        triggerShootingStar(); // Bắt đầu hiệu ứng sao băng

        heroSection.classList.add('hidden');
        mainContent.classList.remove('hidden');
        
        // Pháo hoa nhỏ chúc mừng
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
    });

    // STEP 3: ĐỒNG HỒ ĐẾM NGƯỢC
    const birthdayDate = new Date("September 1, 2026 00:00:00").getTime();
    
    const countdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = birthdayDate - now;

        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById('timer').classList.add('hidden');
            document.getElementById('birthday-celebration-text').classList.remove('hidden');
            confetti({ particleCount: 150, spread: 100 });
            return;
        }

        document.getElementById('days').innerText = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
        document.getElementById('hours').innerText = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        document.getElementById('mins').innerText = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        document.getElementById('secs').innerText = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');
    }, 1000);

    // STEP 6: LÁ THƯ GÕ CHỮ (Bạn thay đổi nội dung thư ở đây)
    const letterText = `Gửi em, cô gái bước sang tuổi 19...\n\n` +
    `Chúc mừng sinh nhật Trương Tuyết Nhi! Hôm nay em chính thức bước sang tuổi 19 – độ tuổi đẹp nhất của thanh xuân, nơi những ước mơ còn dang dở và cả một bầu trời tương lai đang rộng mở phía trước.\n\n` +
    `Từ tận đáy lòng, anh mong em luôn mạnh khỏe, bình an và mãi giữ được nụ cười trong trẻo như bây giờ. Cuộc sống dù có lúc nắng đẹp hay giông bão, hy vọng em sẽ luôn đủ mạnh mẽ để vượt qua tất cả.\n\n` +
    `Cảm ơn em vì đã xuất hiện. Hãy sống hết mình, cười thật nhiều và theo đuổi những điều em yêu thích nhé.\n\n` +
    `Chúc mừng sinh nhật tuổi 19, cô gái đặc biệt! ❤️`;
    
    const openEnvelopeBtn = document.getElementById('open-envelope-btn');
    const letterContent = document.getElementById('letter-content');
    const typedTextElement = document.getElementById('typed-text');
    let charIdx = 0;

    openEnvelopeBtn.addEventListener('click', () => {
        openEnvelopeBtn.classList.add('hidden');
        letterContent.classList.remove('hidden');
        
        function typeWriter() {
            if (charIdx < letterText.length) {
                typedTextElement.innerHTML += letterText.charAt(charIdx) === '\n' ? '<br>' : letterText.charAt(charIdx);
                charIdx++;
                setTimeout(typeWriter, 45);
            }
        }
        typeWriter();
    });

    // STEP 7: BÁNH SINH NHẬT & THỔI NẾN
    const blowBtn = document.getElementById('blow-btn');
    const flame = document.getElementById('candle-flame');

    blowBtn.addEventListener('click', () => {
        flame.style.display = 'none'; // Tắt ngọn lửa
        confetti({ particleCount: 120, spread: 80 });
        alert("🕯 Ngọn nến đã tắt! Điều ước của Tuyết Nhi đang bay lên bầu trời sao... ✨");
    });

    // STEP 8: HỘP QUÀ & TRÁI TIM BAY
    const giftBox = document.getElementById('gift-box');
    const giftMessage = document.getElementById('gift-message');

    giftBox.addEventListener('click', () => {
        giftBox.classList.add('hidden');
        giftMessage.classList.remove('hidden');
        
        // Tạo 25 trái tim bay lên
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'floating-heart';
                heart.innerHTML = '❤️';
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.bottom = '0';
                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), 4000);
            }, i * 150);
        }
    });

    // STEP 10: MAKE A WISH & ENDING OVERLAY
    const wishBtn = document.getElementById('wish-btn');
    const endingOverlay = document.getElementById('ending-overlay');

    wishBtn.addEventListener('click', () => {
        // Bắn liên tiếp sao băng & chuyển nhạc
        for(let i = 0; i < 5; i++) setTimeout(triggerShootingStar, i * 300);
        
        transitionToEndingMusic(); // Chuyển sang nhạc nhẹ ending

        setTimeout(() => {
            endingOverlay.classList.remove('hidden');
            
            // Hiện 3 câu kết thúc lần lượt
            const t1 = "Có lẽ món quà đẹp nhất không phải là những gì anh có thể tặng...";
            const t2 = "Mà là được nhìn thấy em mỉm cười trong ngày đặc biệt này.";
            const t3 = "Chúc mừng sinh nhật tuổi 19, Trương Tuyết Nhi! ❤️";

            document.getElementById('ending-text-1').innerText = t1;
            setTimeout(() => document.getElementById('ending-text-2').innerText = t2, 3500);
            setTimeout(() => {
                document.getElementById('ending-text-3').innerText = t3;
                // Bắn pháo hoa đại tiệc ở màn kết thúc
                setInterval(() => {
                    confetti({ particleCount: 50, startVelocity: 30, spread: 360, origin: { x: Math.random(), y: Math.random() - 0.2 } });
                }, 1500);
            }, 7000);
        }, 1500);
    });
>>>>>>> 4090006e13d7069a27c1239cf18938e99233ee2c
});