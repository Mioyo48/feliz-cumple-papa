const finalCanvas = document.getElementById('bg');
const finalCtx = finalCanvas.getContext('2d');
const heartsLayer = document.getElementById('hearts-layer');
const emojis = ['♥', '✦', '♡', '✧'];

function resizeFinal() {
  finalCanvas.width = window.innerWidth;
  finalCanvas.height = window.innerHeight;
}

const auroras = [
  { color: [140, 60, 200], y: .28, speed: .0003, amp: 90 },
  { color: [215, 72, 125], y: .53, speed: .00045, amp: 72 },
  { color: [75, 52, 180], y: .76, speed: .00035, amp: 65 }
];

function drawFinal(t) {
  finalCtx.clearRect(0, 0, finalCanvas.width, finalCanvas.height);
  for (const layer of auroras) {
    const y0 = finalCanvas.height * layer.y;
    finalCtx.beginPath();
    finalCtx.moveTo(0, y0);
    for (let x = 0; x <= finalCanvas.width; x += 8) {
      const wave = Math.sin(x * .005 + t * layer.speed * 1000) * layer.amp + Math.sin(x * .009 + t * layer.speed * 700) * layer.amp * .4;
      finalCtx.lineTo(x, y0 + wave);
    }
    finalCtx.lineTo(finalCanvas.width, finalCanvas.height);
    finalCtx.lineTo(0, finalCanvas.height);
    finalCtx.closePath();
    const [r, g, b] = layer.color;
    const gradient = finalCtx.createLinearGradient(0, y0 - layer.amp, 0, finalCanvas.height);
    gradient.addColorStop(0, `rgba(${r},${g},${b},.12)`);
    gradient.addColorStop(1, `rgba(${r},${g},${b},.025)`);
    finalCtx.fillStyle = gradient;
    finalCtx.fill();
  }
  requestAnimationFrame(drawFinal);
}

function showFinal(id) { document.getElementById(id)?.classList.add('show'); }

function spawnHeart() {
  const heart = document.createElement('span');
  heart.className = 'heart-fly';
  heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.left = `${4 + Math.random() * 92}vw`;
  heart.style.fontSize = `${15 + Math.random() * 19}px`;
  const duration = 5 + Math.random() * 5;
  heart.style.animationDuration = `${duration}s`;
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), (duration + .5) * 1000);
}

resizeFinal();
window.addEventListener('resize', resizeFinal);
requestAnimationFrame(drawFinal);
[['final-kicker', 300], ['final-title', 900], ['final-intro', 1900], ['letter-paper', 3000]].forEach(([id, delay]) => setTimeout(() => showFinal(id), delay));
const heartTimer = setInterval(spawnHeart, 650);
setTimeout(() => clearInterval(heartTimer), 22000);
for (let i = 0; i < 12; i += 1) setTimeout(spawnHeart, i * 120);
setTimeout(() => document.getElementById('replay').classList.add('show'), 4700);
