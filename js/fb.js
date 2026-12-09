// Firebase ulanishi (barcha sahifalar uchun umumiy)
import {
  initializeApp, getAuth, signInAnonymously, onAuthStateChanged, connectAuthEmulator,
  getDatabase, connectDatabaseEmulator,
} from './vendor/firebase.js';

export const cfg = window.TAKLIF_CONFIG || {};
export const emu = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]emu=1/.test(location.search);

const app = initializeApp(emu
  ? { apiKey: 'demo', projectId: 'demo-taklif', databaseURL: 'http://127.0.0.1:9000?ns=demo-taklif-default-rtdb' }
  : cfg.firebase);
export const auth = getAuth(app);
export const db = getDatabase(app);
if (emu) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectDatabaseEmulator(db, '127.0.0.1', 9000);
}

let userP = null;
// Anonim foydalanuvchi (mijoz yoki mehmon)
export function anonUser() {
  if (!userP) {
    userP = new Promise((res, rej) => {
      const off = onAuthStateChanged(auth, (u) => {
        if (u) { off(); res(u); }
        else signInAnonymously(auth).catch((e) => { off(); userP = null; rej(e); });
      });
    });
  }
  return userP;
}

export function siteBase() {
  if (emu || /^(localhost|127\.)/.test(location.hostname)) return location.href.replace(/[^/]*([?#].*)?$/, '');
  return cfg.siteUrl || location.href.replace(/[^/]*([?#].*)?$/, '');
}
export function inviteUrl(id) { return siteBase() + 'i.html?id=' + id + (emu ? '&emu=1' : ''); }

const CH = 'abcdefghjkmnpqrstuvwxyz23456789';
export function newId(n = 8) {
  const a = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(a, (x) => CH[x % CH.length]).join('');
}
