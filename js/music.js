// Musiqa: mualliflik huquqidan xoli klassik kuylar Web Audio orqali sintez qilinadi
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

let ctx = null, master = null, timer = null, audioEl = null, playing = false;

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
  const song = SONGS[id];
  if (!song) return;
  ensureCtx();
  let next = ctx.currentTime + 0.1;
  const loop = () => {
    if (!playing) return;
    const len = scheduleSong(song, next);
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
}
export const isPlaying = () => playing;
