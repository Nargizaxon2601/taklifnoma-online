// Birinchi kirishda chiqadigan animatsiyali kutib olish ekrani (3 slayd).
// Bir marta ko'rsatiladi; ?welcome=1 bilan har doim ochiladi (sinov uchun).

const KEY = 'taklif_welcome_v1';
const seen = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
const markSeen = () => { try { localStorage.setItem(KEY, '1'); } catch {} };

// ---------- Rasmlar (SVG, CSS bilan jonlanadi) ----------
const ART = {
  // 1: konvert ochiladi, xat ko'tariladi, yuraklar uchadi
  envelope: `
  <svg viewBox="0 0 300 240" class="wart">
    <defs>
      <linearGradient id="wg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3c4"/><stop offset="1" stop-color="#e9cfa4"/></linearGradient>
      <radialGradient id="wg0" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></radialGradient>
    </defs>
    <circle cx="150" cy="120" r="110" fill="url(#wg0)" class="w-glow"/>
    <path d="M80 110l70-52 70 52z" fill="#e4c79a" class="w-flap-open"/>
    <g class="w-letter">
      <rect x="95" y="70" width="110" height="90" rx="6" fill="#fffdf7" stroke="#ead9b8"/>
      <path d="M150 92c-6-10-22-6-20 6 2 9 20 18 20 18s18-9 20-18c2-12-14-16-20-6z" fill="#e07a8b"/>
      <rect x="115" y="124" width="70" height="4" rx="2" fill="#e8d6b3"/>
      <rect x="125" y="134" width="50" height="4" rx="2" fill="#efe2c9"/>
    </g>
    <path d="M80 110h140v80a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8z" fill="url(#wg1)"/>
    <path d="M80 110l70 50 70-50v80a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8z" fill="#f1d9b2"/>
    <path d="M80 198l58-44M220 198l-58-44" stroke="#e2c497" stroke-width="2"/>
    <path d="M80 110l70 52 70-52z" fill="#ecd1a6" class="w-flap-closed"/>
    <circle cx="150" cy="150" r="13" fill="#b8893b" class="w-seal"/>
    <path d="M150 145c-2-3-7-2-6 2 0 3 6 6 6 6s6-3 6-6c1-4-4-5-6-2z" fill="#fff3dc" class="w-seal"/>
    <g fill="#e07a8b">
      <path class="w-h w-h1" d="M60 90c-3-5-11-3-10 3 1 5 10 9 10 9s9-4 10-9c1-6-7-8-10-3z"/>
      <path class="w-h w-h2" d="M238 70c-2-4-9-3-8 2 1 4 8 7 8 7s7-3 8-7c1-5-6-6-8-2z"/>
      <path class="w-h w-h3" d="M250 150c-2-4-8-2-7 2 0 3 7 6 7 6s6-3 7-6c1-4-5-6-7-2z" fill="#d9a54a"/>
      <path class="w-h w-h4" d="M45 160c-2-4-8-2-7 2 0 3 7 6 7 6s6-3 7-6c1-4-5-6-7-2z" fill="#d9a54a"/>
    </g>
    <g fill="#d9a54a"><path class="w-s w-s1" d="M110 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path class="w-s w-s2" d="M200 35l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path class="w-s w-s3" d="M265 110l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>
  </svg>`,

  // 2: telefonda taklifnoma o'zi yig'iladi
  phone: `
  <svg viewBox="0 0 300 240" class="wart">
    <circle cx="150" cy="122" r="100" fill="#fbe7ea"/>
    <rect x="98" y="22" width="104" height="200" rx="18" fill="#2f2a26"/>
    <rect x="105" y="34" width="90" height="176" rx="12" fill="#fffaf3"/>
    <rect x="135" y="27" width="30" height="4" rx="2" fill="#4a433d"/>
    <path class="p-orn" d="M118 56q32-14 64 0" stroke="#b8893b" stroke-width="2" fill="none"/>
    <text x="150" y="88" text-anchor="middle" class="p-name" font-family="Great Vibes, cursive" font-size="24" fill="#b8893b">A &amp; M</text>
    <rect class="p-l p-l1" x="120" y="102" width="60" height="5" rx="2.5" fill="#e6d3b0"/>
    <rect class="p-l p-l2" x="128" y="113" width="44" height="5" rx="2.5" fill="#efe2c9"/>
    <g class="p-date"><rect x="122" y="128" width="56" height="30" rx="8" fill="#f6ebd7"/><text x="150" y="149" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="600" font-size="18" fill="#4a3b28">20.12</text></g>
    <g class="p-btn"><rect x="118" y="172" width="64" height="22" rx="11" fill="#b8893b"/><text x="150" y="187" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="9" font-weight="600" fill="#fff">BORAMAN ✓</text></g>
    <circle class="p-tap" cx="150" cy="183" r="8" fill="none" stroke="#b8893b" stroke-width="2"/>
    <g class="p-chip p-c1"><rect x="20" y="60" width="70" height="26" rx="13" fill="#fff" stroke="#f0dcc0"/><text x="55" y="77" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="10" fill="#6b5a45">🎵 Musiqa</text></g>
    <g class="p-chip p-c2"><rect x="212" y="96" width="72" height="26" rx="13" fill="#fff" stroke="#f0dcc0"/><text x="248" y="113" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="10" fill="#6b5a45">📍 Xarita</text></g>
    <g class="p-chip p-c3"><rect x="18" y="140" width="72" height="26" rx="13" fill="#fff" stroke="#f0dcc0"/><text x="54" y="157" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="10" fill="#6b5a45">📷 Rasmlar</text></g>
    <g class="p-chip p-c4"><rect x="214" y="160" width="70" height="26" rx="13" fill="#fff" stroke="#f0dcc0"/><text x="249" y="177" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="10" fill="#6b5a45">⏳ Taymer</text></g>
  </svg>`,

  // 3: kabutarlar taklifnomani olib uchadi, "NAMUNA" → "FAOL"
  doves: `
  <svg viewBox="0 0 300 240" class="wart">
    <circle cx="150" cy="130" r="100" fill="#eef4ea"/>
    <g class="d-card">
      <rect x="95" y="95" width="110" height="120" rx="10" fill="#fffdf7" stroke="#ead9b8"/>
      <text x="150" y="140" text-anchor="middle" font-family="Great Vibes, cursive" font-size="22" fill="#b8893b">Taklifnoma</text>
      <rect x="118" y="152" width="64" height="4" rx="2" fill="#e8d6b3"/>
      <rect x="128" y="162" width="44" height="4" rx="2" fill="#efe2c9"/>
      <g class="d-stamp1"><rect x="116" y="176" width="68" height="24" rx="6" fill="none" stroke="#c9a36a" stroke-width="2" stroke-dasharray="4 3"/><text x="150" y="193" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="11" font-weight="800" fill="#c9a36a" letter-spacing="2">NAMUNA</text></g>
      <g class="d-stamp2"><rect x="116" y="176" width="68" height="24" rx="12" fill="#3f9a5a"/><text x="150" y="193" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="11" font-weight="800" fill="#fff" letter-spacing="1">✓ FAOL</text></g>
    </g>
    <g class="d-dove d-1">
      <path d="M0 10c10-2 18 2 24 8 4-10 14-16 26-16-8 6-12 14-12 20 6 0 12 2 16 6-10 2-22 2-32-2-8 2-16 0-22-6z" fill="#fff" stroke="#d8cbb4"/>
      <path class="d-wing" d="M22 16c-4-12 2-22 14-26-2 10 0 18 6 24z" fill="#fff" stroke="#d8cbb4"/>
    </g>
    <g class="d-dove d-2">
      <path d="M0 10c10-2 18 2 24 8 4-10 14-16 26-16-8 6-12 14-12 20 6 0 12 2 16 6-10 2-22 2-32-2-8 2-16 0-22-6z" fill="#fff" stroke="#d8cbb4"/>
      <path class="d-wing" d="M22 16c-4-12 2-22 14-26-2 10 0 18 6 24z" fill="#fff" stroke="#d8cbb4"/>
    </g>
    <g fill="#e07a8b"><path class="w-h w-h1" d="M240 200c-2-4-8-2-7 2 0 3 7 6 7 6s6-3 7-6c1-4-5-6-7-2z"/><path class="w-h w-h3" d="M60 190c-2-4-8-2-7 2 0 3 7 6 7 6s6-3 7-6c1-4-5-6-7-2z" fill="#d9a54a"/></g>
  </svg>`,
};

const SLIDES = (name) => [
  { art: ART.envelope, title: name ? `Assalomu alaykum, ${name}!` : 'Assalomu alaykum!',
    text: "Taklifnoma Online'ga xush kelibsiz. Bu yerda to'y va bayramlaringiz uchun jonli, animatsiyali taklifnomalar yaratasiz." },
  { art: ART.phone, title: '3 qadam va tayyor',
    text: "Tadbir turi va shablonni tanlang, ism va sanani yozing. Musiqa, rasmlar, xarita va taymer o'zi joylashadi." },
  { art: ART.doves, title: "Avval bepul ko'ring",
    text: "Taklifnoma yoqsa, to'lov qilasiz va havolani mehmonlarga yuborasiz. Mehmonlar bir tugma bilan \"Boraman\" deb javob beradi." },
];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function showWelcome({ force = false, onStart } = {}) {
  if (!force && seen()) return;
  const w = window.Telegram && window.Telegram.WebApp;
  const user = w && w.initDataUnsafe && w.initDataUnsafe.user;
  const name = user && user.first_name ? esc(user.first_name.slice(0, 24)) : '';
  const slides = SLIDES(name);
  const haptic = () => { try { w && w.HapticFeedback && w.HapticFeedback.impactOccurred('light'); } catch {} };

  const el = document.createElement('div');
  el.className = 'welcome';
  el.innerHTML = `
    <button class="w-skip" type="button">O'tkazib yuborish</button>
    <div class="w-track">${slides.map((s, i) => `
      <section class="w-slide${i === 0 ? ' on' : ''}">
        <div class="w-art">${s.art}</div>
        <h2>${s.title}</h2>
        <p>${s.text}</p>
      </section>`).join('')}
    </div>
    <div class="w-foot">
      <div class="w-dots">${slides.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
      <button class="btn big w-next" type="button">Keyingi</button>
    </div>`;
  document.body.appendChild(el);
  document.body.classList.add('w-lock');
  requestAnimationFrame(() => el.classList.add('show'));

  const secs = [...el.querySelectorAll('.w-slide')];
  const dots = [...el.querySelectorAll('.w-dots i')];
  const next = el.querySelector('.w-next');
  let i = 0;

  function go(n) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    secs.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('left', k < i); });
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    next.textContent = i === slides.length - 1 ? 'Boshlash ✨' : 'Keyingi';
    haptic();
  }
  function close(start) {
    markSeen();
    el.classList.remove('show');
    document.body.classList.remove('w-lock');
    setTimeout(() => el.remove(), 450);
    if (start && onStart) onStart();
  }

  next.onclick = () => (i === slides.length - 1 ? close(true) : go(i + 1));
  el.querySelector('.w-skip').onclick = () => close(false);
  dots.forEach((d, k) => { d.onclick = () => go(k); });

  // barmoq bilan surish
  let x0 = null;
  el.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
  });
}
