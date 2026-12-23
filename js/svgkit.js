// Premium sahnalar uchun umumiy SVG yordamchilari
// ---------- yordamchilar ----------
export function rnd(seed) { // takrorlanadigan tasodifiy sonlar
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const f1 = (n) => n.toFixed(1);

// Oq gul (olcha/yasmin) — 5 bargli
export function blossom(x, y, r, rot = 0, cls = '') {
  const pet = `M0 0C${f1(-r * .62)} ${f1(-r * .25)} ${f1(-r * .58)} ${f1(-r * .98)} ${f1(-r * .1)} ${f1(-r)}Q0 ${f1(-r * .9)} ${f1(r * .1)} ${f1(-r)}C${f1(r * .58)} ${f1(-r * .98)} ${f1(r * .62)} ${f1(-r * .25)} 0 0Z`;
  let s = `<g class="bl ${cls}" transform="translate(${x} ${y}) rotate(${rot})">`;
  for (let i = 0; i < 5; i++) s += `<path d="${pet}" transform="rotate(${i * 72})" fill="url(#pmPetal)" stroke="#e6d8c2" stroke-width=".5"/>`;
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, l = r * .38; s += `<path d="M0 0L${f1(Math.cos(a) * l)} ${f1(Math.sin(a) * l)}" stroke="#c9a04e" stroke-width=".7"/><circle cx="${f1(Math.cos(a) * l)}" cy="${f1(Math.sin(a) * l)}" r="${f1(r * .05 + .4)}" fill="#d9a93f"/>`; }
  return s + `<circle r="${f1(r * .14)}" fill="#e9cf8a"/></g>`;
}
export const bud = (x, y, r, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${r * .55}" ry="${r}" fill="url(#pmPetal)" stroke="#e1d2b8" stroke-width=".5"/><path d="M0 ${r}c-3-2-4-5-3-8M0 ${r}c3-2 4-5 3-8" stroke="#8b8a55" stroke-width="1.2" fill="none"/></g>`;
export const leaf = (x, y, l, rot, c = '#8d8b58') => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 0C${l * .3} ${-l * .25} ${l * .75} ${-l * .2} ${l} 0C${l * .75} ${l * .2} ${l * .3} ${l * .25} 0 0Z" fill="${c}"/>`;


// Osma oltin chiroq (fonar)
export function lantern(x, y, k = 0, chain = 40) {
  return `<g transform="translate(${x} ${y})"><g class="lamp l${k}">
    <path d="M0 ${-chain}V0" stroke="#7a5418" stroke-width="1.2"/>
    <circle cy="26" r="34" fill="url(#pmLampGlow)" class="lglow"/>
    <path d="M-8 0h16l4 8h-24z" fill="url(#pmGold)"/>
    <path d="M-11 8h22l-3 30h-16z" fill="url(#pmLamp)" stroke="#9c6b1e" stroke-width="1.2"/>
    <path d="M-4 8v30M4 8v30" stroke="#9c6b1e" stroke-width=".8"/>
    <path d="M-9 38h18l-4 7h-10z" fill="url(#pmGold)"/><path d="M0 45v6" stroke="#9c6b1e" stroke-width="1.4"/></g></g>`;
}
// Sham (alangasi miltillaydi)
export function candle(x, y, h = 30, w = 9, i = 0) {
  return `<g transform="translate(${x} ${y})"><circle cy="${-h - 6}" r="${w * 2.2}" fill="url(#pmLampGlow)" class="cglow" style="animation-delay:${(i * .37) % 2}s"/>
    <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="2" fill="url(#pmWax)"/><ellipse cy="${-h}" rx="${w / 2}" ry="1.6" fill="#fff8ea"/>
    <path d="M0 ${-h}v-3" stroke="#3a2a1a" stroke-width=".8"/>
    <path class="flame" style="animation-delay:${(i * .23) % 1}s" d="M0 ${-h - 2}c-2.6-3-2.6-7 0-11c2.6 4 2.6 8 0 11z" fill="url(#pmFlame)"/></g>`;
}
