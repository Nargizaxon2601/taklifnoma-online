// Mehmon ko'radigan taklifnoma sahifasi: i.html?id=XXXX
import { db, anonUser } from './fb.js';
import { ref, get, push, onValue } from './vendor/firebase.js';
import { mountInvite, inviteTitle } from './render.js';
import { typeById } from './templates.js';
import * as music from './music.js';

const app = document.getElementById('app');
const qs = new URLSearchParams(location.search);
const id = (qs.get('id') || '').replace(/[^a-z0-9]/g, '');
const fail = (t) => { app.innerHTML = `<p class="state">${t}</p>`; };

async function main() {
  if (!id) return fail('Taklifnoma topilmadi.');
  let d, meta;
  try {
    const [a, b] = await Promise.all([get(ref(db, `invites/${id}/d`)), get(ref(db, `meta/${id}/status`))]);
    d = a.val(); meta = b.val();
  } catch (e) { return fail("Internet aloqasini tekshirib, qayta urinib ko'ring."); }
  if (!d) return fail("Taklifnoma topilmadi yoki o'chirilgan.");
  const paid = meta === 'paid';
  document.title = `${inviteTitle(d)} — ${typeById(d.type).name}`;
  const inst = mountInvite(app, d, {
    paid,
    skipOpening: qs.has('skip'),
    onMusic: (on) => (on ? music.play(d.music, /^https?:\/\//.test(d.musicUrl || '') ? d.musicUrl : '') : music.stop()),
    onRsvp: paid ? async (r) => {
      await anonUser();
      await push(ref(db, `rsvp/${id}`), { ...r, t: Date.now() });
    } : null,
  });
  // egasi tahrirlasa — sahifa avtomatik yangilanadi (oldindan ko'rishda qulay)
  if (qs.has('live')) {
    let first = true;
    onValue(ref(db, `meta/${id}/status`), (s) => { if (!first && (s.val() === 'paid') !== paid) location.reload(); first = false; });
  }
  window.__inv = inst;
}
document.addEventListener('visibilitychange', () => { if (document.hidden && music.isPlaying()) { music.stop(); document.querySelector('.mbtn')?.classList.remove('on'); } });
main();
