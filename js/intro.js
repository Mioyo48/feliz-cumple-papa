// ---- ESTRELLAS ----
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function mkStar() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4,
    a: Math.random(),
    speed: 0.003 + Math.random() * 0.008,
    phase: Math.random() * Math.PI * 2
  };
}
for (let i = 0; i < 180; i++) stars.push(mkStar());

function drawStars(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    const alpha = s.a * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,240,${alpha})`;
    ctx.fill();
  }
}

let raf;
function loop(t) {
  drawStars(t);
  raf = requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ---- TOQUE ----
const orb = document.getElementById('orb');
const flash = document.getElementById('flash');

function explodeAndGo() {
  cancelAnimationFrame(raf);
  orb.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
  orb.style.transform = 'scale(4)';
  orb.style.boxShadow = '0 0 200px 120px #f5c842';

  setTimeout(() => {
    flash.classList.add('go');
  }, 280);

  setTimeout(() => {
    window.location.href = 'p2.html';
  }, 500);
}

orb.addEventListener('click', explodeAndGo);
orb.addEventListener('touchend', e => { e.preventDefault(); explodeAndGo(); }, { passive: false });
