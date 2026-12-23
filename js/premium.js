// Premium shablonlar: har birining o'z sahnasi (SVG + CSS animatsiya).
// Bosh qism (hero) namunaga o'xshatib chiziladi, qolgan bo'limlar premium.css'da shu uslubda davom etadi.

// ---------- yordamchilar ----------
function rnd(seed) { // takrorlanadigan tasodifiy sonlar
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const f1 = (n) => n.toFixed(1);

export const ICON = {
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4M7.5 14h1M11.5 14h1M15.5 14h1M7.5 17.5h1M11.5 17.5h1"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  calok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4M9 15.5l2 2 4-4"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5s-7.5-4.6-7.5-10.3A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.8c0 5.7-7.5 10.3-7.5 10.3z"/></svg>',
};

// Lotus/barg bezagi (ajratgich)
const LOTUS = `<svg class="dv" viewBox="0 0 300 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2">
  <path d="M20 12h105M175 12h105"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="284" cy="12" r="2" fill="currentColor"/></g>
  <g fill="currentColor"><path d="M150 2c-4 5-4 10 0 16 4-6 4-11 0-16z"/><path d="M150 18c-6-1-11-5-13-11 6 0 11 4 13 11z" opacity=".85"/><path d="M150 18c6-1 11-5 13-11-6 0-11 4-13 11z" opacity=".85"/>
  <path d="M150 18c-9 2-15 0-19-4 7-2 13-1 19 4zM150 18c9 2 15 0 19-4-7-2-13-1-19 4z" opacity=".6"/></g></svg>`;

// Oq gul (olcha/yasmin) — 5 bargli
function blossom(x, y, r, rot = 0, cls = '') {
  const pet = `M0 0C${f1(-r * .62)} ${f1(-r * .25)} ${f1(-r * .58)} ${f1(-r * .98)} ${f1(-r * .1)} ${f1(-r)}Q0 ${f1(-r * .9)} ${f1(r * .1)} ${f1(-r)}C${f1(r * .58)} ${f1(-r * .98)} ${f1(r * .62)} ${f1(-r * .25)} 0 0Z`;
  let s = `<g class="bl ${cls}" transform="translate(${x} ${y}) rotate(${rot})">`;
  for (let i = 0; i < 5; i++) s += `<path d="${pet}" transform="rotate(${i * 72})" fill="url(#pmPetal)" stroke="#e6d8c2" stroke-width=".5"/>`;
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, l = r * .38; s += `<path d="M0 0L${f1(Math.cos(a) * l)} ${f1(Math.sin(a) * l)}" stroke="#c9a04e" stroke-width=".7"/><circle cx="${f1(Math.cos(a) * l)}" cy="${f1(Math.sin(a) * l)}" r="${f1(r * .05 + .4)}" fill="#d9a93f"/>`; }
  return s + `<circle r="${f1(r * .14)}" fill="#e9cf8a"/></g>`;
}
const bud = (x, y, r, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${r * .55}" ry="${r}" fill="url(#pmPetal)" stroke="#e1d2b8" stroke-width=".5"/><path d="M0 ${r}c-3-2-4-5-3-8M0 ${r}c3-2 4-5 3-8" stroke="#8b8a55" stroke-width="1.2" fill="none"/></g>`;
const leaf = (x, y, l, rot, c = '#8d8b58') => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 0C${l * .3} ${-l * .25} ${l * .75} ${-l * .2} ${l} 0C${l * .75} ${l * .2} ${l * .3} ${l * .25} 0 0Z" fill="${c}"/>`;

const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <radialGradient id="pmPetal" cx=".5" cy=".85" r=".9"><stop offset="0" stop-color="#f3e3c4"/><stop offset=".45" stop-color="#fffdf8"/><stop offset="1" stop-color="#ffffff"/></radialGradient>
  <linearGradient id="pmGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c1"/><stop offset=".35" stop-color="#d9a945"/><stop offset=".6" stop-color="#9c6b1e"/><stop offset="1" stop-color="#f3d27a"/></linearGradient>
</defs></svg>`;

// ======================================================================
// 1) OLTIN IPAK — Zamonaviy Premium
// ======================================================================
function ipakBack() {
  const branch = `<g class="sway">
    <path d="M150 -10C125 20 110 40 70 70C50 85 30 100 0 125" stroke="#6e5a43" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M100 50C110 60 115 75 114 92M70 72C60 80 56 92 58 104" stroke="#6e5a43" stroke-width="1.6" fill="none"/>
    ${leaf(118, 24, 26, -30)}${leaf(82, 62, 22, 140)}${leaf(114, 92, 18, 70)}${leaf(40, 96, 20, 160, '#a19d68')}
    ${blossom(90, 30, 22, 10)}${blossom(48, 82, 19, -20)}${blossom(122, 66, 15, 30)}${blossom(16, 118, 13, 5)}
    ${bud(138, 4, 6, 30)}${bud(60, 106, 5, -10)}${bud(114, 98, 5, 15)}</g>`;
  const silkDefs = `<defs>
      <linearGradient id="ipSilk" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#fffaf0"/><stop offset=".12" stop-color="#e6d8c1"/><stop offset=".26" stop-color="#fffdf7"/><stop offset=".42" stop-color="#a8916f"/><stop offset=".55" stop-color="#f6ecdc"/><stop offset=".7" stop-color="#d3c09f"/><stop offset=".84" stop-color="#fffaf2"/><stop offset="1" stop-color="#bba481"/></linearGradient>
      <linearGradient id="ipSilk2" x1="1" y1="0" x2="0" y2=".5"><stop offset="0" stop-color="#fdf6ea"/><stop offset=".3" stop-color="#cdb999"/><stop offset=".5" stop-color="#fffaf2"/><stop offset=".75" stop-color="#9c8565"/><stop offset="1" stop-color="#efe3cd"/></linearGradient>
      <filter id="ipSoft"><feGaussianBlur stdDeviation=".6"/></filter>
    </defs>`;
  return `<svg class="ip-tl" viewBox="0 0 280 420" aria-hidden="true">${silkDefs}
    <g class="silk s2" filter="url(#ipSoft)"><path d="M-20 420C20 360 10 280 60 240C100 210 110 160 96 120C130 170 118 240 84 276C50 312 44 370 0 420Z" fill="url(#ipSilk2)" opacity=".6"/></g>
    <g class="silk s1" filter="url(#ipSoft)">
      <path d="M-20 300C20 210 40 110 140 76C200 56 230 20 250 -20L300 -20C270 30 245 90 170 116C90 144 55 230 -20 340Z" fill="url(#ipSilk)"/>
      <path d="M-20 250C20 170 40 90 120 54C170 32 200 0 215 -20L250 -20C232 16 200 50 150 72C80 104 50 190 -20 280Z" fill="url(#ipSilk2)" opacity=".9"/>
      <path d="M-20 320C30 230 60 136 150 100C210 76 240 30 265 -20" stroke="#e3be72" stroke-width="1.3" fill="none"/>
      <path d="M-20 270C20 190 50 110 135 70C180 48 205 14 225 -20" stroke="#fffaf0" stroke-width="2.5" fill="none" opacity=".7"/>
    </g></svg>
  <svg class="ip-br" viewBox="0 0 300 260" aria-hidden="true">
    <g class="silk s3" filter="url(#ipSoft)">
      <path d="M320 30C260 80 230 150 140 176C80 194 30 220 0 260H90C130 226 180 210 230 188C290 160 310 100 320 80Z" fill="url(#ipSilk)"/>
      <path d="M320 60C270 110 240 170 160 196C110 212 70 236 50 260" stroke="#e3be72" stroke-width="1.3" fill="none"/></g></svg>
  <svg class="ip-fl" viewBox="0 0 160 140" aria-hidden="true">${branch}</svg>
  <i class="flare f1"></i><i class="flare f2"></i><i class="flare f3"></i>`;
}
function ipakFront() {
  const ring = (cx, cy, rx, ry, rot, cls) => `<g class="${cls}"><g transform="rotate(${rot} ${cx} ${cy})">
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#7a5418" stroke-width="9"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#pmGold)" stroke-width="7"/>
    <ellipse cx="${cx}" cy="${cy - 1.5}" rx="${rx - 1}" ry="${ry - 1}" fill="none" stroke="#fff7dc" stroke-width="1.4" opacity=".75"/>
    <ellipse class="shine" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="14 260" stroke-linecap="round"/></g></g>`;
  return `<svg class="sc-svg front" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs><radialGradient id="ipFloor" cx=".55" cy="1" r=".75"><stop offset="0" stop-color="#f3e6d1"/><stop offset=".55" stop-color="#cdb795" stop-opacity=".55"/><stop offset="1" stop-color="#cdb795" stop-opacity="0"/></radialGradient></defs>
    <rect x="0" y="40" width="360" height="130" fill="url(#ipFloor)"/>
    <g class="silk s3"><path d="M360 60C300 110 250 150 170 160C110 168 60 150 0 170H360Z" fill="url(#ipSilk)" opacity=".9"/>
    <path d="M360 76C300 124 250 162 170 172C110 180 60 166 0 180" stroke="#e3be72" stroke-width="1.2" fill="none"/></g>
    <g opacity=".22" transform="translate(0 262) scale(1 -1)">${ring(170, 120, 34, 14, -8, '')}${ring(214, 128, 30, 12, 6, '')}</g>
    ${ring(170, 120, 34, 14, -8, 'r1')}${ring(214, 128, 30, 12, 6, 'r2')}
    <g transform="translate(46 112)"><g class="sway2">${leaf(-30, 10, 28, -150)}${leaf(-6, -6, 30, -110)}${leaf(18, 12, 24, -40, '#a19d68')}
      ${blossom(0, 8, 20, 20)}${blossom(34, 22, 15, -10)}${blossom(-28, 30, 14, 40)}${bud(52, 4, 5, 40)}${bud(-6, -22, 6, -10)}</g></g>
  </svg>`;
}

// ======================================================================
// 2) SAMARQAND KOSHIN — Milliy
// ======================================================================
function koshinTop() {
  const r = rnd(7);
  let birds = '';
  for (let i = 0; i < 3; i++) birds += `<path class="bird b${i}" d="M0 0q4-4 8 0q4-4 8 0" stroke="#3a4a6a" stroke-width="1.2" fill="none"/>`;
  const dome = (cx, cy, w, h, id) => `<g>
      <rect x="${cx - w * .42}" y="${cy}" width="${w * .84}" height="${h * .35}" fill="#b8875a"/>
      <rect x="${cx - w * .42}" y="${cy + 2}" width="${w * .84}" height="${h * .12}" fill="#2f86b8"/>
      <path d="M${cx - w / 2} ${cy}C${cx - w / 2} ${cy - h * .7} ${cx - w * .12} ${cy - h * .78} ${cx} ${cy - h}C${cx + w * .12} ${cy - h * .78} ${cx + w / 2} ${cy - h * .7} ${cx + w / 2} ${cy}Z" fill="url(#ksDome)"/>
      ${[-.3, -.12, .06, .24].map((k) => `<path d="M${cx + w * k} ${cy}Q${cx + w * k * .7} ${cy - h * .6} ${cx} ${cy - h}" stroke="#0f4f7a" stroke-width=".8" fill="none" opacity=".6"/>`).join('')}
      <path d="M${cx} ${cy - h}v-6" stroke="#d9b45a" stroke-width="1.4"/><circle cx="${cx}" cy="${cy - h - 7}" r="1.6" fill="#d9b45a"/></g>`;
  const arcade = (x0, n, w, y, h) => { let s = `<rect x="${x0}" y="${y}" width="${n * w}" height="${h}" fill="#c4935f"/><rect x="${x0}" y="${y}" width="${n * w}" height="3" fill="#2f86b8"/>`;
    for (let i = 0; i < n; i++) { const x = x0 + i * w + w * .2; s += `<path d="M${x} ${y + h}v${-h * .55}q${w * .3} ${-h * .3} ${w * .6} 0v${h * .55}z" fill="#7d5532"/>`; } return s; };
  return `<svg class="ks-top" viewBox="0 0 360 400" aria-hidden="true">
    <defs>
      <pattern id="ksTile" width="40" height="40" patternUnits="userSpaceOnUse">
        <rect width="40" height="40" fill="#1f3f98"/>
        <g fill="#f7f3ea">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="20" cy="12.5" rx="2.6" ry="6" transform="rotate(${a} 20 20)"/>`).join('')}</g>
        <circle cx="20" cy="20" r="3.2" fill="#e2a93a"/><circle cx="20" cy="20" r="1.4" fill="#1f3f98"/>
        <g fill="#f7f3ea">${[[0, 0], [40, 0], [0, 40], [40, 40]].map(([x, y]) => [0, 90, 180, 270].map((a) => `<ellipse cx="${x}" cy="${y - 5}" rx="1.8" ry="4" transform="rotate(${a + 45} ${x} ${y})"/>`).join('')).join('')}</g>
        <g fill="#49b2d6"><ellipse cx="20" cy="2" rx="1.4" ry="3"/><ellipse cx="20" cy="38" rx="1.4" ry="3"/><ellipse cx="2" cy="20" rx="3" ry="1.4"/><ellipse cx="38" cy="20" rx="3" ry="1.4"/></g>
        <path d="M6 20q7-8 14-14M34 20q-7 8-14 14" stroke="#f7f3ea" stroke-width=".7" fill="none" opacity=".7"/>
      </pattern>
      <linearGradient id="ksSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b62a8"/><stop offset=".45" stop-color="#9aa6c9"/><stop offset=".72" stop-color="#f2b26a"/><stop offset="1" stop-color="#fde6b8"/></linearGradient>
      <linearGradient id="ksDome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b6c9e"/><stop offset=".45" stop-color="#4fb0d8"/><stop offset="1" stop-color="#155a86"/></linearGradient>
      <radialGradient id="ksSun"><stop offset="0" stop-color="#fff6d2"/><stop offset=".3" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb24d" stop-opacity="0"/></radialGradient>
      <linearGradient id="ksFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf5ea" stop-opacity="0"/><stop offset="1" stop-color="#fbf5ea"/></linearGradient>
      <radialGradient id="ksLamp"><stop offset="0" stop-color="#fff2c4"/><stop offset=".5" stop-color="#ffc85a"/><stop offset="1" stop-color="#d98a1f"/></radialGradient>
      <radialGradient id="ksLampGlow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      <clipPath id="ksWin"><path d="M62 330V168C62 122 112 104 142 74Q166 48 180 22Q194 48 218 74C248 104 298 122 298 168V330Z"/></clipPath>
    </defs>
    <rect width="360" height="330" fill="url(#ksTile)"/>
    <g clip-path="url(#ksWin)">
      <rect width="360" height="330" fill="url(#ksSky)"/>
      <circle class="sun" cx="180" cy="250" r="70" fill="url(#ksSun)"/>
      <g transform="translate(110 120)">${birds}</g>
      <rect x="92" y="160" width="9" height="100" fill="#c4935f"/><rect x="259" y="160" width="9" height="100" fill="#c4935f"/>
      <path d="M90 162h13l-2-8h-9zM257 162h13l-2-8h-9z" fill="#2f86b8"/>
      ${dome(122, 205, 34, 34)}${dome(238, 205, 34, 34)}
      ${arcade(70, 4, 20, 214, 46)}${arcade(210, 4, 20, 214, 46)}
      ${dome(180, 176, 70, 64)}
      <rect x="146" y="176" width="68" height="84" fill="#c99a62"/>
      <rect x="146" y="176" width="68" height="6" fill="#2f86b8"/><rect x="146" y="176" width="5" height="84" fill="#2f86b8"/><rect x="209" y="176" width="5" height="84" fill="#2f86b8"/>
      <path d="M160 260v-48q20-26 40 0v48z" fill="#6e4a2c"/><path d="M165 260v-44q15-20 30 0v44z" fill="#4c3320"/>
      <rect x="0" y="258" width="360" height="72" fill="#e9cfa2"/>
      <rect x="0" y="240" width="360" height="90" fill="url(#ksFade)"/>
    </g>
    <path d="M62 330V168C62 122 112 104 142 74Q166 48 180 22Q194 48 218 74C248 104 298 122 298 168V330" fill="none" stroke="#7a5418" stroke-width="7"/>
    <path d="M62 330V168C62 122 112 104 142 74Q166 48 180 22Q194 48 218 74C248 104 298 122 298 168V330" fill="none" stroke="url(#pmGold)" stroke-width="5"/>
    <path d="M70 330V170C70 128 118 110 148 80Q168 56 180 34Q192 56 212 80C242 110 290 128 290 170V330" fill="none" stroke="#e8c46c" stroke-width="1" opacity=".8"/>
    <rect y="280" width="360" height="50" fill="url(#ksFade)"/>
    <g transform="translate(26 30)">${blossom(0, 0, 16, 10)}${blossom(26, 14, 12, -20)}${blossom(4, 30, 11, 40)}${leaf(14, -6, 18, -40, '#5b8a4e')}${leaf(34, 30, 16, 50, '#5b8a4e')}${bud(44, 2, 4, 50)}</g>
    ${[[34, 0], [326, 1]].map(([x, k]) => `<g transform="translate(${x} 236)"><g class="lamp l${k}">
      <path d="M0 -40V0" stroke="#7a5418" stroke-width="1.2"/>
      <circle cy="26" r="34" fill="url(#ksLampGlow)" class="lglow"/>
      <path d="M-8 0h16l4 8h-24z" fill="url(#pmGold)"/>
      <path d="M-11 8h22l-3 30h-16z" fill="url(#ksLamp)" stroke="#9c6b1e" stroke-width="1.2" class="lbody"/>
      <path d="M-4 8v30M4 8v30" stroke="#9c6b1e" stroke-width=".8"/>
      <path d="M-9 38h18l-4 7h-10z" fill="url(#pmGold)"/><path d="M0 45v6" stroke="#9c6b1e" stroke-width="1.4"/></g></g>`).join('')}
  </svg>`;
}
function koshinVines() {
  const tulip = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g class="pop">
    <path d="M0 0C-9 -4 -11 -16 -6 -26L-2 -18L0 -28L2 -18L6 -26C11 -16 9 -4 0 0Z" fill="#d6372a"/><path d="M0 0C-4 -6 -4 -16 0 -28C4 -16 4 -6 0 0Z" fill="#f05a3c"/><path d="M-3 -12q3 4 6 0" stroke="#ffb340" stroke-width="1" fill="none"/></g></g>`;
  const blue = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g class="pop">
    <path d="M0 0C-8 -2 -12 -10 -10 -20C-6 -14 -3 -14 0 -24C3 -14 6 -14 10 -20C12 -10 8 -2 0 0Z" fill="#1f4aa8"/><path d="M0 -2C-3 -8 -3 -14 0 -20C3 -14 3 -8 0 -2Z" fill="#4fb0d8"/></g></g>`;
  const side = `<path class="stem" d="M40 300C20 250 50 210 30 160C14 120 40 80 24 30" stroke="#2c6b52" stroke-width="2" fill="none"/>
    <path class="stem" d="M34 200C50 190 62 176 66 160M28 110C10 100 4 86 6 70M36 250C54 250 66 240 72 226" stroke="#2c6b52" stroke-width="1.5" fill="none"/>
    ${leaf(30, 160, 22, -60, '#2f7d5e')}${leaf(26, 230, 20, 210, '#3e9474')}${leaf(30, 90, 18, 230, '#2f7d5e')}${leaf(48, 270, 16, -30, '#3e9474')}
    ${tulip(66, 160, 1, 20)}${blue(24, 30, 1.1, -5)}${blue(6, 70, .8, -40)}${tulip(72, 226, .8, 40)}
    <path d="M70 300C80 260 90 240 74 210" stroke="#d4a84a" stroke-width="1.5" fill="none"/><path d="M74 210c-10-4-12-14-4-18" stroke="#d4a84a" stroke-width="1.5" fill="none"/>`;
  return `<svg class="ks-vine l" viewBox="0 0 90 310" preserveAspectRatio="xMinYMid meet" aria-hidden="true">${side}</svg><svg class="ks-vine r" viewBox="0 0 90 310" preserveAspectRatio="xMinYMid meet" aria-hidden="true">${side}</svg>`;
}
function koshinFront() {
  const steam = (x, y, i) => `<path class="steam st${i}" d="M${x} ${y}c-5-8 5-12 0-20s5-12 0-20" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".0"/>`;
  const piyola = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-24 0h48c-2 16-12 26-24 26S-22 16-24 0z" fill="#fbfaf6" stroke="#c9c1b0" stroke-width=".8"/>
    <path d="M-23 3h46" stroke="#1f3f98" stroke-width="3"/><path d="M-12 12l4 4 4-4 4 4 4-4 4 4 4-4" stroke="#1f3f98" stroke-width="1.4" fill="none"/>
    <ellipse cy="0" rx="24" ry="5" fill="#f3e7cf" stroke="#d4a84a" stroke-width="1"/><ellipse cy="1" rx="20" ry="3.4" fill="#b86a1e"/>
    <path d="M-8 26h16v3h-16z" fill="#1f3f98"/></g>`;
  return `<svg class="sc-svg front" viewBox="0 0 360 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <pattern id="ksSuz" width="44" height="44" patternUnits="userSpaceOnUse">
        <rect width="44" height="44" fill="#f2e3c6"/>
        <circle cx="22" cy="22" r="13" fill="#b7262b"/><circle cx="22" cy="22" r="9" fill="#e9d3a8"/><circle cx="22" cy="22" r="6" fill="#1f3f98"/><circle cx="22" cy="22" r="2.5" fill="#e2a93a"/>
        ${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="22" cy="6" rx="2.4" ry="4" fill="#b7262b" transform="rotate(${a} 22 22)"/>`).join('')}
        <circle cx="0" cy="0" r="6" fill="#1f3f98"/><circle cx="44" cy="0" r="6" fill="#1f3f98"/><circle cx="0" cy="44" r="6" fill="#1f3f98"/><circle cx="44" cy="44" r="6" fill="#1f3f98"/>
        <path d="M6 22q8-5 0-10M38 22q-8 5 0 10" stroke="#2f7d5e" stroke-width="1.6" fill="none"/>
      </pattern>
      <linearGradient id="ksPot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e7e3da"/><stop offset=".4" stop-color="#ffffff"/><stop offset="1" stop-color="#cfc8b8"/></linearGradient>
    </defs>
    <path class="suz" d="M120 130C170 96 230 80 290 66C320 60 345 52 380 40V200H120Z" fill="url(#ksSuz)"/>
    <path d="M120 130C170 96 230 80 290 66C320 60 345 52 380 40" stroke="#b7262b" stroke-width="5" fill="none"/>
    <path d="M120 136C170 102 230 86 290 72C320 66 345 58 380 46" stroke="#1f3f98" stroke-width="2" fill="none"/>
    <g transform="translate(58 120)">
      <path d="M30 -2C50 -10 64 -30 74 -40" stroke="#1f3f98" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 -2C50 -10 64 -30 74 -40" stroke="url(#ksPot)" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <path d="M-34 -24C-58 -26 -60 10 -36 8" stroke="#1f3f98" stroke-width="5" fill="none"/>
      <path d="M-40 -30C-46 -4 -36 22 0 24C36 22 46 -4 40 -30C28 -40 -28 -40 -40 -30Z" fill="url(#ksPot)" stroke="#bcb3a0"/>
      <path d="M-40 -28C-26 -20 26 -20 40 -28" stroke="#1f3f98" stroke-width="3" fill="none"/>
      <g fill="#1f3f98">${[-22, 0, 22].map((x) => `<circle cx="${x}" cy="-2" r="6"/><circle cx="${x}" cy="-2" r="3" fill="#fff"/><circle cx="${x}" cy="-2" r="1.4"/>`).join('')}</g>
      <path d="M-30 12q30 10 60 0" stroke="#1f3f98" stroke-width="2" fill="none"/>
      <path d="M-20 -36C-18 -48 18 -48 20 -36Z" fill="url(#ksPot)" stroke="#1f3f98" stroke-width="1.5"/>
      <circle cy="-50" r="4" fill="url(#pmGold)"/>
      ${steam(70, -48, 0)}</g>
    ${piyola(140, 140, 1)}${piyola(196, 150, .9)}
    ${steam(140, 128, 1)}${steam(196, 140, 2)}
    <g transform="translate(14 168)">${blossom(0, 0, 13, 0)}${blossom(22, 8, 10, 30)}${leaf(-6, -10, 16, -100, '#5b8a4e')}</g>
  </svg>`;
}

// ======================================================================
// 3) GALAXY — Yulduzlar ostida
// ======================================================================
function galaxyBack() {
  const r = rnd(42);
  let stars = '';
  for (let i = 0; i < 90; i++) {
    const x = r() * 360, y = r() * 520, s = r() < .12 ? 1.6 + r() : .4 + r() * .9;
    stars += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s)}" style="animation-delay:${f1(r() * 4)}s;animation-duration:${f1(2 + r() * 3)}s"/>`;
  }
  let big = '';
  for (let i = 0; i < 6; i++) { const x = 20 + r() * 320, y = 20 + r() * 420; big += `<g transform="translate(${f1(x)} ${f1(y)})"><path class="bigstar" style="animation-delay:${f1(r() * 3)}s" d="M0 -7L1.4 -1.4L7 0L1.4 1.4L0 7L-1.4 1.4L-7 0L-1.4 -1.4Z"/></g>`; }
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <defs>
      <linearGradient id="gxSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070726"/><stop offset=".45" stop-color="#16124a"/><stop offset=".8" stop-color="#2d1d63"/><stop offset="1" stop-color="#4a2a73"/></linearGradient>
      <filter id="gxBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
      <linearGradient id="gxShoot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
    </defs>
    <rect width="360" height="640" fill="url(#gxSky)"/>
    <g class="milky" filter="url(#gxBlur)" opacity=".8">
      <ellipse cx="230" cy="60" rx="200" ry="26" transform="rotate(-28 230 60)" fill="#7a5ad8" opacity=".55"/>
      <ellipse cx="250" cy="50" rx="130" ry="12" transform="rotate(-28 250 50)" fill="#f0c6ff" opacity=".55"/>
      <ellipse cx="90" cy="250" rx="120" ry="40" fill="#3b2a8c" opacity=".5"/>
    </g>
    <g class="stars" fill="#fff">${stars}</g>
    <g fill="#fff" class="bigs">${big}</g>
    <g class="shoot"><path d="M0 0L90 0" stroke="url(#gxShoot)" stroke-width="1.6" stroke-linecap="round"/><circle cx="90" cy="0" r="1.8" fill="#fff"/></g>
    <g transform="translate(300 64)"><g class="moon"><circle r="20" fill="#fdf3d8"/><circle cx="8" cy="-5" r="18" fill="#0d0b33"/></g></g>
  </svg>`;
}
function galaxyCouple() {
  const r = rnd(9);
  let lights = '';
  for (let i = 0; i < 70; i++) { const x = r() * 360, y = 150 + r() * 34 + (x > 120 && x < 240 ? 0 : 6); lights += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(.5 + r() * 1.1)}" style="animation-delay:${f1(r() * 3)}s"/>`; }
  return `<svg class="gx-couple" viewBox="0 0 360 200" aria-hidden="true">
    <defs>
      <linearGradient id="gxHz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9ad5" stop-opacity="0"/><stop offset=".6" stop-color="#ff9ad5" stop-opacity=".45"/><stop offset="1" stop-color="#ffbe7a" stop-opacity=".6"/></linearGradient>
      <linearGradient id="gxHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1240"/><stop offset="1" stop-color="#0a0720"/></linearGradient>
      <linearGradient id="gxVeil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4ecff" stop-opacity=".95"/><stop offset="1" stop-color="#f4ecff" stop-opacity="0"/></linearGradient>
    </defs>
    <rect x="0" y="110" width="360" height="60" fill="url(#gxHz)"/>
    <path d="M0 160C40 150 80 156 120 150C160 146 200 152 240 148C280 146 320 152 360 150V200H0Z" fill="#1d1446"/>
    <g fill="#ffd58a" class="city">${lights}</g>
    <path d="M0 200V182C60 172 110 150 180 146C250 150 300 172 360 182V200Z" fill="url(#gxHill)"/>
    <g transform="translate(180 148) scale(1.55)">
      <path class="veil" d="M-4 -46C8 -40 22 -30 34 -12C44 2 58 6 76 4C60 10 40 10 24 2C14 -4 6 -20 -2 -30Z" fill="url(#gxVeil)"/>
      <path d="M-2 -40c0-4 3-7 7-7s7 3 7 7-3 7-7 7-7-3-7-7z" fill="#0d0a26"/>
      <path d="M4 -32C-4 -30 -6 -18 -8 -10C-14 -2 -22 0 -26 2H34C28 -2 20 -6 16 -12C14 -20 12 -30 4 -32Z" fill="#f1e9ff"/>
      <path d="M4 -32C0 -28 -2 -18 -4 -10L10 -10C10 -20 8 -28 4 -32Z" fill="#d9ccf5"/>
      <path d="M-26 -46c0-5 4-8 8-8s8 3 8 8-4 8-8 8-8-3-8-8z" fill="#0d0a26"/>
      <path d="M-28 -37C-36 -34 -36 -20 -34 -8V2H-14V-8C-12 -20 -12 -34 -20 -37Z" fill="#0d0a26"/>
      <path d="M-14 -28C-8 -24 -4 -20 0 -20" stroke="#0d0a26" stroke-width="4" stroke-linecap="round"/>
      <path d="M-28 -36C-30 -30 -30 -20 -30 -10" stroke="#8f7ad6" stroke-width=".8" opacity=".7"/>
    </g>
  </svg>`;
}

// ======================================================================
const SCENES = {
  ipak: { back: ipakBack, front: ipakFront, arch: true },
  koshin: { top: koshinTop, side: koshinVines, front: koshinFront, bigTitle: true },
  galaxy: { back: galaxyBack, mid: galaxyCouple, inline: true },
};

// Bosh qism
export function premiumHero(d, th, h) {
  const S = SCENES[th.scene] || SCENES.ipak;
  const { esc, names, parseDate, MONTHS, typeById, fillText } = h;
  const t = typeById(d.type), n = names(d), dt = parseDate(d.date);
  const pad = (x) => String(x).padStart(2, '0');
  const isToy = /nikoh|fotiha|sunnat|beshik/.test(t.id);
  const capTop = isToy ? "To'yimizga" : '';
  const capMain = isToy ? 'taklifnoma' : t.caption;
  const lead = t.lead ? esc(t.lead) : esc(fillText(d)).slice(0, 140);
  const nm = n.length === 2
    ? `<h1 class="names"><span>${esc(n[0])}</span><i>&amp;</i><span>${esc(n[1])}</span></h1>`
    : `<h1 class="names"><span>${esc(n[0])}</span></h1>`;
  const date = dt ? `${dt.getDate()}-${MONTHS[dt.getMonth()]}<br>${dt.getFullYear()}-yil` : '—';
  const time = dt ? `Soat<br>${pad(dt.getHours())}:${pad(dt.getMinutes())}` : '—';
  const addrShort = (d.address || '').split(',')[0];
  const venue = d.venue ? `${esc(d.venue)}${addrShort ? `<small>${esc(addrShort)}</small>` : ''}` : esc(addrShort || '—');
  const caption = S.bigTitle
    ? `<p class="cap-sm">${capTop || '&nbsp;'}</p><p class="cap-big">${esc(capMain)}</p>`
    : `<p class="caption">${capTop ? capTop + '<br>' : ''}${esc(capMain)}</p>`;
  const cta = d.rsvp !== false ? `<a class="cta" href="#rsvp" data-cta>${S.inline ? ICON.heart : ICON.calok}<span>Ishtirokni tasdiqlash</span></a>` : '';

  return `${DEFS}<section class="hero pmh">
    ${S.back ? `<div class="sc back">${S.back()}</div>` : ''}
    ${S.top ? `<div class="sc top">${S.top()}</div>` : ''}
    ${S.side ? `<div class="sc side">${S.side()}</div>` : ''}
    <div class="frame${S.arch ? ' arch' : ''}">
      ${S.arch ? `<svg class="arch-top" viewBox="0 0 300 92" preserveAspectRatio="none" aria-hidden="true"><path d="M1.5 92V64C1.5 50 30 46 70 44C100 42 124 30 134 15Q143 5 150 1.5Q157 5 166 15C176 30 200 42 230 44C270 46 298.5 50 298.5 64V92" fill="var(--paper)" stroke="url(#pmGold)" stroke-width="2.2" vector-effect="non-scaling-stroke"/><path d="M7 92V66C7 55 34 52 72 50C104 48 128 36 138 21Q145 12 150 9Q155 12 162 21C172 36 196 48 228 50C266 52 293 55 293 66V92" fill="none" stroke="#e3c27a" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".7"/></svg>` : ''}
      <div class="fbody">
        ${caption}
        ${LOTUS}
        ${S.bigTitle && t.lead ? `<p class="greet">Hurmatli mehmon!</p><p class="lead">${esc(t.leadLong || t.lead)}</p>` : ''}
        ${nm}
        ${S.bigTitle ? '' : `<p class="lead">${lead}</p>`}
        ${S.mid ? `<div class="mid">${S.mid()}</div>` : ''}
        <div class="info3">
          <div class="ic">${ICON.cal}<b>${date}</b></div>
          <div class="ic">${ICON.clock}<b>${time}</b></div>
          <div class="ic">${ICON.pin}<b>${venue}</b></div>
        </div>
        ${LOTUS}
        ${S.bigTitle ? `<p class="lead close">Ushbu quvonchli kunda sizni mehmonimiz sifatida ko'rishdan mamnun bo'lamiz!</p>` : ''}
        ${cta}
      </div>
    </div>
    ${S.front ? `<div class="sc front">${S.front()}</div>` : ''}
  </section>`;
}

export const isPremium = (th) => !!(th && th.scene && SCENES[th.scene]);
