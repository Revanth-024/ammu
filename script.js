/*
  Personalize quickly:
  1. Change sisterName below.
  2. Change birthdayDate if needed. Current setup uses tomorrow: 29 June 2026, 00:00 India time.
*/
const sisterName = "Amrutha";
const birthdayDate = new Date("2026-06-29T00:00:00+05:30");

document.getElementById("sisterName").textContent = sisterName;

const ids = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

function pad(number) {
  return String(number).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const distance = birthdayDate - now;

  if (distance <= 0) {
    ids.days.textContent = "00";
    ids.hours.textContent = "00";
    ids.minutes.textContent = "00";
    ids.seconds.textContent = "00";
    document.querySelector(".badge").textContent = "Today is your day 🎉";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  ids.days.textContent = pad(days);
  ids.hours.textContent = pad(hours);
  ids.minutes.textContent = pad(minutes);
  ids.seconds.textContent = pad(seconds);
}

setInterval(updateCountdown, 1000);
updateCountdown();

const confettiLayer = document.getElementById("confettiLayer");
const confettiColors = ["#ffd166", "#ef476f", "#7bdff2", "#ffffff", "#b8f7d4"];

function launchConfetti(amount = 120) {
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.opacity = Math.random() * 0.5 + 0.5;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

document.getElementById("celebrateBtn").addEventListener("click", () => launchConfetti(160));
setTimeout(() => launchConfetti(90), 600);

const canvas = document.getElementById("sparkleCanvas");
const context = canvas.getContext("2d");
let sparkles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  sparkles = Array.from({ length: Math.min(120, Math.floor(window.innerWidth / 10)) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.4,
    speed: Math.random() * 0.4 + 0.15,
    alpha: Math.random() * 0.8 + 0.2
  }));
}

function drawSparkles() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  sparkles.forEach((sparkle) => {
    context.beginPath();
    context.arc(sparkle.x, sparkle.y, sparkle.r, 0, Math.PI * 2);
    context.fillStyle = `rgba(255, 255, 255, ${sparkle.alpha})`;
    context.fill();
    sparkle.y += sparkle.speed;
    if (sparkle.y > canvas.height + 4) {
      sparkle.y = -4;
      sparkle.x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(drawSparkles);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawSparkles();
