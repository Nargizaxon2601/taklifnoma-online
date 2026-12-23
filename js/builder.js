// Mijoz ilovasi: taklifnoma yaratish, tahrirlash, ulashish va to'lov
import { db, anonUser, cfg, inviteUrl, newId } from './fb.js';
import { ref, get, update, onValue } from './vendor/firebase.js';
import { TYPES, THEMES, MUSIC, OPENINGS, MONTHS, typeById, themeById, sample } from './templates.js';
import { esc, deco, themeVars, inviteTitle, parseDate, premiumPreviewHtml } from './render.js';
import * as music from './music.js';
import { showWelcome } from './welcome.js';

const $ = (s, r = document) => r.querySelector(s);
const tg = () => (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData ? window.Telegram.WebApp : null);
let uid = null;
let cur = null;        // tahrirlanayotgan taklifnoma: { id|null, d }
let stack = ['home'];
let detailUnsubs = [];

// ---------- yordamchilar ----------
function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { e.hidden = true; }, 2200); }
function openLink(url) {
  const w = tg();
  if (w && /^https:\/\/t\.me\//.test(url) && w.openTelegramLink) return w.openTelegramLink(url);
  if (w && w.openLink) return w.openLink(url);
  window.open(url, '_blank', 'noopener');
}
async function copy(t) {
  try { await navigator.clipboard.writeText(t); }
  catch { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
  toast('Nusxalandi ✓');
}
const fmtDate = (s) => { const d = parseDate(s); return d ? `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}` : ''; };

// ---------- navigatsiya ----------
function show(view, push = true) {
  document.querySelectorAll('.view').forEach((v) => { v.hidden = v.id !== 'v-' + view; });
  if (push && stack[stack.length - 1] !== view) stack.push(view);
  const canBack = stack.length > 1;
  $('.back').hidden = !canBack;
  const w = tg();
  if (w && w.BackButton) canBack ? w.BackButton.show() : w.BackButton.hide();
  if (view !== 'detail') { detailUnsubs.forEach((f) => f()); detailUnsubs = []; $('#pv').src = 'about:blank'; }
  if (view !== 'form') music.stop();
  window.scrollTo(0, 0);
}
function back() {
  if (stack.length < 2) return;
  stack.pop();
  const v = stack[stack.length - 1];
  if (v === 'home') loadMine();
  show(v, false);
}
$('.back').addEventListener('click', back);
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]');
  if (g) { if (g.dataset.go === 'type') cur = { id: null, d: null }; show(g.dataset.go); }
});

// ---------- bosh sahifa ----------
async function loadMine() {
  const box = $('#my');
  try {
    const s = await get(ref(db, `users/${uid}/invites`));
    const ids = Object.entries(s.val() || {}).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
    if (!ids.length) { box.innerHTML = '<p class="muted">Hali taklifnoma yo\'q. Birinchisini yarating!</p>'; return; }
    const metas = await Promise.all(ids.map((id) => get(ref(db, `meta/${id}`)).then((m) => [id, m.val()])));
    box.innerHTML = metas.filter((x) => x[1]).map(([id, m]) => `
      <button class="item" data-id="${id}">
        <span class="ic">${typeById(m.type).icon}</span>
        <span class="it"><b>${esc(m.title || 'Taklifnoma')}</b><small>${esc(typeById(m.type).name)} · ${esc(fmtDate(m.date))}</small></span>
        <span class="pill ${m.status === 'paid' ? 'ok' : m.payReq ? 'wait' : ''}">${m.status === 'paid' ? 'Faol' : m.payReq ? 'Tekshirilmoqda' : 'Namuna'}</span>
      </button>`).join('');
  } catch (e) { box.innerHTML = '<p class="muted">Yuklab bo\'lmadi. Internetni tekshiring.</p>'; }
}
$('#my').addEventListener('click', (e) => { const it = e.target.closest('.item'); if (it) openDetail(it.dataset.id); });

// ---------- tur tanlash ----------
$('#types').innerHTML = TYPES.map((t) => `<button class="type" data-t="${t.id}"><span>${t.icon}</span>${esc(t.name)}</button>`).join('');
$('#types').addEventListener('click', (e) => {
  const b = e.target.closest('.type'); if (!b) return;
  const s = sample(b.dataset.t);
  cur = { id: null, d: { ...s, a: '', b: '', age: '', title: '', venue: '', address: '', hosts: '', date: '' }, sample: s };
  renderThemes(); show('theme');
});

// ---------- shablon tanlash ----------
function renderThemes() {
  const type = cur.d.type;
  const s = cur.sample || sample(type);
  const nm = typeById(type).pair ? `${s.a} &amp; ${s.b}` : esc(s.title || s.a);
  const fits = THEMES.filter((t) => t.for.includes(type));
  const list = [...fits.filter((t) => t.premium), ...fits.filter((t) => !t.premium), ...THEMES.filter((t) => !t.for.includes(type) && !t.premium)];
  $('#themes').innerHTML = list.map((th) => `
    <button class="tcard${cur.d.theme === th.id && cur.id ? ' sel' : ''}${th.premium ? ' prem' : ''}" data-th="${th.id}" style="${themeVars(th)}">
      ${th.premium
        ? `<div class="tprev pmv"><div class="pmv-in">${premiumPreviewHtml({ ...s, type, theme: th.id })}</div><span class="badge">✦ PREMIUM</span></div>`
        : `<div class="tprev">${deco(th)}<small>${esc(typeById(type).caption)}</small><div class="tn">${nm}</div><div class="td">${esc(fmtDate(s.date))}</div>${deco(th, 'bottom')}</div>`}
      <span class="tname">${esc(th.name)}</span><span class="tprice">${esc(priceOf(th.id))}</span>
    </button>`).join('');
  fitPreviews();
}
// Premium ko'rinishni karta kengligiga moslash
const pvObs = 'ResizeObserver' in window ? new ResizeObserver((es) => es.forEach((e) => e.target.style.setProperty('--s', (e.contentRect.width / 390).toFixed(4)))) : null;
// Ekrandan tashqaridagi kartalar animatsiyasini to'xtatib turish (telefon qizib ketmasligi uchun)
const visObs = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '100px' }) : null;
function fitPreviews() {
  document.querySelectorAll('.pmv').forEach((el) => { if (pvObs) pvObs.observe(el); if (visObs) { el.classList.add('off'); visObs.observe(el); } });
}
$('#themes').addEventListener('click', (e) => {
  const b = e.target.closest('.tcard'); if (!b) return;
  cur.d.theme = b.dataset.th;
  if (stack.includes('form')) { stack = stack.slice(0, stack.indexOf('form') + 1); fillForm(); show('form', false); }
  else { fillForm(); show('form'); }
});

// ---------- forma ----------
const F = $('#f');
let photos = [];
function chips(box, items, val, name) {
  box.innerHTML = items.map((x) => `<button type="button" class="chip${x.id === val ? ' sel' : ''}" data-v="${x.id}">${esc(x.name)}</button>`).join('');
  box.dataset.name = name;
}
chips($('#opening'), OPENINGS, 'konvert', 'opening');
chips($('#music'), MUSIC, 'kanon', 'music');
['#opening', '#music'].forEach((sel) => $(sel).addEventListener('click', (e) => {
  const c = e.target.closest('.chip'); if (!c) return;
  $(sel).querySelectorAll('.chip').forEach((x) => x.classList.toggle('sel', x === c));
  cur.d[$(sel).dataset.name] = c.dataset.v;
  if (sel === '#music') { if (c.dataset.v === 'none') music.stop(); else music.play(c.dataset.v); }
}));
$('#theme-chip').addEventListener('click', () => { collect(); renderThemes(); show('theme'); });

function fillForm() {
  const d = cur.d, t = typeById(d.type);
  $('#form-title').textContent = `${t.icon} ${t.name}`;
  F.querySelector('.pair').hidden = !t.pair;
  F.querySelector('.single').hidden = !!t.pair;
  F.querySelector('.agef').hidden = !t.age;
  F.querySelector('.titlef').hidden = !t.title;
  F.querySelector('.lab-a').textContent = t.title ? 'Kimning tadbiri (ixtiyoriy)' : t.id === 'sunnat' || t.id === 'beshik' ? 'Farzand ismi' : 'Ism';
  F.a.required = F.b.required = !!t.pair;
  F.a1.required = !t.pair && !t.title;
  F.title.required = !!t.title;
  F.a.value = t.pair ? d.a || '' : ''; F.b.value = d.b || '';
  F.a1.value = t.pair ? '' : d.a || '';
  F.age.value = d.age || ''; F.title.value = d.title || '';
  F.date.value = d.date || ''; F.venue.value = d.venue || ''; F.address.value = d.address || ''; F.map.value = d.map || '';
  F.text.value = d.text || t.text; F.hosts.value = d.hosts || ''; F.phone.value = d.phone || ''; F.musicUrl.value = d.musicUrl || '';
  F.countdown.checked = d.countdown !== false; F.rsvp.checked = d.rsvp !== false;
  chips($('#opening'), OPENINGS, d.opening || 'konvert', 'opening');
  chips($('#music'), MUSIC, d.music || 'kanon', 'music');
  $('#theme-chip').textContent = themeById(d.theme).name + ' — o\'zgartirish';
  photos = (d.photos || []).slice();
  renderPhotos();
  $('#ferr').textContent = '';
}
function collect() {
  const d = cur.d, t = typeById(d.type);
  Object.assign(d, {
    a: (t.pair ? F.a.value : F.a1.value).trim(), b: t.pair ? F.b.value.trim() : '',
    age: t.age ? F.age.value.replace(/\D/g, '') : '', title: t.title ? F.title.value.trim() : '',
    date: F.date.value, venue: F.venue.value.trim(), address: F.address.value.trim(), map: F.map.value.trim(),
    text: F.text.value.trim(), hosts: F.hosts.value.trim(), phone: F.phone.value.trim(), musicUrl: F.musicUrl.value.trim(),
    countdown: F.countdown.checked, rsvp: F.rsvp.checked, photos: photos.slice(),
  });
  return d;
}

function renderPhotos() {
  $('#photos').innerHTML = photos.map((p, i) => `<div class="ph"><img src="${p}" alt="">${i === 0 ? '<em>Muqova</em>' : ''}<button type="button" data-rm="${i}" aria-label="O'chirish">×</button>${i ? `<button type="button" class="up" data-up="${i}" aria-label="Oldinga">↑</button>` : ''}</div>`).join('');
  $('.filebtn').hidden = photos.length >= 6;
}
$('#photos').addEventListener('click', (e) => {
  const rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
  if (rm) photos.splice(+rm.dataset.rm, 1);
  if (up) { const i = +up.dataset.up; [photos[i - 1], photos[i]] = [photos[i], photos[i - 1]]; }
  renderPhotos();
});
function compress(file) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let max = 1000, q = 0.72, out = '';
      for (let i = 0; i < 6; i++) {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        out = c.toDataURL('image/jpeg', q);
        if (out.length < 300000) break;
        max *= 0.82; q -= 0.06;
      }
      res(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); };
    img.src = url;
  });
}
$('#pf').addEventListener('change', async (e) => {
  for (const f of Array.from(e.target.files).slice(0, 6 - photos.length)) {
    try { photos.push(await compress(f)); renderPhotos(); } catch { toast('Rasmni o\'qib bo\'lmadi'); }
  }
  e.target.value = '';
});

F.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = collect();
  if (!d.date) { $('#ferr').textContent = 'Sana va vaqtni kiriting'; return; }
  if (d.map && !/^https?:\/\//.test(d.map)) d.map = '';
  if (d.musicUrl && !/^https?:\/\//.test(d.musicUrl)) d.musicUrl = '';
  const btn = $('#save'); btn.disabled = true; btn.textContent = 'Saqlanmoqda…';
  music.stop();
  try {
    const now = Date.now();
    const clean = JSON.parse(JSON.stringify(d));
    if (!clean.photos.length) delete clean.photos;
    let id = cur.id;
    if (!id) {
      id = newId();
      await update(ref(db), {
        [`invites/${id}`]: { owner: uid, d: clean, created: now, updated: now },
        [`meta/${id}`]: { owner: uid, status: 'draft', created: now, title: inviteTitle(d), type: d.type, date: d.date, theme: d.theme || '' },
        [`users/${uid}/invites/${id}`]: now,
      });
      cur.id = id;
    } else {
      await update(ref(db), {
        [`invites/${id}/d`]: clean, [`invites/${id}/updated`]: now,
        [`meta/${id}/title`]: inviteTitle(d), [`meta/${id}/date`]: d.date, [`meta/${id}/type`]: d.type, [`meta/${id}/theme`]: d.theme || '',
      });
    }
    stack = ['home'];
    openDetail(id);
  } catch (err) {
    console.error(err);
    $('#ferr').textContent = "Saqlab bo'lmadi. Internetni tekshirib, qayta urinib ko'ring." + (/size|length|validate|permission/i.test(String(err)) ? ' (Rasmlar juda katta bo\'lishi mumkin)' : '');
  } finally { btn.disabled = false; btn.textContent = 'Saqlash va ko\'rish'; }
});

// ---------- tafsilot: ko'rish, ulashish, to'lov ----------
async function openDetail(id) {
  show('detail');
  const pv = $('#pv');
  pv.src = inviteUrl(id) + '&live=1';
  const url = inviteUrl(id);
  let meta = null, inv = null;
  $('#a-copy').onclick = () => copy(url);
  $('#a-open').onclick = () => openLink(url);
  $('#a-share').onclick = () => {
    const text = `${meta ? meta.title : 'Taklifnoma'} — sizni taklif qilamiz! 💌`;
    if (tg()) openLink(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
    else if (navigator.share) navigator.share({ title: text, url }).catch(() => {});
    else copy(url);
  };
  $('#a-edit').onclick = async () => {
    if (!inv) inv = (await get(ref(db, `invites/${id}/d`))).val();
    cur = { id, d: { ...inv } };
    fillForm(); show('form');
  };
  detailUnsubs.push(onValue(ref(db, `meta/${id}`), (s) => {
    meta = s.val(); if (!meta) return;
    $('#d-title').textContent = meta.title || 'Taklifnoma';
    $('#d-sub').textContent = `${typeById(meta.type).name} · ${fmtDate(meta.date)} · kod: ${id}`;
    const st = $('#d-status');
    st.textContent = meta.status === 'paid' ? 'Faol ✓' : meta.payReq ? 'To\'lov tekshirilmoqda' : 'Namuna';
    st.className = 'pill ' + (meta.status === 'paid' ? 'ok' : meta.payReq ? 'wait' : '');
    renderPay(id, meta, inv);
  }));
  detailUnsubs.push(onValue(ref(db, `rsvp/${id}`), (s) => renderRsvp(s.val() || {}), () => {}));
  get(ref(db, `invites/${id}/d`)).then((s) => { inv = s.val(); if (meta && !meta.theme && meta.status !== 'paid') renderPay(id, meta, inv); });
}

// Narx: premium shablon yoki oddiy
const priceOf = (themeId) => (themeById(themeId || '').premium && themeId ? (cfg.pricePremium || cfg.price) : cfg.price) || '';
function renderPay(id, meta, inv) {
  const box = $('#paybox');
  if (meta.status === 'paid') {
    box.innerHTML = `<div class="okbox"><b>🎉 Taklifnomangiz faol!</b><p>"NAMUNA" yozuvi olib tashlandi. Havolani mehmonlarga yuboring — ular javob qoldira oladi.</p></div>`;
    return;
  }
  const admin = (cfg.admin || '').replace(/^@/, '');
  const themeId = meta.theme || (inv && inv.theme) || '';
  const prem = !!(themeId && themeById(themeId).premium);
  const price = priceOf(themeId);
  const askMsg = `Assalomu alaykum! Taklifnoma uchun to'lov qilmoqchiman.\nBuyurtma kodi: ${id}\nShablon: ${prem ? '✦ Premium' : 'Oddiy'} — ${price}\nKarta raqamini yuboring.`;
  const paidMsg = `Assalomu alaykum! To'lov qildim, chekni yuboryapman.\nBuyurtma kodi: ${id}\nSumma: ${price}`;
  box.innerHTML = `
    <h3>Yoqdimi? To'lov qiling 💳</h3>
    <p>Hozir taklifnomada <b>"NAMUNA"</b> yozuvi bor. To'lovdan so'ng yozuv olib tashlanadi va mehmonlar javob qoldira oladi.</p>
    ${price ? `<div class="price">Narxi: <b>${esc(price)}</b>${prem ? ' <span class="pill">✦ Premium</span>' : ''}</div>` : ''}
    <ol class="steps">
      <li><b>"Karta raqamini so'rash"</b> tugmasini bosing — Telegram'da adminga tayyor xabar ochiladi.</li>
      <li>Admin yuborgan kartaga <b>${esc(price || 'to\'lov')}</b> o'tkazing va chekni (skrinshot) yuboring.</li>
      <li><b>"To'lov qildim"</b> ni bosing. Admin tasdiqlagach taklifnoma avtomatik faollashadi.</li>
    </ol>
    <p class="muted">Buyurtma kodi: <b>${id}</b></p>
    <div class="actions">
      ${admin ? `<button class="btn" id="p-ask">💳 Karta raqamini so'rash</button>` : ''}
      <button class="btn ghost" id="p-done" ${meta.payReq ? 'disabled' : ''}>${meta.payReq ? '✓ Xabar berildi — tekshirilmoqda' : '✅ To\'lov qildim'}</button>
    </div>`;
  const pa = $('#p-ask'); if (pa) pa.onclick = () => openLink(`https://t.me/${admin}?text=${encodeURIComponent(askMsg)}`);
  $('#p-done').onclick = async () => {
    try { await update(ref(db, `meta/${id}`), { payReq: Date.now() }); toast('Admin xabardor qilindi'); if (admin) openLink(`https://t.me/${admin}?text=${encodeURIComponent(paidMsg)}`); }
    catch { toast('Xatolik, qayta urinib ko\'ring'); }
  };
}

function renderRsvp(all) {
  const rows = Object.values(all).sort((a, b) => b.t - a.t);
  const box = $('#rsvps');
  if (!rows.length) { box.innerHTML = ''; return; }
  const yes = rows.filter((r) => r.go), people = yes.reduce((s, r) => s + (r.count || 1), 0);
  box.innerHTML = `<h3>Mehmonlar javobi</h3>
    <div class="stats"><div><b>${people}</b><small>kishi keladi</small></div><div><b>${yes.length}</b><small>"Boraman"</small></div><div><b>${rows.length - yes.length}</b><small>"Bora olmayman"</small></div></div>
    <ul class="rl">${rows.map((r) => `<li><span class="${r.go ? 'y' : 'n'}">${r.go ? '✓' : '✗'}</span><div><b>${esc(r.name)}</b>${r.go ? ` · ${r.count} kishi` : ''}${r.msg ? `<p>${esc(r.msg)}</p>` : ''}</div></li>`).join('')}</ul>`;
}

// ---------- ishga tushirish ----------
async function boot() {
  const w = tg();
  if (w) {
    try { w.ready(); w.expand(); w.BackButton && w.BackButton.onClick(back); } catch {}
    document.documentElement.classList.add('in-tg');
  }
  // birinchi kirishda kutib olish ekrani
  showWelcome({
    force: new URLSearchParams(location.search).has('welcome'),
    onStart: () => { cur = { id: null, d: null }; show('type'); },
  });
  try { uid = (await anonUser()).uid; }
  catch (e) { $('#my').innerHTML = '<p class="muted">Ulanib bo\'lmadi. Internetni tekshirib, sahifani yangilang.</p>'; return; }
  loadMine();
  // ?open=ID orqali to'g'ridan-to'g'ri ochish
  const q = new URLSearchParams(location.search).get('open') || (w && w.initDataUnsafe && w.initDataUnsafe.start_param);
  if (q && /^[a-z0-9]{6,12}$/.test(q)) openDetail(q);
}
// Telegram skripti asinxron yuklanadi
if (document.readyState === 'complete') boot(); else window.addEventListener('load', boot);
