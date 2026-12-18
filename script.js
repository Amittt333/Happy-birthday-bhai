
const surpriseBtn = document.getElementById("surpriseBtn");
const openGift = document.getElementById("openGift");
const gift = document.getElementById("gift");
const message = document.getElementById("message");

surpriseBtn.addEventListener("click", () => {
  document.getElementById("surprise").scrollIntoView({
    behavior: "smooth"
  });
});

openGift.addEventListener("click", () => {
  gift.classList.add("open");

  setTimeout(() => {
    message.classList.add("show");
    launchConfetti();
  }, 700);
});

// Background Music
const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play().then(() => {
      musicBtn.textContent = "♫ Pause Music";
    }).catch(() => {
      musicBtn.textContent = "Music unavailable";
    });
  } else {
    music.pause();
    musicBtn.textContent = "♫ Music";
  }
});

// Floating particles
const particles = document.getElementById("particles");

for (let i = 0; i < 35; i++) {
  const p = document.createElement("span");
  p.className = "particle";
  p.textContent = "✦";
  p.style.left = Math.random() * 100 + "%";
  p.style.top = Math.random() * 100 + "%";
  p.style.animationDelay = Math.random() * 5 + "s";
  p.style.fontSize = (8 + Math.random() * 12) + "px";
  particles.appendChild(p);
}

// Confetti
function launchConfetti() {
  const symbols = ["✨", "🎉", "💛", "🎊", "❤️"];

  for (let i = 0; i < 70; i++) {
    const item = document.createElement("span");
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    Object.assign(item.style, {
      position: "fixed",
      left: Math.random() * 100 + "vw",
      top: "-30px",
      fontSize: "22px",
      zIndex: "100",
      pointerEvents: "none",
      transition: "transform 3s linear, opacity 3s"
    });

    document.body.appendChild(item);

    requestAnimationFrame(() => {
      item.style.transform =
        `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`;
      item.style.opacity = "0";
    });

    setTimeout(() => item.remove(), 3100);
  }
}
