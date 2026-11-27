const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
const orb = document.getElementById('orb');
const flash = document.getElementById('flash');
let stars = [];
let opened = false;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createStar() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + .25,
    a: Math.random() * .65 + .15,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * .012 + .004
  };
}

function seed() { stars = Array.from({ length: 180 }, createStar); }

function draw(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const star of stars) {
    const alpha = star.a * (.55 + .45 * Math.sin(t * star.speed + star.phase));
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,244,205,${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

resize();
seed();
window.addEventListener('resize', () => { resize(); seed(); });
requestAnimationFrame(draw);

function openSurprise(event) {
  if (event) event.preventDefault();
  if (opened) return;
  opened = true;
  orb.style.transform = 'scale(3.6)';
  orb.style.boxShadow = '0 0 180px 110px rgba(245, 200, 66, .8)';
  setTimeout(() => flash.classList.add('go'), 240);
  setTimeout(() => { window.location.href = 'p2.html'; }, 620);
}

orb.addEventListener('click', openSurprise);
orb.addEventListener('touchend', openSurprise, { passive: false });
