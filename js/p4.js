// ---- FONDO ORGÁNICO ----
const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const blobs = Array.from({length: 6}, (_, i) => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: 60 + Math.random() * 100,
  vx: (Math.random() - 0.5) * 0.4,
  vy: (Math.random() - 0.5) * 0.4,
  hue: 130 + Math.random() * 40
}));

function drawBlobs(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const b of blobs) {
    b.x += b.vx + Math.sin(t * 0.0005 + b.hue) * 0.3;
    b.y += b.vy + Math.cos(t * 0.0004 + b.hue) * 0.3;
    if (b.x < -b.r) b.x = canvas.width + b.r;
    if (b.x > canvas.width + b.r) b.x = -b.r;
    if (b.y < -b.r) b.y = canvas.height + b.r;
    if (b.y > canvas.height + b.r) b.y = -b.r;

    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
    g.addColorStop(0, `hsla(${b.hue},70%,30%,0.18)`);
    g.addColorStop(1, `hsla(${b.hue},70%,20%,0)`);
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }
  requestAnimationFrame(drawBlobs);
}
requestAnimationFrame(drawBlobs);

// ---- SECUENCIA ----
function show(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
}

const seq = [
  [600,  'b1'],
  [2000, 'b2'],
  [3600, 'b3'],
  [5200, 'b4'],
  [7000, 'b5'],
  [8800, 'b6'],
];
seq.forEach(([d, id]) => setTimeout(() => show(id), d));
setTimeout(() => document.getElementById('tap-zone').classList.add('show'), 10500);

// ---- AVANZAR ----
function goNext() {
  document.getElementById('transition-out').classList.add('go');
  setTimeout(() => { window.location.href = 'p5.html'; }, 500);
}
document.getElementById('tap-zone').addEventListener('click', goNext);
document.getElementById('tap-zone').addEventListener('touchend', e => { e.preventDefault(); goNext(); }, { passive: false });
