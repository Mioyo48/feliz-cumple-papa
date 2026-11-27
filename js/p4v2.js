const canvas4 = document.getElementById('bg');
const ctx4 = canvas4.getContext('2d');
let blobs = [];

function resize4() {
  canvas4.width = window.innerWidth;
  canvas4.height = window.innerHeight;
  blobs = Array.from({ length: 7 }, () => ({
    x: Math.random() * canvas4.width,
    y: Math.random() * canvas4.height,
    r: 60 + Math.random() * 150,
    vx: (Math.random() - .5) * .26,
    vy: (Math.random() - .5) * .26,
    hue: 126 + Math.random() * 30
  }));
}

function drawBlobs(t) {
  ctx4.clearRect(0, 0, canvas4.width, canvas4.height);
  for (const blob of blobs) {
    blob.x += blob.vx + Math.sin(t * .00045 + blob.hue) * .18;
    blob.y += blob.vy + Math.cos(t * .00035 + blob.hue) * .18;
    if (blob.x < -blob.r) blob.x = canvas4.width + blob.r;
    if (blob.x > canvas4.width + blob.r) blob.x = -blob.r;
    if (blob.y < -blob.r) blob.y = canvas4.height + blob.r;
    if (blob.y > canvas4.height + blob.r) blob.y = -blob.r;
    const gradient = ctx4.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.r);
    gradient.addColorStop(0, `hsla(${blob.hue},70%,38%,.16)`);
    gradient.addColorStop(1, `hsla(${blob.hue},70%,22%,0)`);
    ctx4.beginPath();
    ctx4.arc(blob.x, blob.y, blob.r, 0, Math.PI * 2);
    ctx4.fillStyle = gradient;
    ctx4.fill();
  }
  requestAnimationFrame(drawBlobs);
}

function show4(id) { document.getElementById(id)?.classList.add('show'); }
resize4();
window.addEventListener('resize', resize4);
requestAnimationFrame(drawBlobs);
[['p4-kicker', 300], ['p4-title', 850], ['p4-lead', 1700], ['p4-quote', 2800], ['promise-1', 4100], ['promise-2', 4700], ['promise-3', 5300]].forEach(([id, delay]) => setTimeout(() => show4(id), delay));
setTimeout(() => document.getElementById('tap-zone').classList.add('show'), 6400);

function goNext4() {
  document.getElementById('transition-out').classList.add('go');
  setTimeout(() => { window.location.href = 'p5.html'; }, 430);
}
document.getElementById('tap-zone').addEventListener('click', goNext4);
