const canvas3 = document.getElementById('bg-canvas');
const ctx3 = canvas3.getContext('2d');

function resize3() {
  canvas3.width = window.innerWidth;
  canvas3.height = window.innerHeight;
}

function drawWaves(t) {
  ctx3.clearRect(0, 0, canvas3.width, canvas3.height);
  for (let i = 0; i < 5; i += 1) {
    const y = canvas3.height * (.2 + i * .19);
    const amplitude = 34 + i * 13;
    ctx3.beginPath();
    ctx3.moveTo(0, y);
    for (let x = 0; x <= canvas3.width; x += 8) {
      ctx3.lineTo(x, y + Math.sin(x * (.004 + i * .0007) + t * .00035 + i) * amplitude);
    }
    ctx3.lineTo(canvas3.width, canvas3.height);
    ctx3.lineTo(0, canvas3.height);
    ctx3.closePath();
    ctx3.fillStyle = `rgba(197,62,53,${.025 + i * .012})`;
    ctx3.fill();
  }
  requestAnimationFrame(drawWaves);
}

function show3(id) { document.getElementById(id)?.classList.add('show'); }

resize3();
window.addEventListener('resize', resize3);
requestAnimationFrame(drawWaves);
[['p3-kicker', 300], ['p3-title', 850], ['p3-lead', 1750], ['lesson-1', 2900], ['lesson-2', 3600], ['lesson-3', 4300], ['p3-apology', 5350]].forEach(([id, delay]) => setTimeout(() => show3(id), delay));
setTimeout(() => document.getElementById('tap-zone').classList.add('show'), 6800);

function goNext3() {
  document.getElementById('transition-out').classList.add('go');
  setTimeout(() => { window.location.href = 'p4.html'; }, 430);
}
document.getElementById('tap-zone').addEventListener('click', goNext3);
