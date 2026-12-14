const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({top: 0, behavior: "smooth"});
  if (id === "letter") startTyping();
}
const backgroundMusic = document.getElementById("backgroundMusic");
const musicControl = document.getElementById("musicControl");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

function updateMusicControl(isPlaying) {
  musicControl.classList.toggle("playing", isPlaying);
  musicControl.setAttribute("aria-label", isPlaying ? "Jeda musik" : "Putar musik");
  musicIcon.textContent = isPlaying ? "♫" : "▶";
  musicLabel.textContent = isPlaying ? "Musik ON" : "Musik OFF";
}

async function startBackgroundMusic() {
  // Browser Android biasanya mengharuskan interaksi pengguna untuk memulai audio.
  try {
    await backgroundMusic.play();
    updateMusicControl(true);
  } catch (error) {
    updateMusicControl(false); // Pengunjung dapat menekan tombol musik.
  }
}

function openEnvelope() {
  document.getElementById("envelope").classList.add("opened");
  startBackgroundMusic();
  showScreen("greeting");
}
document.getElementById("openLetter").addEventListener("click", openEnvelope);
document.getElementById("envelope").addEventListener("click", openEnvelope);
document.getElementById("envelope").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});

musicControl.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    await startBackgroundMusic();
  } else {
    backgroundMusic.pause();
    updateMusicControl(false);
  }
});
backgroundMusic.addEventListener("play", () => updateMusicControl(true));
backgroundMusic.addEventListener("pause", () => updateMusicControl(false));
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

// Make 17 birthday candles (decorative illustration).
const candleContainer = document.getElementById("candles");
for (let i = 0; i < 17; i++) {
  const candle = document.createElement("span");
  candle.className = "candle";
  candleContainer.appendChild(candle);
}

// Customize this letter to make it sound like you.
const letterText = `Happy birthday, sayangku. ♡

Terima kasih sudah hadir dan menjadi salah satu hal paling indah dalam hidupku. Di hari ulang tahunmu yang ke-17 ini, aku berharap kamu selalu sehat, bahagia, dan dikelilingi orang-orang yang tulus menyayangimu.

Semoga semua mimpi yang kamu simpan perlahan menjadi nyata. Jangan pernah meragukan dirimu sendiri, karena kamu punya begitu banyak hal istimewa di dalam dirimu.

Aku mungkin tidak selalu bisa membuat semuanya sempurna, tapi aku ingin terus belajar menjadi seseorang yang bisa menemani, mendukung, dan membuatmu tersenyum. Semoga kita bisa terus menciptakan banyak kenangan manis bersama.

Once again, happy 17th birthday, my favorite person. I love you, always. ♡`;
let typingStarted = false;
function startTyping() {
  if (typingStarted) return;
  typingStarted = true;
  const target = document.getElementById("typedLetter");
  let index = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) { target.textContent = letterText; return; }
  const timer = setInterval(() => {
    target.textContent = letterText.slice(0, index++);
    if (index > letterText.length) clearInterval(timer);
  }, 24);
}

function confettiBurst() {
  const colors = ["#f2a8c2", "#f7d6e2", "#d981a3", "#ffe0a8", "#fff7fa"];
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("span");
    piece.style.cssText = `position:fixed;top:-12px;left:${Math.random()*100}vw;width:${5+Math.random()*6}px;height:${8+Math.random()*9}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:2px;z-index:99;pointer-events:none;transform:rotate(${Math.random()*360}deg);`;
    document.body.appendChild(piece);
    const duration = 1800 + Math.random()*1700;
    piece.animate([{transform:"translateY(0) rotate(0deg)",opacity:1},{transform:`translateY(${110+Math.random()*100}vh) rotate(${500+Math.random()*700}deg)`,opacity:.1}],{duration,easing:"cubic-bezier(.2,.7,.4,1)"});
    setTimeout(() => piece.remove(), duration);
  }
}
function revealGift() {
  document.getElementById("gift").classList.add("hidden");
  document.getElementById("openGift").classList.add("hidden");
  document.getElementById("giftMessage").classList.remove("hidden");
  confettiBurst();
}
document.getElementById("openGift").addEventListener("click", revealGift);
document.getElementById("gift").addEventListener("click", revealGift);
document.getElementById("gift").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); revealGift(); }
});
document.getElementById("restart").addEventListener("click", () => {
  document.getElementById("gift").classList.remove("hidden");
  document.getElementById("openGift").classList.remove("hidden");
  document.getElementById("giftMessage").classList.add("hidden");
  typingStarted = false;
  document.getElementById("typedLetter").textContent = "";
  showScreen("welcome");
});

// Soft floating hearts in the background.
const heartLayer = document.querySelector(".floating-hearts");
function addHeart() {
  const heart = document.createElement("span");
  heart.className = "heart-float";
  heart.textContent = Math.random() > .5 ? "♡" : "♥";
  heart.style.left = `${Math.random()*100}%`;
  heart.style.fontSize = `${10+Math.random()*17}px`;
  const duration = 8 + Math.random()*8;
  heart.style.animationDuration = `${duration}s`;
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), duration*1000);
}
for (let i = 0; i < 9; i++) setTimeout(addHeart, i*700);
setInterval(addHeart, 1700);

// Background music is looped and persists across screens.
// Add your own MP3 at assets/background-music.mp3. It starts after the first user tap due to browser autoplay policies.
