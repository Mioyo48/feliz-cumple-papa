// ---- FONDO ONDAS ROJAS ----
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function drawWaves(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    const offset = (t * 0.0004 + i * 0.7);
    const amp = 40 + i * 15;
    const freq = 0.006 - i * 0.001;
    const y0 = canvas.height * (0.4 + i * 0.15);
    ctx.moveTo(0, y0);
    for (let x = 0; x <= canvas.width; x += 4) {
      ctx.lineTo(x, y0 + Math.sin(x * freq + offset) * amp);
    }
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    const alpha = 0.03 + i * 0.02;
    ctx.fillStyle = `rgba(200,30,10,${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawWaves);
}
requestAnimationFrame(drawWaves);

// ---- SECUENCIA ----
function show(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.classList.add('show');
    });
  });
}

setTimeout(() => show('title'),  500);
setTimeout(() => show('sub1'),   2800);
setTimeout(() => show('sub2'),   4400);
setTimeout(() => show('sub3'),   6200);
setTimeout(() => show('sorry'),  8600);
setTimeout(() => {
  document.getElementById('tap-zone').classList.add('show');
}, 10800);

// ---- AVANZAR ----
const tapZone = document.getElementById('tap-zone');
const transOut = document.getElementById('transition-out');

function goNext() {
  transOut.classList.add('go');
  setTimeout(() => { window.location.href = 'p4.html'; }, 500);
}

tapZone.addEventListener('click', goNext);
tapZone.addEventListener('touchend', e => { e.preventDefault(); goNext(); }, { passive: false });
