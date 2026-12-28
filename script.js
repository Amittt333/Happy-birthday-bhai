document.addEventListener('DOMContentLoaded', () => {
    const enterBtn = document.getElementById('enter-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('music-toggle');
    const surpriseBtn = document.getElementById('surprise-btn');

    // 1. Enter Website Logic
    enterBtn.addEventListener('click', () => {
        // Fade out welcome screen
        welcomeScreen.style.transition = 'opacity 1s ease';
        welcomeScreen.style.opacity = '0';
        
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            // Start music
            bgMusic.play().catch(error => console.log("Autoplay blocked"));
            musicToggle.innerText = "⏸ Pause Music";
        }, 1000);
    });

    // 2. Music Toggle
    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicToggle.innerText = "⏸ Pause Music";
        } else {
            bgMusic.pause();
            musicToggle.innerText = "🎵 Play Music";
        }
    });

    // 3. Create Floating Particles (Hearts & Gold)
    function createParticle() {
        const particles = ['❤️', '✨', '⭐', '🟡'];
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = '100vh';
        particle.style.fontSize = Math.random() * 20 + 10 + 'px';
        particle.style.color = 'var(--champagne-gold)';
        particle.style.opacity = Math.random();
        particle.style.duration = Math.random() * 3 + 2 + 's';
        
        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 5000);
    }

    setInterval(createParticle, 300);

    // 4. Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // 5. Surprise Button Logic
    surpriseBtn.addEventListener('click', () => {
        // Trigger confetti effect
        for(let i=0; i<50; i++) {
            setTimeout(createConfetti, i * 20);
        }
        
        surpriseBtn.innerText = "Happy Birthday! 🥂";
        surpriseBtn.style.background = "var(--soft-gold)";
        
        // Animate cake and gift
        document.getElementById('cake').style.transform = 'scale(1.2)';
        document.getElementById('gift').style.transform = 'rotate(10deg) scale(1.1)';
    });

    function createConfetti() {
        const confeti = document.createElement('div');
        confeti.classList.add('particle');
        confeti.innerHTML = '🎊';
        confeti.style.left = Math.random() * 100 + 'vw';
        confeti.style.top = '100vh';
        confeti.style.fontSize = '20px';
        document.body.appendChild(confeti);
        setTimeout(() => confeti.remove(), 4000);
    }
});
