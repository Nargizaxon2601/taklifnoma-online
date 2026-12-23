// Premium sahnalar (3-to'plam): Billur gumbaz, Qadimiy maktub, Oydin kecha, Registon ravog'i, Sakura bog'i,
// Xotiralar albomi, Oltin uzuklar, Qizil so'zana, Oq gullar yo'lagi, Sehrli shar
import { rnd, f1, blossom, bud, leaf, lantern, candle } from './svgkit.js';

// ---------- umumiy bo'laklar ----------
export function sakura(x, y, r, rot = 0) {
  const pet = `M0 0C${f1(-r * .6)} ${f1(-r * .3)} ${f1(-r * .5)} ${f1(-r * .95)} ${f1(-r * .14)} ${f1(-r)}L0 ${f1(-r * .84)}L${f1(r * .14)} ${f1(-r)}C${f1(r * .5)} ${f1(-r * .95)} ${f1(r * .6)} ${f1(-r * .3)} 0 0Z`;
  let s = `<g transform="translate(${x} ${y}) rotate(${rot})">`;
  for (let i = 0; i < 5; i++) s += `<path d="${pet}" transform="rotate(${i * 72})" fill="url(#skP)" stroke="#e08aa6" stroke-width=".4"/>`;
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, l = r * .34; s += `<circle cx="${f1(Math.cos(a) * l)}" cy="${f1(Math.sin(a) * l)}" r="${f1(r * .06 + .3)}" fill="#c9405e"/>`; }
  return s + `<circle r="${f1(r * .14)}" fill="#f7c9d6"/></g>`;
}
export const SK_DEFS = `<radialGradient id="skP" cx=".5" cy=".9" r="1"><stop offset="0" stop-color="#e86f94"/><stop offset=".45" stop-color="#f7b8cb"/><stop offset="1" stop-color="#fff0f5"/></radialGradient>`;

export function butterfly(x, y, s, c1, c2, i) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="bfly b${i}"><g class="wing wl"><path d="M0 0C-14 -22 -30 -16 -26 -2C-24 6 -10 6 0 0Z" fill="${c1}" opacity=".85"/><path d="M0 2C-10 8 -18 18 -10 22C-4 24 0 12 0 2Z" fill="${c2}" opacity=".8"/></g>
    <g class="wing wr"><path d="M0 0C14 -22 30 -16 26 -2C24 6 10 6 0 0Z" fill="${c1}" opacity=".85"/><path d="M0 2C10 8 18 18 10 22C4 24 0 12 0 2Z" fill="${c2}" opacity=".8"/></g>
    <path d="M0 -6V14" stroke="#3a2a4a" stroke-width="1.6" stroke-linecap="round"/></g></g>`;
}
export function ringPair(cx, cy, s = 1, glow = false) {
  const ring = (x, y, rx, ry, rot) => `<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#7a5418" stroke-width="8"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#pmGold)" stroke-width="6"/>
    <ellipse cx="${x}" cy="${y - 1.4}" rx="${rx - 1}" ry="${ry - 1}" fill="none" stroke="#fff7dc" stroke-width="1.2" opacity=".75"/><ellipse class="shine" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="12 240" stroke-linecap="round"/></g>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${glow ? '<circle r="60" fill="url(#pmLampGlow)" class="cglow"/>' : ''}${ring(-14, 0, 26, 11, -10)}${ring(16, 6, 23, 9.5, 8)}</g>`;
}
export function madrasa(id) {
  const dome = (cx, cy, w, h) => `<rect x="${cx - w * .42}" y="${cy}" width="${w * .84}" height="${h * .32}" fill="#b8875a"/><rect x="${cx - w * .42}" y="${cy + 2}" width="${w * .84}" height="${h * .1}" fill="#2f86b8"/>
    <path d="M${cx - w / 2} ${cy}C${cx - w / 2} ${cy - h * .7} ${cx - w * .12} ${cy - h * .78} ${cx} ${cy - h}C${cx + w * .12} ${cy - h * .78} ${cx + w / 2} ${cy - h * .7} ${cx + w / 2} ${cy}Z" fill="url(#${id}D)"/>
    <path d="M${cx} ${cy - h}v-5" stroke="#d9b45a" stroke-width="1.2"/>`;
  const portal = (x, w, h) => `<rect x="${x - w / 2}" y="${-h}" width="${w}" height="${h}" fill="#c99a62"/><rect x="${x - w / 2}" y="${-h}" width="${w}" height="4" fill="#2f86b8"/>
    <rect x="${x - w / 2}" y="${-h}" width="3" height="${h}" fill="#2f86b8"/><rect x="${x + w / 2 - 3}" y="${-h}" width="3" height="${h}" fill="#2f86b8"/>
    <path d="M${x - w * .3} 0v${-h * .55}q${w * .3} ${-h * .32} ${w * .6} 0v${h * .55}z" fill="#5c3d22"/>`;
  return `<defs><linearGradient id="${id}D" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b6c9e"/><stop offset=".45" stop-color="#55b6dc"/><stop offset="1" stop-color="#155a86"/></linearGradient></defs>
    <rect x="-92" y="-62" width="6" height="62" fill="#c4935f"/><rect x="86" y="-62" width="6" height="62" fill="#c4935f"/><path d="M-93 -62h8l-1-6h-6zM85 -62h8l-1-6h-6z" fill="#2f86b8"/>
    ${dome(-58, -40, 30, 30)}${dome(58, -40, 30, 30)}
    <rect x="-86" y="-34" width="172" height="34" fill="#c4935f"/><rect x="-86" y="-34" width="172" height="3" fill="#2f86b8"/>
    ${[-74, -60, 48, 62].map((x) => `<path d="M${x} 0v-18q6-8 12 0v18z" fill="#7d5532"/>`).join('')}
    ${dome(0, -56, 54, 48)}${portal(0, 52, 66)}`;
}

// ======================================================================
// 1) BILLUR GUMBAZ — kapalaklar va uzuklar
// ======================================================================
function domeBack() {
  const r = rnd(12);
  let st = '';
  for (let i = 0; i < 40; i++) st += `<circle cx="${f1(r() * 360)}" cy="${f1(r() * 640)}" r="${f1(.4 + r())}" style="animation-delay:${f1(r() * 3)}s"/>`;
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${SK_DEFS}
    <radialGradient id="dmBg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#3a2a66"/><stop offset=".6" stop-color="#1a1238"/><stop offset="1" stop-color="#0c0820"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#dmBg)"/><g class="stars" fill="#fff">${st}</g>
    <g transform="translate(16 600)"><g class="sway2">${leaf(0, 0, 30, -70, '#6d5a8a')}${sakura(14, -26, 15, 10)}${sakura(36, -6, 12, 40)}${sakura(-2, -50, 11, -20)}${sakura(30, -44, 9, 0)}</g></g>
    <g transform="translate(344 600)"><g class="sway">${leaf(0, 0, 30, -110, '#6d5a8a')}${sakura(-14, -26, 15, 10)}${sakura(-36, -6, 12, 40)}${sakura(-4, -54, 11, -20)}</g></g>
  </svg>`;
}
function domeFront() {
  return `<svg class="sc-svg front" viewBox="0 0 360 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs><linearGradient id="dmBase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8dcff" stop-opacity=".6"/><stop offset="1" stop-color="#8a6ad8" stop-opacity=".25"/></linearGradient></defs>
    <ellipse cx="180" cy="116" rx="150" ry="22" fill="url(#dmBase)" stroke="#e8dcff" stroke-opacity=".7"/>
    <ellipse class="ringglow2" cx="180" cy="112" rx="120" ry="12" fill="#c9a7ff" opacity=".35"/>
    ${ringPair(180, 100, 1.2, true)}
  </svg>`;
}
const domeBflies = () => `<svg class="bf-layer" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${butterfly(52, 160, .9, '#f7b8e0', '#b9a3ff', 0)}${butterfly(312, 210, .8, '#a7d8ff', '#f3b2d8', 1)}${butterfly(300, 420, .7, '#f7c9a8', '#d8b4ff', 2)}${butterfly(60, 380, .6, '#c3b4ff', '#ffc4e1', 3)}</svg>`;

// ======================================================================
// 2) QADIMIY MAKTUB — o'ram, muhr, pero
// ======================================================================
const rollSvg = (cls) => `<svg class="roll ${cls}" viewBox="0 0 320 40" preserveAspectRatio="none" aria-hidden="true">
  <defs><linearGradient id="scRoll" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79f62"/><stop offset=".35" stop-color="#f3e0b4"/><stop offset=".6" stop-color="#d9b77a"/><stop offset="1" stop-color="#8a6a3a"/></linearGradient></defs>
  <rect x="10" y="6" width="300" height="28" rx="14" fill="url(#scRoll)"/><ellipse cx="14" cy="20" rx="10" ry="14" fill="#e6cc96" stroke="#8a6a3a"/><ellipse cx="14" cy="20" rx="4" ry="6" fill="#a8844c"/>
  <ellipse cx="306" cy="20" rx="10" ry="14" fill="#e6cc96" stroke="#8a6a3a"/><ellipse cx="306" cy="20" rx="4" ry="6" fill="#a8844c"/></svg>`;
function scrollBack() {
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${SK_DEFS}
    <radialGradient id="scBg" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#5a3a22"/><stop offset=".7" stop-color="#2a1a0e"/><stop offset="1" stop-color="#160d06"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#scBg)"/>
    <g transform="translate(330 70)"><g class="sway">${leaf(0, 0, 34, 150, '#6e7a46')}${leaf(-10, 20, 28, 200, '#8a9a5c')}${sakura(-20, 10, 17, 10)}${sakura(-2, 36, 14, 40)}${sakura(-40, 34, 12, -10)}${bud(-30, -6, 5, -30)}</g></g>
  </svg>`;
}
function scrollFront() {
  return `<svg class="sc-svg front" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs><radialGradient id="scWax" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e0485a"/><stop offset=".6" stop-color="#a81628"/><stop offset="1" stop-color="#6a0a16"/></radialGradient>
      <linearGradient id="scQuill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8ee"/><stop offset=".5" stop-color="#d8c2a8"/><stop offset="1" stop-color="#7a4a30"/></linearGradient></defs>
    <g transform="translate(150 96)"><path d="M-30 -4C-36 -20 -20 -34 0 -32C22 -34 36 -18 30 0C34 18 18 32 0 30C-20 32 -36 16 -30 -4Z" fill="url(#scWax)"/>
      <circle r="20" fill="none" stroke="#7a0e1a" stroke-width="1.5"/>${ringPair(0, 0, .42)}<path class="sealshine" d="M-16 -18l8-4 18 36-8 4z" fill="#fff" opacity="0"/>
      <path d="M-4 30l-6 26 10-8 10 8-6-26" fill="#a81628"/></g>
    <g transform="translate(250 150)"><g class="quill"><path d="M0 0C30 -40 70 -90 104 -128C80 -100 50 -60 6 -4Z" fill="url(#scQuill)" stroke="#a8844c" stroke-width=".6"/>
      <path d="M2 -2L100 -124" stroke="#7a4a30" stroke-width="1.2"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${f1(14 + i * 9)} ${f1(-14 - i * 11)}l${f1(-10 + i * .4)} -4" stroke="#b89c7c" stroke-width=".6"/>`).join('')}
      <path d="M0 0l-6 10" stroke="#2a1a0e" stroke-width="2"/></g></g>
  </svg>`;
}

// ======================================================================
// 3) OYDIN KECHA — oy, juftlik, chiroqlar, suv
// ======================================================================
function moonBack() {
  const r = rnd(21);
  let st = '';
  for (let i = 0; i < 50; i++) st += `<circle cx="${f1(r() * 360)}" cy="${f1(r() * 300)}" r="${f1(.4 + r() * .9)}" style="animation-delay:${f1(r() * 3)}s"/>`;
  const branch = `<path d="M-10 20C40 30 80 20 120 40C150 54 170 50 190 44" stroke="#120f20" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M60 26C70 10 90 4 110 6M120 40C126 56 140 66 156 70" stroke="#120f20" stroke-width="4" fill="none"/>
    ${leaf(40, 24, 18, -40, '#1d2a2a')}${leaf(96, 30, 16, 30, '#1d2a2a')}${leaf(150, 48, 16, -30, '#243333')}${leaf(110, 6, 14, 10, '#1d2a2a')}
    ${blossom(80, 22, 9, 0)}${blossom(130, 46, 8, 30)}${blossom(30, 30, 7, 20)}${blossom(170, 48, 7, 0)}`;
  return `<svg class="sc-svg wa" viewBox="0 0 360 420" aria-hidden="true">
    <defs><linearGradient id="mnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset=".6" stop-color="#1a2a5a"/><stop offset="1" stop-color="#2c3f78"/></linearGradient>
      <radialGradient id="mnMoon" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f3efe0"/><stop offset="1" stop-color="#d9d2bc"/></radialGradient>
      <radialGradient id="mnHalo"><stop offset=".4" stop-color="#f6f1ff" stop-opacity=".5"/><stop offset="1" stop-color="#f6f1ff" stop-opacity="0"/></radialGradient>
      <linearGradient id="mnVeil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <rect width="360" height="420" fill="url(#mnSky)"/><g class="stars" fill="#fff">${st}</g>
    <circle class="halo" cx="180" cy="104" r="110" fill="url(#mnHalo)"/>
    <circle cx="180" cy="104" r="62" fill="url(#mnMoon)"/><g fill="#d9d2bc" opacity=".45"><circle cx="160" cy="90" r="9"/><circle cx="198" cy="122" r="12"/><circle cx="200" cy="80" r="5"/></g>
    <g transform="translate(180 176)">
      <path class="veil" d="M8 -64C24 -52 40 -30 52 -6C60 8 76 12 96 8C78 18 54 18 38 6C26 -4 16 -30 6 -46Z" fill="url(#mnVeil)"/>
      <circle cx="-14" cy="-70" r="7" fill="#0d0d1c"/><path d="M-22 -62C-30 -58 -30 -36 -28 -10V0H-4V-10C-2 -36 -2 -58 -10 -62Z" fill="#0d0d1c"/>
      <circle cx="10" cy="-66" r="6.5" fill="#0d0d1c"/><path d="M10 -58C2 -56 0 -40 -2 -30C-8 -16 -16 -6 -22 0H40C32 -8 26 -18 22 -30C20 -42 18 -56 10 -58Z" fill="#f4f1ff"/>
      <path d="M-6 -40C0 -38 4 -40 6 -44" stroke="#0d0d1c" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <g class="sway" transform="translate(0 0)">${branch}</g><g transform="translate(360 0) scale(-1 1)"><g class="sway2">${branch}</g></g>
    ${lantern(64, 70, 0, 34)}${lantern(296, 70, 1, 34)}${lantern(118, 70, 1, 18)}
  </svg>`;
}
function moonFront() {
  let w = '';
  for (let i = 0; i < 7; i++) w += `<path class="wv" style="animation-delay:${i * .4}s" d="M${150 - i * 4} ${30 + i * 12}h${60 + i * 8}" stroke="#fff6dc" stroke-width="${2.4 - i * .25}" stroke-linecap="round" opacity=".7"/>`;
  return `<svg class="sc-svg front" viewBox="0 0 360 140" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs><linearGradient id="mnWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a5a" stop-opacity="0"/><stop offset=".3" stop-color="#16244e"/><stop offset="1" stop-color="#0a1230"/></linearGradient></defs>
    <rect y="10" width="360" height="130" fill="url(#mnWater)"/>${w}
  </svg>`;
}

// ======================================================================
// 4) REGISTON RAVOG'I — o'yma oltin ravoq, mozaika
// ======================================================================
const regArch = () => `<svg class="reg-arch" viewBox="0 0 300 230" aria-hidden="true">
  <defs><linearGradient id="rgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a74b8"/><stop offset=".5" stop-color="#b9b0c6"/><stop offset=".78" stop-color="#f4b56a"/><stop offset="1" stop-color="#fbe6bd"/></linearGradient>
    <radialGradient id="rgSun"><stop offset="0" stop-color="#fff6d2"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb24d" stop-opacity="0"/></radialGradient>
    <linearGradient id="rgFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf3e4" stop-opacity="0"/><stop offset="1" stop-color="#fbf3e4"/></linearGradient>
    <clipPath id="rgClip"><path d="M14 230V110C14 66 70 48 104 26Q130 10 150 0Q170 10 196 26C230 48 286 66 286 110V230Z"/></clipPath></defs>
  <g clip-path="url(#rgClip)"><rect width="300" height="230" fill="url(#rgSky)"/><circle class="sun" cx="150" cy="168" r="60" fill="url(#rgSun)"/>
    <g transform="translate(150 178)">${madrasa('rg')}</g><rect y="178" width="300" height="52" fill="#ead2a6"/><rect y="150" width="300" height="80" fill="url(#rgFade)"/>
    ${[0, 1, 2].map((i) => `<path class="bird b${i}" transform="translate(${70 + i * 20} ${60 + i * 8})" d="M0 0q4-4 8 0q4-4 8 0" stroke="#3a4a6a" stroke-width="1.2" fill="none"/>`).join('')}</g>
  <path d="M14 230V110C14 66 70 48 104 26Q130 10 150 0Q170 10 196 26C230 48 286 66 286 110V230" fill="none" stroke="#7a5418" stroke-width="9" transform="translate(0 2)"/>
  <path d="M14 230V110C14 66 70 48 104 26Q130 10 150 0Q170 10 196 26C230 48 286 66 286 110V230" fill="none" stroke="url(#pmGold)" stroke-width="7"/>
  <path d="M24 230V112C24 72 76 56 110 34Q132 20 150 11Q168 20 190 34C224 56 276 72 276 112V230" fill="none" stroke="#1f6fa8" stroke-width="5" stroke-dasharray="4 3"/>
  <path d="M24 230V112C24 72 76 56 110 34Q132 20 150 11Q168 20 190 34C224 56 276 72 276 112V230" fill="none" stroke="#49b2d6" stroke-width="2" stroke-dasharray="2 5" stroke-dashoffset="2"/>
</svg>`;
function regBack() {
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <pattern id="rgTile" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#173a7a"/>
      <path d="M18 3L22 14L33 18L22 22L18 33L14 22L3 18L14 14Z" fill="#e2b85c"/><path d="M18 9L20 16L27 18L20 20L18 27L16 20L9 18L16 16Z" fill="#2f86b8"/><circle cx="18" cy="18" r="2" fill="#f7f3ea"/>
      <circle cx="0" cy="0" r="4" fill="#49b2d6"/><circle cx="36" cy="0" r="4" fill="#49b2d6"/><circle cx="0" cy="36" r="4" fill="#49b2d6"/><circle cx="36" cy="36" r="4" fill="#49b2d6"/></pattern></defs>
    <rect width="360" height="640" fill="url(#rgTile)"/>
    <g transform="translate(20 610)"><g class="sway2">${leaf(0, 0, 28, -70, '#3e7a5a')}${blossom(14, -22, 13, 10)}${blossom(34, -4, 10, 40)}</g></g>
    <g transform="translate(340 610)"><g class="sway">${leaf(0, 0, 28, -110, '#3e7a5a')}${blossom(-14, -22, 13, 10)}${blossom(-34, -4, 10, 40)}</g></g>
  </svg>`;
}

// ======================================================================
// 5) SAKURA BOG'I — ko'prik, chiroqlar, nilufar
// ======================================================================
function sakBack() {
  const r = rnd(55);
  let st = '', bl = '';
  for (let i = 0; i < 40; i++) st += `<circle cx="${f1(r() * 360)}" cy="${f1(r() * 300)}" r="${f1(.4 + r() * .8)}" style="animation-delay:${f1(r() * 3)}s"/>`;
  for (let i = 0; i < 26; i++) { const t = r(); bl += sakura(f1(t * 190 - 10), f1(10 + Math.sin(t * 3) * 40 + r() * 50), 6 + r() * 7, f1(r() * 72)); }
  return `<svg class="sc-svg wa" viewBox="0 0 360 640" aria-hidden="true"><defs>${SK_DEFS}
    <linearGradient id="skSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140f2e"/><stop offset=".5" stop-color="#2a1d4a"/><stop offset="1" stop-color="#3d2550"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#skSky)"/><g class="stars" fill="#fff">${st}</g>
    <g class="sway"><path d="M-10 60C40 50 90 70 150 40C170 30 180 20 190 10" stroke="#2a1a24" stroke-width="6" fill="none"/>${bl}</g>
    <g transform="translate(360 0) scale(-1 1)"><g class="sway2"><path d="M-10 90C40 80 70 96 120 70" stroke="#2a1a24" stroke-width="5" fill="none"/>${bl}</g></g>
    ${lantern(300, 56, 1, 40)}
  </svg>`;
}
function sakMid() {
  const r = rnd(8);
  let refl = '', lot = '';
  for (let i = 0; i < 6; i++) refl += `<path class="wv" style="animation-delay:${i * .5}s" d="M${f1(40 + r() * 260)} ${f1(150 + r() * 34)}h${f1(20 + r() * 30)}" stroke="#ffd6a8" stroke-width="1.4" opacity=".6"/>`;
  for (const [x, y, s] of [[60, 176, 1], [290, 182, .85], [200, 190, .7]]) lot += `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="22" ry="5" fill="#2f6b4a"/>${[-40, -20, 0, 20, 40].map((a) => `<path d="M0 4C-6 -4 -6 -14 0 -20C6 -14 6 -4 0 4Z" fill="#f7a6c0" stroke="#e07a9a" stroke-width=".5" transform="rotate(${a} 0 4)"/>`).join('')}<circle class="cglow" cy="-6" r="16" fill="url(#pmLampGlow)"/></g>`;
  return `<svg class="sk-mid" viewBox="0 0 360 200" aria-hidden="true">
    <defs><linearGradient id="skWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d2550"/><stop offset="1" stop-color="#140f2e"/></linearGradient>
      <linearGradient id="skWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4a2a"/><stop offset="1" stop-color="#4a2414"/></linearGradient></defs>
    <rect y="130" width="360" height="70" fill="url(#skWater)"/>
    <path d="M30 132Q180 40 330 132" stroke="url(#skWood)" stroke-width="10" fill="none"/>
    <path d="M30 120Q180 28 330 120" stroke="#a85a32" stroke-width="3" fill="none"/>
    ${Array.from({ length: 11 }, (_, i) => { const x = 50 + i * 26, y = 132 - Math.sin((x - 30) / 300 * Math.PI) * 92 * .98; return `<path d="M${x} ${f1(y)}v${f1(-12)}" stroke="#a85a32" stroke-width="2.4"/>`; }).join('')}
    ${[90, 180, 270].map((x, i) => { const y = 132 - Math.sin((x - 30) / 300 * Math.PI) * 92; return `<g transform="translate(${x} ${f1(y - 20)})"><circle r="14" fill="url(#pmLampGlow)" class="cglow"/><path d="M-5 -4h10v10h-10z" fill="#ffb35a" stroke="#8a4a2a"/><path d="M-6 -6h12" stroke="#4a2414" stroke-width="2"/></g>`; }).join('')}
    <path d="M30 140Q180 214 330 140" stroke="#8a4a2a" stroke-width="5" fill="none" opacity=".25"/>
    ${refl}${lot}
  </svg>`;
}

// ======================================================================
// 6) XOTIRALAR ALBOMI — polaroidlar
// ======================================================================
function albumSide(d) {
  const photos = (d.photos || []).filter((p) => /^data:image\//.test(p)).slice(0, 3);
  const art = [
    `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#e9d9c4"/><path d="M20 80C30 50 50 46 56 30C62 46 74 50 80 80Z" fill="#fffaf0" stroke="#d8c6a8"/><circle cx="56" cy="24" r="8" fill="#c9a37a"/><path d="M40 60q16 10 32 0" stroke="#d8c6a8" fill="none"/></svg>`,
    `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#efe3d0"/><path d="M50 90L44 50M50 90L56 50M50 90L50 48" stroke="#6e7a46" stroke-width="2"/>${blossom(40, 40, 12, 0)}${blossom(60, 38, 12, 20)}${blossom(50, 26, 11, 40)}${blossom(48, 52, 10, 10)}</svg>`,
    `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#e6d2bc"/><path d="M30 70q-6-20 10-26q20 4 22 18" stroke="#c9a37a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M50 72q2-20 20-22q14 6 8 24" stroke="#e8c9a8" stroke-width="8" fill="none" stroke-linecap="round"/>${ringPairMini()}</svg>`,
  ];
  const pol = (i, rot, top, left) => `<div class="pol p${i}" style="top:${top}%;left:${left}%;--r:${rot}deg"><div class="ph-in">${photos[i] ? `<img src="${photos[i]}" alt="">` : art[i]}</div><i class="tape"></i></div>`;
  return `${pol(0, -8, 4, 3)}${pol(1, 6, 30, 1)}${pol(2, -5, 58, 4)}
    <svg class="al-fl" viewBox="0 0 120 120" aria-hidden="true"><g class="sway">${leaf(10, 110, 40, -60, '#a89670')}${leaf(20, 100, 34, -30, '#c2b088')}<path d="M20 110C40 80 60 60 90 40" stroke="#8a7650" stroke-width="1.4" fill="none"/>${blossom(60, 64, 11, 10)}${blossom(86, 40, 9, 30)}${bud(74, 52, 4, 30)}</g></svg>`;
}
function ringPairMini() { return `<g transform="translate(56 48)"><ellipse rx="7" ry="3" fill="none" stroke="#d9a945" stroke-width="2"/></g>`; }

// ======================================================================
// 7) OLTIN UZUKLAR — quti, nurlar
// ======================================================================
function boxMid() {
  let rays = '';
  for (let i = 0; i < 16; i++) rays += `<path d="M0 0L${f1(Math.cos(i / 16 * Math.PI * 2) * 150)} ${f1(Math.sin(i / 16 * Math.PI * 2) * 150)}" stroke="#ffd88a" stroke-width="${i % 2 ? 1 : 2.5}" opacity="${i % 2 ? .25 : .45}"/>`;
  const r = rnd(3);
  let sp = '';
  for (let i = 0; i < 12; i++) sp += `<path class="bigstar" style="animation-delay:${f1(r() * 3)}s" transform="translate(${f1(80 + r() * 200)} ${f1(10 + r() * 140)})" d="M0 -5L1 -1L5 0L1 1L0 5L-1 1L-5 0L-1 -1Z" fill="#fff3c8"/>`;
  return `<svg class="bx-mid" viewBox="0 0 360 230" aria-hidden="true">
    <defs><linearGradient id="bxVel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2a5a"/><stop offset="1" stop-color="#0a1030"/></linearGradient>
      <radialGradient id="bxIn" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#2a3a78"/><stop offset="1" stop-color="#0c1436"/></radialGradient>
      <radialGradient id="bxBurst"><stop offset="0" stop-color="#fff1c4" stop-opacity=".95"/><stop offset=".3" stop-color="#ffcf6a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient></defs>
    <g transform="translate(180 130)"><g class="rays">${rays}</g></g>
    <circle class="cglow" cx="180" cy="130" r="90" fill="url(#bxBurst)"/>
    <path d="M110 92L120 40H240L250 92Z" fill="url(#bxVel)" stroke="#d9b45a" stroke-width="1.5"/><path d="M124 46H236L244 86H116Z" fill="url(#bxIn)"/>
    <path d="M100 120H260V200C260 210 250 216 240 216H120C110 216 100 210 100 200Z" fill="url(#bxVel)" stroke="#d9b45a" stroke-width="1.5"/>
    <path d="M100 120H260V134H100Z" fill="#0c1436" stroke="#d9b45a" stroke-width="1"/><ellipse cx="180" cy="134" rx="62" ry="12" fill="#0a1030"/>
    ${ringPair(180, 126, 1.25)}
    <path d="M100 160H260" stroke="#d9b45a" stroke-width="1" opacity=".6"/>
    ${sp}
  </svg>`;
}
function boxBack() {
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <radialGradient id="bxBg" cx=".5" cy=".55" r=".8"><stop offset="0" stop-color="#1c2450"/><stop offset=".6" stop-color="#0b1030"/><stop offset="1" stop-color="#05081a"/></radialGradient>
    <linearGradient id="bxSilk" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#1a2558"/><stop offset=".3" stop-color="#3a4a8a"/><stop offset=".5" stop-color="#121a44"/><stop offset=".75" stop-color="#4a5aa0"/><stop offset="1" stop-color="#101838"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#bxBg)"/>
    <g class="silk s1"><path d="M-30 560C40 520 120 600 200 570C260 548 320 500 400 520V700H-30Z" fill="url(#bxSilk)"/><path d="M-30 560C40 520 120 600 200 570C260 548 320 500 400 520" stroke="#d9b45a" stroke-width="1.2" fill="none"/></g>
  </svg>`;
}

// ======================================================================
// 8) QIZIL SO'ZANA — ramka va popuklar
// ======================================================================
function qszBack() {
  const tassel = (x, k) => `<g transform="translate(${x} 0)"><g class="tassel t${k}"><path d="M0 0v40" stroke="#d9b45a" stroke-width="2"/><circle cy="44" r="6" fill="url(#pmGold)"/><path d="M-6 48h12l6 58h-24z" fill="url(#qzTas)"/>
    ${[-6, -3, 0, 3, 6].map((dx) => `<path d="M${dx * .7} 50L${dx * 1.6} 106" stroke="#6a0a10" stroke-width=".7"/>`).join('')}<path d="M-7 56h14" stroke="#d9b45a" stroke-width="2.4"/></g></g>`;
  return `<svg class="sc-svg wa qz-tas" viewBox="0 0 360 200" aria-hidden="true"><defs><linearGradient id="qzTas" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a0e14"/><stop offset=".5" stop-color="#d42f38"/><stop offset="1" stop-color="#6a0a10"/></linearGradient></defs>
    ${tassel(46, 0)}${tassel(314, 1)}</svg>`;
}
function qszFront() {
  const pom = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#qzPom)"/><path d="M-4 ${-r}l-2 -6h4l2 3 2-3h4l-2 6z" fill="#8a1218"/></g>`;
  return `<svg class="sc-svg front" viewBox="0 0 360 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs>
    <radialGradient id="qzPom" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff6a5a"/><stop offset=".55" stop-color="#c3172a"/><stop offset="1" stop-color="#6e0a14"/></radialGradient></defs>
    <g transform="translate(46 96)"><g class="sway2">${leaf(0, 0, 30, -150, '#4f7a3a')}${leaf(10, -6, 26, -60, '#5f8a44')}${pom(0, 0, 16)}${pom(26, 8, 12)}</g></g>
    <g transform="translate(314 96)"><g class="sway">${leaf(0, 0, 30, -30, '#4f7a3a')}${pom(0, 0, 16)}${pom(-26, 8, 12)}</g></g>
  </svg>`;
}

// ======================================================================
// 9) OQ GULLAR YO'LAGI — gul ravoq va shamlar
// ======================================================================
function flArchBack() {
  const r = rnd(66);
  let fl = '';
  const cx = 180, cy = 230, R = 150;
  for (let i = 0; i <= 26; i++) {
    const a = Math.PI * (1 + i / 26), x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R * 1.05;
    fl += leaf(f1(x), f1(y), 18 + r() * 8, f1(r() * 360), r() < .5 ? '#3e5a34' : '#5a7a48');
    fl += blossom(f1(x + (r() - .5) * 14), f1(y + (r() - .5) * 14), 10 + r() * 7, f1(r() * 72));
  }
  for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const x = k ? 330 - r() * 14 : 30 + r() * 14, y = 236 + i * 34 + r() * 10; fl += leaf(f1(x), f1(y), 18, f1(r() * 360), '#3e5a34') + blossom(f1(x), f1(y), 9 + r() * 6, f1(r() * 72)); }
  return `<svg class="sc-svg wa" viewBox="0 0 360 560" aria-hidden="true"><defs><radialGradient id="faIn" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#2e4a34" stop-opacity=".7"/><stop offset="1" stop-color="#16241a" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="180" cy="300" rx="140" ry="240" fill="url(#faIn)"/><g class="sway">${fl}</g></svg>`;
}
function flAisle() {
  let c = '';
  for (let i = 0; i < 6; i++) { const t = i / 5, y = 60 + t * 120, sp = 40 + t * 110, h = 14 + t * 26, w = 4 + t * 6; c += candle(f1(180 - sp), f1(y), f1(h), f1(w), i) + candle(f1(180 + sp), f1(y), f1(h), f1(w), i + 6); }
  return `<svg class="fa-mid" viewBox="0 0 360 190" aria-hidden="true">
    <defs><linearGradient id="faPath" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e4d6" stop-opacity=".25"/><stop offset="1" stop-color="#fbf8ef"/></linearGradient></defs>
    <path d="M162 40H198L300 190H60Z" fill="url(#faPath)"/>
    ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${f1(120 + (i % 5) * 30)}" cy="${f1(150 + Math.floor(i / 5) * 18)}" rx="3" ry="2" fill="#fff" opacity=".8"/>`).join('')}
    ${c}</svg>`;
}

// ======================================================================
// 10) SEHRLI SHAR — qor shari ichida madrasa
// ======================================================================
function globeMid() {
  const r = rnd(4);
  let sn = '';
  for (let i = 0; i < 30; i++) sn += `<circle class="snow" cx="${f1(90 + r() * 180)}" cy="${f1(r() * 170)}" r="${f1(.8 + r() * 1.4)}" style="animation-delay:${f1(-r() * 6)}s;animation-duration:${f1(4 + r() * 4)}s"/>`;
  return `<svg class="gl-mid" viewBox="0 0 360 290" aria-hidden="true"><defs>${SK_DEFS}
    <radialGradient id="glIn" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffe9f6"/><stop offset=".6" stop-color="#d9b8f0"/><stop offset="1" stop-color="#9a78d0"/></radialGradient>
    <radialGradient id="glShine" cx=".3" cy=".25" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="glBase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a8a"/><stop offset="1" stop-color="#121a4a"/></linearGradient>
    <clipPath id="glClip"><circle cx="180" cy="120" r="104"/></clipPath></defs>
    <circle cx="180" cy="120" r="122" fill="url(#pmLampGlow)" class="cglow"/>
    <g clip-path="url(#glClip)"><rect x="70" y="10" width="220" height="220" fill="url(#glIn)"/><g transform="translate(180 190) scale(.9)">${madrasa('gl')}</g>
      <ellipse cx="180" cy="200" rx="110" ry="24" fill="#fff" opacity=".9"/><g fill="#fff">${sn}</g></g>
    <circle cx="180" cy="120" r="104" fill="url(#glShine)" stroke="#f3e6ff" stroke-width="2" opacity=".95"/>
    <path d="M110 214H250L262 250H98Z" fill="url(#glBase)" stroke="url(#pmGold)" stroke-width="3"/>
    <path d="M98 250H262V264C262 272 254 278 246 278H114C106 278 98 272 98 264Z" fill="url(#glBase)" stroke="url(#pmGold)" stroke-width="3"/>
    <path d="M116 232h128M110 258h140" stroke="#e2b85c" stroke-width="1.4" stroke-dasharray="3 4"/>
    ${sakura(96, 250, 13, 0)}${sakura(118, 268, 10, 30)}${sakura(266, 250, 13, 20)}${sakura(244, 268, 10, 40)}
  </svg>`;
}
function globeBack() {
  const r = rnd(18);
  let st = '';
  for (let i = 0; i < 40; i++) st += `<circle cx="${f1(r() * 360)}" cy="${f1(r() * 640)}" r="${f1(.5 + r())}" style="animation-delay:${f1(r() * 3)}s"/>`;
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${SK_DEFS}
    <radialGradient id="glBg" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#5a3a8a"/><stop offset=".6" stop-color="#2a1a5a"/><stop offset="1" stop-color="#140c30"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#glBg)"/><g class="stars" fill="#fff">${st}</g>
    <g transform="translate(10 40)"><g class="sway">${sakura(10, 10, 14, 0)}${sakura(34, 26, 11, 30)}${sakura(14, 40, 9, 50)}</g></g>
    <g transform="translate(350 40)"><g class="sway2">${sakura(-10, 10, 14, 0)}${sakura(-34, 26, 11, 30)}${sakura(-14, 40, 9, 50)}</g></g>
    <g transform="translate(20 600)"><g class="sway2">${sakura(0, 0, 15, 0)}${sakura(24, 10, 12, 30)}${sakura(6, -20, 10, 50)}</g></g>
    <g transform="translate(340 600)"><g class="sway">${sakura(0, 0, 15, 0)}${sakura(-24, 10, 12, 30)}${sakura(-6, -20, 10, 50)}</g></g>
  </svg>`;
}

export const SCENES3 = {
  gumbaz: { back: domeBack, side: domeBflies, front: domeFront, mono: true, capMix: true, frameCls: 'glass' },
  maktub: { back: scrollBack, front: scrollFront, capMix: true, frameCls: 'parch', frameTop: () => rollSvg('t'), frameBottom: () => rollSvg('b') },
  oydin: { back: moonBack, front: moonFront, inline: true, capMix: true },
  registon: { back: regBack, frameTop: regArch, capMix: true, frameCls: 'rgf', ctaIcon: 'calok' },
  sakura: { back: sakBack, mid: sakMid, inline: true, capMix: true },
  albom: { side: albumSide, capMix: true, frameCls: 'note', ctaIcon: 'heart' },
  uzuk: { back: boxBack, mid: boxMid, inline: true, capMix: true },
  qizil: { back: qszBack, front: qszFront, capMix: true, frameCls: 'qzf', ctaIcon: 'calok' },
  oqgul: { back: flArchBack, mid: flAisle, inline: true, capMix: true },
  shar: { back: globeBack, mid: globeMid, inline: true, capMix: true },
};
