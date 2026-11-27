// ---- PARTÍCULAS ----
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const dots = Array.from({length: 60}, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: 0.5 + Math.random() * 1.5,
  vx: (Math.random() - 0.5) * 0.3,
  vy: -0.1 - Math.random() * 0.3,
  a: 0.2 + Math.random() * 0.6
}));

function drawDots() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const d of dots) {
    d.x += d.vx; d.y += d.vy;
    if (d.y < -5) { d.y = canvas.height + 5; d.x = Math.random() * canvas.width; }
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(160,155,230,${d.a})`;
    ctx.fill();
  }
  requestAnimationFrame(drawDots);
}
drawDots();

// ---- LÍNEAS ESCALONADAS ----
const lines = ['line1','line2','line3','line4'];
const delays = [600, 2000, 3600, 5400];

lines.forEach((id, i) => {
  setTimeout(() => {
    const el = document.getElementById(id);
    el.classList.remove('hidden');
    requestAnimationFrame(() => el.classList.add('visible'));
  }, delays[i]);
});

// Mostrar botón de avance después del último texto
setTimeout(() => {
  document.getElementById('tap-zone').classList.add('show');
}, 7200);

// ---- AVANZAR ----
const tapZone = document.getElementById('tap-zone');
const transOut = document.getElementById('transition-out');

function goNext() {
  transOut.classList.add('go');
  setTimeout(() => { window.location.href = 'p3.html'; }, 300);
}

tapZone.addEventListener('click', goNext);
tapZone.addEventListener('touchend', e => { e.preventDefault(); goNext(); }, { passive: false });
