// Admin paneli: to'lovlarni tasdiqlash
import { db, auth, inviteUrl } from './fb.js';
import { ref, get, update, onValue, query, orderByChild, limitToLast, signInWithEmailAndPassword, signOut, onAuthStateChanged } from './vendor/firebase.js';
import { typeById, themeById, MONTHS } from './templates.js';
import { esc, parseDate } from './render.js';

const $ = (s) => document.querySelector(s);
const views = ['login', 'noadmin', 'admin'];
const show = (v) => views.forEach((x) => { $('#v-' + x).hidden = x !== v; });
const toast = (t) => { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { e.hidden = true; }, 2200); };
const fmt = (ms) => { if (!ms) return ''; const d = new Date(ms); return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}, ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const fmtDate = (s) => { const d = parseDate(s); return d ? `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}` : '—'; };

let all = {}, unsub = null;

$('#lf').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#lerr').textContent = '';
  try { await signInWithEmailAndPassword(auth, e.target.email.value.trim(), e.target.pass.value); }
  catch (err) { $('#lerr').textContent = 'Email yoki parol noto\'g\'ri'; }
});
$('#out').addEventListener('click', () => signOut(auth));
$('#cuid').addEventListener('click', () => navigator.clipboard.writeText($('#myuid').textContent).then(() => toast('Nusxalandi')));

onAuthStateChanged(auth, async (u) => {
  if (unsub) { unsub(); unsub = null; }
  $('#out').hidden = !u || u.isAnonymous;
  if (!u || u.isAnonymous) return show('login');
  let ok = false;
  try { ok = (await get(ref(db, `admins/${u.uid}`))).val() === true; } catch {}
  if (!ok) { $('#myuid').textContent = u.uid; return show('noadmin'); }
  show('admin');
  unsub = onValue(query(ref(db, 'meta'), orderByChild('created'), limitToLast(500)), (s) => { all = s.val() || {}; render(); },
    (err) => { $('#orders').innerHTML = `<p class="err">Ruxsat yo'q: ${esc(err.message)}</p>`; });
});

function render() {
  const items = Object.entries(all).map(([id, m]) => ({ id, ...m }));
  const wait = items.filter((m) => m.status !== 'paid' && m.payReq);
  const paid = items.filter((m) => m.status === 'paid');
  $('#stats').innerHTML = `<div><b>${wait.length}</b><small>to'lov kutilmoqda</small></div><div><b>${paid.length}</b><small>faol</small></div><div><b>${items.length}</b><small>jami</small></div>`;
  const f = $('#flt').value, q = $('#q').value.trim().toLowerCase();
  let list = f === 'wait' ? wait : f === 'paid' ? paid : f === 'draft' ? items.filter((m) => m.status !== 'paid') : items;
  if (q) list = items.filter((m) => m.id.includes(q) || (m.title || '').toLowerCase().includes(q));
  list.sort((a, b) => (b.payReq || b.created || 0) - (a.payReq || a.created || 0));
  $('#orders').innerHTML = list.length ? list.map((m) => `
    <div class="order">
      <div class="o1"><div><b>${typeById(m.type).icon} ${esc(m.title || '—')}</b><div class="muted">${esc(typeById(m.type).name)} · ${esc(fmtDate(m.date))}</div>
          <div class="muted">${m.theme ? `${themeById(m.theme).premium ? '✦ Premium' : 'Oddiy'}: ${esc(themeById(m.theme).name)} · <b>${esc((themeById(m.theme).premium ? window.TAKLIF_CONFIG.pricePremium : window.TAKLIF_CONFIG.price) || '')}</b>` : ''}</div></div>
        <span class="pill ${m.status === 'paid' ? 'ok' : m.payReq ? 'wait' : ''}">${m.status === 'paid' ? 'Faol' : m.payReq ? 'Kutilmoqda' : 'Namuna'}</span></div>
      <div class="muted">Kod: <code>${m.id}</code> · yaratildi ${fmt(m.created)}${m.payReq ? ` · "to'ladim" ${fmt(m.payReq)}` : ''}${m.paidAt ? ` · tasdiqlandi ${fmt(m.paidAt)}` : ''}</div>
      <div class="o2">
        <a class="btn ghost small" href="${inviteUrl(m.id)}" target="_blank" rel="noopener">👁 Ko'rish</a>
        ${m.status === 'paid' ? `<button class="btn ghost small" data-a="unpay" data-id="${m.id}">Bekor qilish</button>` : `<button class="btn green small" data-a="pay" data-id="${m.id}">✓ To'landi</button>`}
        <button class="btn ghost small" data-a="copy" data-id="${m.id}">📋 Havola</button>
        <button class="btn red small" data-a="del" data-id="${m.id}">O'chirish</button>
      </div>
    </div>`).join('') : '<p class="muted">Hech narsa yo\'q.</p>';
}
$('#flt').addEventListener('change', render);
$('#q').addEventListener('input', render);

$('#orders').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const id = b.dataset.id, a = b.dataset.a;
  try {
    if (a === 'pay') { await update(ref(db, `meta/${id}`), { status: 'paid', paidAt: Date.now() }); toast('Faollashtirildi ✓'); }
    if (a === 'unpay') { if (!confirm('To\'lovni bekor qilasizmi? "NAMUNA" yozuvi qaytadi.')) return; await update(ref(db, `meta/${id}`), { status: 'draft', paidAt: null, payReq: null }); }
    if (a === 'copy') { await navigator.clipboard.writeText(inviteUrl(id)); toast('Havola nusxalandi'); }
    if (a === 'del') { if (!confirm(`${id} taklifnomasini butunlay o'chirasizmi?`)) return; await update(ref(db), { [`invites/${id}`]: null, [`meta/${id}`]: null, [`rsvp/${id}`]: null }); toast('O\'chirildi'); }
  } catch (err) { toast('Xatolik: ' + err.message); }
});
