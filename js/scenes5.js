// Tug'ilgan kun premium sahnalari: Oltin toj, Pushti ayiqcha, Gamer neon, Atirgul ramka, Bog' kechasi,
// Shahar tunlari, Kosmos, Kino kechasi, Oq-oltin, Disko party
import { rnd, f1, blossom, leaf, candle } from './svgkit.js';
import { rose, ROSE_DEFS } from './scenes2.js';
import { ecoBack, ecoMid } from './scenes4.js';

// ---------- umumiy bo'laklar ----------
const BD_DEFS = `<radialGradient id="blGold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3c8"/><stop offset=".45" stop-color="#e0b04a"/><stop offset="1" stop-color="#8a5a14"/></radialGradient>
  <radialGradient id="blPink" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff0f5"/><stop offset=".45" stop-color="#f7a8c4"/><stop offset="1" stop-color="#c95a86"/></radialGradient>
  <radialGradient id="blPearl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f1e8da"/><stop offset="1" stop-color="#c9b89a"/></radialGradient>
  <linearGradient id="gfGold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c6b1e"/><stop offset=".5" stop-color="#f3d27a"/><stop offset="1" stop-color="#9c6b1e"/></linearGradient>`;
function balloon(x, y, r, fill, i, str = '#c9a45a') {
  return `<g transform="translate(${x} ${y})"><g class="bln" style="animation-delay:${f1(-i * 1.3)}s"><path d="M0 ${f1(r * 1.15)}C-6 ${f1(r * 1.6)} 6 ${f1(r * 2)} 0 ${f1(r * 3)}" stroke="${str}" stroke-width="1" fill="none"/>
    <ellipse rx="${r}" ry="${f1(r * 1.15)}" fill="url(#${fill})"/><path d="M-3 ${f1(r * 1.12)}h6l-3 5z" fill="url(#${fill})"/><ellipse cx="${f1(-r * .35)}" cy="${f1(-r * .45)}" rx="${f1(r * .2)}" ry="${f1(r * .32)}" fill="#fff" opacity=".55"/></g></g>`;
}
function gift(x, y, w, box, rib, bow = rib) {
  const h = w * .8;
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${box}"/><rect x="${-w / 2 - 3}" y="${-h - 8}" width="${w + 6}" height="10" fill="${box}" stroke="rgba(0,0,0,.15)"/>
    <rect x="-4" y="${-h - 8}" width="8" height="${h + 8}" fill="${rib}"/><path d="M0 ${-h - 8}C-16 ${-h - 26} -24 ${-h - 10} -2 ${-h - 8}M0 ${-h - 8}C16 ${-h - 26} 24 ${-h - 10} 2 ${-h - 8}" stroke="${bow}" stroke-width="4" fill="none"/></g>`;
}
function crown(x, y, s, stroke, fill = 'none', glow = false) {
  return `<g transform="translate(${x} ${y}) scale(${s})"${glow ? ' filter="url(#bdGlow)"' : ''}><path d="M-24 10L-28 -14L-12 0L0 -20L12 0L28 -14L24 10Z" fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M-24 14H24" stroke="${stroke}" stroke-width="3"/><circle cx="0" cy="-22" r="2.6" fill="${stroke}"/><circle cx="-28" cy="-16" r="2.2" fill="${stroke}"/><circle cx="28" cy="-16" r="2.2" fill="${stroke}"/></g>`;
}
const star5 = (x, y, r, fill, cls = 'bigstar', d = 0) => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p += `${i ? 'L' : 'M'}${f1(Math.cos(a) * rr)} ${f1(Math.sin(a) * rr)}`; } return `<g transform="translate(${x} ${y})"><path class="${cls}" style="animation-delay:${d}s" d="${p}Z" fill="${fill}"/></g>`; };
const bow = (x, y, s, c1, c2) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-30 -24 -60 -10 -44 8C-34 18 -14 8 0 0Z" fill="${c1}"/><path d="M0 0C30 -24 60 -10 44 8C34 18 14 8 0 0Z" fill="${c1}"/>
  <path d="M0 0C-10 16 -24 36 -34 44M0 0C10 16 24 36 34 44" stroke="${c2}" stroke-width="8" fill="none" stroke-linecap="round"/><circle r="8" fill="${c2}"/></g>`;
const GLOW = `<filter id="bdGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const sparkles = (seed, n, w, h, c = '#fff3c8') => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += star5(f1(r() * w), f1(r() * h), f1(2 + r() * 4), c, 'bigstar', f1(r() * 3)); return s; };

// ======================================================================
// 1) OLTIN TOJ — tort va oltin sharlar
// ======================================================================
function bdGoldBack() {
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${BD_DEFS}${GLOW}
    <radialGradient id="bgG" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#3a2a14"/><stop offset=".6" stop-color="#140e06"/><stop offset="1" stop-color="#080502"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#bgG)"/>${sparkles(5, 26, 360, 640)}
    ${balloon(36, 70, 26, 'blGold', 0)}${balloon(76, 40, 20, 'blGold', 1)}${balloon(18, 150, 18, 'blGold', 2)}${balloon(324, 100, 26, 'blGold', 3)}${balloon(290, 60, 18, 'blGold', 4)}
    ${crown(180, 46, 1, '#f3d27a', 'none', true)}
  </svg>`;
}
function bdCake() {
  let c = '';
  [-30, -15, 0, 15, 30].forEach((x, i) => { c += candle(180 + x, 62, 18, 5, i); });
  return `<svg class="bd-mid" viewBox="0 0 360 190" aria-hidden="true"><defs>${BD_DEFS}
    <linearGradient id="ckCho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3018"/><stop offset="1" stop-color="#2a140a"/></linearGradient></defs>
    <circle class="cglow" cx="180" cy="90" r="90" fill="url(#pmLampGlow)"/>
    <rect x="120" y="62" width="120" height="44" rx="6" fill="url(#ckCho)"/><path d="M120 70q10 12 20 0t20 0 20 0 20 0 20 0 20 0" fill="#7a4a24"/>
    <rect x="104" y="104" width="152" height="50" rx="6" fill="url(#ckCho)"/><path d="M104 112q12 12 24 0t24 0 24 0 24 0 24 0 24 0 8 0" fill="#7a4a24"/>
    <rect x="92" y="152" width="176" height="8" rx="3" fill="url(#gfGold)"/>
    ${[130, 150, 170, 190, 210, 230].map((x) => `<circle cx="${x}" cy="126" r="2.4" fill="#f3d27a"/>`).join('')}
    ${c}
    ${gift(52, 176, 46, '#4a3418', 'url(#gfGold)')}${gift(310, 176, 42, '#4a3418', 'url(#gfGold)')}${gift(84, 180, 26, '#5a4020', 'url(#gfGold)')}
  </svg>`;
}
const bdGoldFront = () => `<svg class="sc-svg front" viewBox="0 0 360 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs>${BD_DEFS}</defs>
  <path class="silk s3" d="M-10 70C60 40 120 90 180 66C240 42 300 90 370 60" stroke="url(#gfGold)" stroke-width="6" fill="none"/>${bow(180, 62, .55, 'url(#gfGold)', '#d9a945')}</svg>`;

// ======================================================================
// 2) PUSHTI AYIQCHA
// ======================================================================
function bdPinkBack() {
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".85"><circle r="22"/><circle cx="24" cy="4" r="18"/><circle cx="-24" cy="6" r="16"/><circle cx="8" cy="-14" r="16"/></g>`;
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${BD_DEFS}
    <linearGradient id="bgP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9d4e2"/><stop offset=".6" stop-color="#fbe3ec"/><stop offset="1" stop-color="#f6c8da"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#bgP)"/>${cloud(40, 30, 1.2)}${cloud(320, 60, 1)}${cloud(300, 600, 1.4)}${cloud(40, 620, 1.3)}
    ${balloon(28, 120, 24, 'blPink', 0, '#d9a5b5')}${balloon(64, 80, 18, 'blPink', 1, '#d9a5b5')}${balloon(330, 170, 22, 'blPink', 2, '#d9a5b5')}
    ${sparkles(9, 14, 360, 600, '#e6b84a')}
    <path d="M70 30C140 10 220 10 290 30" stroke="#e6b84a" stroke-width="1.4" fill="none"/>${bow(300, 32, .45, '#f3c56a', '#d9a945')}
  </svg>`;
}
function bdTeddy() {
  return `<svg class="bd-mid" viewBox="0 0 360 200" aria-hidden="true"><defs>${BD_DEFS}
    <radialGradient id="tdF" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f2c690"/><stop offset=".7" stop-color="#c98a4a"/><stop offset="1" stop-color="#8a5a2a"/></radialGradient></defs>
    ${gift(120, 180, 74, '#f49ab8', '#e6b84a')}
    <g transform="translate(230 110)"><g class="bob">
      <circle cx="-30" cy="-46" r="14" fill="url(#tdF)"/><circle cx="30" cy="-46" r="14" fill="url(#tdF)"/><circle cx="-30" cy="-46" r="7" fill="#e9b07a"/><circle cx="30" cy="-46" r="7" fill="#e9b07a"/>
      <ellipse cx="0" cy="40" rx="42" ry="34" fill="url(#tdF)"/><ellipse cx="0" cy="44" rx="24" ry="20" fill="#f2cfa0"/>
      <circle cx="0" cy="-14" r="40" fill="url(#tdF)"/><ellipse cx="0" cy="0" rx="18" ry="13" fill="#f2cfa0"/><ellipse cx="0" cy="-6" rx="6" ry="4.4" fill="#3a2418"/>
      <path d="M0 -2v6M-6 6q6 5 12 0" stroke="#3a2418" stroke-width="1.6" fill="none"/><circle cx="-15" cy="-22" r="4" fill="#2a1a10"/><circle cx="15" cy="-22" r="4" fill="#2a1a10"/>
      <circle cx="-14" cy="-23" r="1.2" fill="#fff"/><circle cx="16" cy="-23" r="1.2" fill="#fff"/><ellipse cx="-24" cy="-6" rx="5" ry="3" fill="#f49ab8" opacity=".6"/><ellipse cx="24" cy="-6" rx="5" ry="3" fill="#f49ab8" opacity=".6"/>
      <ellipse cx="-40" cy="66" rx="14" ry="10" fill="url(#tdF)"/><ellipse cx="40" cy="66" rx="14" ry="10" fill="url(#tdF)"/>
      ${bow(0, 24, .3, '#f49ab8', '#e98aa8')}</g></g>
  </svg>`;
}
const bdPinkFront = () => `<svg class="sc-svg front" viewBox="0 0 360 80" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${bow(180, 40, .6, '#f7b8cc', '#e98aa8')}</svg>`;

// ======================================================================
// 3) GAMER NEON
// ======================================================================
function bdGameBack() {
  const r = rnd(44);
  let ln = '';
  for (let i = 0; i < 10; i++) { const x = r() * 360, y = r() * 600, l = 20 + r() * 50; ln += `<path class="circ" style="animation-delay:${f1(r() * 3)}s" d="M${f1(x)} ${f1(y)}h${f1(l)}v${f1(r() < .5 ? -16 : 16)}" stroke="${r() < .5 ? '#2fd6ff' : '#b05aff'}" stroke-width="2" fill="none" filter="url(#bdGlow)"/>`; }
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${GLOW}
    <radialGradient id="bgN" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#1e1a6a"/><stop offset=".6" stop-color="#0c0a38"/><stop offset="1" stop-color="#05041a"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#bgN)"/>${ln}
    <g class="neon">${crown(180, 46, 1, '#c96bff', 'none', true)}</g>
    <g transform="translate(296 104) scale(.7)" filter="url(#bdGlow)"><g class="bob"><path d="M-22 6v-10a22 22 0 0 1 44 0v10" stroke="#5a8aff" stroke-width="5" fill="none"/><rect x="-28" y="0" width="14" height="22" rx="6" fill="#2a2a7a" stroke="#c96bff" stroke-width="2"/><rect x="14" y="0" width="14" height="22" rx="6" fill="#2a2a7a" stroke="#c96bff" stroke-width="2"/></g></g>
  </svg>`;
}
function bdPad() {
  return `<svg class="bd-mid" viewBox="0 0 360 170" aria-hidden="true"><defs>${GLOW}
    <linearGradient id="gpB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3aa0"/><stop offset="1" stop-color="#141450"/></linearGradient></defs>
    <ellipse class="ringglow2" cx="180" cy="132" rx="140" ry="22" fill="none" stroke="#b05aff" stroke-width="4" filter="url(#bdGlow)"/>
    <ellipse cx="180" cy="132" rx="120" ry="16" fill="#1a1050" stroke="#2fd6ff" stroke-width="2" filter="url(#bdGlow)"/>
    <g class="bob"><path d="M100 70C100 46 130 40 150 50H210C230 40 260 46 260 70C268 100 266 124 244 126C226 128 220 110 206 104H154C140 110 134 128 116 126C94 124 92 100 100 70Z" fill="url(#gpB)" stroke="#2fd6ff" stroke-width="2.4" filter="url(#bdGlow)"/>
      <path d="M128 66v20M118 76h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <circle cx="228" cy="66" r="5" fill="#ff5aa8"/><circle cx="242" cy="78" r="5" fill="#2fd6ff"/><circle cx="214" cy="78" r="5" fill="#ffd24a"/><circle cx="228" cy="90" r="5" fill="#7aff8a"/>
      <circle cx="160" cy="92" r="8" fill="#141450" stroke="#b05aff" stroke-width="2"/><circle cx="200" cy="92" r="8" fill="#141450" stroke="#b05aff" stroke-width="2"/></g>
  </svg>`;
}

// ======================================================================
// 4) ATIRGUL RAMKA
// ======================================================================
function bdRoseBack() {
  const r = rnd(17);
  let rs = '';
  const pts = [[30, 40, 22], [64, 24, 16], [20, 86, 16], [96, 14, 12], [46, 70, 12], [330, 380, 20], [312, 420, 15], [338, 440, 14], [300, 360, 12], [26, 420, 18], [44, 446, 14], [334, 120, 14], [340, 80, 10]];
  for (const [x, y, s] of pts) rs += leaf(x + 6, y + 6, s * 1.3, f1(r() * 360), '#7a9a5a') + rose(x, y, s, f1(r() * 360));
  return `<svg class="sc-svg wa" viewBox="0 0 360 520" aria-hidden="true"><defs>${ROSE_DEFS}</defs>
    <path d="M44 500V150C44 70 110 40 180 40C250 40 316 70 316 150V500" fill="none" stroke="url(#pmGold)" stroke-width="3"/>
    <path d="M52 500V152C52 78 116 50 180 50C244 50 308 78 308 152V500" fill="none" stroke="#e6c98a" stroke-width="1"/>
    <g class="sway">${rs}</g>
    <g transform="translate(300 40)"><g class="bfly"><g class="wing wl"><path d="M0 0C-12 -18 -26 -14 -22 -2C-20 4 -8 4 0 0Z" fill="#f3a6c0"/><path d="M0 2C-8 6 -14 14 -8 18C-4 20 0 10 0 2Z" fill="#f7c9d6"/></g>
      <g class="wing wr"><path d="M0 0C12 -18 26 -14 22 -2C20 4 8 4 0 0Z" fill="#f3a6c0"/><path d="M0 2C8 6 14 14 8 18C4 20 0 10 0 2Z" fill="#f7c9d6"/></g><path d="M0 -5V12" stroke="#6a4a3a" stroke-width="1.4"/></g></g>
  </svg>`;
}
const bdRoseFront = () => `<svg class="sc-svg front" viewBox="0 0 360 80" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${bow(180, 40, .6, '#f7c0cf', '#e9a0b4')}</svg>`;

// ======================================================================
// 6) SHAHAR TUNLARI — city lounge
// ======================================================================
function bdCityBack() {
  const r = rnd(23);
  let b = '', w = '';
  let x = -10;
  while (x < 370) { const bw = 18 + r() * 30, bh = 120 + r() * 240; b += `<rect x="${f1(x)}" y="${f1(620 - bh)}" width="${f1(bw)}" height="${f1(bh)}" fill="#0c0c16"/>`; for (let k = 0; k < 10; k++) if (r() < .6) w += `<rect class="win" style="animation-delay:${f1(r() * 5)}s" x="${f1(x + 3 + r() * (bw - 8))}" y="${f1(620 - bh + 6 + r() * (bh - 20))}" width="2.4" height="3.4" fill="#ffd27a"/>`; x += bw + 2; }
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${BD_DEFS}${GLOW}
    <linearGradient id="bgC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05050c"/><stop offset=".7" stop-color="#1a1424"/><stop offset="1" stop-color="#3a2a1a"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#bgC)"/><g opacity=".9">${b}</g>${w}${crown(180, 46, 1, '#f3d27a', 'none', true)}</svg>`;
}
function bdCar() {
  return `<svg class="bd-mid" viewBox="0 0 360 150" aria-hidden="true"><defs>${BD_DEFS}
    <linearGradient id="carB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a44"/><stop offset=".4" stop-color="#0c0c12"/><stop offset="1" stop-color="#000"/></linearGradient>
    <linearGradient id="carR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <ellipse cx="160" cy="130" rx="150" ry="10" fill="#000" opacity=".6"/>
    <path d="M20 112C20 96 34 88 60 84L100 60C118 50 190 48 220 58L262 82C290 86 304 96 304 112V122H20Z" fill="url(#carB)"/>
    <path d="M108 64C124 56 186 54 214 62L240 82H96Z" fill="#1e2a3a"/><path d="M160 58V82" stroke="#0c0c12" stroke-width="3"/>
    <path class="carshine" d="M40 96H290" stroke="url(#carR)" stroke-width="2"/>
    <rect x="284" y="96" width="18" height="6" rx="2" fill="#fff8e0"/><circle class="cglow" cx="300" cy="99" r="14" fill="url(#pmLampGlow)"/>
    ${[78, 250].map((x) => `<circle cx="${x}" cy="120" r="17" fill="#0a0a0e"/><circle cx="${x}" cy="120" r="10" fill="#4a4a54"/><circle cx="${x}" cy="120" r="4" fill="#aaa"/>`).join('')}
    ${gift(330, 132, 34, '#f7f1e6', 'url(#gfGold)')}
  </svg>`;
}

// ======================================================================
// 7) KOSMOS — bolalar uchun
// ======================================================================
function bdSpaceBack() {
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#e6e0ff" opacity=".9"><circle r="22"/><circle cx="24" cy="4" r="18"/><circle cx="-24" cy="6" r="16"/><circle cx="8" cy="-14" r="16"/></g>`;
  const r = rnd(8);
  let st = '';
  for (let i = 0; i < 16; i++) st += star5(f1(r() * 360), f1(r() * 560), f1(4 + r() * 7), '#ffd24a', 'bigstar', f1(r() * 3));
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <defs><radialGradient id="bgS" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#2a3a8a"/><stop offset=".6" stop-color="#141c50"/><stop offset="1" stop-color="#0a0e30"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#bgS)"/>${st}${cloud(20, 20, 1.2)}${cloud(340, 60, 1.1)}${cloud(30, 620, 1.5)}${cloud(330, 630, 1.4)}
    <g transform="translate(44 230) rotate(30)"><g class="rocket"><path d="M0 -30C10 -20 12 0 8 14H-8C-12 0 -10 -20 0 -30Z" fill="#f3f1ff"/><circle cy="-8" r="5" fill="#4ab0ff" stroke="#2a3a8a" stroke-width="2"/>
      <path d="M-8 6L-16 18L-8 14ZM8 6L16 18L8 14Z" fill="#e8475a"/><path class="flame" d="M-5 14Q0 34 5 14Z" fill="url(#pmFlame)"/></g></g>
  </svg>`;
}
function bdMoon() {
  return `<svg class="bd-mid" viewBox="0 0 360 190" aria-hidden="true">
    <defs><radialGradient id="moY" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff4c4"/><stop offset=".6" stop-color="#f2d27a"/><stop offset="1" stop-color="#c99a3e"/></radialGradient></defs>
    <circle cx="220" cy="190" r="110" fill="url(#moY)"/><g fill="#d9b25a" opacity=".6"><circle cx="190" cy="130" r="12"/><circle cx="250" cy="150" r="16"/><circle cx="220" cy="110" r="7"/></g>
    <g transform="translate(130 120)"><g class="bob">
      <circle r="22" fill="#f3f1ff" stroke="#c9c4e0" stroke-width="2"/><circle r="15" fill="#2a3a6a"/><ellipse cx="-4" cy="-4" rx="5" ry="3" fill="#8ab8ff" opacity=".7"/>
      <rect x="-18" y="18" width="36" height="34" rx="12" fill="#f3f1ff" stroke="#c9c4e0" stroke-width="2"/><rect x="-8" y="26" width="16" height="10" rx="2" fill="#e8475a"/>
      <path d="M-18 26L-34 12M18 26L32 40" stroke="#f3f1ff" stroke-width="10" stroke-linecap="round"/><path d="M-10 52L-14 66M10 52L16 66" stroke="#f3f1ff" stroke-width="10" stroke-linecap="round"/></g></g>
  </svg>`;
}

// ======================================================================
// 8) KINO KECHASI — afisha chiroqlari
// ======================================================================
function bdCinBack() {
  const curtain = `<path d="M0 0H130C110 40 70 90 60 160C54 200 40 220 0 240Z" fill="url(#ryVel)"/>`;
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${GLOW}
    <linearGradient id="ryVel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a0a16"/><stop offset=".15" stop-color="#a3182c"/><stop offset=".3" stop-color="#6e0d1c"/><stop offset=".48" stop-color="#b8233a"/><stop offset=".62" stop-color="#76101f"/><stop offset=".8" stop-color="#a81b30"/><stop offset="1" stop-color="#4e0812"/></linearGradient>
    <radialGradient id="bgK" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#3a0a10"/><stop offset=".6" stop-color="#1a0408"/><stop offset="1" stop-color="#0a0204"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#bgK)"/><g class="curt">${curtain}</g><g transform="translate(360 0) scale(-1 1)"><g class="curt">${curtain}</g></g>
    ${crown(180, 34, .9, '#f3d27a', 'none', true)}</svg>`;
}
function bdMarquee() {
  let bulbs = '';
  const W = 250, H = 150, x0 = 55, y0 = 0, n = 13, m = 8;
  for (let i = 0; i <= n; i++) { const x = x0 + i * W / n; bulbs += `<circle class="mq" style="animation-delay:${(i % 2) * .5}s" cx="${f1(x)}" cy="${y0}" r="4.4"/><circle class="mq" style="animation-delay:${((i + 1) % 2) * .5}s" cx="${f1(x)}" cy="${y0 + H}" r="4.4"/>`; }
  for (let j = 1; j < m; j++) { const y = y0 + j * H / m; bulbs += `<circle class="mq" style="animation-delay:${(j % 2) * .5}s" cx="${x0}" cy="${f1(y)}" r="4.4"/><circle class="mq" style="animation-delay:${((j + 1) % 2) * .5}s" cx="${x0 + W}" cy="${f1(y)}" r="4.4"/>`; }
  return `<div class="marq"><svg viewBox="0 -10 360 170" preserveAspectRatio="none" aria-hidden="true"><defs>${GLOW}</defs><rect x="55" y="0" width="250" height="150" rx="10" fill="rgba(20,4,8,.75)" stroke="#d9a945" stroke-width="3"/><g fill="#ffe6a0" filter="url(#bdGlow)">${bulbs}</g></svg></div>`;
}
function bdCinMid() {
  return `<svg class="bd-mid" viewBox="0 0 360 170" aria-hidden="true">
    <path d="M150 60H210L270 170H90Z" fill="#a3182c"/><path d="M150 60L90 170M210 60L270 170" stroke="#d9a945" stroke-width="3"/>
    ${[[110, 120], [250, 120], [130, 90], [230, 90]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 30}" width="6" height="30" fill="url(#pmGold)"/><circle cx="${x}" cy="${y - 32}" r="5" fill="url(#pmGold)"/>`).join('')}
    <path d="M110 92Q120 110 130 62M250 92Q240 110 230 62" stroke="#8a0e1c" stroke-width="4" fill="none"/>
    <g transform="translate(40 150)"><path d="M-18 -46H18L14 0H-14Z" fill="#fff"/>${[-12, -4, 4, 12].map((x) => `<path d="M${x - 2} -46h4L${x + 1} 0h-3z" fill="#d42f38"/>`).join('')}
      ${Array.from({ length: 9 }, (_, i) => `<circle cx="${-16 + i * 4}" cy="${-48 - (i % 3) * 4}" r="5" fill="#fff4d0"/>`).join('')}</g>
    <g transform="translate(318 130)"><g class="spin"><circle r="26" fill="#2a2116" stroke="#c99a3e" stroke-width="3"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="-13" r="6" fill="#0d0a07" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#c99a3e"/></g></g>
  </svg>`;
}

// ======================================================================
// 9) OQ-OLTIN — minimal
// ======================================================================
function bdWhiteBack() {
  const gl = (x, y, l, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0C${l * .3} ${-l * .3} ${l * .75} ${-l * .24} ${l} 0C${l * .75} ${l * .24} ${l * .3} ${l * .3} 0 0Z" fill="url(#pmGold)"/></g>`;
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${BD_DEFS}
    <linearGradient id="bgW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfaf4"/><stop offset="1" stop-color="#efe7da"/></linearGradient></defs>
    <rect width="360" height="640" fill="url(#bgW)"/>
    <g fill="none" stroke="#d9c49a" stroke-width=".8" opacity=".6"><path d="M-10 300C60 280 100 330 170 310S280 250 380 280"/></g>
    ${balloon(36, 120, 24, 'blGold', 0)}${balloon(68, 80, 22, 'blPearl', 1, '#c9b89a')}${balloon(24, 190, 18, 'blPearl', 2, '#c9b89a')}
    <g class="sway"><path d="M330 0C320 40 300 70 280 100" stroke="#b8893b" stroke-width="1.6" fill="none"/>${gl(322, 20, 22, 140)}${gl(312, 44, 24, 200)}${gl(300, 66, 22, 150)}${gl(290, 86, 18, 210)}</g>
    <g transform="translate(330 540)"><g class="sway2"><path d="M0 0C-10 30 -30 60 -50 80" stroke="#b8893b" stroke-width="1.6" fill="none"/>${gl(-8, 20, 22, 60)}${gl(-20, 44, 22, 120)}${gl(-34, 64, 20, 70)}</g></g>
  </svg>`;
}
const bdWhiteMid = () => `<svg class="bd-mid" viewBox="0 0 360 120" aria-hidden="true"><defs>${BD_DEFS}</defs><g class="bob">${gift(260, 110, 60, '#fffdf8', 'url(#gfGold)')}</g>
  <path d="M60 100C120 80 180 110 220 96" stroke="url(#gfGold)" stroke-width="3" fill="none"/></svg>`;

// ======================================================================
// 10) DISKO PARTY
// ======================================================================
function bdDiscoBack() {
  const r = rnd(51);
  let rays = '', crowd = '';
  for (let i = 0; i < 9; i++) rays += `<path class="ray" style="animation-delay:${f1(-i * .6)}s" d="M180 70L${f1(-40 + i * 55)} 640L${f1(-10 + i * 55)} 640Z" fill="${['#b05aff', '#2fd6ff', '#ff5aa8'][i % 3]}" opacity=".14"/>`;
  for (let i = 0; i < 16; i++) { const x = i * 24 + r() * 10, h = 40 + r() * 30, up = r() < .4; crowd += `<g transform="translate(${f1(x)} 640)"><circle cy="${f1(-h - 10)}" r="8" fill="#140828"/><path d="M-12 0V${f1(-h)}q12-10 24 0V0Z" fill="#140828"/>${up ? `<path class="arm" d="M8 ${f1(-h + 4)}L18 ${f1(-h - 26)}" stroke="#140828" stroke-width="5" stroke-linecap="round"/>` : ''}</g>`; }
  let tiles = '';
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const a = i / 8 * Math.PI * 2, b = (j / 8 - .5) * Math.PI; tiles += `<rect x="${f1(Math.cos(a) * Math.cos(b) * 22 - 2)}" y="${f1(Math.sin(b) * 22 - 2)}" width="4" height="4" fill="${(i + j) % 3 ? '#e6e0ff' : '#8a7ad8'}"/>`; }
  return `<svg class="sc-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${GLOW}
    <radialGradient id="bgD" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#3a1a7a"/><stop offset=".6" stop-color="#1a0a3e"/><stop offset="1" stop-color="#0a0420"/></radialGradient>
    <radialGradient id="dsB" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#b8b0e0"/><stop offset="1" stop-color="#4a3a8a"/></radialGradient></defs>
    <rect width="360" height="640" fill="url(#bgD)"/>${rays}
    <path d="M30 600C30 300 100 120 180 120C260 120 330 300 330 600" fill="none" stroke="#c96bff" stroke-width="3" filter="url(#bdGlow)" class="neon"/>
    <path d="M180 0V46" stroke="#aaa" stroke-width="1.4"/><g transform="translate(180 70)"><g class="spin"><circle r="24" fill="url(#dsB)"/>${tiles}</g></g>
    <circle class="cglow" cx="180" cy="70" r="40" fill="#e6d8ff" opacity=".25"/>
    ${crowd}</svg>`;
}
function bdPhones() {
  return `<svg class="bd-mid" viewBox="0 0 360 140" aria-hidden="true"><defs>${GLOW}</defs>
    <ellipse cx="180" cy="120" rx="130" ry="14" fill="none" stroke="#2fd6ff" stroke-width="2" filter="url(#bdGlow)" class="ringglow2"/>
    <g class="bob" filter="url(#bdGlow)"><path d="M140 96v-22a40 40 0 0 1 80 0v22" stroke="#d8c8ff" stroke-width="8" fill="none"/>
      <rect x="126" y="80" width="26" height="40" rx="10" fill="#3a2a7a" stroke="#c96bff" stroke-width="3"/><rect x="208" y="80" width="26" height="40" rx="10" fill="#3a2a7a" stroke="#c96bff" stroke-width="3"/></g>
  </svg>`;
}

export const SCENES5 = {
  bdtoj: { back: bdGoldBack, mid: bdCake, front: bdGoldFront, inline: true },
  bdpink: { back: bdPinkBack, mid: bdTeddy, front: bdPinkFront, inline: true },
  bdgamer: { back: bdGameBack, mid: bdPad, inline: true, ctaIcon: 'play' },
  bdrose: { back: bdRoseBack, front: bdRoseFront, inline: true },
  bdbog: { back: ecoBack, mid: ecoMid, inline: true },
  bdcity: { back: bdCityBack, mid: bdCar, inline: true },
  bdspace: { back: bdSpaceBack, mid: bdMoon, inline: true },
  bdkino: { back: bdCinBack, pre: bdMarquee, mid: bdCinMid, inline: true, ctaIcon: 'play' },
  bdwhite: { back: bdWhiteBack, mid: bdWhiteMid, inline: true },
  bddisko: { back: bdDiscoBack, mid: bdPhones, inline: true },
};
