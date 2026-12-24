const $ = (s) => document.querySelector(s);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Snowfall with a restrained particle count for smooth mobile performance.
const snowCanvas = $('#snow'), snowCtx = snowCanvas.getContext('2d');
let snowflakes = [], sw = 0, sh = 0;
function resizeSnow() { const dpr = Math.min(window.devicePixelRatio || 1, 2); sw = innerWidth; sh = innerHeight; snowCanvas.width = sw * dpr; snowCanvas.height = sh * dpr; snowCanvas.style.width = sw + 'px'; snowCanvas.style.height = sh + 'px'; snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0); snowflakes = Array.from({ length: Math.min(78, Math.floor(sw / 10)) }, () => ({ x: Math.random() * sw, y: Math.random() * sh, r: Math.random() * 2.1 + .55, s: Math.random() * .65 + .22, d: (Math.random() - .5) * .42, a: Math.random() * .5 + .18 })); }
function drawSnow() { snowCtx.clearRect(0, 0, sw, sh); for (const f of snowflakes) { snowCtx.beginPath(); snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2); snowCtx.fillStyle = `rgba(255,255,255,${f.a})`; snowCtx.fill(); f.y += f.s; f.x += f.d; if (f.y > sh + 5) { f.y = -5; f.x = Math.random() * sw; } if (f.x < -5) f.x = sw + 5; if (f.x > sw + 5) f.x = -5; } if (!reduceMotion) requestAnimationFrame(drawSnow); }
resizeSnow(); if (!reduceMotion) drawSnow(); window.addEventListener('resize', resizeSnow);

// Small shimmering particles around the pointer and click bursts.
const fxCanvas = $('#sparkles'), fxCtx = fxCanvas.getContext('2d'); let particles = [], fw = 0, fh = 0, lastTrail = 0;
function resizeFx() { const dpr = Math.min(devicePixelRatio || 1, 2); fw = innerWidth; fh = innerHeight; fxCanvas.width = fw * dpr; fxCanvas.height = fh * dpr; fxCanvas.style.width = fw + 'px'; fxCanvas.style.height = fh + 'px'; fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function addBurst(x, y, count = 12) { for (let i = 0; i < count; i++) { const a = Math.PI * 2 * i / count + (Math.random() - .5) * .35, v = 1 + Math.random() * 2.4; particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.5, life: 40 + Math.random() * 20, max: 60, size: 2 + Math.random() * 3, symbol: Math.random() > .75 ? '♡' : '✦' }); } }
function drawFx() { fxCtx.clearRect(0, 0, fw, fh); particles = particles.filter(p => p.life > 0); for (const p of particles) { p.x += p.vx; p.y += p.vy; p.vy += .018; p.vx *= .99; p.life--; fxCtx.globalAlpha = Math.max(0, p.life / p.max); fxCtx.fillStyle = p.symbol === '♡' ? '#df9bb0' : '#d8b77c'; fxCtx.font = `${p.size * 4}px serif`; fxCtx.fillText(p.symbol, p.x, p.y); } fxCtx.globalAlpha = 1; if (!reduceMotion) requestAnimationFrame(drawFx); }
resizeFx(); if (!reduceMotion) drawFx(); window.addEventListener('resize', resizeFx);
if (matchMedia('(pointer:fine)').matches && !reduceMotion) { window.addEventListener('pointermove', e => { const now = performance.now(); if (now - lastTrail < 38) return; lastTrail = now; particles.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - .5) * .6, vy: -.5 - Math.random(), life: 22, max: 22, size: 1.5 + Math.random() * 2, symbol: Math.random() > .55 ? '✧' : '·' }); }); }
document.addEventListener('click', e => { if (e.target.closest('button,a')) return; addBurst(e.clientX, e.clientY, 7); });

// Scroll progress and reveal transitions.
const progress = $('#scrollProgress'); function updateProgress() { const max = document.documentElement.scrollHeight - innerHeight; progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%'; } window.addEventListener('scroll', updateProgress, { passive: true }); updateProgress();
if ('IntersectionObserver' in window) { const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: .1 }); document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el)); }
const sections = [...document.querySelectorAll('main section[id]')], navLinks = [...document.querySelectorAll('.topbar nav a')]; if ('IntersectionObserver' in window) { const navObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id)); }), { rootMargin: '-35% 0px -55% 0px' }); sections.forEach(s => navObserver.observe(s)); }

// Subtle tilt on desktop only.
const tiltCard = document.querySelector('.tilt-card'); if (tiltCard && matchMedia('(pointer:fine)').matches && !reduceMotion) { tiltCard.addEventListener('pointermove', e => { const r = tiltCard.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tiltCard.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 3}deg) rotate(-.4deg)`; }); tiltCard.addEventListener('pointerleave', () => tiltCard.style.transform = 'rotate(-.5deg)'); }

// Open each little envelope before revealing its message.
const letterDialog = $('#letterDialog');
let openingLetter = false;
document.querySelectorAll('.letter-card').forEach(card => card.addEventListener('click', () => {
  if (openingLetter || letterDialog.open) return;
  openingLetter = true;
  card.classList.add('is-opening');
  const rect = card.getBoundingClientRect();
  addBurst(rect.left + rect.width / 2, rect.top + rect.height * .38, 18);
  const delay = reduceMotion ? 0 : 680;
  window.setTimeout(() => {
    $('#dialogTitle').textContent = card.dataset.title;
    $('#dialogMessage').textContent = card.dataset.message;
    letterDialog.showModal();
    const r = letterDialog.getBoundingClientRect();
    addBurst(r.left + r.width / 2, r.top + 55, 15);
    card.classList.remove('is-opening');
    openingLetter = false;
  }, delay);
}));
$('#dialogClose').addEventListener('click', () => letterDialog.close());
letterDialog.addEventListener('click', e => { if (e.target === letterDialog) letterDialog.close(); });
$('#treeNote').addEventListener('click', () => { $('#treeHidden').classList.toggle('show'); $('#treeNote').textContent = $('#treeHidden').classList.contains('show') ? 'Thu gọn −' : 'Đọc thêm một chút +'; });
const photoDialog = $('#photoDialog'); document.querySelectorAll('.polaroid img').forEach(img => img.addEventListener('click', () => { if (!img.complete || !img.naturalWidth) return; $('#expandedPhoto').src = img.src; photoDialog.showModal(); })); $('#photoClose').addEventListener('click', () => photoDialog.close()); photoDialog.addEventListener('click', e => { if (e.target === photoDialog) photoDialog.close(); });

// Gift box opens with a burst of gold and rose particles.
$('#giftBox').addEventListener('click', () => { const box = $('#giftBox'); if (box.classList.contains('open')) return; box.classList.add('open'); $('#giftHint').textContent = 'Một món quà nhỏ dành cho em ♡'; $('#giftMessage').classList.add('show'); const r = box.getBoundingClientRect(); addBurst(r.left + r.width / 2, r.top + 25, 34); });
$('#heartFloat').addEventListener('click', () => { addBurst(innerWidth - 42, innerHeight - 42, 22); const heart = document.createElement('span'); heart.className = 'heart-pop'; heart.textContent = '♡'; heart.style.left = (innerWidth - 55) + 'px'; heart.style.top = (innerHeight - 65) + 'px'; document.body.appendChild(heart); setTimeout(() => heart.remove(), 1300); });

// Music is user-controlled; browsers block autoplay until a user gesture.
const audio = $("#bgMusic");
const musicToggle = $("#musicToggle");

async function startMusic() {
    if (!audio.paused) return;

    try {
        audio.volume = 0.35;
        await audio.play();
        musicToggle.innerHTML = "♫ <span>Đang phát</span>";
    } catch (error) {
        musicToggle.innerHTML = "♫ <span>Chạm để bật nhạc</span>";
    }
}

// Thử phát nhạc ngay khi trang được mở
startMusic();

// Nếu trình duyệt chặn tự động phát,
// nhạc sẽ bắt đầu khi người xem chạm vào trang.
document.addEventListener("pointerdown", (event) => {
    if (event.target.closest?.("#musicToggle")) return;
    startMusic();
}, { once: true });

// Nút bật/tắt nhạc
musicToggle.addEventListener("click", async () => {
    if (audio.paused) {
        await startMusic();
    } else {
        audio.pause();
        musicToggle.innerHTML = "♫ <span>Nhạc nền</span>";
    }
});
musicToggle.addEventListener('click', async () => { if (audio.paused) { try { await audio.play(); musicToggle.innerHTML = '♫ <span>Đang phát</span>'; } catch { musicToggle.innerHTML = '♫ <span>Thêm piano.mp3</span>'; } } else { audio.pause(); musicToggle.innerHTML = '♫ <span>Nhạc nền</span>'; } });
$('#replay').addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
