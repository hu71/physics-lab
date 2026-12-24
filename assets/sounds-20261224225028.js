// 効果音（電子音）。5種類の音色から、設定の「音」で選ぶ。画面や保存にはさわらない
// 音は、はじめて使うときに1回だけ計算して作り（renderSound）、あとは作った音を鳴らすだけ。覚えておくのは、選んでいる種類の音だけ
// 鳴り方（SOUNDS）は5種類で共通で、音色（SOUND_STYLES）だけがちがう。出す音（play）と攻撃の音（attack）は分野ごとにちがう（FIELDS）
var note = (e) => 440 * 2 ** ((e - 69) / 12);
function synthKit(ctx, dest, room) {
  let rate = ctx.sampleRate,
    out = ctx.createGain(),
    wave = ctx.createBuffer(1, rate * 2, rate),
    raw = wave.getChannelData(0);
  for (let i = 0; i < raw.length; i++) raw[i] = Math.random() * 2 - 1;
  out.connect(dest);
  if (room.wet) {
    let c = ctx.createConvolver(), w = ctx.createGain(), b = ctx.createBuffer(2, Math.ceil(rate * room.size), rate);
    for (let k = 0; k < 2; k++) {
      let x = b.getChannelData(k), low = 0;
      for (let i = 0; i < x.length; i++) { let p = i / x.length; low += (Math.random() * 2 - 1 - low) * (room.bright * (1 - 0.7 * p)); x[i] = low * Math.exp(-6 * p) * Math.min(1, i / 300); }
    }
    c.buffer = b; w.gain.value = room.wet; out.connect(c); c.connect(w); w.connect(dest);
  }
  if (room.echo) {
    let d = ctx.createDelay(1), f = ctx.createGain(), p = ctx.createStereoPanner();
    d.delayTime.value = room.echo; f.gain.value = 0.3; p.pan.value = 0.5;
    out.connect(d); d.connect(f); f.connect(d); f.connect(p); p.connect(dest);
  }
  let env = (t, d, v, a, pan) => {
      let g = ctx.createGain(), p = ctx.createStereoPanner();
      g.gain.setValueAtTime(1e-4, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(1e-4, t + Math.max(a + 0.01, d));
      p.pan.value = pan; g.connect(p); p.connect(out); return g;
    },
    // w 波形／f→f2 音の高さ（bend 秒で）／det 重ねる数とずれ／lp→lp2 こもり具合／fm [比, 深さ, 減り方]
    osc = (t, d, { w = `sine`, f, f2, bend = d, v = 0.3, a = 0.003, pan = 0, det = 0, voices = det ? 2 : 1, lp, lp2, q = 1, fm, hold }) => {
      if (Math.max(f, f2 ?? 0) > rate * 0.45) return; // 高すぎて鳴らせない音は作らない
      let g = env(t, d, v / Math.sqrt(voices), a, pan), head = g;
      if (hold) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(1e-4, t); g.gain.exponentialRampToValueAtTime(v / Math.sqrt(voices), t + a); g.gain.setValueAtTime(v / Math.sqrt(voices), t + d * hold); g.gain.exponentialRampToValueAtTime(1e-4, t + d); }
      if (lp) { let b = ctx.createBiquadFilter(); b.type = `lowpass`; b.Q.value = q; b.frequency.setValueAtTime(lp, t); lp2 && b.frequency.exponentialRampToValueAtTime(lp2, t + d); b.connect(head); head = b; }
      for (let i = 0; i < voices; i++) {
        let o = ctx.createOscillator();
        o.type = w; o.detune.value = voices > 1 ? -det + (2 * det * i) / (voices - 1) : 0; o.frequency.setValueAtTime(f, t);
        f2 && o.frequency.exponentialRampToValueAtTime(f2, t + bend);
        if (fm) { let m = ctx.createOscillator(), k = ctx.createGain(); m.frequency.value = f * fm[0]; f2 && (m.frequency.setValueAtTime(f * fm[0], t), m.frequency.exponentialRampToValueAtTime(f2 * fm[0], t + bend)); k.gain.setValueAtTime(f * fm[1], t); k.gain.exponentialRampToValueAtTime(Math.max(0.01, f * 0.01), t + d * fm[2]); m.connect(k); k.connect(o.frequency); m.start(t); m.stop(t + d + 0.02); }
        o.connect(head); o.start(t); o.stop(t + d + 0.02);
      }
    },
    noise = (t, d, { type = `bandpass`, f, f2, q = 1, v = 0.2, a = 0.002, pan = 0 }) => {
      let s = ctx.createBufferSource(), b = ctx.createBiquadFilter();
      s.buffer = wave; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); f2 && b.frequency.exponentialRampToValueAtTime(f2, t + d);
      s.connect(b); b.connect(env(t, d, v, a, pan)); s.start(t, Math.random()); s.stop(t + d + 0.02);
    };
  return { osc, noise };
}
// 案ごとの音色。n 1音／c 和音／b 衝撃／u ため／k クリック／s すべる音。root と scale で調を決める
export var DEFAULT_SOUND_STYLE = `crystal`;
export var SOUND_STYLES = {
  crystal: { name: `クリスタル`, about: `透明なガラスの鈴。上品で、広い残響`, root: 72, scale: [0, 2, 4, 7, 9], room: { wet: 0.55, size: 2, bright: 0.8 }, make: (k) => ({
    n: (t, m, d, v, p) => (k.osc(t, d * 1.5, { f: note(m), v, pan: p, fm: [3.5, 1.1, 0.25] }), k.osc(t, d, { f: note(m + 12), v: v * 0.3, pan: -p })),
    c: (t, ms, d, v) => ms.forEach((m, i) => (k.osc(t + i * 0.018, d * 1.3, { f: note(m), v: v * 0.7, pan: (i % 3 - 1) * 0.5, fm: [2, 0.7, 0.3] }), k.osc(t, d, { w: `triangle`, f: note(m - 12), v: v * 0.3, a: 0.03, det: 5 }))),
    b: (t, v, d) => (k.osc(t, d, { f: 170, f2: 52, bend: 0.08, v }), k.osc(t, d * 1.2, { f: 1320, v: v * 0.14, fm: [2.76, 1.6, 0.2] })),
    u: (t, d, v) => (k.noise(t, d, { f: 900, f2: 9000, q: 3, v: v * 0.5, a: d * 0.9 }), k.osc(t, d, { f: 260, f2: 1046, v: v * 0.6, a: d * 0.9, det: 6 })),
    k: (t, v) => k.osc(t, 0.05, { f: 2400, v, fm: [1.5, 0.6, 0.3] }),
    s: (t, d, a, b, v, p) => k.osc(t, d, { f: note(a), f2: note(b), bend: d * 0.6, v, pan: p, fm: [2, 0.5, 0.5] }) }) },
  wave: { name: `シンセウェーブ`, about: `厚く広がるシンセと太いキック。はなやか`, root: 69, scale: [0, 3, 5, 7, 10], room: { wet: 0.25, size: 1.4, bright: 0.6, echo: 0.14 }, make: (k) => ({
    n: (t, m, d, v, p) => k.osc(t, d, { w: `sawtooth`, f: note(m), v: v * 0.8, det: 12, voices: 3, lp: 7000, lp2: 700, q: 2, pan: p }),
    c: (t, ms, d, v) => ms.forEach((m, i) => k.osc(t, d, { w: `sawtooth`, f: note(m - 12), v: v * 0.6, det: 18, voices: 5, lp: 6500, lp2: 900, pan: (i % 3 - 1) * 0.6, a: 0.006, hold: 0.25 })),
    b: (t, v, d) => (k.osc(t, d, { f: 210, f2: 46, bend: 0.07, v }), k.noise(t, 0.06, { type: `highpass`, f: 3500, v: v * 0.3 }), k.noise(t, d * 0.5, { f: 1800, f2: 600, v: v * 0.22 })),
    u: (t, d, v) => (k.osc(t, d, { w: `sawtooth`, f: 110, f2: 880, v: v * 0.7, a: d * 0.9, det: 16, voices: 4, lp: 400, lp2: 8000 }), k.noise(t, d, { f: 500, f2: 8000, q: 1.5, v: v * 0.4, a: d * 0.9 })),
    k: (t, v) => k.osc(t, 0.06, { w: `sawtooth`, f: 880, f2: 660, v, lp: 5000, lp2: 800 }),
    s: (t, d, a, b, v, p) => k.osc(t, d, { w: `sawtooth`, f: note(a), f2: note(b), bend: d * 0.7, v: v * 0.8, det: 10, voices: 3, lp: 5000, lp2: 1500, pan: p }) }) },
  retro: { name: `レトロゲーム`, about: `ピコピコした8ビット風。軽快で歯切れがよい`, root: 72, scale: [0, 4, 7, 9, 11], room: { wet: 0 }, make: (k) => ({
    n: (t, m, d, v, p) => k.osc(t, Math.min(d, 0.5), { w: `square`, f: note(m), v: v * 0.7, lp: 9000, pan: p * 0.5, hold: 0.3 }),
    c: (t, ms, d, v) => { for (let i = 0; i * 0.03 < d * 0.8; i++) k.osc(t + i * 0.03, 0.04, { w: `square`, f: note(ms[i % ms.length]), v: v * 0.9 * (1 - (i * 0.03) / d), lp: 9000, hold: 0.6 }); k.osc(t, d, { w: `triangle`, f: note(ms[0] - 24), v: v * 0.9, hold: 0.4 }); },
    b: (t, v, d) => (k.osc(t, d * 0.6, { w: `triangle`, f: 330, f2: 45, v, hold: 0.2 }), k.noise(t, d * 0.6, { type: `lowpass`, f: 6000, f2: 500, v: v * 0.6 })),
    u: (t, d, v) => { let n = Math.round(d / 0.035); for (let i = 0; i < n; i++) k.osc(t + i * 0.035, 0.034, { w: `square`, f: note(48 + (i * 30) / n), v: v * (0.3 + (0.5 * i) / n), lp: 8000, hold: 0.7 }); },
    k: (t, v) => k.osc(t, 0.045, { w: `square`, f: 1046, f2: 1568, v, lp: 8000 }),
    s: (t, d, a, b, v, p) => k.osc(t, d, { w: `square`, f: note(a), f2: note(b), v: v * 0.7, lp: 8000, pan: p * 0.5, hold: 0.5 }) }) },
  pop: { name: `ぷるんポップ`, about: `丸くてはずむ、泡や木琴のような音。やさしい`, root: 72, scale: [0, 2, 4, 7, 9], room: { wet: 0.14, size: 0.7, bright: 0.5 }, make: (k) => ({
    n: (t, m, d, v, p) => (k.osc(t, Math.min(d, 0.45), { f: note(m) * 0.8, f2: note(m), bend: 0.025, v, pan: p }), k.osc(t, 0.07, { f: note(m + 24), v: v * 0.25, pan: p })),
    c: (t, ms, d, v) => ms.forEach((m, i) => (k.osc(t + i * 0.03, d * 0.7, { f: note(m) * 0.85, f2: note(m), bend: 0.03, v: v * 0.75, pan: (i % 3 - 1) * 0.4 }), k.osc(t + i * 0.03, d * 0.5, { w: `triangle`, f: note(m - 12), v: v * 0.4 }))),
    b: (t, v, d) => (k.osc(t, d * 0.7, { f: 260, f2: 75, bend: 0.1, v }), k.osc(t + 0.05, 0.12, { f: 300, f2: 620, v: v * 0.35 })),
    u: (t, d, v) => { let n = Math.round(d / 0.07); for (let i = 0; i < n; i++) k.osc(t + i * 0.07, 0.08, { f: 250 + (i * 700) / n, f2: 420 + (i * 1100) / n, v: v * (0.4 + (0.6 * i) / n), pan: i % 2 ? 0.4 : -0.4 }); },
    k: (t, v) => k.osc(t, 0.06, { f: 480, f2: 1150, v }),
    s: (t, d, a, b, v, p) => k.osc(t, d, { f: note(a), f2: note(b), bend: d * 0.5, v, pan: p }) }) },
  deep: { name: `近未来・重低音`, about: `深い低音と鋭いレーザー。かっこよく重い`, root: 57, scale: [0, 3, 7, 10, 14], room: { wet: 0.35, size: 1.8, bright: 0.35, echo: 0.11 }, make: (k) => ({
    n: (t, m, d, v, p) => (k.osc(t, d, { f: note(m + 12), v, pan: p, fm: [1, 2.6, 0.35] }), k.osc(t, d * 0.8, { w: `triangle`, f: note(m), v: v * 0.6, pan: -p })),
    c: (t, ms, d, v) => (ms.forEach((m, i) => k.osc(t, d, { w: `sawtooth`, f: note(m), v: v * 0.5, det: 14, voices: 4, lp: 3800, lp2: 250, q: 3, pan: (i % 3 - 1) * 0.7 })), k.osc(t, d, { f: note(ms[0] - 12), v: v * 0.9, fm: [0.5, 2, 0.5] })),
    b: (t, v, d) => (k.osc(t, d * 1.5, { f: 150, f2: 36, bend: 0.14, v }), k.osc(t, 0.13, { w: `sawtooth`, f: 2600, f2: 90, v: v * 0.3, lp: 6000 }), k.noise(t, d * 0.6, { type: `lowpass`, f: 5000, f2: 200, v: v * 0.35 })),
    u: (t, d, v) => (k.osc(t, d, { f: 55, f2: 440, v: v * 0.8, a: d * 0.92, fm: [1.01, 4, 2] }), k.noise(t, d, { f: 300, f2: 6000, q: 4, v: v * 0.5, a: d * 0.92 })),
    k: (t, v) => k.osc(t, 0.07, { f: 900, f2: 420, v, fm: [1.4, 2, 0.4] }),
    s: (t, d, a, b, v, p) => k.osc(t, d, { f: note(a + 12), f2: note(b + 12), bend: d * 0.6, v, pan: p, fm: [1, 2.2, 0.8] }) }) },
};
// 曲のかたち（5案で共通）。x(度数) で音の高さ、run は駆け上がり、spark はきらめき
var run = (i, t, ds, gap, d, v) => ds.forEach((n, j) => i.n(t + j * gap, i.x(n), j === ds.length - 1 ? d : Math.max(0.16, d * 0.45), v, j % 2 ? 0.35 : -0.35)),
  spark = (i, t, d, n, v) => { for (let j = 0; j < n; j++) i.n(t + d * (j / n) ** 1.2, i.x(7 + Math.floor(Math.random() * 6)), 0.25, v * (1 - (j / n) * 0.7), Math.random() * 1.6 - 0.8); },
  chordOf = (i, d = 0) => [i.x(d), i.x(d + 2), i.x(d + 3), i.x(d + 5)],
  FIELDS = {
    mech: (i, t, v, B) => (i.b(t, v * 1.4, 0.2), i.b(t + 0.09, v * 1.4, 0.25), B && i.b(t + 0.2, v * 1.6, 0.4)),
    heat: (i, t, v, B) => (i.s(t, B ? 0.5 : 0.28, i.x(0), i.x(B ? 7 : 5), v, 0), B && i.s(t + 0.06, 0.5, i.x(2), i.x(9), v * 0.7, 0.4)),
    elec: (i, t, v, B) => { for (let j = 0; j < (B ? 10 : 5); j++) i.n(t + j * 0.032, i.x(j % 2 ? 9 : 5), 0.09, v, j % 2 ? 0.6 : -0.6); },
    mag: (i, t, v, B) => (i.s(t, B ? 0.45 : 0.26, i.x(-3), i.x(3), v, -0.6), i.s(t, B ? 0.45 : 0.26, i.x(9), i.x(3), v, 0.6)),
    wave: (i, t, v, B) => { for (let j = 0; j < (B ? 6 : 3); j++) i.n(t + j * 0.09, i.x(5 + (j % 3)), 0.3, v * 0.8 ** j, j % 2 ? 0.8 : -0.8); },
    atom: (i, t, v, B) => { for (let j = 0; j < (B ? 11 : 5); j++) i.k(t + j * 0.04 + Math.random() * 0.015, v * 0.9); },
    rel: (i, t, v, B) => i.s(t, B ? 0.75 : 0.35, i.x(10), i.x(B ? -6 : -1), v, 0),
    qnt: (i, t, v, B) => [0, 7, 3, 9, 1, 8, 5, 11].slice(0, B ? 8 : 4).forEach((n, j) => i.n(t + j * 0.045, i.x(n), 0.14, v, j % 2 ? 0.7 : -0.7)),
    fluid: (i, t, v, B) => { for (let j = 0; j < (B ? 6 : 3); j++) i.s(t + j * 0.065, 0.1, i.x(j + 1), i.x(j + 5), v, j % 2 ? 0.4 : -0.4); },
  };
// 名前 → [長さ（秒）, 音の強さ（dB）, 作り方]
var SOUNDS = {
  tap: [0.3, -30, (i) => i.k(0, 0.4)],
  close: [0.3, -31, (i) => i.s(0, 0.09, i.x(5), i.x(2), 0.4, 0)],
  tick: [0.3, -30, (i) => i.n(0, i.x(7), 0.08, 0.4, 0)],
  play: [1, -19, (i, f) => (i.b(0, 0.5, 0.2), i.n(0.03, i.x(3), 0.3, 0.22, -0.2), i.n(0.08, i.x(5), 0.4, 0.22, 0.2), FIELDS[f]?.(i, 0.1, 0.2, false))],
  power: [1.1, -20, (i) => (i.s(0, 0.25, i.x(0), i.x(5), 0.3, 0), run(i, 0.14, [5, 7, 8, 10], 0.05, 0.4, 0.25))],
  buy: [1, -20, (i) => (i.k(0, 0.4), run(i, 0.04, [5, 7, 10], 0.06, 0.45, 0.3))],
  coin: [1, -20, (i) => (i.n(0, i.x(7), 0.12, 0.3, -0.2), i.n(0.075, i.x(10), 0.6, 0.35, 0.2))],
  dp: [1.4, -18, (i) => (i.b(0, 0.3, 0.15), run(i, 0, [5, 6, 8, 10], 0.06, 0.6, 0.3), spark(i, 0.3, 0.4, 6, 0.1))],
  attack: [1.4, -14, (i, f) => (i.u(0, 0.1, 0.25), i.b(0.1, 0.9, 0.45), i.c(0.1, [i.x(0), i.x(3)], 0.35, 0.2), FIELDS[f]?.(i, 0.14, 0.32, true))],
  destroy: [2, -13, (i) => (i.b(0, 1, 0.5), i.s(0, 0.3, i.x(10), i.x(0), 0.3, 0), i.b(0.16, 0.6, 0.3), run(i, 0.22, [3, 5, 7, 8, 10], 0.06, 0.7, 0.28), i.c(0.46, chordOf(i, 0), 0.8, 0.2), spark(i, 0.5, 0.6, 9, 0.1))],
  jackpot: [2.8, -14, (i) => (i.u(0, 0.35, 0.4), i.b(0.36, 0.9, 0.6), i.c(0.36, chordOf(i), 1.2, 0.24), run(i, 0.4, [5, 7, 8, 10, 12, 13], 0.065, 0.7, 0.24), spark(i, 0.8, 1.2, 22, 0.14))],
  research: [1.8, -18, (i) => (i.u(0, 0.45, 0.35), i.b(0.46, 0.5, 0.3), i.c(0.46, chordOf(i, 1), 0.9, 0.25), run(i, 0.48, [6, 8, 9], 0.07, 0.6, 0.2))],
  discovery: [4.4, -13, (i) => (i.u(0, 0.9, 0.5), i.b(0.95, 1, 0.8), i.c(0.95, chordOf(i, 0), 0.9, 0.26), run(i, 1, [0, 2, 3, 5, 7, 8, 10, 12], 0.075, 0.8, 0.22), i.b(1.75, 0.8, 0.6), i.c(1.75, chordOf(i, 2), 1.8, 0.26), spark(i, 1.8, 2, 34, 0.14))],
  law: [2.6, -15, (i) => (i.u(0, 0.25, 0.3), [0, 2, -1].forEach((d, j) => (i.b(0.26 + j * 0.28, 0.6, 0.3), i.c(0.26 + j * 0.28, chordOf(i, d), j === 2 ? 1.5 : 0.28, 0.28))))],
  theme: [2.2, -16, (i) => (i.u(0, 0.3, 0.35), i.b(0.31, 0.6, 0.4), i.c(0.31, chordOf(i, 1), 1.1, 0.25), run(i, 0.36, [4, 6, 7, 9, 11], 0.07, 0.7, 0.22), spark(i, 0.75, 0.8, 10, 0.1))],
  dex: [2, -20, (i) => (run(i, 0, [5, 8, 10, 12], 0.09, 0.9, 0.3), spark(i, 0.4, 0.8, 8, 0.1))],
  res: [1.6, -17, (i) => (i.s(0, 0.18, i.x(-2), i.x(5), 0.3, 0), i.b(0.14, 0.6, 0.35), run(i, 0.15, [6, 8, 9, 11], 0.045, 0.7, 0.26))],
  miss: [0.7, -22, (i) => (i.n(0, i.x(1), 0.18, 0.3, 0), i.s(0.16, 0.35, i.x(0), i.x(-3), 0.3, 0))],
  cancel: [1, -17, (i) => (i.s(0, 0.28, i.x(9), i.x(-4), 0.35, 0), i.b(0.24, 0.7, 0.35))],
  turn: [1.1, -21, (i) => (i.n(0, i.x(3), 0.4, 0.25, -0.3), i.n(0.12, i.x(5), 0.6, 0.25, 0.3))],
  myturn: [1.7, -16, (i) => (i.u(0, 0.2, 0.3), i.b(0.21, 0.6, 0.35), i.c(0.21, chordOf(i), 0.7, 0.24), run(i, 0.24, [5, 7, 8, 10], 0.065, 0.7, 0.25))],
  start: [2.5, -15, (i) => (i.u(0, 0.6, 0.45), i.b(0.62, 0.9, 0.6), i.c(0.62, chordOf(i), 1.3, 0.28), run(i, 0.66, [0, 3, 5, 8, 10], 0.07, 0.7, 0.22))],
  win: [4.8, -13, (i) => ([[0, 0], [0.13, 0], [0.26, 0], [0.42, 1], [0.66, 2]].forEach(([t, d]) => (i.b(t, 0.5, 0.2), i.c(t, chordOf(i, d), 0.26, 0.28))), i.b(0.98, 0.9, 0.7), i.c(0.98, chordOf(i, 5), 2, 0.26), run(i, 1.02, [5, 7, 8, 10, 8, 10, 12, 13, 15], 0.08, 0.9, 0.24), spark(i, 1.7, 2.2, 36, 0.13))],
  lose: [2.4, -19, (i) => (run(i, 0, [5, 3, 2], 0.24, 0.5, 0.28), i.c(0.74, [i.x(-2), i.x(0)], 1.3, 0.28), i.b(0.74, 0.4, 0.5))],
};
var cache = new Map(),
  cachedStyle = null,
  byField = (name) => name === `play` || name === `attack`;
// 先に作っておく音の名前。field があれば、その分野の出す音と攻撃の音
export var soundNames = (field) => Object.keys(SOUNDS).filter((e) => byField(e) === !!field);
export function renderSound(style, name, field) {
  if (!SOUNDS[name]) return Promise.reject(new Error(`no sound`));
  SOUND_STYLES[style] || (style = DEFAULT_SOUND_STYLE);
  style !== cachedStyle && (cache.clear(), (cachedStyle = style));
  let key = byField(name) && FIELDS[field] ? `${name}-${field}` : name;
  cache.has(key) || cache.set(key, makeSound(SOUND_STYLES[style], name, field));
  return cache.get(key);
}
async function makeSound(style, name, field) {
  let [length, level, make] = SOUNDS[name],
    rate = 32e3,
    total = length + (style.room.wet ? style.room.size * 0.5 : 0.05),
    ctx = new OfflineAudioContext(2, Math.ceil(rate * total), rate),
    tools = style.make(synthKit(ctx, ctx.destination, style.room)),
    n = style.scale.length;
  tools.x = (d) => style.root + 12 * Math.floor(d / n) + style.scale[((d % n) + n) % n];
  make(tools, field);
  // 種類がちがっても大きさがそろうように、いちばん大きい50ミリ秒の強さを level に合わせる（音割れはさせない）
  let b = await ctx.startRendering(),
    sides = [b.getChannelData(0), b.getChannelData(1)],
    top = 0,
    loud = 0,
    w = rate / 20;
  for (let i = 0; i + w <= b.length; i += w / 2) {
    let sum = 0;
    for (let d of sides) for (let j = i; j < i + w; j++) ((sum += d[j] ** 2), (top = Math.max(top, Math.abs(d[j]))));
    loud = Math.max(loud, sum / w / 2);
  }
  let gain = Math.min(0.9 / (top || 1), 10 ** (level / 20) / Math.sqrt(loud || 1)),
    fade = rate * Math.min(0.3, total * 0.2);
  for (let d of sides) for (let i = 0; i < d.length; i++) d[i] *= gain * Math.min(1, (d.length - i) / fade);
  return b;
}
