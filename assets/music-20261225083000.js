// 対戦中の曲。はじめに1回だけ計算して作り（renderSong）、あとはくり返し鳴らすだけ。画面や保存にはさわらない
// 1曲は16小節。chords：1小節ごとの和音（いちばん低い音, 重ねる音）／melody：8分音符ごとの音（数字は高さ、- はのばす、. は休み）
var hz = (e) => 440 * 2 ** ((e - 69) / 12),
  M7 = [0, 4, 7, 11],
  m7 = [0, 3, 7, 10],
  D7 = [0, 4, 7, 10];
export var SONGS = {
  city: {
    name: `シティポップ`,
    about: `おしゃれでゆったり。少し大人っぽい`,
    bpm: 106,
    beat: `city`,
    chords: [[46, M7], [48, D7], [45, m7], [38, m7], [43, m7], [48, D7], [41, M7], [41, D7], [46, M7], [48, D7], [45, m7], [38, m7], [43, m7], [48, D7], [41, M7], [41, D7]],
    melody: `74 . . 72 . 70 69 . | 72 - . 70 . 67 . . | 69 . . 72 . 76 74 . | 72 - - 69 . . 65 67 | 70 . . 74 . 77 76 . | 74 - . 72 . 70 . 67 | 69 - - - . 72 . 74 | 72 - - . . 69 70 72
      | 74 . 77 . 74 . 72 70 | 76 - . 74 . 72 . . | 72 . 76 . 79 . 76 . | 77 - - 74 . 72 . . | 74 . 70 . 74 77 . 79 | 76 - . 74 . 72 . 70 | 69 . 72 . 77 - - - | . . . . 72 70 69 67`,
  },
};
// 16分音符16個で1小節。x は強く、o は弱く
var BEATS = {
  city: { kick: `x......xx.......`, snare: `....x.......x..o`, hat: `x.o.x.oox.o.x.o.`, stab: `x.....x...x.....`, bass: `x..x..x.x..x..xx` },
};
// 音を1つ作る。parts：[波形か雑音の種類, 高さ, 大きさ, {長さ d・重ねるずれ det・こもり lp→lp2・高さの変化 f2・立ち上がり a}]
async function makeSample(rate, length, parts) {
  let ctx = new OfflineAudioContext(1, Math.ceil(rate * (length + 0.03)), rate);
  for (let [kind, f, v, { d = length, det = 0, lp, lp2, f2, a = 0.004 } = {}] of parts) {
    let g = ctx.createGain(),
      head = g;
    (g.gain.setValueAtTime(1e-4, 0), g.gain.exponentialRampToValueAtTime(v, a), g.gain.exponentialRampToValueAtTime(1e-4, Math.max(d, a + 0.01)));
    g.connect(ctx.destination);
    if (kind === `highpass` || kind === `bandpass`) {
      let s = ctx.createBufferSource(),
        b = ctx.createBiquadFilter(),
        noise = ctx.createBuffer(1, Math.ceil(rate * (d + 0.02)), rate),
        x = noise.getChannelData(0);
      for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
      ((s.buffer = noise), (b.type = kind), (b.frequency.value = f), s.connect(b), b.connect(head), s.start());
      continue;
    }
    if (lp) {
      let b = ctx.createBiquadFilter();
      ((b.type = `lowpass`), b.frequency.setValueAtTime(lp, 0), b.frequency.exponentialRampToValueAtTime(lp2 ?? lp, d), b.connect(head), (head = b));
    }
    for (let x of det ? [-det, det] : [0]) {
      let o = ctx.createOscillator();
      ((o.type = kind), (o.detune.value = x), o.frequency.setValueAtTime(f, 0), f2 && o.frequency.exponentialRampToValueAtTime(f2, 0.09), o.connect(head), o.start(), o.stop(d + 0.02));
    }
  }
  return (await ctx.startRendering()).getChannelData(0);
}
// 1曲を作る。同じ音は1回だけ作り、決まった時刻に重ねていく。hot：終盤。テンポとキーを上げ、ハットを細かくする
export async function renderSong(id, hot) {
  let song = SONGS[id],
    beat = BEATS[song.beat],
    rate = 32e3,
    step = 60 / (song.bpm * (hot ? 1.12 : 1)) / 4,
    up = hot ? 2 : 0,
    length = Math.round(step * 256 * rate), // 16小節の長さ
    bus = () => [new Float32Array(length), new Float32Array(length)],
    main = bus(),
    duck = bus(), // 和音とベース。キックに合わせて少しへこませる
    samples = new Map(),
    plan = [], // [音の名前, 重ねる先, 時刻, 大きさ, 左右]
    put = (key, long, parts, to, t, v = 1, pan = 0) => {
      (samples.has(key) || samples.set(key, [long, parts]), plan.push([key, to, t, v, pan]));
    },
    kicks = [],
    rest = () => new Promise((e) => setTimeout(e));
  let snare = (t, v) =>
    put(`snare`, 0.15, [[`bandpass`, 1900, 0.34, { d: 0.14, a: 0.001 }], [`highpass`, 5000, 0.12, { d: 0.09, a: 0.001 }], [`triangle`, 210, 0.14, { d: 0.08, f2: 150 }]], main, t, v);
  song.chords.forEach(([root, kind], bar) => {
    let t0 = bar * 16 * step,
      tones = kind.map((e) => ((root + e) % 12) + 60 + up), // 和音は真ん中の高さにまとめる
      side = (i) => (i / (tones.length - 1)) * 2 - 1;
    tones.forEach((n, i) => put(`pad${n}`, step * 16, [[`triangle`, hz(n), 0.035, { det: 6, a: 0.08 }]], duck, t0, 1, side(i) * 0.8));
    for (let s = 0; s < 16; s++) {
      let t = t0 + s * step,
        hit = (e) => ({ x: 1, o: 0.5 })[beat[e][s]] ?? 0,
        fill = bar % 8 === 7 && s >= 12,
        h = hit(`hat`) || (hot ? 0.4 : 0);
      hit(`kick`) && (kicks.push(t), put(`kick`, 0.22, [[`sine`, 160, 0.6, { f2: 48 }]], main, t));
      (hit(`snare`) || fill) && snare(t, fill ? 0.5 + (s - 12) * 0.15 : hit(`snare`));
      h && put(h === 1 ? `hat` : `hat2`, 0.07, [[`highpass`, 7500, 0.075, { d: h === 1 ? 0.06 : 0.03, a: 0.001 }]], main, t, h, 0.25);
      if (hit(`bass`)) {
        let n = root - 12 + up + (s % 8 === 6 ? 12 : 0);
        put(`bass${n}`, step * 1.8, [[`sawtooth`, hz(n), 0.26, { lp: 900, lp2: 180 }]], duck, t);
      }
      hit(`stab`) && tones.forEach((n, i) => put(`stab${n + (i ? 0 : 12)}`, step * 2.2, [[`sawtooth`, hz(n + (i ? 0 : 12)), 0.06, { det: 9, lp: 3600, lp2: 500 }]], duck, t, 1, side(i) * 0.6));
    }
  });
  let notes = song.melody.replaceAll(`|`, ` `).trim().split(/\s+/);
  notes.forEach((e, i) => {
    if (e === `.` || e === `-`) return;
    let hold = 1;
    for (; notes[i + hold] === `-`;) hold++;
    let f = hz(Number(e) + up),
      d = step * 2 * hold + 0.12,
      parts = [[`triangle`, f, 0.17, { det: 4 }], [`square`, f, 0.045, { d: d * 0.7, lp: 4200, lp2: 1200 }], [`sine`, f * 3, 0.05, { d: 0.09 }]];
    // もとの音と、左右に返るこだま
    [1, 0.16, 0.06].forEach((v, j) => put(`lead${e}x${hold}`, d, parts, main, (i * 2 + j * 3) * step, v, [0, 0.6, -0.6][j]));
  });
  let ready = new Map(),
    list = [...samples];
  for (let i = 0; i < list.length; i += 6) {
    await Promise.all(list.slice(i, i + 6).map(async ([k, [long, parts]]) => ready.set(k, await makeSample(rate, long, parts))));
  }
  for (let i = 0; i < plan.length; i++) {
    i % 40 === 39 && (await rest()); // 画面が引っかからないように、ときどき休む
    let [key, [L, R], t, v, pan] = plan[i],
      x = ready.get(key),
      at = Math.round(t * rate) % length,
      l = v * Math.cos(((pan + 1) * Math.PI) / 4),
      r = v * Math.sin(((pan + 1) * Math.PI) / 4);
    // 曲の終わりをはみ出した余韻は、頭に重ねる（つなぎ目が分からないように）
    for (let j = 0, p = at; j < x.length; j++, p++) (p === length && (p = 0), (L[p] += x[j] * l), (R[p] += x[j] * r));
  }
  let dip = new Float32Array(length).fill(1),
    wide = Math.round(step * 2.4 * rate);
  for (let t of kicks) for (let j = 0, p = Math.round(t * rate); j < wide && p < length; j++, p++) dip[p] = 0.55 + (0.45 * j) / wide;
  let loop = new AudioBuffer({ numberOfChannels: 2, length, sampleRate: rate }),
    sum = 0,
    top = 0;
  for (let c = 0; c < 2; c++) {
    let b = loop.getChannelData(c);
    for (let i = 0; i < length; i++) {
      i % 150000 || (await rest());
      // 大きい所をやわらかくおさえる
      let x = Math.tanh((main[c][i] + duck[c][i] * dip[i]) * 1.4);
      ((b[i] = x), (sum += x * x), (top = Math.max(top, Math.abs(x))));
    }
  }
  let gain = Math.min(0.95 / top, 0.14 / Math.sqrt(sum / length / 2));
  for (let c = 0; c < 2; c++) {
    await rest();
    let b = loop.getChannelData(c);
    for (let i = 0; i < length; i++) b[i] *= gain;
  }
  return loop;
}
