const particleCanvas = document.getElementById('particles');
const particleCtx = particleCanvas.getContext('2d');
let dots = [];

function resize() {
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
  dots = Array.from({ length: 72 }, () => ({
    x: Math.random() * particleCanvas.width,
    y: Math.random() * particleCanvas.height,
    r: Math.random() * 1.8 + .4,
    vx: (Math.random() - .5) * .22,
    vy: -.08 - Math.random() * .28,
    a: Math.random() * .6 + .15
  }));
}

function drawParticles() {
  particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
  for (const dot of dots) {
    dot.x += dot.vx;
    dot.y += dot.vy;
    if (dot.y < -8) { dot.y = particleCanvas.height + 8; dot.x = Math.random() * particleCanvas.width; }
    particleCtx.beginPath();
    particleCtx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
    particleCtx.fillStyle = `rgba(194,203,255,${dot.a})`;
    particleCtx.fill();
  }
  requestAnimationFrame(drawParticles);
}

function show(id) {
  const element = document.getElementById(id);
  if (!element) return;
  element.classList.add('show');
}

resize();
window.addEventListener('resize', resize);
requestAnimationFrame(drawParticles);

[['chapter-label', 350], ['p2-title', 900], ['p2-lead', 1900], ['p2-note', 3050]].forEach(([id, delay]) => setTimeout(() => show(id), delay));
setTimeout(() => document.getElementById('tap-zone').classList.add('show'), 4700);

function goNext() {
  document.getElementById('transition-out').classList.add('go');
  setTimeout(() => { window.location.href = 'p3.html'; }, 430);
}

document.getElementById('tap-zone').addEventListener('click', goNext);
