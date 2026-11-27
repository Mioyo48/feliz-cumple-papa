const confettiCanvas = document.getElementById('confeti');
const confettiCtx = confettiCanvas.getContext('2d');
const colors = ['#f5c842', '#e8820c', '#fff8e0', '#ff9955', '#ffdd66', '#c8862a'];
let pieces = [];
let confettiStarted = false;

function resize5() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 - Math.random() * confettiCanvas.height,
    w: 4 + Math.random() * 7,
    h: 3 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vx: (Math.random() - .5) * 1.6,
    vy: 1.2 + Math.random() * 2.5,
    vr: (Math.random() - .5) * .14
  }));
}

function dropConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  if (confettiStarted) {
    for (const piece of pieces) {
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rot += piece.vr;
      if (piece.y > confettiCanvas.height + 20) { piece.y = -20; piece.x = Math.random() * confettiCanvas.width; }
      confettiCtx.save();
      confettiCtx.translate(piece.x, piece.y);
      confettiCtx.rotate(piece.rot);
      confettiCtx.fillStyle = piece.color;
      confettiCtx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
      confettiCtx.restore();
    }
  }
  requestAnimationFrame(dropConfetti);
}

function show5(id) { document.getElementById(id)?.classList.add('show'); }
resize5();
window.addEventListener('resize', resize5);
requestAnimationFrame(dropConfetti);
setTimeout(() => { show5('p5-kicker'); show5('p5-number'); confettiStarted = true; }, 350);
setTimeout(() => show5('p5-label'), 1200);
setTimeout(() => show5('p5-note'), 2100);
setTimeout(() => show5('p5-closing'), 3700);
setTimeout(() => document.getElementById('tap-zone').classList.add('show'), 5000);

function goNext5() {
  document.getElementById('transition-out').classList.add('go');
  setTimeout(() => { window.location.href = 'final.html'; }, 430);
}
document.getElementById('tap-zone').addEventListener('click', goNext5);
