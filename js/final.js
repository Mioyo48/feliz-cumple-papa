// ---- AURORA DE FONDO ----
const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const auroraLayers = [
  { color: [140, 60, 200], y: 0.3, speed: 0.0003, amp: 90 },
  { color: [200, 50, 120], y: 0.5, speed: 0.0005, amp: 70 },
  { color: [80,  40, 180], y: 0.7, speed: 0.0004, amp: 60 },
];

function drawAurora(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const layer of auroraLayers) {
    const [r, g, b] = layer.color;
    const y0 = canvas.height * layer.y;
    ctx.beginPath();
    ctx.moveTo(0, y0);
    for (let x = 0; x <= canvas.width; x += 6) {
      const dy = Math.sin(x * 0.005 + t * layer.speed * 1000) * layer.amp
               + Math.sin(x * 0.009 + t * layer.speed * 700 + 1) * (layer.amp * 0.4);
      ctx.lineTo(x, y0 + dy);
    }
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, y0 - layer.amp, 0, canvas.height);
    grad.addColorStop(0, `rgba(${r},${g},${b},0.12)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0.03)`);
    ctx.fillStyle = grad;
    ctx.fill();
  }
  requestAnimationFrame(drawAurora);
}
requestAnimationFrame(drawAurora);

// ---- CORAZONES ----
const heartsLayer = document.getElementById('hearts-layer');
const emojis = ['❤️','🩷','💜','🧡','💛','🤍','💙','🩵'];

function spawnHeart() {
  const h = document.createElement('span');
  h.className = 'heart-fly';
  h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  const size = 16 + Math.random() * 24;
  h.style.fontSize = size + 'px';
  h.style.left = (3 + Math.random() * 94) + 'vw';
  const dur = 4 + Math.random() * 5;
  h.style.animationDuration = dur + 's';
  h.style.animationDelay = (Math.random() * 0.5) + 's';
  heartsLayer.appendChild(h);
  setTimeout(() => h.remove(), (dur + 1) * 1000);
}

// ---- SHOW HELPER ----
function show(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
}

// ---- SECUENCIA FINAL ----
setTimeout(() => show('pre'), 600);

setTimeout(() => {
  show('w1');
  // ráfaga de corazones
  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 100);
}, 1800);

setTimeout(() => {
  show('w2');
  for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 80);
}, 2800);

setTimeout(() => {
  show('w3');
  // lluvia grande
  for (let i = 0; i < 20; i++) setTimeout(spawnHeart, i * 60);
  // vibrar pantalla
  document.body.style.transition = 'transform 0.05s ease';
  let shakes = 0;
  const shakeId = setInterval(() => {
    document.body.style.transform = shakes % 2 === 0 ? 'translateX(4px)' : 'translateX(-4px)';
    if (++shakes > 7) { clearInterval(shakeId); document.body.style.transform = ''; }
  }, 55);
}, 4000);

// Corazones continuos
const heartInterval = setInterval(spawnHeart, 600);
setTimeout(() => clearInterval(heartInterval), 20000);

setTimeout(() => show('bottom'), 5600);
setTimeout(() => show('replay'), 8000);
