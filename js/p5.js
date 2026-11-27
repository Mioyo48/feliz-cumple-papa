// ---- CONFETI ----
const canvas = document.getElementById('confeti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ['#f5c842','#e8820c','#fff8e0','#ff9955','#ffdd66','#c8862a'];
const pieces = Array.from({length: 70}, () => ({
  x: Math.random() * canvas.width,
  y: -20 - Math.random() * canvas.height,
  w: 5 + Math.random() * 7,
  h: 3 + Math.random() * 4,
  color: colors[Math.floor(Math.random() * colors.length)],
  rot: Math.random() * Math.PI * 2,
  vx: (Math.random() - 0.5) * 2,
  vy: 1.5 + Math.random() * 2.5,
  vr: (Math.random() - 0.5) * 0.15
}));

let started = false;
function dropConfeti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of pieces) {
    if (!started) continue;
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    ctx.restore();
  }
  requestAnimationFrame(dropConfeti);
}
requestAnimationFrame(dropConfeti);

// ---- SECUENCIA ----
function show(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
}

setTimeout(() => { show('number'); started = true; }, 400);
setTimeout(() => show('label'),  1600);
setTimeout(() => show('sub1'),   3200);
setTimeout(() => show('sub2'),   5000);
setTimeout(() => show('sub3'),   7000);
setTimeout(() => show('sub4'),   8800);
setTimeout(() => document.getElementById('tap-zone').classList.add('show'), 10400);

// ---- AVANZAR ----
function goNext() {
  document.getElementById('transition-out').classList.add('go');
  setTimeout(() => { window.location.href = 'final.html'; }, 600);
}
document.getElementById('tap-zone').addEventListener('click', goNext);
document.getElementById('tap-zone').addEventListener('touchend', e => { e.preventDefault(); goNext(); }, { passive: false });
