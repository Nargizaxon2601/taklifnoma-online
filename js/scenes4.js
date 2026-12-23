// Premium sahnalar (4-to'plam): 3D kitob, Qadimiy eshik, Pochta xati, Neon glass, Tabiat bag'rida, Kino treyler,
// Raqamli sanabosh, Sayohat, Suv ustida, Minimal premium, Qishki sehr, Chiroqlar festivali
import { rnd, f1, blossom, bud, leaf, lantern, candle } from './svgkit.js';
import { sakura, SK_DEFS, ringPair, madrasa } from './scenes3.js';

const stars = (seed, n, w, h) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${f1(r() * w)}" cy="${f1(r() * h)}" r="${f1(.4 + r() * .9)}" style="animation-delay:${f1(r() * 3)}s"/>`; return `<g class="stars" fill="#fff">${s}</g>`; };
const sakCorner = (x, y, k, cls = 'sway') => `<g transform="translate(${x} ${y}) scale(${k} 1)"><g class="${cls}"><path d="M0 0C30 10 50 30 70 60" stroke="#3a2418" stroke-width="4" fill="none"/>${sakura(16, 6, 14, 0)}${sakura(36, 18, 12, 30)}${sakura(52, 36, 13, 10)}${sakura(24, 30, 10, 50)}${sakura(66, 58, 10, 20)}${sakura(6, 22, 9, 40)}${leaf(44, 24, 16, 40, '#6a7a4a')}</g></g>`;

// ======================================================================
// 1) 3D KITOB — hikoya uslubi
// ======================================================================
function kitobBack() {
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${SK_DEFS}
    <radialGradient id="ktBg" cx=".5" cy=".6" r=".8"><stop offset="0" stop-color="#5a3a22"/><stop offset=".6" stop-color="#2a1a10"/><stop offset="1" stop-color="#140c06"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#ktBg)"/>
    ${sakCorner(0, 0, 1)}${sakCorner(360, 0, -1, 'sway2')}
    <path d="M110 0C150 30 210 30 250 0" stroke="#3a2418" stroke-width="4" fill="none"/>${sakura(150, 14, 12, 0)}${sakura(180, 22, 14, 30)}${sakura(212, 14, 12, 10)}${blossom(130, 10, 10, 0)}${blossom(232, 8, 9, 20)}
  </svg>`;
}
function kitobFront() {
  const tree = (x, s) => `<g transform="translate(${x} 176) scale(${s})"><path d="M0 0V-34" stroke="#e9d9bd" stroke-width="4"/><circle cy="-46" r="16" fill="#f6ead2"/><circle cx="-10" cy="-36" r="11" fill="#f1e2c4"/><circle cx="11" cy="-38" r="12" fill="#f1e2c4"/>
    ${[[-6, -50], [6, -44], [-12, -38], [10, -54]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.2" fill="#f4b7c8"/>`).join('')}</g>`;
  return `<svg class="sc-svg front" viewBox="0 0 360 230" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs><linearGradient id="ktPgL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9d6b2"/><stop offset=".85" stop-color="#fbf2de"/><stop offset="1" stop-color="#d9c39a"/></linearGradient>
      <linearGradient id="ktPgR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9c39a"/><stop offset=".15" stop-color="#fbf2de"/><stop offset="1" stop-color="#e9d6b2"/></linearGradient>
      <radialGradient id="ktGlow"><stop offset="0" stop-color="#ffdf9a" stop-opacity=".9"/><stop offset="1" stop-color="#ffdf9a" stop-opacity="0"/></radialGradient></defs>
    <ellipse class="cglow" cx="180" cy="150" rx="150" ry="70" fill="url(#ktGlow)"/>
    <g class="popup"><path d="M120 176V96C120 66 150 52 180 40C210 52 240 66 240 96V176Z" fill="#fbf2de" stroke="#d9c39a"/>
      <path d="M134 176V102C134 78 158 66 180 56C202 66 226 78 226 102V176Z" fill="none" stroke="#e2cfa6" stroke-dasharray="3 3"/>
      ${tree(142, 1)}${tree(218, 1.1)}
      <g transform="translate(180 176)" fill="#3a2614"><circle cx="-9" cy="-46" r="5"/><path d="M-15 -40h12l2 40h-16z"/><circle cx="8" cy="-44" r="4.6"/><path d="M8 -39c-6 0-8 10-10 18l-6 21h30l-6-21c-2-8-2-18-8-18z"/></g>
      ${tree(162, .55)}</g>
    <path d="M30 186C80 170 140 172 180 186V214C140 200 80 198 30 214Z" fill="url(#ktPgL)" stroke="#b89a6a"/>
    <path d="M330 186C280 170 220 172 180 186V214C220 200 280 198 330 214Z" fill="url(#ktPgR)" stroke="#b89a6a"/>
    <path class="page" d="M180 186C220 168 270 166 310 176V200C270 192 220 196 180 212Z" fill="#fbf2de" stroke="#d9c39a"/>
    <path d="M24 214C80 198 140 200 180 216C220 200 280 198 336 214V222C280 206 220 208 180 226C140 208 80 206 24 222Z" fill="#7a4a24"/>
    ${[40, 60, 80, 100, 120].map((x) => `<path d="M${x} ${190 - (x - 30) * .05}C${x + 20} 186 ${x + 40} 186 ${x + 50} 190" stroke="#d9c39a" stroke-width=".6" fill="none"/>`).join('')}
  </svg>`;
}

// ======================================================================
// 2) QADIMIY ESHIK — sharqona
// ======================================================================
function eshikBack() {
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${SK_DEFS}
    <pattern id="esWood" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#4a2a16"/><path d="M0 20h40M20 0v40" stroke="#5c361e" stroke-width="1.2"/><path d="M20 8l12 12-12 12-12-12z" fill="none" stroke="#6e4426" stroke-width="1"/></pattern></defs>
    <rect width="360" height="640" fill="url(#esWood)"/><rect width="360" height="640" fill="#1a0c04" opacity=".35"/>
    <g transform="translate(6 300)"><g class="sway2">${sakura(10, 0, 13, 0)}${sakura(20, 24, 11, 30)}${sakura(6, 46, 12, 10)}${leaf(14, 12, 16, 30, '#6a7a4a')}</g></g>
    <g transform="translate(354 300)"><g class="sway">${sakura(-10, 0, 13, 0)}${sakura(-20, 24, 11, 30)}${sakura(-6, 46, 12, 10)}${leaf(-14, 12, 16, 150, '#6a7a4a')}</g></g>
  </svg>`;
}
function eshikMid() {
  const door = (cls, x, flip) => `<g transform="translate(${x} 0)${flip ? ' scale(-1 1)' : ''}"><g class="${cls}">
    <rect x="0" y="70" width="80" height="190" fill="url(#esDoor)" stroke="#2a1608" stroke-width="2"/>
    ${[84, 150, 206].map((y, i) => `<rect x="10" y="${y}" width="60" height="${i === 1 ? 46 : 52}" rx="3" fill="none" stroke="#2a1608" stroke-width="2"/><rect x="16" y="${y + 6}" width="48" height="${i === 1 ? 34 : 40}" rx="2" fill="none" stroke="#8a5a32" stroke-width="1"/>`).join('')}
    ${[[20, 104], [60, 104], [20, 170], [60, 170], [20, 226], [60, 226]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.4" fill="url(#pmGold)"/>`).join('')}
    <circle cx="70" cy="176" r="7" fill="none" stroke="url(#pmGold)" stroke-width="2.4"/><circle cx="70" cy="168" r="2.6" fill="url(#pmGold)"/></g></g>`;
  return `<svg class="es-mid" viewBox="0 0 360 290" aria-hidden="true">
    <defs><linearGradient id="esDoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e3e1e"/><stop offset=".5" stop-color="#8a5a32"/><stop offset="1" stop-color="#5a3016"/></linearGradient>
      <linearGradient id="esSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8ad0"/><stop offset=".7" stop-color="#bcd6ee"/><stop offset="1" stop-color="#f3e6c8"/></linearGradient>
      <clipPath id="esClip"><path d="M100 260V100C100 70 140 52 180 36C220 52 260 70 260 100V260Z"/></clipPath></defs>
    <path d="M76 270V96C76 56 130 32 180 10C230 32 284 56 284 96V270Z" fill="#3a2010" stroke="url(#pmGold)" stroke-width="4"/>
    <path d="M88 270V98C88 64 136 42 180 22C224 42 272 64 272 98V270" fill="none" stroke="#8a5a32" stroke-width="5" stroke-dasharray="2 3"/>
    <g clip-path="url(#esClip)"><rect x="100" y="30" width="160" height="240" fill="url(#esSky)"/><circle class="sun" cx="180" cy="150" r="40" fill="url(#pmLampGlow)"/>
      <g transform="translate(180 210) scale(.72)">${madrasa('es')}</g><path d="M100 210H260V270H100Z" fill="#7aa85a"/><path d="M166 210H194L214 270H146Z" fill="#e9d6b2"/>
      <path d="M100 216q20-10 40 0M220 216q20-10 40 0" stroke="#4a7a3a" stroke-width="10" fill="none" stroke-linecap="round"/></g>
    ${door('dl', 100, false)}${door('dr', 260, true)}
    <path d="M60 272H300" stroke="url(#pmGold)" stroke-width="5"/>
  </svg>`;
}

// ======================================================================
// 3) POCHTA XATI — retro
// ======================================================================
function pochtaBack() {
  const lav = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0V-70" stroke="#6a7a4a" stroke-width="1.6"/>${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${i % 2 ? 3 : -3}" cy="${-30 - i * 4}" rx="2.6" ry="3.6" fill="${i % 3 ? '#9a7ad0' : '#b49ae0'}"/>`).join('')}</g>`;
  return `<svg class="sc-svg wa" viewBox="0 0 360 520" aria-hidden="true">
    <defs><linearGradient id="pcFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e4c8"/><stop offset="1" stop-color="#e6d4b0"/></linearGradient>
      <radialGradient id="pcWax" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e0485a"/><stop offset=".6" stop-color="#a81628"/><stop offset="1" stop-color="#6a0a16"/></radialGradient>
      <filter id="pcSh"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#7a5a30" flood-opacity=".35"/></filter></defs>
    <path d="M0 150L180 250L360 150" fill="none" stroke="#cdb88e" stroke-width="1.4"/>
    <path d="M0 520L150 300M360 520L210 300" stroke="#d9c6a0" stroke-width="1"/>
    <g transform="translate(276 30)" filter="url(#pcSh)"><path d="M0 0h62v76h-62z" fill="#fffaf0"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${i * 5.6}" cy="0" r="2" fill="#efe3cc"/><circle cx="${i * 5.6}" cy="76" r="2" fill="#efe3cc"/>`).join('')}
      <rect x="6" y="6" width="50" height="64" fill="#9cc4e4"/><g transform="translate(31 58) scale(.24)">${madrasa('pc')}</g><rect x="6" y="56" width="50" height="14" fill="#d9c29a"/></g>
    <g transform="translate(262 82)" opacity=".55"><circle r="20" fill="none" stroke="#6a4a2a" stroke-width="1.4"/><path d="M-30 -6q10-6 20 0t20 0 20 0M-30 2q10-6 20 0t20 0 20 0" stroke="#6a4a2a" fill="none"/></g>
    <g transform="translate(180 250)"><g class="mnseal"><path d="M-36 -4C-42 -24 -24 -40 0 -38C26 -40 42 -22 36 0C40 22 22 38 0 36C-24 38 -42 18 -36 -4Z" fill="url(#pcWax)" filter="url(#pcSh)"/>
      <circle r="24" fill="none" stroke="#7a0e1a" stroke-width="1.6"/><path d="M0 12C-14 2 -16 -10 -8 -14C-4 -16 0 -12 0 -8C0 -12 4 -16 8 -14C16 -10 14 2 0 12Z" fill="#c42a3a" stroke="#7a0e1a"/>
      <path class="sealshine" d="M-20 -22l10-4 20 44-10 4z" fill="#fff" opacity="0"/></g></g>
    ${lav(24, 330, -16)}${lav(38, 340, -4)}${lav(14, 346, -28)}
    <g transform="translate(340 360)"><g class="sway2">${leaf(0, 0, 26, -120, '#7a8a5a')}${blossom(-8, -14, 12, 0)}${blossom(-24, 4, 10, 30)}${bud(-4, -36, 5, -10)}</g></g>
  </svg>`;
}

// ======================================================================
// 4) NEON GLASS
// ======================================================================
function neonBack() {
  return `<svg class="sc-svg wa" viewBox="0 0 360 620" aria-hidden="true">
    <defs>${SK_DEFS}<filter id="nnGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="nnGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7ae0" stop-opacity=".06"/><stop offset="1" stop-color="#9a5aff" stop-opacity=".18"/></linearGradient></defs>
    ${stars(71, 30, 360, 620)}
    <path d="M40 560V200C40 110 100 60 180 60C260 60 320 110 320 200V560Z" fill="url(#nnGlass)"/>
    <g class="neon" filter="url(#nnGlow)"><path d="M40 560V200C40 110 100 60 180 60C260 60 320 110 320 200V560" fill="none" stroke="#c96bff" stroke-width="4"/>
      <path d="M40 560V200C40 110 100 60 180 60C260 60 320 110 320 200V560" fill="none" stroke="#fff0ff" stroke-width="1.2"/></g>
    <g class="neon n2" filter="url(#nnGlow)" transform="translate(180 108)"><circle cx="-11" cy="0" r="15" fill="none" stroke="#ff5aa8" stroke-width="3.4"/><circle cx="11" cy="0" r="15" fill="none" stroke="#ff5aa8" stroke-width="3.4"/>
      <circle cx="-11" cy="0" r="15" fill="none" stroke="#fff" stroke-width=".8"/><circle cx="11" cy="0" r="15" fill="none" stroke="#fff" stroke-width=".8"/></g>
    <ellipse cx="180" cy="566" rx="160" ry="16" fill="#c96bff" opacity=".25" class="ringglow2"/>
    <g filter="url(#nnGlow)" opacity=".95">${sakura(30, 520, 22, 10)}${sakura(66, 548, 17, 40)}${sakura(12, 556, 14, 0)}${sakura(330, 520, 22, 10)}${sakura(294, 548, 17, 40)}${sakura(348, 556, 14, 0)}</g>
  </svg>`;
}

// ======================================================================
// 5) TABIAT BAG'RIDA — eco
// ======================================================================
export function ecoBack() {
  let bulbs = '';
  const r = rnd(14);
  for (const [y0, sag] of [[30, 40], [60, 34]]) for (let i = 0; i <= 12; i++) { const t = i / 12, x = t * 360, y = y0 + Math.sin(t * Math.PI) * sag; bulbs += `<circle class="bulb" cx="${f1(x)}" cy="${f1(y + 4)}" r="3.2" fill="#ffe6a8" style="animation-delay:${f1(r() * 2)}s"/><circle cx="${f1(x)}" cy="${f1(y + 4)}" r="9" fill="url(#pmLampGlow)"/>`; }
  const tree = (x, k) => { let c = ''; for (let i = 0; i < 18; i++) c += blossom(f1(x + (r() - .5) * 90 * k), f1(40 + r() * 160), 6 + r() * 6, f1(r() * 72)) + leaf(f1(x + (r() - .5) * 90 * k), f1(40 + r() * 160), 14, f1(r() * 360), '#2e4a2a'); return `<path d="M${x} 640C${x + 10 * k} 500 ${x - 10 * k} 360 ${x + 20 * k} 200" stroke="#2a1a10" stroke-width="12" fill="none"/>${c}`; };
  return `<svg class="sc-svg wa" viewBox="0 0 360 640" aria-hidden="true"><defs><linearGradient id="ecSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1a14"/><stop offset=".6" stop-color="#1a2e20"/><stop offset="1" stop-color="#2a3e24"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#ecSky)"/>
    <g class="sway">${tree(14, 1)}</g><g class="sway2">${tree(346, -1)}</g>
    <path d="M0 30Q180 110 360 30M0 60Q180 128 360 60" stroke="#3a2a1a" stroke-width="1" fill="none"/>${bulbs}
  </svg>`;
}
export function ecoMid() {
  let ch = '', cnd = '';
  for (let i = 0; i < 5; i++) { const t = i / 4, y = 70 + t * 90, sp = 36 + t * 70; ch += `<path d="M${f1(180 - sp - 18)} ${f1(y)}v-${f1(14 + t * 10)}h${f1(8 + t * 4)}v${f1(14 + t * 10)}" stroke="#d9c6a0" stroke-width="${f1(1 + t)}" fill="none"/><path d="M${f1(180 + sp + 10)} ${f1(y)}v-${f1(14 + t * 10)}h${f1(8 + t * 4)}v${f1(14 + t * 10)}" stroke="#d9c6a0" stroke-width="${f1(1 + t)}" fill="none"/>`;
    cnd += candle(f1(180 - sp * .5), f1(y - 2), f1(8 + t * 8), f1(2 + t * 2), i) + candle(f1(180 + sp * .5), f1(y - 2), f1(8 + t * 8), f1(2 + t * 2), i + 5) + `<circle cx="${f1(180 - sp * .25)}" cy="${f1(y - 4)}" r="${f1(2 + t * 3)}" fill="#fff"/><circle cx="${f1(180 + sp * .25)}" cy="${f1(y - 4)}" r="${f1(2 + t * 3)}" fill="#fff"/>`; }
  return `<svg class="ec-mid" viewBox="0 0 360 200" aria-hidden="true">
    <defs><linearGradient id="ecCloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3efe4"/><stop offset="1" stop-color="#d9d2c0"/></linearGradient></defs>
    <path d="M0 140Q180 110 360 140V200H0Z" fill="#1e3a1e"/>
    <path d="M160 60H200L300 170H60Z" fill="url(#ecCloth)"/><path d="M60 170H300V184H60Z" fill="#cfc6b0"/>
    ${ch}${cnd}${lantern(30, 150, 0, 0)}${lantern(330, 150, 1, 0)}
  </svg>`;
}

// ======================================================================
// 6) KINO TREYLER
// ======================================================================
function treylerBack(d) {
  const photos = (d.photos || []).filter((p) => /^data:image\//.test(p)).slice(0, 4);
  const art = (i) => `<svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice"><rect width="100" height="80" fill="${['#e89a4a', '#f2c27a', '#c9703a', '#f7cf8a'][i]}"/><circle cx="${40 + i * 6}" cy="46" r="14" fill="#ffe7b0"/><rect y="58" width="100" height="22" fill="#2a1408"/><g fill="#1a0c05" transform="translate(50 58)"><circle cx="-6" cy="-30" r="4"/><path d="M-10 -26h8l1 26h-10z"/><circle cx="6" cy="-28" r="3.6"/><path d="M3 -24h6l7 24h-18z"/></g></svg>`;
  const fr = [0, 1, 2, 3].map((i) => `<div class="fr">${photos[i] ? `<img src="${photos[i]}" alt="">` : art(i)}</div>`).join('');
  return `<div class="tr-film"><div class="strip">${fr}${fr}</div></div>
    <svg class="tr-clap" viewBox="0 0 140 110" aria-hidden="true"><g class="cbar"><path d="M6 30L120 6l4 20L10 50z" fill="#f1e6cf"/><path d="M24 26l12 18M50 20l12 18M76 15l12 18M102 10l12 18" stroke="#141414" stroke-width="10"/></g>
      <rect x="10" y="48" width="116" height="58" rx="4" fill="#151515" stroke="#d9b45a"/><path d="M10 62h116" stroke="#f1e6cf" stroke-width="3"/><path d="M24 48l12 14M50 48l12 14M76 48l12 14M102 48l12 14" stroke="#f1e6cf" stroke-width="6"/>
      <path d="M20 76h60M20 88h40" stroke="#c9c0a8" stroke-width="2"/></svg>
    <svg class="tr-reel" viewBox="0 0 100 100" aria-hidden="true"><g class="spin"><circle cx="50" cy="50" r="47" fill="#2a2116" stroke="#c99a3e" stroke-width="3"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="50" cy="24" r="11" fill="#0d0a07" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="8" fill="#c99a3e"/></g></svg>
    <div class="grain"></div>`;
}

// ======================================================================
// 7) RAQAMLI SANABOSH — countdown
// ======================================================================
function cdPre(d, h) {
  const dt = h.parseDate(d.date);
  let s = dt ? Math.max(0, Math.floor((dt - Date.now()) / 1000)) : 0;
  const dd = Math.floor(s / 86400); s %= 86400; const hh = String(Math.floor(s / 3600)).padStart(2, '0'); s %= 3600; const mm = String(Math.floor(s / 60)).padStart(2, '0');
  return `<div class="cdring"><svg class="cdr-svg" viewBox="0 0 300 300" aria-hidden="true"><defs><filter id="cdGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <circle class="ringglow" cx="150" cy="150" r="136" fill="none" stroke="#ffb86a" stroke-width="10" filter="url(#cdGlow)"/>
      <circle cx="150" cy="150" r="136" fill="none" stroke="url(#pmGold)" stroke-width="3"/><circle class="cdspin" cx="150" cy="150" r="128" fill="none" stroke="#ffe2a8" stroke-width="1.4" stroke-dasharray="2 10"/></svg>
    <p class="cdt">To'yimizgacha<br>qolgan vaqt</p>
    <div class="cdbox"><div><b data-cd="d">${dd}</b><span>kun</span></div><div><b data-cd="h">${hh}</b><span>soat</span></div><div><b data-cd="m">${mm}</b><span>daqiqa</span></div></div>
    <svg class="cd-fl" viewBox="0 0 300 70" aria-hidden="true"><defs>${SK_DEFS}</defs>${ringPair(150, 36, .75)}${sakura(36, 40, 16, 10)}${sakura(66, 52, 12, 40)}${sakura(14, 56, 11, 0)}${sakura(264, 40, 16, 10)}${sakura(234, 52, 12, 40)}${sakura(286, 56, 11, 0)}${leaf(86, 50, 16, -10, '#6a7a4a')}${leaf(214, 50, 16, 190, '#6a7a4a')}</svg></div>`;
}

// ======================================================================
// 8) SAYOHAT — xarita
// ======================================================================
function mapBack() {
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><radialGradient id="mpP" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#f6e6c4"/><stop offset=".7" stop-color="#e6cc98"/><stop offset="1" stop-color="#c9a468"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#mpP)"/>
    <g stroke="#b8945a" stroke-width=".6" opacity=".35" fill="none">${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${i * 80}H360M${i * 45} 0V640"/>`).join('')}</g>
    <g fill="none" stroke="#a8845a" stroke-width="1.4" opacity=".5"><path d="M-10 120C30 100 60 140 90 120C120 96 100 60 140 50C180 40 170 10 200 -10"/><path d="M370 420C330 440 300 400 270 430C240 460 260 500 220 520C190 536 200 580 170 650"/>
      <path d="M20 520C50 500 40 470 70 460C100 450 110 480 130 470"/></g>
  </svg>`;
}
function mapMid() {
  const pol = (x, y, rot, id) => `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="bob"><rect x="-38" y="-34" width="76" height="80" fill="#fffdf6" filter="url(#mpSh)"/><rect x="-32" y="-28" width="64" height="56" fill="#9cc4e4"/>
    <g transform="translate(0 22) scale(.32)">${madrasa(id)}</g><rect x="-32" y="22" width="64" height="6" fill="#d9c29a"/></g></g>`;
  return `<svg class="mp-mid" viewBox="0 0 360 230" aria-hidden="true">
    <defs><filter id="mpSh"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#6a4a2a" flood-opacity=".4"/></filter></defs>
    <path id="mpPath" d="M70 200C60 150 120 140 150 110C180 80 220 110 250 80C270 60 300 50 310 30" stroke="#5a3a1e" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
    <g><path d="M0 -8L4 -2L14 0L4 2L0 8L-2 2L-8 2L-10 0L-8 -2L-2 -2Z" fill="#3a2414"><animateMotion dur="7s" repeatCount="indefinite" rotate="auto"><mpath href="#mpPath"/></animateMotion></path></g>
    ${pol(80, 70, -8, 'mp1')}${pol(270, 140, 7, 'mp2')}
    <g transform="translate(70 212)"><g class="pinb"><path d="M0 0C-8 -10 -12 -16 -12 -22A12 12 0 0 1 12 -22C12 -16 8 -10 0 0Z" fill="#b7262b"/><circle cy="-22" r="4.5" fill="#fff"/></g></g>
    <g transform="translate(316 196)"><circle r="26" fill="#e9d2a2" stroke="#7a5418" stroke-width="3"/><circle r="20" fill="#f6e6c4" stroke="#b8945a"/>
      ${['N', 'E', 'S', 'W'].map((c, i) => `<text x="${[0, 14, 0, -14][i]}" y="${[-11, 3, 17, 3][i]}" font-size="7" text-anchor="middle" fill="#5a3a1e" font-family="serif">${c}</text>`).join('')}
      <g class="needle"><path d="M0 -14L3 0L0 14L-3 0Z" fill="#b7262b"/><path d="M0 0L3 0L0 14L-3 0Z" fill="#3a2414"/></g></g>
  </svg>`;
}

// ======================================================================
// 9) SUV USTIDA — ko'zgu suv
// ======================================================================
function suvBack() {
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><linearGradient id="svSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset=".6" stop-color="#18285a"/><stop offset="1" stop-color="#0c1638"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#svSky)"/>${stars(88, 50, 360, 400)}</svg>`;
}
function suvMid() {
  const r = rnd(9);
  let arch = '', w = '';
  for (let i = 0; i <= 20; i++) { const a = Math.PI * (-.55 + i / 20 * 1.05), x = 180 + Math.cos(a) * 150, y = 150 + Math.sin(a) * 150; arch += leaf(f1(x), f1(y), 16, f1(r() * 360), '#3e5a3a') + sakura(f1(x + (r() - .5) * 10), f1(y + (r() - .5) * 10), 8 + r() * 6, f1(r() * 72)); }
  for (let i = 0; i < 8; i++) w += `<path class="wv" style="animation-delay:${f1(i * .35)}s" d="M${f1(80 + r() * 200)} ${f1(186 + r() * 40)}h${f1(20 + r() * 40)}" stroke="#ffe0a8" stroke-width="1.4" opacity=".6"/>`;
  const gazebo = `<path d="M-40 -60Q0 -96 40 -60Z" fill="#e9e4d6"/><path d="M0 -96v-8" stroke="#d9b45a" stroke-width="2"/><rect x="-44" y="-62" width="88" height="6" fill="#f3efe4"/>
    ${[-36, -18, 0, 18, 36].map((x) => `<rect x="${x - 2}" y="-56" width="4" height="50" fill="#f3efe4"/>`).join('')}<rect x="-48" y="-6" width="96" height="8" fill="#e9e4d6"/>
    <circle cy="-30" r="34" fill="url(#pmLampGlow)" class="cglow"/>${[-27, -9, 9, 27].map((x) => `<circle cx="${x}" cy="-50" r="2" fill="#ffe6a8"/>`).join('')}`;
  return `<svg class="sv-mid" viewBox="0 0 360 250" aria-hidden="true"><defs>${SK_DEFS}<linearGradient id="svW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3266"/><stop offset="1" stop-color="#0a1230"/></linearGradient></defs>
    <rect y="170" width="360" height="80" fill="url(#svW)"/>
    <g transform="translate(180 172)">${gazebo}</g><g transform="translate(180 174) scale(1 -.7)" opacity=".3">${gazebo}</g>
    ${w}<g class="sway">${arch}</g>
    ${[60, 300].map((x) => `<g transform="translate(${x} 200)"><circle r="12" fill="url(#pmLampGlow)" class="cglow"/><path d="M-4 -6h8v8h-8z" fill="#ffc06a"/></g>`).join('')}
  </svg>`;
}

// ======================================================================
// 10) MINIMAL PREMIUM — marmar va oltin barglar
// ======================================================================
const gleaf = (x, y, l, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0C${l * .3} ${-l * .3} ${l * .75} ${-l * .24} ${l} 0C${l * .75} ${l * .24} ${l * .3} ${l * .3} 0 0Z" fill="url(#pmGold)"/><path d="M2 0H${l * .92}" stroke="#9c6b1e" stroke-width=".7"/></g>`;
function mpBack() {
  const sprig = `<path d="M0 0C30 20 60 50 90 100" stroke="#b8893b" stroke-width="2" fill="none"/>${gleaf(14, 10, 30, -20)}${gleaf(30, 22, 34, 60)}${gleaf(46, 40, 32, -10)}${gleaf(60, 56, 30, 70)}${gleaf(74, 74, 28, 0)}${gleaf(84, 92, 22, 60)}`;
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="mpM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfcf9"/><stop offset=".5" stop-color="#f3f0ea"/><stop offset="1" stop-color="#ebe6dc"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#mpM)"/>
    <g fill="none" stroke="#c9c2b4" stroke-width=".8" opacity=".55"><path d="M-10 200C60 180 90 230 160 210S260 150 380 180"/><path d="M-10 420C80 440 120 380 200 400S300 470 380 440"/><path d="M100 -10C120 60 90 120 130 180"/></g>
    <g class="sway"><g transform="translate(-6 -6)">${sprig}</g></g><g transform="translate(366 646) rotate(180)"><g class="sway2">${sprig}</g></g>
  </svg>`;
}
function mpPre(d, h) {
  const n = h.names(d), ini = n.map((x) => (x || '?').trim().charAt(0).toUpperCase());
  return `<svg class="mp-mono" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="#fffdf8" stroke="url(#pmGold)" stroke-width="3"/><circle cx="60" cy="60" r="46" fill="none" stroke="#d9c49a"/>
    <text x="60" y="72" text-anchor="middle" font-family="Great Vibes, cursive" font-size="40" fill="#a8844c">${h.esc(ini[0])}<tspan font-size="24" dy="-4">&amp;</tspan><tspan dy="4">${h.esc(ini[1] || '')}</tspan></text></svg>`;
}
const mpFront = () => `<svg class="sc-svg front" viewBox="0 0 360 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${ringPair(180, 70, 1.3)}</svg>`;

// ======================================================================
// 11) QISHKI SEHR
// ======================================================================
function qishBack() {
  const r = rnd(33);
  let sn = '';
  for (let i = 0; i < 60; i++) sn += `<circle class="flake" cx="${f1(r() * 360)}" cy="${f1(r() * 640)}" r="${f1(.8 + r() * 1.8)}" style="animation-delay:${f1(-r() * 10)}s;animation-duration:${f1(7 + r() * 6)}s"/>`;
  const branch = `<path d="M-10 10C40 30 90 30 130 70C150 90 170 96 190 100" stroke="#2a3048" stroke-width="7" fill="none"/><path d="M60 26C70 50 64 70 70 90M120 64C130 40 150 30 170 32" stroke="#2a3048" stroke-width="4" fill="none"/>
    <path d="M-10 6C40 24 90 24 130 64C150 84 170 90 190 94" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 24C68 46 62 66 68 84M120 60C130 36 150 26 170 28" stroke="#fff" stroke-width="2" fill="none"/>`;
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <defs><linearGradient id="qsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1638"/><stop offset=".6" stop-color="#2a3f7a"/><stop offset="1" stop-color="#4a5f9a"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#qsSky)"/>
    <g class="sway">${branch}</g><g transform="translate(360 0) scale(-1 1)"><g class="sway2">${branch}</g></g>
    <g fill="#fff" opacity=".9" class="snowall">${sn}</g>
  </svg>`;
}
function qishMid() {
  const lamp = (x) => `<g transform="translate(${x} 200)"><path d="M0 0V-120" stroke="#1a2038" stroke-width="5"/><path d="M-10 -120h20l-4 -22h-12z" fill="#ffd27a" stroke="#1a2038" stroke-width="2"/><path d="M-12 -142h24l-12 -10z" fill="#1a2038"/>
    <path d="M-12 -144h24" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cy="-130" r="30" fill="url(#pmLampGlow)" class="cglow"/></g>`;
  return `<svg class="qs-mid" viewBox="0 0 360 220" aria-hidden="true">
    <defs><linearGradient id="qsSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6e2f6"/></linearGradient></defs>
    <g transform="translate(180 176) scale(.95)">${madrasa('qs')}</g>
    <g fill="#fff"><path d="M126 120q28-24 56-26q28 2 56 26q-56-10-112 0z" opacity="0"/>
      <ellipse cx="180" cy="122" rx="26" ry="6"/><ellipse cx="125" cy="138" rx="14" ry="4"/><ellipse cx="235" cy="138" rx="14" ry="4"/><rect x="94" y="140" width="172" height="5" rx="2"/></g>
    ${[166, 194].map((x) => `<rect x="${x}" y="150" width="8" height="12" fill="#ffd27a" opacity=".9"/>`).join('')}<path d="M168 176v-22q12-14 24 0v22z" fill="#ffcc6a" opacity=".85"/>
    <path d="M0 176Q180 160 360 176V220H0Z" fill="url(#qsSnow)"/>
    ${lamp(40)}${lamp(320)}
  </svg>`;
}

// ======================================================================
// 12) CHIROQLAR FESTIVALI — osmon fonuslari
// ======================================================================
function fonusBack() {
  const r = rnd(61);
  let ls = '';
  for (let i = 0; i < 22; i++) { const s = .5 + r() * 1.1, x = r() * 360, y = r() * 520; ls += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><g class="sky" style="animation-delay:${f1(-r() * 14)}s;animation-duration:${f1(12 + r() * 8)}s">
    <circle cy="4" r="16" fill="url(#pmLampGlow)"/><path d="M-8 -10h16l4 22h-24z" fill="url(#fsL)"/><path d="M-12 12h24" stroke="#c8501a" stroke-width="1.4"/><circle cy="14" r="2.4" fill="#fff6c8"/></g></g>`; }
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <defs><linearGradient id="fsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1030"/><stop offset=".45" stop-color="#5a2a4a"/><stop offset=".8" stop-color="#c0603a"/><stop offset="1" stop-color="#f0a050"/></linearGradient>
      <linearGradient id="fsL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff8a2a"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#fsSky)"/>${ls}</svg>`;
}
const fonusFront = () => `<svg class="sc-svg front" viewBox="0 0 360 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <defs><linearGradient id="fsHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1420"/><stop offset="1" stop-color="#140810"/></linearGradient>
    <linearGradient id="fsVeil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6ee" stop-opacity=".95"/><stop offset="1" stop-color="#fff6ee" stop-opacity=".1"/></linearGradient></defs>
  <path d="M0 230Q180 200 360 230V260H0Z" fill="url(#fsHill)"/>
  <g transform="translate(150 230)"><circle cx="0" cy="-118" r="11" fill="#140810"/><path d="M-16 -106C-24 -100 -24 -60 -22 -30V0H20V-30C22 -60 22 -100 14 -106Z" fill="#140810"/><path d="M14 -98l18 30" stroke="#140810" stroke-width="7" stroke-linecap="round"/></g>
  <g transform="translate(200 230)"><path class="veil" d="M-4 -120C10 -100 30 -60 40 -10C44 0 60 4 74 0C56 -6 52 -40 44 -70C36 -100 14 -116 -4 -120Z" fill="url(#fsVeil)"/>
    <circle cx="0" cy="-114" r="10" fill="#2a1420"/><path d="M-10 -102C-18 -96 -16 -66 -18 -50C-26 -30 -36 -10 -40 0H40C34 -12 26 -30 20 -50C16 -70 16 -96 8 -102Z" fill="#f4ece2"/>
    <path d="M-10 -96l-16 20" stroke="#f4ece2" stroke-width="6" stroke-linecap="round"/></g>
</svg>`;

export const SCENES4 = {
  kitob: { back: kitobBack, front: kitobFront, inline: true, capMix: true },
  eshik: { back: eshikBack, mid: eshikMid, inline: true, capMix: true },
  pochta: { back: pochtaBack, capMix: true, ctaIcon: 'heart' },
  neon: { back: neonBack, inline: true, capMix: true },
  eco: { back: ecoBack, mid: ecoMid, inline: true, capMix: true },
  treyler: { side: treylerBack, inline: true, capMix: true, ctaIcon: 'play' },
  sanabosh: { pre: cdPre, inline: true, capMix: true },
  sayohat: { back: mapBack, mid: mapMid, capMix: true, ctaIcon: 'heart' },
  suv: { back: suvBack, mid: suvMid, inline: true, capMix: true },
  minpremium: { back: mpBack, pre: mpPre, front: mpFront, capMix: true, ctaIcon: 'calok' },
  qish: { back: qishBack, mid: qishMid, inline: true, capMix: true },
  fonus: { back: fonusBack, front: fonusFront, inline: true, capMix: true },
};
