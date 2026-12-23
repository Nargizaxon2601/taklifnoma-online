// Premium sahnalar (2-to'plam): Romantik, Royal, Minimal, Cinematic, O'zbekona — Suzani
import { rnd, f1, blossom, bud, leaf, lantern, candle } from './svgkit.js';

// ---------- umumiy bo'laklar ----------
export function rose(x, y, r, rot = 0) {
  let s = `<g transform="translate(${x} ${y}) rotate(${rot})">`;
  for (let i = 0; i < 6; i++) s += `<ellipse cx="0" cy="${f1(-r * .42)}" rx="${f1(r * .56)}" ry="${f1(r * .5)}" transform="rotate(${i * 60})" fill="url(#rsP1)" stroke="#a8405c" stroke-width=".4"/>`;
  for (let i = 0; i < 5; i++) s += `<ellipse cx="0" cy="${f1(-r * .24)}" rx="${f1(r * .4)}" ry="${f1(r * .34)}" transform="rotate(${i * 72 + 30})" fill="url(#rsP2)" stroke="#b94a68" stroke-width=".4"/>`;
  return s + `<circle r="${f1(r * .3)}" fill="#f6a3b6"/><path d="M0 0c${f1(r * .15)} ${f1(-r * .15)} ${f1(r * .25)} ${f1(r * .05)} 0 ${f1(r * .2)}c${f1(-r * .3)} 0 ${f1(-r * .3)} ${f1(-r * .4)} 0 ${f1(-r * .4)}c${f1(r * .35)} 0 ${f1(r * .42)} ${f1(r * .45)} 0 ${f1(r * .52)}" stroke="#b03e5c" stroke-width=".9" fill="none"/></g>`;
}
export const ROSE_DEFS = `<radialGradient id="rsP1" cx=".5" cy=".9" r="1"><stop offset="0" stop-color="#ffd6e0"/><stop offset=".55" stop-color="#eb8ea5"/><stop offset="1" stop-color="#b9476a"/></radialGradient>
  <radialGradient id="rsP2" cx=".5" cy=".9" r="1"><stop offset="0" stop-color="#ffe3ea"/><stop offset=".6" stop-color="#f3a6b9"/><stop offset="1" stop-color="#cf6283"/></radialGradient>`;

function teapot(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M30 -2C50 -10 64 -30 74 -40" stroke="#1f3f98" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 -2C50 -10 64 -30 74 -40" stroke="#f4f1ea" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M-34 -24C-58 -26 -60 10 -36 8" stroke="#1f3f98" stroke-width="5" fill="none"/>
    <path d="M-40 -30C-46 -4 -36 22 0 24C36 22 46 -4 40 -30C28 -40 -28 -40 -40 -30Z" fill="url(#szPot)" stroke="#bcb3a0"/>
    <path d="M-40 -28C-26 -20 26 -20 40 -28" stroke="#1f3f98" stroke-width="3" fill="none"/>
    <g fill="#1f3f98">${[-22, 0, 22].map((cx) => `<circle cx="${cx}" cy="-2" r="6"/><circle cx="${cx}" cy="-2" r="3" fill="#fff"/><circle cx="${cx}" cy="-2" r="1.4"/>`).join('')}</g>
    <path d="M-30 12q30 10 60 0" stroke="#1f3f98" stroke-width="2" fill="none"/>
    <path d="M-20 -36C-18 -48 18 -48 20 -36Z" fill="url(#szPot)" stroke="#1f3f98" stroke-width="1.5"/><circle cy="-50" r="4" fill="url(#pmGold)"/>
    <path class="steam st0" d="M70 -48c-5-8 5-12 0-20s5-12 0-20" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0"/></g>`;
}
function piyola(x, y, s = 1, i = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-24 0h48c-2 16-12 26-24 26S-22 16-24 0z" fill="#fbfaf6" stroke="#c9c1b0" stroke-width=".8"/>
    <path d="M-23 3h46" stroke="#1f3f98" stroke-width="3"/><path d="M-12 12l4 4 4-4 4 4 4-4 4 4 4-4" stroke="#1f3f98" stroke-width="1.4" fill="none"/>
    <ellipse rx="24" ry="5" fill="#f3e7cf" stroke="#d4a84a" stroke-width="1"/><ellipse cy="1" rx="20" ry="3.4" fill="#b86a1e"/><path d="M-8 26h16v3h-16z" fill="#1f3f98"/>
    <path class="steam st${i}" d="M0 -6c-5-8 5-12 0-20s5-12 0-20" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0"/></g>`;
}

// ======================================================================
// ROMANTIK — Gullar bog'i
// ======================================================================
function romBack() {
  const r = rnd(31);
  let bokeh = '';
  for (let i = 0; i < 18; i++) bokeh += `<circle class="bk" cx="${f1(r() * 360)}" cy="${f1(r() * 560)}" r="${f1(4 + r() * 12)}" fill="${r() < .5 ? '#ffcf8a' : '#ffb3c4'}" style="animation-delay:${f1(r() * 4)}s"/>`;
  let roses = '', leaves = '';
  const cx = 180, cy = 262, R = 140;
  for (let i = 0; i <= 16; i++) {
    const a = (Math.PI * (1.08 + i * .052)), x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const big = i % 3 === 1;
    leaves += leaf(f1(x), f1(y), 20 + r() * 8, f1(r() * 360), r() < .5 ? '#4f6b3a' : '#6d8a4a');
    roses += rose(f1(x + (r() - .5) * 10), f1(y + (r() - .5) * 12), big ? 17 : 11 + r() * 4, f1(r() * 360));
  }
  for (const [x, y, rr] of [[54, 330, 13], [306, 330, 13], [46, 372, 10], [314, 372, 10]]) { leaves += leaf(x, y, 22, r() * 360, '#4f6b3a'); roses += rose(x, y, rr, r() * 360); }
  return `<svg class="sc-svg wa" viewBox="0 0 360 520" aria-hidden="true">
    <defs>${ROSE_DEFS}
      <filter id="rmBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
      <radialGradient id="rmIn" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#5a3424" stop-opacity=".8"/><stop offset="1" stop-color="#2a150e" stop-opacity="0"/></radialGradient>
    </defs>
    <g filter="url(#rmBlur)" opacity=".55">${bokeh}</g>
    <circle cx="${cx}" cy="${cy}" r="${R - 8}" fill="url(#rmIn)"/>
    <circle class="ringglow" cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffcf7a" stroke-width="12" filter="url(#rmBlur)" opacity=".8"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="url(#pmGold)" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="${R - 6}" fill="none" stroke="#f6d48a" stroke-width=".8" opacity=".7"/>
    <g class="sway">${leaves}${roses}</g>
    ${lantern(70, 150, 0, 34)}${lantern(290, 150, 1, 34)}
  </svg>`;
}
function romFront() {
  const r = rnd(5);
  let c = '', pet = '';
  [[22, 150, 46], [44, 156, 30], [64, 160, 22], [298, 160, 24], [318, 156, 34], [338, 150, 50], [86, 164, 14], [276, 164, 16]].forEach(([x, y, h], i) => { c += candle(x, y, h, 10, i); });
  for (let i = 0; i < 16; i++) pet += `<ellipse cx="${f1(60 + r() * 240)}" cy="${f1(150 + r() * 20)}" rx="${f1(3 + r() * 3)}" ry="${f1(2 + r() * 1.5)}" transform="rotate(${f1(r() * 180)})" fill="${r() < .5 ? '#e98aa0' : '#f5b5c4'}" opacity=".9"/>`;
  return `<svg class="sc-svg front" viewBox="0 0 360 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs><radialGradient id="rmFloor" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#7a4a32" stop-opacity=".9"/><stop offset="1" stop-color="#2a150e" stop-opacity="0"/></radialGradient></defs>
    <rect y="80" width="360" height="100" fill="url(#rmFloor)"/>${pet}${c}
    <g transform="translate(30 176)">${rose(0, 0, 14, 20)}${rose(22, 4, 10, 80)}${leaf(-10, -8, 18, -120, '#4f6b3a')}</g>
    <g transform="translate(330 176)">${rose(0, 0, 14, -20)}${rose(-22, 4, 10, 40)}${leaf(10, -8, 18, -60, '#4f6b3a')}</g>
  </svg>`;
}

// ======================================================================
// ROYAL — Saroy uslubi
// ======================================================================
function royBack() {
  const r = rnd(77);
  let drops = '';
  for (let i = 0; i < 15; i++) { const a = Math.PI * (i / 14), x = 180 - Math.cos(a) * 56, y = 112 + Math.sin(a) * 14; drops += `<path class="crys" style="animation-delay:${f1(r() * 2)}s" d="M${f1(x)} ${f1(y)}l2.4 5-2.4 6-2.4-6z" fill="#f3f7ff" stroke="#c9d6ff" stroke-width=".4"/>`; }
  let arms = '';
  [-48, -24, 0, 24, 48].forEach((dx, i) => { arms += `<path d="M180 108C${180 + dx * .3} 120 ${180 + dx} 112 ${180 + dx} 92" stroke="url(#pmGold)" stroke-width="2.4" fill="none"/>${candle(180 + dx, 92, 10, 4, i)}`; });
  const curtain = `<path d="M30 60Q90 52 132 66C104 150 60 230 52 330C48 400 56 460 34 520H0V60Z" fill="url(#ryVel)"/>
    <path d="M132 66C104 150 60 230 52 330C48 400 56 460 34 520" stroke="#e0b46a" stroke-width="2" fill="none"/>
    <path d="M34 350q18 6 24-4" stroke="url(#pmGold)" stroke-width="4" fill="none"/>
    <g class="tassel"><path d="M58 348v12" stroke="#d9b45a" stroke-width="1.5"/><circle cx="58" cy="362" r="4" fill="url(#pmGold)"/><path d="M52 364h12l3 22h-18z" fill="url(#pmGold)"/><path d="M52 386h15" stroke="#9c6b1e"/></g>`;
  let scal = '';
  for (let i = 0; i < 9; i++) scal += `<path d="M${i * 40} 0v34q20 26 40 0V0z" fill="url(#ryVel2)"/><path d="M${i * 40} 34q20 26 40 0" stroke="#e0b46a" stroke-width="2" fill="none"/><circle cx="${i * 40 + 20}" cy="52" r="3" fill="url(#pmGold)"/>`;
  return `<svg class="sc-svg wa" viewBox="0 0 360 560" aria-hidden="true">
    <defs>
      <linearGradient id="ryVel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a0a16"/><stop offset=".15" stop-color="#a3182c"/><stop offset=".3" stop-color="#6e0d1c"/><stop offset=".48" stop-color="#b8233a"/><stop offset=".62" stop-color="#76101f"/><stop offset=".8" stop-color="#a81b30"/><stop offset="1" stop-color="#4e0812"/></linearGradient>
      <linearGradient id="ryVel2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a0a16"/><stop offset=".6" stop-color="#a3182c"/><stop offset="1" stop-color="#6e0d1c"/></linearGradient>
      <linearGradient id="ryCol" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6420"/><stop offset=".3" stop-color="#f6dc96"/><stop offset=".55" stop-color="#c99a3e"/><stop offset=".8" stop-color="#fff0c2"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
      <radialGradient id="ryHall" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#7a1424"/><stop offset=".6" stop-color="#3e0710"/><stop offset="1" stop-color="#1e0307"/></radialGradient>
    </defs>
    <path d="M26 560V170C26 100 110 66 180 30C250 66 334 100 334 170V560Z" fill="url(#ryHall)"/>
    <path d="M26 560V170C26 100 110 66 180 30C250 66 334 100 334 170V560" fill="none" stroke="url(#pmGold)" stroke-width="7"/>
    <path d="M36 560V174C36 108 114 76 180 42C246 76 324 108 324 174V560" fill="none" stroke="#f3d27a" stroke-width="1.2" stroke-dasharray="2 4"/>
    <g class="curt l">${curtain}</g><g transform="translate(360 0) scale(-1 1)"><g class="curt r">${curtain}</g></g>
    ${[0, 330].map((x) => `<rect x="${x}" y="150" width="30" height="410" fill="url(#ryCol)"/><path d="M${x + 7} 160v400M${x + 15} 160v400M${x + 23} 160v400" stroke="#8a6420" stroke-width="1" opacity=".5"/>
      <path d="M${x - 6} 150h42l-6-14h-30z" fill="url(#ryCol)"/><path d="M${x - 4} 136q8-12 17 0q8-12 17 0" stroke="url(#pmGold)" stroke-width="3" fill="none"/>`).join('')}
    ${scal}
    <g class="chand">
      <path d="M180 0V82" stroke="#c99a3e" stroke-width="1.6"/><circle cx="180" cy="86" r="6" fill="url(#pmGold)"/>
      <circle cx="180" cy="118" r="70" fill="url(#pmLampGlow)" class="cglow2"/>
      ${arms}
      <ellipse cx="180" cy="110" rx="58" ry="14" fill="none" stroke="url(#pmGold)" stroke-width="3"/>
      <path d="M170 110q10 30 20 0" fill="url(#pmGold)"/><path d="M180 128l3 7-3 8-3-8z" fill="#f3f7ff"/>
      ${drops}
    </g>
  </svg>`;
}
function royFront() {
  let c = '';
  [[40, 170, 34], [60, 176, 24], [320, 170, 34], [300, 176, 24]].forEach(([x, y, h], i) => { c += candle(x, y, h, 9, i + 3); });
  return `<svg class="sc-svg front" viewBox="0 0 360 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <linearGradient id="ryCarpet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e0a17"/><stop offset="1" stop-color="#b01f34"/></linearGradient>
      <linearGradient id="ryFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a10" stop-opacity="0"/><stop offset=".4" stop-color="#8a6a3a" stop-opacity=".5"/><stop offset="1" stop-color="#d8bd86"/></linearGradient>
    </defs>
    <rect y="70" width="360" height="120" fill="url(#ryFloor)"/>
    <path d="M150 80H210L290 190H70Z" fill="url(#ryCarpet)"/>
    <path d="M150 80L70 190M210 80L290 190" stroke="url(#pmGold)" stroke-width="4"/>
    <path d="M156 80L80 190M204 80L280 190" stroke="#f3d27a" stroke-width="1" stroke-dasharray="3 3"/>
    ${c}
    <g transform="translate(26 184)"><g class="sway2">${leaf(-8, -6, 22, -120, '#6b7a48')}${leaf(16, -10, 20, -60, '#8a9a5c')}${blossom(0, -4, 16, 10)}${blossom(24, 2, 12, -30)}${bud(36, -14, 5, 40)}</g></g>
  </svg>`;
}

// ======================================================================
// MINIMAL — White Elegance
// ======================================================================
function minBack(d, h) {
  const n = h.names(d), ini = n.map((x) => (x || '?').trim().charAt(0).toUpperCase());
  const wob = (() => { let p = ''; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, rr = 36 + (i % 2 ? 2.4 : -1) + (i % 5 === 0 ? 2 : 0); p += `${i ? 'L' : 'M'}${f1(180 + Math.cos(a) * rr)} ${f1(150 + Math.sin(a) * rr)}`; } return p + 'Z'; })();
  const wleaf = (x, y, l, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0C${l * .3} ${-l * .28} ${l * .75} ${-l * .22} ${l} 0C${l * .75} ${l * .22} ${l * .3} ${l * .28} 0 0Z" fill="#fffefb" stroke="#d9ccb4" stroke-width=".9" filter="url(#mnSh)"/><path d="M2 0H${l * .9}" stroke="#d9ccb4" stroke-width=".7"/></g>`;
  const corner = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k} 1)"><g class="sway">${wleaf(0, 0, 52, -60)}${wleaf(6, -10, 46, -20)}${wleaf(0, 0, 40, -100)}${wleaf(10, 6, 34, 10)}
    ${blossom(22, -30, 13, 10)}${blossom(44, -6, 10, 40)}</g></g>`;
  return `<svg class="sc-svg wa" viewBox="0 0 360 640" aria-hidden="true">
    <defs>
      <filter id="mnSh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="#b8a98c" flood-opacity=".35"/></filter>
      <linearGradient id="mnFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf9f4"/><stop offset="1" stop-color="#f1ece2"/></linearGradient>
      <radialGradient id="mnSeal" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#fbf1dc"/><stop offset=".55" stop-color="#e4cfa6"/><stop offset="1" stop-color="#b8945a"/></radialGradient>
    </defs>
    <path d="M0 0H360V8L180 156L0 8Z" fill="url(#mnFlap)" filter="url(#mnSh)"/>
    <path d="M0 8L180 156L360 8" fill="none" stroke="#d9c49a" stroke-width="1"/>
    <g class="mnseal"><path d="${wob}" fill="url(#mnSeal)" filter="url(#mnSh)"/><circle cx="180" cy="150" r="27" fill="none" stroke="#a8844c" stroke-width="1" opacity=".6"/>
      <text x="180" y="160" text-anchor="middle" font-family="Great Vibes, cursive" font-size="26" fill="#8a6a36">${h.esc(ini.join('&'))}</text>
      <path class="sealshine" d="M154 128l14-6 30 50-14 6z" fill="#fff" opacity="0"/></g>
    ${corner(0, 640, 1)}${corner(360, 640, -1)}
    <g transform="translate(336 220) rotate(150)"><g class="sway2">${wleaf(0, 0, 40, 0)}${wleaf(0, 0, 32, 40)}</g></g>
    <g transform="translate(24 260) rotate(-30)"><g class="sway2">${wleaf(0, 0, 36, 0)}${wleaf(0, 0, 28, 40)}</g></g>
  </svg>`;
}

// ======================================================================
// CINEMATIC — Kino uslubi
// ======================================================================
function cinSide(d) {
  const photos = (d.photos || []).filter((p) => /^data:image\//.test(p)).slice(0, 4);
  const art = (i) => {
    const sky = [['#f6b35a', '#7a3a1a'], ['#f2c27a', '#8a4a22'], ['#e89a4a', '#5a2a12'], ['#f7cf8a', '#9a5a2a']][i % 4];
    return `<svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="cnS${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
      <rect width="100" height="80" fill="url(#cnS${i})"/><circle cx="${30 + i * 12}" cy="50" r="14" fill="#ffe7b0" opacity=".9"/><rect y="60" width="100" height="20" fill="#2a1408"/>
      <g fill="#1a0c05" transform="translate(${46 + (i % 2) * 8} 60)"><circle cx="-6" cy="-30" r="4"/><path d="M-10 -26h8l1 26h-10z"/><circle cx="6" cy="-28" r="3.6"/><path d="M3 -24h6l7 24h-18z"/></g></svg>`;
  };
  const frames = [0, 1, 2, 3].map((i) => `<div class="fr">${photos[i] ? `<img src="${photos[i]}" alt="">` : art(i)}</div>`).join('');
  return `<div class="film"><div class="strip">${frames}${frames}</div></div>
    <svg class="clap" viewBox="0 0 60 50" aria-hidden="true"><g class="cbar"><path d="M4 14L52 4l2 9L6 23z" fill="#f1e6cf"/><path d="M12 12.6l6 8M24 10.2l6 8M36 7.8l6 8M48 5.4l6 8" stroke="#141414" stroke-width="5"/></g>
      <rect x="6" y="22" width="48" height="26" rx="2" fill="#151515" stroke="#d9b45a"/><path d="M6 28h48" stroke="#f1e6cf" stroke-width="2"/><path d="M12 22l6 6M24 22l6 6M36 22l6 6M48 22l6 6" stroke="#f1e6cf" stroke-width="3"/></svg>
    <svg class="reel" viewBox="0 0 100 100" aria-hidden="true"><g class="spin"><circle cx="50" cy="50" r="47" fill="#2a2116" stroke="#c99a3e" stroke-width="3"/>
      ${[0, 72, 144, 216, 288].map((a) => `<circle cx="50" cy="24" r="11" fill="#0d0a07" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="8" fill="#c99a3e"/><circle cx="50" cy="50" r="3" fill="#0d0a07"/></g></svg>
    <div class="beam"></div><div class="grain"></div>`;
}

// ======================================================================
// O'ZBEKONA — Suzani
// ======================================================================
function suzTop() {
  const ros = (x, y, r) => `<g transform="translate(${x} ${y})"><g class="rot"><circle r="${r}" fill="#b7262b"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cy="${-r * .92}" rx="${r * .22}" ry="${r * .32}" fill="#b7262b" transform="rotate(${a})"/>`).join('')}
    <circle r="${r * .72}" fill="#f2e3c6"/><circle r="${r * .56}" fill="#1f3f98"/>${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cy="${-r * .36}" rx="${r * .1}" ry="${r * .16}" fill="#f2e3c6" transform="rotate(${a})"/>`).join('')}<circle r="${r * .18}" fill="#e2a93a"/></g></g>`;
  const tassel = (x, y, k) => `<g transform="translate(${x} ${y})"><g class="tassel t${k}"><path d="M0 0v14" stroke="#d9b45a" stroke-width="1.6"/><circle cy="16" r="5" fill="url(#pmGold)"/>
    <path d="M-5 20h10l5 46h-20z" fill="url(#szTas)"/>${[-6, -3, 0, 3, 6].map((dx) => `<path d="M${dx * .6} 22L${dx * 1.4} 66" stroke="#7d0f15" stroke-width=".7"/>`).join('')}<path d="M-6 26h12" stroke="#d9b45a" stroke-width="2"/></g></g>`;
  return `<svg class="sz-top" viewBox="0 0 360 430" aria-hidden="true">
    <defs>
      <pattern id="szPat" width="60" height="60" patternUnits="userSpaceOnUse">
        <rect width="60" height="60" fill="#f2e3c6"/>
        <circle cx="30" cy="30" r="15" fill="#b7262b"/><circle cx="30" cy="30" r="10.5" fill="#f2e3c6"/><circle cx="30" cy="30" r="7.5" fill="#1f3f98"/><circle cx="30" cy="30" r="3" fill="#e2a93a"/>
        ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="30" cy="13" rx="2.6" ry="4" fill="#b7262b" transform="rotate(${a} 30 30)"/>`).join('')}
        <circle cx="0" cy="0" r="8" fill="#1f3f98"/><circle cx="60" cy="0" r="8" fill="#1f3f98"/><circle cx="0" cy="60" r="8" fill="#1f3f98"/><circle cx="60" cy="60" r="8" fill="#1f3f98"/>
        <circle cx="0" cy="0" r="3" fill="#e2a93a"/><circle cx="60" cy="0" r="3" fill="#e2a93a"/><circle cx="0" cy="60" r="3" fill="#e2a93a"/><circle cx="60" cy="60" r="3" fill="#e2a93a"/>
        <path d="M8 30q8-8 0-16M52 30q-8 8 0 16M30 52q8 0 16-8M30 8q-8 0-16 8" stroke="#2f7d5e" stroke-width="2" fill="none"/>
        <circle cx="10" cy="46" r="2.4" fill="#d6372a"/><circle cx="50" cy="14" r="2.4" fill="#d6372a"/>
      </pattern>
      <linearGradient id="szTas" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a1218"/><stop offset=".5" stop-color="#d42f38"/><stop offset="1" stop-color="#7d0f15"/></linearGradient>
      <linearGradient id="szFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8efdf" stop-opacity="0"/><stop offset="1" stop-color="#f8efdf"/></linearGradient>
      <radialGradient id="szPaper" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f5e8d0"/></radialGradient>
    </defs>
    <rect width="360" height="430" fill="url(#szPat)"/>
    ${ros(34, 34, 20)}${ros(326, 34, 20)}
    <path d="M44 430V178C44 118 110 92 146 62Q166 44 180 22Q194 44 214 62C250 92 316 118 316 178V430Z" fill="url(#szPaper)"/>
    <path d="M44 430V178C44 118 110 92 146 62Q166 44 180 22Q194 44 214 62C250 92 316 118 316 178V430" fill="none" stroke="#7a5418" stroke-width="7"/>
    <path d="M44 430V178C44 118 110 92 146 62Q166 44 180 22Q194 44 214 62C250 92 316 118 316 178V430" fill="none" stroke="url(#pmGold)" stroke-width="5"/>
    <path d="M52 430V180C52 124 116 98 152 68Q170 52 180 34Q190 52 208 68C244 98 308 124 308 180V430" fill="none" stroke="#b7262b" stroke-width="1.2" stroke-dasharray="3 3"/>
    <rect y="360" width="360" height="70" fill="url(#szFade)"/>
    ${tassel(66, 128, 0)}${tassel(294, 128, 1)}
  </svg>`;
}
function suzFront() {
  const pom = (x, y, r, open) => `<g transform="translate(${x} ${y})"><g class="bob">
    <circle r="${r}" fill="url(#szPom)"/><path d="M${-r * .25} ${-r * .92}l-3 ${-r * .3}h${r * .2}l3 ${r * .12}l3 ${-r * .14}h${r * .2}l-3 ${r * .32}z" fill="#8a1218"/>
    <ellipse cx="${-r * .35}" cy="${-r * .35}" rx="${r * .22}" ry="${r * .14}" fill="#fff" opacity=".35"/>
    ${open ? `<ellipse cx="${r * .1}" cy="${r * .15}" rx="${r * .6}" ry="${r * .5}" fill="#f6dccb"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${f1(r * .1 + Math.cos(i * 2.4) * r * (.12 + (i % 4) * .1))}" cy="${f1(r * .15 + Math.sin(i * 2.4) * r * (.1 + (i % 4) * .08))}" r="${f1(r * .09)}" fill="#c3172a"/>`).join('')}` : ''}</g></g>`;
  return `<svg class="sc-svg front" viewBox="0 0 360 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <radialGradient id="szPom" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff6a5a"/><stop offset=".55" stop-color="#c3172a"/><stop offset="1" stop-color="#6e0a14"/></radialGradient>
      <linearGradient id="szPot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e7e3da"/><stop offset=".4" stop-color="#ffffff"/><stop offset="1" stop-color="#cfc8b8"/></linearGradient>
    </defs>
    <ellipse cx="180" cy="176" rx="200" ry="14" fill="#e7d6b8" opacity=".7"/>
    ${leaf(30, 140, 34, -150, '#4f7a3a')}${leaf(70, 150, 30, -40, '#5f8a44')}${leaf(50, 128, 26, -100, '#4f7a3a')}
    ${pom(38, 150, 22, false)}${pom(86, 160, 18, true)}${pom(14, 166, 14, false)}
    ${teapot(292, 150, .85)}${piyola(220, 160, .8, 1)}
  </svg>`;
}

export const SCENES2 = {
  romantik: { back: romBack, front: romFront, inline: true, capMix: true },
  royal: { back: royBack, front: royFront, inline: true, capMix: true },
  minimal: { back: minBack, inline: true },
  kino: { side: cinSide, inline: true, capMix: true, ctaIcon: 'play' },
  suzani: { top: suzTop, front: suzFront, capMix: true, ctaIcon: 'calok' },
};
