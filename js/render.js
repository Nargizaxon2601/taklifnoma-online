// Taklifnoma sahifasini chizish (ko'rish sahifasi va oldindan ko'rish uchun umumiy)
import { typeById, themeById, MONTHS, WEEKDAYS } from './templates.js';
import { premiumHero, isPremium } from './premium.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '');

export function parseDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(s || '');
  if (!m) return null;
  return new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
}
const pad = (n) => String(n).padStart(2, '0');

export function names(d) {
  const t = typeById(d.type);
  if (t.pair) return [d.a || 'Kuyov', d.b || 'Kelin'];
  if (t.title) return [d.title || d.a || 'Tadbir'];
  return [d.a || 'Ism'];
}
export function inviteTitle(d) {
  const n = names(d);
  return n.length === 2 ? `${n[0]} & ${n[1]}` : n[0];
}
export function fillText(d) {
  return String(d.text || '').replace(/\{ism\}/g, d.a || '').replace(/\{yosh\}/g, d.age || '');
}

// ---------- bezaklar (SVG) ----------
const svg = (vb, body, cls = '') => `<svg class="orn ${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const DECO = {
  flourish: () => svg('0 0 300 40', `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
    <path d="M150 20 C130 2 105 2 95 18 C88 30 104 34 108 24 C111 16 100 12 96 18"/>
    <path d="M150 20 C170 2 195 2 205 18 C212 30 196 34 192 24 C189 16 200 12 204 18"/>
    <path d="M95 20 H20 M205 20 H280"/><circle cx="14" cy="20" r="2.5" fill="currentColor"/><circle cx="286" cy="20" r="2.5" fill="currentColor"/>
    <path d="M150 10 L158 20 L150 30 L142 20 Z" fill="currentColor"/></g>`),
  line: () => svg('0 0 300 20', `<g stroke="currentColor" stroke-width="1"><path d="M40 10 H130 M170 10 H260"/><circle cx="150" cy="10" r="3.5" fill="none"/></g>`),
  floral: () => svg('0 0 300 70', `<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">
    <path d="M150 60 C120 50 90 45 40 52"/><path d="M150 60 C180 50 210 45 260 52"/>
    ${[70, 100, 200, 230].map((x, i) => `<path d="M${x} ${50 - (i % 2) * 2} q ${i < 2 ? -8 : 8} -16 ${i < 2 ? 6 : -6} -22 q 4 14 ${i < 2 ? -6 : 6} 22"/>`).join('')}
    </g><g fill="currentColor">${[[150, 34, 10], [118, 44, 6], [182, 44, 6], [50, 48, 4], [250, 48, 4]].map(([x, y, r]) =>
      [0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - r * 0.75}" rx="${r * 0.42}" ry="${r * 0.72}" transform="rotate(${a} ${x} ${y})" opacity=".85"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * 0.28}" fill="#fff" opacity=".8"/>`).join('')}</g>`),
  geo: () => {
    const star = (cx, cy, r) => {
      let p = ''; for (let i = 0; i < 16; i++) { const a = (Math.PI / 8) * i - Math.PI / 2; const rr = i % 2 ? r * 0.62 : r; p += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; }
      return `<path d="${p}Z"/><circle cx="${cx}" cy="${cy}" r="${r * 0.32}"/>`;
    };
    return svg('0 0 300 44', `<g fill="none" stroke="currentColor" stroke-width="1.2">${[30, 90, 150, 210, 270].map((x, i) => star(x, 22, i === 2 ? 19 : 13)).join('')}
      <path d="M0 4 H300 M0 40 H300" stroke-dasharray="2 5"/></g>`);
  },
  balloons: () => svg('0 0 300 90', [['#ff5a7a', 110, 34], ['#ffb400', 150, 26], ['#4cc3ff', 190, 36]].map(([c, x, y]) =>
    `<path d="M${x} ${y + 22} q -6 18 4 36" stroke="#9a8" fill="none"/><ellipse cx="${x}" cy="${y}" rx="16" ry="21" fill="${c}"/><ellipse cx="${x - 6}" cy="${y - 8}" rx="4" ry="6" fill="#fff" opacity=".5"/>`).join('')),
  stars: () => svg('0 0 300 50', `<g fill="currentColor">${[[90, 26, 7], [120, 14, 4], [150, 24, 11], [180, 12, 4], [210, 28, 7]].map(([x, y, r]) =>
    `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}Z"/>`).join('')}</g>`),
};
export const deco = (th, cls) => (DECO[th.deco] || DECO.line)().replace('class="orn ', `class="orn ${cls || ''} `);

export function themeVars(th) {
  return `--bg:${th.bg};--paper:${th.paper};--ink:${th.ink};--accent:${th.accent};--soft:${th.soft};--head:${th.head};--body:${th.body}`;
}

function countdownHtml() {
  return `<div class="cd">${[['d', 'kun'], ['h', 'soat'], ['m', 'daqiqa'], ['s', 'soniya']].map(([k, l]) =>
    `<div><b data-cd="${k}">0</b><span>${l}</span></div>`).join('')}</div>`;
}

function gcalUrl(d, title) {
  const dt = parseDate(d.date); if (!dt) return '';
  const f = (x) => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
  const end = new Date(dt.getTime() + 4 * 3600e3);
  const q = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${f(dt)}/${f(end)}`, location: [d.venue, d.address].filter(Boolean).join(', ') });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}

function mapUrl(d) {
  const u = safeUrl(d.map);
  if (u) return u;
  const q = [d.venue, d.address].filter(Boolean).join(', ');
  return q ? 'https://yandex.uz/maps/?text=' + encodeURIComponent(q) : '';
}

// Shablon tanlash kartasi uchun premium bosh qismning jonli ko'rinishi
export function premiumPreviewHtml(d) {
  const th = themeById(d.theme);
  return `<div class="inv pm pm-${th.scene} opened${th.dark ? ' dark' : ''}" style="${themeVars(th)}">${premiumHero(d, th, { esc, names, parseDate, MONTHS, typeById, fillText })}</div>`;
}

// opts: { paid, preview, rsvpEnabled }
export function inviteHtml(d, opts = {}) {
  const t = typeById(d.type), th = themeById(d.theme);
  const n = names(d);
  const dt = parseDate(d.date);
  const photos = (d.photos || []).filter((p) => /^data:image\//.test(p));
  const title = inviteTitle(d);
  const namesHtml = n.length === 2
    ? `<h1 class="names"><span>${esc(n[0])}</span><i>&amp;</i><span>${esc(n[1])}</span></h1>`
    : `<h1 class="names"><span>${esc(n[0])}</span></h1>${d.age && t.age ? `<div class="age"><b>${esc(d.age)}</b> yosh</div>` : ''}`;
  const initials = n.map((x) => (x || '?').trim().charAt(0).toUpperCase()).join(n.length === 2 ? '&' : '');
  const dateLine = dt ? `<div class="dline"><span>${pad(dt.getDate())}</span><em>•</em><span>${pad(dt.getMonth() + 1)}</span><em>•</em><span>${dt.getFullYear()}</span></div>` : '';
  const map = mapUrl(d), cal = gcalUrl(d, title + ' — ' + t.name);
  const phone = (d.phone || '').replace(/[^\d+]/g, '');

  const pm = isPremium(th);
  const heroHtml = pm ? premiumHero(d, th, { esc, names, parseDate, MONTHS, typeById, fillText }) : `<section class="hero">
      ${deco(th, 'top')}
      <p class="caption">${esc(t.caption)}</p>
      ${photos[0] ? `<div class="cover"><img src="${photos[0]}" alt=""></div>` : ''}
      ${namesHtml}
      ${dateLine}
      ${deco(th, 'bottom')}
    </section>`;
  return `<div class="inv th-${th.id}${pm ? ' pm pm-' + th.scene + (th.dark ? ' pm-dk' : '') : ''} op-${esc(d.opening || 'konvert')}${th.dark ? ' dark' : ''}${opts.paid ? '' : ' unpaid'}" style="${themeVars(th)}">
  <div class="fx fx-${th.fx}"></div>
  <div class="opening" role="button" tabindex="0" aria-label="Taklifnomani ochish">
    <div class="env">
      <div class="env-back"></div><div class="env-letter">${deco(th)}<div class="mini-names">${esc(title)}</div></div>
      <div class="env-front"></div><div class="env-flap"></div>
      <div class="seal"><span>${esc(initials)}</span></div>
    </div>
    <div class="curtain l"></div><div class="curtain r"></div>
    <div class="glow"></div>
    <p class="tap">Ochish uchun bosing</p>
  </div>
  <main class="paper">
    ${heroHtml}
    ${pm && photos[0] ? `<section class="cover-s rv"><div class="cover"><img src="${photos[0]}" alt=""></div></section>` : ''}
    <section class="msg rv"><p>${esc(fillText(d)).replace(/\n/g, '<br>')}</p></section>
    ${d.countdown !== false && dt ? `<section class="count rv"><h2>${/nikoh|fotiha|sunnat|beshik/.test(t.id) ? "To'yga" : 'Bayramga'} qadar</h2>${countdownHtml()}</section>` : ''}
    ${dt || d.venue ? `<section class="when rv">
      <h2>Qachon va qayerda</h2>
      ${dt ? `<div class="bigdate"><div class="wd">${WEEKDAYS[dt.getDay()]}</div><div class="dm"><b>${dt.getDate()}</b><span>${MONTHS[dt.getMonth()]}<br>${dt.getFullYear()}</span></div><div class="tm">soat ${pad(dt.getHours())}:${pad(dt.getMinutes())}</div></div>` : ''}
      ${d.venue ? `<div class="venue">${esc(d.venue)}</div>` : ''}
      ${d.address ? `<div class="addr">${esc(d.address)}</div>` : ''}
      <div class="btns">${map ? `<a class="btn" href="${esc(map)}" target="_blank" rel="noopener">📍 Xaritada ochish</a>` : ''}${cal ? `<a class="btn ghost" href="${esc(cal)}" target="_blank" rel="noopener">🗓 Kalendarga qo'shish</a>` : ''}</div>
    </section>` : ''}
    ${photos.length > 1 ? `<section class="gallery rv"><h2>Lahzalar</h2><div class="gal">${photos.slice(1).map((p, i) => `<img src="${p}" alt="" data-i="${i + 1}">`).join('')}</div></section>` : ''}
    ${d.rsvp !== false ? `<section class="rsvp rv" id="rsvp"><h2>Kelasizmi?</h2>
      <p class="sub">Iltimos, javobingizni bildiring</p>
      <form class="rf">
        <input name="name" maxlength="60" placeholder="Ismingiz" required>
        <select name="count">${[1, 2, 3, 4, 5, 6].map((x) => `<option value="${x}">${x} kishi</option>`).join('')}</select>
        <div class="go"><label><input type="radio" name="go" value="1" checked><span>Boraman</span></label><label><input type="radio" name="go" value="0"><span>Bora olmayman</span></label></div>
        <textarea name="msg" maxlength="300" rows="2" placeholder="Tilaklaringiz (ixtiyoriy)"></textarea>
        <button class="btn" type="submit">Javob yuborish</button>
        <p class="rmsg"></p>
      </form></section>` : ''}
    <section class="foot rv">
      ${deco(th)}
      ${d.hosts ? `<p class="hosts">${esc(d.hosts).replace(/\n/g, '<br>')}</p>` : ''}
      ${phone ? `<a class="btn ghost" href="tel:${esc(phone)}">📞 ${esc(d.phone)}</a>` : ''}
    </section>
  </main>
  <button class="mbtn" aria-label="Musiqa" hidden>♪</button>
  ${opts.paid ? '' : `<div class="wm" aria-hidden="true">${'<span>NAMUNA</span>'.repeat(14)}</div>`}
  <div class="lb" hidden><img alt=""></div>
</div>`;
}

// Hayot: ochilish, sanoq, animatsiyalar
export function mountInvite(root, d, opts = {}) {
  root.innerHTML = inviteHtml(d, opts);
  const inv = root.firstElementChild;
  const op = inv.querySelector('.opening');
  const mbtn = inv.querySelector('.mbtn');
  const hasMusic = (d.music && d.music !== 'none') || safeUrl(d.musicUrl);

  const open = () => {
    if (inv.classList.contains('opened')) return;
    inv.classList.add('opening-now');
    if (hasMusic && opts.onMusic) { opts.onMusic(true); mbtn.hidden = false; mbtn.classList.add('on'); }
    setTimeout(() => { inv.classList.add('opened'); startFx(inv); }, 1500);
  };
  op.addEventListener('click', open);
  op.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') open(); });
  if (opts.skipOpening) { inv.classList.add('opening-now', 'opened'); startFx(inv); }
  mbtn.addEventListener('click', () => {
    const on = !mbtn.classList.contains('on');
    mbtn.classList.toggle('on', on);
    opts.onMusic && opts.onMusic(on);
  });

  // sanoq
  const dt = parseDate(d.date);
  // bir nechta sanoq bo'lishi mumkin (masalan, premium bosh qismida ham)
  const cells = { d: [], h: [], m: [], s: [] };
  inv.querySelectorAll('[data-cd]').forEach((e) => { (cells[e.dataset.cd] || []).push(e); });
  let cdTimer = null;
  if (dt && cells.d.length) {
    const set = (k, v) => cells[k].forEach((e) => { e.textContent = v; });
    const tick = () => {
      let s = Math.max(0, Math.floor((dt - Date.now()) / 1000));
      set('d', Math.floor(s / 86400)); s %= 86400;
      set('h', pad(Math.floor(s / 3600))); s %= 3600;
      set('m', pad(Math.floor(s / 60))); set('s', pad(s % 60));
    };
    tick(); cdTimer = setInterval(tick, 1000);
  }

  // ko'rinishda paydo bo'lish
  const scroller = opts.scroller || null;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: scroller, threshold: 0.15 });
    inv.querySelectorAll('.rv').forEach((e) => io.observe(e));
  } else inv.querySelectorAll('.rv').forEach((e) => e.classList.add('in'));

  // "Ishtirokni tasdiqlash" — javob bo'limiga silliq o'tish
  const cta = inv.querySelector('[data-cta]');
  if (cta) cta.addEventListener('click', (e) => { e.preventDefault(); const r = inv.querySelector('#rsvp'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  // rasmni kattalashtirish
  const lb = inv.querySelector('.lb');
  inv.querySelectorAll('.gal img, .cover img').forEach((im) => im.addEventListener('click', () => { lb.querySelector('img').src = im.src; lb.hidden = false; }));
  lb.addEventListener('click', () => { lb.hidden = true; });

  // RSVP
  const form = inv.querySelector('.rf');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = form.querySelector('.rmsg');
      if (!opts.onRsvp) { msg.textContent = "Bu namuna — javoblar to'lovdan keyin qabul qilinadi."; return; }
      const f = new FormData(form);
      const btn = form.querySelector('button'); btn.disabled = true;
      try {
        await opts.onRsvp({ name: String(f.get('name')).trim().slice(0, 60), count: +f.get('count') || 1, go: f.get('go') === '1', msg: String(f.get('msg') || '').trim().slice(0, 300) });
        form.innerHTML = `<p class="thanks">${f.get('go') === '1' ? 'Rahmat! Sizni kutamiz 🤍' : 'Rahmat, javobingiz uchun!'}</p>`;
      } catch (err) { msg.textContent = 'Yuborilmadi, qayta urinib ko\'ring.'; btn.disabled = false; }
    });
  }
  return { destroy() { clearInterval(cdTimer); } };
}

function startFx(inv) {
  const fx = inv.querySelector('.fx');
  if (!fx || fx.childElementCount || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const kind = fx.className.replace(/.*fx-/, '');
  if (kind === 'none') return;
  const count = kind === 'confetti' ? 26 : 16;
  const colors = ['#ff5a7a', '#ffb400', '#4cc3ff', '#7bd389', '#b07cff'];
  for (let i = 0; i < count; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 10).toFixed(2) + 's';
    s.style.animationDuration = (8 + Math.random() * 8).toFixed(2) + 's';
    const sc = 0.6 + Math.random() * 0.8;
    s.style.setProperty('--sc', sc.toFixed(2));
    if (kind === 'confetti') s.style.background = colors[i % colors.length];
    fx.appendChild(s);
  }
}
