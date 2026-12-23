// Musiqa: o'zimiz yozgan zamonaviy kuylar va mualliflik huquqidan xoli klassik kuylar Web Audio orqali sintez qilinadi
// (fayl yuklash shart emas). Yoki foydalanuvchi o'z mp3 havolasini beradi.

const N = {};
['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].forEach((n, i) => {
  for (let o = 1; o < 8; o++) N[n + o] = 440 * Math.pow(2, (i - 9 + (o - 4) * 12) / 12);
});
// "E5:1 D5:.5 -:1" => [[freq|null, beats], ...]
const P = (s) => s.trim().split(/\s+/).map((t) => { const [n, d] = t.split(':'); return [n === '-' ? null : N[n], parseFloat(d || '1')]; });
// akkordlar: "D3 F#3 A3|2 ..." -> arpejjo uchun
const C = (s) => s.trim().split(/\s+/).map((t) => { const [ns, d] = t.split('|'); return [ns.split(',').map((x) => N[x]), parseFloat(d)]; });

const SONGS = {
  kanon: { bpm: 72, voice: 'piano',
    chords: C('D3,A3,D4,F#4|2 A2,E3,A3,C#4|2 B2,F#3,B3,D4|2 F#2,C#3,F#3,A3|2 G2,D3,G3,B3|2 D3,A3,D4,F#4|2 G2,D3,G3,B3|2 A2,E3,A3,C#4|2').concat(
      C('D3,A3,D4,F#4|2 A2,E3,A3,C#4|2 B2,F#3,B3,D4|2 F#2,C#3,F#3,A3|2 G2,D3,G3,B3|2 D3,A3,D4,F#4|2 G2,D3,G3,B3|2 A2,E3,A3,C#4|2')),
    mel: P('F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 D5:1 C#5:1 D5:1 F#4:1 A4:1 G4:1 F#4:1 G4:1 E4:1 D4:1 E4:1 A4:1 B4:1 A4:1 G4:1 A4:1') },
  romantik: { bpm: 80, voice: 'piano',
    chords: C('C3,G3,C4,E4|4 A2,E3,A3,C4|4 F2,C3,F3,A3|4 G2,D3,G3,B3|4'),
    mel: P('E5:3 D5:1 C5:4 E5:2 G5:2 A5:3 G5:1 F5:2 E5:2 D5:4') },
  elise: { bpm: 140, voice: 'piano', chords: [],
    mel: P('E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 -:.5 C4:.5 E4:.5 A4:.5 B4:1.5 -:.5 E4:.5 G#4:.5 B4:.5 C5:1.5 -:.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 -:.5 C4:.5 E4:.5 A4:.5 B4:1.5 -:.5 E4:.5 C5:.5 B4:.5 A4:2 -:1'),
    bass: P('-:4 A2:1.5 -:.5 -:1 E2:1.5 -:.5 -:1 A2:1.5 -:.5 -:2 -:4 A2:1.5 -:.5 -:1 E2:1.5 -:.5 -:1 A2:2 -:1') },
  quvonch: { bpm: 110, voice: 'bell',
    chords: C('C3,E3,G3|4 G2,D3,G3|4 C3,E3,G3|4 G2,D3,G3|2 C3,E3,G3|2 C3,E3,G3|4 G2,D3,G3|4 C3,E3,G3|4 G2,D3,G3|2 C3,E3,G3|2'),
    mel: P('E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 E5:1.5 D5:.5 D5:2 E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 D5:1.5 C5:.5 C5:2') },
  tugilgan: { bpm: 100, voice: 'bell',
    chords: C('-|1 C3,E3,G3|3 G2,D3,F3|3 G2,D3,F3|3 C3,E3,G3|3 C3,E3,G3|3 F2,A2,C3|3 C3,E3,G3|2 G2,D3,F3|1 C3,E3,G3|3'),
    mel: P('G4:.75 G4:.25 A4:1 G4:1 C5:1 B4:2 G4:.75 G4:.25 A4:1 G4:1 D5:1 C5:2 G4:.75 G4:.25 G5:1 E5:1 C5:1 B4:1 A4:1 F5:.75 F5:.25 E5:1 C5:1 D5:1 C5:3') },
  alla: { bpm: 84, voice: 'box',
    chords: C('C3,G3,E4|3 C3,G3,E4|3 G2,D3,B3|3 C3,G3,E4|3 G2,D3,F3|3 G2,D3,F3|3 G2,D3,F3|3 C3,G3,E4|3'),
    mel: P('E5:.5 E5:.5 G5:2 E5:.5 E5:.5 G5:2 E5:.5 G5:.5 C6:1 B5:1.5 A5:.5 A5:1 G5:1 D5:.5 E5:.5 F5:1 D5:1 D5:.5 E5:.5 F5:2 D5:.5 F5:.5 B5:.5 A5:.5 G5:1 B5:1 C6:2 -:1') },
};

let ctx = null, master = null, send = null, timer = null, audioEl = null, playing = false;

// =====================================================================
// 2-avlod: zamonaviy, o'zimiz yozgan (original) kuylar — barabanlar, bas, akkordlar, reverb
// =====================================================================
let noiseBuf = null, verb = null;
function noise() {
  if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; return s;
}
function reverb() {
  if (verb && verb.ctx === ctx) return verb.node;
  const len = ctx.sampleRate * 2.6, buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
  const cv = ctx.createConvolver(); cv.buffer = buf; const g = ctx.createGain(); g.gain.value = 0.32; cv.connect(g); g.connect(ctx.destination);
  verb = { ctx, node: cv }; return cv;
}
const out = (node, wet = 0.4) => { node.connect(master); if (wet > 0) { if (!send) { send = ctx.createGain(); send.connect(reverb()); } const w = ctx.createGain(); w.gain.value = wet; node.connect(w); w.connect(send); } };
function env(g, t, a, peak, rel) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + rel); }

const INST = {
  epiano(f, t, d, v) { // FM elektro-pianino
    const c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
    c.frequency.value = f; m.frequency.value = f; mg.gain.setValueAtTime(f * 1.4, t); mg.gain.exponentialRampToValueAtTime(f * .08, t + .5);
    m.connect(mg); mg.connect(c.frequency); c.connect(g); out(g, .45);
    const rel = Math.max(d, 1.4); env(g, t, .006, v, rel); c.start(t); m.start(t); c.stop(t + rel + .1); m.stop(t + rel + .1);
  },
  pad(f, t, d, v) { // iliq yumshoq fon
    const g = ctx.createGain(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; lp.Q.value = .4;
    [-7, 7, 0].forEach((cents, i) => { const o = ctx.createOscillator(); o.type = i === 2 ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = cents; o.connect(lp); o.start(t); o.stop(t + d + 1.6); });
    lp.connect(g); out(g, .6);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + Math.min(.6, d * .4)); g.gain.setValueAtTime(v, t + d); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 1.4);
  },
  pluck(f, t, d, v) { // rubob/dutorga o'xshash chertma
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 2.003; lp.type = 'lowpass'; lp.Q.value = 3;
    lp.frequency.setValueAtTime(4200, t); lp.frequency.exponentialRampToValueAtTime(500, t + .25);
    const g2 = ctx.createGain(); g2.gain.value = .3; o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); out(g, .35);
    env(g, t, .003, v, .55); o.start(t); o2.start(t); o.stop(t + .7); o2.stop(t + .7);
  },
  bell(f, t, d, v) { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain(); o.frequency.value = f; o2.frequency.value = f * 3.01; g2.gain.value = .25; o.connect(g); o2.connect(g2); g2.connect(g); out(g, .5); env(g, t, .004, v, Math.max(d, 1.2)); o.start(t); o2.start(t); o.stop(t + 1.6); o2.stop(t + 1.6); },
  bass(f, t, d, v) { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain(); o.frequency.value = f; o2.type = 'triangle'; o2.frequency.value = f * 2; g2.gain.value = .2; o.connect(g); o2.connect(g2); g2.connect(g); out(g, 0); const r = Math.min(d, 1.2); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.setValueAtTime(v, t + r * .7); g.gain.exponentialRampToValueAtTime(0.0001, t + r); o.start(t); o2.start(t); o.stop(t + r + .05); o2.stop(t + r + .05); },
  synthbass(f, t, d, v) { const o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(220, t + .2); o.connect(lp); lp.connect(g); out(g, 0); env(g, t, .005, v, Math.min(d, .35)); o.start(t); o.stop(t + .45); },
};
const DRUM = {
  kick(t, v = 1) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .14); o.connect(g); out(g, 0); env(g, t, .002, .9 * v, .32); o.start(t); o.stop(t + .4); },
  snare(t, v = 1) { const n = noise(), hp = ctx.createBiquadFilter(), g = ctx.createGain(); hp.type = 'highpass'; hp.frequency.value = 1400; n.connect(hp); hp.connect(g); out(g, .25); env(g, t, .002, .32 * v, .17); n.start(t); n.stop(t + .25);
    const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'triangle'; o.frequency.value = 190; o.connect(og); out(og, 0); env(og, t, .002, .25 * v, .08); o.start(t); o.stop(t + .12); },
  clap(t, v = 1) { [0, .012, .024].forEach((dt) => { const n = noise(), bp = ctx.createBiquadFilter(), g = ctx.createGain(); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = .8; n.connect(bp); bp.connect(g); out(g, .3); env(g, t + dt, .001, .3 * v, dt === .024 ? .16 : .03); n.start(t + dt); n.stop(t + dt + .2); }); },
  hat(t, v = 1) { const n = noise(), hp = ctx.createBiquadFilter(), g = ctx.createGain(); hp.type = 'highpass'; hp.frequency.value = 7500; n.connect(hp); hp.connect(g); out(g, .1); env(g, t, .001, .11 * v, .045); n.start(t); n.stop(t + .08); },
  dum(t, v = 1) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(62, t + .2); o.connect(g); out(g, .3); env(g, t, .002, .8 * v, .38); o.start(t); o.stop(t + .45); },
  tak(t, v = 1) { const n = noise(), bp = ctx.createBiquadFilter(), g = ctx.createGain(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 1.4; n.connect(bp); bp.connect(g); out(g, .35); env(g, t, .001, .38 * v, .07); n.start(t); n.stop(t + .1); },
};
// "x" — zarba, "o" — sekin zarba, "." — sukut; 16 qadam = 1 takt
function drums(pat, t0, b, bars, from = 0) {
  for (const [k, p] of Object.entries(pat)) for (let bar = from; bar < bars; bar++) for (let i = 0; i < 16; i++) {
    const ch = p[i % p.length]; if (ch === 'x' || ch === 'o') DRUM[k](t0 + (bar * 4 + i / 4) * b, ch === 'o' ? .5 : 1);
  }
}
const CH = (s) => s.trim().split(/\s+/).map((c) => c.split(',').map((x) => N[x]));
function seq(inst, notes, t0, b, v) { let t = t0; for (const [f, d] of notes) { if (f) INST[inst](f, t, d * b, v); t += d * b; } return t - t0; }
function arp(inst, chords, t0, b, v, order = [0, 1, 2, 3, 2, 1, 2, 3], step = .5) {
  chords.forEach((ch, bar) => { for (let i = 0; i < 4 / step; i++) { const f = ch[order[i % order.length] % ch.length]; if (f) INST[inst](f, t0 + (bar * 4 + i * step) * b, step * b, v); } });
}
function padAll(chords, t0, b, v) { chords.forEach((ch, bar) => ch.forEach((f) => INST.pad(f, t0 + bar * 4 * b, 4 * b, v))); }
function roots(inst, chords, t0, b, v, rhythm = [[0, 2], [2, 2]], oct = .25) {
  chords.forEach((ch, bar) => rhythm.forEach(([at, d]) => INST[inst](ch[0] * oct, t0 + (bar * 4 + at) * b, d * b, v)));
}

const SONGS2 = {
  sevgi: { bpm: 72, render(t0, b) { // Sevgi baladasi — pop ballada
    const c = CH('C4,E4,G4,C5 G3,B3,D4,G4 A3,C4,E4,A4 F3,A3,C4,F4 C4,E4,G4,C5 G3,B3,D4,G4 A3,C4,E4,A4 F3,A3,C4,F4');
    padAll(c.map((x) => x.slice(0, 3).map((f) => f / 2)), t0, b, .035); arp('epiano', c, t0, b, .05); roots('bass', c, t0, b, .16);
    seq('epiano', P('E5:1.5 D5:.5 C5:1 G4:1 D5:1.5 C5:.5 B4:1 G4:1 C5:1 E5:1 A5:1.5 G5:.5 F5:1 E5:1 C5:2 E5:1.5 G5:.5 G5:1 E5:1 D5:1.5 E5:.5 D5:1 B4:1 C5:1 D5:1 E5:1 A4:1 A4:1 C5:1 C5:2'), t0, b, .14);
    drums({ kick: 'x.......x.o.....', snare: '....o.......o...', hat: '..o...o...o...o.' }, t0, b, 8, 2); return 32; } },
  lofi: { bpm: 80, render(t0, b) { // Kechki lo-fi
    const c = CH('F3,A3,C4,E4 E3,G3,B3,D4 D3,F3,A3,C4 C3,E3,G3,B3 F3,A3,C4,E4 E3,G3,B3,D4 D3,F3,A3,C4 C3,E3,G3,B3');
    c.forEach((ch, bar) => [[0, 1.5], [1.75, 2.25]].forEach(([at, d]) => ch.forEach((f) => INST.epiano(f, t0 + (bar * 4 + at) * b, d * b, .045))));
    roots('bass', c, t0, b, .17, [[0, 1.5], [2.5, 1.5]]);
    seq('bell', P('A4:1 C5:1 E5:2 D5:1 B4:1 G4:2 F4:1 A4:1 C5:1 D5:1 E5:3 -:1 A4:1 C5:1 E5:1 G5:1 D5:2 B4:2 A4:1 F4:1 A4:1 C5:1 B4:2 C5:2'), t0, b, .09);
    drums({ kick: 'x.....x...x.....', snare: '....x.......x...', hat: 'o.o.o.o.o.o.o.oo' }, t0, b, 8); return 32; } },
  sharqona: { bpm: 104, render(t0, b) { // Sharqona bazm — doira va rubob uslubida
    for (let bar = 0; bar < 8; bar++) { INST.pad(N.D3, t0 + bar * 4 * b, 4 * b, .03); INST.pad(N.A3, t0 + bar * 4 * b, 4 * b, .02); INST.bass(N.D2, t0 + bar * 4 * b, 1.5 * b, .18); INST.bass(N.A2 / 2, t0 + (bar * 4 + 2) * b, 1.5 * b, .14); }
    seq('pluck', P('D5:.5 D#5:.5 F#5:1 G5:.5 F#5:.5 D#5:1 D5:.5 D#5:.5 D5:.5 C5:.5 D5:2 A4:.5 A#4:.5 C5:.5 D5:.5 D#5:1 D5:1 C5:.5 A#4:.5 A4:1 G4:.5 F#4:.5 G4:1 G5:.5 A5:.5 A#5:1 A5:.5 G5:.5 F#5:1 G5:.5 F#5:.5 D#5:.5 F#5:.5 D5:2 D#5:.5 F#5:.5 G5:.5 A5:.5 A#5:.5 A5:.5 G5:.5 F#5:.5 D#5:1 D5:3'), t0, b, .2);
    drums({ dum: 'x.....x...x.....', tak: '...x..o.x....xox', hat: '.o.o.o.o.o.o.o.o' }, t0, b, 8); return 32; } },
  bayram: { bpm: 120, render(t0, b) { // Bayram raqsi
    const c = CH('A3,C4,E4 F3,A3,C4 C4,E4,G4 G3,B3,D4 A3,C4,E4 F3,A3,C4 C4,E4,G4 G3,B3,D4');
    c.forEach((ch, bar) => [0, .75, 1.5, 2.5, 3.25].forEach((at) => ch.forEach((f) => INST.pluck(f, t0 + (bar * 4 + at) * b, .5 * b, .045))));
    roots('synthbass', c, t0, b, .22, [[.5, .5], [1.5, .5], [2.5, .5], [3.5, .5]], .5);
    seq('bell', P('A4:.5 C5:.5 E5:.5 A5:1 G5:.5 E5:1 F5:.5 E5:.5 C5:.5 A4:1 C5:.5 F5:1 E5:.5 G5:.5 E5:.5 C5:1 D5:.5 E5:1 D5:.5 B4:.5 G4:.5 B4:.5 D5:2 A5:.5 G5:.5 E5:.5 G5:.5 A5:1 E5:1 F5:.5 G5:.5 A5:.5 G5:.5 F5:1 C5:1 E5:.5 D5:.5 C5:.5 D5:.5 E5:1 G5:1 D5:1 B4:1 G4:2'), t0, b, .12);
    drums({ kick: 'x...x...x...x...', clap: '....x.......x...', hat: '..x...x...x...x.' }, t0, b, 8); return 32; } },
  oltin: { bpm: 66, render(t0, b) { // Oltin lahza — kino uslubi
    const c = CH('A2,E3,A3,C4 F2,C3,F3,A3 C3,G3,C4,E4 G2,D3,G3,B3 A2,E3,A3,C4 F2,C3,F3,A3 C3,G3,C4,E4 G2,D3,G3,B3');
    padAll(c, t0, b, .03); arp('epiano', c.map((x) => x.map((f) => f * 2)), t0, b, .03, [0, 2, 1, 3], 1); roots('bass', c, t0, b, .14, [[0, 4]], .5);
    seq('epiano', P('E5:3 A5:1 G5:2 F5:2 E5:3 C5:1 D5:4 E5:2 A5:2 C6:2 B5:1 A5:1 G5:2 E5:2 D5:2 B4:2'), t0, b, .13);
    drums({ kick: 'x...............' }, t0, b, 8, 4); return 32; } },
  quvnoq: { bpm: 124, render(t0, b) { // Quvnoq bolalik
    const c = CH('C3,E3,G3 F3,A3,C4 G3,B3,D4 C3,E3,G3 C3,E3,G3 F3,A3,C4 G3,B3,D4 C3,E3,G3');
    c.forEach((ch, bar) => { INST.bass(ch[0] / 2, t0 + bar * 4 * b, b, .17); INST.bass(ch[2] / 2, t0 + (bar * 4 + 1) * b, b, .13); INST.bass(ch[0] / 2, t0 + (bar * 4 + 2) * b, b, .17); INST.bass(ch[2] / 2, t0 + (bar * 4 + 3) * b, b, .13); });
    arp('pluck', c.map((x) => x.map((f) => f * 2)), t0, b, .035, [0, 1, 2, 1], 1);
    seq('bell', P('C5:.5 E5:.5 G5:.5 E5:.5 C6:1 G5:1 A5:.5 G5:.5 F5:.5 E5:.5 F5:1 A5:1 G5:.5 F5:.5 E5:.5 D5:.5 B4:1 D5:1 C5:1 E5:1 C5:2 E5:.5 G5:.5 C6:.5 G5:.5 E5:1 C5:1 F5:.5 A5:.5 C6:.5 A5:.5 F5:2 D5:.5 E5:.5 F5:.5 G5:.5 A5:.5 B5:.5 C6:1 C6:2 -:2'), t0, b, .13);
    drums({ kick: 'x.......x.......', snare: '....o.......o...', hat: 'o.o.o.o.o.o.o.o.' }, t0, b, 8); return 32; } },
};


function ensureCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.55;
    // yengil aks-sado
    const delay = ctx.createDelay(); delay.delayTime.value = 0.28;
    const fb = ctx.createGain(); fb.gain.value = 0.25;
    const wet = ctx.createGain(); wet.gain.value = 0.3;
    master.connect(ctx.destination); master.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function note(freq, t, dur, vol, voice) {
  if (!freq) return;
  const g = ctx.createGain();
  const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
  o1.type = voice === 'bell' ? 'sine' : 'triangle';
  o2.type = 'sine';
  o1.frequency.value = freq; o2.frequency.value = freq * (voice === 'bell' ? 3.01 : voice === 'box' ? 4 : 2);
  const g2 = ctx.createGain(); g2.gain.value = voice === 'piano' ? 0.18 : 0.12;
  o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
  const rel = voice === 'piano' ? Math.max(dur, 1.2) : Math.max(dur, 1.6);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + rel);
  o1.start(t); o2.start(t); o1.stop(t + rel + 0.05); o2.stop(t + rel + 0.05);
}

function scheduleSong(song, t0) {
  const b = 60 / song.bpm;
  let t = t0, len = 0;
  for (const [f, d] of song.mel) { note(f, t, d * b, 0.22, song.voice); t += d * b; }
  len = t - t0;
  t = t0;
  for (const [fs, d] of song.chords) {
    const step = (d * b) / Math.max(fs.length, 1);
    fs.forEach((f, i) => note(f, t + i * Math.min(step, b / 2), d * b, 0.07, 'piano'));
    t += d * b;
  }
  len = Math.max(len, t - t0);
  if (song.bass) { t = t0; for (const [f, d] of song.bass) { note(f, t, d * b, 0.1, 'piano'); t += d * b; } }
  return len + b;
}

export function play(id, url) {
  stop();
  playing = true;
  if (url) {
    audioEl = new Audio(url); audioEl.loop = true; audioEl.volume = 0.8;
    audioEl.play().catch(() => {});
    return;
  }
  const song2 = SONGS2[id];
  const song = SONGS[id];
  if (!song && !song2) return;
  ensureCtx();
  let next = ctx.currentTime + 0.1;
  const loop = () => {
    if (!playing) return;
    const len = song2 ? song2.render(next, 60 / song2.bpm) * (60 / song2.bpm) : scheduleSong(song, next);
    next += len;
    timer = setTimeout(loop, Math.max(200, (next - ctx.currentTime - 1.5) * 1000));
  };
  loop();
}

export function stop() {
  playing = false;
  clearTimeout(timer); timer = null;
  if (audioEl) { audioEl.pause(); audioEl = null; }
  if (master) {
    const old = master; old.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    master = ctx.createGain(); master.gain.value = 0.55;
    // yangi master zanjiri
    const delay = ctx.createDelay(); delay.delayTime.value = 0.28;
    const fb = ctx.createGain(); fb.gain.value = 0.25; const wet = ctx.createGain(); wet.gain.value = 0.3;
    master.connect(ctx.destination); master.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(ctx.destination);
    setTimeout(() => old.disconnect(), 400);
  }
  if (send) { const os = send; os.gain.setTargetAtTime(0, ctx.currentTime, 0.05); send = null; setTimeout(() => os.disconnect(), 400); }
}
export const isPlaying = () => playing;

// Sinov uchun: kuyni oflayn yozib olish (WAV yaratish uchun)
export async function renderOffline(id, seconds = 30, rate = 44100) {
  const song2 = SONGS2[id]; if (!song2) return null;
  const saved = { ctx, master, send, verb };
  ctx = new OfflineAudioContext(2, rate * seconds, rate); verb = null; send = null;
  master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
  const b = 60 / song2.bpm; let t = 0.05;
  while (t < seconds) t += song2.render(t, b) * b;
  const buf = await ctx.startRendering();
  ({ ctx, master, send, verb } = saved);
  return buf;
}
