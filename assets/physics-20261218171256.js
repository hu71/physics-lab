import {
  C as e,
  S as t,
  _ as n,
  a as r,
  b as i,
  c as a,
  d as o,
  f as s,
  g as c,
  h as l,
  i as u,
  l as d,
  m as f,
  n as p,
  o as m,
  p as h,
  r as g,
  s as _,
  t as v,
  u as y,
  v as b,
  x,
  y as S,
} from "./view-20261218171256.js";
import { a as C, c as ee, i as w, n as te, o as ne, r as re, s as T, t as ie } from "./main-20261218171256.js";
import {
  a as ae,
  d as oe,
  f as se,
  i as ce,
  l as le,
  n as ue,
  o as de,
  r as fe,
  s as pe,
  t as me,
  u as he,
} from "./net-20261218171256.js";
var ge = `通信できませんでした。電波のよいところで、もう一度ためしてください`,
  _e = (e) =>
    !!e &&
    (e.code === `PGRST202` ||
      e.code === `42P01` ||
      e.code === `42883` ||
      /does not exist|Could not find/i.test(e.message ?? ``));
async function ve() {
  if (!(await C())) return [];
  let { data: e, error: t } = await T.rpc(`friend_list`);
  if (t) {
    if (_e(t)) return [];
    throw Error(ge);
  }
  return (e ?? []).map((e) => ({
    uid: e.uid,
    name: e.name,
    status: e.status === `accepted` ? `accepted` : `pending`,
    incoming: !!e.incoming,
  }));
}
async function ye(e) {
  if (!e.trim()) throw Error(`ユーザー名を入れてください`);
  if (!(await C())) throw Error(`ログインしてください`);
  let { data: t, error: n } = await T.rpc(`friend_request`, { p_name: e.trim() });
  if (n)
    throw /no such user/.test(n.message)
      ? Error(`そのユーザー名の人は見つかりませんでした`)
      : /self/.test(n.message)
        ? Error(`自分には申請できません`)
        : _e(n)
          ? Error(`友達のしくみの準備中です。しばらくお待ちください`)
          : Error(ge);
  return t ?? `sent`;
}
async function be(e, t) {
  let { error: n } = await T.rpc(`friend_respond`, { p_other: e, p_accept: t });
  if (n) throw Error(ge);
}
async function xe(e) {
  let { error: t } = await T.rpc(`friend_remove`, { p_other: e });
  if (t) throw Error(ge);
}
async function Se(e, t) {
  if (!t.length) return 0;
  let { data: n, error: r } = await T.rpc(`invite_friends`, { p_code: e, p_uids: t });
  if (r) throw Error(ge);
  return Number(n ?? 0);
}
async function Ce() {
  let e = await C();
  if (!e) return [];
  let t = new Date(Date.now() - 72e5).toISOString(),
    { data: n, error: r } = await T.from(`room_invites`)
      .select(`code,from_uid,from_name,created_at`)
      .eq(`to_uid`, e)
      .gte(`created_at`, t)
      .order(`created_at`, { ascending: !1 })
      .limit(10);
  return r
    ? []
    : (n ?? []).map((e) => ({ code: e.code, fromUid: e.from_uid, fromName: e.from_name, at: e.created_at }));
}
async function we(e) {
  let t = await C();
  t && (await T.from(`room_invites`).delete().eq(`code`, e).eq(`to_uid`, t));
}
var E = null,
  Te = null,
  Ee = null,
  De = null,
  Oe = null,
  ke = null,
  Ae = !0,
  je = 0.5,
  Me = 0.8;
function Ne() {
  try {
    if (!E) {
      ((E = new AudioContext()),
        (Te = E.createGain()),
        Te.connect(E.destination),
        (Oe = E.createConvolver()));
      let e = Math.floor(E.sampleRate * 1.6),
        t = E.createBuffer(2, e, E.sampleRate);
      for (let n = 0; n < 2; n++) {
        let r = t.getChannelData(n);
        for (let t = 0; t < e; t++) r[t] = (Math.random() * 2 - 1) * (1 - t / e) ** 2.6;
      }
      ((Oe.buffer = t),
        (ke = E.createGain()),
        (ke.gain.value = 0.28),
        ke.connect(Oe),
        Oe.connect(Te),
        (Ee = E.createGain()),
        Ee.connect(Te),
        Ee.connect(ke),
        (De = E.createGain()),
        De.connect(Te),
        De.connect(ke),
        Pe());
    }
    return (E.state === `suspended` && E.resume(), E);
  } catch {
    return null;
  }
}
function Pe() {
  if (!E || !Te || !Ee || !De) return;
  let e = E.currentTime;
  (Te.gain.setTargetAtTime(Ae ? 0.9 : 0, e, 0.05),
    Ee.gain.setTargetAtTime(je * 0.5, e, 0.1),
    De.gain.setTargetAtTime(Me, e, 0.05));
}
function Fe(e) {
  ((Ae = e), Pe());
}
function Ie(e, t) {
  ((je = e), (Me = t), Pe());
}
function Le() {
  let e = () => {
    (Ne(),
      qe && Qe(qe),
      window.removeEventListener(`pointerdown`, e),
      window.removeEventListener(`keydown`, e));
  };
  (window.addEventListener(`pointerdown`, e), window.addEventListener(`keydown`, e));
}
var Re = (e) => (e === `bgm` ? Ee : De),
  D = (e) => 440 * 2 ** ((e - 69) / 12),
  ze = new Map();
function Be(e, t, n, r) {
  let i = `${Math.round(t)}-${n}-${r}`,
    a = ze.get(i);
  if (a) return a;
  let o = e.sampleRate,
    s = Math.floor(o * r),
    c = Math.max(2, Math.round(o / t)),
    l = e.createBuffer(1, s, o),
    u = l.getChannelData(0),
    d = new Float32Array(c);
  for (let e = 0; e < c; e++) d[e] = Math.random() * 2 - 1;
  let f = 0,
    p = 0;
  for (let e = 0; e < s; e++) {
    let t = d[f],
      r = (t * n + p * (1 - n)) * 0.996;
    ((d[f] = r), (p = t), (u[e] = t), (f = (f + 1) % c));
  }
  return (ze.set(i, l), l);
}
function Ve(e, t = {}) {
  let n = Ne();
  if (!n || !De) return;
  let r = n.createBufferSource();
  r.buffer = Be(n, e, t.bright ?? 0.5, t.dur ?? 1.2);
  let i = n.createGain(),
    a = n.currentTime + (t.delay ?? 0);
  (i.gain.setValueAtTime(t.vol ?? 0.25, a), r.connect(i), i.connect(Re(t.bus ?? `sfx`)), r.start(a));
}
function He(e, t = {}) {
  let n = Ne();
  if (!n || !De) return;
  let r = n.currentTime + (t.delay ?? 0),
    i = t.dur ?? 1.4,
    a = n.createOscillator(),
    o = n.createOscillator(),
    s = n.createGain(),
    c = n.createGain();
  ((a.frequency.value = e),
    (o.frequency.value = e * (t.ratio ?? 1.41)),
    s.gain.setValueAtTime(e * 2.2, r),
    s.gain.exponentialRampToValueAtTime(e * 0.05, r + i),
    c.gain.setValueAtTime(0, r),
    c.gain.linearRampToValueAtTime(t.vol ?? 0.08, r + 0.005),
    c.gain.exponentialRampToValueAtTime(1e-4, r + i),
    o.connect(s),
    s.connect(a.frequency),
    a.connect(c),
    c.connect(Re(t.bus ?? `sfx`)),
    a.start(r),
    o.start(r),
    a.stop(r + i + 0.05),
    o.stop(r + i + 0.05));
}
function Ue(e, t = {}) {
  let n = Ne();
  if (!n || !De) return;
  let r = Math.floor(n.sampleRate * e),
    i = n.createBuffer(1, r, n.sampleRate),
    a = i.getChannelData(0);
  for (let e = 0; e < r; e++) a[e] = Math.random() * 2 - 1;
  let o = n.createBufferSource();
  o.buffer = i;
  let s = n.createBiquadFilter();
  ((s.type = t.type ?? `bandpass`), (s.frequency.value = t.freq ?? 1500), (s.Q.value = t.q ?? 0.8));
  let c = n.createGain(),
    l = n.currentTime + (t.delay ?? 0),
    u = t.attack ?? 0.004;
  (t.to && s.frequency.exponentialRampToValueAtTime(t.to, l + e),
    c.gain.setValueAtTime(0, l),
    c.gain.linearRampToValueAtTime(t.vol ?? 0.1, l + u),
    c.gain.exponentialRampToValueAtTime(1e-4, l + e),
    o.connect(s),
    s.connect(c),
    c.connect(De),
    o.start(l),
    o.stop(l + e + 0.02));
}
function We(e, t = {}) {
  let n = Ne();
  if (!n || !De) return;
  let r = n.createOscillator(),
    i = n.createGain(),
    a = n.currentTime + (t.delay ?? 0),
    o = t.dur ?? 0.25;
  (r.frequency.setValueAtTime(e, a),
    r.frequency.exponentialRampToValueAtTime(e * 0.4, a + o),
    i.gain.setValueAtTime(t.vol ?? 0.3, a),
    i.gain.exponentialRampToValueAtTime(1e-4, a + o),
    r.connect(i),
    i.connect(De),
    r.start(a),
    r.stop(a + o + 0.05));
}
function Ge(e, t, n = {}) {
  let r = Ne();
  if (!r || !Ee) return;
  let i = r.currentTime + (n.delay ?? 0),
    a = r.createBiquadFilter();
  ((a.type = `lowpass`), (a.frequency.value = 1400));
  let o = r.createGain();
  (o.gain.setValueAtTime(0, i),
    o.gain.linearRampToValueAtTime(n.vol ?? 0.04, i + t * 0.3),
    o.gain.linearRampToValueAtTime(0, i + t));
  for (let n of [-6, 6]) {
    let o = r.createOscillator();
    ((o.type = `triangle`),
      (o.frequency.value = e),
      (o.detune.value = n),
      o.connect(a),
      o.start(i),
      o.stop(i + t + 0.05));
  }
  (a.connect(o), o.connect(Ee));
}
function O(e) {
  if (Ae)
    switch (e) {
      case `play`:
        (Ue(0.07, { type: `highpass`, freq: 2500, vol: 0.09 }),
          Ue(0.09, { freq: 900, to: 2600, vol: 0.05, delay: 0.01 }),
          Ve(D(76), { vol: 0.06, dur: 0.5, bright: 0.7, delay: 0.02 }));
        break;
      case `tick`:
        (Ue(0.025, { type: `highpass`, freq: 4e3, vol: 0.05 }),
          Ve(D(84), { vol: 0.03, dur: 0.08, bright: 0.5 }));
        break;
      case `buy`:
        (He(D(88), { vol: 0.06, dur: 0.6 }),
          He(D(95), { vol: 0.05, dur: 0.8, delay: 0.07 }),
          Ue(0.12, { type: `highpass`, freq: 6e3, vol: 0.03, delay: 0.05 }));
        break;
      case `attack`:
        (Ue(0.2, { freq: 300, to: 2400, vol: 0.18, q: 1.2, attack: 0.04 }),
          We(140, { vol: 0.28, dur: 0.18, delay: 0.16 }),
          Ue(0.06, { type: `highpass`, freq: 3e3, vol: 0.1, delay: 0.16 }));
        break;
      case `destroy`:
        (We(110, { vol: 0.35, dur: 0.35 }),
          Ue(0.45, { type: `lowpass`, freq: 3e3, to: 160, vol: 0.22, q: 0.6 }));
        for (let e = 0; e < 4; e++)
          Ue(0.04, { type: `highpass`, freq: 4e3, vol: 0.05, delay: 0.06 + e * 0.05 });
        break;
      case `dp`:
        (Ve(D(84), { vol: 0.16, dur: 0.9, bright: 0.35 }),
          Ve(D(91), { vol: 0.14, dur: 1.1, bright: 0.35, delay: 0.09 }));
        break;
      case `research`:
        ([72, 76, 79].forEach((e, t) => Ve(D(e), { vol: 0.12, dur: 0.8, bright: 0.45, delay: t * 0.07 })),
          Ue(0.25, { freq: 1200, to: 3e3, vol: 0.03, delay: 0.05 }));
        break;
      case `discovery`:
        ([60, 64, 67, 72, 76, 79, 84].forEach((e, t) =>
          Ve(D(e), { vol: 0.13, dur: 1.4, bright: 0.4, delay: t * 0.07 }),
        ),
          [84, 88, 91].forEach((e, t) => He(D(e), { vol: 0.045, dur: 2.2, delay: 0.55 + t * 0.03 })),
          Ue(1.4, { type: `highpass`, freq: 7e3, vol: 0.03, delay: 0.5, attack: 0.3 }));
        break;
      case `dex`:
        (He(D(91), { vol: 0.06, dur: 0.7 }), He(D(96), { vol: 0.06, dur: 1.2, delay: 0.12 }));
        break;
      case `res`:
        [69, 76, 81].forEach((e, t) => Ve(D(e), { vol: 0.11, dur: 1.2, bright: 0.55, delay: t * 0.035 }));
        break;
      case `coin`:
        (He(D(98), { vol: 0.05, dur: 0.35, ratio: 2.76 }),
          Ue(0.05, { type: `highpass`, freq: 5e3, vol: 0.05 }));
        break;
      case `turn`:
        (Ve(D(72), { vol: 0.1, dur: 0.4, bright: 0.25 }),
          Ve(D(79), { vol: 0.09, dur: 0.6, bright: 0.25, delay: 0.09 }));
        break;
      case `myturn`:
        (We(180, { vol: 0.22, dur: 0.16 }),
          [76, 81, 84, 88].forEach((e, t) => He(D(e), { vol: 0.09, dur: 0.9, delay: 0.05 + t * 0.08 })),
          Ue(0.3, { freq: 1500, to: 5e3, vol: 0.04, delay: 0.05 }));
        break;
      case `end`:
        [67, 72, 76, 79, 84].forEach((e, t) =>
          Ve(D(e), { vol: 0.13, dur: 1.4, bright: 0.4, delay: t * 0.11 }),
        );
    }
}
var Ke = {
    home: {
      bpm: 72,
      chords: [
        [60, 64, 67, 71],
        [57, 60, 64, 67],
        [53, 57, 60, 64],
        [55, 59, 62, 65],
      ],
      arp: 2,
      pad: 0.035,
      bright: 0.35,
    },
    battle: {
      bpm: 96,
      chords: [
        [57, 60, 64, 67],
        [53, 57, 60, 64],
        [60, 64, 67, 71],
        [55, 59, 62, 67],
      ],
      arp: 4,
      pad: 0.03,
      bright: 0.4,
    },
    late: {
      bpm: 124,
      chords: [
        [57, 60, 64],
        [53, 57, 60],
        [55, 59, 62],
        [52, 56, 59],
      ],
      arp: 4,
      pad: 0.03,
      bright: 0.55,
    },
    win: {
      bpm: 120,
      chords: [
        [60, 64, 67, 72],
        [65, 69, 72, 77],
        [67, 71, 74, 79],
        [72, 76, 79, 84],
      ],
      arp: 4,
      pad: 0.04,
      bright: 0.45,
      once: !0,
    },
    lose: {
      bpm: 70,
      chords: [
        [57, 60, 64],
        [53, 57, 60],
        [52, 55, 59],
        [57, 60, 64],
      ],
      arp: 1,
      pad: 0.04,
      bright: 0.25,
      once: !0,
    },
  },
  qe = null,
  Je = null,
  Ye = null,
  Xe = 0,
  Ze = 0;
function Qe(e) {
  if (((qe = e), (Je === e && Ye !== null) || (Je === e && Ke[e].once))) return;
  let t = Ne();
  t &&
    t.state === `running` &&
    ((Je = e),
    (Xe = 0),
    (Ze = t.currentTime + 0.1),
    Ye !== null && clearInterval(Ye),
    (Ye = window.setInterval($e, 100)));
}
function $e() {
  let e = E;
  if (!e || !Je) return;
  let t = Ke[Je],
    n = 60 / t.bpm;
  for (; Ze < e.currentTime + 0.4;) {
    let r = Math.floor(Xe / 4),
      i = Xe % 4;
    if (t.once && r >= t.chords.length) {
      (Ye !== null && clearInterval(Ye), (Ye = null));
      return;
    }
    let a = t.chords[r % t.chords.length],
      o = Ze - e.currentTime;
    (i === 0 &&
      (a.forEach((e) => Ge(D(e), n * 4, { vol: t.pad, delay: o })),
      Ve(D(a[0] - 24), { vol: 0.22, dur: n * 2, bright: 0.2, bus: `bgm`, delay: o })),
      i === 2 && Ve(D(a[0] - 17), { vol: 0.16, dur: n * 1.5, bright: 0.2, bus: `bgm`, delay: o }));
    for (let e = 0; e < t.arp; e++)
      Ve(D(a[(i * t.arp + e) % a.length] + 12), {
        vol: 0.09,
        dur: Math.max(0.5, n),
        bright: t.bright,
        bus: `bgm`,
        delay: o + (e * n) / t.arp,
      });
    (Xe++, (Ze += n));
  }
}
typeof document < `u` &&
  document.addEventListener(`visibilitychange`, () => {
    E &&
      (document.hidden
        ? (Ye !== null && (clearInterval(Ye), (Ye = null)), E.suspend().catch(() => {}))
        : E.resume()
            .then(() => {
              let e = qe;
              e && !Ke[e].once && Ye === null && ((Je = null), Qe(e));
            })
            .catch(() => {}));
  });
var et = [`#dc2626`, `#2563eb`, `#059669`, `#d97706`, `#7c3aed`, `#db2777`, `#0891b2`, `#65a30d`];
function tt(e, t, n, r = {}) {
  let i = t.length,
    a = r.size ?? Math.min(300, innerWidth - 60),
    o = a / 2,
    s = r.ms ?? 4200,
    c = r.colors ?? et,
    l = 360 / i,
    u = (e, t) => {
      let n = ((e - 90) * Math.PI) / 180;
      return [o + t * Math.cos(n), o + t * Math.sin(n)];
    },
    d = ``,
    f = ``,
    p = ``;
  for (let e = 0; e < i; e++) {
    let n = e * l,
      r = (e + 1) * l,
      [a, s] = u(n, o - 6),
      [m, h] = u(r, o - 6);
    d +=
      i === 1
        ? `<circle cx="${o}" cy="${o}" r="${o - 6}" fill="${c[e % c.length]}"/>`
        : `<path d="M${o},${o} L${a},${s} A${o - 6},${o - 6} 0 ${+(l > 180)} 1 ${m},${h} Z" fill="${c[e % c.length]}" stroke="#fff6" stroke-width="2"/>`;
    let _ = n + l / 2,
      [v, y] = u(_, o * 0.6),
      b = t[e].length > 7 ? t[e].slice(0, 7) + `…` : t[e];
    f += `<text x="${v}" y="${y}" transform="rotate(${_} ${v} ${y})" text-anchor="middle" dominant-baseline="middle" font-size="${Math.max(11, Math.min(18, (o * 1.1) / Math.max(4, b.length)))}" font-weight="800" fill="#fff" stroke="#0006" stroke-width="3" paint-order="stroke">${g(b)}</text>`;
    let [x, S] = u(n, o - 10);
    p += `<circle cx="${x}" cy="${S}" r="4" fill="#ffe9a8" stroke="#7a5212" stroke-width="1.5"/>`;
  }
  e.innerHTML = `<div class="wh-wrap" style="width:${a}px;height:${a + 18}px">
    <div class="wh-pointer"></div>
    <div class="wh-rim" style="width:${a}px;height:${a}px">
      <svg class="wh-disc" width="${a}" height="${a}" viewBox="0 0 ${a} ${a}">${d}${p}${f}<circle cx="${o}" cy="${o}" r="${o * 0.14}" fill="#2a1b0e" stroke="#d9a441" stroke-width="4"/></svg>
    </div></div>`;
  let m = e.querySelector(`.wh-disc`),
    h = e.querySelector(`.wh-pointer`),
    _ = (Math.random() - 0.5) * l * 0.6,
    v = 360 * (5 + Math.floor(Math.random() * 2)) + (360 - (n * l + l / 2)) + _;
  return new Promise((t) => {
    let n = performance.now(),
      r = -1,
      i = (e) => 1 - (1 - e) ** 4,
      a = (o) => {
        let c = Math.min(1, (o - n) / s),
          u = v * i(c);
        m.style.transform = `rotate(${u}deg)`;
        let d = Math.floor((u + l / 2) / l);
        if (d !== r) {
          r = d;
          try {
            O(`tick`);
          } catch {}
          h.animate(
            [{ transform: `translateX(-50%) rotate(-18deg)` }, { transform: `translateX(-50%) rotate(0)` }],
            { duration: 120 },
          );
        }
        if (c < 1) requestAnimationFrame(a);
        else {
          e.querySelector(`.wh-wrap`)?.classList.add(`stop`);
          try {
            O(`buy`);
          } catch {}
          setTimeout(t, 700);
        }
      };
    requestAnimationFrame(a);
  });
}
function nt(e, t) {
  let n = e.length,
    r = Array(n).fill(-1),
    i = new Set(),
    a = [],
    o = (e) => e[Math.min(e.length - 1, Math.floor(t() * e.length))];
  for (let t = 0; t < n; t++) {
    let n = e.map((e, n) => (e === t && !i.has(n) ? n : -1)).filter((e) => e >= 0);
    if (!n.length) continue;
    let s = n.length === 1 ? n[0] : o(n);
    ((r[t] = s), i.add(s), a.push({ pos: t, cands: n, winner: s }));
  }
  for (let t = 0; t < n; t++) {
    if (r[t] >= 0) continue;
    let n = e.map((e, t) => t).filter((e) => !i.has(e)),
      s = n.length === 1 ? n[0] : o(n);
    ((r[t] = s), i.add(s), a.push({ pos: t, cands: n, winner: s }));
  }
  return { order: r, steps: a };
}
function rt(e, t = Math.random) {
  return t() < 0.4 ? -1 : Math.floor(t() * e);
}
var it = (e, t) => (t === 2 ? (e === 0 ? `先手` : `後手`) : `${e + 1}番目`);
function at(e, t) {
  let n = document.createElement(`div`);
  return ((n.className = `to-ov ${e}`), (n.innerHTML = t), document.body.appendChild(n), n);
}
function ot(e, t, n = 0) {
  return new Promise((r) => {
    let i = at(
        `to-ask`,
        `<div class="to-box"><div class="to-title">順番の希望</div>
      <p class="to-sub">何番目の順番がいいですか？ 同じ番を希望した人がいたら<b>ルーレット</b>で決めます。</p>
      <div class="to-opts">${Array.from({ length: e }, (n, r) => `<button class="to-opt" data-p="${r}"><b>${it(r, e)}</b>${t[r] ? `<small>最初に+${t[r]}J</small>` : ``}</button>`).join(``)}<button class="to-opt any" data-p="-1"><b>どこでもいい</b></button></div>
      ${n ? `<div class="to-timer"><i style="animation-duration:${n}s"></i></div>` : ``}</div>`,
      ),
      a = !1,
      o = (e) => {
        a || ((a = !0), i.classList.add(`out`), setTimeout(() => i.remove(), 250), r(e));
      };
    (i.querySelectorAll(`.to-opt`).forEach((e) =>
      e.addEventListener(`click`, () => {
        try {
          O(`coin`);
        } catch {}
        o(Number(e.dataset.p));
      }),
    ),
      n && setTimeout(() => o(-1), n * 1e3));
  });
}
var st = (e) => new Promise((t) => setTimeout(t, e));
async function ct(e, t, n) {
  let r = e.length,
    i = (e) => (e < 0 ? `どこでも` : it(e, r)),
    a = at(
      `to-roul`,
      `<div class="to-box wide"><div class="to-title">順番を決める</div>
    <div class="to-prefs">${e.map((e, n) => `<div class="to-chip" data-i="${n}"><span>${g(e)}</span><small>希望：${i(t[n])}</small></div>`).join(``)}</div>
    <div class="to-slots">${Array.from({ length: r }, (e, t) => `<div class="to-slot" data-k="${t}"><em>${it(t, r)}</em><span>？</span></div>`).join(``)}</div>
    <div class="to-wheel"></div><div class="to-msg"></div></div>`,
    ),
    o = (e) => a.querySelector(`.to-chip[data-i="${e}"]`),
    s = (e) => a.querySelector(`.to-slot[data-k="${e}"]`),
    c = a.querySelector(`.to-msg`),
    l = a.querySelector(`.to-wheel`);
  await st(700);
  for (let t of n.steps) {
    let n = s(t.pos);
    (n.classList.add(`focus`),
      t.cands.length > 1
        ? ((c.textContent = `${it(t.pos, r)}は${t.cands.length}人 → ルーレット！`),
          t.cands.forEach((e) => o(e).classList.add(`lit`)),
          await tt(
            l,
            t.cands.map((t) => e[t].replace(/（Lv\.\d+）/, ``)),
            t.cands.indexOf(t.winner),
            { size: Math.min(240, innerWidth - 80) },
          ),
          t.cands.forEach((e) => o(e).classList.remove(`lit`)),
          (l.innerHTML = ``))
        : ((c.textContent = ``), o(t.winner).classList.add(`lit`), await st(350)),
      (n.querySelector(`span`).textContent = e[t.winner]),
      n.classList.remove(`focus`),
      n.classList.add(`won`, `pop`),
      o(t.winner).classList.remove(`lit`),
      o(t.winner).classList.add(`done`));
    try {
      O(`buy`);
    } catch {}
    await st(t.cands.length > 1 ? 900 : 450);
  }
  ((c.innerHTML = `<b>${g(e[n.order[0]])}</b> から始めます！`),
    a.classList.add(`finish`),
    await st(1600),
    a.classList.add(`out`),
    await st(300),
    a.remove());
}
var lt = (e, t = ``) => {
    let n = document.createElement(`div`);
    return ((n.className = e), (n.innerHTML = t), document.body.appendChild(n), n);
  },
  ut = (e) => new Promise((t) => setTimeout(t, e));
function dt(e = 8, t = 380) {
  let n = document.getElementById(`app`);
  if (!n) return;
  let r = [];
  for (let t = 0; t < 7; t++) {
    let n = e * (1 - t / 7);
    r.push({ transform: `translate(${(Math.random() - 0.5) * 2 * n}px,${(Math.random() - 0.5) * 2 * n}px)` });
  }
  (r.push({ transform: `translate(0,0)` }), n.animate(r, { duration: t, easing: `linear` }));
}
function ft(e, t = `#ffd66b`, n = 1) {
  let r = e.left + e.width / 2,
    i = e.top + e.height / 2,
    a = lt(`fxp-ring`);
  ((a.style.left = `${r}px`),
    (a.style.top = `${i}px`),
    (a.style.borderColor = t),
    (a.animate(
      [
        { transform: `translate(-50%,-50%) scale(.2)`, opacity: 1 },
        { transform: `translate(-50%,-50%) scale(${2.6 * n})`, opacity: 0 },
      ],
      { duration: 520, easing: `cubic-bezier(.2,.8,.3,1)` },
    ).onfinish = () => a.remove()));
  let o = lt(`fxp-flash`);
  ((o.style.left = `${r}px`),
    (o.style.top = `${i}px`),
    (o.style.background = `radial-gradient(circle, #fff 0%, ${t} 35%, transparent 70%)`),
    (o.animate(
      [
        { transform: `translate(-50%,-50%) scale(.3)`, opacity: 1 },
        { transform: `translate(-50%,-50%) scale(${1.6 * n})`, opacity: 0 },
      ],
      { duration: 300, easing: `ease-out` },
    ).onfinish = () => o.remove()));
}
function pt(e, t, n = `#ff4d4d`) {
  let r = lt(`fxp-num`, g(t));
  ((r.style.left = `${e.left + e.width / 2}px`),
    (r.style.top = `${e.top + e.height * 0.35}px`),
    (r.style.color = n),
    (r.animate(
      [
        { transform: `translate(-50%,-50%) scale(.3)`, opacity: 0 },
        { transform: `translate(-50%,-80%) scale(1.5)`, opacity: 1, offset: 0.25 },
        { transform: `translate(-50%,-110%) scale(1.15)`, opacity: 1, offset: 0.7 },
        { transform: `translate(-50%,-150%) scale(1)`, opacity: 0 },
      ],
      { duration: 1e3, easing: `ease-out` },
    ).onfinish = () => r.remove()));
}
function mt(e, t = `破壊！`) {
  let n = lt(`fxp-stamp`, g(t));
  ((n.style.left = `${e.left + e.width / 2}px`),
    (n.style.top = `${e.top + e.height / 2}px`),
    (n.animate(
      [
        { transform: `translate(-50%,-50%) rotate(-18deg) scale(3)`, opacity: 0 },
        { transform: `translate(-50%,-50%) rotate(-12deg) scale(1)`, opacity: 1, offset: 0.25 },
        { transform: `translate(-50%,-50%) rotate(-12deg) scale(1)`, opacity: 1, offset: 0.75 },
        { transform: `translate(-50%,-50%) rotate(-12deg) scale(1.1)`, opacity: 0 },
      ],
      { duration: 1100, easing: `cubic-bezier(.2,1.4,.4,1)` },
    ).onfinish = () => n.remove()));
}
function ht(e, t = 18, n = [`#ffd66b`, `#fff4c2`, `#7dd3fc`, `#f0abfc`]) {
  let r = e.left + e.width / 2,
    i = e.top + e.height / 2;
  for (let e = 0; e < t; e++) {
    let t = lt(`fxp-spark`);
    ((t.style.left = `${r}px`), (t.style.top = `${i}px`), (t.style.background = n[e % n.length]));
    let a = Math.random() * Math.PI * 2,
      o = 60 + Math.random() * 110;
    t.animate(
      [
        { transform: `translate(-50%,-50%) scale(1)`, opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(a) * o}px), calc(-50% + ${Math.sin(a) * o}px)) scale(.2)`,
          opacity: 0,
        },
      ],
      { duration: 600 + Math.random() * 500, easing: `cubic-bezier(.2,.8,.3,1)` },
    ).onfinish = () => t.remove();
  }
}
function gt(e = 450, t = `#fff`) {
  let n = lt(`fxp-white`);
  ((n.style.background = t),
    (n.animate([{ opacity: 0.95 }, { opacity: 0 }], { duration: e, easing: `ease-out` }).onfinish = () =>
      n.remove()));
}
function _t(e = `#ffd66b`) {
  for (let t = 0; t < 3; t++) {
    let n = lt(`fxp-wave`);
    ((n.style.borderColor = e),
      (n.animate(
        [
          { transform: `translate(-50%,-50%) scale(.1)`, opacity: 0.9 },
          { transform: `translate(-50%,-50%) scale(6)`, opacity: 0 },
        ],
        { duration: 1200, delay: t * 220, easing: `cubic-bezier(.2,.7,.3,1)` },
      ).onfinish = () => n.remove()));
  }
}
async function vt(e = 7) {
  let t = [
    [`#ffd66b`, `#fff4c2`],
    [`#f87171`, `#fecaca`],
    [`#60a5fa`, `#bfdbfe`],
    [`#34d399`, `#bbf7d0`],
    [`#c084fc`, `#f5d0fe`],
  ];
  for (let n = 0; n < e; n++) {
    let e = innerWidth * (0.15 + Math.random() * 0.7),
      r = innerHeight * (0.12 + Math.random() * 0.4),
      i = t[n % t.length],
      a = lt(`fxp-spark`);
    ((a.style.left = `${e}px`),
      (a.style.top = `${innerHeight}px`),
      (a.style.background = i[1]),
      (a.animate(
        [
          { transform: `translate(-50%,0)`, opacity: 1 },
          { transform: `translate(-50%,${r - innerHeight}px)`, opacity: 1 },
        ],
        { duration: 450, easing: `cubic-bezier(.2,.7,.4,1)` },
      ).onfinish = () => a.remove()),
      setTimeout(() => {
        for (let t = 0; t < 36; t++) {
          let n = lt(`fxp-spark big`);
          ((n.style.left = `${e}px`), (n.style.top = `${r}px`), (n.style.background = i[t % 2]));
          let a = (Math.PI * 2 * t) / 36,
            o = 90 + Math.random() * 60;
          n.animate(
            [
              { transform: `translate(-50%,-50%) scale(1)`, opacity: 1 },
              {
                transform: `translate(calc(-50% + ${Math.cos(a) * o}px), calc(-50% + ${Math.sin(a) * o + 40}px)) scale(.3)`,
                opacity: 0,
              },
            ],
            { duration: 1100 + Math.random() * 400, easing: `cubic-bezier(.1,.7,.3,1)` },
          ).onfinish = () => n.remove();
        }
      }, 450),
      await ut(380 + Math.random() * 250));
  }
}
function yt(e, t, n = 1200, r = `点`) {
  let i = performance.now(),
    a = (o) => {
      let s = Math.min(1, (o - i) / n);
      ((e.textContent = `${Math.round(t * (1 - (1 - s) ** 3))}${r}`), s < 1 && requestAnimationFrame(a));
    };
  requestAnimationFrame(a);
}
async function bt(e, t, n) {
  let r = lt(
    `fxp-vs`,
    `<div class="fxp-vs-bands">${e.map((e, t) => `<div class="fxp-band b${t % 4}" style="--i:${t}"><span>${g(e)}</span></div>`).join(`<div class="fxp-vsword">VS</div>`)}</div>
    <div class="fxp-vs-field">分野：${g(t)}</div><div class="fxp-vs-go">対戦開始！<small>${g(n)} のターンから</small></div>`,
  );
  (r.addEventListener(`click`, () => r.classList.add(`out`)),
    await ut(2300),
    r.classList.add(`out`),
    await ut(320),
    r.remove());
}
async function xt(e, t = `カードを使って、研究を進めよう`, n = !1) {
  document.querySelector(`.fxp-myturn`)?.remove();
  let r = lt(
    `fxp-myturn${e ? `` : ` still`}`,
    `<div class="fxp-mt-band"></div><div class="fxp-mt-text">あなたのターン！</div><div class="fxp-mt-sub">${g(t)}</div>`,
  );
  (document.body.classList.add(`myturn-glow`),
    setTimeout(() => document.body.classList.remove(`myturn-glow`), 3200),
    e &&
      (_t(`#ffd66b`),
      setTimeout(() => ht(new DOMRect(innerWidth / 2 - 10, innerHeight * 0.42 - 10, 20, 20), 28), 180),
      dt(6, 300)));
  let i = !1,
    a = () => {
      i || ((i = !0), r.classList.add(`out`), setTimeout(() => r.remove(), 300));
    };
  (r.addEventListener(`click`, a),
    n
      ? (r.classList.add(`stay`),
        r.insertAdjacentHTML(`beforeend`, `<div class="fxp-mt-tap">タップしてはじめる</div>`),
        await new Promise((e) => r.addEventListener(`click`, () => e())))
      : (await ut(1900), a()));
}
var St = [`mech`, `heat`, `elec`, `mag`, `wave`, `atom`, `rel`, `qnt`, `fluid`],
  Ct = {
    mech: `力学`,
    heat: `熱`,
    elec: `電気`,
    mag: `磁気`,
    wave: `波`,
    atom: `原子`,
    rel: `相対論・宇宙`,
    qnt: `量子`,
    fluid: `流体`,
  },
  wt = {
    mech: `#c2412d`,
    heat: `#d97314`,
    elec: `#2f6fd0`,
    mag: `#c0267a`,
    wave: `#1f9a63`,
    atom: `#8a4fd0`,
    rel: `#4338ca`,
    qnt: `#0f9488`,
    fluid: `#0284c7`,
  },
  Tt = {
    mech: `⚙`,
    heat: `🔥`,
    elec: `⚡`,
    mag: `🧲`,
    wave: `〰`,
    atom: `⚛`,
    rel: `🌌`,
    qnt: `ψ`,
    fluid: `💧`,
  },
  Et = (e) => Math.min(St.length, 2 * e.need - 1),
  Dt = (e) => (e >= 4 ? [3, 2, 1, 0] : e === 3 ? [2, 1, 0] : [1, 0]);
function Ot(e) {
  let t = Dt(e.n),
    n = e.names.map((e, t) => ({ idx: t, wins: 0, pts: 0, firsts: 0, dp: 0 }));
  for (let r of e.games)
    r.ranking.forEach((e, i) => {
      ((n[e].pts += t[i] ?? 0), (n[e].dp += r.dp[e] ?? 0), i === 0 && (n[e].wins++, n[e].firsts++));
    });
  let r = [...n].sort(
    (t, n) => (e.n === 2 ? n.wins - t.wins : n.pts - t.pts) || n.firsts - t.firsts || n.dp - t.dp,
  );
  if (e.forfeit) {
    let t = e.forfeit;
    return [
      ...r.filter((e) => e.idx === t.winner),
      ...r.filter((e) => e.idx !== t.winner && e.idx !== t.loser),
      ...r.filter((e) => e.idx === t.loser),
    ];
  }
  return r;
}
function kt(e) {
  return (e.n === 2 && Ot(e).some((t) => t.wins >= e.need)) || e.games.length >= Et(e);
}
function At(e) {
  return e.n === 2
    ? Ot(e)
        .filter((t) => t.wins === e.need - 1)
        .map((e) => e.idx)
    : e.games.length === Et(e) - 1
      ? [-1]
      : [];
}
var jt = (e) => St.filter((t) => !e.games.some((e) => e.field === t)),
  Mt = (e) => e.games[e.games.length - 1].ranking[e.n - 1];
function Nt(e, t) {
  let n = jt(e);
  return t && n.includes(t) ? t : n[Math.floor(Math.random() * n.length)];
}
var Pt = (e, t) => {
    let n = document.createElement(`div`);
    return ((n.className = `to-ov ${e}`), (n.innerHTML = t), document.body.appendChild(n), n);
  },
  Ft = (e) => new Promise((t) => setTimeout(t, e)),
  It = async (e) => {
    (e.classList.add(`out`), await Ft(260), e.remove());
  };
async function Lt(e, t) {
  let n = Pt(
    `se-ov`,
    `<div class="to-box wide"><div class="to-title">${g(t)}</div><p class="to-sub">第1戦の分野を、ルーレットで決めます！</p><div class="se-wheel"></div><div class="to-msg"></div></div>`,
  );
  (await Ft(500),
    await tt(
      n.querySelector(`.se-wheel`),
      St.map((e) => `${Tt[e]} ${e === `rel` ? `相対論` : Ct[e]}`),
      St.indexOf(e),
      { colors: St.map((e) => wt[e]), size: Math.min(300, innerWidth - 70), ms: 5200 },
    ));
  let r = n.querySelector(`.to-msg`);
  ((r.innerHTML = `<span class="se-fieldbig" style="--fc:${wt[e]}">${Tt[e]} ${Ct[e]}</span>`),
    await Ft(1500),
    await It(n));
}
async function Rt(e, t, n, r) {
  let i = jt(e),
    a = St.map(
      (e) =>
        `<button class="se-tile${i.includes(e) ? `` : ` used`}" data-f="${e}" style="--fc:${wt[e]}" ${i.includes(e) ? `` : `disabled`}><b>${Tt[e]}</b><span>${Ct[e]}</span>${i.includes(e) ? `` : `<small>使用済み</small>`}</button>`,
    ).join(``),
    o = Pt(
      `se-ov`,
      `<div class="to-box wide"><div class="to-title">第${e.games.length + 1}戦の分野</div>
    <p class="to-sub">${n ? `前の対戦で下位だった<b>あなた</b>が選びます。得意な分野で取り返そう！` : `前の対戦で下位だった<b>${g(t)}</b>が選んでいます…`}</p>
    <div class="se-tiles">${a}</div><div class="to-msg"></div></div>`,
    ),
    s;
  if (n)
    s = await new Promise((e) =>
      o
        .querySelectorAll(`.se-tile:not(.used)`)
        .forEach((t) => t.addEventListener(`click`, () => e(t.dataset.f))),
    );
  else {
    s = r ?? i[0];
    let e = (e) => o.querySelector(`.se-tile[data-f="${e}"]`);
    for (let t = 0; t < 7; t++) {
      let t = i[Math.floor(Math.random() * i.length)];
      e(t).classList.add(`hover`);
      try {
        O(`tick`);
      } catch {}
      (await Ft(260), e(t).classList.remove(`hover`));
    }
  }
  o.querySelector(`.se-tile[data-f="${s}"]`).classList.add(`picked`);
  try {
    O(`buy`);
  } catch {}
  return (
    (o.querySelector(`.to-msg`).innerHTML =
      `<span class="se-fieldbig" style="--fc:${wt[s]}">${Tt[s]} ${Ct[s]}</span>`),
    await Ft(1500),
    await It(o),
    s
  );
}
async function zt(e, t) {
  let n = e.games.length + 1,
    r = Ot(e),
    i = At(e),
    a =
      e.n === 2
        ? `${e.names.map((e, t) => `${g(e)} <b>${r.find((e) => e.idx === t).wins}</b>`).join(` − `)}`
        : r.map((t) => `${g(e.names[t.idx])} ${t.pts}点`).join(`　`),
    o = n === Et(e),
    s =
      e.n === 2
        ? i.length === 2
          ? `最終戦！ 勝ったほうが優勝`
          : i.length === 1
            ? `${g(e.names[i[0]])} マッチポイント！`
            : ``
        : o
          ? `最終戦！`
          : ``,
    c = Pt(
      `se-ov se-title`,
      `<div class="se-tt"><div class="se-k">第${n}戦</div><div class="se-of">${e.n === 2 ? `${e.need}勝先取` : `全${Et(e)}戦`}</div>
    <div class="se-score">${a}</div><div class="se-field" style="--fc:${wt[t]}">${Tt[t]} ${Ct[t]}</div>
    ${s ? `<div class="se-mp">${s}</div>` : ``}</div>`,
    );
  try {
    O(`turn`);
  } catch {}
  (s &&
    setTimeout(() => {
      gt(300, `#fee2e2`);
      try {
        O(`attack`);
      } catch {}
    }, 900),
    c.addEventListener(`click`, () => c.classList.add(`out`)),
    await Ft(s ? 2800 : 2100),
    await It(c));
}
function Bt(e, t) {
  let n = Ot(e)
      .map((n, r) => {
        let i =
          e.n === 2
            ? Array.from(
                { length: e.need },
                (t, r) =>
                  `<i class="se-star${r < n.wins ? ` on` : ``}${r === n.wins - 1 && e.games[e.games.length - 1]?.ranking[0] === n.idx ? ` new` : ``}">★</i>`,
              ).join(``)
            : `<b class="se-pts">${n.pts}点</b>`;
        return `<div class="se-row${n.idx === t ? ` me` : ``}"><span class="se-rk">${r + 1}</span><span class="se-nm">${g(e.names[n.idx])}</span><span class="se-marks">${i}</span></div>`;
      })
      .join(``),
    r = Array.from({ length: Et(e) }, (t, n) => {
      let r = e.games[n];
      return r
        ? `<div class="se-h" style="--fc:${wt[r.field]}"><small>第${n + 1}戦</small><b>${Tt[r.field]}</b><span>${g(e.names[r.ranking[0]].replace(/（Lv\.\d+）/, ``))}</span></div>`
        : `<div class="se-h empty"><small>第${n + 1}戦</small><b>？</b></div>`;
    }).join(``);
  return `<div class="box se-board"><h2>🏆 ${e.n === 2 ? `${e.need}勝先取` : `全${Et(e)}戦（順位点 ${Dt(e.n).join(`・`)}）`}</h2>${n}<div class="se-hist">${r}</div></div>`;
}
async function Vt(e, t) {
  let n = Ot(e),
    r = n[0].idx,
    i = r === t,
    a = Pt(
      `se-ov se-champ`,
      `<div class="se-cbox"><div class="se-trophy">🏆</div><div class="se-ck">${i ? `優勝！` : `優勝`}</div>
    <div class="se-cname">${g(e.names[r])}</div>
    <div class="se-csum">${e.n === 2 ? `${n[0].wins} − ${n[1].wins}` : `${n[0].pts}点`}・${e.games.length}戦</div>
    <div class="se-chist">${e.games.map((t, n) => `<span style="--fc:${wt[t.field]}">第${n + 1}戦 ${Tt[t.field]} ${g(e.names[t.ranking[0]].replace(/（Lv\.\d+）/, ``))}</span>`).join(``)}</div>
    <div class="small">タップで閉じる</div></div>`,
    );
  (gt(700), _t(`#ffd66b`));
  try {
    O(`discovery`);
  } catch {}
  (i && vt(10),
    await new Promise((e) => {
      (a.addEventListener(`click`, () => e()), setTimeout(e, 9e3));
    }),
    await It(a));
}
function Ht(e, t, n, r, i = []) {
  if (e.done || e.games.length >= Et(e)) return;
  let a = r
    .map((e, t) => t)
    .filter((e) => e !== n)
    .sort((e, t) => Number(i.includes(e)) - Number(i.includes(t)) || r[t] - r[e]);
  (e.games.push({ field: t, ranking: [n, ...a], dp: [...r] }), (e.nextField = null), (e.done = kt(e)));
}
function Ut(e) {
  let t = 0x811c9dc5;
  for (let n = 0; n < e.length; n++) ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619) >>> 0));
  return St[t % St.length];
}
var Wt = {
  mech: {
    top: [
      { id: `M09`, n: 69, wr: 0.768, round: 7.9 },
      { id: `M30`, n: 20, wr: 0.7, round: 12.1 },
      { id: `M02`, n: 61, wr: 0.689, round: 3.9 },
      { id: `M23`, n: 69, wr: 0.623, round: 6.9 },
      { id: `N04`, n: 113, wr: 0.611, round: 11.9 },
      { id: `N10`, n: 61, wr: 0.607, round: 0.3 },
      { id: `M12`, n: 109, wr: 0.606, round: 3.8 },
      { id: `M06`, n: 145, wr: 0.593, round: 4.5 },
    ],
    resWin: 2.4,
    resLose: 1.9,
    games: 240,
    updated: `2026-12-07`,
  },
  heat: {
    top: [
      { id: `H08`, n: 114, wr: 0.728, round: 8.6 },
      { id: `H22`, n: 24, wr: 0.708, round: 9 },
      { id: `H04`, n: 46, wr: 0.63, round: 0.3 },
      { id: `N09`, n: 21, wr: 0.619, round: 6.3 },
      { id: `N05`, n: 108, wr: 0.611, round: 9.2 },
      { id: `H39`, n: 74, wr: 0.595, round: 3.8 },
      { id: `H14`, n: 73, wr: 0.589, round: 5.9 },
      { id: `N06`, n: 102, wr: 0.588, round: 8.3 },
    ],
    resWin: 3.5,
    resLose: 3.3,
    games: 240,
    updated: `2026-12-07`,
  },
  elec: {
    top: [
      { id: `E58`, n: 26, wr: 0.692, round: 16 },
      { id: `E43`, n: 93, wr: 0.688, round: 8.4 },
      { id: `E41`, n: 131, wr: 0.641, round: 8.3 },
      { id: `N05`, n: 53, wr: 0.623, round: 15.3 },
      { id: `E48`, n: 73, wr: 0.589, round: 9.7 },
      { id: `N10`, n: 102, wr: 0.578, round: 0.5 },
      { id: `N06`, n: 23, wr: 0.565, round: 12.1 },
      { id: `E37`, n: 239, wr: 0.561, round: 1.4 },
    ],
    resWin: 4,
    resLose: 3.2,
    games: 240,
    updated: `2026-12-07`,
  },
  mag: {
    top: [
      { id: `E73`, n: 164, wr: 0.628, round: 4.2 },
      { id: `N06`, n: 175, wr: 0.623, round: 8.6 },
      { id: `E67`, n: 196, wr: 0.617, round: 6.4 },
      { id: `N05`, n: 148, wr: 0.595, round: 10.4 },
      { id: `E62`, n: 76, wr: 0.579, round: 8.8 },
      { id: `E16`, n: 154, wr: 0.571, round: 3 },
      { id: `E02`, n: 155, wr: 0.561, round: 7.1 },
      { id: `E14`, n: 83, wr: 0.554, round: 6.5 },
    ],
    resWin: 3.5,
    resLose: 3.1,
    games: 320,
    updated: `2026-12-07`,
    deck: [`N01`, `N01`, `N01`, `N01`, `N02`, `N03`, `N09`, `N09`, `S06`, `S06`],
    deckWR: 0.575,
  },
  wave: {
    top: [
      { id: `W03`, n: 96, wr: 0.854, round: 1.1 },
      { id: `W09`, n: 223, wr: 0.812, round: 6.2 },
      { id: `W07`, n: 223, wr: 0.776, round: 5.7 },
      { id: `N06`, n: 96, wr: 0.771, round: 9.5 },
      { id: `W01`, n: 304, wr: 0.704, round: 2.2 },
      { id: `N05`, n: 46, wr: 0.696, round: 10.4 },
      { id: `W23`, n: 249, wr: 0.647, round: 3.1 },
      { id: `W04`, n: 143, wr: 0.622, round: 6.7 },
    ],
    resWin: 3.4,
    resLose: 2.7,
    games: 560,
    updated: `2026-12-07`,
    mul: {
      econ: 1.5,
      dp: 1.2,
      aggro: 1.1,
      research: 1.16,
      unit: 0.65,
      synergy: 1.13,
      buff: 1.33,
      paperLate: 0.76,
    },
    mulWR: 0.56,
  },
  atom: {
    top: [
      { id: `N06`, n: 33, wr: 0.697, round: 7.8 },
      { id: `A12`, n: 99, wr: 0.606, round: 5.5 },
      { id: `A42`, n: 144, wr: 0.597, round: 6.4 },
      { id: `A46`, n: 51, wr: 0.588, round: 4.1 },
      { id: `A33`, n: 370, wr: 0.581, round: 3.2 },
      { id: `N09`, n: 40, wr: 0.575, round: 2.9 },
      { id: `A27`, n: 269, wr: 0.565, round: 1.8 },
      { id: `A35`, n: 79, wr: 0.557, round: 3 },
    ],
    resWin: 1.4,
    resLose: 1.3,
    games: 640,
    updated: `2026-12-07`,
    deck: [`N01`, `N01`, `N02`, `N03`, `N03`, `N09`, `S10`, `S10`, `S11`, `S11`],
    deckWR: 0.619,
    mul: {
      econ: 1.05,
      dp: 0.93,
      aggro: 0.86,
      research: 1.04,
      unit: 1.2,
      synergy: 1.09,
      buff: 1.1,
      paperLate: 0.84,
    },
    mulWR: 0.575,
  },
  rel: {
    top: [
      { id: `R21`, n: 90, wr: 0.711, round: 1.4 },
      { id: `N06`, n: 141, wr: 0.66, round: 9.5 },
      { id: `R13`, n: 227, wr: 0.648, round: 7.5 },
      { id: `N09`, n: 30, wr: 0.633, round: 4.4 },
      { id: `R16`, n: 121, wr: 0.62, round: 7 },
      { id: `R09`, n: 309, wr: 0.612, round: 5.2 },
      { id: `R10`, n: 119, wr: 0.605, round: 5.9 },
      { id: `N10`, n: 25, wr: 0.6, round: 2.7 },
    ],
    resWin: 2.9,
    resLose: 2.3,
    games: 240,
    updated: `2026-12-07`,
  },
};
function Gt(e) {
  let t = 0x6a09e667,
    n = 0xbb67ae85,
    r = 0x3c6ef372,
    i = 0xa54ff53a;
  for (let a = 0; a < e.length; a++) {
    let o = e.charCodeAt(a);
    ((t = n ^ Math.imul(t ^ o, 597399067)),
      (n = r ^ Math.imul(n ^ o, 0xab0e9789)),
      (r = i ^ Math.imul(r ^ o, 951274213)),
      (i = t ^ Math.imul(i ^ o, 0xa1e38b93)));
  }
  return (
    (t = Math.imul(r ^ (t >>> 18), 597399067)),
    (n = Math.imul(i ^ (n >>> 22), 0xab0e9789)),
    (r = Math.imul(t ^ (r >>> 17), 951274213)),
    (i = Math.imul(n ^ (i >>> 19), 0xa1e38b93)),
    [(t ^ n ^ r ^ i) >>> 0, (n ^ t) >>> 0, (r ^ t) >>> 0, (i ^ t) >>> 0]
  );
}
function Kt(e) {
  let [t, n, r, i] = e;
  ((t >>>= 0), (n >>>= 0), (r >>>= 0), (i >>>= 0));
  let a = (t + n) | 0;
  ((t = n ^ (n >>> 9)), (n = (r + (r << 3)) | 0), (r = (r << 21) | (r >>> 11)), (i = (i + 1) | 0));
  let o = (a + i) | 0;
  return (
    (r = (r + o) | 0),
    (e[0] = t >>> 0),
    (e[1] = n >>> 0),
    (e[2] = r >>> 0),
    (e[3] = i >>> 0),
    (o >>> 0) / 4294967296
  );
}
function qt(e, t) {
  return Math.floor(Kt(e) * t);
}
function Jt(e, t) {
  for (let n = t.length - 1; n > 0; n--) {
    let r = qt(e, n + 1),
      i = t[n];
    ((t[n] = t[r]), (t[r] = i));
  }
}
var Yt = new Set([...Array.from({ length: 16 }, (e, t) => `S${16 + t}`), `S35`, `S36`]),
  Xt = { N02: 1, N10: 2, N04: 1, ...Object.fromEntries([...Yt].map((e) => [e, 2])) };
function Zt(e) {
  let t = { N01: 6, N02: 1, N03: 2, N09: 2 };
  for (let n of Qt[e] ?? []) Yt.has(n) || (t[n] = 2);
  return t;
}
var Qt = {
    mech: [`S01`, `S02`, `S16`, `S17`],
    heat: [`S03`, `S18`, `S19`, `S32`],
    elec: [`S04`, `S05`, `S20`, `S21`],
    mag: [`S06`, `S07`, `S22`, `S23`],
    wave: [`S08`, `S09`, `S24`, `S25`],
    atom: [`S10`, `S11`, `S26`, `S27`],
    rel: [`S12`, `S13`, `S28`, `S29`],
    qnt: [`S14`, `S15`, `S30`, `S31`],
    fluid: [`S33`, `S34`, `S35`, `S36`],
  },
  $t = Wt;
function en(e) {
  let t = $t[e]?.deck;
  if (!t || t.length !== 10) return null;
  let n = Zt(e);
  for (let e of new Set(t)) if (t.filter((t) => t === e).length > (n[e] ?? 0)) return null;
  return [...t];
}
function tn(e) {
  return en(e) || nn(e);
}
function nn(e) {
  let t = (Qt[e] ?? []).filter((e) => Number(e.slice(1)) <= 15),
    n = t.length === 1 ? [t[0], `N09`, `N03`] : t.length ? [t[0], t[1], `N09`] : [`N01`, `N09`, `N03`];
  return [...[, , , , ,].fill(`N01`), `N02`, `N03`, ...n];
}
var rn = { 2: [0, 2], 3: [0, 1, 2], 4: [0, 0, 1, 1] };
function an(e, t = {}) {
  let n = { ...on, ...t },
    r = n.fieldsFixed?.length === 1 ? n.fieldsFixed[0] : null;
  return n.seatJ ?? (e === 2 && r ? n.seatJByField?.[r] : void 0) ?? rn[e] ?? [];
}
var on = {
    target: 24,
    researchCost: 2,
    researchDp: 1,
    discoveryDp: 2,
    maxRounds: 40,
    fieldMax: 5,
    handSize: 5,
    autoMeasure: !0,
    paperCap: 7,
    starter: `M05`,
    fieldsPerGame: 1,
    subset: 0,
    marketSize: 5,
    themeCount: 3,
    themeFrom: 3,
    marketMode: `even`,
    blackMarket: !0,
    measureSpend: !0,
    magAttNoMeasure: !0,
    lawEvery: 3,
    themeBonus: 0,
    shelfCopies: 0,
    discMode: `themes`,
    themeClaimMax: 99,
    themeAdd: 0,
    themeResearchCost: 1,
    adjacentAttack: !0,
    carryHalf: !0,
    carryCeil: !0,
    catchUp: [5, 1],
    trashBuy: !0,
    shield: !0,
    keepOne: !0,
    shieldDevice: !0,
    paperDisc: !0,
    paperEscalate: !0,
    elecConvert: 2,
    confTheme: !0,
    heatEntDiff: !1,
    resCap: 10,
    resDecay: 1,
    resSpendCap: 4,
    resUnitCap: 2,
    qLevels: !0,
    qSpont: !0,
    qExciteCap: 99,
    qHitExcite: !0,
    resPowMeasure: !0,
    dealMaterial: !1,
    baseShelf: 0,
    shelfDiscount: 0,
    shelfMode: `late`,
    shelfRound: 4,
    starterByField: {
      mech: `M05`,
      heat: `H05`,
      elec: `E46`,
      mag: `E08`,
      wave: `W05`,
      atom: `E05`,
      rel: `R05`,
      qnt: `Q12`,
      fluid: `F02`,
    },
    fieldShelf: {
      mech: [`S01`, `S02`, `S16`, `S17`],
      heat: [`S03`, `S18`, `S19`, `S32`],
      elec: [`S04`, `S05`, `S20`, `S21`],
      mag: [`S06`, `S07`, `S22`, `S23`],
      wave: [`S08`, `S09`, `S24`, `S25`],
      atom: [`S10`, `S11`, `S26`, `S27`],
      rel: [`S12`, `S13`, `S28`, `S29`],
      qnt: [`S14`, `S15`, `S30`, `S31`],
      fluid: [`S33`, `S34`, `S35`, `S36`],
    },
    seatJByField: {
      mech: [0, 1],
      heat: [0, 2],
      elec: [0, 1],
      mag: [0, 4],
      wave: [0, 2],
      atom: [0, 3],
      rel: [0, 2],
      qnt: [0, 1],
      fluid: [0, 1],
    },
  },
  sn = `8f-2`,
  cn = { mech: `JM`, elec: `JE`, atom: `JA`, rel: `JR`, fluid: `JF` },
  ln = [`N01`, `N02`];
function un(e) {
  let t = s(e);
  return (
    Object.values(t.fx ?? {})
      .flatMap((e) => (Array.isArray(e) ? e : []))
      .filter((e) => Array.isArray(e))
      .some((e) => typeof e[0] == `string` && /^(dmg_|destroy_unit)/.test(e[0])) ||
    (t.type === `particle` && (t.power ?? 0) >= 4)
  );
}
function dn(e, t) {
  return (Jt(e, t), t);
}
function fn() {
  return {
    waves: 0,
    resonateAll: !1,
    resHappened: !1,
    noent: !1,
    heads: !1,
    waveDisc: 0,
    lastPlayable: null,
    researched: !1,
    measured: !1,
    acted: [],
    cloud: {},
    ant: {},
    buys: 0,
  };
}
var pn = class r {
    s;
    deciders;
    onEvent = () => {};
    stepHook = null;
    async step(e) {
      let t = this.s.log[this.s.log.length - 1];
      this.stepHook && t && (await this.stepHook(t, e));
    }
    constructor(e, t) {
      ((this.s = e), (this.deciders = t));
    }
    static create(e, n, i, o = {}) {
      let c = Gt(n),
        l = { ...on, ...o },
        u = [],
        f = null;
      if (l.fieldsFixed?.length) f = [...l.fieldsFixed];
      else if (l.fieldsPerGame && l.fieldsPerGame < m.length) {
        let e = [...m];
        (Jt(c, e), (f = e.slice(0, l.fieldsPerGame)));
      }
      let p = d().filter(
          (e) =>
            !e.startsWith(`N`) &&
            !e.startsWith(`S`) &&
            s(e).field !== `neutral` &&
            s(e).type !== `junk` &&
            (!f || f.includes(s(e).field)),
        ),
        h = p;
      if (l.subset && f && f.length === 1 && p.length > l.subset) {
        let e = [...p];
        (Jt(c, e), (h = e.slice(0, l.subset)));
      }
      for (let e of _) p.includes(e) && !h.includes(e) && (h = [...h, e]);
      let g = h.filter((e) => s(e).type === `law`);
      l.lawEvery && (h = h.filter((e) => s(e).type !== `law`));
      for (let e of h) u.push(e, e);
      if ((Jt(c, u), l.marketMode === `lateAttack`)) {
        let e = u.filter((e) => un(e)),
          t = u.filter((e) => !un(e)),
          n = t.splice(0, Math.floor(t.length / 2));
        ((u.length = 0), u.push(...dn(c, [...e, ...n]), ...t));
      }
      let v = e.map((e, t) => {
          let n = (f?.length === 1 ? l.starterByField?.[f[0]] : void 0) ?? l.starter,
            r = l.decks?.[t],
            i = r?.length
              ? [...r]
              : f?.length === 1
                ? tn(f[0])
                : n
                  ? [...[, , , , , ,].fill(`N01`), n, `N02`]
                  : [...Array(7).fill(`N01`), `N02`],
            a = [];
          if (l.openBatteries !== !1)
            for (let e = 0; e < 4; e++) {
              let e = i.indexOf(`N01`);
              if (e < 0) break;
              a.push(i.splice(e, 1)[0]);
            }
          return (
            Jt(c, i),
            {
              idx: t,
              name: e,
              dp: 0,
              J: 0,
              nextJ: 0,
              carryCap: 0,
              deck: i,
              hand: a,
              discard: [],
              played: [],
              field: [],
              resLast: !1,
              wavesLast: 0,
              ncUsed: !1,
              quarkDone: !1,
              researchCount: 0,
              researchDp: 0,
              turns: 0,
              bought: [],
              discovered: [],
            }
          );
        }),
        y = qt(c, e.length),
        b = e.map((t, n) => (y + n) % e.length);
      l.startOrder &&
        l.startOrder.length === e.length &&
        new Set(l.startOrder).size === e.length &&
        l.startOrder.every((t) => t >= 0 && t < e.length) &&
        (b = [...l.startOrder]);
      let x =
        l.seatJ ??
        (e.length === 2 && f?.length === 1 ? l.seatJByField?.[f[0]] : void 0) ??
        rn[e.length] ??
        [];
      b.forEach((e, t) => {
        v[e].nextJ = x[t] ?? 0;
      });
      let S = {
        seed: n,
        rng: c,
        params: l,
        players: v,
        order: b,
        curPos: 0,
        round: 0,
        market: [],
        mdeck: u,
        law: null,
        lawOwner: null,
        fields: f ?? [...m],
        seen: [],
        uidNext: 1,
        turn: fn(),
        finished: !1,
        winner: null,
        log: [],
      };
      b.forEach((e, t) => {
        x[t] &&
          S.log.push({ round: 0, player: e, text: `後の番なので、最初のターンに+${x[t]}J`, kind: `info` });
      });
      for (let e = 0; e < (l.marketSize ?? 6); e++) S.market.push(r.drawMarket(S));
      l.baseShelf && (S.base = _.flatMap((e) => Array(l.baseShelf).fill(e)));
      let C = f?.length === 1 ? l.fieldShelf?.[f[0]] : void 0;
      if ((C?.length && ((S.base = [...C]), (S.baseUnlimited = !0)), l.blackMarket && f?.length === 1)) {
        let e = new Set(S.base ?? []);
        S.black = p.filter((t) => ![`law`, `paper`, `junk`].includes(s(t).type) && !e.has(t)).sort();
      }
      if (l.lawEvery && g.length) {
        ((S.lawPool = g), (S.law = g[qt(c, g.length)]), (S.lawOwner = null));
        let e = g.filter((e) => e !== S.law);
        ((S.lawNext = e.length ? e[qt(c, e.length)] : S.law), (S.lawAt = l.lawEvery));
      }
      let ee = l.themeCount ?? 3;
      if (ee > 0) {
        let n = (f?.length === 1 ? l.starterByField?.[f[0]] : void 0) ?? l.starter,
          r = new Set([
            ...h,
            ...(l.baseShelf ? _ : []),
            `N01`,
            `N02`,
            ...(n ? [n] : []),
            `N03`,
            `N09`,
            `N10`,
          ]);
        [...t, ...(l.baseShelf ? _ : []), ...(n ? [n] : [])];
        let i = new Set([...r, ...p.filter((e) => s(e).type !== `law`)]),
          o = new Set(d()),
          u = (e) => {
            let [t, n] = s(e).parents;
            return (
              o.has(t) &&
              o.has(n) &&
              s(t).type === s(n).type &&
              s(t).field !== `neutral` &&
              s(n).field !== `neutral`
            );
          },
          m = a.filter((e) => u(e) && s(e).parents.some((e) => (l.themeGuest ? r : i).has(e)));
        Jt(c, m);
        let g = m.filter((e) => s(e).parents.every((e) => (l.themeGuest ? r : i).has(e))),
          y = m.filter((e) => !g.includes(e)),
          b = [],
          x = new Set(),
          C = (e, t) => {
            for (let n of e) {
              if (b.length >= t) break;
              let [e, r] = s(n).parents;
              x.has(e) || x.has(r) || (b.push(n), x.add(e), x.add(r));
            }
          },
          w = l.shelfMode ?? `all`,
          te = (e, t) => C(e, t),
          ne = (e) => s(e).parents.reduce((e, t) => e + (s(t).cost ?? 0), 0);
        if (ee === 3 && !l.themeGuest && g.length >= 3) {
          let e = [...g].sort((e, t) => ne(e) - ne(t)),
            t = Math.ceil(e.length / 3);
          for (let n of [e.slice(0, t), e.slice(t, 2 * t), e.slice(2 * t)]) {
            let e = b.length;
            (C(dn(c, n), e + 1), b.length === e && te(dn(c, n), e + 1));
          }
          b.sort((e, t) => ne(e) - ne(t));
        }
        if (
          (w === `none` || !l.themeGuest
            ? (C(g, ee), te(g, ee), C(y, ee))
            : (C(g, ee - 1), C(y, ee), C(g, ee)),
          (S.themes = b.map((e) => {
            let [t, n] = s(e).parents;
            return { d: e, a: t, b: n, by: null };
          })),
          l.themeAdd &&
            ((S.themeRest = g.filter((e) => !b.includes(e))),
            (S.themeField = [...i]),
            (S.themeMax = Math.min(l.themeAdd, S.themes.length + (e.length === 2 ? 2 : 1)))),
          l.confTheme &&
            !S.themeRest &&
            ((S.themeRest = g.filter((e) => !b.includes(e))), (S.themeField = [...i])),
          !l.themeGuest)
        ) {
          for (let e of S.themes)
            for (let t of [e.a, e.b])
              if (!r.has(t) && i.has(t)) {
                for (let e = 0; e < 2; e++) S.mdeck.splice(qt(c, S.mdeck.length + 1), 0, t);
                r.add(t);
              }
        }
        if (l.dealMaterial && S.themes.length) {
          let e = (e, t) =>
              [e, t]
                .filter((e) => ![`N01`, `N02`].includes(e) && (s(e).cost ?? 0) <= 3)
                .sort((e, t) => (s(e).cost ?? 0) - (s(t).cost ?? 0)),
            t = S.themes.findIndex((t) => e(t.a, t.b).length > 0);
          if (t < 0) {
            let n = new Set(S.themes.slice(0, -1).flatMap((e) => [e.a, e.b])),
              a = (t) => {
                let [n, r] = s(t).parents;
                return !b.includes(t) && e(n, r).length > 0;
              },
              o = g.find((e) => {
                let [t, r] = s(e).parents;
                return a(e) && !n.has(t) && !n.has(r);
              });
            if (o) {
              let [e, n] = s(o).parents;
              ((S.themes[S.themes.length - 1] = { d: o, a: e, b: n, by: null }), (t = S.themes.length - 1));
              for (let t of [e, n])
                if (!r.has(t) && i.has(t)) {
                  for (let e = 0; e < 2; e++) S.mdeck.splice(qt(c, S.mdeck.length + 1), 0, t);
                  r.add(t);
                }
            }
          }
          if (t >= 0) {
            let r = S.themes[t],
              i = e(r.a, r.b)[0];
            S.dealt = i;
            for (let e of v) {
              let t = n ? e.deck.indexOf(n) : -1;
              t >= 0 ? (e.deck[t] = i) : e.deck.splice(qt(c, e.deck.length + 1), 0, i);
            }
            if (n && !h.includes(n) && S.themes.some((e) => e.a === n || e.b === n))
              for (let e = 0; e < 2; e++) S.mdeck.splice(qt(c, S.mdeck.length + 1), 0, n);
          }
        }
        ((S.shelf = []), (S.shelfLater = []));
        for (let t of S.themes)
          for (let n of [t.a, t.b]) {
            if (n === `N01` || n === `N02`) continue;
            let t = !r.has(n);
            if (w === `none`) continue;
            if (w === `guest`) {
              t && S.shelf.push(n);
              continue;
            }
            let i = w === `late` ? S.shelfLater : S.shelf;
            for (let t = 0; t < (l.shelfCopies || e.length); t++) i.push(n);
            t && i.push(n);
          }
      }
      if (
        (S.themeRest &&
          (S.themePool = [...new Set([...h, ...S.mdeck, `N01`, `N02`, ...(S.dealt ? [S.dealt] : [])])]),
        l.confTheme && S.themes && S.themeRest)
      ) {
        let e = [...S.themeRest],
          t = new Set(S.themes.flatMap((e) => [e.a, e.b])),
          n = new Set(S.themePool ?? []),
          r = [];
        for (; e.length;) {
          let i = (e) => s(e).parents.every((e) => n.has(e)),
            a = (e) => s(e).parents.every((e) => !t.has(e)),
            o = e.findIndex((e) => i(e) && a(e));
          (o < 0 && (o = e.findIndex(i)), o < 0 && (o = e.findIndex(a)), o < 0 && (o = 0));
          let c = e.splice(o, 1)[0];
          r.push(c);
          for (let e of s(c).parents) t.add(e);
        }
        S.themeOrder = r;
      }
      let w = new r(S, i);
      for (let e of v) w.draw(e, Math.max(0, l.handSize - e.hand.length));
      return w;
    }
    static drawMarket(e) {
      if (e.params.marketMode === `spread` && e.market.filter((e) => (s(e).cost ?? 0) <= 3).length < 2) {
        for (let t = e.mdeck.length - 1; t >= 0; t--)
          if ((s(e.mdeck[t]).cost ?? 0) <= 3) return e.mdeck.splice(t, 1)[0];
      }
      if (e.params.marketMode === `even`) {
        let t = (e) => (e <= 3 ? 0 : e <= 5 ? 1 : 2),
          n = Math.min(12, e.mdeck.length),
          r = e.mdeck.length - 1,
          i = -1 / 0;
        for (let a = 0; a < n; a++) {
          let n = e.mdeck.length - 1 - a,
            o = s(e.mdeck[n]),
            c = e.market.filter((e) => s(e).type === o.type).length,
            l = e.market.filter((e) => t(s(e).cost ?? 0) === t(o.cost ?? 0)).length,
            u = (c === 0 ? 2 : -c) + (l === 0 ? 1.5 : -0.5 * l) - 0.05 * a;
          u > i && ((i = u), (r = n));
        }
        return e.mdeck.splice(r, 1)[0];
      }
      if (e.params.marketMode === `balance`)
        for (let t = 0; t < e.mdeck.length; t++) {
          let t = e.mdeck[e.mdeck.length - 1];
          if (e.market.filter((e) => s(e).type === s(t).type).length < 2) return e.mdeck.pop();
          e.mdeck.unshift(e.mdeck.pop());
        }
      return e.mdeck.pop();
    }
    get cur() {
      return this.s.players[this.s.order[this.s.curPos]];
    }
    get t() {
      return this.s.turn;
    }
    p(e) {
      return this.s.players[e];
    }
    defType(e) {
      return s(e).type;
    }
    onFx = null;
    onTurnStart = null;
    fxSnap() {
      let e = new Map();
      for (let t of this.s.players)
        for (let n of t.field)
          e.set(n.uid, {
            pw: s(n.card).power === null ? 0 : this.power(n),
            dmg: n.dmg,
            hp: this.hp(n),
            card: n.card,
            owner: n.owner,
          });
      return {
        pl: this.s.players.map((e) => ({
          J: e.J,
          dp: e.dp,
          hand: e.hand.length,
          ent: e.discard.filter((e) => e === `ENT`).length,
        })),
        units: e,
      };
    }
    fxEmit(e, t, n, r, i, a = []) {
      if (!this.onFx) return;
      let o = this.fxSnap(),
        s = [...a];
      this.s.players.forEach((n, r) => {
        let i = e.pl[r],
          a = o.pl[r];
        (r === t &&
          (a.J !== i.J &&
            s.push({ player: r, text: `${a.J > i.J ? `+` : `−`}${Math.abs(a.J - i.J)}J`, good: a.J > i.J }),
          a.hand > i.hand && s.push({ player: r, text: `${a.hand - i.hand}枚引いた`, good: !0 })),
          a.dp > i.dp && s.push({ player: r, text: `+${a.dp - i.dp}点`, good: !0 }),
          a.ent > i.ent && s.push({ player: r, text: `エントロピー+${a.ent - i.ent}`, good: !1 }),
          a.ent < i.ent && r === t && s.push({ player: r, text: `エントロピー−${i.ent - a.ent}`, good: !0 }));
      });
      for (let [t, n] of e.units) {
        let e = o.units.get(t),
          r = { uid: t, card: n.card, player: n.owner };
        e
          ? (e.dmg > n.dmg && s.push({ ...r, text: `${e.dmg - n.dmg}ダメージ`, good: !1 }),
            e.pw !== n.pw &&
              s.push({
                ...r,
                text: `力${e.pw > n.pw ? `+` : `−`}${Math.abs(e.pw - n.pw)}`,
                good: e.pw > n.pw,
              }),
            e.hp !== n.hp &&
              s.push({
                ...r,
                text: `耐久${e.hp > n.hp ? `+` : `−`}${Math.abs(e.hp - n.hp)}`,
                good: e.hp > n.hp,
              }))
          : s.push({ ...r, text: `破壊`, good: !1 });
      }
      s.length && this.onFx({ player: t, src: n, tag: r, srcUid: i, items: s });
    }
    curUnitUid = null;
    repelKill = !1;
    fxAbort = !1;
    lastDiscarded = null;
    async runFx(e, t, n, r, i) {
      if (!t?.length) return;
      this.curUnitUid = i;
      let a = this.onFx ? this.fxSnap() : null,
        o = this.s.log.length;
      this.fxAbort = !1;
      for (let r of t) {
        if (this.fxAbort) break;
        await this.act(e, r, n);
      }
      if (((this.fxAbort = !1), a)) {
        let t = this.s.log
          .slice(o)
          .filter((e) => e.kind === `coin`)
          .map((t) => ({ player: e.idx, text: t.text, good: t.text.includes(`表`) }));
        this.fxEmit(a, e.idx, n.id, r, i, t);
      }
    }
    stat = null;
    chk(e, t, n, r, i) {
      this.log(e.idx, `${n ? `✓ 発動` : `✗ 不発`}　${t.name}：${n ? r : i}`, n ? `fire` : `miss`);
    }
    st(e) {
      this.stat && (this.stat[e] = (this.stat[e] ?? 0) + 1);
    }
    fieldCap() {
      return this.fieldRule() === `mag`
        ? (this.s.params.magFieldMax ?? this.s.params.fieldMax)
        : this.s.params.fieldMax;
    }
    repelled(e) {
      if (!e.pole) return !1;
      let t = this.p(e.owner).field,
        n = t.indexOf(e);
      return [t[n - 1], t[n + 1]].some((t) => t && t.pole && t.pole === e.pole);
    }
    inPoleChain(e) {
      if (!e.pole || this.s.params.poleChain === !1) return !1;
      let t = this.p(e.owner).field,
        n = t.indexOf(e),
        r = n,
        i = n;
      for (; r > 0 && t[r - 1].pole;) r--;
      for (; i < t.length - 1 && t[i + 1].pole;) i++;
      return i - r + 1 >= 3;
    }
    fieldRule() {
      return this.s.params.fieldRules === !1 ? null : this.s.fields?.length === 1 ? this.s.fields[0] : null;
    }
    lawMod() {
      return this.s.law ? s(this.s.law).fx.lawMod : void 0;
    }
    lawKey() {
      return this.s.law ? (s(this.s.law).fx.law ?? null) : null;
    }
    log(e, t, n) {
      let r = { round: this.s.round, player: e, text: t, kind: n };
      (this.s.log.push(r), this.onEvent(r));
    }
    coin() {
      if (this.t.heads) return ((this.lastFlips = []), !0);
      let e = this.lawKey() === `coin23` ? 2 / 3 : (this.t.coinP ?? 0.5),
        t = Kt(this.s.rng) < e;
      this.lastFlips = [t];
      let n = this.cur,
        r = this.t;
      return (
        !t &&
          n &&
          this.hasFlagP(n, `coin_reroll`) &&
          (r.reroll ?? 0) < 1 &&
          ((r.reroll = (r.reroll ?? 0) + 1),
          (t = Kt(this.s.rng) < e),
          this.lastFlips.push(t),
          this.log(n.idx, `量子誤り訂正：裏だったので投げ直した → ${t ? `表` : `裏`}`, `coin`)),
        t
      );
    }
    lastFlips = [];
    coinText(e) {
      return `コイン：${this.lastFlips.length ? (e ? `表` : `裏`) : `表（必ず表）`}`;
    }
    draw(e, t) {
      for (let n = 0; n < t; n++) {
        if (!e.deck.length && !this.refill(e)) return;
        e.hand.push(e.deck.pop());
      }
    }
    refill(e) {
      if (!e.discard.length) return !1;
      let t = e.discard;
      return (
        (e.discard = []),
        Jt(this.s.rng, t),
        (e.deck = [...t, ...e.deck]),
        (e.refills = (e.refills ?? 0) + 1),
        e.refills === 1 && this.s.params.openBatteries !== !1 && Jt(this.s.rng, e.deck),
        !0
      );
    }
    opponents(e) {
      return this.s.players.filter((t) => t !== e && !t.surrendered);
    }
    leaderFirst(e) {
      return this.opponents(e).sort((e, t) => t.dp - e.dp || e.idx - t.idx);
    }
    leftOf(e) {
      let t = this.s.players.length;
      for (let n = 1; n < t; n++) {
        let r = this.s.players[(e.idx + n) % t];
        if (!r.surrendered) return r;
      }
      return this.s.players[(e.idx + 1) % t];
    }
    eraLaw() {
      let e = this.s,
        t = e.params.lawEvery;
      if (!t || !e.lawPool?.length || e.lawAt === void 0 || e.round < e.lawAt || !e.lawNext) return;
      ((e.law = e.lawNext), (e.lawOwner = null));
      let n = e.lawPool.filter((t) => t !== e.law);
      ((e.lawNext = n.length ? n[qt(e.rng, n.length)] : e.law),
        (e.lawAt = e.round + t),
        this.log(this.cur.idx, `時代が変わった：法則「${s(e.law).name}」が全員に効く`, `law`));
    }
    rightOf(e) {
      let t = this.s.players.length;
      for (let n = 1; n < t; n++) {
        let r = this.s.players[(e.idx + t - n) % t];
        if (!r.surrendered) return r;
      }
      return this.s.players[(e.idx + t - 1) % t];
    }
    researchAvailable() {
      return !this.t.researched || (this.t.extraRes ?? 0) > 0;
    }
    themesOpen() {
      return this.s.round >= (this.s.params.themeFrom ?? 0);
    }
    researchCostFor(e, t) {
      if (this.t?.researched) return 2;
      let n = this.s.params.themeResearchCost,
        r = (this.lawMod()?.research ?? 0) - (this.s.turn?.resDisc ?? 0);
      return n !== void 0 && this.themesOpen() && this.s.themes?.some((n) => S(n.a, n.b) === S(e, t))
        ? Math.max(0, n + r)
        : Math.max(+!this.s.turn?.resDisc, this.s.params.researchCost + r);
    }
    normalResearchCost() {
      if (this.t?.researched) return 2;
      let e = (this.lawMod()?.research ?? 0) - (this.s.turn?.resDisc ?? 0);
      return Math.max(+!this.s.turn?.resDisc, this.s.params.researchCost + e);
    }
    minResearchCost() {
      if (this.t?.researched) return 2;
      let e = this.s.params.themeResearchCost,
        t = (this.lawMod()?.research ?? 0) - (this.s.turn?.resDisc ?? 0),
        n = e !== void 0 && this.themesOpen() && this.s.themes?.length ? Math.max(0, e + t) : 1 / 0;
      return Math.min(this.normalResearchCost(), n);
    }
    hasFlagP(e, t) {
      return e.field.some((e) => l(s(e.card), t));
    }
    debuffBlockReason(e) {
      let t = s(e.card);
      if (this.lawKey() === `inertia` && t.type === `particle`)
        return `法則「${s(this.s.law).name}」で粒子の力は下がらない`;
      if (l(t, `inertia`)) return `${t.name}は【慣性】で力が下がらない`;
      let n = this.p(e.owner).field.find((e) => l(s(e.card), `gyro`));
      return n ? `${s(n.card).name}があるので力が下がらない` : null;
    }
    debuffImmune(e) {
      let t = s(e.card);
      return (
        (this.lawKey() === `inertia` && t.type === `particle`) ||
        l(t, `inertia`) ||
        this.hasFlagP(this.p(e.owner), `gyro`)
      );
    }
    power(e) {
      let t = s(e.card);
      if (t.power === null) return 0;
      let n = e.accel,
        r =
          t.power +
          n +
          e.temp +
          (e.cboost ?? 0) +
          (e.lv ?? 0) +
          +(this.lawKey() === `correspond` && (e.lv ?? 0) >= 4),
        i = this.p(e.owner);
      (t.base.includes(`E05`) && i.field.some((t) => t !== e && s(t.card).base.includes(`E06`)) && (r += 2),
        t.base.includes(`E09`) &&
          i.field.some(
            (e) =>
              s(e.card).type === `device` &&
              (s(e.card).field.includes(`elec`) || s(e.card).field.includes(`mag`)),
          ) &&
          (r += 1),
        t.base.includes(`M14`) && this.lawKey() === `reaction` && (r += 2),
        t.base.includes(`W09`) &&
          i.field.some((t) => t !== e && s(t.card).base.some((e) => e === `W08` || e === `W28`)) &&
          (r += 3),
        this.lawKey() === `idealgas` && t.base.some((e) => [`H05`, `H06`, `H07`].includes(e)) && (r += 1),
        l(t, `power_if_charge5`) && (i.charge ?? 0) >= 5 && (r += 2),
        e.pole &&
          this.attracted(e) &&
          (r += (this.lawKey() === `biot` ? 2 : 1) + +!!l(t, `neodymium`) + +!!this.inPoleChain(e)));
      let a = this.lawMod()?.power;
      return (
        !a ||
          (a.type && t.type !== a.type) ||
          (a.field && !t.field.includes(a.field)) ||
          (a.flag && !l(t, a.flag)) ||
          (r += a.n),
        e.pr && (r += e.pr * (l(t, `sail`) ? 2 : 1)),
        this.debuffImmune(e) || (r -= e.debuff),
        Math.max(0, r)
      );
    }
    magPow(e) {
      let t = s(e.card);
      return t.power === null || !e.pole || !this.attracted(e)
        ? 0
        : (this.lawKey() === `biot` ? 2 : 1) + +!!l(t, `neodymium`) + +!!this.inPoleChain(e);
    }
    magHp(e) {
      return !e.pole || !this.repelled(e) ? 0 : 1 + +!!l(s(e.card), `repel_hp`) + +!!this.inPoleChain(e);
    }
    hp(e) {
      let t = s(e.card),
        n = (t.hp ?? 1) + (e.shield ?? 0);
      if (
        (e.sp && this.lawKey() === `wavefn` && (n += 2),
        t.base.includes(`E06`) &&
          this.p(e.owner).field.some((t) => t !== e && s(t.card).base.includes(`E05`)) &&
          (n += 2),
        e.pole && this.repelled(e) && (n += 1 + +!!l(t, `repel_hp`) + +!!this.inPoleChain(e)),
        t.type === `particle`)
      ) {
        let t = this.p(e.owner).field,
          r = t.indexOf(e);
        for (let e of [t[r - 1], t[r + 1]]) e && l(s(e.card), `float`) && (n += 1);
      }
      let r = this.lawMod()?.hp;
      return (
        !r ||
          (r.type && t.type !== r.type) ||
          (r.base && !t.base.some((e) => r.base.includes(e))) ||
          (n += r.n),
        n
      );
    }
    lawAttackBonus(e) {
      let t = this.lawKey(),
        n = s(e.card);
      return n.power === null
        ? 0
        : (t === `coulomb` && l(n, `charged`) ? 1 : 0) +
            +(t === `gravity` && this.hp(e) >= 4) +
            (this.lawMod()?.dmg ?? 0);
    }
    unitValue(e) {
      let t = s(e.card);
      return (
        this.power(e) + this.hp(e) * 0.4 + (t.type === `device` ? 3 : 0) + (t.fx.turn?.length ?? 0) * 1.5
      );
    }
    chargeCap(e) {
      return Math.min(20, 10 + (e.chargeCapAdd ?? 0) + (this.lawKey() === `gauss` ? 5 : 0));
    }
    addCharge(e, t) {
      if (t <= 0) return;
      let n = e.charge ?? 0;
      ((e.charge = Math.min(this.chargeCap(e), n + t)),
        e.charge > n &&
          this.log(e.idx, `電荷+${e.charge - n}（${e.charge}／${this.chargeCap(e)}）`, `charge`));
    }
    loseCharge(e, t, n) {
      if (this.lawKey() === `conserve` || this.hasFlagP(e, `charge_guard`)) {
        this.log(n.idx, `${e.name}の電荷は減らなかった（守られている）`, `miss`);
        return;
      }
      let r = e.charge ?? 0;
      ((e.charge = Math.max(0, r - t)),
        r > e.charge && this.log(n.idx, `${e.name}の電荷−${r - e.charge}（${e.charge}）`, `attack`));
    }
    circuits(e) {
      return e.field.filter((e) => l(s(e.card), `circuit`)).length;
    }
    async dischargeHit(e, t) {
      let n = this.p(e.owner);
      this.hasFlagP(n, `lightning_rod`)
        ? this.log(n.idx, `避雷針が放電を地面に逃がした`, `cancel`)
        : await this.damage(e, t - +!!this.hasFlagP(n, `ground`));
    }
    gainJunk(e, t, n) {
      if (!(e === this.cur && this.t.noent)) for (let r = 0; r < n; r++) e.discard.push(t);
    }
    gainEnt(e, t, n = !1) {
      if (!(n && this.hasFlagP(e, `no_ent_from_opp`)) && !(e === this.cur && this.t.noent))
        for (let n = 0; n < t; n++) e.discard.push(`ENT`);
    }
    entCount(e) {
      return [...e.deck, ...e.hand, ...e.discard, ...e.played].filter((e) => e === `ENT`).length;
    }
    findUnit(e) {
      for (let t of this.s.players) for (let n of t.field) if (n.uid === e) return n;
      return null;
    }
    async destroy(e) {
      let t = this.p(e.owner),
        n = t.field.indexOf(e);
      if (n < 0) return;
      if (this.cur !== t) {
        let n = this.s.params,
          r = this.t,
          i = this.fieldRule() === `atom` ? 99 : (n.destroyCap ?? 99),
          a = Math.max(0, Math.min(n.destroyDp ?? 1, i - (r.dPts ?? 0)));
        ((r.dPts = (r.dPts ?? 0) + a),
          (this.cur.dp += a),
          (this.cur.destroyDp = (this.cur.destroyDp ?? 0) + a),
          n.lostJ && (t.nextJ += n.lostJ),
          this.log(this.cur.idx, `${s(e.card).name}を破壊した${a ? `（+${a}点）` : ``}`, `destroy`));
      } else this.log(t.idx, `${s(e.card).name}が壊れた`, `destroy`);
      (t.field.splice(n, 1),
        this.toDiscard(t, e.orig ?? e.card),
        c(s(e.card)) && (await this.decayUnit(t, e, `destroyed`)));
      let r = s(e.card).fx.death;
      if (r?.length) {
        if (t === this.cur) await this.runFx(t, r, s(e.card), `破壊されたとき`, null);
        else {
          let n = t.J;
          await this.runFx(t, r, s(e.card), `破壊されたとき`, null);
          let i = t.J - n;
          ((t.J = n),
            i > 0 &&
              ((t.nextJ += i),
              this.log(t.idx, `${s(e.card).name}が破壊されたので、次のターンに+${i}J`, `info`)));
        }
      }
      s(e.card).type === `particle` && (await this.chainReact(t));
      for (let e of this.s.players)
        this.hasFlagP(e, `cloud_all`)
          ? this.draw(e, 1)
          : this.hasFlagP(e, `cloud`) &&
            (this.t.cloud[e.idx] ?? 0) < 2 &&
            ((this.t.cloud[e.idx] = (this.t.cloud[e.idx] ?? 0) + 1), this.draw(e, 1));
    }
    async damage(e, t, n = !1, r = null) {
      let i = this.p(e.owner);
      (n && this.hasFlagP(i, `protect_exp`)) ||
        (n && i !== this.cur && l(s(e.card), `sub_exp`)
          ? this.log(i.idx, `${s(e.card).name}は相手の実験からダメージを受けない`, `info`)
          : n && e.sp && i !== this.cur && this.hasFlagP(i, `qcrypt`)
            ? this.log(i.idx, `量子暗号：${s(e.card).name}は実験からダメージを受けない`, `info`)
            : (l(s(e.card), `dmg_reduce`) && --t,
              r && this.hasFlagP(i, `gyro`) && --t,
              r && s(e.card).type === `particle` && this.hasFlagP(i, `ground`) && --t,
              s(e.card).type === `device` && this.hasFlagP(i, `qec`) && --t,
              r && (t += this.lawMod()?.dmg ?? 0),
              t <= 0 ||
                ((e.dmg += t),
                e.dmg >= this.hp(e)
                  ? await this.destroy(e)
                  : r &&
                    this.s.params.qHitExcite &&
                    e.lv !== void 0 &&
                    this.exciteBy(e, 1) &&
                    this.log(i.idx, `${s(e.card).name}：ぶつかって励起した（準位${e.lv}）`, `info`))));
    }
    async pick(e, t, n, r) {
      let i = this.opponents(e)
        .flatMap((e) => e.field)
        .filter(r)
        .filter((e) => !l(s(e.card), `untargetable`));
      return i.length ? this.deciders[e.idx].chooseTarget(this, e.idx, i, t, n) : null;
    }
    trashFromHand(e) {
      let t = this.cur,
        n = this.t;
      if (!this.s.params.trashBuy || n.trashed || t.J < 2 || !t.hand[e] || s(t.hand[e]).type !== `junk`)
        return !1;
      ((t.J -= 2), (n.trashed = !0));
      let r = t.hand.splice(e, 1)[0];
      return (this.log(t.idx, `2Jで${s(r).name}をデッキから取り除いた`, `info`), !0);
    }
    canHasten() {
      let e = this.cur,
        t = this.t;
      return (
        this.fieldRule() === `rel` &&
        !t.hastened &&
        e.J >= this.hastenCost(e) &&
        !!e.pend?.length &&
        !this.s.finished
      );
    }
    hastenCost(e) {
      return this.lawKey() === `equiv` &&
        e.field.some((e) => s(e.card).base.some((e) => [`R08`, `R09`, `R12`].includes(e)))
        ? 0
        : 1;
    }
    pendFired(e) {
      this.hasFlagP(e, `lightclock`) && this.draw(e, 1);
      let t = e.field.filter((e) => l(s(e.card), `pulsar`)).length;
      t &&
        (e === this.cur ? (e.J += t) : (e.nextJ += t),
        this.log(e.idx, `パルサー：予約が起きたので+${t}J`, `info`));
    }
    async hasten() {
      if (!this.canHasten()) return !1;
      let e = this.cur,
        t = e.pend,
        n = 0,
        r = this.deciders[e.idx];
      if (t.length > 1 && r.chooseOption) {
        let i = (e) => {
            let t = /【予約\d*】([^【]*)/.exec(s(e.src).text);
            return t ? t[1].trim().replace(/。$/, ``) : ``;
          },
          a = t.map((e) => `${s(e.src).name}：${i(e)}（あと${e.left}ターン）`);
        n = Math.max(
          0,
          Math.min(
            t.length - 1,
            await r.chooseOption(
              this,
              e.idx,
              a,
              `hasten`,
              t.map((e) => e.src),
            ),
          ),
        );
      }
      let i = this.hastenCost(e);
      ((e.J -= i), (this.t.hastened = !0));
      let a = t[n];
      return (
        --a.left,
        a.left > 0
          ? (this.log(
              e.idx,
              `${i}Jで${s(a.src).name}の【予約】を早めた（相対論のルール）：あと${a.left}ターン`,
              `info`,
            ),
            !0)
          : (t.splice(n, 1),
            this.log(
              e.idx,
              `${i}Jで${s(a.src).name}の【予約】を早めて、今すぐ起こした（相対論のルール）`,
              `info`,
            ),
            await this.runFx(e, a.acts, s(a.src), `【予約】`, null),
            this.pendFired(e),
            !0)
      );
    }
    refreshMarket() {
      let e = this.cur,
        t = this.t;
      if (!this.s.params.marketRefresh || t.refreshed || e.J < 1 || !this.s.mdeck.length) return !1;
      (--e.J, (t.refreshed = !0));
      let n = this.s.market.splice(0);
      this.s.mdeck.unshift(...n);
      for (let e = 0; e < (this.s.params.marketSize ?? 6) && this.s.mdeck.length; e++)
        this.s.market.push(r.drawMarket(this.s));
      return (this.log(e.idx, `1Jで市場を入れかえた`, `info`), !0);
    }
    toDiscard(e, ...t) {
      for (let n of t) l(s(n), `vanish`) || e.discard.push(n);
    }
    async pickMine(e, t, n, r) {
      return r.length
        ? r.length === 1
          ? r[0]
          : ((await this.deciders[e.idx].chooseTarget(this, e.idx, r, t, n)) ?? r[0])
        : null;
    }
    curSrc = null;
    curActKey = null;
    async act(e, t, n) {
      this.curSrc = n.id;
      let r = t[0];
      this.curActKey = r;
      let i = typeof t[1] == `number` ? t[1] : 1,
        a = this.t,
        o = this.lawKey();
      switch (r) {
        case `J`:
          e.J += i + (a.resonateAll && b(n) && n.type === `energy` ? 1 : 0);
          break;
        case `draw`:
          this.draw(e, i);
          break;
        case `scry`: {
          !e.deck.length && e.discard.length && this.refill(e);
          let t = e.deck[e.deck.length - 1];
          t &&
            (await this.deciders[e.idx].scryDiscard?.(this, e.idx, t)) &&
            (e.discard.push(e.deck.pop()),
            this.log(e.idx, `観察：山札の上の「${s(t).name}」を捨て札にした`, `play`));
          break;
        }
        case `res_disc`:
          this.t.resDisc = (this.t.resDisc ?? 0) + i;
          break;
        case `dp`:
          e.dp += i;
          break;
        case `ent`:
          this.gainEnt(e, i);
          break;
        case `charge`:
          this.addCharge(e, i);
          break;
        case `if_superpos`: {
          let r = e.field.some((e) => e.sp);
          if ((this.chk(e, n, r, `未確定の粒子がある`, `未確定の粒子がない`), r))
            for (let r of t[2]) await this.act(e, r, n);
          break;
        }
        case `cancel_res_opp`:
          for (let t of this.opponents(e)) t.noResNext = !0;
          this.log(e.idx, `逆位相：相手の次のターンは【共鳴】が起きない`, `info`);
          break;
        case `tunnel`:
          ((this.t.tunnel = !0),
            this.log(
              e.idx,
              `トンネル：このターンの攻撃は、未確定のコインとファラデーケージを無視する`,
              `info`,
            ));
          break;
        case `entangle_own`: {
          let t = e.field.find((e) => e.uid === this.curUnitUid);
          if (!t?.sp) break;
          let n = await this.pickMine(
            e,
            `entangle`,
            0,
            e.field.filter((e) => e !== t && e.sp && e.entangle === void 0),
          );
          n &&
            ((t.entangle = n.uid),
            (n.entangle = t.uid),
            this.log(
              e.idx,
              `${s(t.card).name}と${s(n.card).name}がもつれた（片方が確定すると、もう片方は逆の状態になる）`,
              `info`,
            ));
          break;
        }
        case `decay_now`: {
          let t = await this.pickMine(
            e,
            `decay`,
            0,
            e.field.filter((e) => c(s(e.card))),
          );
          t && (await this.decayUnit(e, t, `forced`));
          break;
        }
        case `chain_all`:
          await this.chainReact(e);
          break;
        case `hasten_decay`: {
          let t = await this.pickMine(
            e,
            `decay`,
            0,
            e.field.filter((e) => c(s(e.card))),
          );
          if (!t) break;
          t.age = (t.age ?? 0) + i;
          let n = Math.max(1, (s(t.card).fx.life ?? 2) - +(this.lawKey() === `weak`));
          (this.log(e.idx, `${s(t.card).name}の崩壊まで、あと${Math.max(0, n - t.age)}ターン`, `info`),
            t.age >= n && (await this.decayUnit(e, t, `forced`)));
          break;
        }
        case `decay_all_own`: {
          let n = 0;
          for (let t of e.field.filter((e) => c(s(e.card))))
            e.field.includes(t) && (await this.decayUnit(e, t, `forced`), n++);
          if (typeof t[1] == `number` && n) {
            let r = Math.min(n * t[1], typeof t[2] == `number` ? t[2] : 99);
            ((e.J += r), this.log(e.idx, `崩壊させた${n}体の分、+${r}J`, `info`));
          }
          break;
        }
        case `J_per_decay`:
          e.J +=
            i * Math.min(e.field.filter((e) => c(s(e.card))).length, typeof t[2] == `number` ? t[2] : 99);
          break;
        case `dmg_by_rad`: {
          let t = e.field.reduce((e, t) => e + (s(t.card).fx.rad ?? 0), 0) + i,
            r = await this.pick(e, `damage`, t, (e) => s(e.card).type === `particle`);
          r && (await this.damage(r, t, n.type === `experiment`));
          break;
        }
        case `debuff_other_ctx`: {
          let t = this.induceCtx.unit;
          if (!t) break;
          let n = this.p(t.owner).field.filter(
            (e) => e !== t && s(e.card).type === `particle` && !this.debuffImmune(e),
          );
          if (!n.length) break;
          let r = n.length === 1 ? n[0] : await this.pick(e, `weaken`, i, (e) => n.includes(e));
          r && ((r.debuff += i), this.log(e.idx, `${s(r.card).name}の力−${i}`, `info`));
          break;
        }
        case `J_per_opp_induce`: {
          let n = this.opponents(e).reduce(
            (e, t) => e + t.field.filter((e) => !!s(e.card).fx.induce?.length).length,
            0,
          );
          e.J += i * Math.min(n, typeof t[2] == `number` ? t[2] : 99);
          break;
        }
        case `if_pending`: {
          let r = !!e.pend?.length;
          if ((this.chk(e, n, r, `予約がある`, `予約がない`), r)) for (let r of t[1]) await this.act(e, r, n);
          break;
        }
        case `J_if_disc_energy`: {
          let t = this.lastDiscarded,
            r = !!t && s(t).type === `energy`;
          (this.chk(e, n, r, `捨てたカードがエネルギー源`, `捨てたカードがエネルギー源でない`),
            r && (e.J += i));
          break;
        }
        case `res_half_opp`:
          for (let t of this.opponents(e)) t.resCounter = Math.ceil((t.resCounter ?? 0) / 2);
          this.log(e.idx, `相手の共鳴カウンターを半分にした（切り上げ）`, `info`);
          break;
        case `debuff_ctx`: {
          let t = this.induceCtx.unit;
          t &&
            this.p(t.owner).field.includes(t) &&
            !this.debuffImmune(t) &&
            ((t.debuff += i), this.log(e.idx, `${s(t.card).name}の力−${i}`, `info`));
          break;
        }
        case `shield_ctx`: {
          let t = this.induceCtx.target;
          t &&
            t.owner === e.idx &&
            e.field.includes(t) &&
            ((t.shield = (t.shield ?? 0) + i),
            this.log(e.idx, `${s(t.card).name}の耐久+${i}（守り）`, `info`));
          break;
        }
        case `dmg_ctx`: {
          let e = this.induceCtx.unit;
          e && this.p(e.owner).field.includes(e) && (await this.damage(e, i));
          break;
        }
        case `J_if_opp_active`: {
          let r = typeof t[2] == `number` ? t[2] : 3,
            a = this.opponents(e).some((e) => (e.playsLast ?? 0) >= r);
          (this.chk(
            e,
            n,
            a,
            `相手が前のターンに${r}枚以上出した`,
            `相手が前のターンに出したのは${r - 1}枚以下`,
          ),
            a && (e.J += i));
          break;
        }
        case `J_per_induce`:
          e.J += i * e.field.filter((e) => !!s(e.card).fx.induce?.length).length;
          break;
        case `J_per_opp_units`:
          e.J += Math.min(
            typeof t[2] == `number` ? t[2] : 99,
            i * this.opponents(e).reduce((e, t) => e + t.field.length, 0),
          );
          break;
        case `J_per_magnet`:
          e.J += Math.min(typeof t[2] == `number` ? t[2] : 99, i * e.field.filter((e) => !!e.pole).length);
          break;
        case `if_attracted`: {
          let r = e.field.some((e) => this.attracted(e));
          if ((this.chk(e, n, r, `引き合っている磁石がある`, `引き合っている磁石がない`), r))
            for (let r of t[2]) await this.act(e, r, n);
          break;
        }
        case `buff_one_att`: {
          let r = await this.pickMine(
            e,
            `buff`,
            i,
            e.field.filter((e) => s(e.card).type === `particle`),
          );
          if (r) {
            let a = this.attracted(r) ? t[2] : i;
            ((r.temp += a),
              (r.tempSrc ??= []).push(n.name),
              this.log(
                e.idx,
                `${s(r.card).name}の力+${a}${this.attracted(r) ? `（引き合い）` : ``}`,
                `info`,
              ));
          }
          break;
        }
        case `flip_own`: {
          let t = await this.pickMine(
            e,
            `flipown`,
            0,
            e.field.filter((e) => !!e.pole),
          );
          t &&
            ((t.pole = t.pole === `N` ? `S` : `N`),
            this.log(e.idx, `${s(t.card).name}の極を${t.pole}極に入れかえた`, `info`));
          break;
        }
        case `flip_opp`: {
          let t = await this.pick(e, `flip`, 0, (e) => !!e.pole);
          t &&
            ((t.pole = t.pole === `N` ? `S` : `N`),
            this.log(e.idx, `${s(t.card).name}の極を${t.pole}極に入れかえた`, `info`));
          break;
        }
        case `flip_self_opt`: {
          let t = e.field.find((e) => e.uid === this.curUnitUid);
          if (!t?.pole) break;
          let n = this.deciders[e.idx];
          n.chooseOption &&
            (await n.chooseOption(
              this,
              e.idx,
              [`極を入れかえる（${t.pole}極→${t.pole === `N` ? `S` : `N`}極）`, `そのまま`],
              `flip`,
              [t.card, t.card],
            )) === 0 &&
            ((t.pole = t.pole === `N` ? `S` : `N`),
            this.log(e.idx, `${s(t.card).name}の極を${t.pole}極に切りかえた`, `info`));
          break;
        }
        case `tutor`: {
          if (!e.deck.length && !e.discard.length) {
            this.log(e.idx, `山札にも捨て札にもカードがない`, `miss`);
            break;
          }
          let t = [...new Set([...e.deck, ...e.discard])].sort(),
            n = this.deciders[e.idx],
            r =
              t.length === 1 || !n.chooseOption
                ? 0
                : await n.chooseOption(
                    this,
                    e.idx,
                    t.map((e) => s(e).name),
                    `tutor`,
                    t,
                  ),
            i = t[Math.max(0, Math.min(t.length - 1, r))],
            a = e.deck.includes(i);
          (a ? e.deck.splice(e.deck.indexOf(i), 1) : e.discard.splice(e.discard.lastIndexOf(i), 1),
            e.hand.push(i),
            this.log(e.idx, `${a ? `山札` : `捨て札`}から「${s(i).name}」を手札に加えた`, `info`));
          break;
        }
        case `ent_opp_deck`: {
          let t = this.opponents(e).filter((e) => !this.hasFlagP(e, `no_ent_from_opp`));
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `entropy`,
                  ),
                );
          for (let e = 0; e < i; e++) n.deck.splice(qt(this.s.rng, n.deck.length + 1), 0, `ENT`);
          this.log(e.idx, `${n.name}の山札にエントロピー${i}枚を入れた`, `info`);
          break;
        }
        case `pend_hasten1`:
        case `pend_delay_opp`: {
          let t = r === `pend_hasten1`,
            n = e;
          if (!t) {
            let t = this.opponents(e).filter((e) => e.pend?.length);
            if (!t.length) {
              this.log(e.idx, `予約のある相手がいない`, `miss`);
              break;
            }
            n =
              t.length === 1
                ? t[0]
                : this.p(
                    await this.deciders[e.idx].chooseOpponent(
                      this,
                      e.idx,
                      t.map((e) => e.idx),
                      `pending`,
                    ),
                  );
          }
          let i = n.pend ?? [];
          if (!i.length) {
            this.log(e.idx, `予約がない`, `miss`);
            break;
          }
          let a = 0,
            o = this.deciders[e.idx];
          i.length > 1 &&
            o.chooseOption &&
            (a = Math.max(
              0,
              Math.min(
                i.length - 1,
                await o.chooseOption(
                  this,
                  e.idx,
                  i.map((e) => `${s(e.src).name}（あと${e.left}ターン）`),
                  t ? `hasten` : `delay`,
                  i.map((e) => e.src),
                ),
              ),
            ));
          let c = i[a];
          if (!t) {
            ((c.left += 1),
              this.log(
                e.idx,
                `${n.name}の${s(c.src).name}の予約を1ターン遅らせた（あと${c.left}ターン）`,
                `info`,
              ));
            break;
          }
          if (this.lawKey() === `c_fixed`) {
            this.log(e.idx, `光速度不変の原理：カードの効果では予約を早められない`, `law`);
            break;
          }
          if ((--c.left, c.left > 0)) {
            this.log(e.idx, `${s(c.src).name}の予約を1ターン早めた（あと${c.left}ターン）`, `info`);
            break;
          }
          (i.splice(a, 1), await this.runFx(e, c.acts, s(c.src), `【予約】`, null), this.pendFired(e));
          break;
        }
        case `coin_p_up`:
          ((a.coinP = 0.6),
            this.log(
              e.idx,
              `このターン、コインの表の確率が3/5${this.lawKey() === `coin23` ? `（法則の2/3が優先）` : ``}`,
              `info`,
            ));
          break;
        case `coin_p_down_opp`: {
          let t = this.opponents(e);
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `coin`,
                  ),
                );
          ((n.coinPNext = 0.4),
            this.log(
              e.idx,
              `${n.name}の次のターン、コインの表の確率が2/5${this.lawKey() === `coin23` ? `（法則の2/3が優先）` : ``}`,
              `info`,
            ));
          break;
        }
        case `coin_up`:
        case `coin_down`: {
          if (
            !(r === `coin_up`
              ? e.field.some((e) => s(e.card).type === `particle`)
              : this.opponents(e).some((e) =>
                  e.field.some((e) => s(e.card).type === `particle` && !l(s(e.card), `untargetable`)),
                ))
          ) {
            this.log(
              e.idx,
              `${n.name}：${r === `coin_up` ? `自分` : `相手`}の粒子がいないので、何も起きなかった`,
              `miss`,
            );
            break;
          }
          let t = this.coin();
          if ((this.log(e.idx, `${n.name}：${this.coinText(t)}`, `coin`), !t)) break;
          let i = r === `coin_up`,
            a = i
              ? await this.pickMine(
                  e,
                  `buff`,
                  1,
                  e.field.filter((e) => s(e.card).type === `particle`),
                )
              : await this.pick(e, `weaken`, 1, (e) => s(e.card).type === `particle`);
          if (!a) break;
          let o = this.deciders[e.idx],
            c = o.chooseOption
              ? await o.chooseOption(
                  this,
                  e.idx,
                  i
                    ? [`力+1（このターン）`, `耐久+1（相手の次のターンの終わりまで）`]
                    : [`力−1（このターン）`, `耐久−1（このターン）`],
                  i ? `coinup` : `coindown`,
                  [a.card, a.card],
                )
              : 0;
          (i
            ? c === 0
              ? ((a.temp += 1), (a.tempSrc ??= []).push(`${n.name} +1`))
              : (a.shield = (a.shield ?? 0) + 1)
            : c === 0
              ? this.debuffImmune(a) || (a.debuff += 1)
              : await this.damage(a, 1, !0),
            this.log(e.idx, `${s(a.card).name}の${c === 0 ? `力` : `耐久`}${i ? `+1` : `−1`}`, `info`));
          break;
        }
        case `rearrange_opt`: {
          let t = this.deciders[e.idx];
          if (e.J < i || !t.chooseOption) break;
          let r = await t.chooseOption(
            this,
            e.idx,
            [`${i}Jで自分の実験台を並べかえる`, `${i}Jで相手の実験台を並べかえる`, `使わない`],
            `rearrange`,
            [n.id, n.id, n.id],
          );
          if (r === 2) break;
          e.J -= i;
          for (
            let i = 0;
            i < 6 &&
            (await this.act(e, [r === 0 ? `swap_own` : `swap_opp`], n),
            (await t.chooseOption(this, e.idx, [`もう2枚入れかえる`, `終わる`], `rearrange2`, [
              n.id,
              n.id,
            ])) === 0);
            i++
          );
          break;
        }
        case `swap_own`:
        case `swap_own_opt`:
        case `swap_opp`: {
          let t = r !== `swap_opp`;
          if (r === `swap_own_opt`) {
            let t = this.deciders[e.idx];
            if (
              e.field.length < 2 ||
              !t.chooseOption ||
              (await t.chooseOption(this, e.idx, [`並びを入れかえる`, `入れかえない`], `swap`, [
                n.id,
                n.id,
              ])) !== 0
            )
              break;
          }
          let i = t
            ? await this.pickMine(e, `swap`, 0, e.field.length >= 2 ? [...e.field] : [])
            : await this.pick(e, `swap`, 0, (e) => this.p(e.owner).field.length >= 2);
          if (!i) break;
          let a = this.p(i.owner).field,
            o = t
              ? await this.pickMine(
                  e,
                  `swap2`,
                  0,
                  a.filter((e) => e !== i),
                )
              : await this.pick(e, `swap2`, 0, (e) => e !== i && e.owner === i.owner);
          if (!o) break;
          let c = a.indexOf(i),
            l = a.indexOf(o);
          ((a[c] = o),
            (a[l] = i),
            this.log(e.idx, `${s(i.card).name}と${s(o.card).name}の並びを入れかえた`, `info`));
          break;
        }
        case `if_charge`: {
          let r = (e.charge ?? 0) >= i;
          if ((this.chk(e, n, r, `電荷が${i}以上`, `電荷が${i}未満`), r))
            for (let r of t[2]) await this.act(e, r, n);
          break;
        }
        case `if_circuits`: {
          let r = this.circuits(e) >= i;
          if ((this.chk(e, n, r, `回路が${i}つ以上`, `回路が${i}つ未満`), r))
            for (let r of t[2]) await this.act(e, r, n);
          break;
        }
        case `series_charge`: {
          let t = 0;
          for (let n = e.hand.length - 1; n >= 0; n--)
            e.hand[n] === `N01` && (e.hand.splice(n, 1), e.played.push(`N01`), t++);
          ((e.J += t), this.addCharge(e, i * t));
          break;
        }
        case `charge_cap`:
          e.chargeCapAdd = (e.chargeCapAdd ?? 0) + i;
          break;
        case `charge_per_circuit`:
          this.addCharge(e, i * this.circuits(e));
          break;
        case `J_per_circuit`:
          e.J += i * Math.min(this.circuits(e), typeof t[2] == `number` ? t[2] : 99);
          break;
        case `charge_opp`: {
          let t = this.opponents(e).filter((e) => (e.charge ?? 0) > 0);
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `charge`,
                  ),
                );
          this.loseCharge(n, i, e);
          break;
        }
        case `short`: {
          let t = this.opponents(e).filter((e) => (e.charge ?? 0) > 0);
          if (!t.length) {
            this.log(e.idx, `ショート：電荷のある相手がいない`, `miss`);
            break;
          }
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `charge`,
                  ),
                );
          this.loseCharge(n, Math.min(5, Math.ceil((n.charge ?? 0) / 2)), e);
          break;
        }
        case `spend`:
        case `spend_opt`: {
          let a = t[2];
          if ((e.charge ?? 0) < i) {
            this.log(e.idx, `電荷が足りない（${e.charge ?? 0}／${i}）`, `miss`);
            break;
          }
          if (r === `spend_opt`) {
            let t = this.deciders[e.idx];
            if (
              t.chooseOption &&
              (await t.chooseOption(
                this,
                e.idx,
                [
                  `使う：電荷${i} → ${n.text.replace(/^.*?電荷\d+を使って/, ``).slice(0, 30)}`,
                  `使わない（電荷をためておく）`,
                ],
                `spend`,
                [n.id, n.id],
              )) !== 0
            )
              break;
          }
          ((e.charge = (e.charge ?? 0) - i),
            this.log(e.idx, `電荷を${i}使った（のこり${e.charge}）`, `info`));
          for (let t of a) await this.act(e, t, n);
          break;
        }
        case `discharge`:
        case `discharge_split`:
        case `discharge_plus`: {
          let t = r === `discharge_plus` ? i : 0,
            n = e.charge ?? 0;
          if (n <= 0) {
            this.log(e.idx, `放電：電荷がない`, `miss`);
            break;
          }
          e.charge = 0;
          let a = +(this.lawKey() === `joule`);
          if (r !== `discharge_split`) {
            let r = await this.pick(e, `discharge`, n + a + t, () => !0);
            (this.log(e.idx, `放電！ 電荷${n}を一気に使った`, `attack`),
              r && (await this.dischargeHit(r, n + a + t)));
          } else {
            this.log(e.idx, `放電！ 電荷${n}を分けて使う`, `attack`);
            for (let t = 0; t < n; t++) {
              let t = await this.pick(e, `discharge`, 1 + a, () => !0);
              if (!t) break;
              await this.dischargeHit(t, 1 + a);
            }
          }
          a && this.gainJunk(e, `JE`, 1);
          break;
        }
        case `junk`:
          this.gainJunk(e, cn[n.field] ?? `JM`, i);
          break;
        case `junk_opp`: {
          let t = this.opponents(e);
          if (!t.length) break;
          let r =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `junk`,
                  ),
                );
          this.gainJunk(r, cn[n.field] ?? `JM`, i);
          break;
        }
        case `trash_junk_opt`:
          for (let t = 0; t < i; t++) {
            let t = e.hand
              .map((e, t) => (e !== `ENT` && s(e).type === `junk` ? t : -1))
              .filter((e) => e >= 0);
            if (!t.length) {
              this.log(e.idx, `破棄できるいらないカードがなかった`, `info`);
              break;
            }
            let n = await this.deciders[e.idx].chooseHand(this, e.idx, t, `trash_opt`);
            if (n === null || !t.includes(n)) break;
            let [r] = e.hand.splice(n, 1);
            this.log(e.idx, `「${s(r).name}」を破棄した`, `info`);
          }
          break;
        case `trash`:
        case `discard`:
          for (let t = 0; t < i; t++) {
            let t = e.hand.map((e, t) => (r === `trash` && e === `ENT` ? -1 : t)).filter((e) => e >= 0);
            if (!t.length) {
              r === `discard` && (this.fxAbort = !0);
              break;
            }
            let n = await this.deciders[e.idx].chooseHand(this, e.idx, t, r);
            if ((n === null && r === `discard` && (n = t[0]), n === null)) break;
            let [i] = e.hand.splice(n, 1);
            r === `discard` && (e.discard.push(i), (this.lastDiscarded = i));
          }
          break;
        case `buff_all`:
          for (let t of e.field)
            s(t.card).power !== null && ((t.temp += i), (t.tempSrc ??= []).push(`${n.name} +${i}`));
          break;
        case `buff_one`:
        case `double_one`: {
          let t = e.field.filter((e) => s(e.card).power !== null),
            a = await this.pickMine(e, r === `buff_one` ? `buff` : `double`, i, t);
          if (!a) break;
          let o = a.temp;
          ((a.temp += r === `buff_one` ? i : this.power(a)),
            r === `double_one` && l(s(a.card), `charged`) && (a.temp += 1),
            (a.tempSrc ??= []).push(`${n.name} +${a.temp - o}${r === `double_one` ? `（2倍）` : ``}`));
          break;
        }
        case `next_J`:
          e.nextJ += i;
          break;
        case `carry`:
          e.carryCap = Math.max(e.carryCap, i);
          break;
        case `dmg_unit`:
        case `dmg_any`: {
          let t = await this.pick(e, `damage`, i, (e) => r === `dmg_any` || s(e.card).type === `particle`);
          t && (await this.damage(t, i, n.type === `experiment`));
          break;
        }
        case `dmg_all_if`:
        case `dmg_one_if`: {
          let i = t[1],
            a = t[2],
            o = (e) => e.field.filter((e) => s(e.card).type === `particle` || s(e.card).type === `device`),
            c = this.opponents(e).filter((e) => o(e).length >= i);
          if (
            (this.chk(
              e,
              n,
              c.length > 0,
              `相手の粒子・装置が${i}以上ある`,
              `相手の粒子・装置が${i}より少ない`,
            ),
            r === `dmg_all_if`)
          )
            for (let e of c) for (let t of o(e)) e.field.includes(t) && (await this.damage(t, a, !0));
          else {
            let t = new Set(c.flatMap(o)),
              n = await this.pick(e, `damage`, a, (e) => t.has(e));
            n && (await this.damage(n, a, !0));
          }
          break;
        }
        case `dmg_all`:
          for (let t of this.opponents(e))
            for (let e of [...t.field]) s(e.card).type === `particle` && (await this.damage(e, i, !0));
          break;
        case `dmg_by_power`: {
          let t = e.field.filter((e) => s(e.card).power !== null);
          if (!t.length) break;
          let n = await this.pickMine(e, `source`, 0, t),
            r = n ? this.power(n) : 0,
            i = await this.pick(e, `damage`, r, (e) => s(e.card).type === `particle`);
          i && (await this.damage(i, r, !0));
          break;
        }
        case `destroy_unit`:
        case `destroy_any`:
        case `destroy_device`: {
          let t = await this.pick(
            e,
            `destroy`,
            99,
            (e) => r === `destroy_any` || s(e.card).type === (r === `destroy_unit` ? `particle` : `device`),
          );
          t && !this.hasFlagP(this.p(t.owner), `protect_exp`) && (await this.destroy(t));
          break;
        }
        case `coin`: {
          let r = this.coin();
          if ((this.log(e.idx, this.coinText(r), `coin`), this.chk(e, n, r, `コインが表`, `コインが裏`), r))
            for (let r of t[1]) await this.act(e, r, n);
          break;
        }
        case `coin_else`: {
          let r = this.coin();
          this.log(e.idx, this.coinText(r), `coin`);
          for (let i of r ? t[1] : t[2]) await this.act(e, i, n);
          break;
        }
        case `coin_destroy_device`: {
          let t = this.coin();
          (this.log(e.idx, this.coinText(t), `coin`), t && (await this.act(e, [`destroy_device`], n)));
          break;
        }
        case `J_if_magnet`: {
          this.st(`try:J_if_magnet`);
          let t = e.field.some(
            (e) =>
              s(e.card).base.some((e) => e === `E08` || e === `E09`) ||
              (!!this.s.params.broadSynergy &&
                s(e.card).type === `particle` &&
                s(e.card).field.includes(`em`)),
          );
          (this.chk(e, n, t, `実験台に磁石がある`, `実験台に磁石がない`),
            t && ((e.J += i), this.st(`hit:J_if_magnet`)));
          break;
        }
        case `J_if_photon`: {
          this.st(`try:J_if_photon`);
          let t = e.field.some((e) => s(e.card).base.includes(`W05`));
          (this.chk(e, n, t, `実験台に光子がある`, `実験台に光子がない`),
            t && ((e.J += i), this.st(`hit:J_if_photon`)));
          break;
        }
        case `J_if_steam`: {
          this.st(`try:J_if_steam`);
          let t = e.field.some(
            (e) =>
              s(e.card).base.includes(`H06`) ||
              s(e.card).base.includes(`H05`) ||
              (!!this.s.params.broadSynergy &&
                s(e.card).type === `particle` &&
                s(e.card).field.includes(`heat`)),
          );
          (this.chk(e, n, t, `実験台に気体の粒子がある`, `実験台に気体の粒子がない`),
            t && ((e.J += i), this.st(`hit:J_if_steam`)));
          break;
        }
        case `J_if_res_last`: {
          this.st(`try:J_if_res_last`);
          let t = e.resLast;
          (this.chk(e, n, t, `前のターンに共鳴が起きた`, `前のターンに共鳴が起きていない`),
            t && ((e.J += i), this.st(`hit:J_if_res_last`)));
          break;
        }
        case `J_by_power`: {
          let t = e.field.filter((e) => s(e.card).power !== null),
            n = await this.pickMine(e, `sourceJ`, i, t);
          n && (e.J += Math.min(i, this.power(n)));
          break;
        }
        case `J_if_entlead`: {
          let t = e.discard.filter((e) => e === `ENT`).length,
            r = this.opponents(e).some((e) => e.discard.filter((e) => e === `ENT`).length > t);
          (this.chk(e, n, r, `相手のエントロピーが自分より多い`, `相手のエントロピーが自分より多くない`),
            r && (e.J += i));
          break;
        }
        case `dmg_by_opp_ent`: {
          let t = await this.pick(e, `damage`, i, (e) => s(e.card).type === `particle`);
          if (t) {
            let r = Math.min(i, this.p(t.owner).discard.filter((e) => e === `ENT`).length);
            (this.log(e.idx, `相手のエントロピー${r}枚ぶんのダメージ`, `info`),
              r > 0 && (await this.damage(t, r, n.type === `experiment`)));
          }
          break;
        }
        case `move_ent_hand`: {
          let n = Math.min(e.hand.filter((e) => e === `ENT`).length, typeof t[1] == `number` ? i : 99);
          if (!n) {
            this.log(e.idx, `手札にエントロピーがない`, `miss`);
            break;
          }
          let r = this.opponents(e)
            .filter((e) => !this.hasFlagP(e, `no_ent_from_opp`))
            .map((e) => e.idx);
          if (!r.length) break;
          let a = this.p(
            r.length === 1 ? r[0] : await this.deciders[e.idx].chooseOpponent(this, e.idx, r, `entropy`),
          );
          for (let t = 0; t < n; t++) (e.hand.splice(e.hand.indexOf(`ENT`), 1), a.discard.push(`ENT`));
          this.log(e.idx, `手札のエントロピー${n}枚を${a.name}の捨て札に移した`, `info`);
          break;
        }
        case `move_ent`:
        case `move_ent_left`: {
          let t = [];
          for (let n = 0; n < i; n++) {
            let n = e.discard.indexOf(`ENT`);
            if (n < 0) break;
            let i;
            if (r === `move_ent_left`) i = this.leftOf(e);
            else {
              let t = this.opponents(e)
                .filter((e) => !this.hasFlagP(e, `no_ent_from_opp`))
                .map((e) => e.idx);
              if (!t.length) break;
              i = this.p(await this.deciders[e.idx].chooseOpponent(this, e.idx, t, `entropy`));
            }
            this.hasFlagP(i, `no_ent_from_opp`) ||
              (e.discard.splice(n, 1), i.discard.push(`ENT`), t.push(i.name));
          }
          t.length &&
            this.log(
              e.idx,
              `捨て札のエントロピー${t.length}枚を${[...new Set(t)].join(`・`)}の捨て札に移した`,
              `info`,
            );
          break;
        }
        case `fridge`:
          e.J >= 1 && e.discard.includes(`ENT`)
            ? (--e.J,
              this.log(e.idx, `冷蔵庫：1J払ってエントロピーを移す`, `info`),
              await this.act(e, [`move_ent`, 2], n))
            : this.log(
                e.idx,
                `冷蔵庫：${e.J < 1 ? `ターンのはじめにJがないので` : `捨て札にエントロピーがないので`}使えなかった`,
                `info`,
              );
          break;
        case `debuff_charged`:
        case `debuff`:
        case `halve`: {
          let t = await this.pick(
            e,
            `weaken`,
            i,
            (e) => s(e.card).power !== null && (r !== `debuff_charged` || l(s(e.card), `charged`)),
          );
          if (t) {
            let a = r === `halve` ? Math.ceil(this.power(t) / 2) : i;
            (a >= t.debuff && (t.debuffSrc = `${n.name}（${e.name}）`), (t.debuff = Math.max(t.debuff, a)));
            let o = this.debuffBlockReason(t);
            this.log(
              e.idx,
              o
                ? `${n.name}：${s(t.card).name}の力は下がらなかった（${o}）`
                : `${n.name}：${s(t.card).name}の力−${a}（いま${this.power(t)}）`,
              `info`,
            );
          }
          break;
        }
        case `wave_disc`:
          a.waveDisc += i;
          break;
        case `wave_disc_next`:
          ((e.nextWaveDisc = (e.nextWaveDisc ?? 0) + i),
            this.log(e.idx, `次のターン、波カードを買うときのコスト−${i}`, `info`));
          break;
        case `resonate_all`:
          a.resonateAll = !0;
          break;
        case `extra_research`:
          ((a.extraRes = (a.extraRes ?? 0) + i),
            this.log(e.idx, `このターン、研究をもう${i}回できる`, `info`));
          break;
        case `lv_up`: {
          let t = await this.pickMine(
            e,
            `lvup`,
            i,
            e.field.filter((e) => e.lv !== void 0 && (e.lv ?? 0) < (s(e.card).fx.lvMax ?? 0)),
          );
          if (t) {
            let n = this.exciteBy(t, i);
            this.log(e.idx, `${s(t.card).name}を${n}段励起した（準位${t.lv}）`, `info`);
          }
          break;
        }
        case `lv_up_all`:
          for (let t of e.field) t.lv !== void 0 && this.exciteBy(t, i);
          this.log(e.idx, `自分の粒子すべてを${i}段励起した`, `info`);
          break;
        case `lv_up_opp`: {
          let t = await this.pick(e, `lvupopp`, i, (e) => e.lv !== void 0);
          t &&
            (this.exciteBy(t, i),
            this.log(e.idx, `${s(t.card).name}を${i}段励起した（準位${t.lv}）`, `info`));
          break;
        }
        case `lv_down_opp`: {
          let t = await this.pick(e, `lvdown`, i, (e) => (e.lv ?? 0) > 0);
          t &&
            ((t.lv = Math.max(0, t.lv - i)),
            this.log(e.idx, `${s(t.card).name}の準位を${i}段下げた（準位${t.lv}）`, `info`));
          break;
        }
        case `lv_zero_opp`: {
          let t = await this.pick(e, `lvzero`, i, (e) => (e.lv ?? 0) > 0);
          t && ((t.lv = 0), this.log(e.idx, `${s(t.card).name}を基底状態（準位0）にもどした`, `info`));
          break;
        }
        case `lv_steal`: {
          let t = await this.pick(e, `lvdown`, 1, (e) => (e.lv ?? 0) > 0);
          if (t) {
            (--t.lv, this.log(e.idx, `${s(t.card).name}の準位を1段下げた`, `info`));
            let n = await this.pickMine(
              e,
              `lvup`,
              1,
              e.field.filter((e) => e.lv !== void 0 && (e.lv ?? 0) < (s(e.card).fx.lvMax ?? 0)),
            );
            n &&
              (this.exciteBy(n, 1), this.log(e.idx, `${s(n.card).name}を1段励起した（準位${n.lv}）`, `info`));
          }
          break;
        }
        case `lv_move`: {
          let t = await this.pickMine(
            e,
            `lvfrom`,
            0,
            e.field.filter((e) => (e.lv ?? 0) > 0),
          );
          if (!t) break;
          let n = await this.pickMine(
            e,
            `lvup`,
            t.lv,
            e.field.filter((e) => e !== t && e.lv !== void 0),
          );
          if (!n) break;
          let r = this.exciteBy(n, t.lv);
          ((t.lv = 0),
            this.log(e.idx, `${s(t.card).name}の準位を${s(n.card).name}に移した（+${r}）`, `info`));
          break;
        }
        case `emit_chain`: {
          let t = 0;
          for (let n of [...e.field])
            (n.lv ?? 0) > 0 &&
              s(n.card).fx.emit &&
              e.field.includes(n) &&
              (t++, await this.emitRun(n, Math.min(n.lv ?? 0, this.lawKey() === `selection` ? 2 : 1), !0));
          this.log(e.idx, `誘導放出：${t}体が連鎖して【放出】した`, `info`);
          let n = e.field.filter((e) => l(s(e.card), `cavity`)).length;
          n &&
            t &&
            ((e.J += t * n),
            this.log(e.idx, `光共振器：連鎖した${t}体分 +${t * n}J`, `info`),
            t >= 3 && (e.dp += 1));
          break;
        }
        case `J_per_excited`: {
          let n = Math.min(
            typeof t[2] == `number` ? t[2] : 99,
            e.field.filter((e) => (e.lv ?? 0) > 0).length,
          );
          e.J += i * n;
          break;
        }
        case `J_if_lvsum`: {
          let r = e.field.reduce((e, t) => e + (t.lv ?? 0), 0) >= i;
          (this.chk(e, n, r, `準位の合計が${i}以上`, `準位の合計が${i}未満`), r && (e.J += t[2] ?? 1));
          break;
        }
        case `dp_if_lvsum`: {
          let r = e.field.reduce((e, t) => e + (t.lv ?? 0), 0) >= i;
          (this.chk(e, n, r, `準位の合計が${i}以上`, `準位の合計が${i}未満`), r && (e.dp += t[2] ?? 1));
          break;
        }
        case `J_if_ground`: {
          let t = e.field.some((e) => e.lv === 0);
          (this.chk(e, n, t, `基底状態の粒子がある`, `基底状態の粒子がない`), t && (e.J += i));
          break;
        }
        case `draw_per_emit`: {
          let t = (e.emitLast ?? 0) * i;
          t && this.draw(e, t);
          break;
        }
        case `pr_self`: {
          let t = e.field.find((e) => e.uid === this.curUnitUid);
          t && (await this.addPr(t, i, !0));
          break;
        }
        case `pr_left`: {
          let t = e.field.find((e) => e.uid === this.curUnitUid),
            n = t ? e.field.indexOf(t) : -1;
          n > 0 && (await this.addPr(e.field[n - 1], i, !0));
          break;
        }
        case `pr_leftmost`:
          e.field.length && (await this.addPr(e.field[0], i, !0));
          break;
        case `pr_all_pos`:
          for (let t of [...e.field]) (t.pr ?? 0) >= 1 && (await this.addPr(t, i, !0));
          break;
        case `pr_own`: {
          let t = await this.pickMine(e, `pr_own`, i, [...e.field]);
          t && (await this.addPr(t, i, !0));
          break;
        }
        case `pr_opp`: {
          let t = await this.pick(e, `pr_opp`, i, () => !0);
          t && (await this.addPr(t, i, !0));
          break;
        }
        case `dam_opp`: {
          let t = await this.pick(e, `dam`, 1, () => !0);
          t &&
            ((t.dam = !0),
            this.log(e.idx, `${s(t.card).name}をせき止めた（次の流れで圧力が流れない）`, `info`));
          break;
        }
        case `siphon`: {
          let t = await this.pick(e, `siphon`, i, (e) => (e.pr ?? 0) > 0);
          if (t) {
            let n = Math.min(i, t.pr ?? 0);
            ((t.pr = (t.pr ?? 0) - n),
              this.log(e.idx, `サイフォン：${s(t.card).name}の圧力を${n}吸い取った`, `info`),
              e.field.length && (await this.addPr(e.field[0], n, !1)));
          }
          break;
        }
        case `rev_opp_field`:
          for (let t of this.opponents(e))
            t.field.length > 1 &&
              (t.field.reverse(), this.log(e.idx, `${t.name}の実験台の並びを左右逆にした`, `info`));
          break;
        case `pr_zero_opp_all`:
          for (let t of this.opponents(e)) for (let e of t.field) e.pr = 0;
          this.log(e.idx, `相手の圧力をすべて失わせた`, `info`);
          break;
        case `depress`: {
          let t = await this.pickMine(
            e,
            `depress`,
            0,
            e.field.filter((e) => (e.pr ?? 0) > 0),
          );
          if (t) {
            let n = t.pr ?? 0;
            ((t.pr = 0), (e.J += n), this.log(e.idx, `${s(t.card).name}の圧力${n}を抜いて+${n}J`, `info`));
          }
          break;
        }
        case `flush`:
          await this.fluidFlow(e, Math.max(1, e.field.length), !1);
          break;
        case `straw`: {
          let t = e.field[e.field.length - 1];
          t && (t.pr ?? 0) >= i
            ? ((t.pr -= i), await this.fluidExit(e, t, i, !1))
            : this.log(e.idx, `右端のカードに圧力がない`, `info`);
          break;
        }
        case `J_if_prsum`: {
          let r = e.field.reduce((e, t) => e + (t.pr ?? 0), 0) >= i;
          (this.chk(e, n, r, `圧力の合計が${i}以上`, `圧力の合計が${i}より少ない`), r && (e.J += t[2]));
          break;
        }
        case `J_if_prcount`: {
          let r = e.field.filter((e) => (e.pr ?? 0) >= 1).length >= i;
          (this.chk(e, n, r, `圧力のあるカードが${i}枚以上`, `圧力のあるカードが${i}枚より少ない`),
            r && (e.J += t[2]));
          break;
        }
        case `draw_if_emit3`: {
          let t = (e.emitLast ?? 0) >= 3;
          (this.chk(e, n, t, `前のターンに3段以上【放出】した`, `前のターンの【放出】が3段未満`),
            t && this.draw(e, i));
          break;
        }
        case `shield_own`: {
          let t = await this.pickMine(e, `shield`, i, e.field);
          t && (t.shield = (t.shield ?? 0) + i);
          break;
        }
        case `res_add`:
          (this.addRes(e, i, `${n.name}で`),
            this.log(e.idx, `共鳴カウンター+${i}（いま${e.resCounter}）`, `info`));
          break;
        case `res_opp`: {
          let t = this.opponents(e);
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `res`,
                  ),
                );
          (this.addRes(n, -i),
            this.log(e.idx, `${n.name}の共鳴カウンター−${i}（いま${n.resCounter ?? 0}）`, `info`));
          break;
        }
        case `res_spend`:
          if (this.t.noRes || (e.resCounter ?? 0) < i) break;
          ((e.resCounter = (e.resCounter ?? 0) - i),
            (a.resTrail ??= []).push(`共鳴で−${i}`),
            (a.resHappened = !0),
            (a.resCount = (a.resCount ?? 0) + 1),
            this.log(e.idx, `共鳴！（共鳴カウンターを${i}使った）`, `res`));
          for (let r of t[2]) await this.act(e, r, n);
          this.lawKey() === `res_J` &&
            ((e.J += 1), this.log(e.idx, `重ね合わせの原理：共鳴したので+1J`, `law`));
          break;
        case `dmg_everything`:
          for (let t of this.opponents(e))
            for (let e of [...t.field]) t.field.includes(e) && (await this.damage(e, i, !0));
          break;
        case `res_zero_opp`:
          for (let t of this.opponents(e)) t.resCounter = 0;
          this.log(e.idx, `相手の共鳴カウンターを0にした`, `info`);
          break;
        case `repeat_last`: {
          let t = a.lastPlayable ? s(a.lastPlayable) : null;
          if (t && !(t.fx.play ?? []).some((e) => e[0] === `repeat_last`)) {
            let n = e.dp;
            for (let n of t.fx.play ?? []) n[0] !== `dp` && (await this.act(e, n, t));
            (e.dp > n && (e.dp = n),
              (t.fx.play ?? []).some((e) => e[0] === `dp`) &&
                this.log(e.idx, `重ね合わせ：${t.name}の点の部分は、もう一度は起きない`, `info`));
          }
          break;
        }
        case `noent`:
          a.noent = !0;
          break;
        case `zeno`: {
          let t = await this.pickMine(
            e,
            `zeno`,
            0,
            e.field.filter((e) => c(s(e.card))),
          );
          t && (t.zeno = !0);
          break;
        }
        case `interfero`: {
          this.st(`try:interfero`);
          let t = (e.resGainedLast ?? 0) >= 2;
          (this.chk(
            e,
            n,
            t,
            `前のターンに共鳴カウンターが2以上増えた`,
            `前のターンに共鳴カウンターが増えたのは${e.resGainedLast ?? 0}`,
          ),
            t && ((e.dp += 1), this.st(`hit:interfero`)));
          break;
        }
        case `if_field`: {
          let r = t[1],
            i = e.field.some((e) => s(e.card).base.some((e) => r.includes(e)));
          (this.st(`try:if_${n.gen ? `merged` : n.id}`),
            i && this.st(`hit:if_${n.gen ? `merged` : n.id}`),
            t[2]?.length &&
              this.chk(
                e,
                n,
                i,
                `実験台に${r.map((e) => s(e).name).join(`か`)}がある`,
                `実験台に${r.map((e) => s(e).name).join(`か`)}がない`,
              ));
          for (let r of (i ? t[2] : t[3]) ?? []) await this.act(e, r, n);
          break;
        }
        case `dmg_device`: {
          let t = await this.pick(e, `damage`, i, (e) => s(e.card).type === `device`);
          t && (await this.damage(t, i, n.type === `experiment`));
          break;
        }
        case `buff_accel`:
        case `buff_pick`:
        case `buff_pick_hp`: {
          let a = await this.pickMine(
            e,
            `buff`,
            i,
            e.field.filter(
              (e) =>
                s(e.card).power !== null &&
                (r === `buff_accel`
                  ? l(s(e.card), `accel`)
                  : r === `buff_pick`
                    ? s(e.card).base.some((e) => t[2].includes(e))
                    : this.hp(e) >= t[2]),
            ),
          );
          if (!a) break;
          ((a.temp += i), (a.tempSrc ??= []).push(`${n.name} +${i}`));
          break;
        }
        case `retrigger`: {
          let t = e.field.filter((e) => s(e.card).fx.turn?.length),
            r = await this.pickMine(e, `retrigger`, 0, t);
          if (!r) break;
          await this.runFx(e, s(r.card).fx.turn, s(r.card), `${n.name}`, r.uid);
          break;
        }
        case `purge_ent`:
        case `purge_ent_any`:
          for (let t = 0; t < i; t++) {
            let t = e.discard.indexOf(`ENT`);
            if (t >= 0) e.discard.splice(t, 1);
            else {
              if (((t = e.deck.indexOf(`ENT`)), t < 0)) break;
              e.deck.splice(t, 1);
            }
          }
          break;
        case `transform`: {
          let n = await this.pickMine(
            e,
            `transform`,
            0,
            e.field.filter((e) => s(e.card).base.includes(t[1])),
          );
          n && ((n.card = t[2]), (n.dmg = 0));
          break;
        }
        case `series`: {
          let n = 0;
          for (let t = e.hand.length - 1; t >= 0; t--)
            e.hand[t] === `N01` && (e.hand.splice(t, 1), e.played.push(`N01`), n++);
          e.J += (1 + (typeof t[1] == `number` ? t[1] : 1)) * n;
          break;
        }
        case `J_if_atk_last`: {
          let t = !!e.atkLast;
          (this.chk(e, n, t, `前のターンに攻撃した`, `前のターンに攻撃していない`), t && (e.J += i));
          break;
        }
        case `dp_if_res2`: {
          let t = (a.resGained ?? 0) >= 2;
          (this.chk(
            e,
            n,
            t,
            `このターン共鳴カウンターが2以上増えた`,
            `このターン共鳴カウンターが増えたのは${a.resGained ?? 0}`,
          ),
            t && (e.dp += i));
          break;
        }
        case `draw_if_waves_last`: {
          let t = e.wavesLast >= 2;
          (this.chk(e, n, t, `前のターンに波を2枚以上出した`, `前のターンの波が2枚未満`),
            t && this.draw(e, i));
          break;
        }
        case `J_if_decayunit`: {
          let t = e.field.some((e) => c(s(e.card)));
          (this.chk(e, n, t, `実験台に半減期の粒子がある`, `実験台に半減期の粒子がない`), t && (e.J += i));
          break;
        }
        case `dmg_by_count`: {
          let n = t[1],
            r = e.field.filter((e) => s(e.card).base.some((e) => n.includes(e))).length + 1,
            i = await this.pick(e, `damage`, r, (e) => s(e.card).type === `particle`);
          i && (await this.damage(i, r, !0));
          break;
        }
        case `dmg_device_pierce`: {
          let t = await this.pick(e, `damage`, i, (e) => s(e.card).type === `device`);
          t && (await this.damage(t, i, !1));
          break;
        }
        case `observe_own`:
          for (let t = 0; t < i; t++) {
            let t = await this.pickMine(
              e,
              `observe`,
              0,
              e.field.filter((e) => e.sp),
            );
            if (!t) break;
            (await this.collapse(t, e.idx), (e.J += 1), this.log(e.idx, `観測のボーナス：+1J`, `info`));
          }
          break;
        case `observe_opp`: {
          let t = await this.pick(e, `weaken`, i, (e) => !!e.sp);
          t && (await this.collapse(t, e.idx));
          break;
        }
        case `bounce`: {
          let t = await this.pickMine(e, `bounce`, 0, [...e.field]);
          if (!t) break;
          (e.field.splice(e.field.indexOf(t), 1), e.hand.push(t.orig ?? t.card));
          break;
        }
        case `J_if_dupe`: {
          let t = e.field.map((e) => s(e.card).name);
          t.some((e, n) => t.indexOf(e) !== n) && (e.J += i);
          break;
        }
        case `dp_if_superpos`: {
          let t = e.field.some((e) => e.sp);
          (this.chk(e, n, t, `実験台に未確定の粒子がある`, `実験台に未確定の粒子がない`), t && (e.dp += i));
          break;
        }
        case `J_if_superpos`: {
          let t = e.field.some((e) => e.sp);
          (this.chk(e, n, t, `実験台に未確定の粒子がある`, `実験台に未確定の粒子がない`), t && (e.J += i));
          break;
        }
        case `delay`:
          (e.pend ??= []).push({ left: i, acts: t[2], src: n.id });
          break;
        case `tick`: {
          if (this.lawKey() === `c_fixed`) {
            this.log(e.idx, `光速度不変の原理：カードの効果では予約を早められない`, `law`);
            break;
          }
          let t = e.pend ?? [];
          e.pend = [];
          for (let n of t)
            (--n.left,
              n.left > 0
                ? e.pend.push(n)
                : (this.log(e.idx, `${s(n.src).name}の【予約】が早まって起きた`, `info`),
                  await this.runFx(e, n.acts, s(n.src), `【予約】`, null),
                  this.pendFired(e)));
          break;
        }
        case `J_if_pending`:
          e.pend?.length && (e.J += i);
          break;
        case `pending_now`: {
          if (!e.pend?.length) break;
          if (this.lawKey() === `c_fixed`) {
            this.log(e.idx, `光速度不変の原理：カードの効果では予約を早められない`, `law`);
            break;
          }
          let t = 0,
            n = this.deciders[e.idx];
          if (e.pend.length > 1 && n.chooseOption) {
            let r = (e) => {
                let t = /【予約\d*】([^【]*)/.exec(s(e.src).text);
                return t
                  ? t[1].trim().replace(/。$/, ``)
                  : e.acts
                      .map((e) =>
                        e[0] === `J`
                          ? `+${e[1]}J`
                          : e[0] === `draw`
                            ? `カードを${e[1]}枚引く`
                            : e[0] === `dp`
                              ? `DP+${e[1]}`
                              : String(e[0]),
                      )
                      .join(`、`);
              },
              i = e.pend.map((e) => `${s(e.src).name}：${r(e)}（あと${e.left}ターン）`);
            t = Math.max(
              0,
              Math.min(
                e.pend.length - 1,
                await n.chooseOption(
                  this,
                  e.idx,
                  i,
                  `pending`,
                  e.pend.map((e) => e.src),
                ),
              ),
            );
          }
          let r = e.pend.splice(t, 1)[0];
          (await this.runFx(e, r.acts, s(r.src), `【予約】`, null), this.pendFired(e));
          break;
        }
        case `mass_to_J`:
        case `nova`: {
          let n = e.field.filter((e) => s(e.card).type === `particle`),
            i = await this.pickMine(e, r === `nova` ? `nova` : `mass`, 0, n);
          if (!i) break;
          let a = this.power(i),
            o = (a + this.hp(i)) * (r === `mass_to_J` && typeof t[1] == `number` ? t[1] : 1);
          if ((e.field.splice(e.field.indexOf(i), 1), r === `mass_to_J`)) e.J += o;
          else {
            let n = Math.min(a, typeof t[1] == `number` ? t[1] : 99);
            for (let t of this.opponents(e))
              for (let e of [...t.field])
                [`particle`, `device`].includes(s(e.card).type) && (await this.damage(e, n, !0));
          }
          break;
        }
        case `dp_if_heavy`: {
          let t = e.field.some((e) => s(e.card).type === `particle` && this.hp(e) >= 5);
          (this.chk(e, n, t, `実験台に耐久5以上の粒子がある`, `実験台に耐久5以上の粒子がない`),
            t && (e.dp += i));
          break;
        }
        case `gain_card`:
          for (let n = 0; n < t[2]; n++) e.hand.push(t[1]);
          break;
        case `ent_opp`: {
          let t = this.opponents(e);
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `ent`,
                  ),
                );
          this.gainEnt(n, i, !0);
          break;
        }
        case `pay`: {
          let r = e.J >= i;
          if ((this.chk(e, n, r, `${i}J 払った`, `${i}J 足りない`), r)) {
            e.J -= i;
            for (let r of t[2] ?? []) await this.act(e, r, n);
          }
          break;
        }
        default:
          console.warn(`unknown action`, r, o);
      }
    }
    async collapse(e, t) {
      let n = s(e.card);
      if (!e.sp || !n.fx.states) return;
      let r = this.p(e.owner),
        i =
          n.fx.states.length === 1
            ? n.fx.states[0]
            : await this.deciders[t].chooseState(this, t, e, n.fx.states, t === e.owner);
      ((e.sp = void 0),
        (e.orig = n.id),
        (e.card = i),
        this.log(r.idx, `${n.name}が「${s(i).name}」に確定した`, `info`),
        this.lawKey() === `schrod` &&
          (this.draw(r, 1), this.log(r.idx, `シュレーディンガー方程式：確定したので1枚引いた`, `law`)),
        this.hasFlagP(r, `entangle`) &&
          ((this.t.ent2 ??= {}),
          (this.t.ent2[r.idx] ?? 0) < 2 &&
            ((this.t.ent2[r.idx] = (this.t.ent2[r.idx] ?? 0) + 1), this.draw(r, 1))));
      let a = e.entangle === void 0 ? void 0 : r.field.find((t) => t.uid === e.entangle);
      if (((e.entangle = void 0), a?.sp && s(a.card).fx.states)) {
        a.entangle = void 0;
        let e = n.fx.states.indexOf(i),
          t = s(a.card).fx.states,
          o = t[((e < 0 ? 0 : e) ^ 1) % t.length],
          c = s(a.card);
        ((a.sp = void 0),
          (a.orig = c.id),
          (a.card = o),
          this.log(r.idx, `もつれ：${c.name}は「${s(o).name}」に確定した`, `info`));
        for (let e of s(o).fx.onset ?? [])
          if (e[0] === `selfdestroy`) {
            let e = r.field.indexOf(a);
            e >= 0 && (r.field.splice(e, 1), this.toDiscard(r, c.id));
          } else await this.act(r, e, s(o));
      }
      for (let t of s(i).fx.onset ?? [])
        if (t[0] === `selfdestroy`) {
          let t = r.field.indexOf(e);
          t >= 0 && (r.field.splice(t, 1), this.toDiscard(r, n.id));
        } else await this.act(r, t, s(i));
    }
    stateScore(e) {
      let t = s(e);
      return (
        (t.power ?? 0) +
        ((t.power ?? 0) >= 3 ? 2.5 : 0) +
        0.4 * (t.hp ?? 0) +
        1.5 * (t.fx.turn?.length ?? 0) +
        (t.fx.onset?.length ?? 0)
      );
    }
    addRes(e, t, n) {
      let r = e.resCounter ?? 0;
      e.resCounter = Math.max(0, Math.min(this.s.params.resCap ?? 5, r + t));
      let i = e.resCounter - r;
      (i > 0 && e === this.cur && (this.t.resGained = (this.t.resGained ?? 0) + i),
        n && e === this.cur && (this.t.resTrail ??= []).push(`${n}${i >= 0 ? `+` : `−`}${Math.abs(i)}`));
    }
    resonant(e) {
      return this.t.resonateAll
        ? !0
        : this.t.noRes
          ? !1
          : this.t.waves >= 1 || this.opponents(e).some((e) => (e.wavesLast ?? 0) >= 1)
            ? !0
            : this.t.waves === 0 && this.hasFlagP(e, `speaker`);
    }
    async cancelled(e, t) {
      if (this.lawKey() === `fermat_never`) return !1;
      for (let n of this.opponents(e)) {
        let r = (n.ambush ?? []).findIndex((e) => [`cancel`, `cancel_draw2`].includes(s(e).fx.react ?? ``));
        if (
          r >= 0 &&
          this.lawKey() !== `no_cancel` &&
          (await this.deciders[n.idx].wantsCancel(this, n.idx, e.idx, t.id))
        ) {
          let [e] = n.ambush.splice(r, 1);
          return (
            s(e).fx.react === `cancel_draw2` && this.draw(n, 2),
            this.log(n.idx, `${s(e).name}で${t.name}を打ち消した`, `cancel`),
            !0
          );
        }
        if (
          this.hasFlagP(n, `nc`) &&
          !n.ncUsed &&
          (await this.deciders[n.idx].wantsCancel(this, n.idx, e.idx, t.id))
        )
          return (
            (n.ncUsed = !0),
            this.log(n.idx, `ノイズキャンセラーで${t.name}を打ち消した`, `cancel`),
            !0
          );
      }
      return !1;
    }
    usedOnceAlready(e, t) {
      let n = s(t);
      return l(n, `once_game`) && (e.usedOnce ?? []).includes(n.name);
    }
    async play(e) {
      let t = this.cur,
        r = t.hand[e];
      if (r === void 0) throw Error(`no such card`);
      let i = s(r);
      if (i.type === `entropy` || i.type === `junk` || i.type === `paper`)
        throw Error(`このカードは出せない`);
      if (i.fx.play?.[0]?.[0] === `discard` && t.hand.length <= 1)
        throw Error(`捨てる手札がないので使えない`);
      if (this.usedOnceAlready(t, r)) throw Error(`1試合に1回まで（もう使った）`);
      (l(i, `once_game`) && (t.usedOnce ??= []).push(i.name),
        i.fx.react &&
          ((t.ambush ??= []).push(i.id),
          this.log(t.idx, `${i.name}を待ちぶせに置いた（相手の次のターンの間）`, `info`)));
      let a = this.t;
      if ((t.hand.splice(e, 1), i.type === `law`)) {
        (this.s.law !== null && this.s.lawOwner !== null && this.p(this.s.lawOwner).discard.push(this.s.law),
          (this.s.law = i.id),
          (this.s.lawOwner = t.idx),
          this.log(t.idx, `法則「${i.name}」を置いた`, `law`),
          await this.step([i.id]));
        return;
      }
      if ((this.log(t.idx, `${i.name}を出した`, `play`), await this.step([i.id]), i.type === `experiment`)) {
        for (let e of this.opponents(t))
          this.hasFlagP(e, `antenna_all`)
            ? this.draw(e, 1)
            : this.hasFlagP(e, `antenna`) && !a.ant[e.idx] && ((a.ant[e.idx] = !0), this.draw(e, 1));
        if (await this.cancelled(t, i)) {
          t.played.push(i.id);
          return;
        }
      }
      let o = i.fx.resCost ?? 1,
        c = b(i) && !!i.fx.res && !this.t.noRes && (t.resCounter ?? 0) >= o,
        u = t.resCounter ?? 0;
      if (
        (c && ((t.resCounter = u - o), (this.t.resTrail ??= []).push(`共鳴で−${o}`)),
        b(i) && i.fx.res && (this.st(`try:resonance`), c && this.st(`hit:resonance`)),
        n(i))
      ) {
        if (
          this.lawKey() === `pauli` &&
          i.type === `particle` &&
          (i.base.some((e) => x.has(e)) || i.fx.lvMax !== void 0) &&
          t.field.some((e) => e.card === i.id)
        ) {
          (t.discard.push(i.id), this.log(t.idx, `パウリの排他原理で出せなかった`, `law`));
          return;
        }
        if (t.field.length >= this.fieldCap()) throw Error(`実験台がいっぱい`);
        let e = {
          uid: this.s.uidNext++,
          card: i.id,
          owner: t.idx,
          dmg: 0,
          accel: 0,
          temp: 0,
          debuff: 0,
          born: this.s.round,
          zeno: !1,
          sp: l(i, `superpos`) || void 0,
          lv:
            this.s.params.qLevels && i.fx.lvMax !== void 0 ? Math.min(i.fx.lvMax, i.fx.lvStart ?? 0) : void 0,
        };
        if (this.isMagnet(i)) {
          let n = this.deciders[t.idx],
            r = n.choosePlacement
              ? await n.choosePlacement(this, t.idx, i.id)
              : { pole: `N`, pos: t.field.length };
          ((e.pole = r.pole === `S` ? `S` : `N`),
            t.field.splice(Math.max(0, Math.min(t.field.length, r.pos)), 0, e),
            this.log(t.idx, `${i.name}を${e.pole}極で置いた`, `info`));
        } else if (this.fieldRule() === `fluid`) {
          let n = this.deciders[t.idx],
            r = n.choosePlacement
              ? await n.choosePlacement(this, t.idx, i.id)
              : { pole: `N`, pos: t.field.length };
          (t.field.splice(Math.max(0, Math.min(t.field.length, r.pos)), 0, e),
            this.log(
              t.idx,
              `${i.name}を左から${Math.max(0, Math.min(t.field.length - 1, r.pos)) + 1}番目に置いた`,
              `info`,
            ));
        } else t.field.push(e);
        l(i, `quark`) &&
          !t.quarkDone &&
          t.field.filter((e) => s(e.card).base.includes(`A08`)).length >= 3 &&
          ((t.quarkDone = !0),
          (t.dp += 2),
          this.st(`hit:quark3`),
          this.log(t.idx, `クォークが3つそろった（+2点）`, `dp`));
      } else
        (!l(i, `exhaust`) && !l(i, `vanish`) && t.played.push(i.id),
          (i.fx.play ?? []).some((e) => e[0] === `repeat_last`) || (a.lastPlayable = i.id));
      let d = n(i) ? ([...t.field].sort((e, t) => t.uid - e.uid)[0] ?? null) : null,
        f = d?.uid ?? null;
      ((a.plays = (a.plays ?? 0) + 1),
        await this.runFx(t, i.fx.play, i, n(i) ? `出したとき` : ``, f),
        c &&
          ((a.resHappened = !0),
          (a.resCount = (a.resCount ?? 0) + 1),
          this.log(t.idx, `共鳴！（共鳴カウンターを${o}使った）`, `res`),
          await this.runFx(t, i.fx.res, i, `【共鳴】`, f),
          this.lawKey() === `res_J` &&
            ((t.J += 1), this.log(t.idx, `重ね合わせの原理：共鳴したので+1J`, `law`))),
        b(i) &&
          (this.addRes(t, i.fx.resGain ?? 1, `${i.name}を出したので`),
          this.log(
            t.idx,
            `共鳴カウンター ${u}→${t.resCounter}（${c ? `共鳴で−${o}、` : ``}出したので+${(t.resCounter ?? 0) - (u - (c ? o : 0))}${(t.resCounter ?? 0) === (this.s.params.resCap ?? 5) ? `・上限${this.s.params.resCap ?? 5}` : ``}）`,
            `info`,
          )),
        b(i) && ((a.waves += 1), a.waves === 2 && this.lawKey() === `huygens` && (t.J += 1)),
        await this.induce(n(i) ? `unit` : i.type === `experiment` ? `experiment` : `energy`, {
          unit: n(i) ? d : null,
          card: i.id,
        }));
    }
    isMagnet(e) {
      return n(e) && e.field.split(`+`).includes(`mag`);
    }
    attracted(e) {
      if (!e.pole) return !1;
      let t = this.p(e.owner).field,
        n = t.indexOf(e);
      return [t[n - 1], t[n + 1]].some((t) => t && t.pole && t.pole !== e.pole);
    }
    induceCtx = {};
    async induce(e, t) {
      let n = `${this.s.round}-${this.s.curPos}`,
        r = this.lawKey() === `lenz` ? 2 : 1;
      for (let i of this.opponents(this.cur))
        for (let a of [...i.field]) {
          let o = s(a.card);
          for (let s of o.fx.induce ?? [])
            (s.on === e || (s.on === `play` && [`unit`, `experiment`, `energy`].includes(e))) &&
              ((a.induced === n && (a.inducedN ?? 0) >= r) ||
                (i.field.includes(a) &&
                  ((s.self && t.target !== a) ||
                    ((a.inducedN = a.induced === n ? (a.inducedN ?? 0) + 1 : 1),
                    (a.induced = n),
                    (this.induceCtx = t),
                    (this.curSrc = o.id),
                    this.log(i.idx, `【誘導】${o.name}が反応した`, `induce`),
                    await this.runFx(i, s.acts, o, `【誘導】`, a.uid),
                    this.lawKey() === `faraday` &&
                      ((i.nextJ += 1), this.log(i.idx, `ファラデーの電磁誘導の法則：次のターン+1J`, `law`)),
                    (this.induceCtx = {})))));
        }
    }
    canScrap(e) {
      return e.owner === this.cur.idx && !(l(s(e.card), `haste`) && e.born === this.s.round);
    }
    scrapUnit(e) {
      let t = this.cur,
        n = t.field.findIndex((t) => t.uid === e);
      if (n < 0) throw Error(`no such unit`);
      if (!this.canScrap(t.field[n])) throw Error(`片づけられない`);
      this.st(`scrap`);
      let [r] = t.field.splice(n, 1);
      this.toDiscard(t, r.orig ?? r.card);
    }
    price(e) {
      let t =
        e.cost +
        (e.type === `paper`
          ? (this.s.params.paperCostAdd ?? 0) + (this.s.params.paperEscalate ? (this.s.paperCount ?? 0) : 0)
          : 0);
      return (
        (t += this.s.params.costAdj?.[e.id] ?? 0),
        this.lawKey() === `maxwell` &&
          (e.field.includes(`elec`) || e.field.includes(`mag`) || e.field.includes(`wave`)) &&
          (t = Math.max(1, t - 1)),
        b(e) && this.t.waveDisc && (t -= this.t.waveDisc),
        Math.max(1, t)
      );
    }
    // 棚の材料の値段（2026-12-18：最初に買った人の−1Jをなくした）
    shelfPrice(e) {
      return Math.max(1, this.price(s(e)) - (this.s.params.shelfDiscount ?? 0));
    }
    // 棚に材料が並んだ周だけ、1人1種類1枚まで（2026-12-18）。p：買う人、e：カードID
    shelfLimitHit(p, e) {
      return (
        this.s.shelfOpenAt !== void 0 &&
        this.s.round === this.s.shelfOpenAt &&
        (this.s.shelfOpenBuys ?? []).includes(`${p.idx}:${e}`)
      );
    }
    blackPrice(e) {
      let t = this.price(e);
      return t + Math.max(2, Math.ceil(t / 2));
    }
    papersLeft() {
      return Math.max(0, this.s.players.length - (this.s.papersSold ?? 0));
    }
    buyOptions() {
      let e = this.s.market.map((e, t) => ({ from: `market`, index: t, id: e, price: this.price(s(e)) })),
        n = (this.s.shelf ?? [])
          .map((e, t) => ({
            from: `shelf`,
            index: t,
            id: e,
            price: this.shelfPrice(e),
          }))
          .filter((e) => !this.shelfLimitHit(this.cur, e.id)),
        r = (this.s.base ?? []).map((e, t) => ({ from: `base`, index: t, id: e, price: this.price(s(e)) })),
        i = (this.s.black ?? []).map((e, t) => ({
          from: `black`,
          index: t,
          id: e,
          price: this.blackPrice(s(e)),
        }));
      let a = (e) =>
        this.cur.bought.filter((t) => t === e).length < (Xt[e] ?? 99) &&
        !(s(e).type === `paper` && this.papersLeft() <= 0) &&
        !(e === `N10` && this.s.params.confTheme && !this.nextConfTheme(this.cur));
      return e
        .concat(
          t
            .map((e, t) => ({ from: `supply`, index: t, id: e, price: this.price(s(e)) }))
            .filter((e) => a(e.id)),
          n,
          r,
          i,
        )
        .filter((e) => !(e.id === `N10` && this.s.round + 1 < 4));
    }
    async buy(e, n) {
      let i = this.cur;
      let a =
        e === `market`
          ? this.s.market[n]
          : e === `shelf`
            ? this.s.shelf?.[n]
            : e === `base`
              ? this.s.base?.[n]
              : e === `black`
                ? this.s.black?.[n]
                : t[n];
      if (a === void 0) throw Error(`no such card`);
      if (e === `supply` && i.bought.filter((e) => e === a).length >= (Xt[a] ?? 99))
        throw Error(`${s(a).name}は1人${Xt[a]}枚までしか買えない`);
      let o = s(a);
      if (o.type === `paper` && this.papersLeft() <= 0) throw Error(`論文はこの試合ではもう売り切れ`);
      if (a === `N10` && this.s.round + 1 < 4) throw Error(`学会発表は4周目から買える`);
      if (a === `N10` && this.s.params.confTheme && !this.nextConfTheme(i))
        throw Error(`学会発表で足せる研究テーマが、もうない`);
      if (e === `shelf` && this.shelfLimitHit(i, a))
        throw Error(`棚に材料が並んだ周は、同じ材料を1人1枚までしか買えない`);
      let d = e === `shelf` ? this.shelfPrice(a) : e === `black` ? this.blackPrice(o) : this.price(o);
      if (d > i.J) throw Error(`エネルギーが足りない`);
      if (
        ((i.J -= d),
        i.bought.push(a),
        e === `shelf` &&
          this.s.round === this.s.shelfOpenAt &&
          (this.s.shelfOpenBuys ??= []).push(`${i.idx}:${a}`),
        (this.t.buys += 1),
        e === `shelf` && this.s.shelf.splice(n, 1),
        e === `base` && !this.s.baseUnlimited && this.s.base.splice(n, 1),
        e === `market` &&
          (this.s.market.splice(n, 1), this.s.mdeck.length && this.s.market.push(r.drawMarket(this.s))),
        o.type === `paper`)
      ) {
        this.s.papersSold = (this.s.papersSold ?? 0) + 1;
        let e = o.fx.paper ?? 0,
          t = o.fx.paperIf;
        if (t) {
          let [n, r] = t,
            a =
              n === `mech`
                ? i.field.filter((e) => s(e.card).field.includes(`mech`)).length >= 2
                : n === `lowent`
                  ? i.discard.filter((e) => e === `ENT`).length <= 3
                  : n === `devices`
                    ? i.field.filter((e) => s(e.card).type === `device`).length >= 2
                    : n === `waves`
                      ? this.t.waves >= 2
                      : n === `flag`
                        ? i.field.some((e) => l(s(e.card), t[2]))
                        : n === `has`
                          ? i.field.some((e) => s(e.card).base.some((e) => t[2].includes(e)))
                          : n === `hasall`
                            ? t[2].every((e) => i.field.some((t) => s(t.card).base.includes(e)))
                            : n === `entlead`
                              ? this.opponents(i).some(
                                  (e) =>
                                    e.discard.filter((e) => e === `ENT`).length >
                                    i.discard.filter((e) => e === `ENT`).length,
                                )
                              : n === `res`
                                ? this.t.resHappened
                                : n === `decayunit`
                                  ? i.field.some((e) => c(s(e.card)))
                                  : n === `superpos`
                                    ? i.field.some((e) => e.sp)
                                    : n === `pending`
                                      ? !!i.pend?.length
                                      : n === `charge5`
                                        ? (i.charge ?? 0) >= 5
                                        : n === `circuits2`
                                          ? this.circuits(i) >= 2
                                          : n === `induce2`
                                            ? i.field.filter((e) => !!s(e.card).fx.induce?.length).length >= 2
                                            : n === `attract`
                                              ? i.field.some((e) => this.attracted(e))
                                              : n === `power5`
                                                ? i.field.some((e) => this.power(e) >= 5)
                                                : n === `coin` && this.coin();
          (this.chk(i, o, a, `追加点の条件を満たした`, `追加点の条件を満たしていない`),
            this.st(`try:paper_${n}`),
            a && ((e += n === `mech` ? 2 : r), this.st(`hit:paper_${n}`)));
        }
        (this.s.params.paperDisc && (e = Math.max(0, e - 1) + Math.min(i.discovered.length, 2)),
          this.s.params.paperEscalate && (this.s.paperCount = (this.s.paperCount ?? 0) + 1));
        let n = this.s.params.paperCap;
        if (n !== void 0) {
          let t = i.paperDp ?? 0;
          ((e = Math.max(0, Math.min(e, n - t))), (i.paperDp = t + e));
        }
        ((i.dp += e), this.log(i.idx, `${o.name}を買った（+${e}点）`, `dp`));
      } else this.log(i.idx, `${o.name}を買った`, `buy`);
      a === `N10` && this.s.params.confTheme
        ? (this.confTheme(i), await this.step([a]), await this.induce(`buy`, { card: a }))
        : (i.discard.push(a), await this.step([a]), await this.induce(`buy`, { card: a }));
    }
    researchCandidates(t) {
      let n = (t) => {
          let n = s(t);
          return n.type in e && !n.gen && !ln.includes(t) && n.field !== `neutral` && !t.startsWith(`S`);
        },
        r = [];
      return (
        t.hand.forEach((e, t) => {
          n(e) && r.push({ zone: `hand`, index: t, id: e });
        }),
        t.field.forEach((e, t) => {
          n(e.card) && r.push({ zone: `field`, index: t, id: e.card });
        }),
        t.discard.forEach((e, t) => {
          n(e) && r.push({ zone: `discard`, index: t, id: e });
        }),
        r
      );
    }
    async research(e, t) {
      let n = this.cur;
      if (!this.researchAvailable()) throw Error(`研究は1ターンに1回まで（共同研究を使うともう1回）`);
      this.t.researched && (this.t.extraRes = (this.t.extraRes ?? 1) - 1);
      for (let n of [e, t]) this.st(`research_from_${n.zone}`);
      let r = (e) =>
          e.zone === `hand`
            ? n.hand[e.index]
            : e.zone === `field`
              ? n.field[e.index]?.card
              : n.discard[e.index],
        i = r(e),
        a = r(t);
      if (!i || !a) throw Error(`no such card`);
      let c = this.researchCostFor(i, a);
      if (n.J < c) throw Error(`エネルギーが足りない`);
      if (s(i).name === s(a).name) throw Error(`同じ名前のカードは組み合わせられない`);
      if (s(i).gen || s(a).gen) throw Error(`研究で生まれたカードは研究に使えない`);
      if (ln.includes(i) || ln.includes(a)) throw Error(`電池と観察は研究に使えない`);
      if (s(i).type !== s(a).type) throw Error(`研究は同じ種類のカードどうしでしかできない`);
      if (s(i).field === `neutral` || s(a).field === `neutral` || i.startsWith(`S`) || a.startsWith(`S`))
        throw Error(`常設のカードは研究に使えない`);
      n.J -= c;
      let l = [e, t].sort((e, t) => (e.zone === t.zone ? t.index - e.index : 0));
      for (let e of l)
        e.zone === `hand`
          ? n.hand.splice(e.index, 1)
          : e.zone === `field`
            ? n.field.splice(e.index, 1)
            : n.discard.splice(e.index, 1);
      let u = (e) => !e.owners || e.owners.includes(n.idx),
        d = this.themesOpen() ? this.s.themes?.find((e) => S(e.a, e.b) === S(i, a) && u(e)) : void 0;
      this.s.themes?.some((e) => S(e.a, e.b) === S(i, a) && !u(e)) &&
        !d &&
        this.log(n.idx, `ほかの人が学会発表で足した研究テーマなので、「試作」の発見になった`, `info`);
      let p = d && !(d.all ?? []).includes(n.idx) ? d : void 0;
      (d &&
        !p &&
        this.log(
          n.idx,
          `この研究テーマの大発見は、もう作った（1人1回まで）。今回は「試作」の発見になった`,
          `info`,
        ),
        !p &&
          !this.themesOpen() &&
          this.s.themes?.some((e) => S(e.a, e.b) === S(i, a) && u(e)) &&
          this.log(
            n.idx,
            `研究テーマは${(this.s.params.themeFrom ?? 0) + 1}周目から。今は「試作」の発見になった`,
            `info`,
          ));
      let m = !!p && n.discovered.length >= (this.s.params.discCap ?? 99),
        h = (this.s.params.discMode === `themes` && !p && f(i, a) !== void 0) || m;
      m && this.log(n.idx, `大発見は1人${this.s.params.discCap}つまで。この研究は発見になった`, `info`);
      let g = h ? `G:${i}+${a}` : o(i, a);
      (n.deck.unshift(g),
        (n.lastResearched = g),
        this.log(n.idx, `${s(g).name}を山札に入れた`, `info`),
        (n.researchCount += 1),
        (this.t.researched = !0));
      let _ = S(i, a),
        v = !h && f(i, a) !== void 0,
        y = 0,
        b = this.s.params.themeClaimMax ?? 1,
        x = v && p && b > 1 ? `${n.idx}:${_}` : _,
        C = !p || b <= 1 || (p.all ?? []).length < b;
      (h &&
        this.log(
          n.idx,
          `（大発見になる組み合わせだが、この対戦の研究テーマではないので発見になった）`,
          `info`,
        ),
        !this.s.seen.includes(x) &&
          C &&
          (this.s.seen.push(x),
          (y = v ? this.s.params.discoveryDp : this.s.params.researchDp),
          (n.dp += y),
          (n.researchDp += y)),
        v && n.discovered.push(g),
        p &&
          v &&
          b > 1 &&
          C &&
          !(p.all ?? []).includes(n.idx) &&
          ((p.all = [...(p.all ?? []), n.idx]), p.by === null && ((p.by = n.idx), this.addTheme())));
      let ee = b > 1 ? void 0 : this.s.themes?.find((e) => e.d === g && e.by === null);
      if (ee) {
        ee.by = n.idx;
        let e = this.s.params.themeBonus ?? 3;
        ((n.dp += e),
          (n.themeDp = (n.themeDp ?? 0) + e),
          (y += e),
          this.log(n.idx, `研究テーマ「${s(g).name}」を最初に作った（+${e}点）`, `dp`));
      }
      return (
        this.log(
          n.idx,
          `研究：${s(g).name}が生まれた${y ? `（+${y}点）` : ``}`,
          v ? `discovery` : `research`,
        ),
        await this.step([g]),
        await this.induce(`research`, { card: g }),
        g
      );
    }
    nextConfTheme(e) {
      return this.s.themeOrder?.[e.confN ?? 0] ?? null;
    }
    confTheme(e) {
      let t = this.s,
        n = t.params,
        r = this.nextConfTheme(e);
      if (!r) return;
      e.confN = (e.confN ?? 0) + 1;
      let [i, a] = s(r).parents;
      t.themes ??= [];
      let o = t.themes.find((e) => e.d === r && e.owners);
      if (o) {
        (o.owners.includes(e.idx) || o.owners.push(e.idx),
          this.log(
            e.idx,
            `学会発表：研究テーマ「${s(r).name}」（${s(i).name}＋${s(a).name}）が自分のテーマに加わった（材料はもう棚にある）`,
            `newtheme`,
          ));
        return;
      }
      t.themes.push({ d: r, a: i, b: a, by: null, owners: [e.idx] });
      let c = new Set(t.themePool ?? []),
        l = new Set(t.themeField ?? []);
      for (let e of [i, a])
        if (!c.has(e) && l.has(e)) {
          for (let n = 0; n < 2; n++) t.mdeck.splice(qt(t.rng, t.mdeck.length + 1), 0, e);
          (t.themePool ??= []).push(e);
        }
      for (let e of [i, a])
        if (e !== `N01` && e !== `N02`)
          for (let r = 0; r < (n.shelfCopies || t.players.length); r++) (t.shelf ??= []).push(e);
      this.log(
        e.idx,
        `学会発表：自分だけの研究テーマ「${s(r).name}」が加わった（${s(i).name}＋${s(a).name}）`,
        `newtheme`,
      );
    }
    addTheme() {
      let e = this.s,
        t = e.params,
        n = e.themeMax ?? t.themeAdd ?? 0;
      if (!e.themes || e.themes.length >= n || !e.themeRest?.length) return;
      let r = new Set(e.themes.flatMap((e) => [e.a, e.b])),
        i = new Set(e.themePool ?? []),
        a = (e) => s(e).parents.every((e) => i.has(e)),
        o = (e) => s(e).parents.every((e) => !r.has(e)),
        c = e.themeRest.findIndex((e) => a(e) && o(e));
      (c < 0 && (c = e.themeRest.findIndex(a)), c < 0 && (c = e.themeRest.findIndex(o)), c < 0 && (c = 0));
      let l = e.themeRest.splice(c, 1)[0],
        [u, d] = s(l).parents;
      e.themes.push({ d: l, a: u, b: d, by: null });
      let f = new Set(e.themePool ?? []),
        p = new Set(e.themeField ?? []);
      for (let t of [u, d])
        if (!f.has(t) && p.has(t)) {
          for (let n = 0; n < 2; n++) e.mdeck.splice(qt(e.rng, e.mdeck.length + 1), 0, t);
          (e.themePool ??= []).push(t);
        }
      let m = t.shelfMode ?? `all`;
      if (m === `all` || m === `late`) {
        for (let n of [u, d])
          if (n !== `N01` && n !== `N02`)
            for (let r = 0; r < (t.shelfCopies || this.s.players.length); r++)
              m === `late` && e.round + 1 < (t.shelfRound ?? 4)
                ? (e.shelfLater ??= []).push(n)
                : (e.shelf ??= []).push(n);
      }
      this.log(
        this.cur.idx,
        `新しい研究テーマ「${s(l).name}」が加わった（${s(u).name}＋${s(d).name}）`,
        `newtheme`,
      );
    }
    canAct(e) {
      let t = s(e.card);
      return e.owner !== this.cur.idx ||
        t.power === null ||
        (t.type === `device` && !l(t, `attacker`)) ||
        this.t.acted.filter((t) => t === e.uid).length >= (l(t, `double_attack`) ? 2 : 1) ||
        (e.born === this.s.round && !l(t, `haste`))
        ? !1
        : this.power(e) > 0 || this.chargeBoostMax(e) > 0;
    }
    chargeToJLeft(e) {
      let t = this.s.params.elecConvert ?? 0;
      return !t || this.fieldRule() !== `elec` || e !== this.cur || this.t.conv
        ? 0
        : Math.floor((e.charge ?? 0) / t);
    }
    chargeToJ(e) {
      let t = this.cur,
        n = this.s.params.elecConvert ?? 0;
      return (
        (e = Math.floor(e)),
        !n || e <= 0 || e > this.chargeToJLeft(t)
          ? !1
          : ((t.charge = (t.charge ?? 0) - n * e),
            (t.J += e),
            (this.t.conv = !0),
            this.log(t.idx, `電荷${n * e}を払って+${e}J（電気のルール）`, `info`),
            !0)
      );
    }
    chargeBoostMax(e) {
      let t = (s(e.card).fx.chargeAtk ?? 0) - (e.cboost ?? 0);
      return t > 0 ? Math.min(t, this.p(e.owner).charge ?? 0) : 0;
    }
    chargeUnit(e, t) {
      let n = this.findUnit(e);
      if (!n || n.owner !== this.cur.idx || t < 1 || t > this.chargeBoostMax(n))
        throw Error(`電荷をためられない`);
      ((this.cur.charge = (this.cur.charge ?? 0) - t),
        (n.cboost = (n.cboost ?? 0) + t),
        this.log(this.cur.idx, `電荷を${t}使って、${s(n.card).name}の力+${t}（1回攻撃するまで）`, `info`));
    }
    exciteBy(e, t) {
      if (e.lv === void 0) return 0;
      let n = e.lv;
      return ((e.lv = Math.min(s(e.card).fx.lvMax ?? 0, n + t)), e.lv - n);
    }
    exciteLeft(e) {
      if (!this.s.params.qLevels || e !== this.cur || e.J < 1) return 0;
      let t = (this.s.params.qExciteCap ?? 2) + +(this.lawKey() === `planck_ex`);
      return Math.max(0, Math.min(e.J, t - (this.t.excites ?? 0)));
    }
    exciteJ(e) {
      let t = this.cur,
        n = this.findUnit(e);
      if (
        !n ||
        n.owner !== t.idx ||
        n.lv === void 0 ||
        this.exciteLeft(t) <= 0 ||
        n.lv >= (s(n.card).fx.lvMax ?? 0)
      )
        throw Error(`励起できない`);
      (--t.J,
        (this.t.excites = (this.t.excites ?? 0) + 1),
        (n.lv += 1),
        this.log(t.idx, `1Jで${s(n.card).name}を励起した（準位${n.lv}）`, `info`));
    }
    canEmit(e) {
      return (
        !!this.s.params.qLevels &&
        e.owner === this.cur.idx &&
        (e.lv ?? 0) > 0 &&
        !!s(e.card).fx.emit &&
        (this.t.emitted ?? []).filter((t) => t === e.uid).length < (l(s(e.card), `emit2`) ? 2 : 1)
      );
    }
    async emit(e, t) {
      let n = this.findUnit(e);
      if (!n || !this.canEmit(n) || t < 1 || t > (n.lv ?? 0) || (this.lawKey() === `selection` && t > 1))
        throw Error(`放出できない`);
      ((this.t.emitted ??= []).push(n.uid), await this.emitRun(n, t, !1));
    }
    async emitRun(e, t, n) {
      let r = this.p(e.owner),
        i = s(e.card);
      ((e.lv = (e.lv ?? 0) - t), (this.t.emitSum = (this.t.emitSum ?? 0) + t));
      let a = t;
      (!this.t.grating && this.hasFlagP(r, `grating`) && ((this.t.grating = !0), (a += 1)),
        this.log(r.idx, `${i.name}が${t}段【放出】した${n ? `（連鎖）` : ``}（準位${e.lv}）`, `info`));
      for (let t = 0; t < a; t++) await this.runFx(r, i.fx.emit ?? [], i, `【放出】`, e.uid);
      (this.lawKey() === `bohr` && (r.J += t),
        l(i, `rydberg`) &&
          t >= 4 &&
          ((r.dp += 1), this.log(r.idx, `${i.name}：一度に${t}段【放出】したのでDP+1`, `dp`)));
    }
    turbAt(e) {
      return this.lawKey() === `continuity`
        ? 1 / 0
        : this.p(e.owner).field.some((e) => l(s(e.card), `tank`))
          ? 7
          : this.lawKey() === `navier`
            ? 4
            : 5;
    }
    async addPr(e, t, n) {
      t <= 0 ||
        (n && this.lawKey() === `pascal` && (t += 1),
        (e.pr = (e.pr ?? 0) + t),
        await this.checkTurb(this.p(e.owner)));
    }
    async checkTurb(e) {
      let t = e.field.filter((e) => (e.pr ?? 0) >= this.turbAt(e));
      if (t.length) {
        for (let e of t) e.pr = 0;
        (this.gainJunk(e, `JF`, 1),
          this.st(`hit:turbulence`),
          this.log(
            e.idx,
            `乱流：${t.map((e) => s(e.card).name).join(`・`)}の圧力が0になり、実験台のカードすべての耐久−1（ごみ詰まり1）`,
            `info`,
          ));
        for (let t of [...e.field])
          e.field.includes(t) && ((t.dmg += 1), t.dmg >= this.hp(t) && (await this.destroy(t)));
      }
    }
    flowMul(e) {
      return l(s(e.card), `nozzle`) ? (this.lawKey() === `bernoulli` ? 3 : 2) : 1;
    }
    async fluidFlow(e, t, n) {
      for (let r = 0; r < t; r++) {
        let t = [...e.field];
        if (!t.some((e) => (e.pr ?? 0) > 0)) break;
        let r = this.onFx ? this.fxSnap() : null,
          i = new Set();
        for (let n of t)
          if (!((n.pr ?? 0) <= 0)) {
            if (n.dam)
              (i.add(n.uid), this.log(e.idx, `${s(n.card).name}はせき止められていて流れない`, `info`));
            else if (l(s(n.card), `valve`)) {
              let t = this.deciders[e.idx];
              (t.chooseOption
                ? await t.chooseOption(
                    this,
                    e.idx,
                    [`流す（圧力${n.pr}）`, `止める（ためておく）`],
                    `valve`,
                    [n.card, n.card],
                  )
                : 0) === 1 && (i.add(n.uid), this.log(e.idx, `${s(n.card).name}：弁を閉じた`, `info`));
            }
          }
        let a = new Map(),
          o = 0;
        t.forEach((e, n) => {
          let r = e.pr ?? 0;
          if (r <= 0 || i.has(e.uid)) return;
          e.pr = 0;
          let s = r * this.flowMul(e);
          n < t.length - 1 ? a.set(t[n + 1].uid, (a.get(t[n + 1].uid) ?? 0) + s) : (o += s);
        });
        for (let e of t) {
          let t = a.get(e.uid) ?? 0;
          t && (e.pr = (e.pr ?? 0) + t + +!!l(s(e.card), `leaf`));
        }
        (await this.checkTurb(e),
          this.log(e.idx, `流体のルール：圧力が1つ右へ流れた`, `info`),
          r && this.fxEmit(r, e.idx, t[0].card, `流れ`, t[0].uid),
          o > 0 && (await this.fluidExit(e, t[t.length - 1], o, n)));
      }
    }
    async fluidExit(e, t, n, r) {
      let i = s(t.card),
        a = e.hand.filter((e) => e === `JF`).length,
        o = Math.max(0, n + +(this.lawKey() === `torricelli`) - a);
      if (!i.fx.exit?.length) {
        this.log(e.idx, `出口へ圧力${n}が出たが、${i.name}に【出口】の効果がない`, `info`);
        return;
      }
      if (
        (this.log(e.idx, `出口：${i.name}から圧力${o}が出た${a ? `（ごみ詰まりで−${a}）` : ``}`, `info`),
        o <= 0)
      )
        return;
      this.st(`hit:exit`);
      let c = this.onFx ? this.fxSnap() : null;
      for (let t of i.fx.exit) {
        let n = t[0],
          a = t[1] ?? 1;
        if (n === `dp_per_pr`) {
          let t = Math.floor(o / a);
          t && ((e.dp += t), this.log(e.idx, `${i.name}：DP+${t}`, `dp`));
        } else if (n === `J_per_pr`) r ? (e.nextJ += o * a) : (e.J += o * a);
        else if (n === `dmg_per_pr`)
          for (let t = 0; t < o; t++) {
            let t = await this.pick(e, `damage`, a, () => !0);
            if (!t) break;
            await this.damage(t, a);
          }
        else await this.act(e, t, i);
      }
      c && this.fxEmit(c, e.idx, t.card, `出口`, t.uid);
    }
    resSpendLeft(e) {
      return this.fieldRule() !== `wave` || e !== this.cur
        ? 0
        : Math.max(
            0,
            Math.min(e.resCounter ?? 0, (this.s.params.resSpendCap ?? 99) - (this.t.resSpent ?? 0)),
          );
    }
    resUnitLeft(e, t) {
      return Math.max(0, (this.s.params.resUnitCap ?? 99) - ((t === `pow` ? e.resPow : e.resHp) ?? 0));
    }
    resBoost(e, t, n) {
      let r = this.cur,
        i = this.findUnit(e);
      if (!i || i.owner !== r.idx || n < 1 || n > this.resSpendLeft(r) || n > this.resUnitLeft(i, t))
        throw Error(`共鳴カウンターを使えない`);
      let a = s(i.card);
      if (t === `pow` && a.power === null) throw Error(`力のないカード`);
      ((r.resCounter = (r.resCounter ?? 0) - n),
        (this.t.resSpent = (this.t.resSpent ?? 0) + n),
        t === `pow`
          ? ((i.temp += n),
            (i.resPow = (i.resPow ?? 0) + n),
            (i.tempSrc ??= []).push(`共鳴 +${n}`),
            this.log(r.idx, `共鳴カウンターを${n}使って、${a.name}の力+${n}（このターン）`, `info`))
          : ((i.shield = (i.shield ?? 0) + n),
            (i.resHp = (i.resHp ?? 0) + n),
            this.log(
              r.idx,
              `共鳴カウンターを${n}使って、${a.name}の耐久+${n}（次の相手のターンの終わりまで）`,
              `info`,
            )));
    }
    maxAttackPower(e) {
      return this.power(e) + this.chargeBoostMax(e);
    }
    chargeNeed = 0;
    chargeOpts = [];
    attackTargets(e) {
      let t = this.cur,
        n = this.lawKey(),
        r = this.opponents(t);
      if (this.s.params.adjacentAttack && this.s.players.length >= 3) {
        let e = this.leftOf(t),
          n = this.rightOf(t);
        r = r.filter((t) => t === e || t === n);
      }
      n === `lorentz` && l(s(e.card), `charged`) && (r = [this.leftOf(t)]);
      let i = r
        .flatMap((e) => e.field)
        .filter((e) => !l(s(e.card), `untargetable`) && !(e.sp && n === `complement`));
      if (n === `fermat` && i.length) {
        let e = Math.min(...i.map((e) => this.hp(e)));
        i = i.filter((t) => this.hp(t) === e);
      }
      return i;
    }
    measurable(e) {
      return this.measurePlan(e).map((e) => e.u);
    }
    measurePlan(e) {
      e.charge;
      let t = [];
      for (let n of e.field) {
        let e = s(n.card);
        if (e.power === null || !(e.type === `particle` || e.base.includes(`M14`))) continue;
        let r = n.pole && this.attracted(n);
        this.power(n) -
          (r && this.inPoleChain(n) ? 1 : 0) -
          (r && this.s.params.magAttNoMeasure && this.fieldRule() === `mag`
            ? (this.lawKey() === `biot` ? 2 : 1) + +!!l(e, `neodymium`)
            : 0) -
          (this.s.params.resPowMeasure === !1 ? (n.resPow ?? 0) : 0) >=
          3 && t.push({ u: n, spend: 0 });
      }
      return t;
    }
    canMeasure(e) {
      return (
        !this.s.params.autoMeasure &&
        this.canAct(e) &&
        this.power(e) >= 3 &&
        (!!this.s.params.measurePerUnit || !this.t.measured)
      );
    }
    async measure(e) {
      let t = this.findUnit(e);
      if (!t || !this.canMeasure(t)) throw Error(`計測できない`);
      (this.t.acted.push(t.uid),
        this.st(`try:measure`),
        this.power(t) > (s(t.card).power ?? 0) && this.st(`hit:measure_boosted`),
        (this.t.measured = !0));
      let n = this.onFx ? this.fxSnap() : null;
      ((this.cur.dp += 1),
        (this.cur.measureDp = (this.cur.measureDp ?? 0) + 1),
        this.log(this.cur.idx, `${s(t.card).name}で計測した（+1点）`, `dp`),
        n && this.fxEmit(n, this.cur.idx, t.card, `計測`, t.uid),
        await this.step([t.card]));
    }
    async attack(e, t) {
      let n = this.onFx ? this.fxSnap() : null,
        r = this.findUnit(e)?.card ?? ``,
        i = this.s.log.length,
        a = this.findUnit(e),
        o = a?.lv ?? 0;
      try {
        await this.attackInner(e, t);
      } finally {
        (a && (a.cboost = 0),
          a &&
            o > 0 &&
            a.lv !== void 0 &&
            ((a.lv = 0),
            this.log(this.cur.idx, `${s(a.card).name}：準位を${o}段使って攻撃した（準位0）`, `info`)));
      }
      if (n) {
        let t = this.s.log
          .slice(i)
          .filter((e) => e.kind === `coin` || e.kind === `cancel`)
          .map((e) => ({ player: e.player, text: e.text, good: !1 }));
        this.fxEmit(n, this.cur.idx, r, `攻撃`, e, t);
      }
    }
    async attackInner(e, t) {
      let n = this.findUnit(e),
        r = this.findUnit(t);
      if (!n || !r || !this.canAct(n)) throw Error(`攻撃できない`);
      if (!this.attackTargets(n).includes(r)) throw Error(`その相手は攻撃できない`);
      (this.t.acted.push(n.uid),
        (this.t.atks = (this.t.atks ?? 0) + 1),
        this.st(`try:attack`),
        this.power(n) > (s(n.card).power ?? 0) && this.st(`hit:attack_boosted`));
      let i = this.lawKey(),
        a = s(n.card),
        o = this.power(n);
      (i === `coulomb` && l(a, `charged`) && (o += 1),
        l(a, `spin_atk`) && (n.lv ?? 0) > 0 && (o += 1),
        i === `gravity` && this.hp(n) >= 4 && (o += 1),
        i === `diffraction` && b(a) && s(r.card).type === `device` && (o += 1));
      let c = this.chargeBoostMax(n),
        u = 0;
      if (c > 0) {
        let e = Array.from({ length: c }, (e, t) => c - t);
        (o > 0 && e.push(0),
          (this.chargeOpts = e),
          (this.chargeNeed = this.hp(r) - r.dmg - o - (this.lawMod()?.dmg ?? 0)));
        let t = this.deciders[this.cur.idx],
          i =
            e.length === 1 || !t.chooseOption
              ? 0
              : await t.chooseOption(
                  this,
                  this.cur.idx,
                  e.map((e) => (e ? `電荷を${e}使う（攻撃+${e}）` : `電荷を使わない`)),
                  `chargeatk`,
                  e.map(() => n.card),
                ),
          a = e[Math.max(0, Math.min(e.length - 1, i))];
        a > 0 &&
          ((this.cur.charge = (this.cur.charge ?? 0) - a),
          (o += a),
          (u = a),
          this.log(this.cur.idx, `電荷を${a}使って攻撃+${a}`, `info`));
      }
      let d = o - this.power(n) + (this.lawMod()?.dmg ?? 0);
      if (
        (this.log(
          this.cur.idx,
          `${a.name}で${s(r.card).name}を攻撃（${o + (this.lawMod()?.dmg ?? 0)}${d > 0 && this.s.law ? `、法則「${s(this.s.law).name}」で+${d}` : ``}）`,
          `attack`,
        ),
        await this.step([n.card, r.card]),
        await this.induce(`attack`, { unit: n, target: r }),
        !this.cur.field.includes(n) || !this.p(r.owner).field.includes(r))
      )
        return;
      if (
        ((o =
          this.power(n) +
          u +
          (i === `coulomb` && l(a, `charged`) ? 1 : 0) +
          +(i === `gravity` && this.hp(n) >= 4) +
          (i === `diffraction` && b(a) && s(r.card).type === `device` ? 1 : 0) +
          (i === `lorentz2` && this.attracted(n) ? 1 : 0)),
        i === `uncertainty`)
      ) {
        let e = this.coin();
        if (
          ((this.curSrc = this.s.law),
          this.log(this.cur.idx, `不確定性原理：${this.coinText(e)} → ${e ? `命中` : `外れた`}`, `coin`),
          !e)
        )
          return;
      }
      if (n.sp) {
        let e = this.coin();
        if (
          ((this.curSrc = n.card),
          this.log(
            this.cur.idx,
            `未確定の${a.name}の攻撃：${this.coinText(e)} → ${e ? `当たり` : `外れ`}`,
            `coin`,
          ),
          !e)
        )
          return;
      }
      if (r.sp && !this.t.tunnel) {
        let e = this.coin();
        if (
          ((this.curSrc = r.card),
          this.log(
            this.cur.idx,
            `未確定の${s(r.card).name}への攻撃：${this.coinText(e)} → ${e ? `当たり` : `外れ`}`,
            `coin`,
          ),
          !e)
        )
          return;
      }
      let f = this.p(r.owner),
        p = r.dmg + o >= this.hp(r),
        m = (f.ambush ?? []).findIndex((e) => s(e).fx.react === `cage`);
      if (
        p &&
        m >= 0 &&
        !l(a, `pierce`) &&
        !this.t.tunnel &&
        !(b(a) && i === `diffraction`) &&
        (await this.deciders[f.idx].wantsCage(this, f.idx, r, n))
      ) {
        let [e] = f.ambush.splice(m, 1);
        this.log(f.idx, `${s(e).name}（待ちぶせ）で攻撃を防いだ`, `cancel`);
      } else
        l(a, `annihilate`) && s(r.card).base.includes(`E05`)
          ? (await this.destroy(r), await this.destroy(n), this.log(this.cur.idx, `対消滅！`, `attack`))
          : (await this.damage(r, o, !1, n),
            b(a) &&
              l(s(r.card), `reflect_wave`) &&
              this.cur.field.includes(n) &&
              (this.log(f.idx, `反射鏡で波をはね返した`, `attack`), await this.damage(n, o)),
            i === `reaction` &&
              this.cur.field.includes(n) &&
              (this.log(this.cur.idx, `作用反作用の法則：${a.name}にも${o}ダメージが返った`, `law`),
              await this.damage(n, o)));
    }
    async startTurn() {
      this.onTurnStart?.(this);
      let e = this.cur;
      for (let t of e.field) t.shield &&= 0;
      if (
        ((this.s.turn = fn()),
        this.s.params.qLevels && this.s.params.qSpont !== !1 && !this.hasFlagP(e, `cooler`))
      ) {
        let t = this.onFx ? this.fxSnap() : null,
          n = [],
          r = null;
        for (let t of e.field)
          if ((t.lv ?? 0) > 0 && !l(s(t.card), `metastable`)) {
            let i = Math.min(t.lv, this.lawKey() === `spont2` ? 2 : 1),
              a = t.lv;
            ((t.lv -= i),
              (r ??= t),
              n.push({ uid: t.uid, card: t.card, player: e.idx, text: `✨準位${a}→${t.lv}`, good: !1 }),
              this.log(e.idx, `自然放出：${s(t.card).name}の準位が${i}段下がった（準位${t.lv}）`, `info`));
          }
        t && r && this.fxEmit(t, e.idx, r.card, `自然放出`, r.uid, n);
      }
      if (
        this.fieldRule() === `wave` &&
        (e.resCounter ?? 0) > 0 &&
        (this.s.params.resDecay || this.s.params.resHalf)
      ) {
        let t = e.resCounter ?? 0;
        ((e.resCounter = this.s.params.resHalf
          ? Math.floor(t / 2)
          : Math.max(0, t - (this.s.params.resDecay ?? 0))),
          e.resCounter !== t && this.log(e.idx, `共鳴の減衰：共鳴カウンター ${t}→${e.resCounter}`, `info`));
      }
      if (
        (e.noResNext &&
          ((this.s.turn.noRes = !0),
          (e.noResNext = !1),
          this.log(e.idx, `逆位相：このターンは【共鳴】が起きない`, `info`)),
        this.fieldRule() === `fluid`)
      ) {
        let t = e.field[e.field.length - 1];
        t &&
          (t.pr ?? 0) > 0 &&
          !s(t.card).fx.exit?.length &&
          (this.log(e.idx, `右端の${s(t.card).name}には【出口】がないので、圧力${t.pr}が消えた`, `info`),
          (t.pr = 0));
      }
      ((e.turns += 1),
        (e.ncUsed = !1),
        e.ambush?.length && (e.ambush = []),
        (e.J = e.nextJ),
        (e.nextJ = 0),
        e.coinPNext !== void 0 &&
          ((this.s.turn.coinP = e.coinPNext),
          this.log(
            e.idx,
            `デコヒーレンス：このターン、コインの表の確率が${e.coinPNext === 0.4 ? `2/5` : e.coinPNext}`,
            `info`,
          ),
          (e.coinPNext = void 0)),
        (e.nextWaveDisc &&=
          ((this.s.turn.waveDisc += e.nextWaveDisc),
          this.log(e.idx, `定常波：このターン、波カードを買うときのコスト−${e.nextWaveDisc}`, `info`),
          0)));
      let t = this.s.params.catchUp;
      if (
        (t &&
          Math.max(...this.s.players.map((e) => e.dp)) - e.dp >= t[0] &&
          ((e.J += t[1]), this.log(e.idx, `トップと${t[0]}点以上離れているので+${t[1]}J`, `info`)),
        this.log(e.idx, `${e.name}のターン`, `turn`),
        e.pend?.length)
      ) {
        let t = e.pend;
        e.pend = [];
        for (let n of t)
          (--n.left,
            n.left > 0
              ? e.pend.push(n)
              : (this.log(e.idx, `${s(n.src).name}の【予約】が起きた`, `info`),
                await this.runFx(e, n.acts, s(n.src), `【予約】`, null),
                this.pendFired(e)));
      }
      this.lawKey() === `darkE` && ((e.J += 1), this.log(e.idx, `ダークエネルギー：+1J`, `law`));
      let n = this.lawMod()?.turnAll;
      n?.length && this.s.law && (await this.runFx(e, n, s(this.s.law), `法則`, null));
      for (let t of [...e.field]) {
        if (!e.field.includes(t)) continue;
        let n = s(t.card);
        (l(n, `accel`) && t.accel < 3 && (t.accel += 1),
          await this.runFx(e, n.fx.turn, n, `【毎ターン】`, t.uid));
      }
      for (let t of [...e.field])
        t.sp &&
          e.field.includes(t) &&
          ((t.qage = (t.qage ?? 0) + 1), t.qage >= 1 && (await this.collapse(t, e.idx)));
      for (let t of [...e.field]) {
        let n = s(t.card);
        n.fx.fuel &&
          e.field.includes(t) &&
          ((t.age = (t.age ?? 0) + 1),
          t.age >= n.fx.fuel &&
            (this.log(e.idx, `${n.name}の燃料が切れた`, `info`),
            e.field.splice(e.field.indexOf(t), 1),
            this.toDiscard(e, t.orig ?? t.card)));
      }
      for (let t of [...e.field]) {
        let n = s(t.card);
        c(n) &&
          e.field.includes(t) &&
          (t.zeno
            ? (t.zeno = !1)
            : ((t.age = (t.age ?? 0) + 1),
              t.age >= Math.max(1, (n.fx.life ?? 2) - +(this.lawKey() === `weak`)) &&
                (await this.decayUnit(e, t, `timer`))));
      }
      for (let t of [...e.field]) {
        let n = s(t.card),
          r = (n.fx.rad ?? 0) ? (n.fx.rad ?? 0) + +!!this.hasFlagP(e, `rad_plus`) : 0;
        if (r && e.field.includes(t)) {
          for (let t of this.opponents(e)) {
            let i = this.hasFlagP(t, `shielding`) && !l(n, `pierce_rad`) ? 1 : 0,
              a = Math.max(0, r - i - +(this.lawKey() === `invsq`)),
              o = t.field.filter((e) => s(e.card).type === `particle` || s(e.card).type === `device`);
            if (
              o.length &&
              ((this.curSrc = n.id),
              this.log(
                e.idx,
                `【放射線】${n.name}が${t.name}の粒子・装置すべてに${a}ダメージ${i ? `（遮へいで−1）` : ``}`,
                `attack`,
              ),
              a > 0)
            )
              for (let e of o) t.field.includes(e) && (await this.damage(e, a));
          }
          e.field.includes(t);
        }
      }
    }
    async runFxOwner(e, t, n, r, i) {
      if (!t?.length) return;
      if (e === this.cur) {
        await this.runFx(e, t, n, r, i);
        return;
      }
      let a = e.J;
      await this.runFx(e, t, n, r, i);
      let o = e.J - a;
      ((e.J = a), o > 0 && (e.nextJ += o));
    }
    async decayUnit(e, t, n) {
      let r = s(t.card);
      if (
        (this.log(
          e.idx,
          `${r.name}が崩壊した${n === `destroyed` ? `（壊されたときにも崩壊が起こる）` : ``}`,
          `decay`,
        ),
        this.fieldRule() === `atom` &&
          n !== `destroyed` &&
          ((e.dp += 1),
          (e.decayDp = (e.decayDp ?? 0) + 1),
          this.log(e.idx, `崩壊で+1点（原子のルール）`, `dp`)),
        n !== `destroyed` &&
          l(r, `decay_dp2`) &&
          ((e.dp += 2), (e.decayDp = (e.decayDp ?? 0) + 2), this.log(e.idx, `${r.name}：崩壊で+2点`, `dp`)),
        this.opponents(e).some((e) => this.hasFlagP(e, `rods`)) ||
          (await this.runFxOwner(e, r.fx.decay, r, `【崩壊】`, t.uid)),
        this.hasFlagP(e, `geiger`) && this.draw(e, 1),
        this.hasFlagP(e, `plate`) && (e === this.cur ? (e.J += 1) : (e.nextJ += 1)),
        this.lawKey() === `decaylaw` &&
          (this.draw(e, 1), this.log(e.idx, `放射性崩壊の法則：カードを1枚引いた`, `law`)),
        this.lawKey() === `massdefect` &&
          (e === this.cur ? (e.J += 1) : (e.nextJ += 1), this.log(e.idx, `質量欠損：+1J`, `law`)),
        n !== `destroyed`)
      ) {
        let n = e.field.indexOf(t);
        (n >= 0 && (e.field.splice(n, 1), this.toDiscard(e, t.orig ?? t.card)), await this.chainReact(e));
      }
    }
    chainDepth = 0;
    async chainReact(e) {
      if (!(this.chainDepth >= 3)) {
        this.chainDepth += 1;
        try {
          for (let t of [...e.field]) {
            let n = s(t.card);
            n.fx.chain?.length &&
              e.field.includes(t) &&
              ((this.curSrc = n.id),
              this.log(e.idx, `【連鎖】${n.name}`, `chain`),
              await this.runFxOwner(e, n.fx.chain, n, `【連鎖】`, t.uid));
          }
        } finally {
          --this.chainDepth;
        }
      }
    }
    resign(e, t = `quit`) {
      if (this.s.finished) return;
      let n = this.p(e);
      ((n.resigned = !0),
        this.log(
          e,
          t === `drop`
            ? `${n.name}の通信が切れたまま戻らなかったので、${n.name}の負け`
            : `${n.name}がぬけたので、${n.name}の負け`,
          `end`,
        ));
      let r = this.s.players.filter((e) => !e.resigned);
      if (!r.length) return;
      let i = Math.max(...r.map((e) => e.dp)),
        a = [...this.s.order]
          .reverse()
          .map((e) => this.p(e))
          .find((e) => !e.resigned && e.dp === i);
      ((this.s.finished = !0),
        (this.s.winner = a.idx),
        this.log(a.idx, `${a.name}の勝ち！（${i}点・相手がぬけた）`, `end`));
    }
    async endTurn() {
      let e = this.cur;
      if (this.s.params.autoMeasure)
        for (let { u: t, spend: n } of this.measurePlan(e).slice(
          0,
          (this.fieldRule() === `mag` ? this.s.params.magMeasureCap : void 0) ??
            this.s.params.measureCap ??
            99,
        )) {
          let r = this.onFx ? this.fxSnap() : null;
          n && ((e.charge = (e.charge ?? 0) - n), this.log(e.idx, `計測のために電荷を${n}使った`, `info`));
          let i = this.fieldRule() === `mech` && this.power(t) >= 5 ? 2 : 1;
          ((e.dp += i),
            (e.measureDp = (e.measureDp ?? 0) + i),
            this.st(`hit:auto_measure`),
            this.log(e.idx, `${s(t.card).name}で計測した（+${i}点${i === 2 ? `：力学のルール` : ``}）`, `dp`),
            r && this.fxEmit(r, e.idx, t.card, `計測`, t.uid));
        }
      this.fieldRule() === `fluid` &&
        e.field.some((e) => (e.pr ?? 0) > 0) &&
        (await this.fluidFlow(e, 1, !0));
      for (let t of e.field) t.dam = !1;
      if (this.fieldRule() === `heat` && this.s.params.heatEntDiff !== !1) {
        let t = this.entCount(e),
          n = Math.max(0, ...this.opponents(e).map((e) => this.entCount(e))) - t,
          r = n >= 10 ? 2 : +(n >= 5);
        r &&
          ((e.dp += r),
          (e.entDp = (e.entDp ?? 0) + r),
          this.log(e.idx, `熱のルール：相手のエントロピーが${n}枚多い（+${r}点）`, `dp`));
      }
      let t = e.carryCap > 0 || this.lawKey() === `carry3`,
        n = this.s.params.carryCeil ? Math.ceil(e.J / 2) : Math.floor(e.J / 2),
        i = t ? e.J : this.s.params.carryHalf ? n : 0;
      for (let t of [...e.field]) {
        if (!l(s(t.card), `fridge_end`)) continue;
        let n = e.hand.filter((e) => e === `ENT`).length,
          r = e.discard.filter((e) => e === `ENT`).length;
        if (e.J < 1 || n + r === 0)
          this.log(
            e.idx,
            `冷蔵庫：${e.J < 1 ? `Jが残っていないので` : `エントロピーがないので`}使えなかった`,
            `info`,
          );
        else {
          --e.J;
          for (let t = 0; t < Math.min(2, n); t++)
            (e.hand.splice(e.hand.indexOf(`ENT`), 1), e.discard.push(`ENT`));
          (this.log(e.idx, `冷蔵庫：1J払ってエントロピーを移す`, `info`),
            await this.act(e, [`move_ent`, 2], s(t.card)));
        }
      }
      let a = !1;
      if (this.fieldRule() === `elec` && e.J > 0 && (e.charge ?? 0) < this.chargeCap(e)) {
        let t = this.deciders[e.idx];
        if (t.chooseStore && (await t.chooseStore(this, e.idx, e.J, i))) {
          let t = e.J + +(this.lawKey() === `kirchhoff`);
          (this.log(e.idx, `余った${e.J}Jを電荷にためた（電気のルール）`, `info`),
            this.addCharge(e, t),
            (i = 0),
            (a = !0));
        }
      }
      let o = (e) =>
        s(e.card).type === `particle` || (!!this.s.params.shieldDevice && s(e.card).type === `device`);
      if (!a && this.s.params.shield && this.fieldRule() !== `mag` && e.J > 0 && e.field.some(o)) {
        let t = this.deciders[e.idx],
          n = Math.min(2, e.J),
          r = t.chooseShield ? await t.chooseShield(this, e.idx, n, i) : null,
          a = r ? e.field.find((e) => e.uid === r.uid && o(e)) : null;
        if (a && r) {
          let t = Math.max(1, Math.min(n, r.n));
          ((a.shield = (a.shield ?? 0) + t),
            (i = 0),
            this.log(e.idx, `${s(a.card).name}にシールド（耐久+${t}）。Jは持ち越さない`, `info`));
        }
      }
      ((e.nextJ += i),
        (e.carryCap = 0),
        this.lawKey() === `ent_each_turn` &&
          (this.gainEnt(e, 1), this.log(e.idx, `熱力学第2法則：エントロピー1`, `law`)),
        (e.resLast = this.t.resHappened),
        (e.playsLast = this.t.plays ?? 0),
        (e.atkLast = !!this.t.atks),
        (e.wavesLast = this.t.waves),
        (e.resGainedLast = this.t.resGained ?? 0),
        (e.emitLast = this.t.emitSum ?? 0));
      let c = [];
      if (this.s.params.keepOne) {
        let t = e.hand.map((e, t) => (e === `ENT` || s(e).type === `junk` ? -1 : t)).filter((e) => e >= 0),
          n = this.deciders[e.idx];
        if (t.length && n.chooseKeep) {
          let r = await n.chooseKeep(this, e.idx, t);
          r !== null &&
            t.includes(r) &&
            ((c = e.hand.splice(r, 1)), this.log(e.idx, `手札を1枚、次のターンに残した`, `info`));
        }
      }
      (this.toDiscard(e, ...e.hand, ...e.played), (e.hand = c), (e.played = []));
      for (let t of this.s.players)
        for (let n of t.field)
          ((n.dmg = 0),
            t === e &&
              ((n.temp = 0),
              (n.resPow = 0),
              (n.resHp = 0),
              (n.debuff = 0),
              (n.tempSrc = []),
              (n.debuffSrc = void 0)));
      this.draw(e, Math.max(0, this.s.params.handSize - e.hand.length));
      for (let e = 0; e < (this.lawKey() === `hubble` ? 2 : 1); e++)
        this.s.market.length &&
          this.s.mdeck.length &&
          (this.s.mdeck.unshift(this.s.market.shift()), this.s.market.push(r.drawMarket(this.s)));
      return this.advanceTurn();
    }
    async advanceTurn() {
      for (;;) {
        if (((this.s.curPos += 1), this.s.curPos >= this.s.order.length)) {
          ((this.s.curPos = 0),
            (this.s.round += 1),
            this.eraLaw(),
            this.s.shelfLater?.length &&
              this.s.round + 1 >= (this.s.params.shelfRound ?? 4) &&
              ((this.s.shelf = [...(this.s.shelf ?? []), ...this.s.shelfLater]),
              (this.s.shelfLater = []),
              (this.s.shelfOpenAt = this.s.round),
              (this.s.shelfOpenBuys = []),
              this.log(this.cur.idx, `研究テーマの材料が棚に並んだ`, `shelf`)));
          let e = this.s.players.filter((e) => !e.surrendered),
            t = Math.max(...e.map((e) => e.dp));
          if (t >= this.s.params.target || this.s.round >= this.s.params.maxRounds) {
            let e = [...this.s.order]
              .reverse()
              .map((e) => this.p(e))
              .find((e) => !e.surrendered && e.dp === t);
            return (
              (this.s.finished = !0),
              (this.s.winner = e.idx),
              this.log(e.idx, `${e.name}の勝ち！（${t}点）`, `end`),
              !0
            );
          }
        }
        if (!this.cur.surrendered) break;
      }
      return (await this.startTurn(), !1);
    }
    async surrender(e) {
      if (this.s.finished) return !0;
      let t = this.p(e);
      if (t.surrendered) return !1;
      ((t.surrendered = !0), this.log(e, `${t.name}が降参した`, `end`));
      let n = this.s.players.filter((e) => !e.surrendered);
      if (n.length <= 1) {
        let e = n[0] ?? t;
        return (
          (this.s.finished = !0),
          (this.s.winner = e.idx),
          this.log(e.idx, `${e.name}の勝ち！（相手が降参した）`, `end`),
          !0
        );
      }
      return (
        this.cur === t &&
        (this.toDiscard(t, ...t.hand, ...t.played), (t.hand = []), (t.played = []), this.advanceTurn())
      );
    }
    ranked() {
      return [...this.s.players].sort(
        (e, t) =>
          Number(!!e.surrendered) - Number(!!t.surrendered) ||
          t.dp - e.dp ||
          +(t.idx === this.s.winner) - (e.idx === this.s.winner),
      );
    }
    async begin() {
      await this.startTurn();
    }
  },
  mn = [
    `点差`,
    `自分の点`,
    `勝利点までの残り`,
    `J`,
    `デッキの平均の値段`,
    `デッキの枚数`,
    `実験台の数`,
    `実験台の力の合計`,
    `計測できる粒子`,
    `エントロピー`,
    `大発見`,
    `研究テーマの残り`,
    `周回`,
    `相手の実験台の力`,
    `相手の計測できる粒子`,
    `相手の最高点の残り`,
    `定数`,
    `点差×周回`,
    `実験台の耐久の合計`,
    `装置の数`,
    `論文の数`,
    `相手の大発見`,
    `相手の実験台の数`,
  ],
  hn = new Map();
function gn(e) {
  let t = hn.get(e);
  return (
    t ||
      ((t = d()
        .filter((t) => {
          let n = s(t);
          return (n.field === e || t.startsWith(`N`)) && n.type !== `law` && n.type !== `paper`;
        })
        .sort()),
      hn.set(e, t)),
    t
  );
}
function _n(e) {
  let t = gn(e);
  return [
    ...mn,
    ...t.flatMap((e) => [
      `持っている:${s(e).name}`,
      `自分の実験台:${s(e).name}`,
      `相手の実験台:${s(e).name}`,
    ]),
    ...[1, 2, 3].flatMap((e) => [`テーマ${e}の材料`, `テーマ${e}を作った`]),
  ];
}
function vn(e, t) {
  let n = yn(e, t),
    r = e.s.fields?.length === 1 ? e.s.fields[0] : null;
  if (!r) return n;
  let i = gn(r),
    a = e.p(t),
    o = e.s.players.filter((e) => e.idx !== t),
    s = o.reduce((e, t) => (t.dp > e.dp ? t : e), o[0]),
    c = new Map(),
    l = new Map(),
    u = new Map();
  for (let e of [...a.deck, ...a.hand, ...a.discard, ...a.played, ...a.field.map((e) => e.orig ?? e.card)])
    c.set(e, (c.get(e) ?? 0) + 1);
  for (let e of a.field) l.set(e.orig ?? e.card, (l.get(e.orig ?? e.card) ?? 0) + 1);
  for (let e of s.field) u.set(e.orig ?? e.card, (u.get(e.orig ?? e.card) ?? 0) + 1);
  let d = [...n];
  for (let e of i) d.push((c.get(e) ?? 0) / 3, (l.get(e) ?? 0) / 2, (u.get(e) ?? 0) / 2);
  let f = e.s.themes ?? [];
  for (let e = 0; e < 3; e++) {
    let n = f[e];
    d.push(n ? (+!!c.get(n.a) + +!!c.get(n.b)) / 2 : 0, n && (n.all ?? []).includes(t) ? 1 : 0);
  }
  return d;
}
function yn(e, t) {
  let n = e.p(t),
    r = e.s.params.target,
    i = e.s.players.filter((e) => e.idx !== t),
    a = i.reduce((e, t) => (t.dp > e.dp ? t : e), i[0]),
    o = ((e) => [...e.deck, ...e.hand, ...e.discard, ...e.played])(n),
    c = o.reduce((e, t) => e + (s(t).cost ?? 0), 0) / Math.max(1, o.length),
    l = (t) => t.field.reduce((t, n) => t + Math.max(0, e.power(n)), 0),
    u = (t) => t.field.reduce((t, n) => t + Math.max(0, e.hp(n) - n.dmg), 0),
    d = (e.s.themes ?? [])
      .filter((e) => !e.owners || e.owners.includes(t))
      .filter((n) =>
        (e.s.params.themeClaimMax ?? 1) > 1 ? !(n.all ?? []).includes(t) : n.by === null,
      ).length;
  return [
    (n.dp - a.dp) / r,
    n.dp / r,
    (r - n.dp) / r,
    Math.min(n.J, 12) / 10,
    c / 5,
    o.length / 20,
    n.field.length / 5,
    l(n) / 15,
    e.measurable(n).length / 3,
    o.filter((e) => e === `ENT`).length / 5,
    n.discovered.length / 2,
    d / 3,
    e.s.round / 15,
    l(a) / 15,
    e.measurable(a).length / 3,
    (r - a.dp) / r,
    1,
    ((n.dp - a.dp) / r) * (e.s.round / 15),
    u(n) / 15,
    n.field.filter((e) => s(e.card).type === `device`).length / 3,
    o.filter((e) => s(e).type === `paper`).length / 3,
    a.discovered.length / 2,
    a.field.length / 5,
  ];
}
function bn(e, t) {
  let n = 0;
  for (let r = 0; r < t.length && r < e.w.length; r++) n += e.w[r] * t[r];
  if (e.h) {
    let { W: r, b: i, v: a } = e.h;
    for (let e = 0; e < a.length; e++) {
      let o = i[e],
        s = r[e];
      for (let e = 0; e < t.length && e < s.length; e++) o += s[e] * t[e];
      n += a[e] * Math.tanh(o);
    }
  }
  return 1 / (1 + Math.exp(-n));
}
var xn = [
    {
      rollouts: 4,
      horizon: 3,
      model: {
        w: [
          1.3747607463241143, 0.7538985938513768, -0.9455804063818667, 0.1699798264439374, 3.2767427716887823,
          -0.44017076908047104, -0.5013695437643856, 0.1670686799843462, 1.416567493864203,
          0.7294867100278549, 0.7608231212903084, -0.331716836196093, -0.5369866362335612,
          -2.2307365404367165, -1.4929737172457664, 1.1635129485446531, -0.19331228672798284,
          4.572070956955157, 1.0290891691792736, -0.7021303609530488, -2.0966173587451866,
          -0.6607193231554482, 0.009242503912808326,
        ],
        trainedOn: 2508,
        note: `2026-12-02T16:38`,
      },
      name: `学習した研究者2`,
      budgetMs: 1e3,
      attackSearch: !0,
    },
  ],
  Sn = { newton: 1, boltzmann: 0.5, faraday: 0.25, young: 0.75, curie: 1, einstein: 1, schrodinger: 1 },
  Cn = { keep: [1, 11], note: `sim-pipeline.ts が書く：はっきり差のある段階だけ（1つ下に60%以上勝つ）` },
  wn = {
    mech: {
      keep: [1, 2, 3, 4, 7, 9, 11],
      extra: [
        {
          rollouts: 5,
          horizon: 5,
          model: {
            w: [
              5.325649774482753, 0.29309624521904676, -1.4778591779163566, -0.37501378902916904,
              1.3983250667695937, 0.08443728488972523, -0.0058552721012403155, 0.3892111241144548,
              0.19227154266542315, -1.0975424258531138e-7, 0.5079025890379992, -0.946240144971479,
              0.32941855154869515, -1.6555952477257152, -0.7431989248614352, 1.3413332168697445,
              -0.7384125092268214, 0.7990320999172278, 0.9360587346009943, -0.2110935078079915,
              -2.2145548969313564, -1.5939240831226988, -2.348730926719199, -0.9771929248292957, 0, 0,
              0.45883364144183836, 0, 0, -0.3234569538441822, 0, 0, -0.3483526414727697, 0, 0,
              -0.3179961371201808, 0, 0, -0.6753024680124223, 0.06784109247740563, 1.2162297437502076,
              1.3442050618616206, 0.3526261813005072, -0.8802759133653084, -0.8127918775857315,
              -0.5854332953803333, 0.571324390657543, 1.2702036645418688, -0.6439062012609456,
              0.5884319010424613, 0.7672595180572167, -0.2734817526697019, -0.21152055101838393,
              -0.612493584035119, -0.5930156108765489, 0.8837685274455532, -0.5557962491619447,
              -0.47377118269996954, 0.6284391256546316, 1.2292421290675222, 0.6096708397061171,
              -1.5961022584104816, -0.8904869978559672, -1.1029529510828044, 0.1133445814321117,
              0.9170742921868655, 0.9598199838503233, -0.44129874657158746, 2.6456279698905423,
              1.4665527697468348, -2.619777772376349, -1.220424542658822, 0, 0, -0.4924635147596587, 0, 0,
              -2.248722569343344, 0, 0, 1.5859444003842262, 0, 0, -1.6529348524212566, 1.226043520196735,
              -1.403220087559713, 1.2902876224144026, 0, 0, -4.191421023893138, 0, 0, 0.033274388223561414,
              -0.6429769107206728, -0.16261880615422242, 0.7071325873551119, 0, 0, -0.8186083086482351,
              0.42523769443449744, 1.0740455117094687, -0.4878057479432201, 0.10280485068701008,
              -1.11350005358845, -0.3235313615080747, 0.28449639868417026, 0.4562006818469638,
              -1.66985532627105, 0, 0, 0.8715346680673663, 0, 0, -1.6067617056292383, 0, 0,
              1.0934583274162442, 0, 0, 0.9453552025243024, 0, 0, 1.952662358790321, 0, 0,
              -0.8326432513431901, 0, 0, -0.11825493995438219, 0, 0, 0.7869173115698895, 0.17220052995028795,
              -0.26760920525732973, 0.2798971322220417, 0.19420936546280038, -0.4922236264609317,
            ],
            trainedOn: 4103,
            note: `2026-12-07T14:39`,
          },
          name: `力学の学習した研究者7`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
    heat: {
      keep: [1, 2, 3, 4, 6, 7, 10, 11],
      extra: [
        {
          rollouts: 10,
          horizon: 4,
          model: {
            w: [
              0.5467787091103714, 1.059240329399807, -1.2325045294383687, 0.5954653257086587,
              4.545837051511907, -0.35675220060120433, 0.3558156706840708, 1.6019032060560812,
              0.44618211741890074, 0.015397085182656235, 0.28807709122319336, -0.2758159540373636,
              -0.8188523832493448, -2.6415479266542667, -0.3266516416704044, 0.7260542695417528,
              -0.2872052450799142, 6.519151426804316, 0.773802158176866, -0.08244330966877528,
              -2.096522257065199, 0.09980964613490592, -1.3578687700603076, 1.2798695680590604, 0, 0,
              1.4757947989378852, 0, 0, 0.9676594112087396, 0, 0, -2.3548674273740446, 0, 0,
              0.44768979429547956, 0.14437798043751407, -0.45376309433703593, -0.3862967109634592,
              -0.5660253458494862, 1.1076850241902065, 1.1954168951708617, 0.8205302798929974,
              -1.3768816490968516, 1.692532251251061, 0.22085862282744692, -0.5002161685820969,
              0.21757104188972373, -0.16811749344778146, -0.2800538939493287, -2.374176829510444,
              0.11881261859113883, 1.0080702175917844, -0.7543590567826562, -0.564522941895254,
              -0.012365592725574038, 0.8644815084754224, 0, 0, -0.047626219889882096, 0.98749004970067,
              0.6271228075977202, 2.615385885575021, -2.825742918475506, 1.4229222359330427,
              -2.252556611024711, 0.8780912133609405, 0.4106399929568414, -0.5398851226651424, 0, 0,
              -0.8959144937662552, 0, 0, 0.6325284003349932, 0, 0, -0.06304973696371323, 0, 0,
              -1.1956060639235786, -0.6688008341560843, 1.7066550011385273, -1.801681488998275,
              -0.11739467266949583, 0.14771406003029927, -0.7193842388658868, 0, 0, 0.8214085367026813, 0, 0,
              0.3104269850835399, -0.5900960086899363, 0.532000728286851, 1.4564427248060463, 0, 0,
              0.6262559622185341, 0.45616940412494167, -0.9106686482901521, -0.1619387300304218,
              0.0352051554108193, -0.06725553944702373, 0.9967520874515077, 0, 0, 1.58891523490099,
              0.9719492335175475, -0.8001950265876788, -0.2466592790880774, 0, 0, 1.3652392163158276, 0, 0,
              -0.7782144727344759, 0, 0, -1.396505793213982, 0, 0, 1.4856122412149082, 0, 0,
              0.49359078372935905, 0, 0, -0.07766364201915302, 0, 0, 0.3298208930534498, 0, 0,
              -0.37122019898614617, -0.3254912078510847, 0.32666583714225395, -0.5590603844956378,
              0.9199796733207044, -0.21238909782582657,
            ],
            trainedOn: 4804,
            note: `2026-12-08T04:48`,
          },
          name: `熱の学習した研究者8`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
    elec: {
      keep: [1, 3, 5, 7, 8, 9, 10, 11],
      extra: [
        {
          rollouts: 10,
          horizon: 4,
          model: {
            w: [
              4.799971218827972, 1.221595848141708, -1.2223796631390915, 0.39527545979077744,
              2.5976984444031053, -0.26553189966803686, -0.7853001442346331, 0.11234226718494807,
              1.9603388295782176, -1.0975424258531138e-7, -0.05725910117294472, -0.41518038357017994,
              -0.833635359591045, -0.3052850707371136, -1.4248503677107707, 1.4437073035991714,
              -0.21631971209316148, 4.392834411213287, 0.6564100706742448, -0.5720158246258538,
              1.2990751681804222, -0.345660582869105, -0.259014269303635, 3.894751625158169, 0, 0,
              -5.85331980569645, 0, 0, 0.5078989776725888, 0, 0, -3.0928026916830382, -0.5382199836638173,
              -0.08509393505942497, 0.6606774849076444, 0.019587048929094828, 0.672124446444161,
              -1.0048375890577808, 0, 0, -0.8557355488900157, 0, 0, -2.6697828804996906, 0, 0,
              -0.9614346042281704, 1.251544638922448, -0.26019982413686943, -1.735478053221648,
              0.8200611482938904, -1.5755235691556897, -1.6059001611910089, 0, 0, 0.3924448479069401,
              -0.9000331900326264, 1.6369207237346526, 0.41223734159931186, 0, 0, 0.7003520404572285,
              0.7213040140331666, -0.08392466407051966, 0.8356370411435319, 0, 0, 0.362397133690128, 0, 0,
              0.49517662443638516, 0, 0, 1.5241984414566863, -0.3758936380615733, -0.17970930383426043,
              2.2846186787602942, -0.10064202712582887, -1.8240616202951858, -2.1827603301624032,
              -0.1723269646394755, 0.7127653018957555, 0.2037517089301587, -0.3346468012809228,
              0.3369486465633285, -0.9378129286446495, -0.5457670565350644, 0.9065169678673224,
              1.175503360407958, 0.047382382876210646, -0.9807585320496177, -2.4291077177191016,
              -0.49180611037655825, 0.3111237943496129, 2.2624312715234494, 0.13646224728567896,
              0.800808725971447, -0.2904758232069723, -0.08100925567344429, 0.5519443857540491,
              -1.9527047483988138, 0, 0, -1.6956384031600795, 0, 0, 1.0211101253343582, 0, 0,
              -0.4319242157991425, 0, 0, 0.2771865847690629, 0, 0, 1.344919519249263, 0, 0,
              -0.5302133288397145, 0, 0, -2.2324088461109004, 0, 0, 2.100893117927986, 0, 0,
              -0.669235803703019, 0, 0, -0.11942858776363588, 0, 0, 1.1785404160553001, 0, 0,
              1.0348614999439267, 0, 0, 0.4929618335429133, 0.38218181894321485, 0.9312029072459392,
              0.14147636672316294, -0.2522033542125644, -0.48152928647743015,
            ],
            trainedOn: 3908,
            note: `2026-12-09T13:53`,
          },
          name: `電気の学習した研究者8`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
    mag: { keep: [1, 3, 4, 5, 6, 7, 8, 10], extra: [] },
    wave: {
      keep: [1, 2, 6, 7, 8, 9, 11],
      extra: [
        {
          rollouts: 7,
          horizon: 4,
          model: {
            w: [
              6.781253056896637, 0.9359369327019444, -1.4756854430502018, -0.18544524561844308,
              2.3095007512547774, -0.5956470884091986, -0.25145908297117603, -0.9664640416141951,
              0.3680501287563203, -1.0975424258531138e-7, -0.26290504012537547, -0.4266355687707956,
              0.6876153282163707, -2.2928765065575, -1.8259303381625354, 2.5884409799775803,
              -0.5360445506406902, 3.8121273528064887, 1.2884654923768004, -1.6176569583373566,
              -0.7830490960969244, 1.0361838089149524, 1.6416039617914042, 0.18788958641837042, 0, 0,
              0.3704008693817366, 0, 0, 0.20451853588587868, 0, 0, 0.1361391299703153, 0, 0,
              0.8519320002202727, 0, 0, -0.498359127695752, 0, 0, -2.267685738640388, 0, 0,
              2.0010026858135657, 0, 0, 0.319072008530482, 0, 0, 0.6715455733772133, 0, 0, 2.0992691830693175,
              0, 0, -1.0770942765173217, 0.522069597903707, 0.6890787966799872, -1.3894850003501793,
              0.4405921290884426, 0.6400708144819518, 2.10129891922714, 0.43153123376765834,
              -0.2532646099493395, -0.18408930998035644, 0.7686398927173449, -0.9693327436270687,
              0.7236577349083981, 1.1984712679815863, -1.4521076426189405, 0.12175954988632284,
              0.19939160689327964, -0.21471968486734197, 0.7755996231132761, 0, 0, -0.628390582999449,
              -0.8653622994910659, -0.70679794669637, -2.677133455868524, 0.48536328953996044,
              1.9488782079709992, 0, 0, 0, 0.3599968044313172, 0, 0, -0.5114704651281256, 0, 0,
              -0.8262176268496979, 0, 0, -0.7936056904327401, 0, 0, 2.0629600985656404, 0, 0,
              -0.4394749604079546, 0, 0, -0.995917353896454, -0.12972641782072053, 0.4109772177164527,
              0.528921407695348, 0.19253069566828485, 0, -0.17477932954293518, -1.6953028113202149,
              2.1809296191897674, 0.5273153328938376, 0.35619709825161, 2.1787305551735523,
              1.3139021398861837, 0.9403718240131342, 0.26577427044750224, -0.29648383758936003,
              -1.3567834665293041, -0.21163587478316356, 2.0066890763108534, 1.0133357834745684,
              -1.087886740861846, 1.278684456274854, 0.3839656053670742, -2.061631247571851,
              -0.2863068714109857, 0, 0, 2.6823641137507503, 0, 0, -0.9364990503838342, -1.3507377863583088,
              -0.4211464291001168, -0.5439955005127823, -0.21849069023281223, 0.646339250408512,
            ],
            trainedOn: 2462,
            note: `2026-12-06T08:57`,
          },
          name: `波の学習した研究者7`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
    atom: {
      keep: [1, 2, 4, 5, 7, 9, 11],
      extra: [
        {
          rollouts: 5,
          horizon: 4,
          model: {
            w: [
              6.959847828211857, 2.3214590260490233, -2.1496349458814805, 0.9071352939630412,
              2.4530845323171673, -0.2875603297673675, -0.06259568265415803, 1.5032651727070616,
              0.48142872904186773, -1.0975424258531138e-7, 0.12009416193308514, -0.36413584069267796,
              -4.292357332983881, -1.2404597651346618, 2.423101187350526, 2.582785976701763,
              -0.31674545832425455, 6.1975355719902465, 1.833811355051341, 1.0277061680175323,
              -4.439521722009016, 1.913854931903558, -0.5322962805246734, -0.06253733832830784, 0, 0,
              -0.4677305032772673, 0, 0, -0.09656798591931758, 0, 0, 1.9809743257784536, 1.577719607023515,
              -3.004545604680287, -2.8313002439976103, -2.555044177618977, 3.0679165083479236,
              3.3165116569604107, 1.9276596359591074, -4.147841941057753, 1.8096010668679459,
              0.08561273614980831, 0.589606008065543, 0, 0, 0, 0.9544470450427519, -0.6544282297263101,
              -4.624399716657055, 3.9658362773629174, 1.9010305974419652, -5.04204741266285,
              -2.005182437359045, 0, 0, 4.6764020516762805, 0, 0, -2.9584928400418575, 0, 0,
              3.2984173140581317, 1.5194978402774766, -3.4335851999181712, -3.3285820339445595,
              0.1708888101218296, 2.56940640138924, -1.383611105099112, -2.9710547350758656,
              0.3804505428247773, 1.249176444376302, 1.3376905488651583, -0.8434769062155978, 0, 0, 0,
              -1.2679981301277405, -1.3406636346134047, 0.3507931451317972, 2.64187819298022,
              0.26928163134101196, 0.8048014624020613, 0, 0, 0, 0.380516747717293, 0, 0, -6.887548230605062,
              0, 0, -2.123570426126732, 0, 0, -2.43186991559441, -3.564338835742171, 0.973024092706695,
              -2.2666253440402553, 0, 0, 0.9241945117955165, 0, 0, -0.885339120107629, 0, 0,
              -1.4704638102434904, 1.232020458581945, 1.8812037182305017, -0.5953021407437714,
              -0.08565902588266061, 1.2262607976168025, 0.8308094374097053, 0, 0, -0.6470647235651902, 0, 0,
              -2.369907642943953, 0, 0, 3.6518209701624826, 0, 0, -1.1424233050399557, 0, 0,
              4.455236861375352, 0, 0, -0.7236655961553357, 0.22753387104441122, -0.5426428871534791,
              -1.7695555890320083, 0, 0, -0.530998806722731, -0.6528937837394643, -0.6502148476479978,
              -0.19986960054501982, 1.1673762468524123, 0.05599913679767294,
            ],
            trainedOn: 908,
            note: `2026-12-03T21:39`,
          },
          name: `原子の学習した研究者7`,
          budgetMs: 1e3,
          attackSearch: !0,
        },
      ],
    },
    rel: {
      keep: [1, 2, 3, 5, 7, 10, 11],
      extra: [
        {
          rollouts: 10,
          horizon: 4,
          model: {
            w: [
              5.671710719326162, 0.10240465192899882, -1.2050800487759012, -0.6631734150215096,
              3.070484833025914, 0.39591595660626766, 0.6210375943811375, -1.183123160647955,
              1.4709370515709166, -1.0975424258531138e-7, -0.01769540365221638, -0.619019256745055,
              -1.0978157318739463, 0.384470647353059, -1.2718633466697764, 1.7869110160906911,
              -0.5828121867654845, 3.6922047002259735, 1.7402913674741292, -1.3315484236688733,
              -0.7409431564866784, -0.677512839877752, -1.078556796767778, -2.343208752255188, 0, 0,
              0.05412924141897803, 0, 0, 2.5623294815199307, 0, 0, -0.5112511208656331, 0, 0,
              -0.34122052383387247, 0, 0, -0.2267675248850914, 0, 0, -1.6833451141302176, 0, 0,
              -0.8281408755835041, 0, 0, -2.060663924071763, -0.04048026894242278, 0.08205825708484858, 0, 0,
              0, -0.6429373102180829, 0, 0, -0.893461243286606, 0, 0, -1.2321741019543853,
              -1.1272341752076702, -0.11523365386057348, 0.9968240264870885, -1.1917530333669073,
              -0.5115341688361621, 1.8828361222229297, -1.558192542790506, -0.21816435035645115,
              -1.2911390671868905, 0, 0, 1.206120054417333, 0.4771170725841033, -1.4928612516235797,
              0.3745775824732957, 1.2890876120989347, -1.1954830751296872, 0.0850112762750254,
              0.0012576215264561528, -0.0027317603817354446, -1.5308498452528896, 0, 0, -0.5399070280719755,
              0.19817714487748936, -0.07310397581110743, 1.3249913807780878, 0, 0, 0.19503664682353516, 0, 0,
              0.3275497100943175, 0, 0, 0.9590384048832047, 0, 0, -3.3745788419949356, 0.8924853020777938,
              1.411920920705523, 1.9695112343302807, -1.4824308419460315, 1.7341133707394822,
              -1.1465000914385897, -0.7981273175448722, 0.5903587935483088, -1.8178891742017036, 0, 0,
              0.6941498557236556, 0.1623440627431735, -1.9966680036683362, 1.1293010130081205, 0, 0,
              0.3451235360317582, -1.7985952348396808, 0.6712879589671006, 0.4414402311086624,
              1.0368671793685935, -0.34693145082477994, 0.5272322745814793, 0, 0, -0.3636039668576175, 0, 0,
              -0.5983871140353832, 0, 0, -1.3458002609594022, 0, 0, -0.12889258015413996, -0.6066905270932076,
              0.41207369003835054, -0.37984241721895223, 1.4281446307588788, -0.16685498415013492,
            ],
            trainedOn: 2282,
            note: `2026-12-06T09:49`,
          },
          name: `相対論・宇宙の学習した研究者7`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
  },
  Tn = (e) => e.budgetN ?? (e.budgetMs ? Math.round(e.budgetMs * 0.075) : 0),
  En = [
    { level: `normal`, noise: 0.3, rollouts: 0, horizon: 0, blunder: 0.6 },
    { level: `normal`, noise: 0.3, rollouts: 0, horizon: 0, blunder: 0.45 },
    { level: `normal`, noise: 0.3, rollouts: 0, horizon: 0, blunder: 0.32 },
    { level: `normal`, noise: 0.2, rollouts: 0, horizon: 0, blunder: 0.22 },
    { level: `normal`, noise: 0.1, rollouts: 0, horizon: 0, blunder: 0.12 },
    { level: `normal`, noise: 0.05, rollouts: 0, horizon: 0, blunder: 0.05 },
    { level: `hard`, noise: 0, rollouts: 2, horizon: 3, blunder: 0 },
    { level: `hard`, noise: 0, rollouts: 3, horizon: 4, blunder: 0 },
    { level: `hard`, noise: 0, rollouts: 5, horizon: 4, blunder: 0 },
    { level: `hard`, noise: 0, rollouts: 8, horizon: 4, blunder: 0 },
  ],
  Dn = xn;
for (let e of Dn)
  En.push({
    level: `hard`,
    noise: 0,
    rollouts: e.rollouts,
    horizon: e.horizon,
    blunder: 0,
    model: e.model,
    budgetMs: e.budgetMs,
    budgetN: e.budgetN,
    attackSearch: e.attackSearch,
    name: e.name,
  });
var On = Cn.keep ?? [],
  kn = On.length ? On.map((e) => En[e - 1]).filter(Boolean) : [...En],
  An = [
    `見習い`,
    `学生`,
    `大学院生`,
    `助手`,
    `研究員`,
    `主任研究員`,
    `講師`,
    `准教授`,
    `教授`,
    `名誉教授`,
    `学会の重鎮`,
    `ノーベル賞級`,
    `伝説の物理学者`,
  ];
function jn(e) {
  if (e <= 1) return [An.at(-1)];
  let t = [];
  for (let n = 0; n < e; n++) {
    let r = e <= An.length ? Math.round((n * (An.length - 1)) / (e - 1)) : Math.min(An.length - 1, n);
    t.push(e > An.length && n >= An.length - 1 ? `${An.at(-1)}${n - An.length + 2}` : An[r]);
  }
  return t;
}
var Mn = jn(kn.length),
  Nn = { easy: 2, normal: 4, hard: 7 },
  Pn = {
    econ: 0.77,
    dp: 1.78,
    aggro: 0.98,
    research: 0.74,
    unit: 1.71,
    synergy: 1.37,
    buff: 1,
    paperLate: 1.09,
  },
  Fn = { J_if_magnet: [`E08`, `E09`], J_if_photon: [`W05`], J_if_steam: [`H06`, `H05`] },
  In = {
    newton: {
      name: `力で押す`,
      act: { buff_all: 2, buff_one: 2, double_one: 1.8, buff_pick: 1.8, buff_accel: 1.8 },
      type: { particle: 1.3, experiment: 0.85 },
      power: 0.6,
      research: 0.7,
    },
    boltzmann: {
      name: `エントロピー戦術`,
      act: {
        move_ent: 3,
        move_ent_left: 3,
        purge_ent: 2.2,
        purge_ent_any: 2.2,
        fridge: 2,
        noent: 2,
        trash: 1.6,
      },
      research: 0.9,
      attack: 1.1,
    },
    faraday: {
      name: `装置で稼ぐ`,
      act: { J: 1.4, next_J: 1.5, J_if_magnet: 2.2, carry: 1.6, series: 1.6, retrigger: 1.6 },
      turnMul: 1.8,
      type: { device: 1.6 },
    },
    young: {
      name: `波の連鎖`,
      act: { draw: 1.5, resonate_all: 2, wave_disc: 2, interfero: 2, draw_if_waves_last: 2 },
      waveMul: 1.6,
      research: 0.8,
      attack: 0.9,
    },
    curie: {
      name: `放射線で攻める`,
      act: {
        dmg_unit: 1.8,
        dmg_any: 1.8,
        dmg_all: 1.8,
        destroy_unit: 1.5,
        dmg_device: 1.8,
        coin_destroy_device: 1.6,
        destroy_any: 1.5,
        destroy_device: 1.5,
        nova: 1.5,
      },
      attack: 1.6,
      research: 0.8,
    },
    einstein: {
      name: `研究と大発見`,
      act: { draw: 1.4, gain_card: 1.4 },
      type: { paper: 1.5 },
      research: 2.2,
    },
    bernoulli: {
      name: `流れを作る`,
      act: { pr_self: 2, pr_all_pos: 2, pr_leftmost: 1.6, flush: 1.6, dp_per_pr: 1.8, J_if_prsum: 1.4 },
      turnMul: 1.3,
    },
    schrodinger: {
      name: `準位と光`,
      act: { lv_up: 2, lv_up_all: 2, emit_chain: 2, J_per_excited: 1.8, dp_if_lvsum: 2, J_if_lvsum: 1.5 },
      research: 1.1,
    },
  },
  Ln = class t {
    level;
    w;
    field;
    ver;
    known = null;
    rollouts = 0;
    noise = null;
    blunder = 0;
    budgetMs = 0;
    budgetN = 0;
    lastUsed = 0;
    trashThr = 0.6;
    trashMinJ = 4;
    shieldK = 1.5;
    useTrash = !0;
    useShield = !0;
    attackSearch = !1;
    choiceDepth = 0;
    researchBonus = 0;
    discBonus = 3;
    evalModel = null;
    fav = null;
    plan = null;
    setPlan(e, t, n) {
      let r = e ? In[e] : void 0;
      if (!r || (n === void 0 && !(e in Sn))) return;
      let i = n ?? Sn[e],
        a = (e) => 1 + i * (e - 1),
        o = (e) => e && Object.fromEntries(Object.entries(e).map(([e, t]) => [e, a(t)]));
      ((this.plan = {
        ...r,
        act: o(r.act),
        type: o(r.type),
        turnMul: r.turnMul && a(r.turnMul),
        waveMul: r.waveMul && a(r.waveMul),
        power: r.power && i * r.power,
        superpos: r.superpos && i * r.superpos,
        research: r.research && a(r.research),
        attack: r.attack && a(r.attack),
      }),
        t && (this.w = { ...Pn }),
        this.plan.attack && (this.w = { ...this.w, aggro: this.w.aggro * this.plan.attack }),
        this.applyFieldMul());
    }
    fieldMul = {};
    useFieldMul(e) {
      ((this.fieldMul = { ...(e ?? {}) }), this.applyFieldMul());
    }
    baseBeforeMul = null;
    lastMul = null;
    applyFieldMul() {
      let e =
        this.lastMul && Object.keys(this.w).every((e) => this.w[e] === this.lastMul[e]) && this.baseBeforeMul
          ? this.baseBeforeMul
          : { ...this.w };
      this.baseBeforeMul = e;
      let t = { ...e };
      for (let n of Object.keys(this.fieldMul)) t[n] = e[n] * (this.fieldMul[n] ?? 1);
      ((this.w = t), (this.lastMul = { ...t }));
    }
    horizon = 3;
    constructor(e = `normal`, t = null, n = {}, r = 2) {
      ((this.level = e), (this.field = t), (this.ver = r));
      let i =
        r === 2 ? Pn : { econ: 1, dp: 1, aggro: 1, research: 1, unit: 1, synergy: 1, buff: 1, paperLate: 1 };
      this.w = { ...i };
      for (let e of Object.keys(n)) this.w[e] = i[e] * (n[e] ?? 1);
    }
    synergyValue(e, t, r, i) {
      if (this.ver === 1) return 0;
      let a = this.owned(t),
        o = new Set(a.flatMap((e) => s(e).base)),
        c = new Set(t.field.flatMap((e) => s(e.card).base)),
        l = new Set([...e.s.market]),
        u = 0,
        d = (e, t, n) => {
          for (let t of e ?? [])
            t[0] === `if_field`
              ? n(t[1], t[2] ?? [])
              : Fn[t[0]] && n(Fn[t[0]], [[`J`, typeof t[1] == `number` ? t[1] : 1]]);
        },
        f = (t) => t.reduce((t, n) => t + this.actValue(e, n), 0),
        p = (e, t) =>
          d(e, t, (e, n) => {
            let r = e.some((e) => c.has(e))
              ? 1
              : e.some((e) => o.has(e))
                ? 0.7
                : e.some((e) => l.has(e))
                  ? 0.25
                  : 0;
            u += r * f(n) * t;
          }),
        m = Math.max(0.4, (i * 5) / Math.max(10, a.length));
      if ((p(r.fx.play, n(r) ? 1 : m), p(r.fx.turn, Math.min(i, 12) * 0.7), n(r)))
        for (let e of new Set(a)) {
          let t = s(e),
            n = t.fx.turn?.length ? Math.min(i, 12) * 0.7 : Math.max(0.4, (i * 5) / Math.max(10, a.length));
          for (let e of [t.fx.play, t.fx.turn])
            d(e, n, (e, t) => {
              r.base.some((t) => e.includes(t)) && (u += 0.8 * f(t) * n);
            });
        }
      return u * this.w.synergy;
    }
    buffValue(e, t, n) {
      if (this.ver === 1) return 0;
      let r = t.field.filter((e) => s(e.card).type === `particle`);
      return (
        (r.some((t) => e.power(t) < 3 && e.power(t) + n >= 3)
          ? this.actValue(e, [`dp`, 1]) * 0.8
          : r.length
            ? 0.3
            : 0) * this.w.buff
      );
    }
    discFor(e, t, n) {
      let r = f(t, n);
      if (!r || (e.s.params.discMode === `themes` && !e.s.themes?.some((e) => e.d === r))) return;
      if (this.known === null) return r;
      let i = S(t, n);
      if (this.known.has(i) || e.s.seen.includes(i) || e.s.themes?.some((e) => e.d === r)) return r;
    }
    progress(e) {
      return Math.min(1, Math.max(...e.s.players.map((e) => e.dp)) / e.s.params.target);
    }
    actValue(e, t) {
      let n = t[0];
      if (n === `delay`) return 0.85 * (t[2] ?? []).reduce((t, n) => t + this.actValue(e, n), 0);
      if (n === `if_field`)
        return (
          0.45 * (t[2] ?? []).reduce((t, n) => t + this.actValue(e, n), 0) +
          0.55 * (t[3] ?? []).reduce((t, n) => t + this.actValue(e, n), 0)
        );
      if (n === `dmg_device`) return 0.9 * this.w.aggro * (typeof t[1] == `number` ? t[1] : 1);
      if (n === `coin`) return 0.5 * t[1].reduce((t, n) => t + this.actValue(e, n), 0);
      if (n === `coin_else`) return 0.5 * [...t[1], ...t[2]].reduce((t, n) => t + this.actValue(e, n), 0);
      if (n === `gain_card`) return (t[1].startsWith(`T:`) ? 0.8 : 1.2) * t[2];
      if (n === `pay`)
        return Math.max(
          0,
          (t[2] ?? []).reduce((t, n) => t + this.actValue(e, n), 0) -
            t[1] * this.w.econ * (1 - 0.6 * this.progress(e)),
        );
      if (n === `ent_opp` || n === `junk_opp`) return 0.9 * (typeof t[1] == `number` ? t[1] : 1);
      if (n === `coin_p_up`)
        return 0.35 * e.cur.hand.filter((e) => /"coin/.test(JSON.stringify(s(e).fx))).length;
      if (n === `coin_p_down_opp`) return 0.45;
      {
        let r = e.cur,
          i = this.w.econ * (1 - 0.6 * this.progress(e)),
          a = this.chargeValue(e, r),
          o = (t) => (t ?? []).reduce((t, n) => t + this.actValue(e, n), 0),
          l = typeof t[1] == `number` ? t[1] : 1,
          u = r.charge ?? 0;
        switch (n) {
          case `charge`:
            return a * Math.min(l, Math.max(0, e.chargeCap(r) - u) + 1);
          case `charge_cap`:
            return 0.25 * l * (a > 0.4 ? 1 : 0.3);
          case `charge_per_circuit`:
            return a * l * e.circuits(r);
          case `J_per_circuit`:
            return i * l * e.circuits(r);
          case `if_charge`:
            return (u >= l ? 1 : (0.6 * u) / l) * o(t[2]);
          case `if_circuits`:
            return (e.circuits(r) >= l ? 1 : 0.35) * o(t[2]);
          case `spend`:
          case `spend_opt`:
            return Math.max(0, o(t[2]) - l * a) * (u >= l ? 1 : 0.4);
          case `discharge`:
            return (
              +this.w.aggro *
              this.expectedCharge(e, r) *
              (e.opponents(r).some((e) => e.field.length) ? 1 : 0.3)
            );
          case `discharge_plus`:
            return (
              +this.w.aggro *
              (this.expectedCharge(e, r) + l) *
              (e.opponents(r).some((e) => e.field.length) ? 1 : 0.3)
            );
          case `discharge_split`:
            return (
              1.05 *
              this.w.aggro *
              this.expectedCharge(e, r) *
              (e.opponents(r).some((e) => e.field.length) ? 1 : 0.3)
            );
          case `charge_opp`:
            return 0.45 * Math.min(l, Math.max(0, ...e.opponents(r).map((e) => e.charge ?? 0)));
          case `short`:
            return e.opponents(r).some((e) => (e.charge ?? 0) >= 5)
              ? 0.5 * Math.max(...e.opponents(r).map((e) => e.charge ?? 0))
              : 0.15;
          case `series_charge`:
            return ((2.5 * i + 1.5 * a) * (1 + l)) / 2;
          case `junk`:
            return -0.8 * l;
          case `dmg_all_if`:
          case `dmg_one_if`: {
            let i = t[2] ?? 1,
              a = Math.max(
                0,
                ...e
                  .opponents(r)
                  .map(
                    (e) =>
                      e.field.filter((e) => s(e.card).type === `particle` || s(e.card).type === `device`)
                        .length,
                  ),
              );
            return a < l
              ? 0.12 * i * (n === `dmg_all_if` ? l : 1)
              : (n === `dmg_all_if` ? 0.8 * a : 1) * this.w.aggro * i;
          }
          case `J_if_entlead`:
            return 0.5 * i * l;
          case `dmg_by_opp_ent`:
            return (
              0.7 *
              this.w.aggro *
              Math.min(
                l,
                Math.max(1, ...e.opponents(r).map((e) => e.discard.filter((e) => e === `ENT`).length)),
              )
            );
          case `move_ent_hand`:
            return 1.2 * Math.max(0.5, r.hand.filter((e) => e === `ENT`).length + 0.5);
          case `cancel_res_opp`:
            return e.opponents(r).some((e) => e.field.length + e.deck.length + e.discard.length > 0)
              ? 1.2
              : 0.3;
          case `tunnel`:
            return r.field.some((t) => e.canAct(t) && e.power(t) > 0) &&
              e.opponents(r).some((e) => e.field.some((e) => e.sp))
              ? 1.4 * this.w.aggro
              : 0.3;
          case `if_superpos`:
            return (r.field.some((e) => e.sp) ? 1 : 0.5) * o(t[2]);
          case `entangle_own`:
            return r.field.some((e) => e.sp) ? 0.8 : 0.2;
          case `decay_now`:
            return r.field.some((e) => c(s(e.card)))
              ? 1.6 + 0.5 * r.field.filter((e) => s(e.card).fx.chain?.length).length
              : 0.1;
          case `chain_all`:
            return (
              r.field.reduce(
                (t, n) => t + (s(n.card).fx.chain ?? []).reduce((t, n) => t + this.actValue(e, n), 0),
                0,
              ) + 0.2
            );
          case `dmg_by_rad`:
            return 0.8 * this.w.aggro * (l + r.field.reduce((e, t) => e + (s(t.card).fx.rad ?? 0), 0));
          case `J_per_magnet`:
            return (
              i *
              Math.min(typeof t[2] == `number` ? t[2] : 99, l * r.field.filter((e) => !!e.pole).length + 0.5)
            );
          case `if_attracted`:
            return (r.field.some((t) => e.attracted(t)) ? 1 : 0.4) * o(t[2]);
          case `buff_one_att`:
            return 0.45 * this.w.aggro * (t[2] ?? l);
          case `debuff_ctx`:
            return 0.5 * this.w.aggro * l;
          case `shield_ctx`:
            return 0.5 * l;
          case `dmg_ctx`:
            return 0.8 * this.w.aggro * l;
          case `J_if_opp_active`:
            return 0.5 * i * l;
          case `J_per_induce`:
            return i * l * r.field.filter((e) => !!s(e.card).fx.induce?.length).length;
          case `J_per_opp_units`:
            return (
              i *
              Math.min(
                typeof t[2] == `number` ? t[2] : 99,
                l * e.opponents(r).reduce((e, t) => e + t.field.length, 0),
              )
            );
          case `flip_opp`:
            return e.opponents(r).some((t) => t.field.some((t) => e.attracted(t))) ? +this.w.aggro : 0.2;
          case `flip_self_opt`:
            return 0.4;
          case `flip_own`:
            return this.bestFlipOwn(e, r.idx) ? 1 : 0.3;
          case `swap_own`:
          case `swap_own_opt`:
            return this.bestSwap(e, r.idx, !0) ? 1 : 0.45;
          case `swap_opp`:
            return this.bestSwap(e, r.idx, !1) ? +this.w.aggro : 0.45;
          case `lv_up`:
            return (r.field.some((e) => e.lv !== void 0) ? 0.9 : 0.35) * l;
          case `lv_up_all`:
            return 0.75 * l * Math.max(0.4, r.field.filter((e) => e.lv !== void 0).length);
          case `lv_up_opp`:
            return -0.3 * l;
          case `lv_down_opp`:
            return (
              0.55 *
              this.w.aggro *
              Math.min(l, Math.max(0.4, ...e.opponents(r).flatMap((e) => e.field.map((e) => e.lv ?? 0))))
            );
          case `lv_zero_opp`:
            return (
              0.6 *
              this.w.aggro *
              Math.max(0.4, ...e.opponents(r).flatMap((e) => e.field.map((e) => e.lv ?? 0)))
            );
          case `lv_steal`:
            return e.opponents(r).some((e) => e.field.some((e) => (e.lv ?? 0) > 0)) ? 1.3 : 0.3;
          case `lv_move`:
            return r.field.filter((e) => e.lv !== void 0).length >= 2 ? 0.7 : 0.1;
          case `emit_chain`:
            return (
              0.2 +
              r.field
                .filter((e) => (e.lv ?? 0) > 0 && s(e.card).fx.emit)
                .reduce(
                  (t, n) => t + (s(n.card).fx.emit ?? []).reduce((t, n) => t + this.actValue(e, n), 0.3),
                  0,
                )
            );
          case `J_per_excited`:
            return (
              i *
              l *
              Math.min(
                typeof t[2] == `number` ? t[2] : 99,
                Math.max(0.5, r.field.filter((e) => (e.lv ?? 0) > 0).length),
              )
            );
          case `J_if_lvsum`:
            return (r.field.reduce((e, t) => e + (t.lv ?? 0), 0) >= l ? 1 : 0.4) * i * (t[2] ?? 1);
          case `dp_if_lvsum`:
            return (
              (r.field.reduce((e, t) => e + (t.lv ?? 0), 0) >= l ? 1 : 0.4) *
              this.actValue(e, [`dp`, t[2] ?? 1])
            );
          case `pr_self`: {
            let e = r.field.filter((e) => (s(e.card).fx.turn ?? []).some((e) => e[0] === `pr_self`)).length;
            return (0.55 * l) / (1 + 0.8 * e);
          }
          case `pr_leftmost`: {
            let t = r.field[0];
            return t ? ((t.pr ?? 0) + l >= e.turbAt(t) ? -1.2 : 0.55 * l) : 0.1;
          }
          case `pr_own`:
            return r.field.some((t) => (t.pr ?? 0) + l < e.turbAt(t)) ? 0.55 * l : -0.5;
          case `pr_left`:
            return 0.4 * l;
          case `pr_all_pos`: {
            let t = r.field.filter((e) => (e.pr ?? 0) > 0);
            return (
              0.45 * l * Math.max(0.5, t.length) -
              1.5 * t.filter((t) => (t.pr ?? 0) + l >= e.turbAt(t)).length
            );
          }
          case `pr_opp`:
            return (
              0.25 * this.w.aggro * l +
              (e.opponents(r).some((t) => t.field.some((t) => (t.pr ?? 0) + l >= e.turbAt(t))) ? 1.2 : 0)
            );
          case `dam_opp`:
            return e.opponents(r).some((e) => e.field.some((e) => (e.pr ?? 0) > 0)) ? +this.w.aggro : 0.2;
          case `siphon`:
            return (
              0.55 *
              Math.min(l, Math.max(0.3, ...e.opponents(r).flatMap((e) => e.field.map((e) => e.pr ?? 0))))
            );
          case `rev_opp_field`:
            return (
              0.25 *
              e
                .opponents(r)
                .reduce(
                  (e, t) =>
                    e + (t.field.length > 1 ? 1 + t.field.reduce((e, t) => e + (t.pr ?? 0), 0) * 0.3 : 0),
                  0,
                )
            );
          case `pr_zero_opp_all`:
            return (
              0.3 * e.opponents(r).reduce((e, t) => e + t.field.reduce((e, t) => e + (t.pr ?? 0), 0), 0) + 0.3
            );
          case `depress`:
            return i * Math.max(0.3, ...r.field.map((e) => e.pr ?? 0)) * 0.8;
          case `flush`:
            return (
              0.3 +
              0.6 *
                r.field.reduce((e, t) => e + (t.pr ?? 0), 0) *
                (r.field.length && s(r.field[r.field.length - 1].card).fx.exit ? 1 : 0.1)
            );
          case `straw`:
            return r.field.length &&
              s(r.field[r.field.length - 1].card).fx.exit &&
              (r.field[r.field.length - 1].pr ?? 0) > 0
              ? 1
              : 0.25;
          case `J_if_prsum`:
            return (r.field.reduce((e, t) => e + (t.pr ?? 0), 0) >= l ? 0.9 : 0.45) * i * (t[2] ?? 1);
          case `J_if_prcount`:
            return (r.field.filter((e) => (e.pr ?? 0) > 0).length >= l ? 0.9 : 0.35) * i * (t[2] ?? 1);
          case `dp_per_pr`:
            return (this.actValue(e, [`dp`, 1]) * 0.9) / Math.max(1, l);
          case `J_per_pr`:
            return i * l * 0.8;
          case `dmg_per_pr`:
            return 0.8 * this.w.aggro * l;
          case `J_if_ground`:
            return (r.field.some((e) => e.lv === 0) ? 1 : 0.4) * i * l;
          case `draw_if_emit3`:
            return 0.5 * i;
          case `draw_per_emit`:
            return 1.1 * i * l * Math.max(1, Math.min(3, r.emitLast ?? 1));
          case `shield_own`:
            return 0.4 * l;
        }
      }
      let r = typeof t[1] == `number` ? t[1] : 1,
        i = this.progress(e),
        a = this.w,
        o = a.econ * (1 - 0.6 * i),
        l = a.dp * (1.6 + 2.4 * i);
      return (
        {
          J: o * r,
          draw: 1.1 * o * r,
          dp: l * r,
          ent: -0.8 * r,
          buff_all: 0.5 * a.aggro,
          buff_one: 0.4 * a.aggro * r,
          next_J: 0.9 * o * r,
          carry: 0.5 * o,
          dmg_unit: 0.7 * a.aggro * r,
          dmg_any: 0.8 * a.aggro * r,
          dmg_all: 1.4 * a.aggro * r,
          destroy_unit: 3 * a.aggro + 0.5 * l,
          dmg_by_power: 1.8 * a.aggro,
          trash: 0.6,
          J_if_magnet: 0.6 * o * r,
          J_if_photon: 0.4 * o,
          J_if_steam: 0.4 * o,
          J_if_res_last: 0.5 * o,
          move_ent: 0.9,
          move_ent_left: 0.9,
          fridge: 1,
          discard: 0,
          double_one: 1.2 * a.aggro,
          debuff_charged: 0.4 * a.aggro,
          debuff: 0.6 * a.aggro,
          wave_disc: 0.6,
          resonate_all: 1,
          repeat_last: 1.6 * o,
          noent: 0.4,
          coin_destroy_device: 1.6 * a.aggro,
          zeno: 0.2,
          interfero: 0.5 * l,
          J_by_power: 1.5 * o,
          destroy_any: 3.3 * a.aggro + 0.5 * l,
          destroy_device: 3.3 * a.aggro + 0.5 * l,
          halve: a.aggro,
          buff_accel: 0.4 * a.aggro * r,
          buff_pick: 0.4 * a.aggro * r,
          buff_pick_hp: 0.4 * a.aggro * r,
          retrigger: 2 * o,
          purge_ent: +r,
          purge_ent_any: 1.3 * r,
          transform: 0.8,
          series: (2.5 * o * (1 + r)) / 2,
          J_if_atk_last: 0.5 * o * r,
          dp_if_res2: 0.4 * l * r,
          draw_if_waves_last: 0.6 * o * r,
          J_if_decayunit: 0.6 * o * r,
          dmg_by_count: 1.2 * a.aggro,
          dmg_device_pierce: 0.9 * a.aggro * r,
          observe_own: 1,
          observe_opp: +a.aggro,
          bounce: 0.8,
          J_if_dupe: 0.5 * o * r,
          dp_if_superpos: 0.6 * l * r,
          J_if_superpos: 0.6 * o * r,
          tick: 0.8,
          J_if_pending: 0.5 * o * r,
          pending_now: 1,
          mass_to_J: 2.5 * o * r,
          nova: 2.5 * a.aggro,
          dp_if_heavy: 0.6 * l * r,
        }[n] ?? 0
      );
    }
    owned(e) {
      return [...e.deck, ...e.discard, ...e.hand, ...e.played, ...e.field.map((e) => e.card)];
    }
    biasOverride = null;
    buyBias(e, t) {
      let n = e.s.fields?.length === 1 ? e.s.fields[0] : null;
      return n ? ((this.biasOverride ?? $t[n]?.bias)?.[t.id] ?? 0) : 0;
    }
    cardValue(e, t, n, r = !0) {
      return this.cardValueBase(e, t, n, r) + this.buyBias(e, n);
    }
    cardValueBase(t, r, i, a = !0) {
      let o = Math.max(1, 14 * (1 - this.progress(t))),
        l = Math.max(10, this.owned(r).length),
        u = Math.max(0.4, (o * 5) / l),
        d = i.fx,
        f = -0.9 * this.w.econ * (1 - 0.6 * this.progress(t)) * u;
      if (i.id === `N10` && t.s.params.confTheme) {
        let e = t.nextConfTheme(r);
        if (!e || r.discovered.length >= (t.s.params.discCap ?? 99)) return 0;
        let n = s(e).parents.filter((e) => this.owned(r).includes(e)).length,
          i = Math.min(1, Math.max(0, (o - 2) / 6));
        return (
          this.actValue(t, [`dp`, t.s.params.discoveryDp]) *
          i *
          (0.55 + 0.2 * n) *
          (this.level === `easy` ? 0.6 : 1)
        );
      }
      if (i.type === `paper`) {
        let e = (d.paper ?? 0) + (d.paperIf ? d.paperIf[1] * 0.5 : 0);
        t.s.params.paperDisc && (e = Math.max(0, e - 1) + Math.min(r.discovered.length, 2));
        let n = t.s.params.paperCap;
        n !== void 0 && (e = Math.max(0, Math.min(e, n - (r.paperDp ?? 0))));
        let i = this.ver === 2 ? (0.6 + 0.8 * this.progress(t)) ** this.w.paperLate : 1;
        return (this.actValue(t, [`dp`, e]) * i + f) * (this.plan?.type?.paper ?? 1);
      }
      if (i.type === `law`)
        return (
          1.2 +
          (this.field ===
          {
            inertia: `mech`,
            reaction: `mech`,
            carry3: `heat`,
            ent_each_turn: `heat`,
            coulomb: `elec`,
            maxwell: `mag`,
            lorentz: `mag`,
            huygens: `wave`,
            diffraction: `wave`,
            fermat: `wave`,
            uncertainty: `atom`,
            pauli: `atom`,
          }[d.law ?? ``]
            ? 1.5
            : 0)
        );
      let p = n(i) ? 1 : u,
        m = this.plan?.act,
        h = (e) => (e ?? []).reduce((e, n) => e + this.actValue(t, n) * (m?.[n[0]] ?? 1), 0),
        g = p * h(d.play) + p * 0.6 * h(d.res);
      ((g += h(d.turn) * Math.min(o, 12) * 0.7 * (this.plan?.turnMul ?? 1)),
        d.flags?.includes(`fridge_end`) &&
          (g += h([[`fridge`]]) * Math.min(o, 12) * 0.7 * (this.plan?.turnMul ?? 1)),
        (g += 0.4 * h(d.decay)),
        d.chain?.length &&
          (g +=
            h(d.chain) *
            Math.min(o, 12) *
            0.35 *
            (1 + (0.5 * this.owned(r).filter((e) => c(s(e))).length) / 3)),
        d.rad &&
          (g +=
            0.8 *
            this.w.aggro *
            d.rad *
            Math.min(o, 12) *
            0.6 *
            Math.max(
              1,
              Math.min(
                2.5,
                t
                  .opponents(r)
                  .reduce(
                    (e, t) =>
                      e +
                      t.field.filter((e) => s(e.card).type === `particle` || s(e.card).type === `device`)
                        .length,
                    0,
                  ),
              ),
            )));
      for (let e of d.induce ?? [])
        g +=
          h(e.acts) *
          Math.min(o, 12) *
          ({ play: 0.75, unit: 0.55, experiment: 0.45, buy: 0.6, attack: 0.4, research: 0.55 }[e.on] ?? 0.5);
      if (n(i)) {
        let e =
            (i.power ?? 0) +
            Math.min(d.chargeAtk ?? 0, Math.max(2, r.charge ?? 0)) +
            (d.lvMax === void 0 ? 0 : Math.min(d.lvMax, 3) * 0.8),
          n = i.hp ?? 0;
        if ((d.emit?.length && (g += h(d.emit) * Math.min(o, 12) * 0.35), d.exit?.length)) {
          let e = this.owned(r).filter((e) =>
            (s(e).fx.turn ?? []).some((e) => String(e[0]).startsWith(`pr_`)),
          ).length;
          g += h(d.exit) * 2 * Math.min(o, 12) * 0.5 * Math.min(1, 0.35 + 0.35 * e);
        }
        let a = t.s.params.autoMeasure
          ? i.type === `particle`
            ? (e >= 3 ? 1 : e >= 1 ? 0.35 : 0) * this.actValue(t, [`dp`, 1]) * Math.min(o, 12) * 0.7
            : 0
          : (e >= 3 ? 0.9 * this.w.dp : 0) * Math.min(o, 5) * 0.4;
        g += this.w.unit * (0.5 * e + 0.3 * n) + a;
        let c = new Set(d.flags ?? []);
        ((g += 0.4 * c.has(`haste`) + 0.8 * c.has(`accel`)),
          [
            `protect_exp`,
            `antenna`,
            `speaker`,
            `nc`,
            `cloud`,
            `geiger`,
            `no_ent_from_opp`,
            `ground`,
            `plate`,
            `rods`,
            `qec`,
            `entangle`,
            `lightclock`,
            `untargetable`,
            `reflect_wave`,
            `qcrypt`,
          ].some((e) => c.has(e)) && (g += 0.6),
          [`gyro`, `antenna_all`, `cloud_all`, `double_attack`, `pierce`, `inertia`].some((e) => c.has(e)) &&
            (g += 1.5));
      }
      (d.fuel && (g *= Math.min(1, (d.fuel + 0.5) / Math.max(1, Math.min(o, 12)))),
        d.react && (g += 1.3 + (d.react === `cancel_draw2` ? 1.5 : 0)),
        (g += d.aiv ?? 0));
      let _ = this.plan;
      if (
        (_ &&
          ((g *= _.type?.[i.type] ?? 1),
          _.waveMul && b(i) && (g *= _.waveMul),
          _.power && i.type === `particle` && (g += _.power * (i.power ?? 0)),
          _.superpos && (d.flags ?? []).includes(`superpos`) && (g += _.superpos)),
        this.level !== `easy` && t.s.themes && r.discovered.length < (t.s.params.discCap ?? 99))
      )
        for (let e of t.s.themes) {
          if (e.owners && !e.owners.includes(r.idx)) continue;
          let n = t.s.params.themeClaimMax ?? 1;
          if (
            (n <= 1 ? e.by !== null : (e.all ?? []).includes(r.idx) || (e.all ?? []).length >= n) ||
            (e.a !== i.id && e.b !== i.id)
          )
            continue;
          let a = e.a === i.id ? e.b : e.a,
            o = this.owned(r).includes(a) ? 1 : 0.35;
          ((g +=
            this.actValue(t, [`dp`, (t.s.params.themeBonus ?? 3) + t.s.params.discoveryDp]) *
            o *
            (this.level === `hard` ? 0.75 : 0.45)),
            this.level === `hard` && t.opponents(r).some((e) => this.owned(e).includes(a)) && (g += 1.2));
        }
      if (((g += this.synergyValue(t, r, i, o)), this.ver === 2)) {
        let e = (e) =>
          (e ?? []).reduce(
            (e, n) =>
              e +
              (n[0] === `buff_one` || n[0] === `buff_all`
                ? this.buffValue(t, r, typeof n[1] == `number` ? n[1] : 1)
                : n[0] === `double_one`
                  ? this.buffValue(t, r, 2)
                  : 0),
            0,
          );
        g += p * e(d.play) + e(d.turn) * Math.min(o, 12) * 0.7;
      }
      if (
        (this.field && i.field.includes(this.field) && (g *= 1.35),
        a && this.level !== `easy` && !i.gen && i.type in e)
      ) {
        let e = 0;
        for (let n of new Set(this.owned(r))) {
          let a = this.discFor(t, i.id, n);
          a &&
            !t.s.seen.includes(S(i.id, n)) &&
            (e = Math.max(
              e,
              0.5 * this.cardValue(t, r, s(a), !1) + this.actValue(t, [`dp`, t.s.params.discoveryDp]),
            ));
        }
        g += e * this.w.research;
      }
      return g;
    }
    bestFlipOwn(e, t) {
      let n = e.p(typeof t == `number` ? t : t.idx),
        r = () => n.field.reduce((t, n) => t + e.magPow(n) * 1.2 + e.magHp(n), 0),
        i = r(),
        a = null,
        o = i;
      for (let e of n.field) {
        if (!e.pole) continue;
        e.pole = e.pole === `N` ? `S` : `N`;
        let t = r();
        ((e.pole = e.pole === `N` ? `S` : `N`), t > o && ((o = t), (a = e)));
      }
      return a;
    }
    async chooseTarget(e, t, n, r, i) {
      if (r === `swap` || r === `swap2`) {
        let i = n.every((e) => e.owner === t);
        r === `swap` && (this.swapPlan = this.bestSwap(e, t, i));
        let a = this.swapPlan?.[r === `swap` ? 0 : 1];
        return n.find((e) => e.uid === a) ?? n[0] ?? null;
      }
      if (r === `flipown`) return this.bestFlipOwn(e, t) ?? n[0] ?? null;
      if (r === `flip`)
        return n.filter((t) => e.attracted(t)).sort((t, n) => e.power(n) - e.power(t))[0] ?? n[0] ?? null;
      if (this.blunder && n.length > 1 && Math.random() < this.blunder * 0.5)
        return n[Math.floor(Math.random() * n.length)];
      if (this.choiceDepth > 0 && n.length > 1) {
        let a = this.choiceApply(r, i);
        if (a) return this.scoreChoices(e, t, n, a);
      }
      return [`pr_own`, `pr_opp`, `siphon`, `dam`, `depress`].includes(r)
        ? this.fluidTarget(e, t, n, r, i)
        : this.ruleTarget(e, t, n, r, i);
    }
    choiceApply(e, t) {
      switch (e) {
        case `damage`:
          return async (e, n) => {
            await e.damage(n, t, !0);
          };
        case `discharge`:
          return async (e, n) => {
            await e.dischargeHit(n, t);
          };
        case `radiation`:
          return async (e, n) => {
            await e.damage(n, t);
          };
        case `destroy`:
          return async (e, t) => {
            await e.destroy(t);
          };
        case `weaken`:
          return async (e, n) => {
            n.debuff += Math.max(1, t);
          };
        case `buff`:
          return async (e, n) => {
            n.temp += t;
          };
        case `lvup`:
          return async (e, n) => {
            e.exciteBy(n, Math.max(1, t));
          };
        case `lvdown`:
          return async (e, n) => {
            n.lv = Math.max(0, (n.lv ?? 0) - Math.max(1, t));
          };
        case `lvzero`:
          return async (e, t) => {
            t.lv = 0;
          };
        case `double`:
          return async (e, t) => {
            t.temp += e.power(t);
          };
        case `mass`:
          return async (e, t) => {
            let n = e.p(t.owner);
            (n.field.splice(n.field.indexOf(t), 1), (n.J += e.power(t) + e.hp(t)));
          };
        case `bounce`:
          return async (e, t) => {
            let n = e.p(t.owner);
            (n.field.splice(n.field.indexOf(t), 1), n.hand.push(t.orig ?? t.card));
          };
        default:
          return null;
      }
    }
    quietGame(e) {
      let n = e.s.players.map(() => {
        let e = new t(`hard`, null, {}, 2);
        return ((e.rollouts = 0), (e.known = this.known), e);
      });
      return new pn(structuredClone(e.s), n);
    }
    evalState(e, t) {
      if (e.s.finished) return e.s.winner === t ? 10 : -10;
      if (this.evalModel) return bn(this.evalModel, vn(e, t));
      let n = e.p(t),
        r = e.s.players.filter((e) => e.idx !== t),
        i = (t) => t.field.reduce((t, n) => t + e.unitValue(n), 0);
      return n.dp - Math.max(...r.map((e) => e.dp)) + 0.35 * (i(n) - Math.max(...r.map(i))) + 0.1 * n.J;
    }
    async scoreChoices(e, t, n, r) {
      let i = n[0],
        a = -1 / 0;
      for (let o of n) {
        let n = this.quietGame(e),
          s = n.findUnit(o.uid);
        if (!s) continue;
        try {
          await r(n, s);
        } catch {}
        let c = this.evalState(n, t);
        if (this.choiceDepth >= 2 && this.rollouts > 0 && n.cur.idx === t) {
          let e = Array.from({ length: Math.min(3, this.rollouts) }, () => this.imagineState(n));
          c = 0.5 * c + 0.5 * (await this.rollout(n, e, async () => {}, !0));
        }
        c > a && ((a = c), (i = o));
      }
      return i;
    }
    async ruleTarget(e, t, n, r, i) {
      if (r === `buff` || r === `double` || r === `source` || r === `sourceJ` || r === `nova`)
        return n.reduce((t, n) => (e.power(n) > e.power(t) ? n : t));
      if (r === `mass`) {
        let t = (t) => e.power(t) + e.hp(t) - 2 * (s(t.card).fx.turn?.length ?? 0);
        return n.reduce((e, n) => (t(n) > t(e) ? n : e));
      }
      if (r === `retrigger`)
        return n.reduce((e, t) =>
          (s(t.card).fx.turn?.length ?? 0) > (s(e.card).fx.turn?.length ?? 0) ? t : e,
        );
      if (r === `bounce`) return n.reduce((e, t) => (t.dmg > e.dmg ? t : e));
      if (r === `zeno` || r === `transform` || r === `observe`) return n[0];
      if (this.level === `easy`) return n[Math.floor(Math.random() * n.length)];
      let a = null,
        o = -1;
      for (let r of n) {
        let n =
          e.unitValue(r) + (r.dmg + i >= e.hp(r) ? 5 : 0) + e.p(r.owner).dp * 0.05 - (r.owner === t ? 99 : 0);
        n > o && ((a = r), (o = n));
      }
      return a;
    }
    chargeValue(e, t) {
      let n = this.w.econ * (1 - 0.6 * this.progress(e)),
        r = this.owned(t).filter((e) =>
          /spend|discharge|if_charge|charge5/.test(JSON.stringify(s(e).fx)),
        ).length,
        i = e.fieldRule() === `elec` ? 0.45 : 0.15;
      return n * (r >= 3 ? 0.95 : r >= 1 ? 0.75 : i);
    }
    expectedCharge(e, t) {
      let n = this.owned(t).filter((e) =>
        /"charge"|charge_per_circuit|series_charge/.test(JSON.stringify(s(e).fx)),
      ).length;
      return Math.min(e.chargeCap(t), Math.max(t.charge ?? 0, 2 + 1.2 * n));
    }
    async chooseStore(e, t, n, r) {
      let i = e.p(t),
        a = e.chargeCap(i) - (i.charge ?? 0),
        o = this.w.econ * (1 - 0.6 * this.progress(e));
      return this.chargeValue(e, i) * Math.min(a, n) > o * r * 1.05;
    }
    async choosePlacement(e, t, n) {
      let r = e.p(t);
      if (e.fieldRule() === `fluid`) {
        let e = s(n),
          t = r.field,
          i = t.length && s(t[t.length - 1].card).fx.exit?.length ? t.length - 1 : t.length;
        return e.fx.exit?.length
          ? { pole: `N`, pos: t.length }
          : (e.fx.turn ?? []).some((e) => e[0] === `pr_self`)
            ? { pole: `N`, pos: 0 }
            : { pole: `N`, pos: i };
      }
      let i = { pole: `N`, pos: r.field.length },
        a = -1;
      for (let e = r.field.length; e >= 0; e--)
        for (let t of [`N`, `S`]) {
          let n = [...r.field.map((e) => e.pole ?? null)];
          n.splice(e, 0, t);
          let o = 0;
          for (let e = 0; e < n.length; e++) {
            if (!n[e]) continue;
            let t = (!!n[e - 1] && n[e - 1] !== n[e]) || (!!n[e + 1] && n[e + 1] !== n[e]),
              r = (!!n[e - 1] && n[e - 1] === n[e]) || (!!n[e + 1] && n[e + 1] === n[e]),
              i = e,
              a = e;
            for (; i > 0 && n[i - 1];) i--;
            for (; a < n.length - 1 && n[a + 1];) a++;
            let s = +(a - i + 1 >= 3);
            o += (t ? 1 + s : 0) + (r ? 0.6 * (1 + s) : 0);
          }
          o > a && ((a = o), (i = { pole: t, pos: e }));
        }
      return i;
    }
    fluidTarget(e, t, n, r, i) {
      let a = (t) => e.turbAt(t) - (t.pr ?? 0),
        o = (e) => [...n].sort((t, n) => e(n) - e(t))[0] ?? null,
        c = e.p(t).field;
      switch (r) {
        case `pr_own`:
          return o((e) => (a(e) > i ? 10 : 0) + c.indexOf(e) + (s(e.card).type === `particle` ? 2 : 0));
        case `pr_opp`:
          return o((e) => (a(e) <= i ? 20 : 0) + (e.pr ?? 0));
        case `siphon`:
        case `dam`:
          return o((t) => (t.pr ?? 0) * 2 + e.p(t.owner).field.indexOf(t));
        case `depress`:
          return o((e) => (e.pr ?? 0) + (a(e) <= 2 ? 5 : 0));
      }
      return n[0] ?? null;
    }
    swapPlan = null;
    bestSwap(e, t, n) {
      if (n && e.fieldRule() === `fluid`) {
        let n = e.p(t).field,
          r = n[n.length - 1],
          i = n.filter((e) => s(e.card).fx.exit?.length).pop();
        return i && r && i !== r && !s(r.card).fx.exit?.length ? [i.uid, r.uid] : null;
      }
      let r = n ? [e.p(t)] : e.opponents(e.p(t)),
        i = (e) =>
          e.filter(
            (t, n) =>
              t?.pole &&
              ((e[n - 1]?.pole && e[n - 1].pole !== t.pole) || (e[n + 1]?.pole && e[n + 1].pole !== t.pole)),
          ).length,
        a = null,
        o = 0;
      for (let e of r) {
        let t = i(e.field);
        for (let r = 0; r < e.field.length; r++)
          for (let s = r + 1; s < e.field.length; s++) {
            let c = [...e.field];
            [c[r], c[s]] = [c[s], c[r]];
            let l = (i(c) - t) * (n ? 1 : -1);
            l > o && ((o = l), (a = [e.field[r].uid, e.field[s].uid]));
          }
      }
      return a;
    }
    async chooseOption(e, t, n, r, i) {
      if (r === `valve`) {
        let n = e.p(t).field,
          r = n.findIndex((e) => e.card === i?.[0] && (e.pr ?? 0) > 0 && !e.dam);
        if (r < 0) return 0;
        let a = n[r],
          o = n[r + 1],
          c = (a.pr ?? 0) * e.flowMul(a);
        return o ? +((o.pr ?? 0) + c >= e.turbAt(o)) : +!s(a.card).fx.exit?.length;
      }
      if (r === `hasten`) {
        let n = e.p(t).pend ?? [],
          r = 0;
        return (
          n.forEach((e, t) => {
            e.left < n[r].left && (r = t);
          }),
          r
        );
      }
      if (r === `repel`) return +!!e.repelKill;
      if (r === `flip`) {
        let n = e.p(t).field.find((t) => t.uid === e.curUnitUid);
        if (!n?.pole) return 1;
        let r = +!!e.attracted(n);
        n.pole = n.pole === `N` ? `S` : `N`;
        let i = +!!e.attracted(n);
        return ((n.pole = n.pole === `N` ? `S` : `N`), i > r ? 0 : 1);
      }
      if (r === `tutor`) {
        let n = i ?? [],
          r = 0,
          a = -1 / 0;
        return (
          n.forEach((n, i) => {
            let o = this.cardValue(e, e.p(t), s(n));
            o > a && ((a = o), (r = i));
          }),
          r
        );
      }
      if (r === `chargeatk`) {
        let t = e.chargeOpts,
          n = e.chargeNeed,
          r = -1;
        if (
          (t.forEach((e, i) => {
            e >= n && (r < 0 || e < t[r]) && (r = i);
          }),
          r >= 0)
        )
          return r;
        let i = t.indexOf(0);
        return i >= 0 ? i : t.length - 1;
      }
      if (r === `swap`) return ((this.swapPlan = this.bestSwap(e, t, !0)), +!this.swapPlan);
      if (r === `rearrange`) return this.bestSwap(e, t, !0) ? 0 : this.bestSwap(e, t, !1) ? 1 : 2;
      if (r === `rearrange2`) return 1;
      if (r === `spend`) {
        let n = e.p(t);
        return n.hand.some((e) => /discharge/.test(JSON.stringify(s(e).fx))) && (n.charge ?? 0) <= 4 ? 1 : 0;
      }
      if (r === `pending`) {
        let n = e.p(t).pend ?? [],
          r = 0,
          i = -1 / 0;
        return (
          n.forEach((t, n) => {
            let a = t.acts.reduce((t, n) => t + this.actValue(e, n), 0);
            a > i && ((i = a), (r = n));
          }),
          r
        );
      }
      return 0;
    }
    async scryDiscard(e, t, n) {
      return n === `ENT` || s(n).type === `junk`
        ? !0
        : n === `N01` || n === `N02`
          ? !1
          : this.cardValue(e, e.p(t), s(n)) <= 0;
    }
    async chooseKeep(e, t, n) {
      let r = e.p(t),
        i = (t) => (t === `ENT` || s(t).type === `junk` ? -1 : this.cardValue(e, r, s(t))),
        a = [...r.deck, ...r.discard, ...r.hand, ...r.played],
        o = a.length ? a.reduce((e, t) => e + i(t), 0) / a.length : 0,
        c = null,
        l = -1 / 0;
      for (let e of n) {
        let t = i(r.hand[e]);
        t > l && ((l = t), (c = e));
      }
      return c !== null && l > o ? c : null;
    }
    async chooseHand(e, t, n, r) {
      let i = e.p(t);
      if (r === `trash_opt`) return n[0] ?? null;
      if (this.choiceDepth > 0 && n.length) {
        let t = n.find((e) => i.hand[e] === `ENT` || s(i.hand[e]).type === `junk`);
        if (t !== void 0) return t;
        let a = (t) => this.cardValue(e, i, s(i.hand[t])),
          o = n.reduce((e, t) => (a(t) < a(e) ? t : e));
        return r === `discard` || a(o) < 0.8 ? o : null;
      }
      {
        let e = n.find((e) => (r === `discard` && i.hand[e] === `ENT`) || s(i.hand[e]).type === `junk`);
        if (e !== void 0) return e;
      }
      for (let e of [`N01`]) {
        let t = n.find((t) => i.hand[t] === e);
        if (t !== void 0 && this.owned(i).filter((e) => s(e).type === `energy`).length > 9) return t;
      }
      return r === `discard` ? n[0] : null;
    }
    async chooseOpponent(e, t, n) {
      return [...n].sort((t, n) => e.p(n).dp - e.p(t).dp || t - n)[0] ?? n[0] ?? t;
    }
    async wantsCancel(e, t, n, r) {
      let i = s(r);
      return !(i.fx.play ?? []).some((e) =>
        [
          `dmg_unit`,
          `dmg_any`,
          `dmg_all`,
          `destroy_unit`,
          `destroy_any`,
          `destroy_device`,
          `coin_destroy_device`,
          `dmg_by_power`,
        ].includes(e[0]),
      ) && i.cost < 4
        ? !1
        : i.cost >= 3 || e.leaderFirst(e.p(n))[0]?.idx === t;
    }
    async wantsCage() {
      return !0;
    }
    async chooseState(e, t, n, r, i) {
      let a = [...r].sort((t, n) => e.stateScore(n) - e.stateScore(t));
      return i ? a[0] : a[a.length - 1];
    }
    async takeTurn(e) {
      let t = e.cur;
      if (
        ((this.gRef = e),
        await this.playPhase(e, t),
        e.canHasten?.() && (t.pend.some((e) => e.left === 1) || this.avail(t) >= 4))
      ) {
        let n = t.hand.length;
        (await e.hasten()) && t.hand.length > n && (await this.playPhase(e, t));
      }
      (await this.exciteForMeasure(e, t),
        await this.spendPhase(e, t),
        await this.attackPhase(e, t),
        await this.chargeForMeasure(e, t),
        await this.resForEnd(e, t),
        await this.emitPhase(e, t));
    }
    async exciteForMeasure(e, t) {
      if (e.s.params.qLevels)
        for (let n of [...t.field].filter((e) => e.lv !== void 0).sort((t, n) => e.power(n) - e.power(t))) {
          let r = s(n.card).fx.lvMax ?? 0,
            i = 3 - e.power(n);
          if (!(i <= 0 || (n.lv ?? 0) + i > r || i > e.exciteLeft(t) || t.J - i < 1))
            for (let t = 0; t < i; t++) await e.exciteJ(n.uid);
        }
    }
    async emitPhase(e, t) {
      if (e.s.params.qLevels)
        for (let n of [...t.field]) {
          if (!t.field.includes(n) || !e.canEmit(n)) continue;
          let r = n.lv ?? 0,
            i = s(n.card).fx.lvMax ?? 0,
            a = e.power(n);
          if (a >= 3) {
            l(s(n.card), `rydberg`) &&
              r >= 4 &&
              a - 4 < 3 &&
              e.lawKey() !== `selection` &&
              (await e.emit(n.uid, r));
            continue;
          }
          let o =
            r -
            +(e.s.params.qSpont !== !1 && !l(s(n.card), `metastable`) && !e.hasFlagP(t, `cooler`)) +
            Math.min(e.s.params.qExciteCap ?? 2, 2);
          (i >= 3 && o >= 3 && !l(s(n.card), `rydberg`)) ||
            (l(s(n.card), `rydberg`) && r < 4) ||
            (await e.emit(n.uid, e.lawKey() === `selection` ? 1 : r));
        }
    }
    resKeep = 2;
    async resForEnd(e, t) {
      if (!e.resBoost || e.resSpendLeft(t) <= 0) return;
      let n = () => e.resSpendLeft(t) - this.resKeep;
      if (e.s.params.resPowMeasure !== !1)
        for (let r of [...t.field].sort((t, n) => e.power(n) - e.power(t))) {
          let t = s(r.card);
          if (t.type !== `particle` || t.power === null) continue;
          let i = 3 - e.power(r);
          i > 0 && i <= Math.min(n(), e.resUnitLeft(r, `pow`)) && (await e.resBoost(r.uid, `pow`, i));
        }
      let r = Math.max(0, ...e.opponents(t).flatMap((t) => t.field.map((t) => e.maxAttackPower(t)))),
        i = t.field.filter((t) => e.hp(t) - t.dmg <= r).sort((t, n) => e.unitValue(n) - e.unitValue(t));
      for (let t of i) {
        let i = r - (e.hp(t) - t.dmg) + 1;
        i > 0 && i <= Math.min(n(), e.resUnitLeft(t, `hp`)) && (await e.resBoost(t.uid, `hp`, i));
      }
    }
    async chargeForMeasure(e, t) {
      if (e.chargeUnit)
        for (let n of [...t.field].sort((t, n) => e.power(n) - e.power(t))) {
          if (s(n.card).type !== `particle` || !s(n.card).fx.chargeAtk) continue;
          let t = 3 - e.power(n);
          t > 0 && t <= e.chargeBoostMax(n) && (await e.chargeUnit(n.uid, t));
        }
    }
    async playPhase(e, t) {
      let r = new Set();
      for (let i = 0; i < 40; i++) {
        let i = (i) => {
            let a = s(i);
            if (
              r.has(i) ||
              a.type === `entropy` ||
              a.type === `junk` ||
              a.type === `paper` ||
              (a.fx.play?.[0]?.[0] === `discard` && t.hand.length <= 1) ||
              e.usedOnceAlready(t, i)
            )
              return 99;
            if (a.type === `law`) return e.s.lawOwner !== t.idx && this.cardValue(e, t, a) > 1.5 ? 0 : 99;
            if (this.ver === 2) {
              let r = [...(a.fx.play ?? [])].some((e) =>
                [`buff_one`, `buff_all`, `double_one`].includes(e[0]),
              );
              if ((a.fx.play ?? []).some((e) => e[0] === `draw`)) return 1;
              if (n(a)) return t.field.length < e.fieldCap() ? 1.5 : 5;
              if (r) return 4.5;
            }
            if ((a.fx.play ?? []).some((e) => e[0] === `draw`)) return 1;
            if ((a.fx.play ?? []).some((e) => e[0] === `series_charge`))
              return t.hand.filter((e) => e === `N01`).length >= 2 ? 0.5 : 99;
            let o = t.field.some((e) => c(s(e.card)));
            return ((a.fx.play ?? []).some((e) =>
              [`decay_now`, `hasten_decay`, `decay_all_own`].includes(String(e[0])),
            ) &&
              !o) ||
              ((a.fx.play ?? []).some((e) => e[0] === `transform`) &&
                !t.field.some((e) => s(e.card).base.includes(`H09`)))
              ? 99
              : a.type === `energy`
                ? b(a) && a.fx.res
                  ? 3
                  : 2
                : a.id === `W17`
                  ? 2.5
                  : a.type === `experiment`
                    ? 4
                    : n(a)
                      ? 5
                      : 6;
          },
          a = -1,
          o = 99;
        if (
          (t.hand.forEach((e, t) => {
            let n = i(e);
            n < o && ((o = n), (a = t));
          }),
          a < 0 || o >= 99)
        )
          return;
        let l = s(t.hand[a]);
        if (n(l) && t.field.length >= e.fieldCap()) {
          let n = t.field.filter((t) => e.canScrap(t));
          if (!n.length) {
            r.add(l.id);
            continue;
          }
          let i = n.reduce((t, n) => (e.unitValue(n) < e.unitValue(t) ? n : t));
          if (e.unitValue(i) > this.cardValue(e, t, l)) {
            r.add(l.id);
            continue;
          }
          await e.scrapUnit(i.uid);
        }
        if ((await e.play(a), e.s.finished)) return;
      }
    }
    priceTerm(e, t) {
      if (t.from !== `black`) return 0.15 * t.price;
      let n = e.price(s(t.id));
      return 0.15 * n - (this.blackPenalty ?? 0.45) * (t.price - n);
    }
    blackPenalty;
    bestBuy(e, t) {
      if (this.blunder && Math.random() < this.blunder) {
        let n = e.buyOptions().filter((e) => e.price <= this.avail(t) && e.from !== `black`);
        return n.length && Math.random() < 0.6
          ? { opt: n[Math.floor(Math.random() * n.length)], score: 1 }
          : { opt: null, score: 0 };
      }
      let n = null,
        r = 0;
      for (let i of e.buyOptions()) {
        if (i.price > this.avail(t)) continue;
        let a = this.cardValue(e, t, s(i.id)),
          o = this.noise ?? (this.level === `easy` ? 0.4 : this.level === `normal` ? 0.3 : 0);
        if ((o > 0 && (a *= 1 - o + Math.random() * 2 * o), this.fav?.has(i.id) && (a += 1.1), a < 1))
          continue;
        let c = a + this.priceTerm(e, i);
        c > r && ((n = i), (r = c));
      }
      return { opt: n, score: r };
    }
    bestResearch(e, t) {
      if (
        this.level === `easy` ||
        this.avail(t) < e.minResearchCost() ||
        !e.researchAvailable() ||
        (this.blunder && Math.random() < this.blunder)
      )
        return { pair: null, score: 0 };
      let n = e.researchCandidates(t),
        r = n.filter((e, t) => n.findIndex((t) => t.id === e.id && t.zone === e.zone) === t),
        i = null,
        a = 0;
      for (let n = 0; n < r.length; n++)
        for (let c = 0; c < r.length; c++) {
          if (n === c) continue;
          let l = r[n],
            u = r[c];
          if (
            s(l.id).name === s(u.id).name ||
            s(l.id).type !== s(u.id).type ||
            e.researchCostFor(l.id, u.id) > this.avail(t)
          )
            continue;
          let d = t.discovered.length >= (e.s.params.discCap ?? 99),
            f = o(l.id, u.id),
            p = d && f.startsWith(`D`) ? `G:${l.id}+${u.id}` : f,
            m =
              this.cardValue(e, t, s(p), !1) -
              0.8 * (this.cardValue(e, t, s(l.id), !1) + this.cardValue(e, t, s(u.id), !1)),
            h =
              !d &&
              e.s.themes?.some(
                (e) => S(e.a, e.b) === S(l.id, u.id) && (!e.owners || e.owners.includes(t.idx)),
              ) &&
              (e.s.params.themeClaimMax ?? 1) > 1
                ? `${t.idx}:${S(l.id, u.id)}`
                : S(l.id, u.id);
          e.s.seen.includes(h) ||
            (m += this.actValue(e, [
              `dp`,
              !d && this.discFor(e, l.id, u.id) ? e.s.params.discoveryDp : e.s.params.researchDp,
            ]));
          let g = e.s.params.themeClaimMax ?? 1,
            _ = d
              ? void 0
              : e.s.themes?.find(
                  (e) =>
                    S(e.a, e.b) === S(l.id, u.id) &&
                    (!e.owners || e.owners.includes(t.idx)) &&
                    (g <= 1 ? e.by === null : !(e.all ?? []).includes(t.idx) && (e.all ?? []).length < g),
                );
          (_ &&
            (m += this.actValue(e, [`dp`, e.s.params.themeBonus ?? 3]) * (this.level === `hard` ? 1.2 : 0.8)),
            _ &&
              e.s.params.paperDisc &&
              this.discBonus &&
              t.discovered.length < 2 &&
              (m += this.actValue(e, [`dp`, this.discBonus * (1 - 0.5 * this.progress(e))])),
            (m *= this.w.research),
            m > a && ((i = [l, u]), (a = m)));
        }
      return { pair: i, score: a };
    }
    imagineState(e) {
      let t = structuredClone(e.s);
      t.log = [];
      let n = (e) => {
          for (let t = e.length - 1; t > 0; t--) {
            let n = Math.floor(Math.random() * (t + 1));
            [e[t], e[n]] = [e[n], e[t]];
          }
        },
        r = e.cur.idx;
      for (let e of t.players) {
        if (e.idx === r) {
          n(e.deck);
          continue;
        }
        let t = [...e.hand, ...e.deck];
        (n(t), (e.hand = t.slice(0, e.hand.length)), (e.deck = t.slice(e.hand.length)));
      }
      return (
        n(t.mdeck),
        (t.rng = t.rng.map((e) => (e ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0 || 1)),
        t
      );
    }
    fromState(e) {
      let n = e.players.map(() => {
        let e = new t(`hard`, null, {}, 2);
        return ((e.rollouts = 0), (e.known = this.known), e);
      });
      return { g2: new pn(structuredClone(e), n), ais: n };
    }
    posW = 0.5;
    posValue(e, t) {
      let n = e.p(t),
        r = 0;
      for (let t of n.field) {
        let n = s(t.card),
          i = e.power(t);
        (n.type === `particle` &&
          (r +=
            (i >= 3 ? 0.8 : 0.2) +
            (e.fieldRule() === `mech` && i >= 5 ? 0.6 : 0) +
            0.05 * Math.max(0, e.hp(t) - t.dmg)),
          n.fx.turn?.length && (r += 0.5),
          (n.fx.induce?.length || n.fx.chain?.length) && (r += 0.3),
          t.pole && e.attracted(t) && (r += 0.3));
      }
      r += 0.12 * (n.charge ?? 0) + 0.5 * (n.pend?.length ?? 0);
      let i = [...n.hand, ...n.deck, ...n.discard].filter((e) => e === `ENT` || s(e).type === `junk`).length;
      return r - 0.25 * i;
    }
    async rollout(e, t, n, r = !1, i = !1) {
      let a = e.cur.idx,
        o = 0;
      for (let e of t) {
        let { g2: t, ais: s } = this.fromState(e);
        try {
          await n(t);
          let e = s[a];
          t.s.finished ||
            (r || (await e.spendPhase(t, t.cur)), i || (await e.attackPhase(t, t.cur)), await t.endTurn());
          let o = t.s.round + this.horizon,
            c = 0;
          for (; !t.s.finished && t.s.round < o && c++ < 40;)
            (await s[t.cur.idx].takeTurn(t), await t.endTurn());
        } catch (e) {
          globalThis.__roErr?.push(e);
        }
        let c = t.p(a),
          l = Math.max(...t.s.players.filter((e) => e.idx !== a).map((e) => e.dp));
        if (this.evalModel) o += t.s.finished ? +(t.s.winner === a) : bn(this.evalModel, vn(t, a));
        else {
          let e = t.s.finished
            ? 0
            : this.posValue(t, a) -
              Math.max(...t.s.players.filter((e) => e.idx !== a).map((e) => this.posValue(t, e.idx)));
          o += c.dp - l + (t.s.finished ? (t.s.winner === a ? 6 : -6) : 0) + 0.15 * c.J + this.posW * e;
        }
      }
      return o / t.length;
    }
    async spendLookahead(e, t) {
      let n = [{ key: `stop`, run: async () => {} }],
        r = e
          .buyOptions()
          .filter((e) => e.price <= this.avail(t))
          .map((n) => ({ o: n, v: this.cardValue(e, t, s(n.id)) + this.priceTerm(e, n) }))
          .filter((e, t, n) => n.findIndex((t) => t.o.id === e.o.id) === t)
          .sort((e, t) => t.v - e.v)
          .slice(0, this.budgetMs || this.budgetN ? 5 : 3);
      for (let { o: e } of r)
        n.push({
          key: `b:${e.from}:${e.index}`,
          run: async (t) => {
            (await this.topUp(t, t.cur, e.price), await t.buy(e.from, e.index));
          },
        });
      let i = this.bestResearch(e, t);
      if (i.pair) {
        let [e, t] = i.pair;
        n.push({
          key: `r`,
          run: async (n) => {
            (await this.topUp(n, n.cur, n.researchCostFor(e.id, t.id)),
              await n.research({ zone: e.zone, index: e.index }, { zone: t.zone, index: t.index }));
          },
        });
      }
      let a = i.pair && this.researchBonus ? (this.researchBonus * i.score) / (this.evalModel ? 25 : 1) : 0;
      if (n.length === 1) return !1;
      let o = n[0],
        c = -1 / 0;
      if (this.budgetMs > 0 || this.budgetN > 0)
        o = await this.halving(
          e,
          n.map((e) => ({ ...e, noSpend: e.key === `stop`, noAttack: !1, bonus: e.key === `r` ? a : 0 })),
        );
      else {
        let t = Array.from({ length: this.rollouts }, () => this.imagineState(e));
        for (let r of n) {
          let n = (await this.rollout(e, t, r.run, r.key === `stop`)) + (r.key === `r` ? a : 0);
          n > c && ((c = n), (o = r));
        }
      }
      return o.key !== `stop` && (await o.run(e), !0);
    }
    async halving(e, t) {
      let n = Date.now(),
        r = 0,
        i = (e) => (this.budgetN > 0 ? r > this.budgetN * e : Date.now() - n > this.budgetMs * e),
        a = t.map((e) => ({ c: e, sum: 0, n: 0 })),
        o = [],
        s = Math.max(2, this.rollouts);
      for (; a.length > 1;) {
        let t = Array.from({ length: s }, () => this.imagineState(e));
        o.push(...t);
        for (let n of a)
          ((n.sum +=
            ((await this.rollout(e, t, n.c.run, n.c.noSpend, n.c.noAttack)) + (n.c.bonus ?? 0)) * t.length),
            (n.n += t.length),
            (r += t.length));
        if ((a.sort((e, t) => t.sum / t.n - e.sum / e.n), i(1))) break;
        if (a.length > 2) a = a.slice(0, Math.ceil(a.length / 2));
        else if (i(0.6)) break;
        s *= 2;
      }
      return ((this.lastUsed = r), a[0].c);
    }
    reserve = 0;
    avail(e) {
      return e.J - this.reserve + (this.gRef && this.gRef.cur === e ? this.gRef.chargeToJLeft(e) : 0);
    }
    gRef = null;
    async topUp(e, t, n) {
      let r = n - (t.J - this.reserve);
      r > 0 && e.chargeToJLeft(t) >= r && (await e.chargeToJ(r));
    }
    async maybeTrash(e, t) {
      if (!e.s.params.trashBuy || !this.useTrash || this.avail(t) < 2) return;
      let n = (n) => (n === `ENT` ? 1 / 0 : s(n).type === `junk` ? -3 : this.cardValue(e, t, s(n))),
        r = -1,
        i = 1 / 0;
      (t.hand.forEach((e, t) => {
        let a = n(e);
        a < i && ((i = a), (r = t));
      }),
        r >= 0 &&
          i < this.trashThr * (1 - this.progress(e)) &&
          (this.avail(t) >= this.trashMinJ || s(t.hand[r]).type === `junk`) &&
          (await e.trashFromHand(r)));
    }
    async chooseShield(e, t, n, r) {
      if (!this.useShield) return null;
      let i = e.p(t),
        a = Math.max(0, ...e.opponents(i).flatMap((t) => t.field.map((t) => e.power(t)))),
        o = null,
        c = 0;
      for (let t of i.field) {
        let n = s(t.card).type;
        if (n !== `particle` && !(n === `device` && e.s.params.shieldDevice)) continue;
        let r = e.hp(t) - t.dmg;
        if (r > a || r + 2 <= a) continue;
        let i = e.unitValue(t);
        i > c && ((c = i), (o = t));
      }
      return o && c >= this.shieldK * r ? { uid: o.uid, n } : null;
    }
    async spendPhase(e, t) {
      let n =
        t.J >= 2 &&
        t.field.some((e) => s(e.card).fx.flags?.includes(`fridge_end`)) &&
        (t.hand.includes(`ENT`) || t.discard.includes(`ENT`))
          ? 1
          : 0;
      this.reserve = n;
      try {
        await this.spendPhaseInner(e, t);
      } finally {
        this.reserve = 0;
      }
    }
    async spendPhaseInner(e, t) {
      if ((await this.maybeTrash(e, t), this.rollouts > 0)) {
        for (let n = 0; n < 8; n++) if (e.s.finished || !(await this.spendLookahead(e, t))) return;
      } else
        for (let n = 0; n < 8; n++) {
          let n = this.bestBuy(e, t),
            r = this.bestResearch(e, t),
            i = n.opt ? n.score * Math.min(1, e.s.params.researchCost / Math.max(1, n.opt.price)) : 0;
          if (r.pair && (!n.opt || r.score * (this.plan?.research ?? 1) > i))
            (await this.topUp(e, t, e.researchCostFor(r.pair[0].id, r.pair[1].id)),
              await e.research(r.pair[0], r.pair[1]));
          else {
            if (!n.opt || n.score < 0.5) {
              if (this.avail(t) >= 3 && e.refreshMarket()) continue;
              if (!n.opt) return;
            }
            (await this.topUp(e, t, n.opt.price), await e.buy(n.opt.from, n.opt.index));
          }
        }
    }
    async attackPhase(e, n) {
      if (
        this.attackSearch &&
        this.rollouts > 0 &&
        !e.s.finished &&
        n.field.some((t) => e.canAct(t) && e.attackTargets(t).length)
      ) {
        let r = this.w.aggro,
          i = (e) => ({
            key: `a${e}`,
            noSpend: !0,
            noAttack: !0,
            run: async (n) => {
              if (!e) return;
              let i = new t(`hard`, null, { ...this.w, aggro: r * e }, this.ver);
              ((i.rollouts = 0), (i.known = this.known), await i.attackPhase(n, n.cur));
            },
          }),
          a = await this.halving(e, [i(1), i(0), i(0.5), i(2.5)]),
          o = Number(a.key.slice(1));
        if (!o) return;
        ((this.attackSearch = !1), (this.w = { ...this.w, aggro: r * o }));
        try {
          await this.attackPhase(e, n);
        } finally {
          ((this.attackSearch = !0), (this.w = { ...this.w, aggro: r }));
        }
      } else
        for (let t = 0; t < 12; t++) {
          let t = n.field.filter((t) => e.canAct(t));
          if (!t.length) return;
          let r = !1;
          for (let i of t) {
            if (!n.field.includes(i) || !e.canAct(i)) continue;
            let t = e.attackTargets(i),
              a = e.maxAttackPower(i),
              o = null,
              s = -1;
            for (let n of t) {
              let t = e.unitValue(n) + (n.dmg + a >= e.hp(n) ? 5 : 0) + e.p(n.owner).dp * 0.05;
              t > s && ((o = n), (s = t));
            }
            this.choiceDepth > 0 &&
              t.length > 1 &&
              (o = await this.scoreChoices(e, n.idx, t, async (e, t) => {
                await e.attack(i.uid, t.uid);
              }));
            let c = a;
            if (o && e.resBoost) {
              let t = e.hp(o) - o.dmg - a,
                r = Math.min(e.resSpendLeft(n) - this.resKeep, e.resUnitLeft(i, `pow`));
              t > 0 && t <= r && e.unitValue(o) >= 2 && (await e.resBoost(i.uid, `pow`, t), (c = a + t));
            }
            let l = !!o && o.dmg + c >= e.hp(o),
              u = e.canMeasure(i);
            this.blunder && Math.random() < this.blunder
              ? e.t.acted.push(i.uid)
              : o && l && e.unitValue(o) >= 2.5 / this.w.aggro
                ? (await e.attack(i.uid, o.uid), (r = !0))
                : u
                  ? (await e.measure(i.uid), (r = !0))
                  : o && this.level !== `easy` && e.power(i) > 0
                    ? (await e.attack(i.uid, o.uid), (r = !0))
                    : e.t.acted.push(i.uid);
          }
          if (!r) return;
        }
    }
  },
  Rn = wn,
  zn = [1, 4, 7];
function Bn(e) {
  let t = En.slice(0, 10),
    n = e ? Rn[e] : void 0,
    r = [
      ...t,
      ...(n?.extra ?? []).map((e) => ({
        level: `hard`,
        noise: 0,
        rollouts: e.rollouts,
        horizon: e.horizon,
        blunder: 0,
        model: e.model,
        budgetMs: e.budgetMs,
        budgetN: e.budgetN,
        attackSearch: e.attackSearch,
        name: e.name,
      })),
    ];
  return (n?.keep?.length ? n.keep : zn).map((e) => r[e - 1]).filter(Boolean);
}
function k(e) {
  return Math.min(
    ...(e && e !== `random`
      ? [e]
      : [`mech`, `heat`, `elec`, `mag`, `wave`, `atom`, `rel`, `qnt`, `fluid`]
    ).map((e) => Bn(e).length),
  );
}
function Vn(e, t = {}, n) {
  let r = n ? Bn(n) : kn,
    i = r[Math.max(1, Math.min(r.length, Math.round(e))) - 1],
    a = new Ln(i.level, null, t);
  return (
    (a.noise = i.noise),
    (a.rollouts = i.rollouts),
    (a.horizon = i.horizon || 3),
    (a.blunder = i.blunder),
    (a.known = new Set()),
    i.model && (a.evalModel = i.model),
    (a.budgetMs = i.budgetMs ?? 0),
    (a.budgetN = Tn(i)),
    (a.attackSearch = !!i.attackSearch),
    (a.choiceDepth = i.blunder > 0 ? 0 : i.rollouts > 0 || i.model ? 1 : 0),
    (a.researchBonus = i.rollouts > 0 ? 2 : 0),
    n && a.useFieldMul($t[n]?.mul),
    a
  );
}
var Hn = `#f2c9a0`,
  Un = `#e8b48a`,
  A = `#1f2937`,
  Wn = (e = 30, t = !1) =>
    (t
      ? `<circle cx="25" cy="${e}" r="5.5" fill="none" stroke="${A}" stroke-width="1.6"/><circle cx="39" cy="${e}" r="5.5" fill="none" stroke="${A}" stroke-width="1.6"/><path d="M30.5 ${e} h3" stroke="${A}" stroke-width="1.6"/>`
      : ``) +
    `<circle cx="25" cy="${e}" r="1.8" fill="${A}"/><circle cx="39" cy="${e}" r="1.8" fill="${A}"/>`,
  Gn = (e = 14, t = 17, n = 32) =>
    `<ellipse cx="32" cy="${n}" rx="${e}" ry="${t}" fill="${Hn}" stroke="${A}" stroke-width="1.5"/>`,
  Kn = (e, t = `#fff`) =>
    `<path d="M10 64 Q12 48 32 47 Q52 48 54 64Z" fill="${e}" stroke="${A}" stroke-width="1.5"/><path d="M26 48 L32 56 L38 48" fill="${t}" stroke="${A}" stroke-width="1"/>`,
  qn = (e, t) =>
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="12" fill="${e}"/>${t}</svg>`,
  Jn = [
    {
      id: `newton`,
      name: `ニュートン`,
      full: `アイザック・ニュートン`,
      field: `mech`,
      years: `1643–1727`,
      bio: `運動の3法則と万有引力の法則をまとめ、力学をつくった。光の研究や微積分でも知られる。`,
      style: { dp: 1.5, unit: 1.4, buff: 1.4 },
      face: qn(
        `#fde2e2`,
        Kn(`#7f1d1d`, `#f8fafc`) +
          `<path d="M14 30 Q12 10 32 9 Q52 10 50 30 Q56 44 50 52 Q46 40 46 32 L18 32 Q18 40 14 52 Q8 44 14 30Z" fill="#d6d3d1" stroke="${A}" stroke-width="1.5"/>` +
          Gn(12, 15, 32) +
          Wn(30) +
          `<path d="M29 40 q3 2 6 0" stroke="${A}" stroke-width="1.5" fill="none"/><path d="M32 31 v5" stroke="${Un}" stroke-width="1.5"/>` +
          [16, 20, 44, 48]
            .map((e) => `<circle cx="${e}" cy="42" r="4" fill="#e7e5e4" stroke="${A}" stroke-width="1"/>`)
            .join(``),
      ),
    },
    {
      id: `boltzmann`,
      name: `ボルツマン`,
      full: `ルートヴィヒ・ボルツマン`,
      field: `heat`,
      years: `1844–1906`,
      bio: `エントロピーを分子の並び方の数で表した（S = k log W）。統計力学の生みの親。`,
      style: { econ: 1.2, aggro: 1.5 },
      face: qn(
        `#ffedd5`,
        Kn(`#292524`) +
          Gn(14, 16, 31) +
          `<path d="M19 22 Q22 12 32 12 Q42 12 45 22 Q40 17 32 17 Q24 17 19 22Z" fill="#57534e" stroke="${A}" stroke-width="1.2"/>` +
          Wn(30, !0) +
          `<path d="M17 36 Q18 58 32 58 Q46 58 47 36 Q42 44 32 44 Q22 44 17 36Z" fill="#57534e" stroke="${A}" stroke-width="1.5"/><path d="M28 41 q4 -2 8 0" stroke="${A}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `franklin`,
      name: `フランクリン`,
      full: `ベンジャミン・フランクリン`,
      field: `elec`,
      years: `1706–1790`,
      bio: `雷が電気であることを確かめ、避雷針を考えた。電気の「プラス」と「マイナス」を名づけた。`,
      style: { aggro: 1.3, econ: 1.2 },
      face: qn(
        `#fef3c7`,
        Kn(`#78350f`, `#fde68a`) +
          Gn(14, 16, 32) +
          `<path d="M18 30 Q16 44 22 52 L24 40 Q22 34 22 28Z M46 30 Q48 44 42 52 L40 40 Q42 34 42 28Z" fill="#a8a29e" stroke="${A}" stroke-width="1.2"/><path d="M20 24 Q24 18 32 18 Q40 18 44 24" fill="none" stroke="#a8a29e" stroke-width="3"/>` +
          Wn(32, !0) +
          `<path d="M28 41 q4 2 8 0" stroke="${A}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `faraday`,
      name: `ファラデー`,
      full: `マイケル・ファラデー`,
      field: `mag`,
      years: `1791–1867`,
      bio: `電磁誘導を発見し、「場」の考え方を生んだ。製本職人の見習いから科学者になった。`,
      style: { econ: 1.6, unit: 1.3 },
      face: qn(
        `#dbeafe`,
        Kn(`#1e3a8a`) +
          Gn(13, 16, 33) +
          `<path d="M17 30 Q14 12 32 11 Q50 11 48 30 Q46 20 36 18 Q26 18 22 22 Q19 26 19 34Z" fill="#78716c" stroke="${A}" stroke-width="1.5"/><path d="M19 32 Q18 42 21 46 L22 36Z M45 32 Q46 42 43 46 L42 36Z" fill="#78716c" stroke="${A}" stroke-width="1"/>` +
          Wn(32) +
          `<path d="M28 42 q4 3 8 0" stroke="${A}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `young`,
      name: `ヤング`,
      full: `トマス・ヤング`,
      field: `wave`,
      years: `1773–1829`,
      bio: `二重スリットの干渉の実験で、光が波であることを示した。医者で、エジプトの文字の解読にも取り組んだ。`,
      style: { synergy: 1.8, research: 1.2 },
      face: qn(
        `#d1fae5`,
        Kn(`#14532d`, `#f8fafc`) +
          `<rect x="24" y="44" width="16" height="7" rx="2" fill="#f8fafc" stroke="${A}" stroke-width="1"/>` +
          Gn(13, 16, 31) +
          [20, 26, 32, 38, 44]
            .map(
              (e, t) =>
                `<circle cx="${e}" cy="${17 + (t % 2) * 2}" r="5" fill="#a16207" stroke="${A}" stroke-width="1"/>`,
            )
            .join(``) +
          Wn(31) +
          `<path d="M28 40 q4 2 8 0" stroke="${A}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `curie`,
      name: `キュリー`,
      full: `マリ・キュリー`,
      field: `atom`,
      years: `1867–1934`,
      bio: `放射能を研究し、ポロニウムとラジウムを発見した。物理学と化学の2つでノーベル賞を受けた。`,
      style: { research: 1.7, aggro: 1.3 },
      face: qn(
        `#ede9fe`,
        Kn(`#1f2937`, `#1f2937`) +
          `<circle cx="32" cy="14" r="7" fill="#57534e" stroke="${A}" stroke-width="1.2"/>` +
          Gn(12, 15, 33) +
          `<path d="M20 32 Q20 16 32 16 Q44 16 44 32 Q42 22 33 21 L32 24 L31 21 Q22 22 20 32Z" fill="#57534e" stroke="${A}" stroke-width="1.2"/>` +
          Wn(32) +
          `<path d="M29 41 q3 1.5 6 0" stroke="${A}" stroke-width="1.4" fill="none"/>`,
      ),
    },
    {
      id: `einstein`,
      name: `アインシュタイン`,
      full: `アルベルト・アインシュタイン`,
      field: `rel`,
      years: `1879–1955`,
      bio: `特殊相対性理論と一般相対性理論をつくった。光電効果の説明でノーベル物理学賞を受けた。`,
      style: { econ: 1.4, research: 1.3, paperLate: 1.4 },
      face: qn(
        `#e0e7ff`,
        Kn(`#57534e`) +
          `<path d="M10 30 L14 18 L18 24 L20 10 L26 18 L32 6 L38 18 L44 10 L46 24 L50 18 L54 30 Q50 26 46 28 L18 28 Q14 26 10 30Z" fill="#f5f5f4" stroke="${A}" stroke-width="1.3"/>` +
          Gn(13, 16, 34) +
          `<path d="M19 30 Q22 24 32 24 Q42 24 45 30" fill="#f5f5f4" stroke="${A}" stroke-width="1"/>` +
          Wn(33) +
          `<path d="M24 41 Q32 37 40 41 Q36 45 32 43 Q28 45 24 41Z" fill="#e7e5e4" stroke="${A}" stroke-width="1.2"/>`,
      ),
    },
    {
      id: `schrodinger`,
      name: `シュレーディンガー`,
      full: `エルヴィン・シュレーディンガー`,
      field: `qnt`,
      years: `1887–1961`,
      bio: `粒子の波の性質を表す「シュレーディンガー方程式」をつくった。箱の中の猫の思考実験でも知られる。`,
      style: { synergy: 1.5, research: 1.5 },
      face: qn(
        `#ccfbf1`,
        Kn(`#334155`) +
          `<path d="M26 50 L32 53 L26 56Z M38 50 L32 53 L38 56Z" fill="#b91c1c" stroke="${A}" stroke-width="1"/>` +
          Gn(13, 16, 32) +
          `<path d="M19 28 Q18 14 32 13 Q46 14 45 28 Q40 19 30 20 Q23 21 19 28Z" fill="#44403c" stroke="${A}" stroke-width="1.3"/>` +
          Wn(31, !0) +
          `<path d="M28 40 q4 2 8 0" stroke="${A}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `bernoulli`,
      name: `ベルヌーイ`,
      full: `ダニエル・ベルヌーイ`,
      field: `fluid`,
      years: `1700–1782`,
      bio: `流れの速いところほど圧力が低くなる「ベルヌーイの定理」を見つけた。気体の圧力を分子の運動で説明した先がけでもある。`,
      style: { econ: 1.3, dp: 1.3 },
      face: qn(
        `#e0f2fe`,
        Kn(`#1e3a8a`, `#f8fafc`) +
          `<path d="M15 30 Q13 11 32 10 Q51 11 49 30 Q52 40 48 46 Q46 38 46 31 L18 31 Q18 38 16 46 Q12 40 15 30Z" fill="#f1f5f9" stroke="${A}" stroke-width="1.5"/>` +
          Gn(12, 15, 32) +
          Wn(30) +
          `<path d="M28 40 q4 2 8 0" stroke="${A}" stroke-width="1.5" fill="none"/>` +
          [17, 47]
            .map(
              (e) =>
                `<circle cx="${e}" cy="36" r="3.5" fill="#f8fafc" stroke="${A}" stroke-width="1"/><circle cx="${e}" cy="43" r="3.5" fill="#f8fafc" stroke="${A}" stroke-width="1"/>`,
            )
            .join(``),
      ),
    },
  ];
function Yn(e) {
  return Jn.find((t) => t.id === e);
}
function Xn(e) {
  return Jn.find((t) => t.field === e) ?? Jn[0];
}
var Zn = {
  mech: {
    w: [
      1.45856, 0.5917, -0.57423, 0.02093, 0.1384, -0.10774, 0.24527, 0.2968, 0.27622, 0, 0.1592, -0.08862,
      0.09571, -0.44445, -0.41755, 0.88431, 0.01747, 0.79537, 0.51256, 0.05931, -0.03079, -0.43442, -0.45379,
      -0.35021, 0, 0, 0.20295, 0, 0, 0.06095, 0, 0, -0.12212, 0, 0, 0.06867, 0, 0, -0.47779, -0.19201,
      0.32083, 0.12472, -0.02289, -0.08707, 0.01492, 0.03497, -0.04827, 0.0986, 0.10224, -0.22719, 0.17247,
      0.09012, -0.10764, -0.05214, 0.00801, -0.06619, 0.04589, 0.14901, -0.15355, 0.16352, 0.0929, -0.17431,
      -0.04273, -0.04089, 0.04778, -0.02761, -0.04413, 0.03225, 0.05002, -0.03706, 0.00886, -0.13153, 0, 0,
      -0.17544, 0, 0, -0.06344, 0, 0, 0.28943, 0, 0, -0.08961, -0.04855, 0.02222, 0.15138, 0, 0, -0.29239, 0,
      0, 0.26993, 0.12548, -0.17515, -0.19389, 0, 0, -0.20994, -0.09902, 0.14436, -0.04864, -0.05606, 0.03879,
      -0.0871, -0.08601, 0.12897, 0.07768, 0, 0, 0.02912, 0, 0, -0.0652, 0, 0, -0.0667, 0, 0, 0.05368, 0, 0,
      0.43997, 0, 0, -0.62657, 0, 0, -0.0576, 0, 0, -0.08217, 0.14432, 0.20535, -0.04296, 0.09004, 0.21704,
    ],
    trainedOn: 7492,
    note: `winprob 2026-12-04T09:48`,
  },
  heat: {
    w: [
      1.58284, 0.59585, -0.68165, 0.15267, 0.12258, -0.01849, 0.2537, 0.50501, 0.41923, -0.05935, -0.02199,
      -0.07115, -0.01296, -0.56108, -0.3913, 0.90119, -0.0858, 1.04087, 0.52122, -0.21095, 0.17774, -0.16977,
      -0.343, 0.00376, 0, 0, 0.05944, 0, 0, 0.28175, 0, 0, -0.22046, 0, 0, -0.34616, -0.12689, 0.23535,
      -0.07267, 0.13126, -0.01426, 0.13373, 0.26033, -0.38273, 0.34252, 0.13608, -0.14717, -0.17422, -0.00521,
      0.02886, 0.02052, 0.04298, -0.04097, -0.28144, -0.11804, 0.21628, -0.01758, -0.01642, 0.02128, 0.06167,
      0.05222, -0.01457, -0.00358, 0.02106, -0.00172, -0.05936, 0.01776, 0.02037, 0.02525, 0, 0, 0.08633, 0,
      0, -0.11744, 0, 0, 0.0395, 0, 0, -0.25806, -0.12135, 0.22044, -0.00947, -0.03709, 0.04713, -0.126, 0, 0,
      0.0392, 0, 0, -0.08515, 0.01758, -0.05841, 0.1269, 0, 0, -0.04349, -0.02759, 0.01553, -0.02204,
      -0.05336, 0.04582, -0.03511, 0, 0, 21e-5, 99e-5, -0.00261, -0.01759, 0, 0, 0.06102, 0, 0, -0.143, 0, 0,
      0.04183, 0, 0, 0.20566, 0, 0, -0.24977, 0, 0, 0.40627, 0, 0, 0.1017, 0, 0, -0.09741, -0.06139, 0.06008,
      0.0627, -0.40314, -0.0453,
    ],
    trainedOn: 9020,
    note: `winprob 2026-12-04T10:08`,
  },
  elec: {
    w: [
      4.42518, 1.55197, -1.85657, 0.26079, -1.42411, 0.22546, -0.00372, 0.04458, -0.5143, 0, 0.06314,
      -0.34795, 1.54456, -0.63781, -0.27182, 4.90812, -0.25161, 4.0206, 1.03885, -0.33428, -1.95474, -0.06494,
      -0.65244, -0.48991, 0, 0, -0.05881, 0, 0, -2.59505, 0, 0, -0.04619, -0.53868, 0.19877, -0.70217,
      -0.18836, 1.15468, -0.57733, 0, 0, 0.07057, 0, 0, 2.9279, 0, 0, 2.7708, -0.34246, -0.3596, 1.5637,
      -0.84962, -0.95993, -0.36023, 0, 0, -0.6653, -0.21603, 0.65893, -1.00745, 0, 0, 1.27149, 1.05985,
      -2.11731, 2.72475, 0, 0, -1.60917, 0, 0, 0.90901, 0, 0, 0.37041, -0.56123, 0.52479, 1.12881, -1.30818,
      0.02412, -1.46556, -0.08968, 0.8445, 2.02433, -0.80689, -1.20306, 0.83019, 0.26796, -0.17227, -0.21797,
      -0.46893, 0.61564, 0.55241, -0.67218, 1.3997, -1.16962, -0.22984, 0.79635, -0.73681, -2.13888, 1.76469,
      -1.86802, 0, 0, -0.01925, 0, 0, 1.15179, 0, 0, -0.38683, 0, 0, -0.28008, 0, 0, -5.5963, 0, 0, 1.39581,
      0, 0, 0.26855, 0, 0, 2.09439, 0, 0, -1.33321, 0, 0, -1.39934, 0, 0, -0.23762, -0.18331, -0.09577,
      0.35082, -0.22051, -0.10274,
    ],
    trainedOn: 8748,
    note: `winprob 2026-12-04T10:36`,
  },
  mag: {
    w: [
      1.27421, 0.54531, -0.48053, 0.03537, -0.04691, -0.25174, 0.47307, 0.56466, 0.27542, 0, 0.18882,
      -0.06104, 0.0169, -0.7368, -0.36091, 0.79372, 0.06478, 0.79612, 0.65958, 0.09689, -0.22587, -0.39647,
      -0.74597, -0.19073, 0, 0, -0.06897, -0.01783, 0.0113, 0.24314, 0.08541, -0.1344, -0.05684, -0.09525,
      0.10824, 0.02373, 0.0241, -0.00254, 0.06789, 0.08365, -0.09426, -0.05105, -0.01964, 0.02083, -0.03812,
      0, 0, 0.09186, 0.04329, -0.06072, -0.01779, 0, 0, 0.39376, 0.22617, -0.50954, -0.08961, 0, 0, -0.30023,
      0, 0, -0.02199, 0, 0, 0.14271, 0, 0, -0.10831, 0, 0, -0.1179, 0.09606, -0.02192, 0.07381, 0.02333,
      0.00642, 0.15601, -0.01236, -0.07117, -0.1884, -0.10799, 0.14231, 0.16284, 0.11529, -0.21727, -0.08577,
      -0.05563, 0.05131, -0.01681, -0.05233, 0.06315, -0.17247, -0.08952, 0.11264, 0.07775, 0, 0, -0.08975, 0,
      0, -0.21739, 0, 0, -0.14804, 0, 0, 0.10798, 0, 0, -0.13365, 0, 0, -0.00985, 0, 0, -0.20166, 0, 0,
      -0.09398, 0, 0, -0.19805, 0, 0, -0.42023, 0, 0, -0.05441, 0.11943, -0.32129, 0.14222, -0.32856, 0.11599,
    ],
    trainedOn: 7124,
    note: `winprob 2026-12-04T10:51`,
  },
  wave: {
    w: [
      1.54062, 0.59071, -0.61927, 0.04579, 0.1551, -0.14635, -38e-5, 0.12583, 0.20192, 0, 0.29719, -0.2267,
      -0.00723, -0.21395, -0.31559, 0.92134, -0.02856, 0.88021, 0.10764, -0.03397, -0.17849, -0.74288,
      0.13348, -0.0476, 0, 0, 0.02813, 0, 0, 0.12961, 0, 0, -0.25387, 0, 0, 0.5729, 0, 0, 0.04807, 0, 0,
      -0.07271, 0, 0, 0.39087, 0, 0, 0.16497, 0, 0, 0.17889, 0, 0, 0.05949, 0, 0, -0.34243, -0.21881, 0.34189,
      0.01793, 0.20546, -0.2473, 0.23819, 0.09951, -0.15614, -0.24392, -0.01603, 0.09448, 0.08395, -0.01177,
      -0.03034, -0.06584, -0.00669, 0.00915, 0.0043, 0.00622, -0.0043, 0.053, 0.08357, -0.14068, -0.27228,
      -0.22105, 0.37488, 0.11428, 0.14787, -0.14584, 0.01814, 0, 0, -0.29713, 0, 0, -0.19836, 0, 0, -0.17153,
      0, 0, 0.08648, 0, 0, -0.17877, 0, 0, -0.07871, 0.07264, -0.08706, -0.01856, -0.01994, 0.01536, -0.19597,
      -0.09598, 0.10643, -0.00613, 0.09133, -0.10026, -0.29356, -0.1531, 0.18239, 13e-5, 0.04651, -0.01464,
      -0.00663, 84e-5, 0.01736, -0.25415, -0.09384, 0.18184, -0.04743, 0, 0, -0.14588, 0, 0, -0.287, 0.04176,
      0.15574, 0.20243, 0.21108, 0.3502,
    ],
    trainedOn: 7448,
    note: `winprob 2026-12-04T11:01`,
  },
  atom: {
    w: [
      3.41506, 1.0721, -1.36274, -0.29426, 18e-5, -0.34999, 0.5257, 0.29499, -0.34139, 0, -0.02304, -0.26983,
      0.03278, -0.59381, 0.51987, 2.24869, -0.28753, 2.31913, 0.21692, 0.11504, -0.25446, -0.32085, -0.38525,
      0.10487, 0, 0, -1.06316, 0, 0, -1.42058, 0, 0, -0.89573, -0.41311, 0.6901, -1.18387, 0.09059, 0.30892,
      0.41842, -0.26024, -0.4362, 0.19684, 0.01724, 0.08081, -0.14047, -0.23558, 0.24658, 0.28885, 0.12463,
      0.01889, -0.03676, 0.20324, -0.29471, -0.34802, 0, 0, -1.03092, 0, 0, 0.79212, 0, 0, 0.23747, 0.0898,
      -0.43435, 0.05958, 0.25917, -0.04802, 0.33015, 0.34962, 0.02208, -0.47219, 0.62471, -0.38336, -0.20562,
      -0.17244, 0.15379, -1.59381, -0.97799, 1.99649, 0.70894, 0.05726, -0.22601, -1.18468, -1.20788, 1.40219,
      0.94511, 0, 0, -0.33999, 0, 0, 0.39752, 0, 0, 0.22489, 0.07494, 0.0342, 0.3891, 0, 0, 0.08058, 0, 0,
      -0.83623, 0, 0, 0.37553, -0.0562, 0.00849, -0.1794, -0.06693, 0.16537, -0.53861, 0, 0, -0.47231, 0, 0,
      0.69049, 0, 0, 0.92214, 0, 0, 0.30762, 0, 0, 2.42348, 0, 0, -0.46167, -0.45603, 0.27202, -0.01956, 0, 0,
      -0.24418, 0.13182, -0.158, 0.18191, -0.05848, -0.35972,
    ],
    trainedOn: 6516,
    note: `winprob 2026-12-04T10:39`,
  },
  rel: {
    w: [
      3.43791, 0.67527, -0.85007, 0.24515, 0.77866, 0.0457, 0.06417, 0.1192, 0.32211, 0, 0.20483, -0.31088,
      -0.19873, -0.0543, -0.65884, 2.80616, -0.17421, 2.28671, 0.25361, 0.83279, -0.08569, -0.31549, -0.84387,
      -0.02528, 0, 0, -0.292, 0, 0, -1.07569, 0, 0, 0.00671, 0, 0, -1.209, 0, 0, 1.28032, 0, 0, 0.1345, 0, 0,
      1.03976, 0, 0, 0.17928, 0.11221, -0.24111, 0.65696, 0.51541, -0.5603, 1.07658, 0, 0, -2.06674, 0, 0,
      0.25977, 0.07154, -0.32269, 1.02688, -0.18572, -0.42857, -0.28162, -0.48838, 0.93783, -1.01993, 0, 0,
      0.86076, 0.24589, -0.23368, 0.12037, -0.04693, -0.2594, 0.14632, 0.26536, -0.42266, 0.71615, 0, 0,
      -0.62229, -0.16881, 0.09009, 0.5144, 0, 0, -1.70653, 0, 0, 0.49316, 0, 0, 0.45348, 0, 0, 0.57387,
      0.13242, -0.46623, -0.31594, -0.59113, 0.72745, 0.11654, -0.3123, 0.40215, 0.14496, 0, 0, 1.06091,
      91e-5, -0.54349, 0.45184, 0, 0, 0.25407, 0.09541, -0.38157, -0.56407, -0.07088, 0.16982, 0.31938, 0, 0,
      -0.23998, 0.0031, 0.1806, 0.69384, 0, 0, -1.67657, 0, 0, 0.17495, 0.06753, -0.45109, 0.08355, 0.73055,
      0.25865,
    ],
    trainedOn: 7212,
    note: `winprob 2026-12-04T10:45`,
  },
  qnt: {
    w: [
      2.52161, 0.91851, -0.7526, -0.39966, -0.24196, 0.17747, 0.56053, 0.53031, 0.82393, 0, 0.05915, 0.12676,
      1.05025, -0.8144, -1.03887, 1.88523, 0.16631, 1.46788, -0.29235, 0.20944, -0.79786, 0.09989, -0.38002,
      2.15517, 0, 0, -0.00683, 0.05792, -0.00698, -0.72889, 0, 0, 0.27355, 0, 0, -0.54697, 0, 0, -0.65175, 0,
      0, -1.65565, 0, 0, -0.28008, 0, 0, 0.82087, -0.00145, -0.71664, 0.71457, 0.14916, -0.50134, 0.02113,
      0.06091, 0.0791, 0.58903, 0.17021, -0.61261, 0.7093, 0, 0, -0.08196, 0, 0, -0.06756, -0.226, 0.28742,
      -1.39231, 0, 0, -0.55595, 0.00204, 0.24552, -0.27832, -0.11001, 0.48468, -0.17344, 0.36996, -0.06332,
      0.63638, 0, 0, -0.21325, 0, 0, -1.29827, 0, 0, -0.52365, 0, 0, 0.58018, 0.46965, -0.42257, -0.17564,
      -0.39208, 0.56357, 0.73691, -0.18945, 0.00722, -0.0142, 0, 0, -0.38143, 0, 0, 0.13823, 0.29153,
      -0.05391, 0.19695, 0, 0, 0.53259, 0.46286, -0.1613, 0.00156, 0, 0, 1.58622, 0.82416, -1.37967, -1.86186,
      0, 0, -0.80498, 0, 0, 0.25622, 0.28314, -0.28781, -0.23283, -0.13358, 0.06803,
    ],
    trainedOn: 6364,
    note: `winprob 2026-12-04T10:54`,
  },
};
function Qn(e) {
  let t = e.s.fields?.length === 1 ? e.s.fields[0] : null,
    n = t ? Zn[t] : void 0;
  if (!n?.w?.length || e.s.finished) return null;
  let r = e.s.players.map((t) => bn(n, vn(e, t.idx))),
    i = r.reduce((e, t) => e + t, 0);
  return i > 0 ? r.map((e) => e / i) : r.map(() => 1 / r.length);
}
function $n(e) {
  let t = e ? Zn[e] : void 0;
  return t?.w?.length ? t.w : null;
}
var er = 20;
function tr(e, t, n = []) {
  let { log: r, ...i } = e.s,
    a = { s: JSON.stringify(i), n: e.s.log.length };
  return (t && (a.t = !0), n.length && (a.c = n.slice(0, 3)), a);
}
function nr(e, t, n) {
  let r = JSON.parse(e[n].s);
  r.log = t.slice(0, e[n].n);
  let i = {};
  return new pn(
    r,
    r.players.map(() => i),
  );
}
var rr = `pl-replays`,
  j = `meta`,
  ir = `body`;
function ar() {
  return new Promise((e, t) => {
    let n = indexedDB.open(rr, 1);
    ((n.onupgradeneeded = () => {
      (n.result.createObjectStore(j, { keyPath: `id` }), n.result.createObjectStore(ir));
    }),
      (n.onsuccess = () => e(n.result)),
      (n.onerror = () => t(n.error)));
  });
}
function or(e) {
  return new Promise((t, n) => {
    ((e.onsuccess = () => t(e.result)), (e.onerror = () => n(e.error)));
  });
}
async function sr(e) {
  let t = JSON.stringify(e);
  if (typeof CompressionStream > `u`) return t;
  let n = new Blob([t]).stream().pipeThrough(new CompressionStream(`gzip`));
  return await new Response(n).blob();
}
async function cr(e) {
  if (typeof e == `string`) return JSON.parse(e);
  let t = e.stream().pipeThrough(new DecompressionStream(`gzip`));
  return JSON.parse(await new Response(t).text());
}
async function lr() {
  try {
    return (await or((await ar()).transaction(j).objectStore(j).getAll())).sort((e, t) =>
      e.date < t.date ? 1 : -1,
    );
  } catch {
    return [];
  }
}
var ur = (e) => [e.mode, e.fields.join(`,`), e.names.join(`,`), e.dp.join(`,`), e.rounds, e.winner].join(`|`);
async function dr(e) {
  if (typeof e == `string`) {
    if (typeof CompressionStream > `u`) return null;
    e = await new Response(new Blob([e]).stream().pipeThrough(new CompressionStream(`gzip`))).blob();
  }
  let t = new Uint8Array(await e.arrayBuffer()),
    n = ``;
  for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
  return btoa(n);
}
var fr = (e) => new Blob([Uint8Array.from(atob(e), (e) => e.charCodeAt(0))]);
async function pr(e, t) {
  let n = await dr(t);
  if (!n) return;
  let { cloud: r, ...i } = e;
  await T.rpc(`put_replay`, {
    p_id: e.id,
    p_sig: ur(e),
    p_meta: i,
    p_body: n,
    p_fav: e.fav,
    p_played: e.date,
  });
}
async function mr() {
  let { data: e, error: t } = await T.from(`user_replays`)
    .select(`id,meta,fav`)
    .order(`played_at`, { ascending: !1 })
    .limit(200);
  return t || !e ? null : e.map((e) => ({ ...e.meta, id: e.id, fav: !!e.fav }));
}
async function hr() {
  let e = await lr(),
    t = null;
  try {
    t = await C();
  } catch {
    t = null;
  }
  if (!t) return e;
  let n = null;
  try {
    n = await mr();
  } catch {
    n = null;
  }
  if (!n) return e;
  let r = new Set(n.map(ur)),
    i = new Set(e.map(ur)),
    a = new Map(n.map((e) => [ur(e), e.fav]));
  for (let t of e) {
    let e = a.get(ur(t));
    e !== void 0 && e !== t.fav && ((t.fav = e), _r(t.id, e));
  }
  let o =
      n
        .filter((e) => !e.fav)
        .map((e) => e.date)
        .sort()[0] ?? ``,
    s = n.filter((e) => !e.fav).length >= er,
    c = e.filter((e) => !r.has(ur(e)) && (e.owner === t || !e.owner) && (e.fav || !s || e.date > o));
  (async () => {
    for (let e of c)
      try {
        let n = await gr(e.id);
        n !== void 0 && (await pr({ ...e, owner: t }, n));
      } catch {}
  })();
  let l = n.filter((e) => !i.has(ur(e))).map((e) => ({ ...e, cloud: !0 })),
    u = [...e, ...l].sort((e, t) => (e.date < t.date ? 1 : -1)),
    d = u.filter((e) => !e.fav),
    f = new Set(d.slice(er).map((e) => e.id));
  return u.filter((e) => !f.has(e.id));
}
async function gr(e) {
  return await or((await ar()).transaction(ir).objectStore(ir).get(e));
}
async function _r(e, t) {
  let n = await ar(),
    r = await or(n.transaction(j).objectStore(j).get(e));
  r && ((r.fav = t), await or(n.transaction(j, `readwrite`).objectStore(j).put(r)));
}
async function vr(e, t) {
  let n = await ar(),
    r = await sr(t);
  try {
    e.owner = await C();
  } catch {
    e.owner = null;
  }
  e.owner && pr(e, r).catch(() => {});
  let i = n.transaction([j, ir], `readwrite`);
  (i.objectStore(j).put(e),
    i.objectStore(ir).put(r, e.id),
    await new Promise((e, t) => {
      ((i.oncomplete = () => e()), (i.onerror = () => t(i.error)));
    }));
  let a = (await lr()).filter((e) => !e.fav).slice(er);
  if (a.length) {
    let e = n.transaction([j, ir], `readwrite`);
    for (let t of a) (e.objectStore(j).delete(t.id), e.objectStore(ir).delete(t.id));
  }
}
async function yr(e) {
  try {
    let t = await ar(),
      n = await or(t.transaction(j).objectStore(j).get(e)),
      r = await or(t.transaction(ir).objectStore(ir).get(e));
    if (n && r !== void 0) return { meta: n, data: await cr(r) };
    let { data: i } = await T.from(`user_replays`).select(`id,meta,fav,body`).eq(`id`, e).limit(1),
      a = i?.[0];
    if (!a) return null;
    let o = { ...a.meta, id: e, fav: !!a.fav, cloud: !1 },
      s = fr(a.body),
      c = t.transaction([j, ir], `readwrite`);
    return (c.objectStore(j).put(o), c.objectStore(ir).put(s, e), { meta: o, data: await cr(s) });
  } catch {
    return null;
  }
}
async function br(e) {
  try {
    let t = (await ar()).transaction([j, ir], `readwrite`);
    (t.objectStore(j).delete(e.id),
      t.objectStore(ir).delete(e.id),
      await new Promise((e, n) => {
        ((t.oncomplete = () => e()), (t.onerror = () => n(t.error)));
      }));
  } catch {}
  try {
    (await C()) && (await T.from(`user_replays`).delete().eq(`sig`, ur(e)));
  } catch {}
}
async function xr(e, t) {
  e.cloud || (await _r(e.id, t));
  try {
    (await C()) && (await T.rpc(`fav_replay_sig`, { p_sig: ur(e), p_fav: t }));
  } catch {}
}
function Sr(e) {
  return [`点差`, `自分の点`, `勝利点までの残り`, `点差×周回`].includes(e)
    ? `点`
    : e === `J`
      ? `J`
      : [`デッキの平均の値段`, `デッキの枚数`, `エントロピー`, `論文の数`].includes(e) ||
          e.startsWith(`持っている:`)
        ? `デッキ`
        : [`実験台の数`, `実験台の力の合計`, `計測できる粒子`, `実験台の耐久の合計`, `装置の数`].includes(
              e,
            ) || e.startsWith(`自分の実験台:`)
          ? `実験台`
          : [`相手の実験台の力`, `相手の計測できる粒子`, `相手の実験台の数`].includes(e) ||
              e.startsWith(`相手の実験台:`)
            ? `相手`
            : [`大発見`, `研究テーマの残り`].includes(e) || e.startsWith(`テーマ`)
              ? `研究`
              : null;
}
function Cr(e, t, n) {
  return e
    .slice(t)
    .filter((e) => e.player === n && /を買った/.test(e.text))
    .map((e) => e.text.replace(/を買った.*$/, ``));
}
function wr(e, t, n, r, i) {
  let a = e.s.fields?.length === 1 ? e.s.fields[0] : null,
    o = $n(a);
  if (!o || !a) return [];
  let s = _n(a),
    c = vn(e, n),
    l = vn(t, n),
    u = new Map();
  for (let e = 0; e < Math.min(o.length, c.length, s.length); e++) {
    let t = Sr(s[e]);
    t && u.set(t, (u.get(t) ?? 0) + o[e] * (l[e] - c[e]));
  }
  let d = i === `cpu` ? 1 : -1,
    f = [...u.entries()]
      .map(([e, t]) => [e, t * d])
      .filter(([, e]) => e > 0.04)
      .sort((e, t) => t[1] - e[1])
      .slice(0, 3),
    [p, m] = i === `cpu` ? [t, e] : [e, t],
    h = p.p(n),
    g = m.p(n),
    _ = (e) => e.s.players.filter((e) => e.idx !== n),
    v = (e) => _(e).reduce((e, t) => e + t.field.length, 0),
    y = (e) => _(e).reduce((t, n) => t + n.field.reduce((t, n) => t + Math.max(0, e.power(n)), 0), 0),
    b = (e) => e.p(n).field.reduce((t, n) => t + Math.max(0, e.power(n)), 0),
    x = [];
  for (let [e] of f)
    if (e === `点`) {
      let e = h.dp - g.dp;
      x.push(e > 0 ? `この番で取れる点が${e}点多い` : `点差の形が良い（相手との差を広げる・縮める）`);
    } else if (e === `J`) {
      let e = h.J - g.J;
      x.push(e > 0 ? `次の番に使えるJが${e}多く残る` : `Jの使い方が良い（ためすぎない）`);
    } else if (e === `デッキ`) {
      let e = Cr(p.s.log, r, n),
        t = Cr(m.s.log, r, n),
        i = e.filter((e) => !t.includes(e)),
        a = (e) => [...e.deck, ...e.hand, ...e.discard, ...e.played].filter((e) => e === `ENT`).length;
      i.length
        ? x.push(`「${[...new Set(i)].slice(0, 2).join(`」「`)}」を買って、デッキを強くしている`)
        : a(h) < a(g)
          ? x.push(`いらないカード（エントロピー）がデッキに入らない`)
          : x.push(`デッキの中身が良い（あとで使えるカードがそろう）`);
    } else if (e === `実験台`) {
      let e = h.field.length - g.field.length,
        t = b(p) - b(m);
      x.push(
        e > 0
          ? `実験台の粒子・装置が${e}体多い（力の合計 ${t >= 0 ? `+` : ``}${t}）→ 次の番から計測で点を取りやすい`
          : t > 0
            ? `実験台の力の合計が${t}多い → 攻撃・計測で有利`
            : `実験台にどのカードを置くかが良い`,
      );
    } else if (e === `相手`) {
      let e = v(m) - v(p),
        t = y(m) - y(p);
      x.push(
        e > 0
          ? `相手の実験台を${e}体多く減らしている → 相手が点を取りにくい`
          : t > 0
            ? `相手の実験台の力を${t}多く削っている`
            : `相手の実験台への対応が良い`,
      );
    } else
      e === `研究` &&
        x.push(
          h.discovered.length > g.discovered.length
            ? `大発見を作っている`
            : `研究テーマ・大発見に近づいている（材料がそろう）`,
        );
  return x;
}
var Tr = new Set([`buy`, `play`, `research`, `discovery`, `attack`, `destroy`, `dp`, `res`, `chain`]);
function Er(e, t, n, r) {
  let i = new Map();
  for (let a of e.slice(t, n)) {
    if (a.player !== r || !Tr.has(a.kind ?? ``)) continue;
    let e = a.text.replace(/（共鳴カウンターを\d+使った）/, ``);
    i.set(e, (i.get(e) ?? 0) + 1);
  }
  let a = [...i.entries()].map(([e, t]) => (t > 1 ? `${e}×${t}` : e));
  return (
    a.length > 9 &&
      (a = [...a.filter((e) => !/を出した/.test(e)), ...a.filter((e) => /を出した/.test(e))].slice(0, 9)),
    a
  );
}
async function Dr(e, t, n) {
  let r = e[n];
  if (!r.t) return null;
  let i = nr(e, t, n);
  if (i.s.finished) return null;
  let a = i.cur.idx,
    o = Qn(i);
  if (!o) return null;
  let s = n + 1;
  for (; s < e.length && !e[s].t;) s++;
  let c = Math.min(s, e.length - 1),
    l = nr(e, t, c),
    u = l.s.finished ? l.s.players.map((e) => +(e.idx === l.s.winner)) : Qn(l);
  if (!u) return null;
  let d = JSON.parse(e[n].s);
  d.log = t.slice(0, r.n);
  let f = d.fields?.length === 1 ? d.fields[0] : null,
    p = Vn(f ? k(f) : 99, {}, f),
    m = new pn(
      d,
      d.players.map(() => p),
    ),
    h = m.s.log.length;
  try {
    (await p.takeTurn(m), await m.endTurn());
  } catch {
    return null;
  }
  let g = m.s.finished ? m.s.players.map((e) => +(e.idx === m.s.winner)) : Qn(m);
  if (!g) return null;
  let _ = g[a] - u[a],
    v = [];
  try {
    v = _ >= 0.05 ? wr(l, m, a, h, `cpu`) : _ <= -0.02 ? wr(l, m, a, h, `you`) : [];
  } catch {
    v = [];
  }
  return {
    reasons: v,
    frame: n,
    actor: a,
    round: i.s.round,
    before: o[a],
    actual: u[a],
    best: g[a],
    bestActs: Er(m.s.log, h, m.s.log.length, a),
    actualActs: Er(t, r.n, e[c].n, a),
  };
}
var Or = (e) => Math.round(e * 100),
  kr = (e, t) =>
    e.reasons.length
      ? `\n${t}：\n${e.reasons.map((e, t) => `${`①②③`[t]} ${e}`).join(`
`)}`
      : ``;
function Ar(e) {
  let t = e.best - e.actual,
    n = (e) => (e.length ? e.join(`／`) : `（とくに動きなし）`);
  return t >= 0.05
    ? {
        cls: `miss`,
        head: `⚠ もっと良い手があったかも（勝率 ${Or(e.before)}% → 実際 ${Or(e.actual)}%、CPUなら ${Or(e.best)}%）`,
        body:
          `いちばん強いCPUなら：${n(e.bestActs)}\n実際の手：${n(e.actualActs)}` +
          kr(e, `CPUの手のほうが良い理由`),
      }
    : {
        cls: `good`,
        head:
          t <= -0.02
            ? `👍 CPUの見立てより良い手でした（勝率 ${Or(e.before)}% → ${Or(e.actual)}%、CPUなら ${Or(e.best)}%）`
            : `👍 CPUの見立てとほぼ同じ、良い手でした（勝率 ${Or(e.before)}% → ${Or(e.actual)}%）`,
        body:
          `実際の手：${n(e.actualActs)}\nいちばん強いCPUなら：${n(e.bestActs)}` +
          kr(e, `実際の手のほうが良い理由`),
      };
}
function jr(e) {
  let t = {
      mech: `力学`,
      heat: `熱`,
      elec: `電気`,
      mag: `磁気`,
      wave: `波`,
      atom: `原子`,
      rel: `相対論`,
      qnt: `量子`,
      fluid: `流体`,
    },
    n = e.winner === null ? `` : e.winner === e.me ? `勝ち` : `負け`;
  return `${e.date.slice(0, 16).replace(`T`, ` `)}　${e.mode === `online` ? `オンライン` : `CPU戦`}・${e.fields.map((e) => t[e] ?? e).join(`・`)}　${n}`;
}
async function Mr(e) {
  let t = await yr(e);
  if (!t) return null;
  let n = await dr((await gr(t.meta.id)) ?? (await sr(t.data)));
  if (!n) return null;
  let { cloud: r, owner: i, fav: a, ...o } = t.meta,
    { data: s, error: c } = await T.rpc(`share_replay`, { p_meta: { ...o, fav: !1 }, p_body: n });
  return c || typeof s != `string` ? null : s;
}
async function Nr(e) {
  let t = e
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, ``);
  if (t.length !== 6) return null;
  let { data: n, error: r } = await T.rpc(`get_shared_replay`, { p_code: t }),
    i = Array.isArray(n) ? n[0] : null;
  return r || !i ? null : { meta: { ...i.meta, id: `shared-${t}`, fav: !1 }, data: await cr(fr(i.body)) };
}
async function Pr(e) {
  try {
    if (!(await C())) return [];
    let { data: t, error: n } = await T.rpc(`my_game_buys`, { p_field: e, p_limit: 50 });
    return n || !Array.isArray(t)
      ? []
      : t.map((e) => (Array.isArray(e.bought) ? e.bought : [])).filter((e) => e.length);
  } catch {
    return [];
  }
}
function Fr(e, t, n, r) {
  let i = e.s.fields?.length === 1 ? e.s.fields[0] : null;
  if (!i || e.s.winner !== t) return null;
  let a = e.s.players.map((e) => Number(/（Lv\.(\d+)）$/.exec(e.name)?.[1] ?? 0));
  return e.s.players.every((e) => e.idx === t || a[e.idx] >= r(i))
    ? {
        seed: e.s.seed,
        params: structuredClone(e.s.params),
        names: e.s.players.map((e) => e.name),
        rids: n,
        tiers: a,
        field: i,
        me: t,
      }
    : null;
}
var Ir = null;
function Lr(e) {
  if (!Ir) {
    Ir = new Map();
    for (let e of d())
      try {
        Ir.set(s(e).name, e);
      } catch {}
  }
  return Ir.get(e) ?? null;
}
var Rr = /^(.+?)を買った/;
function zr(e, t, n = 0, r = e.length) {
  let i = [];
  for (let a of e.slice(n, r)) {
    if (a.player !== t) continue;
    let e = Rr.exec(a.text),
      n = e && Lr(e[1]);
    n && i.push(n);
  }
  return i;
}
function Br(e, t = []) {
  let n = new Map(),
    r = 0;
  for (let t of e) for (let e of zr(t.log, t.who)) (n.set(e, (n.get(e) ?? 0) + t.weight), (r += t.weight));
  for (let e of t)
    for (let t of e.bought) typeof t == `string` && (n.set(t, (n.get(t) ?? 0) + e.weight), (r += e.weight));
  let i = {};
  if (r > 0) for (let [e, t] of n) i[e] = Math.min(2.5, (8 * t) / r);
  return {
    bias: i,
    fav: new Set(
      [...n.entries()]
        .sort((e, t) => t[1] - e[1])
        .slice(0, 3)
        .map(([e]) => e),
    ),
    buys: r,
  };
}
function Vr(e) {
  return JSON.stringify([
    e.round,
    e.curPos,
    e.market,
    e.players.map((e) => [e.hand, e.deck, e.discard, e.field.map((e) => [e.card, e.dmg]), e.dp, e.J]),
  ]);
}
function Hr(e, t) {
  let n = e.frames,
    r = n.map((e, t) => (e.t ? t : -1)).filter((e) => e >= 0),
    i = [];
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = r[a + 1] ?? n.length - 1,
      c = nr(n, e.log, o),
      l = c.cur.idx;
    if (!t.includes(l) || c.s.finished) continue;
    let u = nr(n, e.log, s),
      d = Qn(c),
      f = u.s.finished ? u.s.players.map((e) => +(e.idx === u.s.winner)) : Qn(u);
    if (!d || !f) continue;
    let p = d[l] - f[l];
    p < 0.03 ||
      i.push({ actor: l, round: c.s.round, key: Vr(c.s), prevBuys: zr(e.log, l, n[o].n, n[s].n), drop: p });
  }
  return i.sort((e, t) => t.drop - e.drop).slice(0, 3);
}
function Ur(e, t, n, r) {
  let i = $t[t]?.bias ?? {},
    a = e,
    o = a.fromState.bind(e);
  a.fromState = (e) => {
    let t = o(e);
    for (let e of n) {
      let n = t.ais[e];
      if (!n) continue;
      let a = { ...i };
      for (let [e, t] of Object.entries(r.profile.bias)) a[e] = (a[e] ?? 0) + t;
      ((n.biasOverride = a), (n.fav = r.profile.fav));
    }
    return t;
  };
  let s = e.takeTurn.bind(e);
  e.takeTurn = async (t) => {
    let n = r.focus.filter((e) => e.actor === t.cur.idx && e.round === t.s.round);
    if (!n.length) return s(t);
    let a = { budgetMs: e.budgetMs, rollouts: e.rollouts, horizon: e.horizon, bias: e.biasOverride };
    ((e.budgetMs = Math.max(a.budgetMs * 2, a.budgetMs + 800)),
      (e.rollouts = Math.max(a.rollouts * 2, a.rollouts + 2)),
      (e.horizon = a.horizon + 1));
    let o = n.find((e) => e.key === Vr(t.s));
    if (o) {
      let t = { ...(a.bias ?? i) };
      for (let e of o.prevBuys) t[e] = (t[e] ?? 0) - 2;
      e.biasOverride = t;
    }
    try {
      await s(t);
    } finally {
      ((e.budgetMs = a.budgetMs),
        (e.rollouts = a.rollouts),
        (e.horizon = a.horizon),
        (e.biasOverride = a.bias));
    }
  };
}
var Wr = (e) => e.replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
  Gr = [
    {
      f: `elec`,
      ja: `電気`,
      icon: `⚡`,
      theme: `電荷をためて、一気に使う`,
      rule: `電気の粒子は<b>力0</b>。<b>電荷1につき力+1</b>（カードごとの上限まで。放電だけ上限なし）。ためた力は1回攻撃するまで残り、力3以上なら計測。ターンの終わりに、余ったJを<b>電荷</b>にためられる。自分のターンに1回、電荷2ごとに+1Jにもできる。`,
      points: [
        `電荷を使う攻撃・放電で相手をこわす`,
        `【回路】の装置をつなぐほど強くなる`,
        `ファラデーケージは<b>【待ちぶせ】</b>：自分のターンに使うと、相手の次のターンの間に1回だけ守る`,
      ],
      cards: [`E42`, `E50`, `E46`],
    },
    {
      f: `mag`,
      ja: `磁気`,
      icon: `🧲`,
      theme: `N極・S極の並べ方と、相手の動きへの反応`,
      rule: `極は置いたら変わらない（電磁石だけ変えられる）。となりが<b>引き合えば力+1</b>、<b>反発すれば耐久+1</b>。3枚以上つながった列はさらに+1。引き合い・列で上がった力は<b>計測には数えない</b>。シールドはない。`,
      points: [
        `<b>【誘導】</b>：相手がカードを出す・攻撃する・研究するなどしたときに起こる効果`,
        `実験台のカードの<b>並びを入れかえる</b>・相手の極を変えるカード`,
        `磁石・電磁石は安くなり、常設の山でいつでも買える`,
      ],
      cards: [`E08`, `E09`, `E68`],
    },
    {
      f: `atom`,
      ja: `原子`,
      icon: `☢`,
      theme: `半減期：崩壊させるか、先に壊すか`,
      rule: `【半減期】の粒子が<b>崩壊すると持ち主に+1点</b>。壊して得る点に<b>上限がない</b>。`,
      points: [
        `<b>【半減期n】</b>は、カードごとにn回目の自分のターンに崩壊する`,
        `観測は崩壊を1ターン早め、連鎖反応はまとめて崩壊させる`,
        `<b>【放射線】</b>で毎ターン相手の粒子・装置すべてにダメージ。鉛の遮へい板で守る`,
      ],
      cards: [`A24`, `A19`, `A45`],
    },
    {
      f: `qnt`,
      ja: `量子論`,
      icon: `✨`,
      theme: `準位と光`,
      rule: `粒子のもとの力は0で、<b>力＝今の準位</b>。<b>1Jで1段励起</b>（1ターンに何回でも）。攻撃を受けて生き残ると1段上がる。自分のターンのはじめに<b>自然放出</b>で1段下がる（【準安定】は下がらない）。攻撃すると準位をすべて使う。`,
      points: [
        `準位を上げて<b>力3以上</b>にすると計測（+1点）`,
        `<b>【放出】</b>で準位を下げると、下げた段数だけ効果（J・ダメージ・カードを引くなど）`,
        `<b>誘導放出</b>で励起した粒子がいっせいに【放出】（連鎖）。消光・光の横取りで相手の準位を下げる`,
      ],
      cards: [`Q12`, `QX3`, `QN04`],
    },
    {
      f: `fluid`,
      ja: `流体`,
      icon: `💧`,
      theme: `流れを作って、出口で使う`,
      rule: `実験台は<b>左（上流）→右（下流）のパイプ</b>。出すときに置く場所を選ぶ。<b>圧力💧</b>はターンの終わりに1つ右へ流れ、右端から<b>出口</b>へ出て、右端のカードの【出口】の効果になる。右端のカードに【出口】がなければ、そこにたまった圧力は次の自分のターンのはじめに消える。1枚の圧力が<b>5以上で乱流</b>（半分（切り捨て）になり、ごみ詰まり1）。粒子の力＝もとの力＋圧力。`,
      points: [
        `<b>長いパイプ型</b>：ポンプ・水圧機でためて、水車で大きく点に`,
        `<b>噴射型</b>：ノズル・放水・ジェット噴射口ですぐ攻撃`,
        `<b>妨害型</b>：せき止め・渦・サイフォン・竜巻で相手の流れを止める`,
      ],
      cards: [`F01`, `F07`, `F08`],
    },
    {
      f: `wave`,
      ja: `波`,
      icon: `〰`,
      theme: `共鳴カウンターと打ち消し`,
      rule: `共鳴カウンターの上限は10で、自分のターンのはじめに1減る（減衰）。1ターンに4つまで（1枚につき力・耐久それぞれ2まで）、カウンター1つで自分のカードの<b>力+1（このターン）</b>か<b>耐久+1（次の相手のターンの終わりまで）</b>にできる。`,
      points: [
        `波カードを出すと<b>共鳴カウンター</b>が増える（次のターンにも残る・上限10・毎ターン1減る）`,
        `<b>【共鳴N】</b>はカウンターをN個使っておまけ`,
        `干渉・逆位相・ノイズキャンセラーで相手のカウンターを減らす`,
      ],
      cards: [`W06`, `W03`, `W15`],
    },
    {
      f: `mech`,
      ja: `力学`,
      icon: `⚙`,
      theme: `力を高めて、計測と破壊で点にする`,
      rule: `力5以上の粒子の計測は、1点ではなく<b>2点</b>。`,
      points: [
        `てこ・ばね・投石機で力を上げる`,
        `摩擦・ダンパーで相手の力を下げる。<b>【慣性】</b>の粒子は下がらない`,
        `非弾性衝突は確実に壊せるが<b>摩擦損失</b>（いらないカード）がたまる`,
      ],
      cards: [`M08`, `M03`, `M34`],
    },
    {
      f: `heat`,
      ja: `熱`,
      icon: `🔥`,
      theme: `エントロピーの押し付け合い`,
      rule: `エントロピーは<b>「削る」で外せない</b>（カードの効果でだけ消せる）。`,
      points: [
        `強いカードほどエントロピーがたまる`,
        `冷蔵庫・熱伝導・拡散で相手に押し付ける`,
        `相手のエントロピーが多いほど強くなる熱的死`,
      ],
      cards: [`H12`, `H37`, `H38`],
    },
    {
      f: `rel`,
      ja: `相対論・宇宙`,
      icon: `🌌`,
      theme: `予約：未来のターンに大きな効果`,
      rule: `1ターンに1回、<b>1J</b>で自分の予約を1ターン早められる（時計のボタン）。`,
      points: [
        `<b>【予約N】</b>の効果は、Nターンあとに起きる（そのぶん大きい）`,
        `ワームホールで今すぐ、パルサーは予約が起きるたび+1J`,
        `重い天体（ブラックホール・中性子星）で戦う。等価原理なら予約を0Jで早められる`,
      ],
      cards: [`R01`, `R38`, `R12`],
    },
  ],
  Kr = [
    [
      `🗺`,
      `8つの分野`,
      `電磁気が<b>電気</b>と<b>磁気</b>に分かれ、8分野に。分野ごとに<b>テーマ</b>と<b>特別ルール</b>がちがいます。`,
    ],
    [
      `★`,
      `大発見は96種`,
      `各分野12種。<b>同じ分野・同じ種類の2枚</b>から生まれます。キラキラのカードに、材料も書いてあります。`,
    ],
    [
      `◆`,
      `「発見」が生まれる`,
      `テーマでない組み合わせからも、名前と絵のついた<b>発見</b>（銀の枠）が生まれます。`,
    ],
    [
      `🎓`,
      `分野ごとのチュートリアル`,
      `はじめて選んだ分野では、その分野の遊び方を<b>実際に操作しながら</b>学べます。`,
    ],
    [
      `🧑‍🔬`,
      `分野の研究者`,
      `一人で練習するときの相手は、その分野の研究者。<b>その分野らしい戦い方</b>をします。`,
    ],
    [`🃏`, `デッキを見る`, `自分のデッキ全体・残りの山札・相手のデッキを、いつでも確かめられます。`],
    [`🏅`, `実績`, `実績が63個に。いろいろな遊び方で取れます。`],
    [`🎯`, `勝つための点を選べる`, `練習でもオンラインでも、勝つための点（ふつうは24点）を変えられます。`],
    [
      `🛒`,
      `研究市場と闇市`,
      `研究市場は<b>7枚</b>に。分野のカードは全部使います。<b>闇市</b>では、分野のカードが<b>2倍の値段</b>でいつでも何枚でも買えます（値段は紫）。`,
    ],
    [
      `📦`,
      `常設の山と最初のデッキ`,
      `分野ごとの<b>常設カード</b>が常設の山に並び、いつでも買えます。最初のデッキ（10枚）は、設定の「デッキ」で<b>自分で作ります</b>。`,
    ],
    [
      `🔬`,
      `研究のカードは山札へ`,
      `研究で作った発見・大発見は、手札ではなく<b>山札</b>のどこかに入ります。力・耐久は材料2枚の<b>大きいほう</b>。`,
    ],
    [
      `🗑`,
      `捨てる効果は必ず捨てる`,
      `「手札を1枚捨てる」効果は、必ず捨てます（捨てる手札がなければ、その効果は起こりません）。`,
    ],
  ];
function qr(e) {
  return `<div class="rf-cards">${e.map((e) => r(e, {})).join(``)}</div>`;
}
function Jr() {
  let e = Gr.map(
      (e) =>
        `<button class="rf-chip" style="--fc:var(--f-${e.f})" data-a="rjump" data-v="rf-${e.f}">${e.icon} ${Wr(e.ja)}</button>`,
    ).join(``),
    t = Kr.map(
      ([e, t, n]) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`,
    ).join(``),
    n = Gr.map((e) => {
      let t = Xn(e.f);
      return `<section class="rf-field" id="rf-${e.f}" style="--fc:var(--f-${e.f})">
      <div class="rf-fhead"><span class="rf-ficon">${e.icon}</span><div><h3>${Wr(e.ja)}</h3><p class="rf-theme">${Wr(e.theme)}</p></div></div>
      ${e.rule ? `<div class="rf-rule"><b>特別ルール</b>　${e.rule}</div>` : `<div class="rf-rule soft">特別ルールはなし。カードのしくみで勝負します。</div>`}
      <ul>${e.points.map((e) => `<li>${e}</li>`).join(``)}</ul>
      ${qr(e.cards)}
      <div class="rf-res"><span class="rface sm">${t.face}</span><span>この分野の研究者：<b>${Wr(t.name)}</b>（${Wr(t.years)}）</span></div>
    </section>`;
    }).join(``),
    i = o(`M01`, `M03`);
  return `<div class="page reform">
    <header class="rf-hero"><div class="rf-kicker">フィジクス・ラボ　2026年12月</div><h1>大改革</h1>
      <p class="rf-lead">8つの分野・96の大発見・分野ごとの新しい戦い方。<br>遊び方が大きく変わりました。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button><button class="btn sub" data-a="guide" data-v="0">📘 遊び方を読む</button></div>
      <div class="rf-herocards">${[`E50`, `D01`, `R12`].map((e) => r(e, {})).join(``)}</div></header>

    <section class="rf-sec"><h2>何が変わった？</h2><div class="rf-tiles">${t}</div></section>

    <section class="rf-sec"><h2>研究のしくみ</h2>
      <p>研究で組み合わせられるのは、<b>同じ分野・同じ種類の2枚</b>だけになりました（粒子＋粒子、装置＋装置、実験＋実験、エネルギー源＋エネルギー源）。電池・観察など共通のカードは使えません。</p>
      <div class="rf-eq">${r(`M01`, {})}<span>＋</span>${r(`M02`, {})}<span>→</span>${r(`D01`, {})}</div>
      <p class="small center">研究テーマの組み合わせなら<b>★大発見</b>（+2点）。発見と同じ効果に、大発見だけの<b>★特別な効果</b>が加わります。テーマの棚には材料が<b>2枚ずつ</b>並ぶので、片方を買い占められても作れます（じゃまするなら2枚とも買う必要があります）。</p>
      <div class="rf-eq">${r(`M01`, {})}<span>＋</span>${r(`M03`, {})}<span>→</span>${r(i, {})}</div>
      <p class="small center">それ以外は<b>◆発見</b>（+1点）。材料2枚の効果を<b>両方とも</b>もち、耐久は2枚の合計。2枚を別々にもつより強くなります。</p>
      <p class="small">「惜しい！」のヒントはなくなりました。研究テーマで作った大発見は図鑑にのり、作り方もわかります。</p></section>

    <section class="rf-sec"><h2>8つの分野</h2><div class="rf-nav">${e}</div>${n}</section>

    <section class="rf-sec"><h2>いらないカード</h2>
      <p>分野によって、使えない<b>いらないカード</b>がデッキに入ることがあります。2Jの「削る」でデッキから外せます。熱の<b>エントロピー</b>だけは削れません。</p>
      ${qr([`JM`, `JE`, `JA`, `JR`])}</section>

    <section class="rf-sec"><h2>そのほかの変更</h2><ul class="rf-list">
      <li><b>観察</b>（5J・1人1枚まで）：手札を1枚捨てて、山札か捨て札から好きなカードを1枚手札に加える。<b>共同研究</b>：1枚引き、このターンの研究が1J安くなる。最初のデッキは自分で作る（10枚）。</li>
      <li><b>論文</b>：点に足す「自分の大発見の数」は<b>2まで</b>、論文の点は<b>1人7点まで</b>。</li>
      <li><b>コイン</b>は量子の分野だけ。1回投げて表か裏か。</li>
      <li>効果でカードを選ぶ場面では、いつも<b>カードを見ながら</b>選べます。オンラインでは、相手が選んでいる間は自分の持ち時間が減りません。</li>
      <li>コンピューターはLv.1から鍛え直しです。新しいレベルができたら、アプリのお知らせで知らせます。</li></ul></section>

    <section class="rf-sec"><h2>なくなったもの</h2><ul class="rf-list">
      <li>ミックス（複数の分野をまぜる対戦）と、分野をまたぐ大発見</li><li>クイズ</li><li>「惜しい！」のヒント</li><li>「世界で初めての発見」の記録</li>
      <li>物理学の旅・詰めパズルは、メニューから外しました（新しいルールに合わせて作り直すまでお休み）</li></ul>
      <p class="small">新しいルールに合わせて、<b>図鑑の記録</b>と<b>途中の対戦</b>は消えています。オンライン対戦は、新しい版どうしでだけ遊べます。</p></section>

    <div class="rf-end"><button class="btn gold" data-a="goto" data-v="home">ホームへ</button></div>
  </div>`;
}
var Yr = `pl-dex2`;
try {
  localStorage.removeItem(`pl-dex`);
} catch {}
function Xr() {
  try {
    let e = JSON.parse(localStorage.getItem(Yr) ?? `null`);
    if (e && e.disc && e.merge) return Zr({ games: 0, wins: 0, ...e });
  } catch {}
  return { disc: {}, merge: {}, games: 0, wins: 0 };
}
function Zr(e) {
  let t = new Set(a);
  for (let n of Object.keys(e.disc)) {
    if (!t.has(n)) {
      delete e.disc[n];
      continue;
    }
    let [r, i] = s(n).parents ?? [];
    r && i && ((e.disc[n].a = r), (e.disc[n].b = i));
  }
  if (e.hints)
    for (let n of Object.keys(e.hints)) {
      if (!t.has(n)) {
        delete e.hints[n];
        continue;
      }
      let r = s(n).parents ?? [];
      ((e.hints[n] = e.hints[n].filter((e) => r.includes(e))), e.hints[n].length || delete e.hints[n]);
    }
  return e;
}
function Qr(e) {
  try {
    localStorage.setItem(Yr, JSON.stringify(e));
  } catch {}
}
var $r = () => new Date().toISOString().slice(0, 10);
function ei(e, t, n) {
  let r = Xr(),
    i = n.startsWith(`D`),
    a = i ? r.disc : r.merge,
    o = i ? n : S(e, t),
    s = !a[o];
  return (
    (a[o] = s ? { id: n, a: e, b: t, date: $r(), count: 1 } : { ...a[o], count: a[o].count + 1 }),
    Qr(r),
    s
  );
}
function ni(e, t) {
  let n = Xr();
  ((n.games += 1),
    e && (n.wins += 1),
    t === `cpu`
      ? ((n.cpuGames = (n.cpuGames ?? 0) + 1), e && (n.cpuWins = (n.cpuWins ?? 0) + 1))
      : ((n.onGames = (n.onGames ?? 0) + 1), e && (n.onWins = (n.onWins ?? 0) + 1)),
    Qr(n));
}
function ri(e) {
  return `${s(e.a).name} ＋ ${s(e.b).name}`;
}
var ii = [
    [`mech`, `力学`, `力学の使い手`],
    [`heat`, `熱`, `熱の使い手`],
    [`elec`, `電気`, `電気の使い手`],
    [`mag`, `磁気`, `磁気の使い手`],
    [`wave`, `波`, `波の使い手`],
    [`atom`, `原子`, `原子の使い手`],
    [`rel`, `相対論・宇宙`, `宇宙の使い手`],
    [`qnt`, `量子`, `量子の使い手`],
    [`fluid`, `流体`, `流体の使い手`],
  ],
  ai = {
    elec: { re: /放電！/, n: 3, name: `雷を落とす`, title: `雷使い`, what: `電荷を放電する` },
    mag: { re: /【誘導】/, n: 8, name: `誘導の名手`, title: `誘導の名手`, what: `【誘導】を起こす` },
    atom: { re: /【連鎖】/, n: 5, name: `連鎖反応`, title: `連鎖の支配者`, what: `【連鎖】を起こす` },
    qnt: { re: /段【放出】した/, n: 8, name: `光の達人`, title: `光の使い手`, what: `【放出】する` },
    wave: { re: /共鳴！/, n: 8, name: `大合奏`, title: `共鳴の指揮者`, what: `【共鳴】を起こす` },
    mech: {
      re: /力学のルール/,
      n: 3,
      name: `怪力の計測`,
      title: `力自慢`,
      what: `力5以上の粒子を計測する（+2点）`,
    },
    fluid: { re: /^出口：/, n: 5, name: `大放水`, title: `水の匠`, what: `出口から圧力を出す` },
    heat: {
      re: /移した/,
      n: 5,
      name: `熱の押し売り`,
      title: `熱の押し売り`,
      what: `エントロピーを相手に移す`,
    },
    rel: {
      re: /予約】が起きた|今すぐ起こした/,
      n: 4,
      name: `時の旅人`,
      title: `時の旅人`,
      what: `【予約】の効果を起こす`,
    },
  },
  oi = [
    [`newton`, `ニュートン`],
    [`boltzmann`, `ボルツマン`],
    [`franklin`, `フランクリン`],
    [`faraday`, `ファラデー`],
    [`young`, `ヤング`],
    [`curie`, `キュリー`],
    [`einstein`, `アインシュタイン`],
    [`schrodinger`, `シュレーディンガー`],
    [`bernoulli`, `ベルヌーイ`],
  ];
function si(e) {
  return a.filter((t) => s(t).field.split(`+`)[0] === e);
}
var ci = [
    { id: `first_win`, name: `はじめての勝利`, title: `新人研究者`, how: `対戦で1回勝つ`, group: `勝利` },
    ...[
      [3, `助手を超えた`, `一人前の研究者`],
      [5, `主任に勝つ`, `主任研究員`],
      [7, `教授に勝つ`, `教授`],
      [9, `ノーベル賞級に勝つ`, `ノーベル賞候補`],
      [10, `伝説に勝つ`, `伝説の物理学者`],
    ].map(([e, t, n]) => ({
      id: `win_t${e}`,
      name: t,
      title: n,
      how: `Lv.${e}以上のコンピューターに勝つ（一人で練習）`,
      group: `勝利`,
    })),
    ...oi.map(([e, t]) => ({
      id: `rival_${e}`,
      name: `${t}に勝つ`,
      title: `${t}のライバル`,
      how: `研究者「${t}」のコンピューターに勝つ`,
      group: `勝利`,
    })),
    {
      id: `rival_all`,
      name: `8人の巨人`,
      title: `巨人の肩の上`,
      how: `8人の研究者すべてに勝つ`,
      group: `勝利`,
      reward: `カードの裏面「巨人の肩」`,
    },
    ...ii.map(([e, t, n]) => ({
      id: `field_${e}`,
      name: `${t}で勝つ`,
      title: n,
      how: `「${t}」の対戦で勝つ`,
      group: `分野`,
      reward: `盤面の背景「${t}」`,
    })),
    {
      id: `all_fields`,
      name: `9分野制覇`,
      title: `万能の物理学者`,
      how: `9分野すべての対戦で1回ずつ勝つ`,
      group: `分野`,
      reward: `盤面の背景「宇宙の果て」`,
    },
    ...ii.map(([e, t]) => ({
      id: `feat_${e}`,
      name: ai[e].name,
      title: ai[e].title,
      how: `「${t}」の1回の対戦で、${ai[e].what}ことを${ai[e].n}回以上`,
      group: `戦い方`,
    })),
    {
      id: `ftut_all`,
      name: `9分野の入門`,
      title: `よく学ぶ研究者`,
      how: `9分野すべてのチュートリアルを最後までやる`,
      group: `戦い方`,
    },
    ...[
      [1, `はじめての大発見`, `発見者`],
      [10, `大発見10種`, `探究者`],
      [30, `大発見30種`, `博識`],
      [60, `大発見60種`, `大博士`],
      [a.length, `図鑑の完成`, `すべてを知る者`],
    ].map(([e, t, n]) => ({
      id: `disc_${e}`,
      name: t,
      title: n,
      how: `図鑑に大発見を${e}種のせる`,
      group: `図鑑`,
      reward: e === a.length ? `カードの縁を金色にできる` : e === 30 ? `カードの裏面「星空」` : void 0,
    })),
    ...ii.map(([e, t]) => ({
      id: `fdisc_${e}`,
      name: `${t}の大発見をすべて`,
      title: `${t}の大家`,
      how: `「${t}」の大発見12種をすべて図鑑にのせる`,
      group: `図鑑`,
      reward: `カードの裏面「${t}」`,
    })),
    ...[
      [10, `発見10種`, `ひらめきの人`],
      [50, `発見50種`, `組み合わせマニア`],
      [150, `発見150種`, `発見の収集家`],
      [300, `発見300種`, `発見の博物館`],
    ].map(([e, t, n]) => ({
      id: `find_${e}`,
      name: t,
      title: n,
      how: `「発見」（大発見でない組み合わせ）を${e}種類作る`,
      group: `図鑑`,
    })),
    {
      id: `theme_1`,
      name: `テーマ一番乗り`,
      title: `一番乗り`,
      how: `研究テーマを最初に作る`,
      group: `研究`,
    },
    {
      id: `theme_2`,
      name: `先駆者`,
      title: `先駆者`,
      how: `1回の対戦で研究テーマを2つ最初に作る`,
      group: `研究`,
    },
    {
      id: `theme_3`,
      name: `研究室の星`,
      title: `研究室の星`,
      how: `1回の対戦で研究テーマを3つ最初に作る`,
      group: `研究`,
    },
    { id: `big_win`, name: `圧勝`, title: `圧倒的な研究者`, how: `30点以上で勝つ`, group: `記録` },
    { id: `fast_win`, name: `スピード研究`, title: `速攻の研究者`, how: `10周以内に勝つ`, group: `記録` },
    {
      id: `destroy_5`,
      name: `実験台クラッシャー`,
      title: `実験台クラッシャー`,
      how: `1回の対戦で相手のカードを5回破壊する`,
      group: `記録`,
    },
    { id: `four_win`, name: `4人の中の1番`, title: `研究室の主`, how: `4人の対戦で勝つ`, group: `記録` },
    {
      id: `online_win`,
      name: `世界の研究者`,
      title: `世界の研究者`,
      how: `オンライン対戦で勝つ`,
      group: `記録`,
      reward: `カードの裏面「世界」`,
    },
    { id: `streak_3`, name: `3連勝`, title: `波に乗る研究者`, how: `3回続けて勝つ`, group: `記録` },
    { id: `streak_5`, name: `5連勝`, title: `止まらない研究者`, how: `5回続けて勝つ`, group: `記録` },
    {
      id: `games_10`,
      name: `常連`,
      title: `常連の研究者`,
      how: `対戦を10回する`,
      group: `記録`,
      reward: `カードの裏面「銀」`,
    },
    { id: `games_50`, name: `ベテラン`, title: `ベテラン研究者`, how: `対戦を50回する`, group: `記録` },
    { id: `games_100`, name: `研究ひとすじ`, title: `研究ひとすじ`, how: `対戦を100回する`, group: `記録` },
  ],
  li = [
    { id: `std`, name: `ふつう`, need: null },
    ...ii.map(([e, t]) => ({ id: e, name: t, need: `field_${e}` })),
    { id: `cosmos`, name: `宇宙の果て`, need: `all_fields` },
  ],
  ui = [
    { id: `std`, name: `ふつう`, need: null },
    { id: `silver`, name: `銀`, need: `games_10` },
    { id: `stars`, name: `星空`, need: `disc_30` },
    { id: `world`, name: `世界`, need: `online_win` },
    { id: `giants`, name: `巨人の肩`, need: `rival_all` },
    ...ii.map(([e, t]) => ({ id: e, name: t, need: `fdisc_${e}` })),
  ],
  di = `pl-ach`;
function fi() {
  let e = { got: {}, title: null, gold: !1, fieldsWon: [], rivals: [], streak: 0, board: `std`, back: `std` };
  try {
    let t = JSON.parse(localStorage.getItem(di) ?? `null`);
    if (t && t.got) return { ...e, ...t };
  } catch {}
  return e;
}
function pi(e) {
  try {
    localStorage.setItem(di, JSON.stringify(e));
  } catch {}
}
function mi(e) {
  let t = fi();
  ((t.title = e), pi(t));
}
function hi(e) {
  let t = fi();
  ((t.gold = e), pi(t));
}
function gi() {
  let e = fi(),
    t = ci.find((t) => t.id === e.title);
  return t && e.got[t.id] ? t.title : null;
}
function _i(e, t = fi()) {
  return !e.need || !!t.got[e.need];
}
function vi(e) {
  let t = fi(),
    n = li.find((t) => t.id === e);
  n && _i(n, t) && ((t.board = e), pi(t));
}
function yi(e) {
  let t = fi(),
    n = ui.find((t) => t.id === e);
  n && _i(n, t) && ((t.back = e), pi(t));
}
function bi() {
  let e = fi(),
    t = document.body.classList;
  for (let e of [...t])
    (e.startsWith(`board-`) || e.startsWith(`back-`) || e.startsWith(`cos-`)) && t.remove(e);
  let n = li.find((t) => t.id === e.board),
    r = ui.find((t) => t.id === e.back);
  (n && n.id !== `std` && _i(n, e) && t.add(`board-${n.id}`, `cos-board`),
    r && r.id !== `std` && _i(r, e) && t.add(`back-${r.id}`, `cos-back`));
}
function xi(e) {
  let t = Xr(),
    n = a.filter((e) => t.disc[e]).length;
  for (let t of [1, 10, 30, 60, a.length]) n >= t && e(`disc_${t}`);
  for (let [n] of ii) {
    let r = si(n);
    r.length && r.every((e) => t.disc[e]) && e(`fdisc_${n}`);
  }
  let r = Object.keys(t.merge).length;
  for (let t of [10, 50, 150, 300]) r >= t && e(`find_${t}`);
  (t.games >= 10 && e(`games_10`), t.games >= 50 && e(`games_50`), t.games >= 100 && e(`games_100`));
  try {
    ii.every(([e]) => localStorage.getItem(`pl-ftut-${e}`) === `1`) && e(`ftut_all`);
  } catch {}
}
function Si(e) {
  let t = fi(),
    n = [],
    r = new Date().toISOString().slice(0, 10),
    i = (e) => {
      if (!t.got[e]) {
        t.got[e] = r;
        let i = ci.find((t) => t.id === e);
        i && n.push(i);
      }
    };
  if (e) {
    if (
      (e.themes >= 1 && i(`theme_1`),
      e.themes >= 2 && i(`theme_2`),
      e.themes >= 3 && i(`theme_3`),
      e.destroys >= 5 && i(`destroy_5`),
      e.fields.length === 1 && ai[e.fields[0]] && e.myLog)
    ) {
      let t = ai[e.fields[0]];
      e.myLog.filter((e) => t.re.test(e)).length >= t.n && i(`feat_${e.fields[0]}`);
    }
    if (((t.streak = e.win ? t.streak + 1 : 0), e.win)) {
      if ((i(`first_win`), t.streak >= 3 && i(`streak_3`), t.streak >= 5 && i(`streak_5`), e.tier !== null))
        for (let t of [3, 5, 7, 9, 10]) e.tier >= t && i(`win_t${t}`);
      (e.fields.length === 1 &&
        (i(`field_${e.fields[0]}`), t.fieldsWon.includes(e.fields[0]) || t.fieldsWon.push(e.fields[0])),
        ii.every(([e]) => t.fieldsWon.includes(e)) && i(`all_fields`));
      for (let n of e.rivals ?? [])
        oi.some(([e]) => e === n) && (i(`rival_${n}`), t.rivals.includes(n) || t.rivals.push(n));
      (oi.every(([e]) => t.rivals.includes(e)) && i(`rival_all`),
        e.myDp >= 30 && i(`big_win`),
        e.rounds <= 10 && i(`fast_win`),
        e.players >= 4 && i(`four_win`),
        e.online && i(`online_win`));
    }
  }
  return (xi(i), pi(t), n);
}
var Bi = {
    newton: {
      fav: [`M01`, `M03`, `M11`, `M06`, `M19`, `M23`, `M24`],
      sig: `M24`,
    },
    boltzmann: {
      fav: [`H15`, `H18`, `H21`, `H10`, `H23`, `H02`],
      sig: `H15`,
    },
    faraday: {
      fav: [`E26`, `E10`, `E16`, `E09`, `E02`, `E18`],
      sig: `E26`,
    },
    young: {
      fav: [`W01`, `W04`, `W15`, `W16`, `W17`, `W12`, `W14`],
      sig: `W01`,
    },
    curie: {
      fav: [`A01`, `A23`, `A24`, `A05`, `A17`, `A11`, `A33`],
      sig: `A23`,
    },
    einstein: {
      fav: [`R06`, `R01`, `R04`, `R05`, `R11`, `R28`, `R21`],
      sig: `R06`,
    },
    bernoulli: { fav: [`F01`, `F03`, `F07`, `F04`, `F08`, `F23`, `F19`], sig: `F07` },
    schrodinger: {
      fav: [`Q12`, `QN02`, `QN03`, `QN04`, `QX3`, `QX2`, `QD1`],
      sig: `QN04`,
    },
  },
  Vi = [
    ...Jn.map((e) => ({
      id: e.id,
      name: e.name,
      full: `${e.full}（${e.years.replace(`–`, `–`)}）`,
      face: e.face,
      field: e.field,
      style: e.style,
      ...Bi[e.id],
    })),
  ];
function Z(e) {
  return Vi.find((t) => t.id === e);
}
var Hi = [
    {
      id: `2026-12-18-shelf`,
      date: `2026-12-18`,
      title: `研究テーマの材料の棚：値引きをなくし、棚が並んだ周は1種類1枚までにしました`,
      items: [
        `棚の材料を最初に買った人の−1Jの値引きをなくしました。棚の材料は、ふつうの値段で買えます。`,
        `棚に材料が並んだ周（4周目）は、同じ材料を1人1枚までしか棚から買えません。だれか1人が買い占めることはできなくなりました。`,
        `次の周からは、棚に残った材料を何枚でも買えます。研究市場に出てくる材料には、この制限はありません。`,
      ],
    },
    {
      id: `2026-12-18-text-fix`,
      date: `2026-12-18`,
      title: `遊び方とカードの説明を、実際の動きに合わせました`,
      items: [
        `遊び方・練習対戦・実績の文を、今の9分野に合わせました（流体を足しました）。図鑑で流体の分野名が「fluid」と出ていたのも直しました。`,
        `原子核：【半減期】の粒子として、短命な原子核も数えるようになりました。`,
        `説明を実際の動きに合わせたカード：スネルの法則、中性子星、ロケット、スイングバイ、運動方程式、斜面、回折、α粒子、中性子線源。`,
        `遊び方の「削る」の説明を直しました（削れるのは、いらないカードだけです）。`,
      ],
    },
    {
      id: `2026-12-12-10550353`,
      date: `2026-12-12`,
      title: `電気のCPUに新しいレベル「Lv.8」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.7に、400試合で58.5%勝ちました。`,
        `電気の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-11-78499173`,
      date: `2026-12-11`,
      title: `熱のCPUに新しいレベル「Lv.8」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.7に、400試合で58.0%勝ちました。`,
        `熱の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-11-surrender-friends`,
      date: `2026-12-11`,
      title: `降参・友達・5勝先取などを追加しました`,
      items: [
        `【降参】対戦中、右上の×から「🏳 降参する」を選べます。降参するとその対戦はあなたの負け（最下位）になり、結果の画面に進みます。3〜4人の対戦では、ほかの人はあなたをぬいて続けます。先取戦では、その1戦だけ負けになります。`,
        `【友達】メニューの「友達」から、ユーザー名で友達申請ができます（相手が承認すると友達）。部屋を作るとき「友達を招待して作る」を選ぶと、選んだ友達のメニューに部屋が出て、合言葉を打たずに入れます。友達申請が届くと、メニューの「友達」に赤い印が付きます。`,
        `【5勝先取】一人で練習・オンライン対戦の両方に「5勝先取」（3〜4人なら全9戦）を足しました。`,
        `【手札】エントロピー・ごみ詰まりなどは、同じものを1枚にまとめて「×枚数」で表示します。`,
        `【図鑑】対戦の記録に、CPU戦とオンライン戦の内訳を出しました（これからの対戦から数えます）。`,
        `【リプレイ】見どころの番しか残らないことがあった不具合と、リプレイを見たあとに対戦を始めると画面が混ざる不具合を直しました。`,
        `【メニュー】タイトル画面のカードを、各分野の大発見1枚ずつ（9枚）にしました。`,
        `【カード】竜巻：値段5、効果は「相手の実験台の並びを左右逆にする」だけ。大発見「台風」：相手の圧力を失わせる効果をなくした。気体分子：破壊されたとき+2J。超流動ヘリウム：エントロピーを2枚廃棄。竜巻・貯水タンク・ジェット噴射口などを材料にした発見の文を、今のカードの効果に合わせて直しました。`,
      ],
    },
    {
      id: `2026-12-11-haste-scrap`,
      date: `2026-12-11`,
      title: `【速攻】のカードは、出したターンに片づけられなくなりました`,
      items: [
        `すべての分野で、【速攻】のカードは、実験台に出したそのターンには「片づける（捨て札へ）」ができません。次のターンからは、これまでどおり片づけられます。`,
      ],
    },
    {
      id: `2026-12-11-qnt-emit-fix`,
      date: `2026-12-11`,
      title: `量子論のCPUが止まってしまう不具合を直しました`,
      items: [
        `【不具合】法則「選択則」（1回の【放出】は1段まで）が出ているとき、CPUが準位4以上の粒子をまとめて【放出】しようとして、対戦が止まることがありました。`,
        `【直したこと】選択則のときは、CPUがまとめて【放出】しないようにしました。カードの強さ・ルールは変わりません。`,
      ],
    },
    {
      id: `2026-12-11-card-fix-fluid-heat`,
      date: `2026-12-11`,
      title: `流体と熱のカード・乱流のルールを変えました`,
      items: [
        `【乱流】実験台のどれか1枚の圧力が5以上（ナビエ＝ストークス方程式のときは4以上）になると乱流：そのカードの圧力は0になり、実験台のカードすべての耐久が1減り、ごみ詰まりが1枚入ります。`,
        `【貯水タンク】値段5。自分の実験台にあれば、自分の実験台のカードは圧力6まで乱流になりません。`,
        `【竜巻】相手の実験台のカードの並び順を左右逆にして、相手の粒子・装置すべてに2ダメージ（圧力を失わせる効果はなくなりました）。`,
        `【ジェット噴射口】出た圧力1につき1ダメージになりました。流体のカード（粒子・装置）の耐久はすべて1上がりました。`,
        `【太陽光】+4Jになりました。【エントロピーの廃棄】廃棄する効果はすべて、捨て札にないときは山札からも廃棄できます（捨て札が先）。`,
        `【対象を選ぶ画面】どの効果のためにカードを選ぶのか（圧力+3、2段励起、せき止めるなど）を、すべての場面で表示するようにしました。`,
      ],
    },
    {
      id: `2026-12-11-chem-closed2`,
      date: `2026-12-11`,
      title: `ケミストリー・ラボはまたお休みします`,
      items: [
        `ケミストリー・ラボは、もう少し作りこむため、しばらく入れなくしました。できあがったら、お知らせします。`,
        `フィジクス・ラボの遊び方・記録は変わりません。`,
      ],
    },
    {
      id: `2026-12-11-cpu-online-fix`,
      date: `2026-12-11`,
      title: `通信対戦のCPUが、Jが足りない操作をしてしまう不具合を直しました`,
      items: [
        `【不具合】通信対戦に入れたCPUが、量子論で粒子を励起したあと、使えるJをまちがえて数え、「エネルギーが足りない」「励起できない」となって買い物や励起ができないことがありました。`,
        `【直したこと】CPUが1つ操作するごとに、その結果が届くのを待ってから次を決めるようにしました（電気で電荷をJに変えるときも同じです）。カードの強さやルールは変わりません。`,
      ],
    },
    {
      id: `2026-12-11-chem-v2`,
      date: `2026-12-11`,
      title: `ケミストリー・ラボが新しいルールで再開しました（試作版）`,
      items: [
        `ケミストリー・ラボを、自分で組んだデッキで戦う1対1のカードゲームに作り直しました。まずは無機分野だけの試作版です。`,
        `メニューのいちばん下の「⚗ ケミストリー・ラボへ」から入れます。ケミストリー・ラボの「お知らせ」に、遊び方のまとめがあります。`,
        `フィジクス・ラボの遊び方・記録は変わりません。`,
      ],
    },
    {
      id: `2026-12-11-chem-closed`,
      date: `2026-12-11`,
      title: `ケミストリー・ラボはしばらくお休みです`,
      items: [
        `ケミストリー・ラボは、遊び方を根本から作り直すため、しばらく入れなくなりました。できあがったら、お知らせします。`,
      ],
    },
    {
      id: `2026-12-10-hand`,
      date: `2026-12-10`,
      title: `相手の手札は見えなくなりました`,
      items: [`【対戦】相手の手札の中身は見えないようにもどしました（枚数とJは今までどおり見えます）。`],
    },
    {
      id: `2026-12-10-lab`,
      date: `2026-12-10`,
      title: `アプリの名前が「ラボ」になりました`,
      items: [
        `アプリの名前が「ラボ」になり、<b>フィジクス・ラボ</b>と<b>ケミストリー・ラボ</b>の2つのゲームが入りました。2つは別々のゲームで、カード・記録・実績もそれぞれ別です。フィジクス・ラボの記録は今までどおりです。`,
        `メニューのいちばん下の「⚗ ケミストリー・ラボへ」で切りかえられます。ケミストリー・ラボは準備中で、できたものから順に使えるようにしていきます（くわしくはケミストリー・ラボのお知らせで）。`,
      ],
    },
    {
      id: `2026-12-10-cards4`,
      date: `2026-12-10`,
      title: `熱の粒子などの調整`,
      items: [
        `【熱】液体窒素は力2・耐久2、とけた鉄は耐久2、超流動ヘリウムは耐久4（力が低いわりに耐久が高かったため）。マグマの【毎ターン】は、自分の捨て札にエントロピーを2枚（出したときは5枚のまま）。`,
        `【原子】鉛の遮へい板は耐久3。`,
      ],
    },
    {
      id: `2026-12-10-cards3`,
      date: `2026-12-10`,
      title: `カードの調整（熱の粒子・原子・量子論ほか）`,
      items: [
        `【熱】粒子が少なく値段がかたよっていたので、魔法瓶・温度計をやめて、新しい粒子<b>とけた鉄</b>（6J・力3・耐久3：出したとき相手の粒子・装置1つに2ダメージ、エントロピー1）と<b>超流動ヘリウム</b>（8J・力2・耐久6：毎ターン、カード1枚と、自分の捨て札のエントロピー1枚を廃棄）を足しました。液体窒素は値段4・耐久5。水蒸気は力1・耐久2。`,
        `【熱】大発見「デュワー瓶」の材料は、魔法瓶のかわりに冷蔵庫になりました（断熱材＋冷蔵庫）。`,
        `【原子】制御棒：相手の【半減期】の粒子は【崩壊】の効果を起こさない（値段5・耐久3）。鉛の遮へい板は値段5・耐久4。中性子は力1・耐久2。`,
        `【量子論】リュードベリ原子は自然放出しなくなりました（準位4まで上げて、4段【放出】をねらえます）。`,
        `【電気】イオンは値段5。【磁気】砂鉄は値段3。【相対論・宇宙】流れ星は値段5。`,
      ],
    },
    {
      id: `2026-12-10-fluid2`,
      date: `2026-12-10`,
      title: `流体のルールとカードの調整・リプレイを消せるように`,
      items: [
        `【流体のルール】右端のカードに【出口】がなければ、そこにたまった圧力は次の自分のターンのはじめに消えます。乱流になると、圧力は半分（切り捨て）になります。`,
        `【流体のカード】粒子のもとの力はすべて0（大発見の粒子も。圧力で強くなる）。粒子・装置の耐久をすべて+1しました。発電タービンは出た圧力1につき+2J。`,
        `【波】津波の力を3にしました。`,
        `【共通】学会発表は4周目から買えます。`,
        `【最初のデッキ】手押しポンプ・量子ドットは最初のデッキに入れられなくなりました。決まったデッキは、ほかの分野と同じ形（電池5・観察・ノート・常設カード2種・共同研究）。CPUの学習が進むと、いちばん勝てるデッキに変わります。流体・量子論の最初のデッキが保存できなかったのも、これで直りました。`,
        `【リプレイ】対戦の記録の一覧に🗑を足しました。押すと、その記録を消せます（ログインしていれば、ほかの端末からも消えます）。`,
      ],
    },
    {
      id: `2026-12-10-mag`,
      date: `2026-12-10`,
      title: `磁気のカードの調整`,
      items: [
        `【磁気】粒子8枚の力と耐久、装置8枚の耐久を1ずつ下げました（力は0まで。耐久1のカード（方位磁針・粒子加速器）はそのまま）。となりと引き合うと力+1、反発すると耐久+1になるので、並べ方がいっそう大事になります。`,
      ],
    },
    {
      id: `2026-12-10-fluid`,
      date: `2026-12-10`,
      title: `新しい分野「流体」`,
      items: [
        `9つ目の分野「💧流体」ができました。テーマは「流れを作って、出口で使う」。実験台を左（上流）から右（下流）へのパイプとみなし、カードを出すときに置く場所を選びます。`,
        `カードは圧力💧をためられ、ターンの終わりに1つ右へ流れます。右端から出た圧力は出口へ行き、右端のカードの【出口】の効果（水車＝点、ジェット噴射口＝攻撃、発電タービン＝J）になります。1枚の圧力が5以上になると乱流：半分を失い、いらないカード「ごみ詰まり」が入ります。`,
        `カード30枚・常設4枚・法則6枚・大発見12種・発見92種。研究者はベルヌーイです。CPUは学習を始めたばかりなので、これから強くなります。`,
        `量子論の実績「観測の達人」は、今のルールに合わせて「光の達人」（1回の対戦で【放出】を8回）に変えました。`,
      ],
    },
    {
      id: `2026-12-10-fix`,
      date: `2026-12-10`,
      title: `カードの調整・なおしたところ`,
      items: [
        `【量子論】ド・ブロイ波3J／量子ドット：【放出】1段につき1枚引く／水素原子：4J・上限2・【放出】1段につき自分の粒子を2段上げる／ネオン原子：5J・1ターンに2回【放出】できる／ルビー結晶：7J・耐久4・【放出】なし／リュードベリ原子：8J・耐久3・上限4／スピン：6J・耐久3（攻撃の力+1はなし）／量子井戸：条件なしで1段上げる／光ポンピング3J／光子検出器：【放出】1段につき1枚引く／量子コンピューター：励起した粒子1体につき+2J／SQUID：準位の合計5以上。`,
        `【熱】熱気球の耐久を3に、マグマの毎ターンのエントロピーを5枚にもどしました。エントロピーの差で点が入るルールは、いったんやめました。`,
        `【常設】ドミノ倒し〜量子の不意打ちの16枚は1人2枚まで買えます。最初のデッキには入れられません。`,
        `【なおしたこと】オンラインの順番決めで、希望が正しく使われないことがあったのを直しました。相手が動いても、市場などのスクロールの位置がもどらないようにしました。図鑑から、前の量子のルールの「確定した状態」のカードを外しました。`,
        `【量子論】研究でできる「発見」（大発見でない組み合わせ）83種すべてに、名前と、今のカードに合った効果を用意しました。粒子どうしの発見は、【放出】の効果を両方もち、準位の上限は大きいほうになります。`,
        `【量子論】自分のターンのはじめに自然放出が起きると、粒子の上に「✨準位2→1」のように出るようにしました。`,
      ],
    },
    {
      id: `2026-12-09-qnt`,
      date: `2026-12-09`,
      title: `量子論が「準位と光」に生まれ変わりました`,
      items: [
        `【量子論】コインをやめて、準位（エネルギーの段）のしくみにしました。粒子のもとの力は0で、力＝今の準位✨です。力3以上なら計測（+1点）。`,
        `【量子論】準位の上げ方：1Jで1段（1ターンに何回でも。粒子をタップ）、カードの効果、攻撃を受けて生き残ると1段。自分のターンのはじめに自然放出で1段下がります（【準安定】は下がらない）。`,
        `【量子論】【放出】：粒子をタップして準位を下げると、下げた段数だけ効果（J・ダメージ・カードを引くなど）。攻撃すると準位をすべて使います（【放出】の効果は起きない）。`,
        `【量子論】カードを33枚に入れかえ、法則6枚・大発見12種も新しくしました。量子論のCPUは Lv.1 から学習をやり直します。`,
      ],
    },
    {
      id: `2026-12-09-wave2`,
      date: `2026-12-09`,
      title: `波：共鳴カウンターの上限と減衰`,
      items: [
        `【対戦】相手の名前の欄をタップすると、相手の手札の中身と、今のJが見られるようになりました。`,
        `【波】共鳴カウンターで上げられる力・耐久は、1枚につき1ターンにそれぞれ2までにしました。共鳴カウンターの表示も「/10」に直しました。`,
        `【波】共鳴カウンターの上限を10にしました。また、自分のターンのはじめに共鳴カウンターが1減ります（ゆれは時間とともに弱まる＝減衰）。波カードを続けて出して、共鳴を保ちましょう。`,
      ],
    },
    {
      id: `2026-12-09-23039678`,
      date: `2026-12-09`,
      title: `力学のCPUに新しいレベル「Lv.7」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.6に、400試合で68.0%勝ちました。`,
        `力学の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-09-heatwave`,
      date: `2026-12-09`,
      title: `熱と波に新しい特別ルール・常設カードの絵`,
      items: [
        `【熱】ターンの終わりに、エントロピー（山札・手札・捨て札のすべて）がいちばん多い相手との差が5枚以上なら+1点、10枚以上なら+2点。エントロピーを押しつけるほど点になります。`,
        `【熱】常設カード「熱を逃がす」（2J）が加わりました。自分の捨て札か山札のエントロピーを1枚消します（捨て札を先に）。`,
        `【熱】マグマ：毎ターン自分の捨て札に入れるエントロピーを5枚から2枚にしました（出したときの5枚はそのまま）。`,
        `【波】共鳴カウンターの上限（5）をなくしました。1ターンに4つまで、カウンター1つで自分のカードの力+1（このターン）か、耐久+1（次の相手のターンの終わりまで）にできます。自分のカードをタップして選びます。共鳴で上げた力も計測に数えます。`,
        `【絵】新しい常設カード（ドミノ倒し・ボウリングの一投・満員の熱気・局所加熱・一斉放電・先端放電・磁気嵐・電磁石クレーン・音の壁・共振破壊・放射線の嵐・中性子の狙い撃ち・重力波の通過・潮汐力・波束の収縮・量子の不意打ち・熱を逃がす）に、それぞれの絵がつきました。`,
      ],
    },
    {
      id: `2026-12-09-update`,
      date: `2026-12-09`,
      title: `大きなアップデート：学会発表・分野の新しい常設カード・電気と原子のルール・カードの調整`,
      items: [
        `【学会発表】5J・1人2枚まで。買った瞬間に自分だけの研究テーマが1つ増えます（カードはデッキに入りません）。ほかの人が同じ組み合わせで研究しても「試作」になります。増えるテーマの順番は試合ごとに決まっていて、全員同じです。材料は、そのテーマが最初に発表されたときにテーマの棚に人数分並び、それぞれ最初に買う1回は1J安くなります。`,
        `【論文】「1試合に人数−1枚まで」をやめ、だれでも1人1枚買えるようにしました（買えない人が出る不具合の修正）。`,
        `【分野の常設カード】各分野に2枚ずつ増えました（全16枚）。相手の粒子・装置が多いときに、すべてにダメージを与えるカードと、1つに大きなダメージを与えるカードです。図鑑の「常設」で見られます。例：力学「ドミノ倒し」（2J：相手の粒子・装置が3つ以上なら、すべてに1ダメージ）、「ボウリングの一投」（3J：2つ以上なら、1つに3ダメージ）。条件・ダメージ・値段は分野ごとにシミュレーションで決めました。`,
        `【電気】自分のターンに1回、電荷を2の倍数だけ払って、電荷2につき+1Jにできます（電荷の丸をタップ）。`,
        `【原子】【放射線】は、相手の粒子1体ではなく、相手の粒子と装置すべてにダメージを与えるようになりました（遮へい−1・写真乾板+1・ガンマ線のつきぬけはそのまま）。`,
        `【観察】捨てるカードを選ぶ画面に「← 戻る」をつけました。`,
        `【研究】研究できるとき（同じ種類で名前の違う2枚と、足りるJがあるとき）は、研究ボタンが光ります。`,
        `【カード】ボール・水蒸気・砂鉄に【速攻】。イオン：耐久2・【速攻】（出したときの電荷+3はなし）。光子：耐久2。マグマ：出したときと毎ターン、自分の捨て札にエントロピー5枚。重ね合わせ：もう一度起こすとき、点（DP）の部分は起きない。うなり5J。中性子：2J・【速攻】（半減期なし）。原子核5J。鉛の遮へい板4J。写真乾板5J。ラジウム：【半減期3】・耐久3。電子・陽子：となりの相手がいるときの上乗せが+2に。E=mc²：得るJが「力と耐久の合計」の1倍に。双子のパラドックス4J。光速に近い宇宙船4J。光時計2J。流れ星：4J・2/2・【速攻】。宇宙線：1/2。`,
        `【電池の節約】画面の中身が変わらないときは作り直さないようにし、アプリが裏に回っている間はBGMの処理を止めるようにしました（見た目は同じです）。`,
      ],
    },
    {
      id: `2026-12-07-53868443`,
      date: `2026-12-07`,
      title: `相対論・宇宙のCPUに新しいレベル「Lv.7」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.6に、400試合で58.3%勝ちました。`,
        `相対論・宇宙の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-07-52624514`,
      date: `2026-12-07`,
      title: `波のCPUに新しいレベル「Lv.7」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.6に、400試合で66.5%勝ちました。`,
        `波の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-05-rematch`,
      date: `2026-12-05`,
      title: `リプレイの同期・共有、リプレイの中のハイライト、最強CPUとの再戦`,
      items: [
        `ログインしていれば、リプレイ（新しい20試合＋お気に入り）をスマホ・iPad・PCであわせて見られます。`,
        `リプレイの🔗で、6文字のコードとリンクを作れます。受け取った人はログインなしで見返せます（30日で消えます）。`,
        `リプレイを見ている画面の「🎬 ハイライト」で、いつでもその試合のハイライトを開けます。`,
        `いちばん強いコンピューターに勝つと、まったく同じ条件（分野・順番・研究者・山札の並び）で再戦できます。コンピューターは負けた試合とあなたの今までの対戦を見直して挑んできます。勝っても負けても、「再戦をやめる」を押すまで続けられます（戦績には数えません）。`,
      ],
    },
    {
      id: `2026-12-05-reasons`,
      date: `2026-12-05`,
      title: `「CPUならこうした」に理由がつきました`,
      items: [
        `リプレイのあなたの番と、ハイライトの「大きく動いた場面」「勝敗の決め手」に、いちばん強いCPUならどうしたかと、どちらの手がなぜ良いのかの理由が出ます。`,
        `理由は、勝率AIが2つの手のあとの盤面をくらべて、差がついたところ（点・残ったJ・買ったカード・実験台・相手の実験台・研究テーマ）から選んでいます。`,
      ],
    },
    {
      id: `2026-12-05-multidevice`,
      date: `2026-12-05`,
      title: `オンライン対戦を、別の端末で続けられるようになりました`,
      items: [
        `スマホでオンライン対戦中に、同じアカウントでログインしたiPadやパソコンを開くと、「対戦中の試合があります」と出ます。「入り直す」で、自分の席にそのまま戻れます。`,
        `入り直したあとも、前の端末からも操作できます。前の端末を閉じても、別の端末でつながっていれば「ぬけた」ことにはなりません。`,
        `CPU戦の途中も、同じアカウントの別の端末で「続きから」遊べます。`,
      ],
    },
    {
      id: `2026-12-05-replay`,
      date: `2026-12-05`,
      title: `対戦のリプレイを追加しました`,
      items: [
        `CPU戦とオンライン対戦を、あとから1手ずつ見返せます。ホームの「対戦の記録（リプレイ）」か、結果画面の「📼 この試合を見返す」から開きます。`,
        `「◀ ▶」で1手ずつ進む・もどる、「▶ 自動」で自動再生、「場面へ飛ぶ」で見どころ（大きく動いた場面・決め手）や好きな周へ飛べます。`,
        `あなたの番には、いちばん強いCPUならどうしたかと、勝率の見立てをくらべた解説が出ます。差が大きい番は「⚠ 惜しい手」として飛べます。`,
        `新しい順に20試合と、☆を押した試合（お気に入り）が、この端末に残ります。`,
      ],
    },
    {
      id: `2026-12-05-highlight`,
      date: `2026-12-05`,
      title: `対戦のハイライトを追加しました`,
      items: [
        `対戦が終わったら、結果画面の「🎬 ハイライトを見る」から、試合をスライドでふり返れます（CPU戦・オンライン対戦・観戦のどれでも）。`,
        `1枚目は試合のまとめです。試合の流れと、それぞれがとった作戦（点の取り方・カードの買い方）が出ます。`,
        `そのあと、勝率が大きく動いた場面と「勝敗の決め手」が、そのとき買った・出したカードと説明つきで出ます。`,
      ],
    },
    {
      id: `2026-12-04-spectate`,
      date: `2026-12-04`,
      title: `CPU同士の観戦と、対戦中の勝率を追加しました`,
      items: [
        `ホームの「CPU同士の観戦」から、コンピューターどうしの対戦を見られます。分野と2人の強さを選べます。「次へ」を押すたびに1手ずつ進み、何をしたかが出ます。両方の手札も見えます。`,
        `対戦中、画面の上に「🔮 勝率」の帯が出ます。AIが今の盤面から見こんだ、それぞれが最後に勝つ確率です（タップすると説明）。`,
        `対戦が終わると、結果画面で勝率の動きをグラフで見られます。どこで流れが変わったかが分かります。`,
      ],
    },
    {
      id: `2026-12-04-finaldeck`,
      date: `2026-12-04`,
      title: `最終デッキを見られるようにしました・オフラインを強くしました`,
      items: [
        `対戦が終わったあと、結果画面の「🂠 最終デッキ」から、自分・相手・CPUの全員が最後に持っていたカードを見られます。`,
        `電波が弱いときや電波がないときでも、待たずにすぐ開くようにしました。`,
        `オフラインで遊ぶには、その端末で一度ネットにつないでアプリを開いておく必要があります（新しい版が出たときも、一度つないで開くと入れかわります）。`,
      ],
    },
    {
      id: `2026-12-04-offline`,
      date: `2026-12-04`,
      title: `電波がなくてもCPU対戦ができるようになりました`,
      items: [
        `一度ネットにつないでアプリを開いておけば、そのあと電波がないところでも、CPUとの対戦や図鑑・デッキづくりができます。`,
        `オンライン対戦とランキングは、ネットにつないでいるときだけ使えます。オフラインで遊んだ記録は、次につないだときにほかの端末と合わせます。`,
      ],
    },
    {
      id: `2026-12-04-cards3`,
      date: `2026-12-04`,
      title: `超新星爆発・三重水素・恒星を調整しました`,
      items: [
        `超新星爆発：ダメージを与える相手を「粒子すべて」から「粒子・装置すべて」にしました。`,
        `三重水素：崩壊したとき（破壊されたときはのぞく）、+2点が入るようにしました。原子のルールの+1点と合わせて3点です。`,
        `恒星：コストを4Jから5Jにしました。`,
        `スマホ・iPadでも相手のデッキを見られるようにしました。上の相手の名前をタップして実験台を開くと「🂠 デッキを見る」があります。`,
      ],
    },
    {
      id: `2026-12-04-paper`,
      date: `2026-12-04`,
      title: `論文と破壊のルールを変えました`,
      items: [
        `「小論文」の名前を「論文」にしました。5Jで、買ったとき自分が作った大発見の数（2まで）の点が入ります。`,
        `論文は1試合に（人数−1）枚しか売られません（2人なら1枚）。1人1枚までです。1枚買われるたびに、次の論文が1J高くなります。`,
        `もとの「論文」「大発見」のカードと、各分野の「〜の研究ノート」（16枚）はなくしました。図鑑からも消えています。`,
        `相手のカードを破壊したときの点に、1ターンの上限がなくなりました。何体壊しても、そのたびに+1点です。`,
      ],
    },
    {
      id: `2026-12-04-emc2`,
      date: `2026-12-04`,
      title: `E=mc²・超新星爆発を調整しました`,
      items: [
        `E=mc²：エネルギーに変えた粒子は、捨て札ではなく廃棄されるようにしました（もう山札に戻りません）。`,
        `超新星爆発：爆発させた粒子は、捨て札ではなく廃棄されるようにしました。また、1試合に1人1回までしか使えなくしました。`,
        `対戦中のオンライン対戦も、2人ともアプリを開き直すと新しいルールで続きます。`,
      ],
    },
    {
      id: `2026-12-04-44204851`,
      date: `2026-12-04`,
      title: `原子のCPUに新しいレベル「Lv.7」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.6に、180試合で67.8%勝ちました。`,
        `原子の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-04-fix2`,
      date: `2026-12-04`,
      title: `カードの調整がきちんと入るように直し、オンライン対戦を軽くしました`,
      items: [
        `前回お知らせした磁気・波のカードの調整が、実際のカードに入っていませんでした。今回からきちんと入ります（図鑑も新しくなります）。`,
        `流れ星：力を3から2にしました。`,
        `力を下げる効果（摩擦・ダンパーなど）を使ったとき、記録に「力−2（いま1）」のように出します。法則やカードの効果で下がらなかったときは、その理由を出します。`,
        `オンライン対戦：自分の操作がすぐ画面に出るようにし、相手の操作の取りこぼしも早く取りこむようにしました。`,
        `オンライン対戦：上の帯の「🚶」を押すと、相手の画面に「移動中です」と出ます。もう一度押すか、何か操作すると消えます。`,
        `ホーム画面のアイコンを、枠にぴったり合う形にしました（入れ直すと新しくなります）。`,
      ],
    },
    {
      id: `2026-12-04-cardfix`,
      date: `2026-12-04`,
      title: `磁気・波のカードを調整し、見やすくしました`,
      items: [
        `磁気かく乱：コストを2Jから1Jにしました。`,
        `地磁気：さらに+2Jになる条件を「相手が前のターンにカードを6枚以上出していれば」にしました（3枚から6枚へ）。`,
        `粒子加速器：耐久を4から1にしました。`,
        `磁気のゆさぶり：効果を「自分の実験台の磁石1枚の極（N極・S極）を入れかえる」に変えました。`,
        `磁性流体：耐久が上がるのは、磁性流体そのものが攻撃されたときだけにしました。`,
        `干渉計：DP+1の条件を「前の自分のターンに共鳴カウンターが2以上増えていれば」に変えました。`,
        `反射鏡：耐久を4から2にし、はね返すのは反射鏡そのものが攻撃されたときだけにしました。`,
        `どのカードも、値引きがあっても最低1Jにしました（0Jにはなりません）。`,
        `磁石の引き合いで上がった力、反発で上がった耐久は、数字を黄色にして「+1」などの札をつけました。`,
        `オンライン対戦でも、その分野のデッキがまだないときは、対戦の前にデッキを作れるようにしました。`,
      ],
    },
    {
      id: `2026-12-03-7650079`,
      date: `2026-12-03`,
      title: `量子のCPUの強さを、7段階に分けました`,
      items: [
        `量子の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-6091146`,
      date: `2026-12-03`,
      title: `相対論・宇宙のCPUの強さを、6段階に分けました`,
      items: [
        `相対論・宇宙の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-5279453`,
      date: `2026-12-03`,
      title: `原子のCPUの強さを、6段階に分けました`,
      items: [
        `原子の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-4634875`,
      date: `2026-12-03`,
      title: `波のCPUの強さを、6段階に分けました`,
      items: [
        `波の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-3017445`,
      date: `2026-12-03`,
      title: `磁気のCPUの強さを、8段階に分けました`,
      items: [
        `磁気の対戦で、はっきり強さのちがう8段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-1038807`,
      date: `2026-12-03`,
      title: `電気のCPUの強さを、7段階に分けました`,
      items: [
        `電気の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-99683695`,
      date: `2026-12-03`,
      title: `熱のCPUの強さを、7段階に分けました`,
      items: [
        `熱の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-98458433`,
      date: `2026-12-03`,
      title: `力学のCPUの強さを、6段階に分けました`,
      items: [
        `力学の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-94765721`,
      date: `2026-12-03`,
      title: `電気のCPUの強さを、7段階に分けました`,
      items: [
        `電気の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-93378432`,
      date: `2026-12-03`,
      title: `熱のCPUの強さを、6段階に分けました`,
      items: [
        `熱の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-login`,
      date: `2026-12-03`,
      title: `ログインと、端末どうしの記録の同期を始めました`,
      items: [
        `アプリを開くと、最初にログインします（はじめての人は「はじめての人」からアカウントを作ります）。一度ログインすれば、次からはログインしたままです。`,
        `ユーザー名（2〜12文字、日本語も使えます）が、オンライン対戦の名前になります。設定の「遊び」から変えられます。`,
        `ほかの端末でも同じユーザー名とパスワードでログインすると、デッキ・図鑑・旅・課題・戦績・実績・設定などの記録が同じになります。はじめてログインした端末の記録は、クラウドの記録と合わさります。`,
        `パスワードを忘れると、もとに戻せません。気をつけてください。`,
      ],
    },
    {
      id: `2026-12-03-91900894`,
      date: `2026-12-03`,
      title: `力学のCPUの強さを、7段階に分けました`,
      items: [
        `力学の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-qshelf`,
      date: `2026-12-03`,
      title: `量子の常設カードが新しくなりました`,
      items: [
        `振幅増幅（1J）：このターン、自分が投げるコインの表の確率が3/5になります。`,
        `デコヒーレンス（1J）：相手の次のターン、相手が投げるコインの表の確率が2/5になります。`,
        `表が出やすくなる法則（2/3）が場にあるときは、法則が優先です。両方かかったときは、あとに使ったほうが効きます。`,
        `電気うなぎは【電荷攻撃2】になりました。観察は、山札か捨て札から好きなカードを選べます。`,
      ],
    },
    {
      id: `2026-12-03-rules2`,
      date: `2026-12-03`,
      title: `ルールの見直し（第2弾）：配り方・山札・常設の山など`,
      items: [
        `1周目の手札5枚のうち4枚は、必ず電池になります（デッキの電池が4枚未満なら、あるだけ）。`,
        `山札が足りなくなったら、捨て札を混ぜて山札の下に入れます。1回目だけは山札全体を混ぜ、それ以外で山札は混ぜません。研究でできたカードは山札のいちばん下に入ります。`,
        `観察は5Jになり、常設の山で買えるのは1人1枚まで。学会発表は1人3枚まで。ノートは「いらないカード（エントロピー以外）を1枚破棄してもよい＋2枚引く」になりました。観察は、山札か捨て札から好きなカードを選べます。`,
        `最初のデッキに入れられる常設カードは各2枚まで。保存できるデッキは分野ごとに3つまでです。`,
        `研究テーマは何人でも3つで、材料6つはすべてちがうカードです。4周目からは、テーマの材料をその材料で最初に買う人だけ−1J（最低1J）。`,
        `うなり：このターン共鳴カウンターが増えた分の合計が2以上ならDP+1。定常波：波カードの値引きは次のターン。共鳴カウンターの動き（共鳴で−1、出したので+1 など）が見えるようになりました。`,
        `ターンを終えるとき、余ったJの使い道（持ち越す・シールド・電荷）をターン終了の前に選び、「戻る」でターンを続けられます。シールドのカード選びからも戻れます。`,
        `図鑑：各分野の常設カードは「常設」のページに、分野ごとにまとめました。アプリのアイコンは、前の絵（原子の絵）に戻しました。新しいアイコンが出ているときは、少し時間をおいて開き直してください（iPadはホーム画面から消して追加し直すと戻ります）。`,
      ],
    },
    {
      id: `2026-12-03-strategy`,
      date: `2026-12-03`,
      title: `分野ごとの「勝ち筋」の研究を始めました`,
      items: [
        `コンピューターどうしにたくさん対戦させて、分野ごとに、いちばん勝てる最初のデッキ・作戦（何を大事にするか）・よく勝つカードと買う時期を調べ続けます。`,
        `見つかった戦い方は、相手のコンピューターのデッキと作戦、デッキ作りの「おすすめにする」に使います。`,
        `結果は「遊び方」の最後のページ「分野ごとの勝ち筋」で見られます（研究が進むと自動で新しくなります）。`,
        `コンピューターの学習も、いろいろな最初のデッキで対戦しながら進めるようにしました。`,
      ],
    },
    {
      id: `2026-12-03-54648365`,
      date: `2026-12-03`,
      title: `量子のCPUの強さを、10段階に分けました`,
      items: [
        `量子の対戦で、はっきり強さのちがう10段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-52945137`,
      date: `2026-12-03`,
      title: `相対論・宇宙のCPUの強さを、8段階に分けました`,
      items: [
        `相対論・宇宙の対戦で、はっきり強さのちがう8段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-52146648`,
      date: `2026-12-03`,
      title: `原子のCPUの強さを、7段階に分けました`,
      items: [
        `原子の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-51444409`,
      date: `2026-12-03`,
      title: `波のCPUの強さを、7段階に分けました`,
      items: [
        `波の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-49700944`,
      date: `2026-12-03`,
      title: `磁気のCPUの強さを、9段階に分けました`,
      items: [
        `磁気の対戦で、はっきり強さのちがう9段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-47694226`,
      date: `2026-12-03`,
      title: `電気のCPUの強さを、9段階に分けました`,
      items: [
        `電気の対戦で、はっきり強さのちがう9段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-46619889`,
      date: `2026-12-03`,
      title: `熱のCPUの強さを、6段階に分けました`,
      items: [
        `熱の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-45642052`,
      date: `2026-12-03`,
      title: `力学のCPUの強さを、7段階に分けました`,
      items: [
        `力学の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-rules`,
      date: `2026-12-03`,
      title: `ルールの大きな見直し：最初のデッキを自分で作る・常設カード・研究テーマ`,
      items: [
        `最初のデッキを自分で作ります（10枚）。設定の「デッキ」で、分野ごとに名前をつけていくつでも保存できます。はじめて遊ぶ分野では、対戦の前に作ります。`,
        `デッキに入れられるのは、電池（6枚まで）・観察（1枚まで）・ノート（2枚まで）・共同研究（2枚まで）と、その分野の常設カード（各4枚まで）です。`,
        `分野ごとに、弱めの「常設カード」を新しく作りました。いつでも常設の山で買えます（研究には使えません）。`,
        `観察：手札を1枚捨てて、山札から好きなカードを1枚手札に加える（3J。常設の山で買えるのは1人2枚まで）。共同研究：1枚引き、そのターンの研究が1J安くなる（2J）。ノート：手札1枚を廃棄して2枚引く。`,
        `研究テーマはいつも3つ。易しいものから難しいものまでそろい、4周目から作れます（それより前は「試作」の発見）。材料は人数分、値引きなし。同じテーマの大発見は1人1回まで。`,
        `研究市場は5枚。値段と種類がばらけて並びます。闇市の値段は1.5倍（最低+2J）になりました。`,
        `法則ははじめから場にあり、3周ごとに入れかわります。2Jの「削る」は、エントロピー以外のいらないカードだけになりました。`,
        `原子：【崩壊】の効果はなくなり、半減期の粒子が崩壊すると持ち主に+1点です。`,
        `相手のコンピューターは、その分野の研究者になりました（選べなくなりました）。見た目のごほうびはなくなりました。`,
        `手札のカードを長押し（またはタップ）して「📌次のターンに残す」を付けた1枚だけが、次のターンに残ります（ターンの終わりに聞かなくなりました）。`,
        `対戦のはじめに「特別ルール」を大きく知らせます。オンラインの持ち時間が少なくなると、画面のふちが赤く光ります。`,
      ],
    },
    {
      id: `2026-12-03-cpu2`,
      date: `2026-12-03`,
      title: `CPUに新しいレベル「Lv.2」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.1に、180試合で87.2%勝ちました。`,
        `3周先まで、4通りの先読みをして、1回の判断に最大1秒考えます。`,
        `練習の相手を選ぶところで、Lv.2を選べます。`,
      ],
    },
    {
      id: `2026-12-02-reform`,
      date: `2026-12-02`,
      title: `大改革：8つの分野・96の大発見`,
      items: [
        `分野が8つになりました（電磁気が電気と磁気に分かれました）。分野ごとにテーマと特別ルールがあり、はじめて選んだ分野ではその分野のチュートリアルが始まります。`,
        `研究は同じ分野・同じ種類の2枚だけ。研究テーマなら★大発見（各分野12種・全96種）、それ以外は◆発見（材料2枚の効果を両方もつ）が生まれます。研究テーマの棚には材料が2枚ずつ並びます。`,
        `練習の相手は、その分野の研究者のコンピューターです。新しいルールに合わせてLv.1から鍛え直しています。新しいレベルができたら、このお知らせで知らせます。`,
        `図鑑・実績も新しくなりました。くわしくはホームの「大改革の説明」で。`,
        `新しいルールに合わせて、図鑑の記録と途中の対戦は消えています。オンライン対戦は、新しい版どうしでだけ遊べます。`,
      ],
    },
    {
      id: `2026-12-02h`,
      date: `2026-12-02`,
      title: `手札を1枚、次のターンに残せるようになりました`,
      items: [
        `ターン終了のとき、手札を1枚だけ次のターンに残せます。残したいカードをタップするか、「残さない」を選びます。`,
        `1枚残したときは、次のターンは4枚引いて、手札を5枚にします。エントロピーは残せません。`,
        `「次のターンにこのカードを使う」という計画が立てられます。チュートリアルと詰めパズルは、これまでどおりです。`,
      ],
    },
    {
      id: `2026-12-02g`,
      date: `2026-12-02`,
      title: `「手番」を「ターン」に`,
      items: [
        `カードの文・説明・ボタンなど、すべての「手番」を「ターン」に変えました（例：ターン終了、1ターンに1回、ターンの終わり）。`,
        `オンライン対戦の知らせも「あなたのターン！」になりました。先手・後手を決める画面は「順番の希望」です。`,
      ],
    },
    {
      id: `2026-12-02f`,
      date: `2026-12-02`,
      title: `大発見は1つの分野だけで作るものに（7分野×14種＝98種）`,
      items: [
        `分野をまたぐ大発見をなくし、すべての大発見を、同じ分野の2枚で作るものにしました。どの分野も14種ずつです。`,
        `分野をまたいでいた14種は、同じ分野の2枚で作れるように組み合わせを変えました（名前・効果・絵はそのまま。作り方は変わりました）。`,
        `4種（原子力発電・加速器による核融合・電気自動車・重水炉）はなくし、新しく「潮の満ち引き」（力学）と「ホログラフィー」（波）を加えました。`,
        `なくした大発見を図鑑に持っていた人も、図鑑の数（○／98）と実績は、今ある98種で数えます。`,
        `不確定性原理：攻撃のたびに、法則のカードと一緒にコインの演出が出るようにしました（前は外れたときしか出ず、表示もまちがっていました）。`,
      ],
    },
    {
      id: `2026-12-02e`,
      date: `2026-12-02`,
      title: `法則の点検・あなたのターンの演出・予約の選び方`,
      items: [
        `スネルの法則（研究のコスト−1）が出ているとき、1Jでは研究ボタンが使えず、CPUも研究しなかった不具合を直しました。研究の画面にも、本当のコストが出ます。`,
        `42枚の法則を1枚ずつ場面を作って確かめ、すべて効いていることを確認しました。`,
        `作用反作用の法則：返るダメージを、カードの文どおり「攻撃と同じだけ」にしました（前は、攻撃された粒子の力の分が返っていました）。`,
        `法則で攻撃が強くなっている粒子には「⚔+1」の印が出ます。対戦の記録にも「法則○○で+1」と残ります。不確定性原理のコイン、ダークエネルギー、熱力学第2法則、放射性崩壊の法則も、記録に出るようにしました。`,
        `用語の「コイン」の説明を、本当のルール（2回投げて、どちらかが表なら表。表になる確率は3/4）に直しました。`,
        `オンライン対戦で自分のターンが来たとき、画面いっぱいに「あなたのターン！」と出て、音と振動で知らせます。ほかのタブを見ているときは、タブの題名が点滅し、もどったときにもう一度知らせます。`,
        `ワームホールなどで予約を今すぐ起こすとき、それぞれの予約がどんな効果か（+3J、カードを3枚引く など）が分かるようにしました。`,
      ],
    },
    {
      id: `2026-12-02d`,
      date: `2026-12-02`,
      title: `研究テーマが対戦の途中で増えるようになりました`,
      items: [
        `だれかが研究テーマの大発見を最初に作るたびに、新しいテーマが1つ加わります。2人対戦なら2つまで（3→5つ）、3〜4人対戦なら1つまで増えます。`,
        `作られたテーマも残るので、ほかの人もあとから作れます（買った材料がむだになりません）。`,
        `新しいテーマは、その対戦の市場に出てくるカードで作れる大発見から選ばれ、材料はテーマの棚にも並びます。`,
        `テーマが増えると、大きな演出でお知らせします。チュートリアル・詰めパズル・物理学の旅は、これまでどおりです。`,
      ],
    },
    {
      id: `2026-12-02c`,
      date: `2026-12-02`,
      title: `オンライン対戦でも先取戦`,
      items: [
        `部屋を作るときに「対戦の形式」で1回勝負・2勝・3勝・4勝先取を選べます（3〜4人なら全3・5・7戦の順位点の合計）。`,
        `対戦が終わると、下位だった人が次の分野を選び、全員が順番の希望を出して、ルーレット台で順番を決めてから次の対戦が始まります。CPUが下位なら、CPUが選びます。`,
        `途中で抜けても、同じ合言葉で入り直せば続きから遊べます。`,
      ],
    },
    {
      id: `2026-12-02b`,
      date: `2026-12-02`,
      title: `先取戦（一人で練習）・ルーレット台`,
      items: [
        `一人で練習に「対戦の形式」を足しました。2人なら2勝・3勝・4勝先取（4勝先取は最大7戦＝7分野すべて）。3〜4人なら全3・5・7戦を戦い、順位点（4人：3・2・1・0点）の合計で優勝を決めます。`,
        `同じ分野は1回だけ。1戦目の分野はルーレット台で決まり、2戦目からは前の対戦で下位だった人が、まだ使っていない分野から選びます。得意な分野で取り返そう！`,
        `「第◯戦」のタイトル、マッチポイントの帯、対戦ごとの星取表、優勝のトロフィーの演出つきです。`,
        `ターンのルーレットも、本物のルーレット台が回るようにしました。`,
      ],
    },
    {
      id: `2026-12-02a`,
      date: `2026-12-02`,
      title: `順番の希望とルーレット・派手な演出`,
      items: [
        `対戦の前に「何番目にターンをしたいか（どこでもいい）」を選べるようになりました。同じ番を希望した人がいたらルーレットで決めます。コンピューターも希望を出します。オンライン対戦でも使えます（15秒で自動的に「どこでもいい」）。`,
        `対戦の始まりに、名前の帯が入ってくる「VS」の演出を足しました。`,
        `攻撃が当たると衝撃の輪と画面のゆれ、大きなダメージの数字。破壊すると「破壊！」のはんこ。`,
        `大発見で画面が光り、光の輪が広がります。研究の成功で火花。勝つと花火が上がり、点数が数え上がります。`,
        `設定の「動きを減らす」をオンにすると、これらの演出は出ません。`,
      ],
    },
    {
      id: `2026-12-01al`,
      date: `2026-12-01`,
      title: `全カードの効果を点検し、動いていなかった効果を直しました`,
      items: [
        `重ね合わせ：自分自身を「最後に使ったカード」にしてしまい、一度も効果が起きていなかったのを直しました。`,
        `量子センサー・SQUIDなど「未確定の粒子があれば」：ターンのはじめに先に確定させていたため発動しなかったのを直しました（【毎ターン】の効果のあとで確定します）。`,
        `光速に近い宇宙船：予約が早まって0になったら、その場で起きるようにしました。`,
        `気体分子・赤色巨星「破壊されたとき+J」：相手のターンに壊されたときも、次の自分のターンにJがもらえるようにしました。`,
        `光電効果は「電子があれば」、ソーラーセイルは「恒星があれば」に変えました（光子は波の分野のカードで、原子・相対論の対戦には出てこないため）。`,
      ],
    },
    {
      id: `2026-12-01ak`,
      date: `2026-12-01`,
      title: `冷蔵庫の効果を直しました`,
      items: [
        `冷蔵庫はターンのはじめに動いていたため、Jがなくて半分以上のターンで発動していませんでした。`,
        `【ターンの終わり】に動くように変え、手札のエントロピーも移せるようにしました（1Jを払って2枚まで）。発動しなかったときは、理由を記録に出します。`,
      ],
    },
    {
      id: `2026-12-01aj`,
      date: `2026-12-01`,
      title: `新しいJの使い道：削る・シールド`,
      items: [
        `削る（2J）：手札のカードをタップして「削る」を押すと、そのカードをデッキから取り除けます（1ターンに1回）。電池や観察を減らして、デッキを強くできます。`,
        `シールド：ターンの終わりに、余ったJで自分の実験台のカード1枚（粒子か装置）の耐久を上げられます（1Jにつき+1、最大+2、相手のターンのあいだだけ）。シールドを張るとJは持ち越せません。持ち越すか守るか、どちらかを選びます。`,
        `シミュレーションでは、接戦が増え、4人対戦では大差の試合が約半分になりました。`,
      ],
    },
    {
      id: `2026-12-01ai`,
      date: `2026-12-01`,
      title: `値段の見直しと、強いコンピューターの研究`,
      items: [
        `「3周目にその値段で買ったら得か損か」で見直し、電磁石7→9J、プラズマ5→6J、粒子加速器6→5J、テスラコイル7→3Jにしました。粒子加速器・テスラコイル・量子コンピューターは、前に下げた耐久を元にもどしました。`,
        `先読みする強いコンピューターが、研究の価値を正しく見積もるようになりました（同じレベルに約57%勝つように）。`,
      ],
    },
    {
      id: `2026-12-01ah`,
      date: `2026-12-01`,
      title: `分野ごとのバランスを調整・コンピューターが大発見を狙うように`,
      items: [
        `2人対戦で後手がもらうJを、分野ごとに決めなおしました（力学1・熱3・電磁気3・波1・原子3・相対論2・量子3）。どの分野でも、先手の勝率が約50%になりました。`,
        `コンピューターが「大発見を作ると、このあとの論文の点が増える」ことを考えるようになり、強くなりました。大発見が1回も出ない対戦は、どの分野でも5%以下になりました。`,
      ],
    },
    {
      id: `2026-12-01ag`,
      date: `2026-12-01`,
      title: `最初のデッキは「電池6・観察3・テーマの材料1」に`,
      items: [
        `分野ごとの「最初の1枚」（ボール・気体分子など）のかわりに、研究テーマの材料（値段3以下）が1枚入るようになりました。全員同じカードです。`,
        `どの対戦でも必ず配られます（全員同じ・値段3以下）。`,
      ],
    },
    {
      id: `2026-12-01af`,
      date: `2026-12-01`,
      title: `論文と大発見のルールを変えました`,
      items: [
        `論文の点：書いてある点が1減るかわりに、自分が作った大発見1つにつき+1点。研究を進めてから論文を書くと得になります。`,
        `出版ラッシュ：同じ対戦で論文が1枚買われるたびに、次の論文が1J高くなります。`,
        `研究テーマの材料：3つのテーマのうち1つは、材料の1枚が値段3以下のカードになり、その1枚が全員の最初のデッキに入ります（全員同じカードなので公平です）。`,
        `シミュレーションでは、点のうち論文の割合が約30〜37%から約20%に下がり、研究・大発見の割合が約18%から約23〜25%に上がりました。`,
      ],
    },
    {
      id: `2026-12-01ae`,
      date: `2026-12-01`,
      title: `装置のカード28枚と、15枚の値段を調整しました`,
      items: [
        `装置のカードを1枚ずつ測り、強すぎるもの（宇宙ステーション・宇宙探査機・トランジスタ・テスラコイルなど）は耐久や生むエネルギーを下げ、弱すぎるもの（マクスウェルの悪魔・ヒートポンプ・放熱板・量子センサーなど）は耐久や引く枚数を上げました。`,
        `値段は「3周目にその値段で買ったら得か損か」をシミュレーションで測り、見合っていない15枚を直しました（例：超伝導の電線7→5、トランジスタ6→5、もつれた光子対4→6、シュレーディンガーの猫3→4）。`,
      ],
    },
    {
      id: `2026-12-01ad`,
      date: `2026-12-01`,
      title: `スマホでも画面に収まるように・予約の効果を選べるように`,
      items: [
        `ホームと対戦の画面が画面に収まらないときは、全体を少し縮めて、スクロールなしで収めるようにしました（小さいスマホや、文字の大きさ「大きい」でも収まります）。`,
        `予約した効果を「今すぐ起こす」効果は、予約が2つ以上あるとき、どれを起こすか選べるようになりました。`,
        `物理学の旅の「発見の実験」の画面の「物理学の旅へ」ボタンが、古い画面に戻ってしまうのを直しました。`,
      ],
    },
    {
      id: `2026-12-01ac`,
      date: `2026-12-01`,
      title: `コンピューターの細かい判断が賢くなりました`,
      items: [
        `効果の対象・攻撃の相手・捨てるカードの選び方を、レベルごとに変えました。下のレベルはときどき見落とし、上のレベルは「選んだあとの盤面」を比べてよい手を選びます。いちばん上のレベルは、頭の中で何手か先まで試して選びます。`,
        `シミュレーションでは、同じレベルどうしで、新しい選び方が今までの選び方に約56〜57%勝ちました。`,
      ],
    },
    {
      id: `2026-12-01ab`,
      date: `2026-12-01`,
      title: `効果で自分のカードを選べるように`,
      items: [
        `自分のカードを使う効果は、候補が2体以上あるとき、どれにするかを選べるようになりました（前は自動で決まっていました）。`,
        `対象：力を使ってダメージを与える効果、力の分だけJを得る効果、E=mc²・超新星爆発（エネルギーに変える粒子）、崩壊を止める効果、もう一度はたらかせる効果、変化させる効果、自分の粒子の観測、手札にもどす効果。`,
        `相手のカードを選ぶ効果（ダメージ・破壊・弱める・観測など）は、もともとすべて選べることを確かめました。`,
      ],
    },
    {
      id: `2026-12-01aa`,
      date: `2026-12-01`,
      title: `5枚の効果を作り直し・25枚の値段を調整`,
      items: [
        `ロケット：【速攻】をなくし【燃料2】に（出した次のターンのはじめに燃料が切れて捨て札へ）。力2から【加速】で強くなる。`,
        `対生成：4J払って、一時的な電子と陽電子を手札に加える（この2枚は使うと消える）。`,
        `電気抵抗：相手の装置に1ダメージ＋相手にエントロピー1（ジュール熱）。`,
        `E=mc²：粒子の力と耐久の合計の「2倍」のJを得る。`,
        `直列回路：効果は同じですが、コンピューターが電池より先に使うように直しました。`,
        `値段：シミュレーションで「強いのに安い」「ほとんど買われない」が両方の測り方で一致した25枚の値段を1ずつ直しました（例：振り子5→6、双子のパラドックス4→5、望遠鏡6→5、赤方偏移2→1）。`,
      ],
    },
    {
      id: `2026-12-01z`,
      date: `2026-12-01`,
      title: `カードの強さを調整しました（29枚）`,
      items: [
        `1枚ずつ「そのカードを持った人がどれだけ勝ちやすくなるか」をシミュレーションで測り、強すぎるカードと弱すぎるカードの力・耐久・効果の数字を直しました。`,
        `弱くしたもの：鉄球・地震波・熱気球・超音波・ガンマ線（力）、人工衛星・隕石・ロケット・マグマ・カルノー機関・量子コンピューターなど（耐久）、衝突実験装置・原子炉・超伝導の電線・エコー・ギターの弦・核融合炉（効果）。`,
        `強くしたもの：ビッグバン（+4J）、観測（2枚引く）、ソーラーセイル（+3J）、量子テレポーテーション（2枚引く）、避雷針・光時計（耐久）。`,
      ],
    },
    {
      id: `2026-12-01y`,
      date: `2026-12-01`,
      title: `研究テーマは3つともその分野のカードで`,
      items: [
        `研究テーマは、3つともその対戦の分野のカードだけで作れる大発見になりました（前は1つ、ほかの分野の材料を使うものがありました）。`,
        `テーマの材料は、必ず市場の山に入ります。`,
      ],
    },
    {
      id: `2026-12-01x`,
      date: `2026-12-01`,
      title: `研究者ごとに戦い方がちがうようになりました`,
      items: [
        `主な7人の研究者に、それぞれの作戦をつけました。ニュートン「力で押す」、ボルツマン「エントロピー戦術」、ファラデー「装置で稼ぐ」、ヤング「波の連鎖」、キュリー「放射線で攻める」、アインシュタイン「研究と大発見」、シュレーディンガー「重ね合わせ」。`,
        `作戦の強さはシミュレーションで調整し、どの研究者も同じLvなら同じくらいの強さになるようにしました。図鑑の「研究者」で作戦を見られます。`,
        `CPUのレベルを、はっきり差のある7段階にまとめ直しました（1つ下のレベルに60%以上勝つ段階だけを残しました）。`,
      ],
    },
    {
      id: `2026-12-01w`,
      date: `2026-12-01`,
      title: `物理学の旅 第8章「未来へ」ができました`,
      items: [
        `第7章をクリアすると開く、最後の章です。レーザー、クォーク、ダークマター、加速する宇宙、ヒッグス粒子、重力波、ブラックホールの撮影、量子コンピューター、そして「まだ解けていないなぞ」をたどります。`,
        `最後は、これまでの章の主役7人との連戦。最終決戦は、ニュートン・アインシュタイン・シュレーディンガーを相手にした4人の勝負です。`,
        `クリアすると、案内役のノートが研究仲間になります。`,
      ],
    },
    {
      id: `2026-12-01v`,
      date: `2026-12-01`,
      title: `物理学の旅 第7章「確率の世界」を作り直しました`,
      items: [
        `第7章（量子）を、会話つきの20ステージにしました。プランク、ボーア、シュテルン、コンプトン、ド・ブロイ、ハイゼンベルク、パウリ、アインシュタインとボーアの論争、ガモフ、ディラック、江崎玲於奈、ジョセフソン、アスペ、外村彰が登場します。最後はシュレーディンガーとの対決です。`,
        `これで第1〜7章がすべて新しい形になりました。第8章「未来へ」は準備中です。`,
      ],
    },
    {
      id: `2026-12-01u`,
      date: `2026-12-01`,
      title: `物理学の旅 第6章「時間と空間の革命」を作り直しました`,
      items: [
        `第6章（相対論・宇宙）を、会話つきの20ステージにしました。ローレンツ、ミンコフスキー、シュヴァルツシルト、エディントン、宇宙の大きさの大論争、ハッブル、チャンドラセカール、ホイルとガモフの論争、ペンジアス、ジョスリン・ベル、ホーキングが登場します。最後はアインシュタインとの対決です。`,
      ],
    },
    {
      id: `2026-12-01t`,
      date: `2026-12-01`,
      title: `物理学の旅 第5章「原子の中へ」を作り直しました`,
      items: [
        `第5章（原子）を、会話つきの20ステージにしました。レントゲン、ベクレル、キュリー夫妻、J.J.トムソン、ラザフォード、ウィルソン、ボーアとパウリの論争、ユーリー、チャドウィック、アンダーソン、湯川秀樹、マイトナー、フェルミが登場します。最後はキュリーとの対決です。`,
      ],
    },
    {
      id: `2026-12-01s`,
      date: `2026-12-01`,
      title: `物理学の旅 第4章「光は波か粒か」を作り直しました`,
      items: [
        `第4章（波）を、会話つきの20ステージにしました。ニュートンとホイヘンスの論争、レーマー、クラドニ、ヤング、フレネルとポアソン、フラウンホーファー、ドップラー、フィゾーとフーコー、レイリー、マイケルソンが登場します。最後はヤングとの対決です。`,
      ],
    },
    {
      id: `2026-12-01r`,
      date: `2026-12-01`,
      title: `物理学の旅 第3章「見えない力の場」を作り直しました`,
      items: [
        `第3章（電磁気）を、会話つきの20ステージにしました。ギルバート、フランクリン、クーロン、ガルヴァーニとボルタ、エルステッド、アンペール、オーム、ファラデー、ヘンリー、ケルビン、マクスウェル、ヘルツ、エジソンとテスラが登場します。`,
        `考える問題・論争・発見の実験・再現実験・対戦があり、最後はファラデーとの対決です。`,
      ],
    },
    {
      id: `2026-12-01q`,
      date: `2026-12-01`,
      title: `基礎粒子を分野のカードに`,
      items: [
        `電子・陽子・中性子は「原子」、光子は「波」の分野のカードになりました。その分野の対戦で、市場に並びます（常設の山の基礎粒子はなくなりました）。`,
        `これに合わせて、大発見を見直しました。8種は同じ分野のカードで作れる組み合わせに変わり、3種（太陽電池・ファラデー効果・ビッグバン元素合成）は、新しい大発見「太陽熱発電」「誘導加熱（IH）」「宇宙の晴れ上がり」に入れかわりました。大発見は全部で100種のままです。`,
        `図鑑の記録は、新しい組み合わせに合わせて自動で直します（なくなった3種の記録は消えます）。`,
      ],
    },
    {
      id: `2026-12-01p`,
      date: `2026-12-01`,
      title: `大差がつきにくくなりました（破壊の点・追い上げ）`,
      items: [
        `相手のカードを壊して入る点は、1ターンに1点までになりました（2体以上壊しても+1点）。`,
        `トップと5点以上離れている人は、ターンのはじめに+1Jもらえます。`,
        `シミュレーションでは、10点以上の大差で終わる試合が、2人対戦で約50%→約32%、4人対戦で約16%→約4%に減りました。`,
      ],
    },
    {
      id: `2026-12-01o`,
      date: `2026-12-01`,
      title: `力を上げるカードの対象を選べるように`,
      items: [
        `自分の粒子の力を上げる効果（てこ・モーターなど）は、粒子が2体以上いるとき、どれに使うかを選べるようになりました（前はいちばん力の強い粒子に自動で決まっていました）。`,
      ],
    },
    {
      id: `2026-12-01n`,
      date: `2026-12-01`,
      title: `持ち越すJは「半分を切り上げ」に`,
      items: [
        `使わずに余ったJは、半分を次のターンに持ち越します。端数は切り上げになりました（たとえば5J余ったら3J。前は切り捨てで2J）。`,
      ],
    },
    {
      id: `2026-12-01m`,
      date: `2026-12-01`,
      title: `基礎粒子だけで作れる研究テーマをなくしました`,
      items: [
        `常設の山（電池などと、陽子・中性子・電子・光子の基礎粒子）と最初のデッキだけで作れる大発見は、研究テーマに選ばれなくなりました。1周目から作れてしまい、序盤の差がつきすぎていたためです。`,
        `研究テーマは、市場かテーマの棚のカードが少なくとも1枚必要なものだけになります。`,
      ],
    },
    {
      id: `2026-12-01l`,
      date: `2026-12-01`,
      title: `スクロールをさらに減らしました・テーマの材料の告知・アプリにする`,
      items: [
        `スマホのブラウザ（アドレスバーのある状態）でも、ホームが1画面に収まるように、タイトルとカードの間をつめました。`,
        `物理学の旅と詰めパズルは、ステージを番号つきの小さなタイルにしました。実績はグループごと、設定は「表示・音・遊び・その他」、オンライン対戦は「部屋を作る・部屋に入る」のタブに分けました。図鑑ははじめに「共通」を表示します（「すべて」は最後のボタン）。`,
        `研究テーマの材料が棚に並んだとき（4周目）、画面いっぱいで知らせます。「テーマ」のタブには、開くまで NEW の印がつきます。`,
        `ホームの右上の「アプリにする」と、設定の「その他」から、いつでもホーム画面にアイコンを追加できます（Androidやパソコンで、ブラウザが追加の案内を出さないときは、手順を表示します）。`,
      ],
    },
    {
      id: `2026-12-01k`,
      date: `2026-12-01`,
      title: `効果音とBGMを作り直し`,
      items: [
        `電子音っぽさを減らしました。弦をはじいた音・木琴のような音、鈴やコインの金属の響き、紙をめくる音・風を切る音などで作り、部屋の響き（残響）もつけています。`,
        `BGMの旋律も、はじいた弦の音に変えました。`,
      ],
    },
    {
      id: `2026-12-01j`,
      date: `2026-12-01`,
      title: `大発見を14種追加（全100種）`,
      items: [
        `新しいカードを材料にする大発見を14種足しました（全部で100種）。フーコーの振り子、人工重力、デュワー瓶、圧力鍋、電気めっき、回生ブレーキ、超音波検査、共鳴の実験、重水炉、人工核変換、ウラシマ効果、流星の電波観測、シュテルン＝ゲルラッハの実験、江崎ダイオード。`,
        `組み合わせは、物理学の旅や図鑑の「惜しい！」の手がかりを頼りに探してみてください。`,
      ],
    },
    {
      id: `2026-12-01i`,
      date: `2026-12-01`,
      title: `スクロールなしの画面・本当の値段の表示`,
      items: [
        `どの端末でも、なるべくスクロールしないで遊べるようにしました。ホームは1画面に収め、「一人で練習」の設定（人数・強さ・相手・分野）は、ボタンを押すと下から出るパネルにまとめました。`,
        `対戦の画面は、小さいスマホや横向きでも、カードの大きさを自動で合わせて画面に収まります。`,
        `図鑑などの一覧は、見出しと「もどる」を固定して、中身だけがスクロールします。`,
        `カードを買うときは、実際に払う値段を表示します。テーマの棚のように安くなるときは緑で、元の値段に線を引いて出します。`,
      ],
    },
    {
      id: `2026-12-01h`,
      date: `2026-12-01`,
      title: `物理学の旅 第2章・図鑑の更新・電池と観察`,
      items: [
        `物理学の旅の第2章「熱とは何か」を、会話つきの20ステージに作りなおしました。ボイル、ブラック、ワット、カルノー、ジュール、クラウジウス、マクスウェル、そしてボルツマンとの対決。`,
        `電池と観察（最初のデッキの基本カード）は、研究に使えなくなりました。毎ターンこれを研究するだけで強くなりすぎていたためです（シミュレーションで勝率61〜66%）。`,
        `それに合わせて、詰めパズル140問を作りなおしました。`,
        `図鑑：今回増えたカードにNEWの印をつけ、分野ごとに法則をまとめました。「研究者」のタブで、旅に出てくる研究者の似顔絵・業績・特技が見られます。`,
        `ホームと設定の画面のいちばん下に、版（いつの版か）を出すようにしました。`,
        `ホームのカードを、7分野から1枚ずつの7枚にしました。`,
      ],
    },
    {
      id: `2026-12-01g`,
      date: `2026-12-01`,
      title: `時代の法則・新しい法則とカード`,
      items: [
        `法則はカードで買うのではなく、「時代の法則」になりました。4周目・7周目・10周目…と3周ごとに、その分野の法則からランダムに1つが全員に効きます（前の法則と入れかわる）。`,
        `次に来る法則は、いつも画面の上に「⏳ 次の法則」として予告します。変わるときは大きく知らせます。`,
        `法則を各分野6つに増やしました（22枚追加：エネルギー保存の法則、フックの法則、熱力学第3法則、オームの法則、スネルの法則、ボーアの量子条件、等価原理 など）。`,
        `法則が研究市場から抜けた分、新しいカードを各分野3枚（21枚）足しました：鉄球、魔法瓶、ヒートポンプ、コイルガン、蓄電池、共鳴箱、エコー、中性子線源、宇宙ステーション、タイムカプセル、量子トンネル、スピン など。`,
        `後手がもらうJを、力学+3・相対論・宇宙+1に合わせ直しました。`,
      ],
    },
    {
      id: `2026-12-01f`,
      date: `2026-12-01`,
      title: `演出を大きく・CPUに Lv.11`,
      items: [
        `コインを投げる演出を大きくしました。画面を暗くして、大きなコインが回りながら落ちてきます。結果と、何のカードのコインかも大きく出します。`,
        `効果の「発動！」「不発」「打ち消し！」も、カードの絵に大きなはんこを押して見せるようにしました。演出は1つずつ順番に出て、タップで次へ進めます。`,
        `CPUの学習で、Lv.10に勝ち越す強さになったCPUを Lv.11 として追加しました。`,
        `強さの名前は、Lvが増えるたびに付けなおします（いちばん上がいつも「伝説の物理学者」）。`,
      ],
    },
    {
      id: `2026-12-01e`,
      date: `2026-12-01`,
      title: `選ぶ場面の案内を大きく・分かりやすく`,
      items: [
        `カードの効果で何かを選ぶとき（捨てる・廃棄する・攻撃する・ダメージを与える相手など）、どのカードの効果か（カードの絵と効果の文）と、何を選べばいいかを、大きな案内で出すようにしました。`,
        `ターンを終えるときの「攻撃できるカードがあります」は、攻撃できる相手がいるときだけ出すようにしました。`,
        `研究でカードを選ぶとき、カードを長押しすると効果が見られます（ふつうにタップすると選びます）。`,
        `効果の吹き出しと、発動・不発の知らせを、前の2倍くらい長く出すようにしました（タップで消せます）。`,
        `コンデンサーと熱力学第1法則は、余ったJを上限なしですべて持ち越せるようにしました。`,
      ],
    },
    {
      id: `2026-12-01d`,
      date: `2026-12-01`,
      title: `コインを投げる演出`,
      items: [
        `コインを投げる効果で、コインが回って表か裏が出る演出を入れました。2回投げるときは、2枚目も続けて見せます（2回のうちどちらかが表なら表）。`,
        `対戦の記録にも「コイン：裏→表（2回目で表）」のように残ります。`,
      ],
    },
    {
      id: `2026-12-01c`,
      date: `2026-12-01`,
      title: `効果の発動・不発が分かるように`,
      items: [
        `条件つきの効果（「実験台に○○があれば」、コイン、共鳴の回数、論文の追加点など）が、発動したら緑、しなかったら灰色で、理由といっしょに画面の上に出るようになりました。対戦の記録にも残ります。`,
        `相手に打ち消されたときは、赤で知らせます。`,
        `このお知らせを追加しました。ホームの「📢 お知らせ」から、いつでも読めます。`,
        `物理学の旅の対戦中、画面の上に「目標・条件・★の目標」と、今達成できているかを表示します。タップすると詳しく見られます。`,
      ],
    },
    {
      id: `2026-12-01b`,
      date: `2026-12-01`,
      title: `物理学の旅 第2版・第1章「巨人の肩の上で」`,
      items: [
        `見習い研究者のあなたと、研究ノートに住む案内役「ノート」の旅になりました。似顔絵と吹き出しの会話で物語が進みます（とばせます）。`,
        `第1章は20ステージ：ガリレオ、ケプラー、ホイヘンス、フック、ハレー、そしてニュートンとの対決。`,
        `新しいステージ：❓考える問題、🧪再現実験（決まった盤面で歴史の実験を再現）、🗣️論争（歴史上の論争を特別ルールの対戦で）。`,
        `旅の対戦では研究テーマを使いません。どの大発見も+2点で、見つけると研究ノートに残ります。`,
        `対戦の前に、研究ノートの大発見を1枚デッキに持ちこめます。章をクリアした研究者は研究仲間になり、特技を1回使えます。`,
        `研究者は得意のカードを1枚持って始めます（旅の中だけ）。第2〜7章は、順に書きなおしていきます。`,
      ],
    },
    {
      id: `2026-12-01a`,
      date: `2026-12-01`,
      title: `ルールの見直しとカードの調整`,
      items: [
        `ふつうの対戦（練習・オンライン）で大発見になるのは研究テーマだけになりました。作り方を覚えているだけで有利にならないようにするためです。大発見を探す楽しみは「物理学の旅」で。`,
        `研究テーマは早い者勝ちをやめ、だれでも1回ずつ作れます。テーマの研究は1J（ふつうは2J）。`,
        `3人・4人の対戦では、攻撃できるのは両隣の人だけになりました。`,
        `使わずに余ったJの半分を、次のターンに持ち越せます（コンデンサー・熱力学第1法則は目減りなし）。`,
        `シミュレーションで、41枚のカードの値段を調整しました。後手がもらうJも分野ごとに合わせ直しました。`,
        `「次にすることの案内」は、はじめは出さない設定にしました（設定で出せます）。`,
      ],
    },
    {
      id: `2026-11-30d`,
      date: `2026-11-30`,
      title: `研究者キャラ・詰めパズル・実績・物理学の旅`,
      items: [
        `研究者キャラ7人（ニュートン、ボルツマン、ファラデー、ヤング、キュリー、アインシュタイン、シュレーディンガー）。似顔絵と、それぞれの戦い方があります。`,
        `コンピューターの強さを Lv.1〜10 から選べます。`,
        `🧩詰めパズル140問（7分野×20問）。必ず解けることをプログラムで確かめています。`,
        `🏅実績と称号（32個）。図鑑を全部埋めると、カードの縁を金色にできます。`,
        `オンライン：ターンの制限時間（なし・60秒・120秒）、読み込み直したときの「対戦にもどる」、コンピューターを入れた対戦。`,
      ],
    },
    {
      id: `2026-11-30c`,
      date: `2026-11-30`,
      title: `遊びやすさ・演出・音`,
      items: [
        `結果の画面を作り直しました（点の内訳のグラフ、この対戦の大発見）。`,
        `ほかの人の大発見はスポットライトで、自分の大発見は「図鑑に登録！」の判子で見せます。`,
        `コンピューターのターンは、盤面の上の細い帯に出すようにしました。`,
        `BGMと効果音をつけました（音量は設定で別々に変えられます）。`,
        `PCではカードにマウスを乗せると大きく見えます。文字の大きさを選べます。記録の書き出し・読み込みで別の端末に移せます。`,
        `チュートリアルを19段階にして、攻撃と研究を実際にやってみるようにしました。図鑑に全部のカードを載せました。`,
        `物理の説明を見直して、19か所を直しました。`,
      ],
    },
    {
      id: `2026-11-30b`,
      date: `2026-11-30`,
      title: `7分野・1分野対戦`,
      items: [
        `分野が7つになりました：力学・熱・電磁気・波・原子・相対論・宇宙・量子。対戦の前に分野を選べます（おまかせ・ミックスも）。`,
        `カードは232種類、大発見は86種類。新しいカードと大発見にも絵をつけました。`,
        `新しい言葉：【予約】（何ターンか後に起きる）、【未確定】（量子：2つの状態のどちらかに確定する）。【半減期】は決まったターンに崩壊するようになりました。`,
        `研究テーマ（対戦の最初に発表される大発見）と、「惜しい！」の手がかりを入れました。`,
      ],
    },
    {
      id: `2026-11-30a`,
      date: `2026-11-30以前`,
      title: `これまでの主な変更`,
      items: [
        `見た目を3種類（重厚な実験室・ポップ・SF研究所）から選べるようにしました。アイコンとカードの絵を描き直しました。`,
        `大発見のイラスト、表示の崩れの修正、スマホの横画面への対応。`,
        `カードの組み合わせ（相互作用）が起きやすくなるよう、カードとコンピューターの考え方を見直しました。`,
        `アプリとしてホーム画面に追加できるようにしました（PWA）。図鑑、遊び方、オンライン対戦を作りました。`,
      ],
    },
  ],
  Ui = `pl-news-seen`;
function Wi() {
  try {
    return localStorage.getItem(Ui) !== Hi[0].id;
  } catch {
    return !1;
  }
}
function Gi() {
  try {
    localStorage.setItem(Ui, Hi[0].id);
  } catch {}
}
var oa = {
    毎ターン: `実験台に置いてある間、自分のターンのはじめに毎回起こる。`,
    速攻: `出したそのターンから攻撃できる（ふつうは出した次のターンから）。そのかわり、出したターンには片づけ（捨て札へ）できない。`,
    加速: `自分のターンのはじめに力+1（最大+3まで）。力がはたらき続けて速くなるイメージ。`,
    慣性: `相手の効果で力を下げられない（運動の状態を保つ）。`,
    共鳴: `【共鳴N】：共鳴カウンターがN以上あれば、N個使って、あとの効果も起こる。共鳴カウンターは、自分のターンに波カードを出すと増え（ふつうは+1）、次のターンにも残る（上限10。自分のターンのはじめに1減る）。波の対戦では、1ターンに4つまで（1枚につき力・耐久それぞれ2まで）、カウンター1つで自分のカードの力+1（このターン）か耐久+1（次の相手のターンの終わりまで）にできる。`,
    半減期: `【半減期N】：出してからN回目の自分のターンのはじめに崩壊し、捨て札へ。原子の対戦では、崩壊すると持ち主に+1点（壊されたら、壊した人の点）。`,
    予約: `【予約N】のあとの効果は、すぐには起きず、N回あとの自分のターンのはじめに起きる。`,
    未確定: `量子の粒子は【未確定】で出る。次の自分のターンのはじめ（または「測定」などで）確定する。未確定でも攻撃できるが、攻撃するときにコインを投げ、表なら当たり。未確定の粒子への攻撃もコインで、表なら当たり。`,
    放出: `【放出】：量子論の粒子の準位を、自分のターンに好きな段数下げると、下げた段数だけ効果が起こる（1体1ターンに1回）。攻撃で準位を使ったときは起きない。`,
    準安定: `【準安定】：自然放出（自分のターンのはじめに準位が1段下がる）が起きない。励起したまま長く残る状態。`,
    準位: `準位：量子論の粒子のエネルギーの段。力＝もとの力（0）＋今の準位。1J・カードの効果・攻撃を受けて生き残ることで上がり（励起）、【放出】・攻撃・自然放出で下がる。上限はカードごとに決まっている。`,
    崩壊: `【半減期】で崩壊したときに起こる効果。`,
    誘導: `相手のターンに、相手が決まった行動（カードを出す・実験を使う・攻撃するなど）をしたときに起こる効果。磁石が変化に反応して電流を生むイメージ。`,
    回路: `回路の装置。「回路1つにつき」と書かれたカードは、自分の実験台の【回路】の数だけ効果が大きくなる。`,
    放射線: `【放射線N】自分のターンのはじめに、相手の粒子と装置すべてにNダメージ（相手の【遮へい】で1減る）。`,
    遮へい: `自分の粒子・装置が受ける放射線のダメージを1減らす。`,
    燃料: `【燃料N】出してからN回目の自分のターンのはじめに燃料が切れて、捨て札へ。`,
    ターンの終わり: `自分のターンの終わりに起こる効果。`,
    待ちぶせ: `自分のターンに使って捨て札に置く。相手の次のターンの間に条件が起きたら、1回だけ効果が起こる。`,
    電荷攻撃: `【電荷攻撃N】電気の粒子。力は0で、電荷1につき力+1（N個まで）。自分のターンに粒子をタップして電荷をためるか、攻撃するときに使う。ためた力は1回攻撃するまで残り、力3以上ならターンの終わりに計測される。`,
  },
  sa = [
    [
      `エントロピー`,
      `何の効果もない「使えないカード」。手札に来ると邪魔になる。捨てる（廃棄する）ことはできず、相手に移すしかない（熱力学第2法則）。`,
    ],
    [`廃棄`, `カードをゲームから取り除くこと。弱いカードを廃棄すると、強いカードを引きやすくなる。`],
    [`電荷をもつ粒子`, `電子・陽子・イオン・α粒子・ミュー粒子・陽電子。電気・磁気の法則の対象になる。`],
    [`フェルミ粒子`, `電子・陽子・中性子・クォーク・ミュー粒子・陽電子。`],
    [`DP`, `点（発見ポイント）。24点を先にめざす。`],
    [`コインを投げ`, `2回投げて、どちらかが表なら表（表になる確率は3/4）。`],
  ],
  ca = {
    energy: `⚡ エネルギー源：出すとJ（エネルギー）が手に入る。Jはカードを買う・研究するのに使う。使ったら捨て札へ。`,
    particle: `● 粒子：実験台に残る。力（赤）と耐久（青）をもつ。力3以上なら、ターンの終わりに自動で計測されて+1点。攻撃もできる（出した次のターンから）。`,
    device: `⚙ 装置：実験台に残り、【毎ターン】の効果を出し続ける。耐久をもち、攻撃されると壊れることがある。`,
    experiment: `⚗ 実験：1回だけ効果を使って、捨て札へ。`,
    law: `§ 法則：はじめから場にあり、全員のルールを変える。3周ごとに時代が変わって、次の法則に入れかわる。`,
    paper: `✎ 論文：買ったときにすぐ点が入る（1人1枚まで）。デッキに入ったあとは、引いても何も起こらない。`,
    entropy: `∿ エントロピー：何の効果もない。手札をふさぐ。「削る」でも外せない（熱の分野のルール）。`,
    junk: `✖ いらないカード：何の効果もない。手札をふさぐ。2Jの「削る」でデッキから外せる。`,
  };
function la(e) {
  let t = s(e),
    n = [];
  (ca[t.type] && n.push(ca[t.type]),
    t.power != null &&
      n.push(
        `<span class="gpw">${t.power}</span> 力：攻撃したときのダメージ。粒子は力3以上なら、ターンの終わりに自動で計測されて+1点。`,
      ),
    t.hp != null &&
      n.push(
        `<span class="ghp">${t.hp}</span> 耐久：このターンに受けたダメージの合計がこれ以上になると壊れる。`,
      ));
  let r = t.text ?? ``,
    i = new Set();
  for (let e of r.matchAll(/【([^】]+)】/g)) {
    let t = e[1].replace(/\d+$/, ``);
    oa[t] && !i.has(t) && (i.add(t), n.push(`<b>【${g(t)}】</b>${oa[t]}`));
  }
  for (let [e, t] of sa) r.includes(e) && n.push(`<b>${g(e)}</b>：${t}`);
  return n.length
    ? `<details class="gloss" open><summary>このカードの読み方</summary><ul>${n.map((e) => `<li>${e}</li>`).join(``)}</ul></details>`
    : ``;
}
var ua = (e, t) => `<div class="lg"><div class="lk">${e}</div><div>${t}</div></div>`,
  da = [
    {
      title: `どんなゲーム？`,
      body: () => `<p>あなたは研究チームのリーダー。<b>エネルギー（J）</b>を集めてカードを買い、自分のデッキ（カードの山）を少しずつ強くしながら、<b>点（DP）</b>を集めます。</p>
      <div class="gbig">先に <b>24点</b> 以上集めた人が出たら、その周の終わりで一番点の多い人の勝ち</div>
      <p><b>点の取り方は4つ</b></p>
      <ol><li><b>計測</b>：実験台の<b>力3以上の粒子</b>は、自分のターンの終わりに自動で計測されて、1体につき+1点（📏の印）。強化カードで力を上げた分も数える</li>
      <li><b>壊す</b>：相手の粒子・装置を壊すと+1点（何体壊しても、そのたびに+1点）</li>
      <li><b>研究</b>：同じ分野・同じ種類の2枚を組み合わせて<b>◆発見</b>を作ると+1点。<b>研究テーマ</b>の組み合わせなら<b>★大発見</b>で+2点</li>
      <li><b>論文を買う</b>：買った瞬間に点が入る。点は自分が作った大発見の数（2まで）。1人1枚まで。論文は1枚買われるたびに、次の論文が1J高くなる</li></ol>
      <p class="small">分野やカードによっては、ほかにも点が入ります（原子の崩壊、流体の【出口】、「DP+」と書かれたカードなど）。</p>`,
    },
    {
      title: `カードの見方`,
      body: () => `<div class="gcard">${v(`M06`)}</div>
      ${ua(`<span class="gcoin">5</span>`, `<b>値段</b>：買うのに必要なJ。カードを<b>出す</b>のはタダ。`)}
      ${ua(`<span class="gpw">3</span>`, `<b>力</b>：攻撃したときのダメージ。3以上ならターンの終わりに計測（+1点）。`)}
      ${ua(`<span class="ghp">1</span>`, `<b>耐久</b>：受けたダメージの合計がこれ以上になると壊れる。`)}
      ${ua(`● 粒子`, `<b>種類</b>（7種類。次のページ）`)}
      ${ua(`力学`, `<b>分野</b>と枠の色（9分野。分野ごとに色がちがう）`)}
      ${ua(`【速攻】`, `<b>効果</b>。【 】の言葉は、カードを開くと下に説明が出ます。`)}
      <p class="small">いちばん下の小さな文字は、そのカードの物理の説明です。</p>`,
    },
    {
      title: `ターンの流れ`,
      body: () => `<ol class="flow">
      <li><b>手札が5枚</b>ある状態で始まる（1周目の手札は、そのうち<b>4枚が電池</b>）</li>
      <li><b>カードを出す</b>（何枚でも・タダ）。電池などを出してJを集める。粒子・装置は実験台へ</li>
      <li><b>買う</b>：集めたJでカードを買う（何枚でも）。買ったカードは<b>捨て札</b>へ。買う場所は、<b>研究市場</b>（5枚並ぶ）・<b>常設の山</b>（いつでも同じカード）・<b>闇市</b>（市場にない分野のカードが、割高な値段で何枚でも）</li>
      <li><b>研究</b>（1ターンに1回・2J）</li>
      <li><b>攻撃</b>：実験台の粒子が1体ずつ攻撃できる</li>
      <li><b>ターン終了</b>：力3以上の粒子が<b>計測</b>されて点が入る。残った手札と使ったカードは捨て札へ（手札のカードを長押し〔パソコンはクリック〕して<b>「📌次のターンに残す」</b>を付けた1枚だけは、手札に残る）。手札が5枚になるまで山札から引く。余ったJは消える</li></ol>
      <div class="gbig">山札が足りなくなったら、捨て札を混ぜて<b>山札の下</b>に入れる（1回目だけは山札全体を混ぜる。それ以外で山札は混ぜない）。<br>→ 買ったカードは、そのうち手札に回ってくる</div>
      <p class="small">だから「強いカードを買うほど、デッキ全体が強くなる」のがこのゲームの基本です。</p>
      <p class="small">先に動く人が有利にならないように、後の番の人は最初のターンにJを少し多くもらえます（2人の対戦では分野によって1〜4J。3人・4人では後の番ほど少し多め）。</p>`,
    },
    {
      title: `カードの種類`,
      body: () => {
        let e = (e, t, n, i) =>
          `<div class="gtype">${r(e, {})}<div><b>${t}</b><span class="where">${n}</span><br>${i}</div></div>`;
        return (
          e(`N01`, `⚡ エネルギー源`, `使ったら捨て札`, `出すとJが手に入る。デッキの土台。`) +
          e(
            `M06`,
            `● 粒子`,
            `実験台に残る`,
            `力と耐久をもつ。力3以上なら毎ターンの終わりに+1点。攻撃もできる。`,
          ) +
          e(`M11`, `⚙ 装置`, `実験台に残る`, `【毎ターン】の効果を出し続ける。実験台は5枚まで。`) +
          e(`N02`, `⚗ 実験`, `使ったら捨て札`, `1回だけの効果。`) +
          e(`M20`, `§ 法則`, `全員で共有`, `全員のルールを変える。3周ごとに入れかわる。`) +
          e(
            `N04`,
            `✎ 論文`,
            `デッキに入る`,
            `買った瞬間に点（1人1枚まで）。そのあとは引いても何も起こらない。`,
          ) +
          e(
            `JM`,
            `✖ いらないカード`,
            `デッキに入る`,
            `使えないカード（摩擦損失・ジュール熱・放射性廃棄物・宇宙ごみ）。2Jの「削る」で外せる。熱のエントロピーだけは削れない。`,
          )
        );
      },
    },
    {
      title: `9つの分野`,
      body: () => `<div class="gbig">対戦の前に<b>分野を1つ</b>選びます（おまかせも選べる）。市場にはその分野のカードが並び、分野ごとに<b>テーマ</b>と<b>特別ルール</b>がちがいます。はじめて選んだ分野では、その分野のチュートリアルが始まります。</div>
      <div class="gfield" style="--fc:var(--f-mech)"><b>力学</b>　力を高めて、計測と破壊で点にする。<br><small>特別ルール：力5以上の粒子の計測は<b>+2点</b>。</small></div>
      <div class="gfield" style="--fc:var(--f-heat)"><b>熱</b>　<b>エントロピー</b>（使えないカード）の押し付け合い。押し付けた数で強くなるカードも。<br><small>特別ルール：エントロピーは<b>削れない</b>（カードの効果でだけ消せる）。</small></div>
      <div class="gfield" style="--fc:var(--f-elec)"><b>電気</b>　<b>電荷</b>をためて<b>放電</b>する／装置をつないで<b>回路</b>にする。<br><small>特別ルール：電気の粒子は力0。<b>電荷1につき力+1</b>（カードごとの上限まで。放電だけ上限なし）。ためた力は1回攻撃するまで残る。ターンの終わりに、余ったJを電荷にためられる。<b>自分のターンに1回、電荷2ごとに+1J</b>にできる（電荷の丸をタップ）。</small></div>
      <div class="gfield" style="--fc:var(--f-mag)"><b>磁気</b>　磁石の<b>N極・S極</b>と並べ方／相手の動きに反応する<b>【誘導】</b>／反発と入れかえ。<br><small>特別ルール：極は置いたら変わらない（電磁石だけ変えられる）。となりが<b>引き合えば力+1</b>、<b>反発すれば耐久+1</b>。3枚以上つながった列はさらに+1。引き合い・列で上がった力は<b>計測には数えない</b>（攻撃には効く）。シールドはない。</small></div>
      <div class="gfield" style="--fc:var(--f-wave)"><b>波</b>　波カードを続けて出して<b>共鳴カウンター</b>をためて<b>【共鳴N】</b>のおまけを取る／干渉・逆位相で相手のカウンターを減らす。<br><small>特別ルール：共鳴カウンターに上限はない。1ターンに4つまで（1枚につき力・耐久それぞれ2まで）、カウンター1つで自分のカードの<b>力+1（このターン）</b>か<b>耐久+1（次の相手のターンの終わりまで）</b>にできる。</small></div>
      <div class="gfield" style="--fc:var(--f-atom)"><b>原子</b>　<b>【半減期】</b>の粒子の崩壊（壊されても崩壊する）／<b>【放射線】</b>（相手の粒子・装置すべてに毎ターンダメージ）と遮へい。<br><small>特別ルール：崩壊すると持ち主に<b>+1点</b>。</small></div>
      <div class="gfield" style="--fc:var(--f-rel)"><b>相対論・宇宙</b>　<b>【予約】</b>で未来のターンに大きな効果を起こす。<br><small>特別ルール：1ターンに1回、<b>1J</b>で予約を1ターン早められる（時計のボタン。法則「等価原理」で0Jになることも）。</small></div>
      <div class="gfield" style="--fc:var(--f-fluid)"><b>流体</b>　実験台は左→右のパイプ。<b>圧力💧</b>がターンの終わりに1つ右へ流れ、右端から<b>出口</b>へ出て【出口】の効果（水車＝点・ジェット噴射口＝攻撃・タービン＝J）／右端に【出口】がなければ圧力は次のターンに消える／5以上で<b>乱流</b>（5以上のカードは圧力0・実験台すべて耐久−1・ごみ詰まり）／せき止め・渦・サイフォンで相手の流れを邪魔。</div>
      <div class="gfield" style="--fc:var(--f-qnt)"><b>量子論</b>　粒子の力＝今の<b>準位</b>。1J・カード・ぶつかりで<b>励起</b>して計測／<b>【放出】</b>で準位を下げて効果／自然放出で毎ターン1段下がる（【準安定】は下がらない）／消光・光の横取りで相手の準位を下げる。</div>`,
    },
    {
      title: `【 】の言葉`,
      body: () => `<dl class="gdl">${Object.entries(oa)
        .map(([e, t]) => `<dt>【${g(e)}】</dt><dd>${t}</dd>`)
        .join(``)}
      <dt>エントロピー</dt><dd>${sa[0][1]}</dd><dt>廃棄</dt><dd>${sa[1][1]}</dd></dl>`,
    },
    {
      title: `研究と大発見`,
      body: () => `<p><b>🧪研究</b>：2Jを払い、手札・実験台・捨て札から2枚を選んで組み合わせ、新しいカードを1枚作ります（1ターンに1回）。</p>
      <ul><li>使えるのは<b>同じ分野・同じ種類の2枚</b>だけ（粒子＋粒子、装置＋装置、実験＋実験、エネルギー源＋エネルギー源）。常設の山のカード（ノート・論文など）は使えない</li>
      <li>使った2枚はなくなり、新しいカードが山札の<b>いちばん下</b>に入る</li>
      <li>ふつうは銀の枠の<b>◆発見</b>：2枚の効果を<b>両方とも</b>もつカード（力・耐久は2枚の大きいほう）。その対戦で初めての組み合わせなら<b>+1点</b></li>
      <li>研究テーマの組み合わせなら、キラキラの<b>★大発見</b>（+2点）。発見と同じ効果に、大発見だけの<b>★特別な効果</b>が加わる。大発見のカードには材料が書いてある</li></ul>
      <div class="gbig">点になる大発見は<b>研究テーマだけ</b>。<br>作り方を覚えているだけで有利にならないようにしています</div>
      <p><b>研究テーマ</b>：対戦ごとに<b>3つ</b>の大発見が、材料つきで発表されます（対戦画面の「テーマ」タブ）。作る大変さは、易しいものから難しいものまでそろえてあります。<b>4周目から</b>作れて、<b>だれでも1回ずつ</b>。テーマの研究は<b>1J</b>（ふつうは2J）。4周目より前にテーマの組み合わせを研究すると、ふつうの発見（試作）になります。材料は研究市場や闇市で買えるほか、<b>4周目から</b>テーマのタブの棚に<b>人数分</b>並びます。棚に並んだ周（4周目）は、同じ材料を<b>1人1枚まで</b>しか棚から買えません。次の周からは、残りを何枚でも買えます。</p>
      <p><b>大発見の数</b>：9分野×12種＝108種類。研究テーマで作った大発見は<b>図鑑</b>にのり、作り方もわかります。</p>
      <p><b>削る（2J）</b>：手札の<b>いらないカード</b>（摩擦損失・ジュール熱など）をタップして「削る」を押すと、2Jでそのカードをデッキから取り除けます（1ターンに1回）。エントロピーは削れません。いらないカードを減らすと、強いカードを引きやすくなります。</p>
      <p><b>シールド</b>：ターンの終わりに、余ったJで自分の実験台のカード1枚（粒子か装置）の耐久を上げられます（1Jにつき+1、最大+2）。効くのは相手のターンのあいだだけです。<b>シールドを張ると、Jは持ち越せません</b>（持ち越すか、シールドか、どちらか一方）。ダメージ以外の効果（直接取り除く効果など）は防げません。</p>
      <p><b>追い上げ</b>：トップと<b>5点以上</b>離れている人は、ターンのはじめに<b>+1J</b>もらえます。</p>
      <p><b>そのほか</b>：使わずに余ったJは、<b>半分（端数は切り上げ。5Jなら3J）</b>を次のターンに持ち越せます。3人・4人の対戦では、攻撃できるのは<b>両隣の人</b>だけです。</p>
      <p class="small">コンピューターも、図鑑の答えは知りません。知っているのは研究テーマと、その対戦で作られた組み合わせだけです。</p>
      <p class="small">法則・論文・いらないカード・エントロピーと、研究で作ったカードは、研究には使えません。</p>`,
    },
    {
      title: `何を買えばいい？`,
      body: () => `<ol>
      <li><b>はじめはJを増やすカード</b>：その分野のエネルギー源（引くたびにJが増える）など。Jが増えると、強いカードが買えるようになる。</li>
      <li><b>次に粒子と強化</b>：力3以上の粒子は毎ターンの終わりに+1点。弱い粒子も、てこ・投石機などで力を上げれば点になる。分野ごとの作戦は「9つの分野」のページで。</li>
      <li><b>論文は大発見のあとに</b>：論文は1人1枚まで。大発見を作ってから買うと点が多い。</li>
      <li><b>学会発表で自分のテーマ</b>：常設の山の学会発表（5J、1人2枚まで）を買うと、その瞬間に<b>自分だけの研究テーマ</b>が1つ増える（カードはデッキに入らない）。ほかの人が同じ組み合わせで研究しても「試作」にしかならない。増えるテーマの順番は試合ごとに決まっていて全員同じ。材料は最初に発表されたときにテーマの棚に並ぶ。</li>
      <li><b>研究はこまめに</b>：同じ種類の2枚がそろったら、2Jで+1点。（電池・観察・常設カードは研究に使えない。いらなくなったら「削る」でデッキから外す）</li>
      <li><b>迷ったら</b>：買いたいカードをタップして、効果と「このカードの読み方」を読んでから決めよう。</li></ol>
      <p class="small">これはあくまで目安です。慣れてきたら、相手の動きを見て作戦を変えてみてください。</p>`,
    },
    { title: `分野ごとの勝ち筋`, body: () => ma() },
  ],
  fa = {
    mech: `力学`,
    heat: `熱`,
    elec: `電気`,
    mag: `磁気`,
    wave: `波`,
    atom: `原子`,
    rel: `相対論・宇宙`,
    qnt: `量子`,
  },
  pa = {
    econ: `Jを増やす`,
    dp: `点を取る`,
    aggro: `攻撃`,
    research: `研究`,
    unit: `粒子・装置を並べる`,
    synergy: `カードの組み合わせ`,
    buff: `強化`,
    paperLate: `終盤の論文`,
  };
function ma() {
  return `<p class="small">コンピューターどうしにたくさん対戦させて調べた、分野ごとの勝ちやすい戦い方です。研究が進むと、ここも自動で新しくなります。デッキ作りの「おすすめにする」と、相手のコンピューターのデッキ・作戦にも使っています。</p>${Object.keys(
    fa,
  )
    .map((e) => {
      let t = $t[e],
        n = {};
      for (let t of tn(e)) n[t] = (n[t] ?? 0) + 1;
      let r = Object.entries(n)
        .map(([e, t]) => `${g(s(e).name)}×${t}`)
        .join(`・`);
      if (!t?.games) return `<h3>${fa[e]}</h3><p class="small">まだ研究中です。おすすめのデッキ：${r}</p>`;
      let i = t.mul ?? {},
        a = Object.keys(pa)
          .filter((e) => (i[e] ?? 1) >= 1.15)
          .map((e) => pa[e]),
        o = Object.keys(pa)
          .filter((e) => (i[e] ?? 1) <= 0.87)
          .map((e) => pa[e]),
        c =
          a.length || o.length
            ? `${a.length ? `<b>${a.join(`・`)}</b>を大事にする` : ``}${a.length && o.length ? `。` : ``}${o.length ? `${o.join(`・`)}はほどほどに` : ``}`
            : `かたよらず、バランスよく`,
        l = new Set(d()),
        u = (t.top ?? [])
          .filter((e) => l.has(e.id))
          .slice(0, 4)
          .map((e) => `${g(s(e.id).name)}（平均${e.round}周目）`)
          .join(`・`);
      return `<h3>${fa[e]}</h3><ul>
      <li>最初のデッキ${en(e) ? `（研究で見つけたもの）` : ``}：${r}</li>
      <li>作戦：${c}</li>
      ${u ? `<li>買うとよく勝つカード：${u}</li>` : ``}
      <li>研究の回数：勝った人は平均${t.resWin ?? 0}回、負けた人は平均${t.resLose ?? 0}回</li></ul>`;
    })
    .join(``)}`;
}
function ha(e, t) {
  let n = da.length,
    r = da[e],
    i = da
      .map((t, n) => `<span class="${n === e ? `on` : ``}" data-a="guide" data-v="${n}"></span>`)
      .join(``),
    a =
      e < n - 1
        ? `<button class="btn" data-a="guide" data-v="${e + 1}">次へ →</button>`
        : t
          ? `<button class="btn gold" data-a="tutorial">練習対戦で試す →</button>`
          : `<button class="btn" data-a="close">閉じる</button>`;
  return `<div class="sheet guide"><div class="gstep">遊び方 ${e + 1}/${n}</div><h2>${r.title}</h2><div class="gbody">${r.body()}</div>
    <div class="gdots">${i}</div><div class="acts">${e > 0 ? `<button class="btn sub" data-a="guide" data-v="${e - 1}">← 前へ</button>` : `<button class="btn sub" data-a="close">閉じる</button>`}${a}</div></div>`;
}
var ga = [`#2f6fd0`, `#d1452f`, `#1f9a63`, `#8a4fd0`],
  _a = (e) => Math.round(e * 100);
function va(e) {
  let t = e.measureDp ?? 0,
    n = e.destroyDp ?? 0,
    r = e.researchDp ?? 0,
    i = e.themeDp ?? 0,
    a = e.paperDp ?? 0;
  return [
    [`計測`, t],
    [`破壊`, n],
    [`研究`, r],
    [`テーマ`, i],
    [`論文`, a],
    [`効果`, Math.max(0, e.dp - t - n - r - i - a)],
  ];
}
var ya = {
  計測: `粒子・装置を並べて、計測で点をこつこつ積み重ねる作戦`,
  破壊: `相手の粒子・装置を壊して点を取る、攻めの作戦`,
  研究: `カードを組み合わせて研究し、新しいカードや大発見で一気に点を取る作戦`,
  テーマ: `研究テーマの★大発見（+2点）を作って点を取りにいく作戦`,
  論文: `論文で点を稼ぐ作戦`,
  効果: `カードの効果で点を重ねる作戦`,
};
function ba(e) {
  let t = new Map(),
    n = (e) => {
      try {
        let n = s(e);
        t.has(n.name) || t.set(n.name, e);
      } catch {}
    };
  for (let t of e.s.players)
    for (let e of [
      ...t.bought,
      ...t.discovered,
      ...t.deck,
      ...t.hand,
      ...t.discard,
      ...t.played,
      ...t.field.map((e) => e.card),
    ])
      n(e);
  for (let e of [...d(), ...a]) n(e);
  return t;
}
function xa(e, t) {
  let n;
  return (n = e.text.match(/^(.+?)を買った/))
    ? { tag: `買った`, id: t.get(n[1]) }
    : (n = e.text.match(/^研究：(.+?)が生まれた/))
      ? { tag: e.kind === `discovery` ? `大発見` : `研究`, id: t.get(n[1]) }
      : (n = e.text.match(/^(.+?)を出した/))
        ? { tag: `出した`, id: t.get(n[1]) }
        : (n = e.text.match(/^(.+?)で(.+?)を攻撃/))
          ? { tag: `攻撃`, id: t.get(n[1]) }
          : (n = e.text.match(/^(.+?)を破壊した/))
            ? { tag: `破壊`, id: t.get(n[1]) }
            : null;
}
function Sa(e, t) {
  let n = e.s.players.length,
    r = {
      label: `終わり`,
      p: Array.from({ length: n }, (t, n) => +(n === e.s.winner)),
      logIdx: e.s.log.length,
      round: e.s.round,
      cur: -1,
      dp: e.s.players.map((e) => e.dp),
    };
  return e.s.finished && e.s.winner !== null ? [...t, r] : t;
}
function Ca(e, t) {
  let n = Sa(e, t),
    r = [];
  for (let t = 1; t < n.length; t++) {
    let i = n[t - 1],
      a = n[t],
      o = Math.max(...a.p.map((e, t) => Math.abs(e - i.p[t])));
    r.push({
      k: t,
      start: i.logIdx,
      actor: i.cur,
      round: i.round,
      from: i.p,
      to: a.p,
      logs: e.s.log.slice(i.logIdx, a.logIdx),
      swing: o,
    });
  }
  return r;
}
function wa(e, t, n) {
  let r = e.s.winner ?? 0,
    i = (e) => e.indexOf(Math.max(...e)),
    a = 0;
  for (let e = 1; e < t.length; e++) i(t[e].p) !== i(t[e - 1].p) && a++;
  let o = Math.min(...t.map((e) => e.p[r])),
    s = t.find((e) => e.p[r] === o),
    c = t.length;
  for (let e = t.length - 1; e >= 0 && i(t[e].p) === r; e--) c = e;
  let l = c < t.length ? t[c].round + 1 : e.s.round;
  return o < 0.3 && s
    ? `${n(r)}は${s.round + 1}周目に勝率${_a(o)}%まで追いこまれましたが、${l}周目から流れを取りもどして逆転しました。`
    : a >= 3
      ? `有利と不利が${a}回入れかわる接戦でした。最後にリードを取ったのは${l}周目の${n(r)}です。`
      : c <= Math.max(2, t.length / 4)
        ? `${n(r)}が早い段階でリードを取り、そのまま押し切りました。`
        : `中盤までは互角でしたが、${l}周目から${n(r)}が前に出て、そのまま逃げ切りました。`;
}
function Ta(e) {
  let t = va(e)
      .filter((e) => e[1] > 0)
      .sort((e, t) => t[1] - e[1]),
    n = [];
  if (t.length) {
    let [r, i] = t[0],
      a = `${ya[r]}（${r}で${i}点）`;
    (t[1] && t[1][1] >= e.dp * 0.25 && (a += `。${t[1][0]}（${t[1][1]}点）も合わせて使った`),
      n.push(a + `。`));
  }
  let r = e.bought.map((e) => s(e)).filter((e) => e.type !== `entropy`);
  if (r.length) {
    let e = r.reduce((e, t) => e + t.cost, 0) / r.length,
      t = [...r].sort((e, t) => t.cost - e.cost)[0];
    e >= 4.5
      ? n.push(
          `買ったカードは${r.length}枚。値段の高いカードを狙って、少ない枚数でデッキを強くしました（いちばんの買い物は「${t.name}」）。`,
        )
      : e <= 2.5
        ? n.push(`買ったカードは${r.length}枚。安いカードを多く買い、できることの数を増やしました。`)
        : n.push(
            `買ったカードは${r.length}枚。安いカードと高いカード（「${t.name}」など）を組み合わせてデッキを育てました。`,
          );
  } else n.push(`カードはほとんど買わず、はじめのデッキで戦いました。`);
  return (
    e.discovered.length &&
      n.push(`大発見「${e.discovered.map((e) => s(e).name).join(`」「`)}」を生み出しました。`),
    n.join(``)
  );
}
function Ea(e, t, n) {
  let r = e.actor;
  if (r < 0) return ``;
  let i = e.logs
      .filter((e) => e.player === r)
      .map((e) => xa(e, t))
      .filter((e) => !!e),
    a = e.logs
      .filter((e) => e.player === r && e.kind === `dp`)
      .reduce((e, t) => e + Number(t.text.match(/\+(\d+)点/)?.[1] ?? 0), 0),
    o = e.to[r] - e.from[r],
    c = [],
    l = i.filter((e) => e.tag === `大発見`),
    u = i.filter((e) => e.tag === `研究`),
    d = i.filter((e) => e.tag === `破壊`),
    f = i.filter((e) => e.tag === `買った` && e.id && s(e.id).cost >= 5),
    p = (e) => (e.id ? `「${s(e.id).name}」` : ``),
    m = e.logs.some((e) => e.player === r && e.kind === `discovery` && /点）/.test(e.text));
  if (
    (l.length
      ? c.push(
          m
            ? `大発見${l.map(p).join(``)}を生み出して、点が一気に伸びました`
            : `大発見${l.map(p).join(``)}を生み出しました（相手が先に見つけていたので、研究の点は入りませんでした）`,
        )
      : u.length && c.push(`研究で${u.map(p).join(``)}を作り、手札の力を高めました`),
    d.length && c.push(`相手の${d.map(p).join(``)}を壊して、相手の点の取り方をくずしました`),
    f.length && c.push(`${f.map(p).join(``)}を買って、デッキを強くしました（あとで効いてくる投資）`),
    a >= 3 && !l.length && c.push(`この番だけで+${a}点を取りました`),
    !c.length)
  ) {
    let e = i.filter((e) => e.tag === `買った`);
    e.length
      ? c.push(`${e.map(p).join(``)}を買って、次の番への準備を進めました`)
      : i.some((e) => e.tag === `出した`) && c.push(`カードを場に出して、点を取る形を整えました`);
  }
  let h = c.length ? `${n(r)}は${c.join(`。また、`)}。` : `${n(r)}はこの番、大きな動きができませんでした。`;
  o <= -0.08
    ? (h += `ただ、この番は点につながる形を作れず、相手に流れが傾きました。`)
    : o >= 0.15 && (h += `この一手で、勝率が${_a(e.from[r])}%から${_a(e.to[r])}%まで上がりました。`);
  let g = e.logs.filter((e) => e.player !== r && e.kind === `destroy`).length;
  return (g && (h += `相手の反撃で${g}枚が壊されました。`), h);
}
function Da(e, t) {
  return `<div class="hlband">${e.map((e, t) => `<i style="width:${(e * 100).toFixed(1)}%;background:${ga[t % 4]}"></i>`).join(``)}</div>
    <div class="hllab">${e.map((e, n) => `<span><em style="background:${ga[n % 4]}"></em>${g(t(n))} <b>${_a(e)}%</b></span>`).join(``)}</div>`;
}
function Oa(e, t, n, r) {
  let i = (t) =>
      e
        .map((e, r) => `${((300 * r) / Math.max(1, n - 1)).toFixed(1)},${(4 + 52 * (1 - e.p[t])).toFixed(1)}`)
        .join(` `),
    a = e[0]?.p.length ?? 0;
  return `<svg class="hlspark" viewBox="0 0 300 60" role="img" aria-label="勝率の動き">${t ? `<rect x="${((300 * (t.k - 1)) / Math.max(1, n - 1) - 3).toFixed(1)}" y="0" width="${(300 / Math.max(1, n - 1) + 6).toFixed(1)}" height="60" class="hlmark"/>` : ``}<line x1="0" x2="300" y1="30" y2="30" class="wpg mid"/>${Array.from({ length: a }, (e, t) => `<polyline points="${i(t)}" fill="none" stroke="${ga[t % 4]}" stroke-width="${t === r ? 2.5 : 1.5}"/>`).join(``)}</svg>`;
}
function ka(e, t) {
  let n = (e) => e.indexOf(Math.max(...e)),
    r = -1;
  for (let i = e.length - 1; i >= 0; i--)
    if (n(e[i].from) !== t) {
      r = i;
      break;
    }
  if (r < 0) {
    let n = -1;
    e.forEach((e, i) => {
      let a = e.to[t] - e.from[t];
      e.actor >= 0 && a > n && ((n = a), (r = i));
    });
  }
  let i = e[Math.max(0, r)];
  return {
    decider: i,
    scenes: e
      .filter((e) => e !== i && e.actor >= 0)
      .sort((e, t) => t.swing - e.swing)
      .filter((e, t) => t < 3 || (t < 4 && e.swing >= 0.08))
      .sort((e, t) => e.k - t.k),
  };
}
function Aa(e, t) {
  if (t.length < 2 || e.s.winner === null) return [];
  let { decider: n, scenes: r } = ka(Ca(e, t), e.s.winner),
    i = r.map((e, t) => ({ title: `大きく動いた場面 ${t + 1}（${e.round + 1}周目）`, k: e.k }));
  return (
    n && n.actor >= 0 && i.push({ title: `勝敗の決め手（${n.round + 1}周目）`, k: n.k }),
    i.sort((e, t) => e.k - t.k).map((e) => ({ title: e.title, logIdx: t[e.k - 1].logIdx }))
  );
}
function ja(e, t, n, i = new Map()) {
  if (t.length < 2 || e.s.winner === null) return [];
  let a = ba(e),
    o = Ca(e, t),
    c = e.s.winner,
    l = Sa(e, t),
    u = l.length,
    d = [],
    f = (e) =>
      [...new Set(e.bought)]
        .map((e) => s(e))
        .filter((e) => e.type !== `entropy`)
        .sort((e, t) => t.cost - e.cost)
        .slice(0, 3);
  d.push({
    title: `試合のまとめ`,
    html: `<p class="hlflow">${g(wa(e, t, n))}</p>${Oa(l, null, u, c)}
      ${e.s.players
        .map(
          (
            e,
          ) => `<div class="hlplayer"><h3><em style="background:${ga[e.idx % 4]}"></em>${g(n(e.idx))}${e.idx === c ? ` 👑` : ``}<b>${e.dp}点</b></h3>
        <p>${g(Ta(e))}</p>${
          f(e).length
            ? `<div class="hlcards">${f(e)
                .map((e) => `<div>${r(e.id, {})}<small>主な買い物</small></div>`)
                .join(``)}</div>`
            : ``
        }</div>`,
        )
        .join(``)}`,
  });
  let { decider: p, scenes: m } = ka(o, c),
    h = (e, t) => {
      let o = e.logs
          .filter((t) => t.player === e.actor)
          .map((e) => xa(e, a))
          .filter((e) => !!e?.id),
        s = new Set(),
        d = [`大発見`, `研究`, `買った`, `破壊`, `攻撃`, `出した`],
        f = o
          .filter((e) => {
            let t = e.tag + e.id;
            return !s.has(t) && (s.add(t), !0);
          })
          .sort((e, t) => d.indexOf(e.tag) - d.indexOf(t.tag))
          .slice(0, 6),
        p = e.logs
          .filter((e) =>
            [`buy`, `play`, `research`, `discovery`, `destroy`, `attack`, `dp`, `res`, `chain`].includes(
              e.kind ?? ``,
            ),
          )
          .slice(0, 7);
      return {
        title: t,
        html: `<p class="hlwhen">${e.round + 1}周目・${g(n(e.actor))}の番</p>
        <div class="hlba"><div><small>この番の前</small>${Da(e.from, n)}</div><div><small>この番のあと</small>${Da(e.to, n)}</div></div>
        ${f.length ? `<div class="hlcards">${f.map((e) => `<div>${r(e.id, {})}<small>${e.tag}</small></div>`).join(``)}</div>` : ``}
        <p class="hltext">${g(Ea(e, a, n))}</p>
        ${i.get(e.start) ? `<div class="rpnote ${i.get(e.start).cls}"><b>${g(i.get(e.start).head)}</b><div>${g(i.get(e.start).body).replace(/\n/g, `<br>`)}</div></div>` : ``}
        ${p.length ? `<details class="hllog"><summary>この番の記録</summary><ul>${p.map((t) => `<li>${g(t.player === e.actor ? `` : `（${n(t.player)}）`)}${g(t.text)}</li>`).join(``)}</ul></details>` : ``}
        ${Oa(l, e, u, c)}`,
      };
    };
  return (
    m.forEach((e, t) => d.push(h(e, `大きく動いた場面 ${t + 1}`))),
    p && p.actor >= 0
      ? d.push(h(p, `勝敗の決め手`))
      : p &&
        d.push({
          title: `勝敗の決め手`,
          html: `<p class="hltext">${g(n(c))}が${e.s.round}周目に勝ちを決めました。</p>${Oa(l, p, u, c)}`,
        }),
    d
  );
}
function Ma(e, t) {
  let n = e[t],
    r = e.map((e, n) => `<i class="${n === t ? `on` : ``}"></i>`).join(``);
  return `<div class="sheet hlsheet"><div class="hlhead"><span class="hlno">${t + 1} / ${e.length}</span><h2>🎬 ${g(n.title)}</h2></div>
    <div class="hlbody">${n.html}</div>
    <div class="hldots">${r}</div>
    <div class="acts"><button class="btn sub" data-a="hlprev"${t === 0 ? ` disabled` : ``}>← 前へ</button>${t < e.length - 1 ? `<button class="btn" data-a="hlnext">次へ →</button>` : `<button class="btn" data-a="hlclose">閉じる</button>`}</div></div>`;
}
var Na = `pl-gamerec-q`;
function Pa(e) {
  return {
    r: e.s.round,
    cur: e.cur.idx,
    f: e.s.players.map((t) => vn(e, t.idx).map((e) => Math.round(e * 1e3) / 1e3)),
  };
}
function Fa(e, t) {
  return {
    v: sn,
    build: t.build,
    mode: t.mode,
    user: t.user,
    fields: e.s.fields ?? [],
    rounds: e.s.round,
    winner: e.s.winner,
    order: e.s.order,
    target: e.s.params.target,
    seats: e.s.players.map((e) => ({
      name: e.name,
      human: t.humans.includes(e.idx),
      dp: e.dp,
      resigned: !!e.resigned,
      parts: {
        measure: e.measureDp ?? 0,
        destroy: e.destroyDp ?? 0,
        research: e.researchDp ?? 0,
        theme: e.themeDp ?? 0,
        paper: e.paperDp ?? 0,
      },
      bought: e.bought,
      discovered: e.discovered,
      research: e.researchCount,
      deck: [...e.deck, ...e.hand, ...e.discard, ...e.played, ...e.field.map((e) => e.card)],
    })),
    log: e.s.log.filter((e) => e.kind !== `info`).map((e) => [e.round, e.player, e.kind ?? ``, e.text]),
    snaps: t.snaps,
  };
}
function Ia() {
  try {
    return JSON.parse(localStorage.getItem(Na) ?? `[]`);
  } catch {
    return [];
  }
}
function La(e) {
  try {
    localStorage.setItem(Na, JSON.stringify(e.slice(-30)));
  } catch {
    try {
      localStorage.setItem(Na, JSON.stringify(e.slice(-5)));
    } catch {}
  }
}
var Ra = !1;
async function za() {
  if (!Ra && navigator.onLine) {
    Ra = !0;
    try {
      let e = Ia();
      for (; e.length;) {
        let { error: t } = await T.rpc(`submit_game`, { p_rec: e[0] });
        if (t) break;
        ((e = Ia().slice(1)), La(e));
      }
    } catch {
    } finally {
      Ra = !1;
    }
  }
}
function Ba(e) {
  let t = Ia();
  (t.push(e), La(t), za());
}
var Va = !1;
function Ha() {
  Va ||
    ((Va = !0),
    window.addEventListener(`online`, () => {
      za();
    }),
    setTimeout(() => {
      za();
    }, 5e3));
}
var Ua = {
  bolt: `<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/>`,
  flask: `<path d="M9 2h6v2h-1v5l5 9a3 3 0 0 1-2.6 4.5H7.6A3 3 0 0 1 5 18l5-9V4H9z" fill="currentColor" opacity=".22"/><path d="M9 2h6M10 4v5l-5 9a3 3 0 0 0 2.6 4.5h8.8A3 3 0 0 0 19 18l-5-9V4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 15h10" stroke="currentColor" stroke-width="2"/>`,
  check: `<path d="M4 12.5 9.5 18 20 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  book: `<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  scroll: `<path d="M6 3h11a2 2 0 0 1 2 2v13H8a2 2 0 0 0 0 4H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 8h7M8 12h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  close: `<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`,
  star: `<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="currentColor"/>`,
  ruler: `<rect x="2" y="8" width="20" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 8v4M10 8v3M14 8v4M18 8v3" stroke="currentColor" stroke-width="2"/>`,
  cards: `<rect x="7" y="3" width="12" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 6v13a2 2 0 0 0 2 2h9" fill="none" stroke="currentColor" stroke-width="2"/>`,
  cart: `<path d="M3 4h2l2.4 11h10.2L20 7H6.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9" cy="19" r="1.6" fill="currentColor"/><circle cx="17" cy="19" r="1.6" fill="currentColor"/>`,
  swords: `<path d="M4 4l10 10M14 18l4-4M16 16l4 4M20 4 10 14M10 18l-4-4M8 16l-4 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  clock: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 7v5l3 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  undo: `<path d="M9 5 4 10l5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 10h10a6 6 0 0 1 0 12h-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
  law: `<path d="M12 3v18M5 7h14M7 7l-3 7a3.5 3.5 0 0 0 6 0zM17 7l-3 7a3.5 3.5 0 0 0 6 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  atom: `<g fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/></g><circle cx="12" cy="12" r="2" fill="currentColor"/>`,
  globe: `<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
  gear: `<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  cap: `<path d="M12 4 1.5 9 12 14l10.5-5z" fill="currentColor"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M21 9.5v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  play: `<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>`,
  plus: `<path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
  arrow: `<path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  robot: `<rect x="4" y="7" width="16" height="12" rx="3" fill="currentColor"/><circle cx="9" cy="13" r="1.8" fill="#fff"/><circle cx="15" cy="13" r="1.8" fill="#fff"/><path d="M12 3v4" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="3" r="1.5" fill="currentColor"/>`,
  crown: `<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor"/>`,
  target: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>`,
  hand: `<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11V4a1.5 1.5 0 0 1 3 0v7V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 0 1 2.6-1.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`,
  dex: `<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 3v18" stroke="currentColor" stroke-width="2"/><path d="M14 8.5l.9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z" fill="currentColor"/>`,
  pad: `<rect x="2" y="7" width="20" height="11" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 10.5v4M5 12.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.5" cy="11.5" r="1.3" fill="currentColor"/><circle cx="18" cy="14" r="1.3" fill="currentColor"/>`,
  news: `<path d="M3 10v4h3l7 4V6L6 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  medal: `<path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z" fill="currentColor" opacity=".55"/><circle cx="12" cy="15" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 12l1 2h2l-1.6 1.3.6 2.2-2-1.3-2 1.3.6-2.2L9 14h2z" fill="currentColor"/>`,
  phone: `<rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 18.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
};
function Q(e, t = 20) {
  return `<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true">${Ua[e] ?? ``}</svg>`;
}
var Wa = {
    "⚡": `bolt`,
    "🧪": `flask`,
    "✓": `check`,
    "📜": `scroll`,
    "📘": `book`,
    "🛒": `cart`,
    "📚": `cards`,
    "📏": `ruler`,
    "⚔": `swords`,
    "🌐": `globe`,
    "🌍": `globe`,
    "📖": `dex`,
    "🎓": `cap`,
    "🕹": `pad`,
    "👑": `crown`,
    "🎯": `target`,
    "✋": `hand`,
    "📲": `phone`,
    "★": `star`,
  },
  Ga = RegExp(`(${Object.keys(Wa).join(`|`)})\uFE0F?`, `g`);
function Ka(e) {
  return e.replace(Ga, (e, t) => Q(Wa[t], 16));
}
var qa = `pl-decks`,
  Ja = {
    mech: `力学`,
    heat: `熱`,
    elec: `電気`,
    mag: `磁気`,
    wave: `波`,
    atom: `原子`,
    rel: `相対論・宇宙`,
    qnt: `量子`,
    fluid: `流体`,
  };
function Ya(e, t, n) {
  let r = t.trim();
  if (!r)
    for (let t = 1; ; t++) {
      let r = `${Ja[e] ?? e}デッキ${t}`;
      if (!n.includes(r)) return r;
    }
  if (!n.includes(r)) return r;
  let i = r.replace(/\d+$/, ``);
  for (let e = 2; ; e++) {
    let t = `${i}${e}`;
    if (!n.includes(t)) return t;
  }
}
function Xa() {
  let e;
  try {
    e = JSON.parse(localStorage.getItem(qa) ?? `{}`);
  } catch {
    return {};
  }
  for (let [t, n] of Object.entries(e)) {
    let e = [];
    for (let r of n.list ?? [])
      ((r.name = Ya(
        t,
        /^(.+)のデッキ$/.test(r.name) && Ja[t] && r.name === `${Ja[t]}のデッキ` ? `` : r.name,
        e,
      )),
        e.push(r.name));
  }
  return e;
}
function Za(e) {
  try {
    localStorage.setItem(qa, JSON.stringify(e));
  } catch {}
}
function Qa(e, t) {
  if (t.length !== 10) return `10枚にしてください（今${t.length}枚）`;
  let n = Zt(e),
    r = {};
  for (let e of t) r[e] = (r[e] ?? 0) + 1;
  for (let [e, t] of Object.entries(r)) {
    if (!(e in n)) return `入れられないカードがあります`;
    if (t > n[e]) return `枚数の上限をこえています`;
  }
  return null;
}
function $a(e) {
  let t = Xa()[e],
    n = t?.list[t.sel] ?? t?.list[0];
  return n && !Qa(e, n.cards) ? [...n.cards] : null;
}
function eo(e) {
  let t = {};
  for (let n of e) {
    let e = $a(n);
    e && (t[n] = e);
  }
  return t;
}
function to(e, t, n) {
  let r = Xa(),
    i = (r[e] ??= { list: [], sel: 0 }),
    a = i.list.filter((e, n) => n !== t).map((e) => e.name);
  if (((n = { ...n, name: Ya(e, n.name, a) }), t >= 0 && t < i.list.length)) i.list[t] = n;
  else {
    if (i.list.length >= 3) return;
    (i.list.push(n), (i.sel = i.list.length - 1));
  }
  Za(r);
}
function no(e, t) {
  let n = Xa(),
    r = n[e];
  r && (r.list.splice(t, 1), (r.sel = Math.max(0, Math.min(r.sel, r.list.length - 1))), Za(n));
}
function ro(e, t) {
  let n = Xa();
  n[e] && ((n[e].sel = t), Za(n));
}
var io = class {
    s;
    player;
    local;
    constructor(e, t, n) {
      ((this.s = e), (this.player = t), (this.local = n));
    }
    async next(e) {
      let t = this.s.decQ.get(this.player) ?? [];
      if (t.length) return t.shift();
      this.s.choosing.add(this.player);
      try {
        if (this.s.controls(this.player)) {
          if (this.s.replaying) {
            (this.s.ownAskDuringReplay(), await this.s.liveReady);
            let e = this.s.decQ.get(this.player) ?? [];
            if (e.length) return e.shift();
          }
          let t = await e();
          await this.s.send({ t: `dec`, p: this.player, v: t });
        }
        return await this.s.waitDecision(this.player);
      } finally {
        this.s.choosing.delete(this.player);
      }
    }
    async chooseTarget(e, t, n, r, i) {
      let a = await this.next(async () => (await this.local.chooseTarget(e, t, n, r, i))?.uid ?? null);
      return a === null ? null : (n.find((e) => e.uid === a) ?? null);
    }
    chooseHand(e, t, n, r) {
      return this.next(() => this.local.chooseHand(e, t, n, r));
    }
    chooseOpponent(e, t, n, r) {
      return this.next(() => this.local.chooseOpponent(e, t, n, r));
    }
    chooseState(e, t, n, r, i) {
      return this.next(() => this.local.chooseState(e, t, n, r, i));
    }
    wantsCancel(e, t, n, r) {
      return this.next(() => this.local.wantsCancel(e, t, n, r));
    }
    wantsCage(e, t, n, r) {
      return this.next(() => this.local.wantsCage(e, t, n, r));
    }
    choosePlacement(e, t, n) {
      return this.next(() =>
        this.local.choosePlacement
          ? this.local.choosePlacement(e, t, n)
          : Promise.resolve({ pole: `N`, pos: e.p(t).field.length }),
      );
    }
    chooseStore(e, t, n, r) {
      return this.next(() =>
        this.local.chooseStore ? this.local.chooseStore(e, t, n, r) : Promise.resolve(!1),
      );
    }
    chooseKeep(e, t, n) {
      return this.next(() =>
        this.local.chooseKeep ? this.local.chooseKeep(e, t, n) : Promise.resolve(null),
      );
    }
    chooseShield(e, t, n, r) {
      return this.next(() =>
        this.local.chooseShield ? this.local.chooseShield(e, t, n, r) : Promise.resolve(null),
      );
    }
    chooseOption(e, t, n, r, i) {
      return this.next(() =>
        this.local.chooseOption ? this.local.chooseOption(e, t, n, r, i) : Promise.resolve(0),
      );
    }
  },
  ao = class e {
    code;
    room;
    myIdx = -1;
    away = new Set();
    game = null;
    channel = null;
    rows = new Map();
    routed = new Set();
    applied = 0;
    decQ = new Map();
    decWait = new Map();
    replaying = !1;
    starting = !1;
    processing = !1;
    cpuSeats = new Map();
    cpuDriving = !1;
    cpuRid = new Map();
    cpuFace(e) {
      return this.cpuRid.get(e);
    }
    waiters = [];
    onChange = () => {};
    onRoom = () => {};
    onApplied = () => {};
    series = null;
    gameIdx = 0;
    recorded = new Set();
    deciders = [];
    onNewGame = null;
    holdCpu = !1;
    choosing = new Set();
    get seriesNeed() {
      return Number(/\|series=(\d)/.exec(this.room.seed)?.[1] ?? 1);
    }
    get target() {
      return Number(/\|target=(\d+)/.exec(this.room.seed)?.[1] ?? 24);
    }
    askPref = null;
    showOrder = null;
    constructor(e) {
      ((this.code = e.code),
        (this.room = e),
        (this.liveReady = new Promise((e) => {
          this.markLive = e;
        })));
    }
    present = new Set();
    presentUids = new Set();
    absentSince = new Map();
    myUid = w()?.uid ?? null;
    seatHere(e) {
      return this.present.has(e.cid) || (!!e.uid && this.presentUids.has(e.uid));
    }
    mine(e) {
      return e.cid === me() || (!!e.uid && e.uid === this.myUid);
    }
    presenceOk = !1;
    static DROP_SEC = 90;
    isAbsent(e) {
      let t = this.room.players[e];
      if (!t || this.mine(t)) return !1;
      let n = this.absentSince.get(t.cid);
      return n !== void 0 && Date.now() - n > 5e3;
    }
    droppedSeats() {
      if (!this.presenceOk) return [];
      let t = Date.now(),
        n = me();
      return this.present.has(n)
        ? this.room.players
            .map((e, t) => ({ pl: e, i: t }))
            .filter(
              ({ pl: n }) =>
                !this.mine(n) &&
                this.absentSince.has(n.cid) &&
                t - this.absentSince.get(n.cid) > e.DROP_SEC * 1e3,
            )
            .map(({ i: e }) => e)
        : [];
    }
    deckMap = new Map();
    ensureDeck = null;
    decksFor(e, t) {
      return Array.from({ length: t }, (t, n) => {
        let r = this.deckMap.get(n)?.[e];
        return r && !Qa(e, r) ? r : null;
      });
    }
    async exchangeDecks(e) {
      let t = (e) => e.map((e) => e.payload);
      this.myIdx >= 0 &&
        !t(e).some((e) => e.t === `decks` && e.idx === this.myIdx) &&
        (await this.send({ t: `decks`, idx: this.myIdx, decks: eo(m) }));
      let n = this.room.players.length;
      for (let e = 0; e < 360; e++) {
        let e = await fe(this.code);
        for (let n of t(e)) n.t === `decks` && this.deckMap.set(n.idx, n.decks ?? {});
        if (Array.from({ length: n }, (e, t) => t).every((e) => this.deckMap.has(e))) return;
        await new Promise((e) => setTimeout(e, 500));
      }
    }
    liveReady;
    markLive = () => {};
    ownAsk = null;
    ownAskDuringReplay() {
      this.ownAsk?.();
    }
    get isHost() {
      if (this.room.host === me()) return !0;
      let e = this.room.players.find((e) => e.cid === this.room.host);
      if (!e?.uid || e.uid !== this.myUid || !this.presenceOk || this.present.has(e.cid)) return !1;
      let t = me();
      return ![...this.present].some(
        (n) =>
          n !== t &&
          n !== e.cid &&
          n < t &&
          this.room.players.every((e) => e.cid !== n) &&
          this.sameUidPresent(n),
      );
    }
    sameUidKeys = new Map();
    sameUidPresent(e) {
      return this.sameUidKeys.get(e) === this.myUid;
    }
    get timeLimit() {
      return Number(/\|time=(\d+)/.exec(this.room.seed)?.[1] ?? 0);
    }
    async catchUp() {
      try {
        for (let e of await ce(this.code, Math.max(this.applied, ...this.rows.keys(), 0))) this.receive(e);
      } catch {}
    }
    controls(e) {
      return e === this.myIdx || (this.isHost && this.cpuSeats.has(e));
    }
    listen() {
      this.channel = oe(
        this.code,
        (e) => {
          ((this.room = e), this.onRoom(e));
        },
        (e) => this.receive(e),
        (e) => {
          let t = Date.now();
          ((this.presenceOk = !0),
            (this.present = new Set(e.map((e) => e.split(`~`)[0]))),
            (this.presentUids = new Set(e.map((e) => e.split(`~`)[1] ?? ``).filter(Boolean))),
            (this.sameUidKeys = new Map(e.map((e) => [e.split(`~`)[0], e.split(`~`)[1] ?? ``]))));
          for (let e of this.room.players)
            this.seatHere(e)
              ? this.absentSince.delete(e.cid)
              : this.absentSince.has(e.cid) || this.absentSince.set(e.cid, t);
        },
      );
    }
    close() {
      (this.channel && this.channel.unsubscribe(), (this.channel = null));
    }
    async refreshRoom() {
      let e = await ae(this.code);
      e && ((this.room = e), this.onRoom(e));
    }
    async decideOrder(e, t, n) {
      let r = (e) => e.map((e) => e.payload),
        i = (e) => r(e).find((e) => e.t === `order` && e.g === void 0);
      if (i(n)) return i(n).order;
      let a = e.length,
        o = this.room.players.length,
        s = t.fieldsFixed?.length || a !== 2 ? an(a, t) : [];
      if (this.myIdx >= 0 && !r(n).some((e) => e.t === `pref` && e.g === void 0 && e.idx === this.myIdx)) {
        let e = this.askPref ? await this.askPref(a, s, 15) : -1;
        await this.send({ t: `pref`, idx: this.myIdx, pos: e });
      }
      let c = (e) => {
        let t = new Map();
        for (let n of r(e)) n.t === `pref` && n.g === void 0 && t.set(n.idx, n.pos);
        return t;
      };
      if (this.isHost) {
        let t = n;
        for (let n = 0; n < 50 && ((t = await fe(this.code)), !i(t)); n++) {
          let n = c(t);
          if (
            e
              .map((e, t) => (t < o || !/（Lv\.\d+）$/.test(e) ? t : -1))
              .filter((e) => e >= 0)
              .every((e) => n.has(e))
          )
            break;
          await new Promise((e) => setTimeout(e, 500));
        }
        if (!i(t)) {
          let n = c(t),
            r = e.map((e, t) => (n.has(t) ? n.get(t) : t < o ? -1 : rt(a))),
            i = nt(r, Math.random);
          await this.send({ t: `order`, order: i.order, steps: i.steps, prefs: r });
        }
      }
      for (let t = 0; t < 80; t++) {
        let t = i(await fe(this.code));
        if (t)
          return (
            this.showOrder && (await this.showOrder(e, t.prefs, { order: t.order, steps: t.steps })),
            t.order
          );
        await new Promise((e) => setTimeout(e, 500));
      }
    }
    async startGame(e) {
      let t = await fe(this.code);
      for (let e = 0; e < 40 && !t.some((e) => e.payload.t === `setup`); e++)
        (await new Promise((e) => setTimeout(e, 500)), (t = await fe(this.code)));
      let n = (t.map((e) => e.payload).find((e) => e.t === `setup`)?.cpus ?? []).slice(
          0,
          Math.max(0, 4 - this.room.players.length),
        ),
        r = [...this.room.players.map((e) => e.name), ...n.map((e) => e.name)];
      ((this.myIdx = this.room.players.findIndex((e) => e.cid === me())),
        this.myIdx < 0 &&
          this.myUid &&
          (this.myIdx = this.room.players.findIndex((e) => e.uid === this.myUid)),
        n.forEach((e, t) => {
          let n = /\|field=(\w+)/.exec(this.room.seed)?.[1],
            r =
              n && n !== `random` && n !== `mix`
                ? Vn(e.tier ?? Nn[e.level] ?? 2, Yn(e.rid ?? ``)?.style ?? {}, n)
                : Vn(e.tier ?? Nn[e.level] ?? 4, Yn(e.rid ?? ``)?.style ?? {});
          (r.setPlan(e.rid, Yn(e.rid ?? ``)?.style),
            this.cpuSeats.set(this.room.players.length + t, r),
            e.rid && this.cpuRid.set(this.room.players.length + t, e.rid));
        }));
      let i = r.map((t, n) => new io(this, n, this.cpuSeats.get(n) ?? e(n)));
      this.deciders = i;
      let a = /\|field=(\w+)/.exec(this.room.seed)?.[1] ?? `random`,
        o = this.seriesNeed > 1 ? Ut(this.room.seed) : a;
      this.seriesNeed > 1 &&
        (this.series = {
          need: this.seriesNeed,
          n: r.length,
          names: [...r],
          rids: r.map((e, t) => this.cpuRid.get(t) ?? null),
          games: [],
          nextField: o,
          done: !1,
        });
      let s =
          o === `mix`
            ? { fieldsPerGame: 3, subset: 0 }
            : o === `random`
              ? { fieldsPerGame: 1 }
              : { fieldsFixed: [o] },
        c = await this.decideOrder(r, s, t),
        l =
          s.fieldsFixed?.[0] ??
          pn.create(r, this.room.seed, i, { ...s, startOrder: c, target: this.target }).s.fields?.[0] ??
          `mech`;
      t = await fe(this.code);
      let u = t.some((e) => e.payload.t === `decks` && e.payload.idx === this.myIdx);
      (this.myIdx >= 0 && !u && this.ensureDeck && o !== `mix` && !$a(l) && (await this.ensureDeck(l)),
        await this.exchangeDecks(t),
        (t = await fe(this.code)));
      let d = pn.create(r, this.room.seed, i, {
        ...s,
        startOrder: c,
        target: this.target,
        decks: this.decksFor(l, r.length),
      });
      this.replaying = !0;
      for (let e of t) this.receive(e, !0);
      (await d.begin(), (this.game = d));
      let f = new Promise((e) => {
          this.ownAsk = e;
        }),
        p = this.process().then(() => {
          ((this.replaying = !1), this.driveCpu());
        });
      return (await Promise.race([p, f]), (this.ownAsk = null), d);
    }
    waitDecision(e) {
      let t = this.decQ.get(e) ?? [];
      return t.length ? Promise.resolve(t.shift()) : new Promise((t) => this.decWait.set(e, t));
    }
    receive(e, t = !1) {
      if (this.rows.has(e.seq)) return;
      this.rows.set(e.seq, e);
      let n = e.payload;
      if (n.t === `dec` && !this.routed.has(e.seq)) {
        this.routed.add(e.seq);
        let t = n.p,
          r = this.decWait.get(t);
        if (r) (this.decWait.delete(t), r(n.v));
        else {
          let e = this.decQ.get(t) ?? [];
          (e.push(n.v), this.decQ.set(t, e));
        }
      }
      t || this.process();
    }
    nextSeq() {
      let e = 0;
      for (let t of this.rows.keys()) e = Math.max(e, t);
      return e + 1;
    }
    async send(e) {
      for (let t = 0; t < 4; t++)
        try {
          let t = this.nextSeq();
          return (await le(this.code, t, e), this.receive({ seq: t, cid: me(), payload: e }), t);
        } catch (e) {
          let n = await fe(this.code);
          for (let e of n) this.receive(e, !0);
          if (t === 3) throw e;
        }
      return -1;
    }
    waitApplied(e) {
      return this.applied >= e
        ? Promise.resolve()
        : new Promise((t) => this.waiters.push({ seq: e, res: t }));
    }
    async driveCpu() {
      let e = this.game;
      if (!e || !this.isHost || this.cpuDriving || this.replaying || this.processing || this.holdCpu) return;
      let t = this.cpuSeats.get(e.cur.idx);
      if (!t || e.s.finished) return;
      this.cpuDriving = !0;
      let n = e.cur.idx,
        r = e.s.round,
        i = Promise.resolve(),
        a = (e) =>
          (i = i.then(async () => {
            let t = await this.send({ ...e, cpu: n });
            t > 0 && (await this.waitApplied(t));
          })),
        o = new Proxy(e, {
          get: (e, t, r) => {
            switch (t) {
              case `play`:
                return (e) => a({ t: `play`, i: e });
              case `buy`:
                return (e, t) => a({ t: `buy`, from: e, i: t });
              case `trashFromHand`:
                return (e) => a({ t: `trash`, i: e }).then(() => !0);
              case `research`:
                return async (t, n) => {
                  let r = (t) =>
                    t.zone === `hand`
                      ? e.cur.hand[t.index]
                      : t.zone === `field`
                        ? e.cur.field[t.index]?.card
                        : e.cur.discard[t.index];
                  return (
                    await a({
                      t: `research`,
                      a: { zone: t.zone, index: t.index },
                      b: { zone: n.zone, index: n.index },
                      ia: r(t),
                      ib: r(n),
                    }),
                    e.cur.lastResearched ?? ``
                  );
                };
              case `attack`:
                return (e, t) => a({ t: `attack`, u: e, tgt: t });
              case `measure`:
                return (e) => a({ t: `measure`, u: e });
              case `chargeUnit`:
                return (e, t) => a({ t: `charge`, u: e, k: t });
              case `chargeToJ`:
                return (e) => a({ t: `conv`, k: e }).then(() => !0);
              case `resBoost`:
                return (e, t, n) => a({ t: `resb`, u: e, kind: t, k: n });
              case `exciteJ`:
                return (e) => a({ t: `exc`, u: e });
              case `emit`:
                return (e, t) => a({ t: `emit`, u: e, k: t });
              case `scrapUnit`:
                return (e) => a({ t: `scrap`, u: e });
              case `hasten`:
                return () => a({ t: `hasten` }).then(() => !0);
              case `endTurn`:
                return () => a({ t: `end`, who: n });
            }
            let i = Reflect.get(e, t, r);
            return typeof i == `function` ? i.bind(e) : i;
          },
        });
      try {
        (await new Promise((e) => setTimeout(e, 400)),
          e.cur.idx === n &&
            e.s.round === r &&
            !e.s.finished &&
            (await t.takeTurn(o), e.cur.idx === n && !e.s.finished && (await a({ t: `end`, who: n }))));
      } catch (t) {
        (console.error(`cpu turn failed`, t),
          e.cur.idx === n && !e.s.finished && (await a({ t: `end`, who: n }).catch(() => {})));
      } finally {
        this.cpuDriving = !1;
      }
      this.driveCpu();
    }
    async process() {
      if (!this.processing && this.game) {
        this.processing = !0;
        try {
          for (;;) {
            let e = this.rows.get(this.applied + 1);
            if (!e) break;
            this.applied += 1;
            let t = e.payload,
              n = this.room.players.findIndex((t) => t.cid === e.cid);
            if (t.t === `away`) (t.on ? this.away.add(t.idx) : this.away.delete(t.idx), this.onChange());
            else if (
              (n >= 0 && t.cpu === void 0 && this.away.delete(n) && this.onChange(),
              t.t !== `dec` && t.t !== `over`)
            ) {
              if (t.t === `nextgame`) (await this.beginNext(t), this.onApplied(t, e), this.onChange());
              else {
                try {
                  await this.apply(t);
                } catch (e) {
                  console.error(`apply failed`, t, e);
                }
                (this.recordIfDone(), this.onApplied(t, e), this.onChange());
              }
            }
          }
        } finally {
          ((this.processing = !1), this.onChange());
          let e = this.waiters.filter((e) => this.applied >= e.seq);
          ((this.waiters = this.waiters.filter((e) => this.applied < e.seq)),
            e.forEach((e) => e.res()),
            this.replaying || this.driveCpu());
        }
      }
    }
    recordIfDone() {
      let e = this.game,
        t = this.series;
      if (!e || !t || !e.s.finished || e.s.voided || this.recorded.has(this.gameIdx)) return;
      (this.recorded.add(this.gameIdx),
        Ht(
          t,
          t.nextField ?? (e.s.fields ?? [`mech`])[0],
          e.s.winner ?? 0,
          e.s.players.map((e) => e.dp),
          e.s.players.filter((e) => e.surrendered).map((e) => e.idx),
        ));
      let n = e.s.players.find((e) => e.resigned);
      n && ((t.forfeit = { loser: n.idx, winner: e.s.winner ?? 0 }), (t.done = !0));
    }
    async beginNext(e) {
      let t = this.series;
      if (!t || !this.game) return;
      this.recordIfDone();
      let n = e.k,
        r = e.field;
      t.nextField = r;
      let i = pn.create(t.names, `${this.room.seed}#g${n}`, this.deciders, {
        fieldsFixed: [r],
        startOrder: e.order,
        target: this.target,
        decks: this.decksFor(r, t.names.length),
      });
      ((this.gameIdx = n),
        this.replaying || (this.holdCpu = !0),
        (this.game = i),
        await i.begin(),
        this.onNewGame?.(i, e));
    }
    async sendPick(e) {
      await this.send({ t: `spick`, k: this.gameIdx + 1, field: e });
    }
    async betweenGames(e, t, n) {
      let r = (e) => e.map((e) => e.payload),
        i = await fe(this.code);
      if (
        r(i).some((t) => t.t === `nextgame` && t.k === e) ||
        (n !== null &&
          this.myIdx >= 0 &&
          !r(i).some((t) => t.t === `pref` && t.g === e && t.idx === this.myIdx) &&
          (await this.send({ t: `pref`, g: e, idx: this.myIdx, pos: n })),
        !this.isHost || !this.series)
      )
        return;
      let a = this.room.players.length,
        o = this.series.n;
      for (let n = 0; n < 50; n++) {
        if (((i = await fe(this.code)), r(i).some((t) => t.t === `nextgame` && t.k === e))) return;
        let s = new Map();
        for (let t of r(i)) t.t === `pref` && t.g === e && s.set(t.idx, t.pos);
        if (Array.from({ length: a }, (e, t) => t).every((e) => s.has(e)) || n === 49) {
          let n = Array.from({ length: o }, (e, t) => (s.has(t) ? s.get(t) : t < a ? -1 : rt(o))),
            r = nt(n, Math.random);
          await this.send({ t: `nextgame`, k: e, field: t, order: r.order, steps: r.steps, prefs: n });
          return;
        }
        await new Promise((e) => setTimeout(e, 500));
      }
    }
    async apply(e) {
      let t = this.game;
      switch (e.t) {
        case `play`:
          await t.play(e.i);
          break;
        case `buy`:
          await t.buy(e.from, e.i);
          break;
        case `research`:
          await t.research(e.a, e.b);
          break;
        case `attack`:
          await t.attack(e.u, e.tgt);
          break;
        case `measure`:
          await t.measure(e.u);
          break;
        case `charge`:
          t.chargeUnit(e.u, e.k);
          break;
        case `conv`:
          t.chargeToJ(e.k);
          break;
        case `resb`:
          t.resBoost(e.u, e.kind === `hp` ? `hp` : `pow`, e.k);
          break;
        case `exc`:
          t.exciteJ(e.u);
          break;
        case `emit`:
          await t.emit(e.u, e.k);
          break;
        case `scrap`:
          t.scrapUnit(e.u);
          break;
        case `hasten`:
          await t.hasten();
          break;
        case `surrender`:
          await t.surrender(e.who);
          break;
        case `resign`:
          t.resign(e.who, e.why === `drop` ? `drop` : `quit`);
          break;
        case `void`:
          t.s.finished ||
            ((t.s.finished = !0),
            (t.s.winner = null),
            (t.s.voided = !0),
            this.series && (this.series.done = !0));
          break;
        case `trash`:
          t.trashFromHand(e.i);
          break;
        case `end`:
          if (e.who !== void 0 && e.who !== t.cur.idx) break;
          await t.endTurn();
          break;
        case `playall`:
          for (let e = 0; e < 30; e++) {
            let e = t.cur.hand.findIndex((e) => e === `N01` || t.defType(e) === `energy`);
            if (e < 0) break;
            await t.play(e);
          }
      }
    }
  };
function oo(e, t, n, r = !0) {
  let i = {
    uid: e.s.uidNext++,
    card: n,
    owner: t.idx,
    dmg: 0,
    accel: 0,
    temp: 0,
    debuff: 0,
    born: r ? e.s.round - 1 : e.s.round,
    zeno: !1,
  };
  return (t.field.push(i), i);
}
function so(e, t) {
  e.hand = [...t];
}
var co = (e) => s(e).type,
  lo = (e, t) => e.g.s.log.some((n) => n.player === e.me && t.test(n.text)),
  uo = {
    elec: (e) => [
      {
        text: `<b>⚡電気</b>の分野へようこそ！ 電気のテーマは<b>「電荷をためて、一気に使う」</b>。エネルギー（J）とは別に<b>電荷⚡</b>を集めます。電荷は<b>ターンをまたいでもなくならない</b>のが、Jとのちがいです。`,
      },
      {
        text: `下の金色のJの玉の右にある、<b>青い⚡の玉</b>が電荷です（上限10）。手札の<b>帯電した風船</b>を出そう。出したとき<b>電荷+3</b>、カードを1枚引きます。`,
        enter: () => {
          (so(e.p, [`E40`, `E17`, `E43`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 3)));
        },
        done: () => (e.p.charge ?? 0) >= 3,
      },
      {
        text: `次は<b>静電気</b>（実験）。<b>電荷+3</b>して、カードを1枚引きます。`,
        done: () => e.p.played.includes(`E17`) || (e.p.charge ?? 0) >= 6,
      },
      {
        text: `電気の<b>特別ルール</b>：電気の粒子は<b>力0</b>。かわりに<b>電荷1につき力+1</b>できます（カードの【電荷攻撃n】のnまで）。手札の<b>球電</b>（【電荷攻撃4】）を出して、<b>タップ</b>し、<b>「⚡電荷を3使って力+3」</b>を選ぼう。`,
        enter: () => {
          (!e.p.hand.includes(`E43`) && !e.p.field.some((e) => e.card === `E43`) && (e.p.hand[0] = `E43`),
            (e.p.J = Math.max(e.p.J, 6)),
            (e.p.charge = Math.max(e.p.charge ?? 0, 3)));
        },
        done: () => e.p.field.some((e) => (e.cboost ?? 0) >= 3),
      },
      {
        text: `球電の力が3になりました。ためた力は<b>1回攻撃するまで残り</b>、<b>力3以上ならターンの終わりに計測</b>（+1点）されます。攻撃するときに、その場で電荷を使って力を上げることもできます。<b>✓ターン終了</b>を押そう（余ったJは、電荷にためる・持ち越す・シールドから1つ選べます）。`,
        done: () => lo(e, /計測した/) || e.p.turns >= 2,
      },
      {
        text: `相手の実験台に<b>電気うなぎ</b>がいます。手札に<b>放電</b>を配りました。放電は<b>電荷をすべて使い</b>、相手の粒子・装置1つに<b>その数のダメージ</b>（放電だけは上限なし）。使って、破壊しよう！`,
        enter: () => {
          (e.opp.field.some((e) => e.card === `E42`) || oo(e.g, e.opp, `E42`),
            (e.p.charge = Math.max(e.p.charge ?? 0, 5)),
            e.p.hand.includes(`E50`) || (e.p.hand[0] = `E50`),
            (e.p.J = Math.max(e.p.J, 3)));
        },
        done: () => lo(e, /放電！/),
      },
      {
        text: `ためた電荷が一気にダメージに！ <b>ためる</b>（風船・静電気・抵抗器・バンデグラフ起電機・余ったJ）→<b>使う</b>（粒子の攻撃・放電・稲妻・テスラコイルなど）が電気の基本です。`,
      },
      {
        text: `もう1つのしくみ<b>【回路】</b>：避雷針・アース以外の電気の装置は【回路】。<b>並べるほど強く</b>なります（例：抵抗器は毎ターン電荷+1、【回路】が2つ以上でさらに+1）。手札の<b>抵抗器</b>と<b>電球</b>を出そう。`,
        enter: () => {
          (e.p.hand.includes(`E46`) || (e.p.hand[0] = `E46`),
            e.p.hand.includes(`E47`) || (e.p.hand[1] = `E47`),
            (e.p.J = Math.max(e.p.J, 4)));
        },
        done: () => e.g.circuits(e.p) >= 2,
      },
      {
        text: `相手の電荷にも気をつけよう。<b>落雷</b>や<b>ショート</b>（半分にする。減らすのは5まで）は相手の電荷を減らし、<b>避雷針</b>は放電を防ぎ、<b>アース</b>は攻撃と放電のダメージを1減らします。<b>ファラデーケージ</b>は<b>【待ちぶせ】</b>：自分のターンに使うと、相手の次のターンの間、こわされる攻撃を1回だけ防ぎます。`,
      },
      {
        text: `電気の<b>大発見</b>は、上の棚の<b>テーマ</b>タブで見られます（カードと材料の組み合わせ）。研究は<b>同じ種類のカードどうし</b>で、作ったカードは<b>山札</b>に入ります。これで電気のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    mag: (e) => [
      {
        text: `<b>🧲磁気</b>の分野へようこそ！ 磁気には2つのしくみがあります。<br>① <b>N極とS極</b>：磁気の粒子・装置は、置くときに極を選び、<b>あとから変えられません</b>（電磁石だけ変えられる）。<b>となりと違う極</b>なら引き合って<b>力+1</b>、<b>同じ極</b>なら反発して<b>耐久+1</b>。<br>② <b>【誘導】</b>：相手のターンに、<b>相手の行動に反応</b>して動くカード。`,
      },
      {
        text: `手札に<b>磁石</b>を配りました。出してみよう。磁石を出すときは、<b>N極かS極か</b>と、<b>実験台のどこに置くか</b>を選びます。`,
        enter: () => {
          ((e.p.hand = [`E08`, `E64`, `E65`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 0)));
        },
        done: () => e.p.field.some((e) => e.card === `E08`),
      },
      {
        text: `次は<b>ネオジム磁石</b>を、磁石の<b>となり</b>に、<b>違う極</b>で置こう。置く場所のボタンに<b>「🧲 引き合う」</b>と出るところが正解です。`,
        enter: () => {
          e.p.J = Math.max(e.p.J, 5);
        },
        done: () => e.p.field.some((t) => e.g.attracted(t)),
      },
      {
        text: `2体が<b>引き合って</b>、どちらも<b>力+1</b>（ネオジム磁石はさらに+1）。ただし、引き合いで上がった力は<b>攻撃にだけ効き、計測には数えません</b>。次は<b>砂鉄</b>を、どちらかの<b>となり</b>に<b>同じ極</b>で置いて、<b>反発</b>させよう（耐久+1）。`,
        enter: () => {
          e.p.J = Math.max(e.p.J, 2);
        },
        done: () => e.p.field.some((t) => e.g.repelled(t)),
      },
      {
        text: `極の印にマウスを乗せる（スマホは長押し）と、引き合い・反発がわかります。極をもつカードが<b>3枚以上つながった列</b>は、さらに<b>+1</b>（引き合いなら力、反発なら耐久）。磁気は<b>並べ方</b>が勝負です。`,
      },
      {
        text: `実験台の<b>磁石</b>には<b>【誘導】</b>があります：「相手が粒子・装置を出したとき、その力−1」。相手のターンに<b>自動で反応</b>します（1枚につき相手の1ターンに1回）。<b>✓ターン終了</b>を押して、相手のターンを見てみよう。`,
        done: () => e.p.turns >= 2 && e.g.cur.idx === e.me,
      },
      {
        text: `最後は<b>並べかえ</b>。手札の<b>整列</b>で、自分の実験台の2枚の並びを入れかえられます。相手の並びを入れかえる<b>磁気かく乱</b>、相手の極を入れかえる<b>磁極の反転</b>で、相手の引き合いをこわすこともできます。整列を使ってみよう。`,
        enter: () => {
          if (
            (e.p.hand.includes(`E73`) || (e.p.hand[0] = `E73`),
            (e.p.J = Math.max(e.p.J, 1)),
            e.p.field.length < 2)
          ) {
            let t = oo(e.g, e.p, `E65`);
            t.pole = `S`;
          }
        },
        done: () => lo(e, /並びを入れかえた/),
      },
      {
        text: `守りの【誘導】：<b>渦電流ブレーキ</b>（攻撃してきたのとは別の相手の粒子の力−2）、<b>磁性流体</b>（攻撃された自分のカードの耐久+1、反発していればさらに+1）。<b>MRI</b>は相手が研究するたびに点になります。磁気の対戦では<b>シールドはありません</b>。`,
      },
      {
        text: `磁気の<b>大発見</b>は、<b>テーマ</b>タブで見られます（オーロラ・リニアモーターカー・回生ブレーキなど）。これで磁気のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    atom: (e) => [
      {
        text: `<b>⚛原子</b>の分野へようこそ！ <b>【半減期n】</b>の粒子は、出してから<b>n回目</b>の自分のターンのはじめに<b>崩壊</b>して捨て札へ行きます。<br>原子の<b>特別ルール</b>：崩壊すると<b>持ち主に+1点</b>。壊されたら<b>壊した人の点</b>（原子では、壊して得る点に<b>上限がありません</b>）。崩壊する前に壊すか、守り切るかの駆け引きです。`,
      },
      {
        text: `手札の<b>三重水素</b>（【半減期3】）と<b>原子核</b>（毎ターン、【半減期】の粒子があれば+1J）を出そう。`,
        enter: () => {
          ((e.p.hand = [`A24`, `A07`, `A19`, `A35`, `N01`]), (e.p.J = Math.max(e.p.J, 8)));
        },
        done: () => e.p.field.some((e) => e.card === `A24`) && e.p.field.some((e) => e.card === `A07`),
      },
      {
        text: `三重水素の<b>⏳</b>の数字は、崩壊までのターン数です。<b>観測</b>を使うと、崩壊までの残りを<b>1ターン減らせます</b>（カードも2枚引く）。使ってみよう。`,
        done: () => lo(e, /崩壊まで、あと/) || lo(e, /が崩壊した/),
      },
      {
        text: `待たずに崩壊させることもできます。<b>中性子の吸収</b>で、三重水素をすぐに崩壊させよう。<b>崩壊の+1点</b>が入ります。`,
        enter: () => {
          (e.p.hand.includes(`A35`) || (e.p.hand[0] = `A35`),
            (e.p.J = Math.max(e.p.J, 3)),
            e.p.field.some((e) => c(s(e.card))) || oo(e.g, e.p, `A24`));
        },
        done: () => lo(e, /崩壊で\+1点/),
      },
      {
        text: `<b>連鎖反応</b>（実験）は、自分の【半減期】の粒子を<b>すべてまとめて崩壊</b>させ、1体につき+1J（3まで）。点もまとめて入ります。<b>弱い力</b>（法則）が出ていると、全員の半減期が1ターン早くなります。`,
      },
      {
        text: `もう1つのしくみ<b>【放射線】</b>：自分のターンのはじめに、相手の粒子と装置<b>すべて</b>にダメージを与え続けます。実験台に<b>α粒子</b>（【放射線1】）を置きました。<b>✓ターン終了</b>して、次のターンのはじめを見てみよう。`,
        enter: () => {
          (e.p.field.some((e) => e.card === `A06`) || oo(e.g, e.p, `A06`),
            e.opp.field.some((e) => co(e.card) === `particle`) || oo(e.g, e.opp, `E06`));
        },
        done: () => lo(e, /【放射線】/),
      },
      {
        text: `放射線は<b>鉛の遮へい板</b>で1減らせます（<b>ガンマ線</b>はつきぬける）。<b>写真乾板</b>は自分の放射線を+1。<b>制御棒</b>は、相手の【半減期】の粒子の【崩壊】の効果を止めます。原子炉・核融合炉はJが多いかわりに<b>放射性廃棄物</b>が出ます（2Jの「削る」で外せる）。`,
      },
      {
        text: `原子の<b>大発見</b>は、<b>テーマ</b>タブで見られます（水素原子・ラザフォード散乱・核分裂の連鎖反応など）。これで原子のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    qnt: (e) => [
      {
        text: `<b>ψ量子論</b>の分野へようこそ！ テーマは<b>「準位と光」</b>。量子論の粒子は<b>もとの力が0</b>で、<b>力＝今の準位✨</b>です。準位を上げる（励起）と力が上がり、<b>力3以上</b>ならターンの終わりに計測（+1点）。準位を下げて光を出す（<b>【放出】</b>）と、下げた段数だけ効果が起こります。`,
      },
      {
        text: `手札の<b>量子ドット</b>を出そう。出したときに<b>準位1</b>で出ます（左上の✨1/2が「今の準位／上限」）。`,
        enter: () => {
          ((e.p.hand = [`Q12`, `A03`, `N01`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 6)));
        },
        done: () => e.p.field.some((e) => e.card === `Q12`),
      },
      {
        text: `次は<b>量子ゆらぎ</b>を使おう。自分の粒子1体を<b>1段励起</b>（準位を上げる）して、カードを1枚引きます。`,
        done: () => lo(e, /段励起した/),
      },
      {
        text: `粒子をタップすると、<b>1Jで励起</b>（1段上げる）や<b>【放出】</b>ができます。量子ドットは上限2なので、今は【放出】してみよう。<b>粒子をタップ →「💡1段【放出】する」</b>。量子ドットは1段につきカードを1枚引きます。`,
        enter: () => {
          e.p.field.some((e) => e.card === `Q12`) || oo(e.g, e.p, `Q12`);
        },
        done: () => lo(e, /【放出】した/),
      },
      {
        text: `覚えておこう：<br>・<b>攻撃</b>すると、準位をすべて使って攻撃する（準位0にもどる。【放出】の効果は起きない）<br>・<b>自然放出</b>：自分のターンのはじめに、励起した粒子は1段下がる（<b>【準安定】</b>のルビー結晶・スピンは下がらない）<br>・攻撃を受けて生き残った粒子は1段上がる（ぶつかって励起）<br>・相手の準位は<b>消光</b>・<b>光の横取り</b>で下げられる`,
      },
      {
        text: `量子論の<b>大発見</b>は、<b>テーマ</b>タブで見られます（ルビーレーザー・ネオンサイン・ボース＝アインシュタイン凝縮など）。これで量子論のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    fluid: (e) => [
      {
        text: `<b>💧流体</b>の分野へようこそ！ テーマは<b>「流れを作って、出口で使う」</b>。実験台は<b>左（上流）から右（下流）へのパイプ</b>です。カードは<b>圧力💧</b>をためられ、<b>ターンの終わりに1つ右へ流れます</b>。右端から出た圧力は<b>出口</b>へ行き、右端のカードの【出口】の効果になります。`,
      },
      {
        text: `まず<b>ポンプ</b>を出そう。【毎ターン】自分に<b>圧力+2</b>する、流れのみなもとです。`,
        enter: () => {
          ((e.p.hand = [`F01`, `F07`, `S33`, `F23`, `N01`]), (e.p.J = Math.max(e.p.J, 12)));
        },
        done: () => e.p.field.some((e) => e.card === `F01`),
      },
      {
        text: `次は<b>水車</b>。【出口】<b>圧力2につきDP+1</b>です。出すときに<b>置く場所</b>を選べるので、<b>右端（出口の前）</b>に入れよう。`,
        done: () => e.p.field.some((e) => e.card === `F07`),
      },
      {
        text: `<b>バケツ</b>（常設）を使おう。<b>左端のカードに圧力+1</b>。カードの左上の<b>💧の数字</b>が圧力です。`,
        done: () => e.p.played.includes(`S33`),
      },
      {
        text: `ふつうは1ターンに1つずつ右へ流れますが、<b>放水</b>を使うと<b>すぐ出口まで</b>流せます。ポンプに圧力をためておきました。<b>放水</b>を使って、水車からDPを出そう！`,
        enter: () => {
          let t = e.p.field.find((e) => e.card === `F01`);
          (t && (t.pr = Math.max(t.pr ?? 0, 3)),
            e.p.hand.includes(`F23`) || (e.p.hand[0] = `F23`),
            (e.p.J = Math.max(e.p.J, 3)));
        },
        done: () => lo(e, /^出口：/),
      },
      {
        text: `覚えておこう：<br>・どれか1枚の圧力が<b>5以上</b>になると<b>乱流</b>：5以上のカードは圧力0、実験台のカードすべての耐久−1、<b>ごみ詰まり</b>（手札にあると出口の圧力−1）が1枚入る。<b>貯水タンク</b>があると、自分の実験台は6までだいじょうぶ<br>・右端のカードに【出口】がないと、そこの圧力は次の自分のターンのはじめに消える<br>・<b>ノズル</b>：そこから右へ流れる圧力が2倍<br>・<b>弁</b>：流すか止めるかを選べる<br>・粒子の<b>力＝もとの力＋圧力</b>（力3以上で計測）`,
      },
      {
        text: `相手のパイプにも手を出せます：<b>せき止め</b>（流れを止める）、<b>渦を起こす</b>（圧力+3で乱流をさそう）、<b>サイフォン</b>（圧力を吸い取る）。流体の<b>大発見</b>は<b>テーマ</b>タブで見られます。これで流体のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    wave: (e) => [
      {
        text: `<b>〰波</b>の分野へようこそ！ 波のテーマは<b>「共鳴と打ち消し」</b>。自分のターンに波のカードを出すと<b>共鳴カウンター🎵</b>が増えます（ふつうは+1、次のターンにも残る。上限10、自分のターンのはじめに1減る）。<b>【共鳴N】</b>は、カウンターが<b>N以上</b>あれば<b>N個使って</b>おまけが起こります。`,
      },
      {
        text: `まず<b>笛</b>を出そう。今はカウンターが0なので共鳴は起きませんが、カウンターが<b>1</b>になります。`,
        enter: () => {
          ((e.p.hand = [`W23`, `W06`, `W17`, `W15`, `N01`]),
            (e.p.J = Math.max(e.p.J, 6)),
            (e.p.resCounter = 0));
        },
        done: () => (e.p.resCounter ?? 0) >= 1,
      },
      {
        text: `画面の<b>🎵共鳴</b>の数字が増えました。次は<b>音波</b>（【共鳴1】出したとき1枚引く）を出そう。カウンターを1使って<b>共鳴</b>します！`,
        done: () => lo(e, /共鳴！/),
      },
      {
        text: `共鳴しました！ カウンターを増やすカード：<b>共振</b>（+2）、<b>スピーカー</b>（毎ターン+1）、<b>定常波</b>（出したとき+2）。強いおまけほど、たくさんのカウンターを使います（例：海の波は【共鳴3】）。`,
      },
      {
        text: `次は<b>打ち消し</b>。相手の共鳴カウンターを減らせます。相手のカウンターを4にしておきました。<b>干渉</b>を使って、相手のカウンターを2減らそう。`,
        enter: () => {
          ((e.opp.resCounter = 4),
            e.p.hand.includes(`W15`) || (e.p.hand[0] = `W15`),
            (e.p.J = Math.max(e.p.J, 2)));
        },
        done: () => lo(e, /共鳴カウンター−/),
      },
      {
        text: `ほかの打ち消し：<b>逆位相</b>（相手のカウンターを半分に）、<b>ノイズキャンセラー</b>（毎ターン相手のカウンター−1）。<b>反射鏡</b>は波の粒子の攻撃をはね返します。`,
      },
      {
        text: `波の<b>大発見</b>は、<b>テーマ</b>タブで見られます（二重スリットの実験・弦の固有振動・マイケルソン・モーリーの実験など）。カウンターをためて、大きなおまけを取ろう！`,
        final: !0,
      },
    ],
    mech: (e) => [
      {
        text: `<b>⚙力学</b>の分野へようこそ！ 力学のテーマは<b>「力を高めて、計測と破壊で点にする」</b>。力学には<b>特別ルール</b>があります：<b>力5以上</b>の粒子の計測は、1点ではなく<b>2点</b>！`,
      },
      {
        text: `手札の<b>剛体</b>（力2）を出して、<b>てこ</b>で力を上げよう（このターン、粒子1体の力+2）。`,
        enter: () => {
          ((e.p.hand = [`M08`, `M03`, `M01`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 4)));
        },
        done: () => e.p.field.some((t) => t.card === `M08` && e.g.power(t) >= 4),
      },
      {
        text: `てこは剛体によく効くので、力5になりました！ <b>✓ターン終了</b>を押すと、ターンの終わりの<b>計測</b>で<b>+2点</b>（力学のルール）。力3〜4なら1点です。`,
        done: () => lo(e, /力学のルール/),
      },
      {
        text: `力は攻撃にも使えます。相手の実験台に<b>ボール</b>がいます。実験台の粒子で<b>攻撃</b>して、破壊しよう（破壊すると+1点）。`,
        enter: () => {
          e.opp.field.some((e) => e.card === `M05`) || oo(e.g, e.opp, `M05`);
          let t = e.p.field.find((e) => co(e.card) === `particle`);
          ((t ||= oo(e.g, e.p, `M08`)),
            (t.born = e.g.s.round - 1),
            (e.g.t.acted = e.g.t.acted.filter((e) => e !== t.uid)));
        },
        done: () => e.g.s.log.some((t) => t.player === e.me && t.kind === `destroy`),
      },
      {
        text: `力を上げる方法はほかにも：<b>【加速】</b>（台車・隕石・ロケットは、自分のターンのはじめに力+1ずつ増える）、<b>投石機・斜面</b>（毎ターン力を上げる装置）。相手の力を下げる<b>摩擦・ダンパー</b>には、<b>【慣性】</b>（剛体・鉄球・こまは、相手の効果で力が下がらない）で守れます。`,
      },
      {
        text: `<b>非弾性衝突</b>は相手の粒子を確実に破壊できますが、<b>摩擦損失</b>（いらないカード）がたまります。手札に来たら<b>「削る」（2J）</b>で外そう。`,
      },
      {
        text: `力学の<b>大発見</b>は、<b>テーマ</b>タブで見られます（単振動・てこの原理・ニュートンのゆりかごなど）。これで力学のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    heat: (e) => [
      {
        text: `<b>🔥熱</b>の分野へようこそ！ 熱のテーマは<b>「エントロピーの押し付け合い」</b>。熱のカードは、強いかわりに<b>エントロピー</b>（何もできないカード）を自分のデッキに入れることがあります。<br>熱の<b>特別ルール</b>：エントロピーは<b>「削る」で外せません</b>。`,
      },
      {
        text: `まず<b>石炭</b>を使おう。+3Jと大きいけれど、<b>エントロピー1</b>が自分の捨て札に入ります。`,
        enter: () => {
          ((e.p.hand = [`H02`, `H18`, `H39`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 2)));
        },
        done: () => e.p.discard.includes(`ENT`),
      },
      {
        text: `捨て札にエントロピーが入りました。このままだと、いつか手札にまざって邪魔になります。<b>熱伝導</b>を使って、エントロピーを<b>相手の捨て札に移そう</b>！`,
        done: () => e.opp.discard.includes(`ENT`),
      },
      {
        text: `押し付けました！ 相手のデッキが重くなります。ほかの押し付け方：<b>冷蔵庫</b>（ターンの終わりに1Jで2枚まで）、<b>放熱板</b>（毎ターン1枚）、<b>拡散</b>（手札のエントロピーをまとめて）。`,
      },
      {
        text: `押し付けたエントロピーは<b>武器</b>にもなります。<b>熱的死</b>は相手のエントロピーの数だけダメージ。自分のエントロピーは、<b>超流動ヘリウム</b>（毎ターン1枚引いて2枚を廃棄）でも減らせます。`,
      },
      {
        text: `自分のエントロピーを消したいときは、<b>ヒートポンプ</b>（毎ターン1枚を廃棄）・<b>マクスウェルの悪魔</b>（毎ターン手札1枚と引きかえに2枚を廃棄）や<b>断熱材</b>（押し付けを受けない）を使おう。`,
      },
      {
        text: `熱の<b>大発見</b>は、<b>テーマ</b>タブで見られます（蒸気機関・ブラウン運動・火力発電など）。これで熱のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    rel: (e) => [
      {
        text: `<b>🌌相対論・宇宙</b>の分野へようこそ！ テーマは<b>「予約」</b>。<b>【予約n】</b>の効果は、すぐには起きず、<b>nターンあと</b>の自分のターンのはじめに起きます。そのかわり、効果が大きめです。`,
      },
      {
        text: `手札の<b>遠い星の光</b>を使おう。今すぐ+1J、そして【予約2】で<b>2ターンあとに+3J</b>。（遠い星の光は、何年もかけて届く）`,
        enter: () => {
          ((e.p.hand = [`R01`, `R24`, `R36`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 3)), (e.p.pend = []));
        },
        done: () => (e.p.pend?.length ?? 0) > 0,
      },
      {
        text: `予約が入りました（「今はたらいている効果」に出ます）。相対論の<b>特別ルール</b>：1ターンに1回、<b>1J</b>を払うと、予約を<b>1ターン早められます</b>。下の<b>時計のボタン（🕒1J）</b>を押そう。`,
        enter: () => {
          e.p.J = Math.max(e.p.J, 2);
        },
        done: () => lo(e, /相対論のルール/),
      },
      {
        text: `あと1ターンになりました。<b>ワームホール</b>は、予約を<b>今すぐ</b>起こします（時空の近道）。使ってみよう。`,
        enter: () => {
          ((e.p.J = Math.max(e.p.J, 2)), e.p.hand.includes(`R24`) || e.p.hand.push(`R24`));
        },
        done: () => (e.p.pend?.length ?? 0) === 0,
      },
      {
        text: `+3J！ 予約を助けるカード：<b>光速に近い宇宙船</b>（毎ターン予約をすべて早める）、<b>光時計</b>（【予約1】で2枚引く）、<b>パルサー</b>（予約が起きるたび+1J）、<b>GPS衛星</b>（予約があれば+1J）。法則の<b>等価原理</b>が出ていると、重い天体がある人は予約を0Jで早められます。`,
      },
      {
        text: `相対論の<b>大発見</b>は、<b>テーマ</b>タブで見られます（重力波の検出・宇宙の晴れ上がりなど）。これで相対論のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
  },
  fo =
    typeof matchMedia < `u` &&
    matchMedia(`(pointer: coarse)`).matches &&
    !matchMedia(`(pointer: fine)`).matches,
  po = new Set(Array.from({ length: 17 }, (e, t) => `S${16 + t}`));
function vo() {
  let e = {
    theme: `A`,
    sound: !0,
    motion: !0,
    nickname: ``,
    aiSpeed: `slow`,
    hints: !1,
    bgmVol: 50,
    sfxVol: 80,
    font: `m`,
  };
  try {
    let t = JSON.parse(localStorage.getItem(`pl-settings`) ?? `{}`);
    return ((t.hintsV2 ||= ((t.hints = !1), 1)), { ...e, ...t });
  } catch {
    return e;
  }
}
function yo() {
  try {
    localStorage.removeItem(`pl-save`);
  } catch {}
}
function bo() {
  try {
    let e = JSON.parse(localStorage.getItem(`pl-save`) ?? `null`);
    e && e.rv !== `8f-2` && yo();
  } catch {
    yo();
  }
}
function xo() {
  try {
    let e = JSON.parse(localStorage.getItem(`pl-save`) ?? `null`);
    return e && e.s ? { round: e.s.round + 1, players: e.players } : null;
  } catch {
    return null;
  }
}
function So() {
  try {
    return localStorage.getItem(`pl-tut`) === `1`;
  } catch {
    return !1;
  }
}
function Co(e) {
  try {
    return localStorage.getItem(`pl-ftut-${e}`) === `1`;
  } catch {
    return !0;
  }
}
function wo() {
  try {
    localStorage.setItem(`pl-reform2`, `1`);
  } catch {}
}
function To(e) {
  try {
    localStorage.setItem(`pl-ftut-${e}`, `1`);
  } catch {}
}
function Eo() {
  try {
    localStorage.setItem(`pl-tut`, `1`);
  } catch {}
}
function Do(e) {
  try {
    localStorage.setItem(`pl-settings`, JSON.stringify(e));
  } catch {}
}
var Oo = { energy: 0, particle: 1, device: 2, experiment: 3, paper: 4, law: 5, junk: 6, entropy: 7 },
  ko = (e) => new Promise((t) => setTimeout(t, e)),
  $ = {
    mech: `力学`,
    heat: `熱`,
    elec: `電気`,
    mag: `磁気`,
    wave: `波`,
    atom: `原子`,
    rel: `相対論・宇宙`,
    qnt: `量子`,
    fluid: `流体`,
  },
  Ao = [
    [`random`, `おまかせ`],
    [`mech`, `力学`],
    [`heat`, `熱`],
    [`elec`, `電気`],
    [`mag`, `磁気`],
    [`wave`, `波`],
    [`atom`, `原子`],
    [`rel`, `相対論・宇宙`],
    [`qnt`, `量子`],
    [`fluid`, `流体`],
  ];
function jo(e) {
  return e === `random` || !e ? { fieldsPerGame: 1 } : { fieldsFixed: [e] };
}
var Mo = { step: 0, slow: 1500, normal: 800, fast: 0 },
  No = { step: `1手ずつ（次へを押す）`, slow: `ゆっくり`, normal: `ふつう`, fast: `速い` };
var Fo = class {
  app;
  constructor(e) {
    this.app = e;
  }
  chooseTarget(e, t, n, r, i) {
    return new Promise((e) => {
      ((this.app.pending = { kind: `target`, cands: n, purpose: r, resolve: e, amount: i }),
        this.app.render());
    });
  }
  chooseHand(e, t, n, r) {
    let i = this.app.preDiscard;
    return (
      (this.app.preDiscard = null),
      r === `discard` && i !== null && n.includes(i)
        ? Promise.resolve(i)
        : new Promise((e) => {
            ((this.app.pending = { kind: `hand`, cands: n, purpose: r, resolve: e }), this.app.render());
          })
    );
  }
  chooseOpponent(e, t, n, r) {
    return n.length === 1
      ? Promise.resolve(n[0])
      : new Promise((e) => {
          ((this.app.pending = { kind: `opp`, cands: n, resolve: e, purpose: r }), this.app.render());
        });
  }
  wantsCancel(e, t, n, r) {
    return this.app.askTimed(`${g(e.p(n).name)}が「${g(s(r).name)}」を使いました。打ち消しますか？`, r);
  }
  choosePlacement(e, t, n) {
    let r = this.app.prePlace;
    return ((this.app.prePlace = null), r ? Promise.resolve(r) : this.app.pickPlacement(e, t, n, !1));
  }
  pickPlacementUI(e, t, n, i) {
    let a = e.p(t);
    return e.fieldRule() === `fluid`
      ? this.pickPipeUI(e, t, n, i)
      : new Promise((e) => {
          let t = `N`,
            o = () => {
              let s = [];
              for (let e = 0; e <= a.field.length; e++) {
                let n = a.field.map((e) => e.pole ?? null);
                n.splice(e, 0, t);
                let i = (n[e - 1] && n[e - 1] !== t) || (n[e + 1] && n[e + 1] !== t);
                if (
                  (s.push(
                    `<button class="slotbtn${i ? ` att` : ``}" data-a="pl-${e}">${i ? `🧲 引き合う` : `ここ`}</button>`,
                  ),
                  e < a.field.length)
                ) {
                  let t = a.field[e];
                  s.push(
                    `<div class="slotcard">${r(t.card, { cost: !1, style: `--w:52px` })}${t.pole ? `<b class="pole ${t.pole}">${t.pole}</b>` : ``}</div>`,
                  );
                }
              }
              let c = {
                "pl-N": () => {
                  ((t = `N`), o());
                },
                "pl-S": () => {
                  ((t = `S`), o());
                },
                "pl-cancel": () => {
                  (this.app.closeModal(), e(null));
                },
              };
              for (let n = 0; n <= a.field.length; n++)
                c[`pl-${n}`] = () => {
                  (this.app.closeModal(), e({ pole: t, pos: n }));
                };
              this.app.openModal(
                `<div class="sheet placesheet" data-nodismiss><h2>🧲 磁石をどう置く？</h2>
          <div class="placehead">${r(n, { cost: !1, style: `--w:64px` })}<p class="small">磁気の粒子・装置は<b>N極かS極</b>をもちます。となりが<b>違う極</b>なら引き合って、2体とも<b>力+1</b>。同じ極の相手の磁石を攻撃すると、<b>はじき返せます</b>。</p></div>
          <div class="polepick"><button class="btn ${t === `N` ? `gold` : `sub`}" data-a="pl-N"><b class="pole N">N</b> N極</button><button class="btn ${t === `S` ? `gold` : `sub`}" data-a="pl-S"><b class="pole S">S</b> S極</button></div>
          <p class="small">置く場所を選んでください（実験台の並び）：</p><div class="slotrow">${s.join(``)}</div>${i ? `<div class="acts"><button class="btn sub" data-a="pl-cancel" data-back>やめる（出さない）</button></div>` : ``}</div>`,
                c,
              );
            };
          o();
        });
  }
  pickPipeUI(e, t, n, i) {
    let a = e.p(t);
    return a.field.length
      ? new Promise((e) => {
          let t = [];
          for (let e = 0; e <= a.field.length; e++)
            if (
              (t.push(
                `<button class="slotbtn" data-a="pl-${e}">${e === a.field.length ? `ここ（右端＝出口の前）` : `ここ`}</button>`,
              ),
              e < a.field.length)
            ) {
              let n = a.field[e];
              t.push(
                `<div class="slotcard">${r(n.card, { cost: !1, style: `--w:52px` })}<b class="pole pr">💧${n.pr ?? 0}</b></div>`,
              );
            }
          let o = {
            "pl-cancel": () => {
              (this.app.closeModal(), e(null));
            },
          };
          for (let t = 0; t <= a.field.length; t++)
            o[`pl-${t}`] = () => {
              (this.app.closeModal(), e({ pole: `N`, pos: t }));
            };
          this.app.openModal(
            `<div class="sheet placesheet" data-nodismiss><h2>💧 パイプのどこに入れる？</h2>
        <div class="placehead">${r(n, { cost: !1, style: `--w:64px` })}<p class="small">実験台は<b>左（上流）→右（下流）</b>のパイプです。圧力は<b>ターンの終わりに1つ右へ</b>流れ、<b>右端のカード</b>から出口へ出て、その【出口】の効果になります。</p></div>
        <p class="small">入れる場所を選んでください：</p><div class="slotrow">${t.join(``)}</div>${i ? `<div class="acts"><button class="btn sub" data-a="pl-cancel" data-back>やめる（出さない）</button></div>` : ``}</div>`,
            o,
          );
        })
      : Promise.resolve({ pole: `N`, pos: 0 });
  }
  chooseStore(e, t, n, r) {
    let i = e.p(t),
      a = this.app.preEnd;
    if (a) return a.kind === `store` ? ((this.app.preEnd = null), Promise.resolve(!0)) : Promise.resolve(!1);
    let o = e.chargeCap(i) - (i.charge ?? 0),
      s = Math.min(o, n + +(e.lawKey() === `kirchhoff`));
    return new Promise((n) => {
      this.app.openModal(
        `<div class="sheet storesheet" data-nodismiss><h2>⚡ 余ったJをどうする？</h2>
        <p class="small">電気の対戦では、余ったJを<b>電荷</b>にためられます（1J＝電荷1）。電荷はターンをまたいでも<b>なくならず</b>、放電などのカードで一気に使えます。<b>電荷・持ち越し・シールドのどれか1つ</b>です。</p>
        <div class="storeopts"><button class="btn gold" data-a="store-yes"><b>⚡ 電荷にためる</b><small>電荷 ${i.charge ?? 0} → ${(i.charge ?? 0) + s}（上限${e.chargeCap(i)}）</small></button>
        <button class="btn sub" data-a="store-carry" data-back><b>💰 持ち越す</b><small>次のターンに ${r}J</small></button>
        ${this.canShield(e, t) ? `<button class="btn sub" data-a="store-shield"><b>🛡 シールドを張る</b><small>カード1枚の耐久+${Math.min(2, i.J)}（相手のターンのあいだ）</small></button>` : ``}</div></div>`,
        {
          "store-yes": () => {
            (this.app.closeModal(), n(!0));
          },
          "store-carry": () => {
            (this.app.closeModal(), (this.endPick = `carry`), n(!1));
          },
          "store-shield": () => {
            (this.app.closeModal(), (this.endPick = `shield`), n(!1));
          },
        },
      );
    });
  }
  chooseKeep(e, t, n) {
    let r = this.app.keepId;
    this.app.keepId = null;
    let i = e.p(t),
      a = r ? n.find((e) => i.hand[e] === r) : void 0;
    return Promise.resolve(a ?? null);
  }
  endPick = null;
  canShield(e, t) {
    return (
      e.s.params.shield !== !1 &&
      e.fieldRule() !== `mag` &&
      e
        .p(t)
        .field.some(
          (t) => s(t.card).type === `particle` || (!!e.s.params.shieldDevice && s(t.card).type === `device`),
        )
    );
  }
  async chooseShield(e, t, n, i) {
    let a = e.p(t),
      o = a.field.filter(
        (t) => s(t.card).type === `particle` || (!!e.s.params.shieldDevice && s(t.card).type === `device`),
      );
    if (!o.length) return null;
    let c = this.app.preEnd;
    if (((this.app.preEnd = null), c?.kind === `carry` || c?.kind === `store`)) return null;
    if (c?.kind === `shield` && c.uid !== void 0 && o.some((e) => e.uid === c.uid)) return { uid: c.uid, n };
    let l = this.endPick;
    if (((this.endPick = null), l === `carry`)) return null;
    for (;;) {
      if (
        l !== `shield` &&
        !(await new Promise((e) => {
          this.app.openModal(
            `<div class="sheet storesheet" data-nodismiss><h2>余った${a.J}Jをどうする？</h2>
          <p class="small">持ち越すか、シールドを張るかの<b>どちらか1つ</b>です。</p>
          <div class="storeopts"><button class="btn gold" data-a="end-carry" data-back><b>💰 持ち越す</b><small>次のターンに ${i}J</small></button>
          <button class="btn sub" data-a="end-shield"><b>🛡 シールドを張る</b><small>カード1枚の耐久+${n}（相手のターンのあいだ。Jは持ち越さない）</small></button></div></div>`,
            {
              "end-carry": () => {
                (this.app.closeModal(), e(!1));
              },
              "end-shield": () => {
                (this.app.closeModal(), e(!0));
              },
            },
          );
        }))
      )
        return null;
      l = null;
      let t = await new Promise((t) => {
        let s = {
            "sh-none": () => {
              (this.app.closeModal(), t(null));
            },
            "sh-back": () => {
              (this.app.closeModal(), t(`back`));
            },
          },
          c = o
            .map((i) => {
              let a = [n]
                .map(
                  (e) => (
                    (s[`sh-${i.uid}-${e}`] = () => {
                      (this.app.closeModal(), t({ uid: i.uid, n: e }));
                    }),
                    `<button class="btn sub" data-a="sh-${i.uid}-${e}">🛡 耐久+${e}（${e}J）</button>`
                  ),
                )
                .join(``);
              return `<div class="shrow">${r(i.card, { cost: !1, power: e.power(i), hp: e.hp(i), dmg: 0 })}<div class="opts">${a}</div></div>`;
            })
            .join(``);
        this.app.openModal(
          `<div class="sheet shieldsheet" data-nodismiss><h2>🛡 どのカードにシールドを張る？</h2>
        <p class="small">余ったJ（${a.J}J）で、実験台のカード1枚（粒子か装置）の<b>耐久</b>を上げられます（1Jにつき+1、最大+2なので、今は<b>+${n}</b>）。効くのは<b>相手のターンのあいだ</b>だけです。<br><b>シールドを張ると、Jは持ち越せません。</b>張らなければ${i}J持ち越します。</p>
        <div class="shlist">${c}</div>
        <div class="acts"><button class="btn sub" data-a="sh-back" data-back>← 戻る</button><button class="btn sub" data-a="sh-none">やめて${i}J持ち越す</button></div></div>`,
          s,
        );
      });
      if (t !== `back`) return t;
    }
  }
  chooseOption(e, t, n, i, a) {
    return new Promise((e) => {
      let t =
          i === `valve`
            ? `弁：ターンの終わりの流れで、この弁の圧力を流しますか？`
            : i === `pending`
              ? `どの予約を今すぐ起こしますか？`
              : i === `hasten`
                ? `どの予約を1ターン早めますか？`
                : i === `tutor`
                  ? `観察：山札か捨て札から、手札に加えるカードを選んでください`
                  : `どれにしますか？`,
        o = {};
      (n.forEach((t, n) => {
        o[`opt-${n}`] = () => {
          (this.app.closeModal(), e(n));
        };
      }),
        this.app.openModal(
          `<div class="sheet" data-nodismiss><h2>${t}</h2><div class="opts wrap">${n
            .map((e, t) => {
              let n = e.indexOf(`：`),
                i =
                  n > 0
                    ? `<b>${g(e.slice(0, n))}</b><span style="font-weight:400">${g(e.slice(n + 1))}</span>`
                    : g(e);
              return a?.[t]
                ? `<button class="btn sub optcard" data-a="opt-${t}">${r(a[t], { cost: !1, style: `--w:54px;pointer-events:none` })}<span class="optx">${i}</span></button>`
                : `<button class="btn sub" style="width:100%;flex-direction:column;align-items:flex-start;text-align:left;height:auto;padding:8px 12px" data-a="opt-${t}">${i}</button>`;
            })
            .join(``)}</div></div>`,
          o,
        ));
    });
  }
  wantsCage(e, t, n, r) {
    return this.app.askTimed(
      `${g(s(r.card).name)}が${g(s(n.card).name)}を壊そうとしています。ファラデーケージで防ぎますか？`,
      n.card,
      e,
    );
  }
  chooseState(e, t, n, r, i) {
    return new Promise((t) => {
      let a = i ? `あなたの` : `${g(e.p(n.owner).name)}の`,
        o = [`st-a`, `st-b`, `st-c`, `st-d`],
        c = {};
      (r.forEach((e, n) => {
        c[o[n]] = () => {
          (this.app.closeModal(), t(e));
        };
      }),
        this.app.openModal(
          `<div class="sheet" data-nodismiss><h2>【未確定】の確定</h2><p>${a}「${g(s(n.card).name)}」が確定します。${i ? `どの状態にしますか？` : `相手の粒子をどの状態にしますか？`}</p>
        <div class="statepick">${r.map((e, t) => `<div>${v(e)}<button class="btn" data-a="${o[t]}">こちらにする</button></div>`).join(``)}</div></div>`,
          c,
        ));
    });
  }
};
function Io() {
  try {
    return localStorage.getItem(`pl-lastroom`);
  } catch {
    return null;
  }
}
function Lo(e) {
  try {
    localStorage.setItem(`pl-lastroom`, e);
  } catch {}
}
function Ro() {
  try {
    localStorage.removeItem(`pl-lastroom`);
  } catch {}
}
var zo = class {
  root;
  st = vo();
  screen = `home`;
  game = null;
  me = 0;
  ais = new Map();
  busy = !1;
  pending = null;
  modal = null;
  modalHandlers = {};
  tab = `market`;
  oppOpen = new Set();
  undoSnap = null;
  research = null;
  setup = { players: 2, level: `normal`, field: `random`, tier: 4, opp: `auto`, series: 1, target: 24 };
  series = null;
  cpuFace = new Map();
  onlineCpus = [];
  cpuTier = 4;
  timeLimitSel = 0;
  onlineSeriesSel = 1;
  onlineTargetSel = 24;
  pickSent = new Set();
  turnClock = null;
  netTimer = null;
  autoAll = !1;
  giveUp = !1;
  spectate = !1;
  wpHist = [];
  recSnaps = [];
  recGame = null;
  recKey = ``;
  rpFrames = [];
  rpGame = null;
  rpKey = ``;
  lastRpId = null;
  rpShared = !1;
  rematch = null;
  rmSetup = null;
  rmGames = [];
  lastRp = null;
  rpList = [];
  otherRooms = [];
  otherAt = 0;
  otherAsked = new Set();
  rp = null;
  hlSrc = null;
  hlWait = null;
  wpGame = null;
  wpKey = ``;
  specTier = [99, 99];
  specOpen = !1;
  dexTab = `cards`;
  dexField = `neutral`;
  achGroup = ``;
  setTab = `look`;
  deckField = `mech`;
  deckEdit = null;
  lobbyTab = `make`;
  lastDmg = new Map();
  attackFrom = null;
  attackPow = 0;
  newAch = [];
  practiceOpen = !1;
  deckListHTML() {
    let e = this.deckField,
      t = Xa()[e];
    return `<h2>最初のデッキ</h2><p class="small">対戦は、この分野で「★使う」にしたデッキ（10枚）で始まります。1周目の手札5枚のうち4枚は電池です（電池が4枚未満ならあるだけ）。作っていない分野は、はじめて遊ぶ前に作ります。</p>
      <div class="fieldpick">${m.map((t) => `<button class="${t === e ? `on` : ``}" data-a="deckfield" data-v="${t}" style="--fc:var(--f-${t})">${g($[t] ?? t)}</button>`).join(``)}</div>${(t?.list ?? []).map((e, n) => `<div class="deckrow${t.sel === n ? ` on` : ``}"><button class="btn sub" data-a="decksel" data-v="${n}">${t.sel === n ? `★ 使う` : `☆ これを使う`}</button><b>${g(e.name)}</b><span class="small">${e.cards.length}枚</span><button class="btn sub" data-a="deckedit" data-v="${n}">直す</button><button class="btn sub" data-a="deckdel" data-v="${n}">消す</button></div>`).join(``) || `<p class="small">まだありません。</p>`}
      ${(t?.list.length ?? 0) >= 3 ? `<p class="small">1つの分野に保存できるのは3つまでです（新しく作るときは、どれかを消すか直してください）。</p>` : `<button class="btn" data-a="decknew">＋ 新しいデッキを作る（${t?.list.length ?? 0}/3）</button>`}`;
  }
  openDeckEditor() {
    let e = this.deckEdit;
    if (!e) return;
    let t = Zt(e.field),
      n = Object.keys(t),
      i = (t) => e.cards.filter((e) => e === t).length,
      a = Qa(e.field, e.cards),
      o = n
        .map(
          (n) =>
            `<div class="deckcard">${r(n, { cls: `peekable`, style: `--w:58px` })}<div class="dcnt"><button class="btn sub" data-a="dk-${n}-m" ${i(n) ? `` : `disabled`}>−</button><b>${i(n)}</b><button class="btn sub" data-a="dk-${n}-p" ${i(n) < t[n] && e.cards.length < 10 ? `` : `disabled`}>＋</button></div><small>上限${t[n]}</small></div>`,
        )
        .join(``),
      s = {
        "dk-cancel": () => {
          let t = e.done;
          ((this.deckEdit = null), this.closeModal(), this.render(), t?.(!1));
        },
        "dk-default": () => {
          ((e.cards = tn(e.field)), this.openDeckEditor());
        },
        "dk-save": () => {
          if (Qa(e.field, e.cards)) return;
          let t = (document.getElementById(`deckname`)?.value ?? ``).trim();
          to(e.field, e.idx, { name: t, cards: [...e.cards] });
          let n = e.done;
          ((this.deckEdit = null), this.closeModal(), this.render(), n?.(!0));
        },
      };
    for (let t of n)
      ((s[`dk-${t}-p`] = () => {
        let n = document.getElementById(`deckname`)?.value;
        (n !== void 0 && (e.name = n), e.cards.push(t), this.openDeckEditor());
      }),
        (s[`dk-${t}-m`] = () => {
          let n = document.getElementById(`deckname`)?.value;
          n !== void 0 && (e.name = n);
          let r = e.cards.lastIndexOf(t);
          (r >= 0 && e.cards.splice(r, 1), this.openDeckEditor());
        }));
    this.openModal(
      `<div class="sheet decksheet" data-nodismiss><h2>🃏 ${g($[e.field] ?? e.field)}の最初のデッキ</h2>
      <p class="small">ちょうど<b>10枚</b>にします。1周目の手札5枚のうち4枚は電池です。論文など点が入るカードは入れられません。</p>
      <input id="deckname" class="deckname" maxlength="20" placeholder="デッキの名前（空なら「${g($[e.field] ?? e.field)}デッキ1」など）" value="${g(e.name)}">
      <div class="decktotal ${e.cards.length === 10 ? `ok` : ``}">${e.cards.length} / 10枚</div>
      <div class="deckgrid">${o}</div>
      ${a && e.cards.length === 10 ? `<p class="small warn">${g(a)}</p>` : ``}
      <div class="acts"><button class="btn sub" data-a="dk-default">おすすめにする</button><button class="btn sub" data-a="dk-cancel" data-back>やめる</button><button class="btn" data-a="dk-save" ${a ? `disabled` : ``}>保存する</button></div></div>`,
      s,
    );
  }
  async ensureDeck(e) {
    return (
      $a(e) ||
      (((await new Promise((t) => {
        let n = Xa()[e],
          r = n && n.list.length >= 3 ? n.sel : -1;
        ((this.deckEdit = { field: e, idx: r, name: r >= 0 ? n.list[r].name : ``, cards: tn(e), done: t }),
          this.openDeckEditor(),
          this.toast(
            `${$[e] ?? e}ではじめて遊ぶので、最初のデッキを作りましょう（おすすめのままでも保存できます）`,
            !0,
          ));
      }))
        ? $a(e)
        : null) ??
        tn(e))
    );
  }
  keepId = null;
  toggleKeep(e) {
    ((this.keepId = this.keepId === e ? null : e),
      this.toast(this.keepId ? `📌「${s(e).name}」を次のターンに残します` : `📌 残すのをやめました`),
      this.render());
  }
  prePlace = null;
  preDiscard = null;
  pickPlacement(e, t, n, r) {
    return new Fo(this).pickPlacementUI(e, t, n, r);
  }
  goBack() {
    let e = document.getElementById(`modal-root`);
    if (this.modal) {
      let t = e?.querySelector(`[data-back]`);
      return t
        ? (t.click(), !0)
        : (e?.querySelector(`[data-nodismiss]`) ||
            ((this.practiceOpen &&= !1), (this.specOpen = !1), this.closeModal(), this.render()),
          !0);
    }
    let t = document.querySelector(`[data-a="skip"]`);
    return t
      ? (t.click(), !0)
      : this.screen === `battle` && this.rp
        ? (this.exitReplay(), !0)
        : this.screen === `battle`
          ? (document.querySelector(`[data-a="quit"]`)?.click(), !0)
          : this.screen !== `home` && ((this.screen = `home`), this.render(), window.scrollTo(0, 0), !0);
  }
  endSent = !1;
  tut = null;
  online = null;
  guideFromHome = !1;
  fxQ = [];
  fxBusy = !1;
  fxFeed = [];
  confettiFor = new WeakSet();
  fxRects = [];
  curRects = new Map();
  lastRects = new Map();
  installEvt = null;
  codeInput = ``;
  friends = [];
  friendsLoaded = !1;
  friendName = ``;
  roomMode = `code`;
  friendSel = new Set();
  invites = [];
  invAt = 0;
  seenUids = new Set();
  liftHand = -1;
  banner = null;
  bannerNext = null;
  constructor(e) {
    ((this.root = e),
      e.addEventListener(`click`, (e) => this.onClick(e)),
      e.addEventListener(`change`, (e) => {
        let t = e.target;
        (t.id === `importfile` && t.files?.[0] && this.importSave(t.files[0]),
          t.id === `rpjump` && t.value !== `` && (this.rpStop(), this.showFrame(Number(t.value))));
      }),
      e.addEventListener(`input`, (e) => {
        let t = e.target;
        if (
          (t.id === `nick` && ((this.st.nickname = t.value), Do(this.st)),
          t.id === `spectier0` || t.id === `spectier1`)
        ) {
          let e = t.id === `spectier0` ? 0 : 1;
          this.specTier[e] = Number(t.value);
          let n = document.getElementById(`${t.id}-v`);
          n &&
            (n.textContent = `Lv.${t.value} ${jn(k(this.setup.field === `random` ? null : this.setup.field))[Number(t.value) - 1]}`);
        }
        if (t.id === `tier`) {
          this.setup.tier = Number(t.value);
          let e = document.getElementById(`tier-v`);
          e && (e.textContent = `Lv.${t.value} ${jn(k(this.setup.field))[Number(t.value) - 1]}`);
        }
        if (t.id === `cputier`) {
          this.cpuTier = Number(t.value);
          let e = document.getElementById(`cputier-v`);
          e && (e.textContent = `Lv.${t.value} ${Mn[Number(t.value) - 1]}`);
        }
        if (t.id === `bgmvol` || t.id === `sfxvol`) {
          (t.id === `bgmvol` ? (this.st.bgmVol = Number(t.value)) : (this.st.sfxVol = Number(t.value)),
            Ie(this.st.bgmVol / 100, this.st.sfxVol / 100),
            Do(this.st));
          let e = document.getElementById(t.id + `-v`);
          (e && (e.textContent = t.value), t.id === `sfxvol` && O(`buy`));
        }
        (t.id === `code` && (this.codeInput = t.value.replace(/\D/g, ``).slice(0, 4)),
          t.id === `friendname` && (this.friendName = t.value.slice(0, 12)));
      }),
      e.addEventListener(`dragstart`, (e) => {
        let t = e.target.closest(`[data-hand]`);
        t && e.dataTransfer && e.dataTransfer.setData(`text/plain`, t.dataset.hand);
      }),
      e.addEventListener(`dragover`, (e) => {
        let t = e.target.closest(`.field.mine`);
        t && (e.preventDefault(), t.classList.add(`drop`));
      }),
      e.addEventListener(`drop`, (e) => {
        if (!e.target.closest(`.field.mine`)) return;
        e.preventDefault();
        let t = Number(e.dataTransfer?.getData(`text/plain`));
        Number.isNaN(t) || this.playCard(t);
      }),
      this.applyTheme(),
      Fe(this.st.sound),
      this.applyFont(),
      bo(),
      Ie(this.st.bgmVol / 100, this.st.sfxVol / 100),
      Le(),
      this.render());
    let t = location.hash.match(/^#battle-(\d)/);
    t && ((this.setup.players = Number(t[1])), (this.st.motion = !1), this.startPractice());
    let n = 0;
    window.addEventListener(`resize`, () => {
      (clearTimeout(n), (n = window.setTimeout(() => this.fitScreen(), 120)));
    });
    try {
      history.pushState({ pl: 1 }, ``);
    } catch {}
    if (
      (window.addEventListener(`popstate`, () => {
        if (this.goBack())
          try {
            history.pushState({ pl: 1 }, ``);
          } catch {}
        else history.back();
      }),
      window.addEventListener(`beforeinstallprompt`, (e) => {
        (e.preventDefault(), (this.installEvt = e), this.screen === `home` && this.render());
      }),
      window.addEventListener(`appinstalled`, () => {
        ((this.installEvt = null), this.render());
      }),
      location.hash === `#dex` && ((this.screen = `dex`), this.render()),
      !location.hash &&
        Wi() &&
        So() &&
        setTimeout(() => {
          this.screen === `home` && !this.modalOpen() && this.showNews();
        }, 1500),
      location.hash === `#tutorial` && this.startTutorial(),
      Ha(),
      location.hash === `#gallery`)
    ) {
      this.root.innerHTML = `<div class="page" style="max-width:none"><div style="display:flex;flex-wrap:wrap;gap:14px">${[
        ...d(),
        ...a,
      ]
        .filter((e) => {
          let t = new URLSearchParams(location.search),
            n = t.get(`ids`),
            r = t.get(`pre`);
          return n
            ? n.split(`,`).includes(e)
            : r
              ? r.split(`,`).some((t) => e.startsWith(t))
              : !location.search.includes(`disc`) || e.startsWith(`D`);
        })
        .map((e) => r(e, { style: `--w:120px` }))
        .join(``)}</div></div>`;
      return;
    }
    let i = location.hash.match(/^#guide-(\d)$/);
    i && this.openModal(ha(Number(i[1]), !0));
    let o = location.hash.match(/^#r=([A-Za-z0-9]{6})$/);
    o && (history.replaceState(null, ``, location.pathname), this.openShared(o[1]));
    let s = location.hash.match(/^#card-(\w+)$/);
    s && this.openModal(`<div class="sheet">${v(s[1])}${la(s[1])}</div>`);
    let c = location.hash.match(/^#auto-(\d)/);
    c &&
      ((this.setup.players = Number(c[1])),
      (this.st.motion = !1),
      (this.st.sound = !1),
      Fe(!1),
      (this.autoAll = !0),
      this.startPractice());
  }
  applyTheme() {
    document.body.className = `theme-${this.st.theme}`;
  }
  stageBusy() {
    return this.bigBusy || !!document.querySelector(`.fxp-myturn, .fxp-vs, .turnbar`);
  }
  whenStageFree(e, t = 0) {
    !this.stageBusy() || t >= 8e3 ? e() : setTimeout(() => this.whenStageFree(e, t + 250), 250);
  }
  toast(e, t = !1) {
    let n = () => {
      let n = document.createElement(`div`),
        r = document.querySelectorAll(`.toast`).length;
      ((n.className = `toast` + (t ? ` gold` : ``)),
        n.style.setProperty(`--ti`, String(r)),
        (n.innerHTML = Ka(e)),
        document.body.appendChild(n),
        setTimeout(() => n.remove(), t ? 2600 : 1900));
    };
    t ? this.whenStageFree(n) : n();
  }
  onClick(e) {
    let t = e.target.closest(`[data-a]`);
    if (!t) {
      e.target.classList.contains(`modal`) &&
        !this.pending &&
        this.modal &&
        !this.modal.includes(`data-nodismiss`) &&
        this.closeModal();
      return;
    }
    let n = t.dataset.a,
      r = t.dataset.v ?? ``,
      i = this.modalHandlers[n];
    if (i) {
      i();
      return;
    }
    let a = Number(r);
    switch (n) {
      case `goto`:
        ((this.screen = r),
          r === `reform` && wo(),
          (r === `friends` || r === `lobby`) && this.loadFriends(!0),
          this.render(),
          (r === `reform` || r === `home`) && window.scrollTo(0, 0));
        break;
      case `rjump`:
        document.getElementById(r)?.scrollIntoView({ behavior: `smooth`, block: `start` });
        break;
      case `theme`:
        ((this.st.theme = r), Do(this.st), this.applyTheme(), this.render());
        break;
      case `settitle`:
        (mi(r || null), this.render());
        break;
      case `gold`:
        (hi(r === `on`), document.body.classList.toggle(`goldframe`, r === `on`), this.render());
        break;
      case `board`:
        (vi(r), bi(), this.render());
        break;
      case `back`:
        (yi(r), bi(), this.render());
        break;
      case `tlimit`:
        ((this.timeLimitSel = Number(r)), this.render());
        break;
      case `oseries`:
        ((this.onlineSeriesSel = Number(r)), this.render());
        break;
      case `otarget`:
        ((this.onlineTargetSel = Number(r)), this.render());
        break;
      case `away`: {
        let e = this.online;
        if (!e || e.myIdx < 0) break;
        let t = !e.away.has(e.myIdx);
        e.send({ t: `away`, idx: e.myIdx, on: t })
          .then(() => this.toast(t ? `相手に「移動中」と表示しました` : `移動中の表示を消しました`))
          .catch((e) => this.toast(g(e.message)));
        break;
      }
      case `opick`: {
        let e = this.online,
          t = e?.series;
        if (!e || !t || this.pickSent.has(e.gameIdx)) break;
        (this.pickSent.add(e.gameIdx), Rt(t, `あなた`, !0, null).then((t) => e.sendPick(t)));
        break;
      }
      case `rejoin`: {
        let e = Io();
        e && this.enterRoom(e);
        break;
      }
      case `rejoinx`:
        (this.closeModal(), this.enterRoom(r));
        break;
      case `news`:
        this.showNews();
        break;
      case `lawnext`: {
        let e = this.game;
        e?.s.lawNext &&
          this.openModal(
            `<div class="sheet"><h2>⏳ 次の法則（${(e.s.lawAt ?? 0) + 1}周目から）</h2>${v(e.s.lawNext)}<p class="small">${e.s.params.lawEvery}周ごとに、この分野の法則からランダムに1つが「時代の法則」として全員に効きます。次に来る法則は、いつも先に分かります。</p><div class="acts"><button class="btn" data-a="close">とじる</button></div></div>`,
          );
        break;
      }
      case `practice`:
        ((this.practiceOpen = !0), this.render());
        break;
      case `spectate`:
        ((this.specOpen = !0), this.render());
        break;
      case `wpinfo`:
        this.openModal(
          `<div class="sheet"><h2>🔮 勝率</h2><p>今の盤面（点・J・デッキ・実験台・研究テーマなど）から、AIが「それぞれが最後に勝つ確率」を見こんだものです。ターンが終わるたびに変わります。</p><p class="small">その分野のコンピューターどうしの対戦をたくさん見て学んだ見こみなので、外れることもあります。</p><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
        );
        break;
      case `specclose`:
        ((this.specOpen = !1), this.closeModal(), this.render());
        break;
      case `specgo`:
        this.startSpectate();
        break;
      case `practiceclose`:
        ((this.practiceOpen = !1), this.closeModal(), this.render());
        break;
      case `font`:
        ((this.st.font = r), this.applyFont(), Do(this.st), this.render());
        break;
      case `export`:
        this.exportSave();
        break;
      case `import`:
        document.getElementById(`importfile`)?.click();
        break;
      case `sound`:
        ((this.st.sound = r === `on`), Fe(this.st.sound), Do(this.st), this.render());
        break;
      case `motion`:
        ((this.st.motion = r === `on`), Do(this.st), this.render());
        break;
      case `speed`:
        ((this.st.aiSpeed = r), Do(this.st), this.render());
        break;
      case `motion`:
        ((this.st.motion = r === `on`), Do(this.st), this.render());
        break;
      case `hints`:
        ((this.st.hints = r === `on`), Do(this.st), this.render());
        break;
      case `gloss`:
        ((this.st.gloss = r === `on`), Do(this.st), this.render());
        break;
      case `next`:
        if (this.bannerNext) {
          let e = this.bannerNext;
          ((this.bannerNext = null), e());
        }
        break;
      case `status`:
        this.showStatus();
        break;
      case `players`:
        ((this.setup.players = a), this.render());
        break;
      case `series`:
        ((this.setup.series = a), this.render());
        break;
      case `target`:
        ((this.setup.target = a), this.render());
        break;
      case `seriesnext`:
        (this.closeModal(), (this.practiceOpen = !1), this.nextSeriesGame());
        break;
      case `level`:
        ((this.setup.level = r), this.render());
        break;
      case `field`:
        ((this.setup.field = r), this.render());
        break;
      case `oppr`:
        ((this.setup.opp = r), this.render());
        break;
      case `start`: {
        let e = this.setup.field;
        if (uo[e] && !Co(e) && this.setup.series <= 1) {
          (this
            .openModal(`<div class="sheet"><h2>${g($[e])}の分野は初めてです</h2><p>${g($[e])}には、ほかの分野とちがう<b>特別なしくみ</b>があります。実際に動かしながら覚える<b>チュートリアル</b>（数分）をやってみますか？</p>
            <div class="acts"><button class="btn gold" data-a="ftut" data-v="${e}">チュートリアルをやる</button><button class="btn sub" data-a="startskip">やらずに対戦する</button></div></div>`),
            To(e));
          break;
        }
        (yo(), (this.series = null), this.startPractice());
        break;
      }
      case `startskip`:
        (this.closeModal(), yo(), (this.series = null), this.startPractice());
        break;
      case `resume`:
        this.resumePractice();
        break;
      case `install`:
        this.doInstall();
        break;
      case `tochem`:
        break;
      case `noinstall`:
        try {
          localStorage.setItem(`pl-noinstall`, `1`);
        } catch {}
        this.render();
        break;
      case `close`:
        this.closeModal();
        break;
      case `hand`:
        this.clickHand(a);
        break;
      case `unit`:
        this.clickUnit(a);
        break;
      case `market`:
        this.clickMarket(`market`, a);
        break;
      case `supplybuy`:
        this.clickMarket(`supply`, a);
        break;
      case `tab`:
        ((this.tab = r), r === `theme` && (this.shelfNew = !1), this.render());
        break;
      case `shelfgo`:
        ((this.tab = `theme`),
          (this.shelfNew = !1),
          document.getElementById(`bigfx`)?.click(),
          this.render());
        break;
      case `shelfbuy`:
        this.clickMarket(`shelf`, a);
        break;
      case `basebuy`:
        this.clickMarket(`base`, a);
        break;
      case `blackbuy`:
        this.clickMarket(`black`, a);
        break;
      case `opp`:
        (this.oppOpen.has(a) ? this.oppOpen.delete(a) : this.oppOpen.add(a), this.render());
        break;
      case `playall`:
        this.playAllEnergy();
        break;
      case `undo`:
        this.undo();
        break;
      case `end`:
        this.confirmEnd();
        break;
      case `hasten`: {
        let e = this.game;
        this.doOrSend({ t: `hasten` }, async () => {
          await e.hasten();
        });
        break;
      }
      case `research`:
        this.openResearch();
        break;
      case `rzone`:
        this.research && ((this.research.zone = r), this.showResearch());
        break;
      case `rpick`:
        this.pickResearch(t.dataset.z, a);
        break;
      case `rgo`:
        this.doResearch();
        break;
      case `discard`:
        this.showDiscard();
        break;
      case `chargeinfo`:
        if (this.game) {
          let e = this.game.p(this.me);
          this.isMyTurn() && !this.pending && this.game.chargeToJLeft(e) > 0
            ? this.showConvert()
            : this.toast(
                `⚡ 電荷 ${e.charge ?? 0}／${this.game.chargeCap(e)}<br>ターンをまたいでも残る、電気の力。<br>放電などのカードで使います。<br>自分のターンに1回、電荷2ごとに+1Jにできます。`,
              );
        }
        break;
      case `decktab`:
        ((this.deckTab = r), this.showDiscard());
        break;
      case `oppdeck`:
      case `finaldeck`:
        this.showDiscard(a);
        break;
      case `highlight`:
        this.showHighlights(0, this.resultHl());
        break;
      case `rphl`:
        this.rp?.hl && (this.rpStop(), this.showHighlights(0, this.rp.hl));
        break;
      case `replays`:
        this.openReplays();
        break;
      case `rpopen`:
        this.openReplay(r);
        break;
      case `rpshare`:
        this.doShare(r);
        break;
      case `rematch`:
        this.startRematch();
        break;
      case `rmquit`:
        ((this.rematch = null),
          (this.rmGames = []),
          (this.screen = `home`),
          (this.game = null),
          this.render(),
          window.scrollTo(0, 0));
        break;
      case `rpcopy`:
        navigator.clipboard?.writeText(r).then(
          () => this.toast(`コピーしました`),
          () => this.toast(`コピーできませんでした。長押しで選んでください`),
        );
        break;
      case `rpcode`: {
        let e = document.getElementById(`rpcodein`)?.value ?? ``;
        this.openShared(e);
        break;
      }
      case `rpdel`: {
        let e = this.rpList.find((e) => e.id === r);
        e &&
          this.openModal(
            `<div class="sheet"><h2>🗑 記録を消す</h2><p>${g(jr(e))}の記録を消します。ログインしていれば、同じアカウントのほかの端末からも消えます。もとに戻せません。</p>
          <div class="acts"><button class="btn" data-a="rpdelok">消す</button><button class="btn sub" data-a="close">やめる</button></div></div>`,
            {
              rpdelok: () => {
                (this.closeModal(),
                  br(e).then(async () => {
                    ((this.rpList = this.rpList.filter((t) => t.id !== e.id)),
                      this.lastRpId === e.id && (this.lastRpId = null),
                      this.render(),
                      this.toast(`記録を消しました`));
                  }));
              },
            },
          );
        break;
      }
      case `rplast`:
        if (this.lastRpId) {
          let e = this.lastRpId;
          setTimeout(() => void this.openReplay(e), 300);
        }
        break;
      case `rpfav`: {
        let e = this.rpList.find((e) => e.id === r);
        e && ((e.fav = !e.fav), xr(e, e.fav), this.render());
        break;
      }
      case `rpprev`:
        (this.rpStop(), this.showFrame((this.rp?.i ?? 0) - 1));
        break;
      case `rpnext`:
        (this.rpStop(), this.showFrame((this.rp?.i ?? 0) + 1));
        break;
      case `rpplay`:
        this.rp &&
          (this.rp.timer
            ? this.rpStop()
            : (this.rp.timer = window.setInterval(() => {
                this.rp &&
                  (this.rp.i >= this.rp.data.frames.length - 1
                    ? (this.rpStop(), this.render())
                    : this.showFrame(this.rp.i + 1));
              }, 1300)),
          this.render());
        break;
      case `rpexit`:
        this.exitReplay();
        break;
      case `log`:
        this.showLog();
        break;
      case `fieldsinfo`:
        this.game?.s.fields &&
          this.toast(`この対戦の分野は<br><b>${this.game.s.fields.map((e) => $[e] ?? e).join(`・`)}</b>です`);
        break;
      case `activefx`:
        this.openModal(
          `<div class="sheet"><h2>⚡ 今はたらいている効果</h2><div class="actfx">${this.activeHTML()}</div><div class="acts"><button class="btn" data-a="close">閉じる</button></div></div>`,
        );
        break;
      case `lawcard`:
        if (this.game?.s.law) {
          let e = this.game.s.law;
          this.openModal(
            `<div class="sheet"><p class="small">法則は全員で共有する場所に1枚だけ置かれ、<b>全員</b>に効きます。だれかが新しい法則を出すと入れかわります。</p>${v(e)}${la(e)}<div class="acts"><button class="btn" data-a="close">閉じる</button></div></div>`,
          );
        }
        break;
      case `pickopp`:
        if (this.pending?.kind === `opp`) {
          let e = this.pending.resolve;
          ((this.pending = null), this.closeModal(), e(a));
        }
        break;
      case `skip`:
        if (this.pending?.kind === `target`) {
          let e = this.pending.resolve;
          ((this.pending = null), e(null));
        } else if (this.pending?.kind === `hand`) {
          let e = this.pending.resolve;
          ((this.pending = null), e(null));
        }
        this.render();
        break;
      case `goback`:
        this.goBack();
        break;
      case `renameuser`:
        if (this.online) {
          this.toast(`オンライン対戦の部屋にいるあいだは変えられません`);
          break;
        }
        this.openModal(
          `<div class="sheet"><h2>ユーザー名を変える</h2><p class="small">2〜12文字（ひらがな・カタカナ・漢字・英数字・「ー」「_」）。ほかの人と同じ名前は使えません。ログインにも新しい名前を使います。</p>
          <input class="field-input" id="newname" maxlength="12" value="${g(this.st.nickname)}"><p class="small warn" id="renmsg"></p>
          <div class="acts"><button class="btn sub" data-a="close" data-back>やめる</button><button class="btn" data-a="dorename">変える</button></div></div>`,
          {
            dorename: () => {
              let e = (document.getElementById(`newname`)?.value ?? ``).trim(),
                t = document.getElementById(`renmsg`);
              ne(e)
                .then(() => {
                  ((this.st.nickname = e),
                    Do(this.st),
                    re(e),
                    this.closeModal(),
                    this.toast(`ユーザー名を「${g(e)}」にしました`),
                    this.render());
                })
                .catch((e) => {
                  t && (t.textContent = e.message);
                });
            },
          },
        );
        break;
      case `logout`:
        this.openModal(
          `<div class="sheet"><h2>ログアウトしますか？</h2><p>この端末の記録は、クラウドに保存されています。もう一度ログインすると、続きから遊べます。</p>
          <div class="acts"><button class="btn sub" data-a="close" data-back>やめる</button><button class="btn" data-a="dologout">ログアウト</button></div></div>`,
          {
            dologout: () => {
              (ie(), te(), ee().finally(() => location.reload()));
            },
          },
        );
        break;
      case `deckfield`:
        ((this.deckField = r), this.render());
        break;
      case `decksel`:
        (ro(this.deckField, a), this.render());
        break;
      case `deckdel`:
        (no(this.deckField, a), this.render());
        break;
      case `deckedit`: {
        let e = Xa()[this.deckField]?.list[a];
        e &&
          ((this.deckEdit = { field: this.deckField, idx: a, name: e.name, cards: [...e.cards] }),
          this.openDeckEditor());
        break;
      }
      case `decknew`:
        if ((Xa()[this.deckField]?.list.length ?? 0) >= 3) break;
        ((this.deckEdit = { field: this.deckField, idx: -1, name: ``, cards: tn(this.deckField) }),
          this.openDeckEditor());
        break;
      case `newsreform`:
        (this.closeModal(), (this.screen = `reform`), this.render(), window.scrollTo(0, 0));
        break;
      case `rules`: {
        let e = this.game;
        e &&
          this.openModal(
            `<div class="sheet"><h2>⚠ この対戦の特別ルール</h2><ul class="rulelist">${this.specialRules(e)
              .map((e) => `<li>${e}</li>`)
              .join(
                ``,
              )}</ul><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
          );
        break;
      }
      case `quit`: {
        if (this.rp) {
          this.exitReplay();
          break;
        }
        let e = this.online
            ? this.game && !this.game.s.finished
              ? `オンライン対戦からぬけますか？<br>ぬけても<b>負けにはなりません</b>。ホームの「オンライン対戦にもどる」で続きから戻れます（どちらかが新しいオンライン対戦を始めると、この対戦は勝ち負けなしで終わります）。`
              : `オンライン対戦の部屋から出ますか？`
            : this.tut
              ? `練習をやめてホームにもどりますか？`
              : `ホームにもどりますか？<br>あとで「続きから」で再開できます。`,
          t = this.canSurrender();
        this.openModal(
          `<div class="sheet"><h2>確認</h2><p>${e}</p><div class="acts"><button class="btn sub" data-a="close" data-back>続ける</button><button class="btn" data-a="doquit">もどる</button>${t ? `<button class="btn sub danger" data-a="surrender">🏳 降参する</button>` : ``}</div></div>`,
        );
        break;
      }
      case `surrender`: {
        let e = this.game;
        if (!e || !this.canSurrender()) break;
        let t = e.s.players.filter((e) => !e.surrendered).length > 2;
        this.openModal(
          `<div class="sheet"><h2>🏳 降参しますか？</h2><p>降参すると、この対戦は<b>あなたの負け（最下位）</b>になり、結果の画面に進みます。${t ? `ほかの人は、あなたをぬいて対戦を続けます。` : ``}${this.series ? `<br>先取戦は、この1戦だけ負けになります。` : ``}</p><div class="acts"><button class="btn sub" data-a="close" data-back>やめる</button><button class="btn danger" data-a="dosurrender">降参する</button></div></div>`,
        );
        break;
      }
      case `dosurrender`:
        (this.closeModal(), this.doSurrender());
        break;
      case `doquit`:
        (document.querySelectorAll(`.turnbar, #absentbar`).forEach((e) => e.remove()),
          this.clearReplayView(),
          this.saveGame(),
          this.leaveOnline(),
          (this.game = null),
          (this.tut = null),
          (this.screen = `home`),
          this.closeModal(),
          this.render());
        break;
      case `again`:
        this.startPractice();
        break;
      case `tutorial`:
        (this.closeModal(), this.startTutorial());
        break;
      case `guide`:
        (t.dataset.home ? (this.guideFromHome = !0) : this.modal === null && (this.guideFromHome = !1),
          this.openModal(ha(Number(r), this.guideFromHome)));
        break;
      case `mkroom`:
        this.makeRoom();
        break;
      case `joinroom`:
        this.enterRoom(this.codeInput);
        break;
      case `startroom`: {
        let e = this.online;
        if (!e) break;
        t.setAttribute(`disabled`, ``);
        let n = this.onlineCpus.slice(0, 4 - e.room.players.length);
        he(e.code)
          .then(() => e.send({ t: `setup`, cpus: n }))
          .then(() => e.refreshRoom())
          .catch((e) => {
            (this.toast(g(e.message)), this.render());
          });
        break;
      }
      case `addcpu`:
        if (this.online && this.online.room.players.length + this.onlineCpus.length < 4) {
          let e = this.online.room.seed.match(/\|field=(\w+)/)?.[1],
            t = e && e !== `random` ? Xn(e) : Jn[Math.floor(Math.random() * Jn.length)];
          (this.onlineCpus.push({
            name: `${t.name}（Lv.${this.cpuTier}）`,
            level: `normal`,
            tier: this.cpuTier,
            rid: t.id,
          }),
            this.render());
        }
        break;
      case `delcpu`:
        (this.onlineCpus.splice(a, 1), this.render());
        break;
      case `leaveroom`:
        (this.leaveOnline(), (this.screen = `lobby`), this.render());
        break;
      case `tutnext`:
        this.tut && ((this.tut.step += 1), this.render());
        break;
      case `tutend`:
        (this.tut?.field ? To(this.tut.field) : Eo(),
          (this.tut = null),
          this.render(),
          this.announceAch(Si()));
        break;
      case `ftut`:
        (this.closeModal(), this.startFieldTutorial(r));
        break;
      case `dextab`:
        ((this.dexTab = r), this.render());
        break;
      case `dexfield`:
        ((this.dexField = r), this.render());
        break;
      case `achgroup`:
        ((this.achGroup = r), this.render());
        break;
      case `settab`:
        ((this.setTab = r), this.render());
        break;
      case `lobbytab`:
        ((this.lobbyTab = r), this.render());
        break;
      case `roommode`:
        ((this.roomMode = r === `friends` ? `friends` : `code`),
          this.roomMode === `friends` && this.loadFriends(),
          this.render());
        break;
      case `fsel`:
        (this.friendSel.has(r) ? this.friendSel.delete(r) : this.friendSel.add(r), this.render());
        break;
      case `freq`:
        this.doFriendRequest();
        break;
      case `fyes`:
      case `fno`:
        be(r, n === `fyes`)
          .then(() => this.loadFriends(!0))
          .catch((e) => this.toast(g(e.message)));
        break;
      case `fdel`:
        this.openModal(
          `<div class="sheet"><h2>確認</h2><p>「${g(this.friends.find((e) => e.uid === r)?.name ?? ``)}」を友達から外しますか？</p><div class="acts"><button class="btn sub" data-a="close" data-back>やめる</button><button class="btn danger" data-a="fdelok" data-v="${g(r)}">外す</button></div></div>`,
        );
        break;
      case `fdelok`:
        (this.closeModal(),
          this.friendSel.delete(r),
          xe(r)
            .then(() => this.loadFriends(!0))
            .catch((e) => this.toast(g(e.message))));
        break;
      case `invmore`: {
        let e = this.online;
        if (!e) break;
        Se(e.room.code, [r])
          .then((e) => this.toast(e ? `招待しました` : `招待できませんでした`))
          .catch((e) => this.toast(g(e.message)));
        break;
      }
      case `invjoin`:
        this.enterRoom(r)
          .then(() => we(r))
          .finally(() => {
            this.invites = this.invites.filter((e) => e.code !== r);
          });
        break;
      case `invno`:
        (we(r), (this.invites = this.invites.filter((e) => e.code !== r)), this.render());
        break;
      case `dexcard`:
        this.showDexCard(r);
    }
  }
  openModal(e, t = {}) {
    ((this.modal = e), (this.modalHandlers = t), this.renderModal());
  }
  closeModal() {
    ((this.hlWait = null),
      (this.modal = null),
      (this.modalHandlers = {}),
      (this.research = null),
      this.renderModal());
  }
  renderModal() {
    let e = document.getElementById(`modal-root`);
    e || ((e = document.createElement(`div`)), (e.id = `modal-root`), this.root.appendChild(e));
    let t = this.modal ? `<div class="modal">${Ka(this.modal)}</div>` : ``;
    (t !== this.lastModalHtml || e.dataset.r !== `1`) &&
      ((e.innerHTML = t), (this.lastModalHtml = t), (e.dataset.r = `1`));
  }
  lastHtml = ``;
  lastModalHtml = null;
  askTimed(e, t, n) {
    return new Promise((n) => {
      let r = !1,
        i = (e) => {
          r || ((r = !0), this.closeModal(), n(e));
        };
      (this.openModal(
        `<div class="sheet" data-nodismiss><h2>相手のターン</h2><p>${e}</p>${v(t)}<div class="timer"><div></div></div>
        <div class="acts"><button class="btn" data-a="yes">使う</button><button class="btn sub" data-a="no">使わない</button></div></div>`,
        { yes: () => i(!0), no: () => i(!1) },
      ),
        setTimeout(() => i(!1), 1e4));
    });
  }
  recordSeries(e) {
    let t = this.series;
    !t ||
      this.tut ||
      t.games.length >= Et(t) ||
      t.done ||
      Ht(
        t,
        t.nextField ?? (e.s.fields ?? [`mech`])[0],
        e.s.winner ?? 0,
        e.s.players.map((e) => e.dp),
        e.s.players.filter((e) => e.surrendered).map((e) => e.idx),
      );
  }
  async nextSeriesGame() {
    let e = this.series;
    if (!e || e.done) return;
    let t = Mt(e),
      n = t === 0 ? null : (Yn(e.rids[t] ?? ``)?.field ?? null);
    ((e.nextField = await Rt(e, e.names[t], t === 0, t === 0 ? null : Nt(e, n))),
      (this.screen = `home`),
      await this.startPractice());
  }
  async playVs() {
    let e = this.game;
    if (!e || !this.st.motion) return;
    let t = (t) => (t === this.me && e.p(t).name !== `あなた` ? `${e.p(t).name}（あなた）` : e.p(t).name);
    ((window.__fxp = {
      impactAt: ft,
      stampAt: mt,
      bigNumberAt: pt,
      screenShake: dt,
      whiteFlash: gt,
      shockwave: _t,
      sparks: ht,
      fireworks: vt,
      myTurnBig: xt,
    }),
      await bt(e.s.order.map(t), (e.s.fields ?? []).map((e) => $[e] ?? e).join(`・`), t(e.s.order[0])));
  }
  async decideOrder(e, t) {
    let n = e.length,
      r = [await ot(n, an(n, t)), ...Array.from({ length: n - 1 }, () => rt(n))],
      i = nt(r, Math.random);
    return (await ct(e, r, i), i.order);
  }
  async startPractice(e = !1) {
    ((this.practiceOpen = !1),
      (this.spectate = !1),
      (this.rematch = null),
      (this.rmSetup = null),
      (this.rmGames = []));
    let n = this.setup.players,
      r = this.st.nickname.trim() || `あなた`,
      i = [r],
      a = [new Fo(this)];
    (this.ais.clear(), (this.newAch = []));
    let o =
        typeof e == `string`
          ? {
              fieldsFixed: [e],
              dealMaterial: !1,
              themeAdd: 0,
              paperEscalate: !1,
              themeFrom: 0,
              marketMode: void 0,
              lawEvery: 0,
            }
          : e
            ? {
                fieldsFixed: [`mech`],
                themeGuest: !0,
                dealMaterial: !1,
                paperDisc: !1,
                paperEscalate: !1,
                trashBuy: !1,
                shield: !1,
                keepOne: !1,
                themeAdd: 0,
                themeFrom: 0,
                marketMode: void 0,
                lawEvery: 0,
                marketSize: 7,
              }
            : { ...jo(this.setup.field), target: this.setup.target ?? 24 },
      s = !e && this.setup.series > 1;
    if ((s || (this.series = null), s)) {
      if (!this.series || this.series.done || this.series.n !== n) {
        let e = this.pickResearchers(n - 1, void 0);
        this.series = {
          need: this.setup.series,
          n,
          names: [r, ...e.map((e, t) => `コンピューター${n > 2 ? t + 1 : ``}（Lv.${this.setup.tier}）`)],
          rids: [null, ...e.map((e) => e.id)],
          games: [],
          nextField: null,
          done: !1,
        };
        let t = St[Math.floor(Math.random() * St.length)];
        (await Lt(t, n === 2 ? `${this.series.need}勝先取 スタート！` : `全${Et(this.series)}戦 スタート！`),
          (this.series.nextField = t));
      }
      o.fieldsFixed = [this.series.nextField];
    }
    !e &&
      !o.fieldsFixed?.length &&
      (o.fieldsPerGame ?? 1) === 1 &&
      (o.fieldsFixed = [m[Math.floor(Math.random() * m.length)]]);
    let c = this.pickResearchers(n - 1, o.fieldsFixed?.[0]);
    this.cpuFace.clear();
    for (let r = 1; r < n; r++) {
      let n = c[r - 1],
        s = e ? 2 : this.setup.tier,
        l = e ? Vn(s, n.style) : Vn(Math.min(s, k(o.fieldsFixed?.[0])), n.style, o.fieldsFixed?.[0]);
      l.setPlan(n.id, n.style);
      let u = Z(n.id)?.fav;
      (u && (l.fav = new Set(u)),
        this.ais.set(r, l),
        this.cpuFace.set(r, n.id),
        a.push(l),
        i.push(`${n.name}（Lv.${s}）`));
    }
    let l = `${Date.now()}-${Math.random()}`;
    if (
      (s && (await zt(this.series, o.fieldsFixed[0])),
      e ||
        o.fieldsFixed?.length !== 1 ||
        this.autoAll ||
        (o.decks = [await this.ensureDeck(o.fieldsFixed[0])]),
      !e && !this.autoAll && (o.startOrder = await this.decideOrder(i, o)),
      this.autoAll)
    ) {
      let e = new Ln(`hard`);
      (this.ais.set(0, e), (a[0] = e));
    }
    if (
      ((this.giveUp = !1),
      (this.game = pn.create(i, typeof e == `string` ? `tutorial-${e}` : e ? `tutorial-1` : l, a, o)),
      e)
    ) {
      let t = this.game.s;
      ((t.order = [0, ...t.order.filter((e) => e !== 0)]), (t.curPos = 0));
      let n = t.players[0];
      for (let e of t.players) ((e.J = 0), (e.nextJ = 0));
      ((t.players[t.order[1]].nextJ = 2),
        (t.log = t.log.filter((e) => !e.text.startsWith(`後の番なので`))),
        typeof e != `string` &&
          ((n.hand = [`N01`, `N01`, `N01`, `N01`, `N02`]),
          (n.deck = [`N02`, `N02`, `M05`, `N01`, `N01`, `M06`])));
    }
    (e || (this.tut = null),
      (this.game.onEvent = (e) => this.onGameEvent(e)),
      (this.game.stepHook = (e, t) => this.showStep(e, t)),
      (this.game.onFx = (e) => this.queueFx(e)),
      (this.me = 0),
      this.oppOpen.clear(),
      this.seenUids.clear(),
      (this.undoSnap = null),
      (this.fxFeed = []),
      (this.screen = `battle`),
      this.closeModal(),
      this.render(),
      !e && !this.autoAll && (await this.playVs(), await this.announceThemes()),
      await this.game.begin(),
      await this.loop());
  }
  async startRematch() {
    let e = this.rematch?.setup ?? this.rmSetup,
      t = this.lastRp;
    if (!e || !t || this.rematch?.over) return;
    this.openModal(
      `<div class="sheet" data-nodismiss><h2>🔁 再戦の準備</h2><p>コンピューターがさっきの試合を見直しています…</p></div>`,
    );
    let n = e.names.map((e, t) => t).filter((t) => t !== e.me),
      r = [{ log: t.data.log, who: e.me, weight: 3 }];
    try {
      let t = (await hr())
        .filter((t) => t.fields.length === 1 && t.fields[0] === e.field && t.id !== this.lastRpId)
        .slice(0, 10);
      for (let e of t) {
        let t = await yr(e.id);
        t && r.push({ log: t.data.log, who: t.meta.me, weight: 1 });
      }
    } catch {}
    for (let t of this.rmGames) r.push({ log: t, who: e.me, weight: 2 });
    let i = [];
    try {
      i = Hr(t.data, n);
    } catch {
      i = [];
    }
    let a = this.rematch?.plan?.focus ?? [];
    for (let e of a) i.some((t) => t.actor === e.actor && t.round === e.round) || i.push(e);
    let o = {
      profile: Br(
        r,
        (await Pr(e.field)).map((e) => ({ bought: e, weight: 0.5 })),
      ),
      focus: i.slice(0, 6),
    };
    (this.rmGames.push(t.data.log),
      this.rematch ||
        ((this.rematch = { setup: e, n: 0, you: 0, cpu: 0, plan: null, over: !1 }), (this.rmSetup = null)));
    let s = this.rematch;
    (s.n++,
      (s.plan = o),
      (this.practiceOpen = !1),
      (this.spectate = !1),
      (this.series = null),
      (this.tut = null),
      this.clearReplayView());
    let c = [];
    (this.ais.clear(), (this.newAch = []), this.cpuFace.clear());
    for (let t = 0; t < e.names.length; t++) {
      if (t === e.me) {
        c.push(new Fo(this));
        continue;
      }
      let n = Yn(e.rids[t] ?? ``),
        r = Vn(Math.min(e.tiers[t], k(e.field)), n?.style ?? {}, e.field);
      if (n) {
        r.setPlan(n.id, n.style);
        let e = Z(n.id)?.fav;
        (e && (r.fav = new Set(e)), this.cpuFace.set(t, n.id));
      }
      (Ur(r, e.field, [e.me], o), this.ais.set(t, r), c.push(r));
    }
    ((this.giveUp = !1),
      (this.game = pn.create(e.names, e.seed, c, structuredClone(e.params))),
      (this.game.onEvent = (e) => this.onGameEvent(e)),
      (this.game.stepHook = (e, t) => this.showStep(e, t)),
      (this.game.onFx = (e) => this.queueFx(e)),
      (this.me = e.me),
      this.oppOpen.clear(),
      this.seenUids.clear(),
      (this.undoSnap = null),
      (this.fxFeed = []),
      (this.screen = `battle`),
      this.closeModal(),
      this.render(),
      this.toast(`🔁 再戦 ${s.n}戦目（同じ条件）`),
      await this.announceThemes(),
      await this.game.begin(),
      await this.loop());
  }
  rematchHTML(e) {
    let t = this.rematch;
    return t
      ? `<div class="box rmbox"><b>🔁 再戦 ${t.n}戦目：あなた ${t.you}勝・コンピューター ${t.cpu}勝（戦績には数えません）</b>${t.over ? `` : `<p>同じ条件で、もう一度戦えます。コンピューターは今の試合も見直してきます。</p><div class="row"><button class="btn gold" data-a="rematch">🔁 もう一度（同じ条件）</button><button class="btn sub" data-a="rmquit">再戦をやめる</button></div>`}</div>`
      : this.rmSetup && this.rmSetup.seed === e.s.seed && this.lastRp?.g === e
        ? `<div class="box rmbox"><b>🏆 いちばん強いコンピューターに勝ちました！</b><p>まったく同じ条件（分野・順番・研究者・山札の並び）で再戦できます。コンピューターはこの試合とあなたの今までの対戦を見直して挑んできます。戦績には数えません。</p><button class="btn gold" data-a="rematch">🔁 同じ条件で再戦</button></div>`
        : ``;
  }
  specialRules(e) {
    let t = {
        mech: `力5以上の粒子の計測は<b>+2点</b>。`,
        heat: `エントロピーは「削る」で<b>外せない</b>（カードの効果でだけ消せる）。`,
        elec: `電気の粒子は<b>力0</b>。<b>電荷1につき力+1</b>（カードの【電荷攻撃n】まで。放電だけ上限なし）。ためた力は1回攻撃するまで残る。ターンの終わりに、余ったJを<b>電荷</b>にためられる。自分のターンに1回、電荷2ごとに+1Jにもできる。`,
        mag: `極は置いたら変わらない（電磁石だけ変えられる）。となりが<b>引き合えば力+1</b>、<b>反発すれば耐久+1</b>。3枚以上の列はさらに+1。引き合い・列で上がった力は<b>計測に数えない</b>。<b>シールドなし</b>。`,
        atom: `【半減期】の粒子が<b>崩壊すると持ち主に+1点</b>。`,
        rel: `1ターンに1回、<b>1J</b>で自分の予約を1ターン早められる（時計のボタン）。`,
        qnt: `量子論の粒子は<b>もとの力0</b>で、<b>力＝今の準位✨</b>（力3以上で計測）。準位は<b>1Jで励起</b>（1ターンに何回でも）やカードの効果、攻撃を受けて生き残ると上がる。<b>【放出】</b>で準位を下げると、下げた段数だけ効果。自分のターンのはじめに<b>自然放出</b>で1段下がる（【準安定】は下がらない）。`,
        fluid: `実験台は<b>左（上流）から右（下流）へのパイプ</b>。出すときに<b>置く場所</b>を選ぶ。カードは<b>圧力💧</b>をためられ、<b>ターンの終わりに1つ右へ流れる</b>。右端から出た圧力は<b>出口</b>へ行き、右端のカードの【出口】の効果になる。右端のカードに【出口】がなければ、そこにたまった圧力は次の自分のターンのはじめに消える。どれか1枚の圧力が<b>5以上で乱流</b>：5以上のカードは圧力0、実験台のカードすべての耐久−1、<b>ごみ詰まり</b>1枚（手札にあると出口の圧力−1）。粒子の<b>力＝もとの力＋圧力</b>。`,
        wave: `波カードを出すと<b>共鳴カウンター</b>が増え、【共鳴N】でN個使う（次のターンに残る・上限10・自分のターンのはじめに1減る）。1ターンに4つまで（1枚につき力・耐久それぞれ2まで）、カウンター1つで自分のカードの<b>力+1（このターン）</b>か<b>耐久+1（次の相手のターンの終わりまで）</b>にできる（カードをタップ）。共鳴で上げた力も計測に数える。`,
      },
      n = [],
      r = e.fieldRule();
    return (
      r && t[r] && n.push(`<b>${g($[r] ?? r)}のルール</b>：${t[r]}`),
      e.s.params.target !== 24 && n.push(`勝つための点が<b>${e.s.params.target}点</b>（ふつうは24点）。`),
      this.online?.timeLimit && n.push(`ターンの持ち時間は<b>${this.online.timeLimit}秒</b>。`),
      n
    );
  }
  announceRules() {
    let e = this.game,
      t = e ? this.specialRules(e) : [];
    return t.length
      ? new Promise((e) => {
          (this.openModal(
            `<div class="sheet rulesann"><h2>⚠ この対戦の特別ルール</h2><ul class="rulelist">${t.map((e) => `<li>${e}</li>`).join(``)}</ul>
        <p class="small">対戦中は、上の「⚠特別ルール」からいつでも見られます。</p>
        <div class="acts"><button class="btn gold" data-a="ruleok" data-back>わかった！</button></div></div>`,
            {
              ruleok: () => {
                (this.closeModal(), e());
              },
            },
          ),
            O(`dex`));
        })
      : Promise.resolve();
  }
  announceThemes() {
    let e = this.game;
    if (!e?.s.themes?.length) return Promise.resolve();
    let t = (e.s.fields ?? []).map((e) => $[e] ?? e).join(`・`),
      n = e.s.themes
        .map(
          (e) =>
            `<div class="themecard ann"><b>研究テーマ</b><div class="tmat">${r(e.d, { cost: !1, cls: `peekable` })}</div><span>材料：${g(s(e.a).name)} ＋ ${g(s(e.b).name)}</span></div>`,
        )
        .join(``);
    return new Promise((r) => {
      this.openModal(
        `<div class="sheet themeann"><h2>${Q(`flask`)} この対戦の研究テーマ</h2>
        <p class="small">分野：<b>${g(t)}</b>。${e.s.params.discMode === `themes` ? `この対戦で大発見（+${e.s.params.discoveryDp}点）になるのは、<b>この研究テーマだけ</b>。<b>だれでも1回ずつ</b>作れて、テーマの研究は<b>${e.s.params.themeResearchCost ?? e.s.params.researchCost}J</b>。` : `次の組み合わせで研究すると大発見。`}材料は研究市場に出たときに買えます。${e.s.params.shelfRound ?? 4}周目からは「テーマ」タブの棚にも並びます。</p>
        <div class="annrow">${n}</div>
        ${e.s.dealt ? `<div class="info dealt">🎁 全員の最初のデッキに<b>「${g(s(e.s.dealt).name)}」</b>が1枚入っています（研究テーマの材料）。</div>` : ``}
        ${e.s.params.paperDisc ? `<p class="small">論文は買ったとき<b>自分が作った大発見の数（2まで）</b>の点。1人1枚まで。1枚買われるたびに、次の論文が<b>1J高く</b>なります。</p>` : ``}
        <div class="acts"><button class="btn" data-a="thok">対戦をはじめる</button></div></div>`,
        {
          thok: () => {
            (this.closeModal(), this.announceRules().then(r));
          },
        },
      );
    });
  }
  queueFx(e) {
    let t = this.game;
    if (!t || this.autoAll || (this.online && this.online.replaying)) return;
    let n = `${s(e.src).name}${e.tag}`,
      r = e.player === this.me ? `` : `${t.p(e.player).name}の`;
    for (let i of e.items) {
      let a = i.card
        ? s(i.card).name
        : i.player !== void 0 && i.player !== e.player
          ? t.p(i.player).name
          : ``;
      this.fxFeed.unshift({ text: `${r}${n} → ${a ? a + `：` : ``}${i.text}`, good: i.good });
    }
    this.fxFeed.length = Math.min(this.fxFeed.length, 16);
    let i = new Map();
    for (let t of [e.srcUid, ...e.items.map((e) => e.uid)]) {
      if (t == null) continue;
      let e = document.querySelector(`[data-a="unit"][data-v="${t}"]`);
      e && e.getBoundingClientRect().width > 0
        ? i.set(t, e.getBoundingClientRect())
        : this.lastRects.has(t) && i.set(t, this.lastRects.get(t));
    }
    this.fxRects.push(i);
    let a = this.fxQ[this.fxQ.length - 1];
    if (a && a.src === e.src && a.tag === e.tag && a.player === e.player && a.srcUid === e.srcUid) {
      (a.items.push(...e.items), this.fxRects.pop());
      for (let [e, t] of i) this.fxRects[this.fxRects.length - 1]?.set(e, t);
    } else this.fxQ.push({ ...e, items: [...e.items] });
    this.fxBusy || this.drainFx();
  }
  async drainFx() {
    for (this.fxBusy = !0; this.fxQ.length;)
      (await ko(40),
        (this.curRects = this.fxRects.shift() ?? new Map()),
        this.showFxNow(this.fxQ.shift()),
        await ko(this.st.motion ? 520 : 200));
    this.fxBusy = !1;
    let e = document.querySelector(`.actfx`);
    e && this.game && (e.innerHTML = this.activeHTML());
  }
  mergeFx(e) {
    let t = [];
    for (let n of e) {
      let e = n.text.match(/^([+−])(\d+)J$/),
        r = e
          ? t.find((e) => e.player === n.player && e.uid === void 0 && /^[+−]\d+J$/.test(e.text))
          : void 0;
      if (e && r) {
        let t = r.text.match(/^([+−])(\d+)J$/),
          n = (t[1] === `+` ? 1 : -1) * Number(t[2]) + (e[1] === `+` ? 1 : -1) * Number(e[2]);
        ((r.text = `${n >= 0 ? `+` : `−`}${Math.abs(n)}J`), (r.good = n >= 0));
      } else t.push({ ...n });
    }
    return t;
  }
  fxAnchor(e, t) {
    let n = (e) => (e && e.getBoundingClientRect().width > 0 ? e : null);
    if (e.uid !== void 0) {
      let t = n(document.querySelector(`[data-a="unit"][data-v="${e.uid}"]`));
      if (t) return t;
      let r = this.curRects.get(e.uid);
      if (r) return { getBoundingClientRect: () => r };
    }
    let r = e.player ?? t;
    return r === this.me
      ? /J$/.test(e.text)
        ? document.querySelector(`.orb`)
        : /点$/.test(e.text)
          ? document.querySelector(`.ring`)
          : document.querySelector(`.piles`)
      : n(document.querySelector(`.pchip[data-v="${r}"]`));
  }
  showFxNow(e) {
    if (!e?.src) return;
    let t = `<b>${g(s(e.src).name)}</b>${e.tag ? `<i>${g(e.tag)}</i>` : ``}`;
    if (e.srcUid !== null) {
      let t = document.querySelector(`[data-a="unit"][data-v="${e.srcUid}"]`);
      t && (t.classList.add(`fxsrc`), setTimeout(() => t.classList.remove(`fxsrc`), 1e3));
    }
    this.fxMotion(e);
    let n = new Map();
    for (let r of this.mergeFx(e.items)) {
      let i = this.fxAnchor(r, e.player),
        a = n.get(i) ?? 0;
      n.set(i, a + 1);
      let o = i?.getBoundingClientRect() ?? { left: innerWidth / 2 - 1, width: 2, top: innerHeight / 2 },
        s = document.createElement(`div`);
      ((s.className = `fxpop ${r.good ? `good` : `bad`}${this.st.motion ? `` : ` still`}`),
        (s.innerHTML = `<div class="fh">${t}</div><div class="ft">${g(r.text)}</div>`),
        (s.style.left = `${Math.min(innerWidth - 80, Math.max(80, o.left + o.width / 2))}px`));
      let c = (document.querySelector(`.battle .hud`)?.getBoundingClientRect().bottom ?? 50) + 44;
      ((s.style.top = `${Math.max(c, o.top + 6 + a * 34)}px`),
        document.body.appendChild(s),
        setTimeout(() => s.remove(), 4200));
    }
  }
  buzz(e) {
    if (this.st.motion)
      try {
        navigator.vibrate?.(e);
      } catch {}
  }
  fxMotion(e) {
    let t = (e) => (e === void 0 ? null : document.querySelector(`[data-a="unit"][data-v="${e}"]`)),
      n = e.items.filter((e) => e.uid !== void 0 && /ダメージ|破壊/.test(e.text)).map((e) => e.uid);
    if (e.tag === `攻撃` && this.st.motion) {
      let r = t(e.srcUid ?? void 0),
        i = t(n[0])?.getBoundingClientRect() ?? this.curRects.get(n[0]);
      if (r && i) {
        let e = r.getBoundingClientRect(),
          t = (i.left + i.width / 2 - e.left - e.width / 2) * 0.45,
          a = (i.top + i.height / 2 - e.top - e.height / 2) * 0.45;
        (r.animate(
          [
            { transform: `translate(0,0)` },
            { transform: `translate(${t}px,${a}px) scale(1.08)`, offset: 0.4 },
            { transform: `translate(0,0)` },
          ],
          { duration: 420, easing: `cubic-bezier(.3,.7,.4,1)` },
        ),
          setTimeout(() => {
            (ft(i, `#ffd66b`), dt(n.length > 1 ? 10 : 7));
          }, 170));
      }
    }
    n.length && this.buzz(e.items.some((e) => e.text === `破壊`) ? [40, 30, 60] : 30);
    for (let n of e.items) {
      if (!this.st.motion || n.uid === void 0) continue;
      let e = t(n.uid);
      if (n.text === `破壊`) {
        let t = e?.getBoundingClientRect() ?? this.curRects.get(n.uid);
        t &&
          (this.shatter(t), this.shatter(t), ft(t, `#ef4444`, 1.4), mt(t), dt(12, 450), gt(220, `#fee2e2`));
      } else if (e) {
        if (/ダメージ/.test(n.text)) {
          let t = /(\d+)\s*ダメージ/.exec(n.text);
          pt(e.getBoundingClientRect(), `−${t?.[1] ?? ``}`);
        }
        /ダメージ/.test(n.text) &&
          e.animate(
            [
              { transform: `translateX(0)` },
              { transform: `translateX(-6px) rotate(-3deg)` },
              { transform: `translateX(6px) rotate(3deg)` },
              { transform: `translateX(-3px)` },
              { transform: `translateX(0)` },
            ],
            { duration: 360, delay: 160 },
          );
      }
    }
    e.items.some((e) => e.player === this.me && /点$/.test(e.text)) &&
      document.querySelector(`.ring`)?.animate(
        [
          { transform: `scale(1)`, filter: `brightness(1)` },
          { transform: `scale(1.22)`, filter: `brightness(1.4)` },
          { transform: `scale(1)`, filter: `brightness(1)` },
        ],
        { duration: 600, delay: 200 },
      );
  }
  shatter(e) {
    let t = e.left + e.width / 2,
      n = e.top + e.height / 2;
    for (let e = 0; e < 12; e++) {
      let r = document.createElement(`div`);
      ((r.className = `shard`),
        (r.style.left = `${t}px`),
        (r.style.top = `${n}px`),
        document.body.appendChild(r));
      let i = (Math.PI * 2 * e) / 12 + Math.random() * 0.4,
        a = 50 + Math.random() * 50;
      r.animate(
        [
          { transform: `translate(-50%,-50%) rotate(0deg)`, opacity: 1 },
          {
            transform: `translate(calc(-50% + ${Math.cos(i) * a}px), calc(-50% + ${Math.sin(i) * a + 30}px)) rotate(${Math.random() * 540}deg)`,
            opacity: 0,
          },
        ],
        { duration: 750, easing: `cubic-bezier(.2,.7,.3,1)` },
      ).onfinish = () => r.remove();
    }
  }
  confetti() {
    if (!this.st.motion) return;
    let e = [`#f59e0b`, `#3b82f6`, `#ef4444`, `#10b981`, `#a855f7`, `#facc15`];
    for (let t = 0; t < 80; t++) {
      let n = document.createElement(`div`);
      ((n.className = `confetti`),
        (n.style.left = `${Math.random() * 100}vw`),
        (n.style.background = e[t % e.length]),
        document.body.appendChild(n),
        (n.animate(
          [
            { transform: `translateY(-20px) rotate(0deg)`, opacity: 1 },
            {
              transform: `translateY(${innerHeight + 40}px) translateX(${(Math.random() - 0.5) * 160}px) rotate(${Math.random() * 900}deg)`,
              opacity: 0.9,
            },
          ],
          {
            duration: 2200 + Math.random() * 1800,
            delay: Math.random() * 600,
            easing: `cubic-bezier(.3,.1,.6,1)`,
          },
        ).onfinish = () => n.remove()));
    }
  }
  spotlight(e, t) {
    let n = document.createElement(`div`);
    ((n.className = `spot` + (this.st.motion ? `` : ` still`)),
      (n.innerHTML = `<div class="rays"></div><div class="spot-in"><div class="spot-t">★ 大発見！</div><div class="spot-who">${g(t)}</div>${v(e)}<div class="small">タップで閉じる</div></div>`),
      document.body.appendChild(n),
      this.st.motion && (gt(500), _t()));
    let r = () => {
      (n.classList.add(`out`), setTimeout(() => n.remove(), 300));
    };
    (n.addEventListener(`click`, r), setTimeout(r, 4200));
  }
  showResearchResult(e, t, n, i) {
    let o = n.startsWith(`D`),
      s = this.st.motion ? `` : ` still`;
    (this.openModal(`<div class="sheet research-result${o ? ` disc` : ``}${s}">
      ${o ? `<div class="rays"></div>` : ``}
      <h2>${o ? `★ 大発見！` : `研究の結果`}</h2>
      <div class="fuse"><div class="fa">${r(e, { cost: !1 })}</div><div class="fplus">＋</div><div class="fb">${r(t, { cost: !1 })}</div><div class="flash"></div></div>
      <div class="fres">${v(n)}</div>
      <p class="small">山札の<b>いちばん下</b>に入りました。</p>${i && o ? `<div class="dexstamp">図鑑に登録！<small>${a.filter((e) => Xr().disc[e]).length} / ${a.length}</small></div>` : i ? `<p class="small"><b>図鑑に新しく載りました！</b></p>` : ``}
      <div class="acts"><button class="btn" data-a="close">OK</button></div></div>`),
      this.buzz(o ? [60, 40, 60, 40, 200] : 40),
      o &&
        this.st.motion &&
        (setTimeout(() => {
          (gt(600), _t(), this.confetti());
        }, 900),
        setTimeout(() => this.confetti(), 1500)),
      !o &&
        this.st.motion &&
        setTimeout(() => {
          let e = document.querySelector(`.research-result .fres`)?.getBoundingClientRect();
          e && ht(e, 24);
        }, 700),
      i && o && setTimeout(() => O(`dex`), 1300));
  }
  hintHTML(e) {
    let t = this.game,
      r = t.p(this.me),
      i = Math.min(...t.buyOptions().map((e) => e.price)),
      a = r.hand.some((e) => s(e).type === `energy`),
      o = r.hand.some((e) => {
        let i = s(e);
        return (
          ![`entropy`, `junk`, `paper`, `energy`].includes(i.type) &&
          !(n(i) && r.field.length >= t.fieldCap())
        );
      }),
      c = r.field.filter((e) => t.canAct(e) && t.attackTargets(e).length).length,
      l = t.researchAvailable() && r.J >= t.minResearchCost() && t.researchCandidates(r).length >= 2,
      u = t.measurable(r).length,
      d;
    return (
      (d = a
        ? `⚡ まず<b>まとめて出す</b>で、エネルギーを集めよう`
        : o
          ? `🃏 光っている手札を出そう（タップ）`
          : r.J >= i
            ? `🛒 ${r.J}Jあります。光っているカードを買おう${l ? `／🧪研究もできる` : ``}`
            : l
              ? `🧪 研究ができます（${t.minResearchCost()}J〜）`
              : c
                ? `⚔ 光っている実験台のカードで攻撃できます（${c}枚）`
                : `✓ <b>ターン終了</b>を押そう${u ? `（📏 +${u}点）` : ``}`),
      `<div class="hint ${e}">${d}</div>`
    );
  }
  flyFromHand(e) {
    if (!this.st.motion) return;
    let t = this.game;
    if (!t) return;
    let r = t.p(this.me),
      i = (e) => {
        let t = s(e),
          r = n(t) ? `.bench` : t.type === `energy` ? `.orb` : `.pile.discard`,
          i = document.querySelector(r);
        return i ? i.getBoundingClientRect() : null;
      };
    e.forEach((e, t) => {
      let a = document.querySelector(`[data-hand="${e}"]`),
        o = r.hand[e];
      if (!a || !o) return;
      let c = a.getBoundingClientRect(),
        l = i(o);
      if (!l) return;
      let u = a.cloneNode(!0);
      ((u.className += ` ghost`),
        (u.style.cssText = `position:fixed;left:${c.left}px;top:${c.top}px;width:${c.width}px;height:${c.height}px;margin:0;z-index:35;pointer-events:none;transform:none`),
        document.body.appendChild(u));
      let d = n(s(o))
          ? l.left + 16 + Math.min(r.field.length, 4) * (c.width * 0.95)
          : l.left + l.width / 2 - c.width / 2,
        f = n(s(o)) ? l.top + 18 : l.top + l.height / 2 - c.height / 2,
        p = n(s(o)) ? 0.85 : 0.35;
      u.animate(
        [
          { transform: `translate(0,0) scale(1)`, opacity: 1 },
          {
            transform: `translate(${d - c.left}px,${f - c.top}px) scale(${p})`,
            opacity: n(s(o)) ? 0.9 : 0.2,
          },
        ],
        { duration: 380, delay: t * 70, easing: `cubic-bezier(.4,.1,.3,1)`, fill: `forwards` },
      ).onfinish = () => u.remove();
    });
  }
  activeEffects() {
    let e = this.game,
      t = [],
      n = [],
      r = [],
      i = e.cur,
      a = e.t,
      o = (t) => (t === this.me && !this.spectate ? `あなた` : e.p(t).name);
    (a.resonateAll
      ? t.push(`<b>共振</b>：${g(o(i.idx))}がこのあと出す波カードは必ず【共鳴】し、得るJ+1`)
      : a.waves >= 1 &&
        t.push(`<b>【共鳴】の準備</b>：${g(o(i.idx))}は波カードを出したので、次の波カードは【共鳴】する`),
      a.waveDisc && t.push(`<b>定常波</b>：${g(o(i.idx))}が波カードを買うとき−${a.waveDisc}J`),
      a.noent && t.push(`<b>超伝導の電線</b>：${g(o(i.idx))}はこのターン、エントロピーを得ない`));
    for (let i of e.s.players)
      for (let a of i.field) {
        let c = s(a.card);
        if (c.power === null && !c.fx.flags?.length) continue;
        let l = `${g(c.name)}（${g(o(i.idx))}）`;
        (a.tempSrc?.length && t.push(`<b>${l}</b>：力 ${a.tempSrc.map(g).join(`、`)}`),
          a.debuff && e.debuffImmune(a)
            ? n.push(`<b>${l}</b>：弱める効果（${g(a.debuffSrc ?? ``)}）を受けたが、【慣性】で力は下がらない`)
            : a.debuff &&
              n.push(
                `<b>${l}</b>：力 −${a.debuff}（${g(a.debuffSrc ?? ``)}・${g(o(i.idx))}の次のターンの終わりまで）`,
              ),
          a.accel && n.push(`<b>${l}</b>：【加速】で力 +${a.accel}`));
        let u = e.p(i.idx);
        (c.base.includes(`E05`) &&
          u.field.some((e) => e !== a && s(e.card).base.includes(`E06`)) &&
          n.push(`<b>${l}</b>：陽子がいるので力 +2`),
          c.base.includes(`E06`) &&
            u.field.some((e) => e !== a && s(e.card).base.includes(`E05`)) &&
            n.push(`<b>${l}</b>：電子がいるので耐久 +2`),
          c.base.includes(`E09`) &&
            u.field.some(
              (e) =>
                s(e.card).type === `device` &&
                (s(e.card).field.includes(`elec`) || s(e.card).field.includes(`mag`)),
            ) &&
            n.push(`<b>${l}</b>：電磁気の装置があるので力 +1`),
          c.base.includes(`M14`) &&
            e.lawKey() === `reaction` &&
            n.push(`<b>${l}</b>：作用反作用の法則で力 +2`),
          c.base.includes(`W09`) &&
            u.field.some((e) => e !== a && s(e.card).base.includes(`W08`)) &&
            n.push(`<b>${l}</b>：地震波があるので力 +2`));
        let d = [
          `protect_exp`,
          `no_ent_from_opp`,
          `antenna`,
          `antenna_all`,
          `speaker`,
          `nc`,
          `cloud`,
          `cloud_all`,
          `geiger`,
          `gyro`,
          `dmg_reduce`,
          `pierce`,
        ];
        (c.fx.flags ?? []).some((e) => d.includes(e)) && r.push(`<b>${l}</b>：${g(c.text)}`);
      }
    for (let r of e.s.players) {
      for (let e of r.pend ?? [])
        n.push(`<b>【予約】${g(s(e.src).name)}（${g(o(r.idx))}）</b>：あと${e.left}ターンで起きる`);
      for (let e of r.field)
        (e.sp &&
          n.push(
            `<b>${g(s(e.card).name)}（${g(o(r.idx))}）</b>：【未確定】次の${g(o(r.idx))}のターンのはじめに確定する`,
          ),
          c(s(e.card)) &&
            n.push(
              `<b>${g(s(e.card).name)}（${g(o(r.idx))}）</b>：【半減期】あと${Math.max(1, (s(e.card).fx.life ?? 2) - (e.age ?? 0))}ターンで崩壊`,
            ));
      (r.nextJ && n.push(`<b>${g(o(r.idx))}</b>：次のターンのはじめに +${r.nextJ}J`),
        r.carryCap && r === i && t.push(`<b>コンデンサー</b>：余ったJをすべて次のターンに持ち越せる`));
    }
    return (
      e.s.law && r.unshift(`<b>§ ${g(s(e.s.law).name)}</b>（全員）：${g(s(e.s.law).text)}`),
      { now: t, cont: n, always: r }
    );
  }
  activeHTML() {
    let e = this.activeEffects(),
      t = (e, t) =>
        t.length
          ? `<div class="act-sec"><div class="act-t">${e}</div>${t.map((e) => `<div class="act-i">${e}</div>`).join(``)}</div>`
          : ``;
    return (
      t(`このターンだけ`, e.now) + t(`続いている`, e.cont) + t(`いつもはたらいている`, e.always) ||
      `<div class="small">今はたらいている効果はありません。</div>`
    );
  }
  activeCount() {
    let e = this.activeEffects();
    return e.now.length + e.cont.length + e.always.length;
  }
  fxFeedHTML() {
    return this.fxFeed.length
      ? this.fxFeed.map((e) => `<div class="${e.good ? `g` : `b`}">${g(e.text)}</div>`).join(``)
      : `<div class="small">カードの効果が起きると、ここに出ます。</div>`;
  }
  fitScreen() {
    let e = document.getElementById(`app`);
    if (!e) return;
    let t = { s: 0.9, l: 1.15 }[document.documentElement.dataset.font ?? ``] ?? 1;
    if (
      ((e.style.zoom = ``),
      (e.style.height = t === 1 ? `` : `calc(100dvh / ${t})`),
      this.screen !== `home` && this.screen !== `battle`)
    )
      return;
    let n = () => {
        let t = e.scrollHeight - e.clientHeight;
        for (let n of e.querySelectorAll(`:scope > *, .home, .battle, .board, .hand`)) {
          let e = getComputedStyle(n);
          /(auto|scroll)/.test(e.overflowY) && (t = Math.max(t, n.scrollHeight - n.clientHeight));
        }
        return t;
      },
      r = 1;
    for (let i = 0; i < 8 && n() > 2 && r > 0.6; i++) {
      let i = n();
      ((r = Math.max(0.6, r * Math.min(0.97, e.clientHeight / (e.clientHeight + i)))),
        (e.style.zoom = String(r)),
        (e.style.height = `calc(100dvh / ${t * r})`));
    }
  }
  isStandalone() {
    try {
      return matchMedia(`(display-mode: standalone)`).matches || navigator.standalone === !0;
    } catch {
      return !1;
    }
  }
  installHTML() {
    let e = this.isStandalone(),
      t = !1;
    try {
      t = localStorage.getItem(`pl-noinstall`) === `1`;
    } catch {}
    return e ||
      t ||
      (!(
        /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.userAgent.includes(`Macintosh`) && navigator.maxTouchPoints > 1)
      ) &&
        !this.installEvt)
      ? ``
      : `<div class="install"><span style="font-size:26px">📲</span><div class="t"><b>ホーム画面に追加</b>すると、アプリとして全画面で遊べます。</div>
      <button class="btn" data-a="install">追加</button><button class="x" data-a="noinstall" title="今後表示しない">✕</button></div>`;
  }
  async doInstall() {
    if (this.installEvt) {
      let e = this.installEvt;
      ((this.installEvt = null), await e.prompt(), await e.userChoice.catch(() => null), this.render());
    } else
      /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.userAgent.includes(`Macintosh`) && navigator.maxTouchPoints > 1)
        ? this.openModal(`<div class="sheet iosguide"><h2>📲 ホーム画面に追加（iPhone・iPad）</h2><ol>
      <li><b>Safari</b> でこのページを開く</li>
      <li>画面の下（iPadは上）の <span class="shr">共有 ⬆</span> を押す</li>
      <li>「<b>ホーム画面に追加</b>」を選ぶ（見つからなければ下にスクロール）</li>
      <li>右上の「<b>追加</b>」を押す</li></ol>
      <p class="small">ホーム画面のアイコンから開くと、アドレスバーのない全画面で遊べます。</p>
      <div class="acts"><button class="btn" data-a="close">OK</button></div></div>`)
        : this.openModal(`<div class="sheet iosguide"><h2>📲 ホーム画面に追加（Android・パソコン）</h2><ol>
      <li><b>Chrome</b>（または Edge）でこのページを開く</li>
      <li>右上の <span class="shr">︙</span>（メニュー）を押す</li>
      <li>「<b>ホーム画面に追加</b>」または「<b>アプリをインストール</b>」を選ぶ</li>
      <li>「<b>インストール</b>」（または「追加」）を押す</li></ol>
      <p class="small">ホーム画面のアイコンから開くと、アドレスバーのない全画面で遊べます。すでに追加してあるときは、ホーム画面のアイコンから開いてください。</p>
      <div class="acts"><button class="btn" data-a="close">OK</button></div></div>`);
  }
  saveGame() {
    let e = this.game;
    if (!(!e || this.online || this.autoAll || this.tut || e.s.finished || this.pending))
      try {
        localStorage.setItem(
          `pl-save`,
          JSON.stringify({
            v: 2,
            rv: sn,
            s: e.s,
            level: this.setup.level,
            tier: this.setup.tier,
            faces: [...this.cpuFace],
            players: e.s.players.length,
            me: this.me,
            rematch: this.rmSaveData(),
          }),
        );
      } catch {}
  }
  rmSaveData() {
    let e = this.rematch;
    return !e || !e.plan
      ? null
      : { ...e, plan: { focus: e.plan.focus, profile: { ...e.plan.profile, fav: [...e.plan.profile.fav] } } };
  }
  async resumePractice() {
    let e = null;
    try {
      e = JSON.parse(localStorage.getItem(`pl-save`) ?? `null`);
    } catch {
      e = null;
    }
    if (!e || !e.s) {
      (yo(), this.render());
      return;
    }
    let t = e.tier ?? Nn[e.level] ?? 4;
    ((this.setup = { ...this.setup, players: e.players, level: e.level, tier: t }),
      (this.cpuFace = new Map(e.faces ?? [])));
    let n = [new Fo(this)];
    (this.ais.clear(), (this.newAch = []));
    let r = [{}, { research: 1.8 }, { aggro: 1.8, unit: 1.3 }, { econ: 1.4, dp: 0.8 }],
      i = e.rematch ?? null;
    ((this.rematch = i
      ? {
          ...i,
          plan: { focus: i.plan.focus, profile: { ...i.plan.profile, fav: new Set(i.plan.profile.fav) } },
        }
      : null),
      (this.rmSetup = null));
    let a = e.s.fields?.length === 1 ? e.s.fields[0] : null;
    for (let i = 1; i < e.players; i++) {
      let e = Yn(this.cpuFace.get(i) ?? ``),
        o = a ? Vn(Math.min(t, k(a)), e?.style ?? r[i % r.length], a) : Vn(t, e?.style ?? r[i % r.length]);
      if (e) {
        o.setPlan(e.id, e.style);
        let t = Z(e.id)?.fav;
        t && (o.fav = new Set(t));
      }
      if (this.rematch?.plan && a) {
        let t = this.rematch.setup.tiers[i];
        if (t) {
          let r = Vn(Math.min(t, k(a)), e?.style ?? {}, a);
          if (e) {
            r.setPlan(e.id, e.style);
            let t = Z(e.id)?.fav;
            t && (r.fav = new Set(t));
          }
          (Ur(r, a, [this.rematch.setup.me], this.rematch.plan), this.ais.set(i, r), n.push(r));
          continue;
        }
      }
      (this.ais.set(i, o), n.push(o));
    }
    let o = new pn(e.s, n);
    ((o.onEvent = (e) => this.onGameEvent(e)),
      (o.stepHook = (e, t) => this.showStep(e, t)),
      (o.onFx = (e) => this.queueFx(e)),
      (this.game = o),
      (this.me = 0),
      (this.tut = null),
      this.oppOpen.clear(),
      this.seenUids.clear(),
      (this.undoSnap = null),
      (this.fxFeed = []),
      (this.screen = `battle`),
      this.closeModal(),
      this.render(),
      await this.loop());
  }
  async startFieldTutorial(e) {
    ((this.setup = { ...this.setup, players: 2, level: `easy`, field: e }),
      (this.tut = { step: 0, field: e }),
      await this.startPractice(e));
  }
  async startTutorial() {
    ((this.setup = { ...this.setup, players: 2, level: `easy`, field: `mech` }),
      (this.tut = { step: 0 }),
      await this.startPractice(!0));
  }
  tutSteps() {
    let e = this.game,
      t = e.p(this.me),
      n = e.p(e.s.order.find((e) => e !== this.me) ?? 1);
    return this.tut?.field && uo[this.tut.field]
      ? uo[this.tut.field]({ g: e, p: t, opp: n, me: this.me })
      : [
          {
            text: `ようこそ！ <b>フィジクス・ラボ</b>は、<b>エネルギー（J）</b>を集めてカードを買い、デッキを強くしながら<b>点（★）</b>を集めるゲームです。先に<b>24点</b>を取った人の勝ち。ここでは、実際に動かしながら遊び方を覚えます。`,
          },
          {
            text: `画面の見方：いちばん上は<b>周回</b>と、今はたらいている<b>法則</b>。その下が<b>相手</b>（点・手札の枚数）。まん中の上が<b>カードを買う棚</b>、その下が<b>あなたの実験台</b>。下の金色の丸が<b>今のエネルギー（J）</b>、★の輪が<b>あなたの点</b>、いちばん下が<b>手札</b>です。`,
          },
          {
            text: `カードをタップすると、効果と物理の説明、その下に<b>「このカードの読み方」</b>が出ます。左上の数字が<b>値段（J）</b>、赤い丸が<b>力</b>、青い盾が<b>耐久</b>です。手札の電池を1枚タップして見てみよう（見たら「閉じる」→「次へ」）。`,
          },
          {
            text: `まず <b>⚡まとめて出す</b> を押して、電池を全部出し、エネルギーを集めよう。電池1枚で+1J です。`,
            done: () => t.played.includes(`N01`) || t.bought.length > 0,
          },
          {
            text: `カードを買う棚には3つのタブがあります。<br><b>研究市場</b>：この対戦の分野のカードが5枚並ぶ（値段と種類がばらけるように並ぶ）。買われると山から補充され、顔ぶれが変わる。<br><b>常設の山</b>：ノート・論文・共同研究など、いつでも買えるカード。研究市場にないカードは<b>闇市</b>で、割高な値段でいつでも買えます。<br><b>テーマ</b>：この対戦の<b>研究テーマ</b>（あとで説明）。`,
            low: !0,
          },
          {
            text: `<b>常設の山</b>のタブを開いて、<b>共同研究</b>（2J）を買ってみよう。使うとカードを1枚引き、そのターンの研究が1J安くなる。`,
            done: () => t.bought.length > 0,
            low: !0,
          },
          {
            text: `買ったカードは<b>捨て札</b>に入ります。使ったカードも、ターンの終わりに捨て札へ。山札が足りなくなると、捨て札を混ぜて山札の下に入れます。<b>カードは何度も回ってくる</b>ので、良いカードを買うほどデッキが強くなります（デッキ構築）。`,
          },
          {
            text: `<b>✓ターン終了</b> を押して、ターンを終えよう。ターンの終わりに、手札は全部捨て札へ行き、新しく5枚引きます。相手（コンピューター）のターンが終わると、またあなたのターンです。`,
            done: () => t.turns >= 2 && e.cur.idx === this.me,
          },
          {
            text: `手札の<b>弾丸</b>を実験台に出そう（タップして「出す」、または実験台へドラッグ）。<b>粒子と装置</b>は、出すと実験台に残り、毎回はたらきます（実験台は5枚まで）。`,
            done: () => t.field.some((e) => e.card === `M06`) || t.dp > 0,
          },
          {
            text: `弾丸の力は3。<b>力3以上の粒子</b>が実験台にあると、<b>ターンの終わりに自動で「計測」</b>されて、1体につき+1点。📏の印がついたカードが点になります。これが点の基本の取り方です。<b>✓ターン終了</b>を押してみよう。`,
            done: () => t.dp > 0,
          },
          {
            text: `相手の実験台にボールが置かれました。あなたの<b>弾丸をタップ →「攻撃」→ 相手のボール</b>を選んで攻撃しよう。力の分だけダメージを与え、耐久が0になると<b>破壊</b>（+1点）。攻撃は1体につき1ターンに1回です。`,
            enter: () => {
              (n.field.some((e) => e.card === `M05`) ||
                n.field.push({
                  uid: e.s.uidNext++,
                  card: `M05`,
                  owner: n.idx,
                  dmg: 0,
                  accel: 0,
                  temp: 0,
                  debuff: 0,
                  born: e.s.round - 1,
                  zeno: !1,
                }),
                t.field.some((e) => e.card === `M06`) ||
                  t.field.push({
                    uid: e.s.uidNext++,
                    card: `M06`,
                    owner: t.idx,
                    dmg: 0,
                    accel: 0,
                    temp: 0,
                    debuff: 0,
                    born: e.s.round - 1,
                    zeno: !1,
                  }));
              for (let n of t.field)
                n.card === `M06` &&
                  ((n.born = e.s.round - 1), (e.t.acted = e.t.acted.filter((e) => e !== n.uid)));
            },
            done: () => e.s.log.some((e) => e.player === this.me && e.kind === `attack`),
            hand: !0,
          },
          {
            text: `<b>【速攻】</b>や<b>【加速】</b>のように<b>【 】</b>で書かれた言葉は、カードの特別な力です。カードをタップすると「このカードの読み方」に意味が出ます。例：【速攻】＝出したそのターンに攻撃できる、【毎ターン】＝自分のターンのはじめに毎回はたらく。`,
          },
          {
            text: `<b>🧪研究</b>：2Jで、手札・実験台・捨て札から<b>同じ分野・同じ種類の2枚</b>（粒子＋粒子、装置＋装置、実験＋実験、エネルギー源＋エネルギー源）を組み合わせて新しいカードを作ります（1ターンに1回。共通の山のカードは使えません）。ふつうは銀の枠の<b>◆発見</b>（2枚の効果を両方もつカード）が生まれ、その対戦で初めての組み合わせなら<b>+1点</b>。研究テーマの組み合わせなら、発見に<b>★特別な効果</b>が加わったキラキラの<b>★大発見</b>（+2点）になります。`,
          },
          {
            text: `この練習の<b>研究テーマ</b>は「ばね ＋ 振り子」（どちらもエネルギー源）。手札にばねと振り子を配りました。下の<b>🧪研究</b>を押して、<b>ばね</b>と<b>振り子</b>を選び、研究してみよう。`,
            enter: () => {
              e.s.themes = [
                { d: `D01`, a: `M01`, b: `M02`, by: null },
                ...(e.s.themes ?? []).filter((e) => e.d !== `D01`).slice(0, 1),
              ];
              {
                let e = t.hand.filter((e) => e !== `M01` && e !== `M02`);
                t.hand = [`M01`, `M02`, ...e].slice(0, Math.max(2, t.hand.length));
              }
              ((t.J = Math.max(t.J, e.s.params.researchCost)), (e.t.researched = !1));
            },
            done: () => t.researchCount > 0,
            low: !0,
          },
          {
            text: `大発見「単振動」が生まれました（+${e.s.params.discoveryDp}点）！ <b>研究テーマ</b>は、対戦のはじめに材料つきで発表される大発見。ふつうの対戦では、<b>点になる大発見はこのテーマだけ</b>で、<b>だれでも1回ずつ</b>作れます。テーマの研究は<b>1J</b>（ふつうの研究は2J）。材料は研究市場に出たときに買えるほか、<b>4周目から「テーマ」タブの棚</b>にも並びます。`,
          },
          {
            text: `テーマでない組み合わせでも、<b>◆発見</b>（銀の枠）が生まれます。発見は材料2枚の効果を両方もつので、2枚を別々にもつより強いカードです。<b>★大発見</b>は9分野×12種＝108種類。研究テーマに出た大発見を作ると<b>図鑑</b>にのり、作り方もわかります。`,
          },
          {
            text: `ほかのカードの種類：<b>法則</b>（§）ははじめから場にあり、全員に効くルール。3周ごとに時代が変わって、次の法則に入れかわる。<b>論文</b>は買ったときに点が入る（1人1枚まで）。<b>いらないカード</b>（摩擦損失・ジュール熱など）は使えないカードで、2Jで「削る」とデッキから外せます。熱の分野の<b>エントロピー</b>だけは削れず、相手に押し付けるのが作戦になります。`,
          },
          {
            text: `分野は9つ（力学／熱／電気／磁気／波／原子／相対論・宇宙／量子／流体）。対戦の前に<b>分野を1つ</b>選びます（おまかせも選べる）。分野ごとにテーマと<b>特別ルール</b>がちがい、はじめて選んだ分野では<b>その分野のチュートリアル</b>が始まります。くわしくは右上の<b>📘遊び方</b>の「9つの分野」で。`,
          },
          {
            text: `点の取り方は4つ：<b>計測</b>（力3以上の粒子）、相手のカードを<b>壊す</b>、<b>研究</b>（◆発見+1、研究テーマの★大発見+2）、<b>論文</b>。分野やカードによっては、ほかにも点が入ります。あとは自由に遊んでみよう！ 困ったら右上の<b>📘</b>で遊び方、📜で対戦の記録、★の輪で自分の状況、⚡効果で今はたらいている効果が見られます。`,
            final: !0,
          },
        ];
  }
  tutHTML() {
    if (!this.tut || !this.game) return ``;
    let e = this.tutSteps(),
      t = e[this.tut.step];
    for (; t && t.done && t.done() && this.tut.step < e.length - 1;)
      ((this.tut.step += 1), (t = e[this.tut.step]));
    if (
      (t?.enter &&
        this.tut.entered !== this.tut.step &&
        this.game &&
        this.game.cur.idx === this.me &&
        ((this.tut.entered = this.tut.step), t.enter(), queueMicrotask(() => this.render())),
      !t || (this.pending && (this.pending.kind === `target` || this.pending.kind === `hand`)))
    )
      return ``;
    let n = t.final
      ? `<button class="btn" data-a="tutend">はじめる！</button>`
      : t.done
        ? ``
        : `<button class="btn" data-a="tutnext">次へ</button>`;
    return `<div class="coach${t.low ? ` low` : ``}${t.hand ? ` overhand` : ``}"><div class="cstep">${this.tut.field ? `${g($[this.tut.field] ?? ``)}のチュートリアル` : `遊び方`} ${this.tut.step + 1}/${e.length}</div><div class="ctext">${t.text}</div>${n}</div>`;
  }
  onGameEvent(e) {
    if (e.kind === `discovery`) {
      O(`discovery`);
      let t = this.game,
        n = t?.p(e.player).discovered.at(-1);
      t && n && e.player !== this.me && !this.autoAll
        ? this.spotlight(n, t.p(e.player).name)
        : e.player !== this.me && this.toast(`★ 大発見！<br>${g(e.text.replace(/^研究：/, ``))}`, !0);
    } else
      e.kind === `newtheme`
        ? ((this.shelfNew = !0),
          this.bigFx({
            type: `newtheme`,
            text: e.text,
            src: this.game?.s.themes?.at(-1)?.d ?? null,
            who: e.player,
          }))
        : e.kind === `shelf`
          ? ((this.shelfNew = !0), this.bigFx({ type: `shelf`, text: e.text, src: null, who: e.player }))
          : e.kind === `law`
            ? this.bigFx({ type: `law`, text: e.text, src: this.game?.s.law ?? null, who: e.player })
            : e.kind === `coin`
              ? this.bigFx({ type: `coin`, text: e.text, src: this.game?.curSrc ?? null, who: e.player })
              : e.kind === `fire` || e.kind === `miss` || e.kind === `cancel`
                ? this.bigFx({ type: e.kind, text: e.text, src: this.game?.curSrc ?? null, who: e.player })
                : e.kind === `induce`
                  ? this.bigFx({ type: `fire`, text: e.text, src: this.game?.curSrc ?? null, who: e.player })
                  : e.kind && [`play`, `buy`, `attack`, `destroy`, `dp`, `res`, `research`].includes(e.kind)
                    ? O(e.kind)
                    : /コイン/.test(e.text) && O(`coin`);
  }
  recordTurnFrame(e) {
    if (this.rp || this.spectate || this.tut || this.autoAll || e.s.finished) return;
    this.rpGame !== e && ((this.rpGame = e), (this.rpFrames = []), (this.rpKey = ``));
    let t = `${e.s.round}:${e.s.curPos}`;
    if (t !== this.rpKey) {
      this.rpKey = t;
      try {
        this.rpFrames.push(tr(e, !0));
      } catch {}
    }
  }
  trackWin(e) {
    if (this.rp) return Qn(e);
    if (
      (this.recordTurnFrame(e),
      (e.onTurnStart ||= (e) => {
        this.game === e && this.recordTurnFrame(e);
      }),
      !this.spectate && !this.tut && !e.s.finished)
    ) {
      this.recGame !== e && ((this.recGame = e), (this.recSnaps = []), (this.recKey = ``));
      let t = `${e.s.round}:${e.s.curPos}`;
      if (t !== this.recKey) {
        this.recKey = t;
        try {
          this.recSnaps.push(Pa(e));
        } catch {}
      }
    }
    this.wpGame !== e && ((this.wpGame = e), (this.wpHist = []), (this.wpKey = ``));
    let t = `${e.s.round}:${e.s.curPos}`,
      n = Qn(e);
    return (
      n &&
        t !== this.wpKey &&
        ((this.wpKey = t),
        this.wpHist.push({
          label: `${e.s.round + 1}周目・${e.cur.name.replace(/（Lv\.\d+）$/, ``)}の番`,
          p: n,
          logIdx: e.s.log.length,
          round: e.s.round,
          cur: e.cur.idx,
          dp: e.s.players.map((e) => e.dp),
        })),
      n
    );
  }
  winBandHTML(e, t) {
    let n = this.trackWin(e);
    if (!n) return ``;
    let r = (t) =>
        g((t === this.me && !this.spectate ? `あなた` : e.p(t).name).replace(/（Lv\.\d+）$/, ``).slice(0, 8)),
      i = (e) => Math.round(e * 100),
      a = n
        .map(
          (e, n) =>
            `<i style="width:${(e * 100).toFixed(1)}%;background:${t[n % 4]}" title="${r(n)} ${i(e)}%"></i>`,
        )
        .join(``);
    return `<div class="wpband" data-a="wpinfo" title="AIの見こみ：この盤面から最後に勝つ確率"><div class="wpl">🔮 勝率${n.map((e, n) => `<span><em style="background:${t[n % 4]}"></em>${r(n)} <b>${i(e)}%</b></span>`).join(``)}</div><div class="wpbar">${a}</div></div>`;
  }
  winChartHTML(e) {
    let t = this.wpGame === e ? this.wpHist : [];
    if (t.length < 2) return ``;
    let n = [`#2f6fd0`, `#d1452f`, `#1f9a63`, `#8a4fd0`],
      r = (e) => 34 + (234 * e) / (t.length - 1),
      i = (e) => 10 + 138 * (1 - e),
      a = (t) =>
        g((t === this.me && !this.spectate ? `あなた` : e.p(t).name).replace(/（Lv\.\d+）$/, ``).slice(0, 8)),
      o = t[0].p.length,
      s = [0, 0.5, 1]
        .map(
          (e) =>
            `<line x1="34" x2="268" y1="${i(e)}" y2="${i(e)}" class="wpg${e === 0.5 ? ` mid` : ``}"/><text x="30" y="${i(e) + 4}" class="wpax" text-anchor="end">${e * 100}%</text>`,
        )
        .join(``),
      c = Array.from({ length: o }, (e, o) => {
        let s = t.map((e, t) => `${r(t).toFixed(1)},${i(e.p[o]).toFixed(1)}`).join(` `),
          c = t[t.length - 1].p[o];
        return `<polyline points="${s}" fill="none" stroke="${n[o % 4]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        <text x="274" y="${i(c) + 4}" class="wplab">${a(o)}</text>`;
      }).join(``),
      l = t
        .map(
          (e, n) =>
            `<rect x="${(r(n) - 234 / (t.length - 1) / 2).toFixed(1)}" y="10" width="${(234 / (t.length - 1)).toFixed(1)}" height="138" class="wphit"><title>${g(e.label)}&#10;${e.p.map((e, t) => `${a(t)} ${Math.round(e * 100)}%`).join(`&#10;`)}</title></rect>`,
        )
        .join(``);
    return `<div class="box"><h2>🔮 勝率の動き</h2><div class="wplegend">${Array.from({ length: o }, (e, t) => `<span><em style="background:${n[t % 4]}"></em>${a(t)}</span>`).join(``)}</div>
      <svg class="wpchart" viewBox="0 0 360 170" role="img" aria-label="ターンごとの勝率の動き">${s}${c}${l}
        <text x="34" y="164" class="wpax">はじめ</text><text x="268" y="164" class="wpax" text-anchor="end">終わり</text></svg>
      <p class="small">AIが盤面から見こんだ「最後に勝つ確率」です。グラフにさわる（マウスをのせる）と、その時点の数字が出ます。</p></div>`;
  }
  sendRecord(e, t) {
    try {
      if (this.tut || this.spectate || this.autoAll) return;
      let n = [this.me];
      if (t === `online`) {
        let t = this.online;
        if (!t || t.myIdx !== 0) return;
        n = e.s.players.map((e) => e.idx).filter((e) => e < t.room.players.length);
      }
      let r = this.recGame === e ? this.recSnaps : [],
        i = Fa(e, {
          mode: t,
          humans: n,
          user: w()?.name ?? this.st.nickname,
          snaps: r,
          build: `2026-12-18 17:12`,
        }),
        a = e.s.fields?.length === 1 ? e.s.fields[0] : null,
        o = e.s.players.filter((e) => !n.includes(e.idx)),
        s = (e) => Number(/（Lv\.(\d+)）$/.exec(e)?.[1] ?? 0);
      ((i.vsStrongest =
        !!a &&
        o.length > 0 &&
        o.every((e) => s(e.name) >= k(a)) &&
        e.s.winner !== null &&
        n.includes(e.s.winner)),
        this.rematch && t === `cpu` && (i.rematch = this.rematch.n));
      let c = this.lastRp?.g === e ? this.lastRp : null;
      if (c && typeof CompressionStream < `u`) {
        (async () => {
          try {
            let e = await new Response(
                new Blob([JSON.stringify(c.data)]).stream().pipeThrough(new CompressionStream(`gzip`)),
              ).arrayBuffer(),
              t = ``,
              n = new Uint8Array(e);
            for (let e = 0; e < n.length; e += 32768) t += String.fromCharCode(...n.subarray(e, e + 32768));
            i.replay = btoa(t);
          } catch {}
          Ba(i);
        })();
        return;
      }
      Ba(i);
    } catch {}
  }
  markOver() {
    let e = this.online;
    if (!e || (e.series && !e.series.done)) return;
    let t = this.game,
      n = e.room.players.findIndex((e, n) => !t?.s.players[n]?.surrendered);
    e.myIdx === (n < 0 ? 0 : n) && e.send({ t: `over` }).catch(() => {});
  }
  checkOtherRooms() {
    !navigator.onLine ||
      !w() ||
      Date.now() - this.otherAt < 3e4 ||
      ((this.otherAt = Date.now()),
      pe().then((e) => {
        let t = this.online?.code,
          n = e.filter((e) => e.code !== t && (/\|ver=([^|]+)/.exec(e.seed)?.[1] ?? ``) === `8f-2`),
          r = n.map((e) => e.code).join() !== this.otherRooms.map((e) => e.code).join();
        this.otherRooms = n;
        let i = n.find((e) => !this.otherAsked.has(e.code) && e.code !== Io());
        if (i && this.screen === `home` && !this.modalOpen()) {
          this.otherAsked.add(i.code);
          let e =
            i.players
              .filter((e) => e.uid !== w()?.uid)
              .map((e) => g(e.name))
              .join(`・`) || `相手`;
          this
            .openModal(`<div class="sheet"><h2>🌐 対戦中の試合があります</h2><p>${e}とのオンライン対戦（合言葉 ${g(i.code)}）が、別の端末で続いています。この端末で入り直しますか？</p>
          <p class="small">入り直しても、前の端末からも続けて操作できます。</p>
          <div class="acts"><button class="btn" data-a="rejoinx" data-v="${g(i.code)}">入り直す</button><button class="btn sub" data-a="close">あとで</button></div></div>`);
        } else r && this.screen === `home` && this.render();
      }));
  }
  storeReplay(e, t) {
    if (!(
      this.rpGame !== e ||
      this.rpFrames.length < 2 ||
      this.tut ||
      this.spectate ||
      this.autoAll
    ))
      try {
        this.rpFrames.push(tr(e, !1));
        let n =
            t === `online` && this.online
              ? e.s.players.map((e) => e.idx).filter((e) => e < this.online.room.players.length)
              : [this.me],
          r = new Date(),
          i = new Date(r.getTime() - r.getTimezoneOffset() * 6e4).toISOString().slice(0, 19),
          a = {
            id: `${i}-${Math.random().toString(36).slice(2, 7)}`,
            date: i,
            mode: t,
            fields: e.s.fields ?? [],
            names: e.s.players.map((e) => e.name),
            dp: e.s.players.map((e) => e.dp),
            winner: e.s.winner,
            me: this.me,
            humans: n,
            rounds: e.s.round,
            fav: !1,
          },
          o = { frames: this.rpFrames, log: e.s.log };
        ((this.rpFrames = []),
          (this.rpGame = null),
          (this.lastRpId = a.id),
          (this.lastRp = { g: e, data: o, humans: n, notes: null }),
          vr(a, o).catch(() => {
            this.lastRpId = null;
          }));
      } catch {}
  }
  async openReplays() {
    ((this.rpList = await hr()), (this.screen = `replays`), this.render(), window.scrollTo(0, 0));
  }
  replaysHTML() {
    return `<div class="page rppage"><h1>📼 対戦の記録（リプレイ）</h1>
      <p class="small">CPU戦とオンライン対戦を、あとから1手ずつ見返せます。新しい順に20試合と、☆を押した試合（お気に入り）が残ります。ログインしていれば、同じアカウントのスマホ・iPad・PCであわせて見られます。🔗で友だちに共有できます。</p>
      <div class="box rplist">${
        this.rpList
          .map((e) => {
            let t = (t) => g((t === e.me ? `あなた` : e.names[t]).replace(/（Lv\.\d+）$/, ``)),
              n = e.names.map((n, r) => `${t(r)} ${e.dp[r]}点`).join(`　`);
            return `<div class="rprow${e.winner === e.me ? ` win` : ``}"><div class="rpinfo"><b>${g(jr(e))}</b><small>${n}・${e.rounds}周</small></div>
        <button class="btn sub rpfav${e.fav ? ` on` : ``}" data-a="rpfav" data-v="${e.id}" title="${e.fav ? `お気に入りから外す` : `お気に入りにして、ずっと残す`}">${e.fav ? `⭐` : `☆`}</button>
        ${e.cloud ? `` : `<button class="btn sub" data-a="rpshare" data-v="${e.id}" title="コードで友だちに見せる">🔗</button>`}
        <button class="btn" data-a="rpopen" data-v="${e.id}">▶ 見る</button>
        <button class="btn sub" data-a="rpdel" data-v="${e.id}" title="この記録を消す">🗑</button></div>`;
          })
          .join(``) || `<p class="small">まだ記録がありません。対戦が終わると、ここに残ります。</p>`
      }</div>
      <div class="box"><b>共有されたリプレイを見る</b><div class="row"><input id="rpcodein" maxlength="6" placeholder="6文字のコード" autocapitalize="characters"><button class="btn" data-a="rpcode">見る</button></div></div>
      <button class="btn" data-a="goto" data-v="home">もどる</button></div>`;
  }
  async openReplay(e) {
    let t = await yr(e);
    !t || t.data.frames.length < 2
      ? this.toast(`この記録は開けませんでした`)
      : ((this.rpShared = !1), this.playReplay(t.meta, t.data));
  }
  async openShared(e) {
    this.toast(`共有されたリプレイを読みこんでいます…`);
    let t = null;
    try {
      t = await Nr(e);
    } catch {
      t = null;
    }
    !t || t.data.frames.length < 2
      ? this.toast(`そのコードのリプレイは見つかりませんでした（30日で消えます）`)
      : ((this.rpShared = !0), this.playReplay(t.meta, t.data));
  }
  async doShare(e) {
    this.toast(`共有の準備をしています…`);
    let t = null;
    try {
      t = await Mr(e);
    } catch {
      t = null;
    }
    if (!t) {
      this.toast(`共有できませんでした。通信を確かめてください`);
      return;
    }
    let n = `${location.origin}${location.pathname}#r=${t}`;
    this.openModal(`<div class="sheet"><h2>🔗 リプレイを共有</h2>
      <p>このコードかリンクを送ると、受け取った人はログインなしで同じ試合を見返せます（30日で消えます）。</p>
      <p class="rpcode">${t}</p>
      <p class="small rpurl">${g(n)}</p>
      <div class="row"><button class="btn" data-a="rpcopy" data-v="${g(n)}">リンクをコピー</button><button class="btn sub" data-a="close">とじる</button></div></div>`);
  }
  playReplay(e, t) {
    (this.closeModal(), (this.hlWait = null), (this.fxQ = []));
    let n = t.frames.map((e, t) => (e.t ? t : -1)).filter((e) => e >= 0),
      r = [];
    for (let e of n) {
      let n = nr(t.frames, t.log, e),
        i = Qn(n);
      i &&
        r.push({
          label: ``,
          p: i,
          logIdx: t.frames[e].n,
          round: n.s.round,
          cur: n.cur.idx,
          dp: n.s.players.map((e) => e.dp),
        });
    }
    let i = nr(t.frames, t.log, t.frames.length - 1),
      a = Aa(i, r)
        .map((e) => ({ title: e.title, frame: t.frames.findIndex((t) => t.t && t.n === e.logIdx) }))
        .filter((e) => e.frame >= 0),
      o =
        r.length >= 2 && i.s.winner !== null
          ? { g: i, hist: r, data: t, humans: e.humans, me: e.me, you: !this.rpShared, notes: null }
          : null;
    ((this.rp = { meta: e, data: t, i: 0, timer: null, notes: new Map(), jumps: a, hl: o }),
      (this.spectate = !0),
      (this.me = e.me),
      (this.oppOpen = new Set(e.names.map((e, t) => t).filter((t) => t !== e.me))),
      (this.online = null),
      (this.screen = `battle`),
      this.showFrame(0),
      (async () => {
        let r = this.rp;
        for (let i of n) {
          if (this.rp !== r) return;
          let n = nr(t.frames, t.log, i);
          if (!e.humans.includes(n.cur.idx)) continue;
          await new Promise((e) => setTimeout(e, 30));
          let a = null;
          try {
            a = await Dr(t.frames, t.log, i);
          } catch {
            a = null;
          }
          if (this.rp !== r) return;
          (r.notes.set(i, a), this.screen === `battle` && !this.modal && this.render());
        }
      })());
  }
  showFrame(e) {
    let t = this.rp;
    if (!t) return;
    let n = t.data.frames;
    t.i = Math.max(0, Math.min(n.length - 1, e));
    let r = n[t.i];
    this.game = nr(n, t.data.log, t.i);
    let i = this.game,
      a = t.data.log[r.n - 1],
      o = (e) => i.p(e).name;
    ((this.banner =
      r.t && !i.s.finished
        ? { text: `${i.s.round + 1}周目・${o(i.cur.idx)}の番`, cards: [], step: !1 }
        : t.i === n.length - 1
          ? { text: `対戦終了：${i.s.winner === null ? `` : `${o(i.s.winner)}の勝ち`}`, cards: [], step: !1 }
          : a
            ? { text: `${o(a.player)}：${a.text}`, cards: r.c ?? [], step: !1 }
            : null),
      this.render());
  }
  clearReplayView() {
    this.rp &&
      (this.rpStop(), (this.rp = null), (this.banner = null), (this.spectate = !1), (this.rpShared = !1));
  }
  rpStop() {
    this.rp?.timer && (clearInterval(this.rp.timer), (this.rp.timer = null));
  }
  exitReplay() {
    (this.rpStop(),
      (this.rp = null),
      (this.spectate = !1),
      (this.banner = null),
      (this.game = null),
      this.rpShared
        ? ((this.rpShared = !1), (this.screen = `home`), this.render(), window.scrollTo(0, 0))
        : this.openReplays());
  }
  replayBarHTML() {
    let e = this.rp,
      t = e.data.frames,
      n = e.i;
    for (; n > 0 && !t[n].t;) n--;
    let r = e.notes.get(n),
      i = this.game,
      a = nr(t, e.data.log, n).cur.idx,
      o = ``;
    if (e.meta.humans.includes(a) && t[n].t) {
      if (r === void 0) o = `<div class="rpnote wait">🔎 この番を見立てています…</div>`;
      else if (r) {
        let e = Ar(r);
        o = `<div class="rpnote ${e.cls}"><b>${g(e.head)}</b><div>${g(e.body).replace(/\n/g, `<br>`)}</div></div>`;
      }
    }
    let s = [
        ...new Set(
          t
            .map((e, t) => (e.t ? t : -1))
            .filter((e) => e >= 0)
            .map((e) => JSON.parse(t[e].s).round),
        ),
      ],
      c = (e) => t.findIndex((t) => t.t && JSON.parse(t.s).round === e),
      l = [...e.notes.entries()]
        .filter(([, e]) => e && e.best - e.actual >= 0.05)
        .map(([e, t]) => ({
          title: `⚠ 惜しい手（${t.round + 1}周目・${i.p(t.actor).name.replace(/（Lv\.\d+）$/, ``)}）`,
          frame: e,
        })),
      u = [
        `<option value="">場面へ飛ぶ…</option>`,
        `<optgroup label="見どころ">${e.jumps.map((e) => `<option value="${e.frame}">${g(e.title)}</option>`).join(``)}</optgroup>`,
        l.length
          ? `<optgroup label="惜しい手">${l.map((e) => `<option value="${e.frame}">${g(e.title)}</option>`).join(``)}</optgroup>`
          : ``,
        `<optgroup label="周">${s.map((e) => `<option value="${c(e)}">${e + 1}周目</option>`).join(``)}</optgroup>`,
      ].join(``);
    return `<div class="actions rpbar">${o}
      <div class="rpctl"><button class="btn sub" data-a="rpprev"${e.i === 0 ? ` disabled` : ``} title="前の手">◀</button>
        <button class="btn" data-a="rpplay">${e.timer ? `⏸ 止める` : `▶ 自動`}</button>
        <button class="btn sub" data-a="rpnext"${e.i >= t.length - 1 ? ` disabled` : ``} title="次の手">▶</button>
        <span class="rppos">${e.i + 1} / ${t.length}</span>
        <select id="rpjump">${u}</select>
        ${e.hl ? `<button class="btn gold" data-a="rphl">🎬 ハイライト</button>` : ``}
        <button class="btn sub" data-a="rpexit">終わる</button></div></div>`;
  }
  resultHl() {
    let e = this.game;
    if (!e || this.wpGame !== e || this.wpHist.length < 2 || e.s.winner === null) return null;
    if (this.hlSrc?.g === e) return this.hlSrc;
    let t = this.lastRp?.g === e ? this.lastRp : null;
    return {
      g: e,
      hist: this.wpHist,
      data: t?.data ?? null,
      humans: t?.humans ?? [],
      me: this.me,
      you: !this.spectate,
      notes: null,
    };
  }
  showHighlights(e = 0, t = this.hlSrc) {
    if (!t) return;
    this.hlSrc = t;
    let { g: n, hist: r } = t;
    if (t.data && t.humans.length && !t.notes) {
      t.notes = new Map();
      let i = t.data;
      (this.openModal(
        `<div class="sheet"><h2>🎬 ハイライト</h2><p>場面ごとに、いちばん強いCPUならどうしたかを計算しています…</p></div>`,
      ),
        (this.hlWait = t),
        (async () => {
          for (let e of Aa(n, r)) {
            let n = i.frames.findIndex((t) => t.t && t.n === e.logIdx);
            if (n < 0) continue;
            let r = nr(i.frames, i.log, n).cur.idx;
            if (t.humans.includes(r))
              try {
                let r = await Dr(i.frames, i.log, n);
                r && t.notes.set(e.logIdx, Ar(r));
              } catch {}
          }
          this.hlSrc === t &&
            this.hlWait === t &&
            this.modalOpen() &&
            ((this.hlWait = null), this.showHighlights(e, t));
        })());
      return;
    }
    let i = ja(
      n,
      r,
      (e) => (e === t.me && t.you ? `あなた` : n.p(e).name.replace(/（Lv\.\d+）$/, ``)),
      t.notes ?? new Map(),
    );
    if (!i.length) return;
    let a = Math.max(0, Math.min(e, i.length - 1));
    this.openModal(Ma(i, a), {
      hlprev: () => this.showHighlights(a - 1, t),
      hlnext: () => this.showHighlights(a + 1, t),
      hlclose: () => {
        (this.closeModal(), this.rp && this.render());
      },
    });
  }
  async startSpectate() {
    ((this.specOpen = !1),
      this.closeModal(),
      (this.series = null),
      (this.tut = null),
      (this.newAch = []),
      this.clearReplayView());
    let e =
        this.setup.field === `random` || !this.setup.field
          ? m[Math.floor(Math.random() * m.length)]
          : this.setup.field,
      t = k(e),
      n = this.specTier.map((e) => Math.max(1, Math.min(t, e))),
      r = this.pickResearchers(2, e);
    (this.ais.clear(), this.cpuFace.clear());
    let i = [],
      a = [];
    (n.forEach((t, n) => {
      let o = r[n],
        s = Vn(t, o.style, e);
      (s.setPlan(o.id, o.style),
        this.ais.set(n, s),
        this.cpuFace.set(n, o.id),
        a.push(s),
        i.push(`${o.name}${`AB`[n]}（Lv.${t}）`));
    }),
      (this.spectate = !0),
      (this.game = pn.create(i, `spec-${Date.now()}-${Math.random()}`, a, { ...jo(e), fieldsFixed: [e] })),
      (this.game.onEvent = (e) => this.onGameEvent(e)),
      (this.game.stepHook = (e, t) => this.showStep(e, t)),
      (this.game.onFx = (e) => this.queueFx(e)),
      (this.me = 0),
      (this.oppOpen = new Set([1])),
      this.seenUids.clear(),
      (this.undoSnap = null),
      (this.fxFeed = []),
      (this.screen = `battle`),
      this.render(),
      await this.announceThemes(),
      await this.game.begin(),
      await this.loop());
  }
  spectateSheetHTML() {
    let e = this.setup,
      t = ((e) => k(e === `random` ? null : e))(e.field),
      n = (e) => {
        let n = Math.min(t, this.specTier[e]);
        return `<div class="tier"><input type="range" id="spectier${e}" min="1" max="${t}" step="1" value="${n}"><b id="spectier${e}-v">Lv.${n} ${jn(t)[n - 1]}</b></div>`;
      };
    return `<div class="sheet practicesheet"><h2>👀 CPU同士の観戦</h2>
      <p class="small">コンピューターどうしの対戦を見ます。「次へ」を押すたびに、コンピューターが1つずつ行動します。両方の手札も見えます。</p>
      <div class="small">対戦の分野</div><div class="fieldpick">${Ao.map(([t, n]) => `<button class="${e.field === t ? `on` : ``}" data-a="field" data-v="${t}" style="--fc:var(--f-${t})">${n}</button>`).join(``)}</div>
      <div class="small">1人目のコンピューターの強さ</div>${n(0)}
      <div class="small">2人目のコンピューターの強さ</div>${n(1)}
      <div class="acts"><button class="btn sub" data-a="specclose">やめる</button><button class="btn gold" data-a="specgo">観戦を始める</button></div></div>`;
  }
  canSurrender() {
    let e = this.game;
    return !e ||
      e.s.finished ||
      this.tut ||
      this.spectate ||
      this.autoAll ||
      this.pending
      ? !1
      : this.online
        ? this.online.myIdx >= 0 && !e.p(this.online.myIdx).surrendered
        : !e.p(this.me).surrendered;
  }
  async doSurrender() {
    let e = this.game;
    if (!e || !this.canSurrender()) return;
    if ((document.querySelectorAll(`.turnbar`).forEach((e) => e.remove()), this.online)) {
      let t = this.online;
      try {
        await t.send({ t: `surrender`, who: t.myIdx });
      } catch (e) {
        this.toast(g(e.message));
        return;
      }
      if (e.s.finished) return;
      (O(`end`),
        ni(!1, `online`),
        this.storeReplay(e, `online`),
        this.leaveOnline(),
        (this.screen = `result`),
        this.render());
      return;
    }
    this.giveUp = !0;
    let t = e.cur.idx === this.me;
    (await e.surrender(this.me),
      this.rematch || ni(!1, `cpu`),
      O(`end`),
      (this.screen = `result`),
      this.render(),
      (e.s.finished || t) && (await this.loop()));
  }
  async loop() {
    let e = this.game;
    for (; !e.s.finished && this.ais.has(e.cur.idx);) {
      if (
        ((this.busy = !0),
        this.giveUp || this.render(),
        await ko(this.autoAll || this.giveUp ? 0 : 300),
        await this.ais.get(e.cur.idx).takeTurn(e),
        this.giveUp || this.render(),
        await ko(this.autoAll || this.giveUp ? 0 : 300),
        await e.endTurn(),
        this.game !== e)
      )
        return;
      this.spectate || this.saveGame();
    }
    if (((this.busy = !1), e.s.finished && this.spectate)) (O(`end`), (this.screen = `result`));
    else if (e.s.finished) {
      let t = this.rematch;
      (t || this.recordSeries(e),
        this.giveUp || (O(`end`), (this.screen = `result`)),
        yo(),
        this.autoAll ||
          (t
            ? e.s.winner === this.me
              ? t.you++
              : t.cpu++
            : e.p(this.me).surrendered || ni(e.s.winner === this.me, `cpu`),
          this.storeReplay(e, `cpu`),
          this.sendRecord(e, `cpu`),
          t ||
            (this.afterGame(!1),
            (this.rmSetup =
              this.series || this.tut
                ? null
                : Fr(
                    e,
                    this.me,
                    e.s.players.map((e) => (e.idx === this.me ? null : (this.cpuFace.get(e.idx) ?? null))),
                    k,
                  )))));
    } else
      (O(`turn`),
        (this.undoSnap = null),
        this.autoAll ||
          this.whenStageFree(() => {
            let e = document.createElement(`div`);
            ((e.className = `turnbar`),
              (e.textContent = `あなたのターン`),
              document.body.appendChild(e),
              setTimeout(() => e.remove(), 1500));
          }));
    this.render();
  }
  async act(e, t = !1) {
    if (this.rp) return;
    let n = this.game;
    if (this.busy || this.pending) return;
    let r = JSON.stringify(n.s);
    this.busy = !0;
    try {
      (await e(), (this.undoSnap = t && n.t.buys === 0 && !n.t.researched ? r : null));
    } catch (e) {
      this.toast(g(e.message));
    } finally {
      ((this.busy = !1), this.saveGame(), this.render());
    }
  }
  async showStep(e, t) {
    let n = this.game;
    if (n && this.rpGame === n && !this.rp)
      try {
        this.rpFrames.push(tr(n, !1, t));
      } catch {}
    if (!n || this.autoAll) return;
    if (this.online) {
      if (this.online.replaying || n.cur.idx === this.me) return;
    } else if (!this.ais.has(n.cur.idx)) return;
    let r = this.spectate ? `step` : this.st.aiSpeed;
    if (r === `fast`) {
      this.render();
      return;
    }
    let i = !this.spectate && t.length === 1 && [`N01`, `N02`].includes(t[0]);
    ((this.banner = { text: `${n.p(e.player).name}：${e.text}`, cards: t, step: r === `step` && !i }),
      this.render(),
      i
        ? await ko(400)
        : r === `step`
          ? await new Promise((e) => {
              this.bannerNext = e;
            })
          : await ko(Mo[r]),
      (this.banner = null),
      this.render());
  }
  showStatus() {
    let e = this.game;
    if (!e) return;
    let t = e.p(this.me),
      n = e.ranked(),
      r = n.findIndex((e) => e.idx === this.me) + 1,
      i = (e) => e.filter((e) => e === `ENT`).length,
      a = e.s.law ? `${g(s(e.s.law).name)}：${g(s(e.s.law).text)}` : `なし`,
      o =
        t.field
          .map(
            (t) =>
              `<div>・${g(s(t.card).name)}　力${s(t.card).power === null ? `－` : e.power(t)}／耐久${e.hp(t)}${t.dmg ? `（ダメージ${t.dmg}）` : ``}${e.canAct(t) ? `　<b>攻撃・計測できる</b>` : ``}</div>`,
          )
          .join(``) || `（なし）`;
    this.openModal(`<div class="sheet"><h2>あなたの状況</h2>
      <div class="box"><b>点数</b>　${t.dp}点（${e.s.players.length}人中${r}位）　勝つまであと${Math.max(0, e.s.params.target - t.dp)}点
        <div class="small">だれかが${e.s.params.target}点に届いたら、その周の終わりで最も点の多い人の勝ち（同点ならターンの早い人）。</div></div>
      <div class="box"><b>エネルギー</b>　今 ${t.J}J${t.nextJ ? `、次のターンの最初に +${t.nextJ}J` : ``}
        <div class="small">使わずに余ったエネルギーは、ふつうはターンの終わりに消えます。</div></div>
      <div class="box"><b>カード</b>　山札${t.deck.length}枚・手札${t.hand.length}枚・捨て札${t.discard.length}枚（デッキ全体${t.deck.length + t.hand.length + t.discard.length + t.played.length}枚、うちエントロピー${i(t.deck) + i(t.hand) + i(t.discard)}枚）</div>
      <div class="box"><b>このターン</b>　研究：${e.researchAvailable() ? `できる（` + e.normalResearchCost() + `J）` : `済み`}　ターンの終わりの計測：+${e.measurable(t).length}点</div>
      <div class="box"><b>実験台（${t.field.length}/${e.fieldCap()}）</b>${o}</div>
      <div class="box"><b>今の法則</b>　${a}</div>
      <div class="box"><b>順位</b>${n.map((e, t) => `<div>${t + 1}位　${g(e.name)}　${e.dp}点</div>`).join(``)}</div>
      <div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`);
  }
  undo() {
    this.undoSnap &&
      this.game &&
      ((this.game.s = JSON.parse(this.undoSnap)),
      (this.undoSnap = null),
      this.toast(`1つ前にもどしました`),
      this.render());
  }
  isMyTurn() {
    return (
      !this.rp &&
      !!this.game &&
      !this.game.s.finished &&
      this.game.cur.idx === this.me &&
      !this.busy &&
      !(this.online && (this.online.processing || this.online.replaying))
    );
  }
  async doOrSend(e, t, n = !1) {
    if (this.online) {
      if (!this.isMyTurn() || this.pending) return;
      ((this.busy = !0), this.render());
      try {
        await this.online.send(e);
      } catch (e) {
        this.toast(g(e.message));
      } finally {
        ((this.busy = !1), this.render());
      }
    } else await this.act(t, n);
  }
  clickHand(e) {
    let t = this.game,
      n = t.p(this.me);
    if (this.pending?.kind === `hand`) {
      if (!this.pending.cands.includes(e)) return;
      let t = this.pending.resolve;
      ((this.pending = null), t(e), this.render());
      return;
    }
    let r = n.hand[e];
    if (!r) return;
    let i = s(r),
      a =
        this.isMyTurn() &&
        !this.pending &&
        ![`entropy`, `junk`, `paper`].includes(i.type) &&
        !(i.fx.play?.[0]?.[0] === `discard` && n.hand.length <= 1) &&
        !t.usedOnceAlready(n, r),
      o = t.usedOnceAlready(n, r)
        ? `1試合に1回までのカードです。この試合ではもう使いました。`
        : i.type === `junk`
          ? `いらないカードは出せません。「削る」（2J）で外せます。`
          : i.type === `entropy`
            ? `エントロピーは出せません（削れません。カードの効果でだけ消せます）。`
            : i.fx.react
              ? `【待ちぶせ】のカードです。自分のターンに使うと、相手の次のターンの間はたらきます。`
              : i.type === `paper`
                ? `論文は点数になったカードです。`
                : ``,
      c = t.t,
      l =
        this.isMyTurn() &&
        !this.pending &&
        !!t.s.params.trashBuy &&
        !c.trashed &&
        n.J >= 2 &&
        s(r).type === `junk`,
      u =
        r === `ENT`
          ? `<p class="small">エントロピーは「削る」で外せません（熱の決まり）。冷蔵庫などのカードの効果でだけ消せます。</p>`
          : s(r).type === `junk` && t.s.params.trashBuy && this.isMyTurn()
            ? `<p class="small">✂ <b>削る（2J）</b>：このいらないカードをデッキから取り除けます（1ターンに1回）。</p>`
            : ``;
    this.openModal(
      `<div class="sheet">${v(r)}${this.st.gloss ? la(r) : ``}<p class="small">${o}</p>${u}<div class="acts">${a ? `<button class="btn" data-a="doplay">出す</button>` : ``}${this.isMyTurn() && t.s.params.keepOne && r !== `ENT` && s(r).type !== `junk` ? `<button class="btn sub" data-a="dokeep">📌 ${this.keepId === r ? `残すのをやめる` : `次のターンに残す`}</button>` : ``}${l ? `<button class="btn sub" data-a="dotrash">✂ 削る（2J）</button>` : ``}
      <button class="btn sub" data-a="close">閉じる</button></div></div>`,
      {
        doplay: () => {
          (this.closeModal(), this.playCard(e));
        },
        dokeep: () => {
          (this.closeModal(), this.toggleKeep(r));
        },
        dotrash: () => {
          (this.closeModal(),
            this.doOrSend({ t: `trash`, i: e }, async () => {
              t.trashFromHand(e);
            }));
        },
      },
    );
  }
  canResearchNow() {
    let e = this.game;
    if (!e || !this.isMyTurn() || !e.researchAvailable()) return !1;
    let t = e.p(this.me),
      n = t.J + e.chargeToJLeft(t),
      r = e.researchCandidates(t);
    for (let t = 0; t < r.length; t++)
      for (let i = t + 1; i < r.length; i++) {
        let a = s(r[t].id),
          o = s(r[i].id);
        if (a.type === o.type && a.name !== o.name && e.researchCostFor(a.id, o.id) <= n) return !0;
      }
    return !1;
  }
  showConvert() {
    let e = this.game,
      t = e.p(this.me),
      n = e.chargeToJLeft(t),
      r = e.s.params.elecConvert ?? 2,
      i = [],
      a = {};
    for (let t = 1; t <= n; t++)
      (i.push(`<button class="btn sub" data-a="cv${t}">⚡電荷${r * t} → +${t}J</button>`),
        (a[`cv${t}`] = () => {
          (this.closeModal(),
            this.doOrSend({ t: `conv`, k: t }, async () => {
              e.chargeToJ(t);
            }));
        }));
    this.openModal(
      `<div class="sheet"><h3>⚡ 電荷をJに変える</h3><p class="small">電荷 ${t.charge ?? 0}。<b>1ターンに1回</b>、電荷${r}ごとに+1Jにできます。</p><div class="acts">${i.join(``)}<button class="btn sub" data-a="close">やめる</button></div></div>`,
      a,
    );
  }
  async playCard(e) {
    let t = this.game;
    if (!this.isMyTurn()) return;
    let r = t.p(this.me),
      i = s(r.hand[e]);
    if (n(i) && r.field.length >= t.fieldCap())
      this.toast(`実験台がいっぱいです。先に実験台のカードを1枚片づけてください（カードをタップ）`);
    else {
      if ((t.isMagnet(i) || (t.fieldRule() === `fluid` && n(i) && r.field.length > 0)) && !this.tut) {
        let e = await this.pickPlacement(t, this.me, i.id, !0);
        if (!e) return;
        this.prePlace = e;
      }
      if (i.fx.play?.[0]?.[0] === `discard` && !this.tut) {
        let t = r.hand.map((e, t) => t).filter((t) => t !== e),
          n = await new Promise((e) => {
            ((this.pending = { kind: `hand`, cands: t, purpose: `discard_pre`, resolve: e }), this.render());
          });
        if (n === null) {
          this.render();
          return;
        }
        this.preDiscard = n > e ? n - 1 : n;
      }
      (this.flyFromHand([e]), await this.doOrSend({ t: `play`, i: e }, () => t.play(e), !0));
    }
  }
  async playAllEnergy() {
    let e = this.game;
    if (!this.isMyTurn()) return;
    let t = e
      .p(this.me)
      .hand.map((e, t) => (s(e).type === `energy` ? t : -1))
      .filter((e) => e >= 0);
    (this.flyFromHand(t),
      this.online
        ? await this.doOrSend({ t: `playall` }, async () => {})
        : await this.act(async () => {
            for (let t = 0; t < 30; t++) {
              let t = e.p(this.me).hand.findIndex((e) => s(e).type === `energy`);
              if (t < 0) break;
              await e.play(t);
            }
          }, !0));
  }
  clickUnit(e) {
    let t = this.game,
      n = t.findUnit(e);
    if (!n) return;
    if (this.pending?.kind === `target`) {
      if (!this.pending.cands.includes(n)) return;
      let e = this.pending.resolve;
      ((this.pending = null), e(n), this.render());
      return;
    }
    let r = n.owner === this.me,
      i = [],
      a = {};
    if (
      (r &&
        this.isMyTurn() &&
        t.canAct(n) &&
        (t.attackTargets(n).length &&
          (i.push(`<button class="btn" data-a="atk">攻撃（力${t.power(n)}）</button>`),
          (a.atk = () => {
            (this.closeModal(), this.chooseAttack(n));
          })),
        t.canMeasure(n) &&
          !t.s.params.autoMeasure &&
          (i.push(`<button class="btn" data-a="mes">計測（+1点）</button>`),
          (a.mes = () => {
            (this.closeModal(), this.doOrSend({ t: `measure`, u: n.uid }, () => t.measure(n.uid)));
          }))),
      r && this.isMyTurn() && !this.pending && t.chargeBoostMax(n) > 0)
    ) {
      let e = t.chargeBoostMax(n);
      for (let r = 1; r <= e; r++)
        (i.push(`<button class="btn sub" data-a="chg${r}">⚡電荷を${r}使って力+${r}</button>`),
          (a[`chg${r}`] = () => {
            (this.closeModal(),
              this.doOrSend({ t: `charge`, u: n.uid, k: r }, async () => t.chargeUnit(n.uid, r)));
          }));
    }
    if (r && this.isMyTurn() && !this.pending && t.resSpendLeft(t.p(this.me)) > 0) {
      let e = t.resSpendLeft(t.p(this.me));
      for (let r = 1; r <= e; r++)
        (s(n.card).power !== null &&
          r <= t.resUnitLeft(n, `pow`) &&
          (i.push(
            `<button class="btn sub" data-a="rsp${r}">🌊共鳴を${r}使って力+${r}（このターン）</button>`,
          ),
          (a[`rsp${r}`] = () => {
            (this.closeModal(),
              this.doOrSend({ t: `resb`, u: n.uid, kind: `pow`, k: r }, async () =>
                t.resBoost(n.uid, `pow`, r),
              ));
          })),
          r <= t.resUnitLeft(n, `hp`) &&
            i.push(
              `<button class="btn sub" data-a="rsh${r}">🌊共鳴を${r}使って耐久+${r}（次の相手のターンまで）</button>`,
            ),
          (a[`rsh${r}`] = () => {
            (this.closeModal(),
              this.doOrSend({ t: `resb`, u: n.uid, kind: `hp`, k: r }, async () =>
                t.resBoost(n.uid, `hp`, r),
              ));
          }));
    }
    if (r && this.isMyTurn() && !this.pending && n.lv !== void 0) {
      let e = s(n.card).fx.lvMax ?? 0;
      if (
        (t.exciteLeft(t.p(this.me)) > 0 &&
          n.lv < e &&
          (i.push(`<button class="btn sub" data-a="exc">✨1Jで励起する（準位${n.lv}→${n.lv + 1}）</button>`),
          (a.exc = () => {
            (this.closeModal(), this.doOrSend({ t: `exc`, u: n.uid }, async () => t.exciteJ(n.uid)));
          })),
        t.canEmit(n))
      )
        for (let e = 1; e <= (t.lawKey() === `selection` ? Math.min(1, n.lv) : n.lv); e++)
          (i.push(
            `<button class="btn sub" data-a="emit${e}">💡${e}段【放出】する（準位${n.lv}→${n.lv - e}）</button>`,
          ),
            (a[`emit${e}`] = () => {
              (this.closeModal(), this.doOrSend({ t: `emit`, u: n.uid, k: e }, async () => t.emit(n.uid, e)));
            }));
    }
    (r &&
      this.isMyTurn() &&
      !t.canScrap(n) &&
      i.push(`<p class="small">【速攻】のカードは、出したターンには片づけられません。</p>`),
      r &&
        this.isMyTurn() &&
        t.canScrap(n) &&
        (i.push(`<button class="btn sub" data-a="scrap">片づける（捨て札へ）</button>`),
        (a.scrap = () => {
          (this.closeModal(), this.doOrSend({ t: `scrap`, u: n.uid }, async () => t.scrapUnit(n.uid)));
        })));
    let o = t.p(n.owner).name,
      c =
        t.s.params.autoMeasure &&
        s(n.card).power !== null &&
        (s(n.card).type === `particle` || s(n.card).base.includes(`M14`))
          ? t.power(n) >= 3
            ? `<div class="info">📏 力${t.power(n)}なので、${r ? `あなた` : g(o)}のターンの終わりに<b>自動で計測（+1点）</b>されます。</div>`
            : `<div class="info">📏 力があと<b>${3 - t.power(n)}</b>上がれば、ターンの終わりに計測（+1点）されます。</div>`
          : ``;
    this.openModal(
      `<div class="sheet"><p class="small">${g(o)}の実験台${n.dmg ? `（このターンのダメージ ${n.dmg}）` : ``}</p>${v(n.card, { power: t.power(n), hp: t.hp(n) })}${c}${this.st.gloss ? la(n.card) : ``}
      <div class="acts">${i.join(``)}<button class="btn sub" data-a="close">閉じる</button></div></div>`,
      a,
    );
  }
  async chooseAttack(e) {
    let t = this.game;
    ((this.attackFrom = e.card), (this.attackPow = t.power(e)));
    let n = t.attackTargets(e);
    for (let e of n) this.oppOpen.add(e.owner);
    let r = await new Promise((e) => {
      ((this.pending = { kind: `target`, cands: n, purpose: `attack`, resolve: e }), this.render());
    });
    r && (await this.doOrSend({ t: `attack`, u: e.uid, tgt: r.uid }, () => t.attack(e.uid, r.uid)));
  }
  clickMarket(e, n) {
    let r = this.game,
      i =
        e === `market`
          ? r.s.market[n]
          : e === `shelf`
            ? r.s.shelf?.[n]
            : e === `base`
              ? r.s.base?.[n]
              : e === `black`
                ? r.s.black?.[n]
                : t[n];
    if (!i) return;
    let a = r.buyOptions().find((t) => t.from === e && t.index === n)?.price ?? r.price(s(i)),
      lim = e === `shelf` && r.shelfLimitHit(r.p(this.me), i),
      o = this.isMyTurn() && !this.pending && r.p(this.me).J >= a && !lim,
      c = lim
        ? `<div class="info">棚に材料が並んだ周は、同じ材料を<b>1人1枚まで</b>しか買えません。次の周から、残りを買えます。</div>`
        : s(i).type === `paper`
          ? `<div class="info">✎ 論文は<b>1人1枚まで</b>買えます。買うと、自分が作った大発見の数（2まで）の点が入ります。</div>`
          : i === `N10` && r.s.params.confTheme
            ? (() => {
                let e = r.nextConfTheme(r.p(this.me));
                return `<div class="info">🎤 買うと、<b>自分だけの研究テーマ</b>が1つ増えます${e ? `（次は「${g(s(e).name)}」＝${g(s(s(e).parents[0]).name)}＋${g(s(s(e).parents[1]).name)}）` : ``}。カードはデッキに入りません。1人2枚まで。</div>`;
              })()
            : ``;
    this.openModal(
      `<div class="sheet">${v(i)}${c}${this.st.gloss ? la(i) : ``}<div class="acts">${this.isMyTurn() ? `<button class="btn" data-a="dobuy" ${o ? `` : `disabled`}>買う（${a}J）</button>` : ``}
      <button class="btn sub" data-a="close">閉じる</button></div></div>`,
      {
        dobuy: () => {
          (this.closeModal(), this.doOrSend({ t: `buy`, from: e, i: n }, () => r.buy(e, n)));
        },
      },
    );
  }
  preEnd = null;
  async choosePreEnd() {
    let e = this.game,
      t = e.p(this.me),
      n = e.s.params,
      i = t.J;
    for (let e of t.field)
      l(s(e.card), `fridge_end`) && i >= 1 && (t.hand.includes(`ENT`) || t.discard.includes(`ENT`)) && --i;
    if (i <= 0) return !0;
    let a = new Fo(this),
      o = e.fieldRule() === `elec` && (t.charge ?? 0) < e.chargeCap(t),
      c = !!n.shield && a.canShield(e, this.me);
    if (!o && !c) return !0;
    let u =
        t.carryCap > 0 || e.lawKey() === `carry3`
          ? i
          : n.carryHalf
            ? n.carryCeil
              ? Math.ceil(i / 2)
              : Math.floor(i / 2)
            : 0,
      d = Math.min(2, i);
    for (;;) {
      let a = await new Promise((n) => {
        this.openModal(
          `<div class="sheet storesheet" data-nodismiss><h2>余った${i}Jをどうする？</h2>
          <p class="small"><b>どれか1つ</b>を選ぶと、ターンが終わります。</p>
          <div class="storeopts">${o ? `<button class="btn gold" data-a="pe-store"><b>⚡ 電荷にためる</b><small>電荷 ${t.charge ?? 0} → ${Math.min(e.chargeCap(t), (t.charge ?? 0) + i + +(e.lawKey() === `kirchhoff`))}</small></button>` : ``}
          <button class="btn ${o ? `sub` : `gold`}" data-a="pe-carry"><b>💰 持ち越す</b><small>次のターンに ${u}J</small></button>
          ${c ? `<button class="btn sub" data-a="pe-shield"><b>🛡 シールドを張る</b><small>カード1枚の耐久+${d}（相手のターンのあいだ。Jは持ち越さない）</small></button>` : ``}</div>
          <div class="acts"><button class="btn sub" data-a="pe-back" data-back>← 戻る（ターンを続ける）</button></div></div>`,
          {
            "pe-store": () => {
              (this.closeModal(), n(`store`));
            },
            "pe-carry": () => {
              (this.closeModal(), n(`carry`));
            },
            "pe-shield": () => {
              (this.closeModal(), n(`shield`));
            },
            "pe-back": () => {
              (this.closeModal(), n(`back`));
            },
          },
        );
      });
      if (a === `back`) return !1;
      if (a !== `shield`) return ((this.preEnd = { kind: a }), !0);
      let l = t.field.filter(
          (e) => s(e.card).type === `particle` || (!!n.shieldDevice && s(e.card).type === `device`),
        ),
        f = await new Promise((t) => {
          let n = {
              "pe-sback": () => {
                (this.closeModal(), t(null));
              },
            },
            i = l
              .map(
                (i) => (
                  (n[`pe-u${i.uid}`] = () => {
                    (this.closeModal(), t(i.uid));
                  }),
                  `<div class="shrow">${r(i.card, { cost: !1, power: e.power(i), hp: e.hp(i), dmg: 0 })}<div class="opts"><button class="btn sub" data-a="pe-u${i.uid}">🛡 耐久+${d}（${d}J）</button></div></div>`
                ),
              )
              .join(``);
          this.openModal(
            `<div class="sheet shieldsheet" data-nodismiss><h2>🛡 どのカードにシールドを張る？</h2>
          <p class="small">効くのは<b>相手のターンのあいだ</b>だけです。Jは持ち越しません。</p><div class="shlist">${i}</div>
          <div class="acts"><button class="btn sub" data-a="pe-sback" data-back>← 戻る</button></div></div>`,
            n,
          );
        });
      if (f !== null) return ((this.preEnd = { kind: `shield`, uid: f }), !0);
    }
  }
  confirmEnd() {
    let e = this.game;
    if (!this.isMyTurn() || this.pending) return;
    this.preEnd = null;
    let t = e.p(this.me),
      n = t.field.filter((t) => e.canAct(t) && e.attackTargets(t).length > 0).length,
      r = [];
    (t.J > 0 &&
      !(e.fieldRule() === `elec` || (e.s.params.shield && new Fo(this).canShield(e, this.me))) &&
      r.push(`エネルギーが${t.J}J余っています。`),
      n && r.push(`相手を攻撃できるカードが${n}枚あります。`));
    let i = async () => {
      (this.closeModal(),
        (await this.choosePreEnd())
          ? this.online
            ? await this.doOrSend({ t: `end`, who: this.game?.cur.idx }, async () => {})
            : ((this.busy = !0),
              this.render(),
              await e.endTurn(),
              (this.busy = !1),
              this.saveGame(),
              await this.loop())
          : ((this.preEnd = null), this.render()));
    };
    r.length
      ? this.openModal(
          `<div class="sheet"><h2>ターンを終えますか？</h2><p>${r.join(`<br>`)}</p><div class="acts">
      <button class="btn" data-a="yesend">終える</button><button class="btn sub" data-a="close">もどる</button></div></div>`,
          { yesend: () => void i() },
        )
      : i();
  }
  openResearch() {
    let e = this.game;
    this.isMyTurn() &&
      (e.researchAvailable()
        ? ((this.research = { zone: `hand`, sel: [] }), this.showResearch())
        : this.toast(`研究は1ターンに1回までです（共同研究を使うと、もう1回）`));
  }
  showResearch() {
    let e = this.game,
      t = this.research,
      n = e.p(this.me),
      i = e.researchCandidates(n).filter((e) => e.zone === t.zone),
      a = (e, n) => t.sel.some((t) => t.zone === e && t.index === n),
      o = t.sel.length
        ? s(
            ((e) =>
              e.zone === `hand`
                ? n.hand[e.index]
                : e.zone === `field`
                  ? n.field[e.index].card
                  : n.discard[e.index])(t.sel[0]),
          ).type
        : null,
      c =
        i
          .map((e) =>
            r(e.id, {
              cls:
                (a(e.zone, e.index) ? `chosen ` : ``) +
                (o && s(e.id).type !== o && !a(e.zone, e.index) ? `dim ` : ``) +
                `peekable`,
              attrs: `data-a="rpick" data-z="${e.zone}" data-v="${e.index}"`,
            }),
          )
          .join(``) || `<p class="small">使えるカードがありません。</p>`,
      l =
        t.sel
          .map(
            (e) =>
              s(
                e.zone === `hand`
                  ? n.hand[e.index]
                  : e.zone === `field`
                    ? n.field[e.index].card
                    : n.discard[e.index],
              ).name,
          )
          .join(` ＋ `) || `（2枚選ぶ）`,
      u = (e) =>
        e.zone === `hand` ? n.hand[e.index] : e.zone === `field` ? n.field[e.index].card : n.discard[e.index],
      d = t.sel.length === 2 ? e.researchCostFor(u(t.sel[0]), u(t.sel[1])) : e.normalResearchCost(),
      f = t.sel.length === 2 && n.J >= d,
      p = (e, n) => `<button class="${t.zone === e ? `on` : ``}" data-a="rzone" data-v="${e}">${n}</button>`;
    ((this.modal = `<div class="sheet"><h2>研究</h2><p class="small">手札・実験台・捨て札から、<b>同じ種類</b>（粒子どうし・装置どうし・実験どうし・エネルギー源どうし）で名前の違うカードを2枚選びます。結果は研究したあとに分かります。研究で生まれたカードは研究に使えません。</p>
      <div class="tabs">${p(`hand`, `手札`)}${p(`field`, `実験台`)}${p(`discard`, `捨て札`)}</div>
      <div class="listgrid">${c}</div><p><b>${g(l)}</b></p>
      <div class="acts"><button class="btn" data-a="rgo" ${f ? `` : `disabled`}>研究する（${d}J）</button><button class="btn sub" data-a="close">やめる</button></div>
      ${n.J < d ? `<p class="small">エネルギーが足りません（${n.J}J）。</p>` : ``}</div>`),
      (this.modalHandlers = {}),
      this.renderModal());
  }
  pickResearch(e, t) {
    let n = this.research;
    if (!n) return;
    let r = n.sel.findIndex((n) => n.zone === e && n.index === t);
    if (r >= 0) n.sel.splice(r, 1);
    else {
      let r = this.game.p(this.me),
        i = (e) =>
          e.zone === `hand`
            ? r.hand[e.index]
            : e.zone === `field`
              ? r.field[e.index].card
              : r.discard[e.index],
        a = i({ zone: e, index: t });
      if (n.sel.some((e) => s(i(e)).name === s(a).name)) {
        this.toast(`同じ名前のカードは組み合わせられません`);
        return;
      }
      if (n.sel.length === 1 && s(i(n.sel[0])).type !== s(a).type) {
        this.toast(`研究は同じ種類のカードどうしだけです`);
        return;
      }
      (n.sel.length >= 2 && n.sel.shift(), n.sel.push({ zone: e, index: t }));
    }
    this.showResearch();
  }
  async doResearch() {
    let e = this.game,
      t = this.research;
    if (!t || t.sel.length !== 2) return;
    let [n, r] = t.sel,
      i = e.p(this.me),
      a = (e) =>
        e.zone === `hand` ? i.hand[e.index] : e.zone === `field` ? i.field[e.index].card : i.discard[e.index],
      o = a(n),
      s = a(r);
    if ((this.closeModal(), this.online)) {
      await this.doOrSend({ t: `research`, a: n, b: r, ia: o, ib: s }, async () => {});
      return;
    }
    let c = ``;
    if (
      (await this.act(async () => {
        c = await e.research(n, r);
      }),
      c)
    ) {
      let e = ei(o, s, c);
      (this.showResearchResult(o, s, c, e), this.announceAch(Si()));
    }
  }
  deckTab = `all`;
  showDiscard(e) {
    let t = this.game,
      n = e === void 0 || e === this.me,
      i = t.p(e ?? this.me),
      a = (e, t) =>
        (Oo[s(e).type] ?? 9) - (Oo[s(t).type] ?? 9) ||
        (s(e).cost ?? 0) - (s(t).cost ?? 0) ||
        e.localeCompare(t),
      o = (e) => {
        let t = new Map();
        for (let n of e) t.set(n, (t.get(n) ?? 0) + 1);
        return (
          [...t]
            .sort((e, t) => a(e[0], t[0]))
            .map(
              ([e, t]) =>
                `<div class="dkitem">${r(e, { cost: !1, cls: `peekable` })}${t > 1 ? `<b>×${t}</b>` : ``}</div>`,
            )
            .join(``) || `<p class="small">ありません。</p>`
        );
      },
      c = i.field.map((e) => e.orig ?? e.card),
      l = ``,
      u = ``,
      d = ``;
    if (t.s.finished) {
      let e = [...i.hand, ...i.deck, ...i.discard, ...i.played, ...c];
      ((d = `${g(i.name)}の最終デッキ（${e.length}枚）`),
        (u = `<p class="small">対戦が終わったときに持っていたカードのすべて（手札・山札・捨て札・実験台）。</p>${o(e)}`));
    } else if (n) {
      let e = [...i.hand, ...i.deck, ...i.discard, ...i.played, ...c],
        t = (e, t) =>
          `<button class="${this.deckTab === e ? `on` : ``}" data-a="decktab" data-v="${e}">${t}</button>`;
      ((l = `<div class="tabs">${t(`all`, `デッキ全体 ${e.length}`)}${t(`draw`, `山札の残り ${i.deck.length}`)}${t(`disc`, `捨て札 ${i.discard.length}`)}</div>`),
        (d = `自分のデッキ`),
        (u =
          this.deckTab === `all`
            ? `<p class="small">手札・山札・捨て札・実験台をまとめた、持っているカードのすべて。</p>${o(e)}`
            : this.deckTab === `draw`
              ? `<p class="small">山札に残っているカード（引く順番は分かりません。種類ごとに並べています）。なくなると、捨て札を切って山札にします。</p>${o(i.deck)}`
              : o(i.discard)));
    } else {
      let e = i.hand.length + i.deck.length;
      ((d = `${g(i.name)}のデッキ`),
        (u = `<p class="small">買ったカードや実験台・捨て札から分かる、${g(i.name)}の持っているカード。手札と山札（あわせて${e}枚）の中身の順番は分かりません。</p><div class="small"><b>山札と手札（${e}枚）</b></div>${o([...i.hand, ...i.deck])}<div class="small"><b>捨て札（${i.discard.length}枚）</b></div>${o([...i.discard, ...i.played])}<div class="small"><b>実験台（${c.length}枚）</b></div>${o(c)}`));
    }
    this.openModal(
      `<div class="sheet decksheet"><h2>${d}</h2>${l}<div class="listgrid dk">${u}</div><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
    );
  }
  showLog() {
    let e = this.game,
      t = [...e.s.log]
        .reverse()
        .slice(0, 120)
        .map((t) => `<div class="${t.kind ?? ``}">${g(e.p(t.player).name)}：${g(t.text)}</div>`)
        .join(``);
    this.openModal(
      `<div class="sheet"><h2>対戦の記録</h2><div class="loglist">${t}</div><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
    );
  }
  applyFont() {
    document.documentElement.dataset.font = this.st.font ?? `m`;
  }
  exportSave() {
    let e = {};
    try {
      for (let t = 0; t < localStorage.length; t++) {
        let n = localStorage.key(t);
        n.startsWith(`pl-`) && n !== `pl-cid` && (e[n] = localStorage.getItem(n) ?? ``);
      }
    } catch {}
    let t = new Blob(
        [
          JSON.stringify(
            { app: `physics-lab`, v: 1, date: new Date().toISOString().slice(0, 10), data: e },
            null,
            1,
          ),
        ],
        { type: `application/json` },
      ),
      n = document.createElement(`a`);
    ((n.href = URL.createObjectURL(t)),
      (n.download = `physics-lab-${new Date().toISOString().slice(0, 10)}.json`),
      document.body.appendChild(n),
      n.click(),
      n.remove(),
      setTimeout(() => URL.revokeObjectURL(n.href), 2e3),
      this.toast(`記録を書き出しました`));
  }
  async importSave(e) {
    try {
      let t = JSON.parse(await e.text());
      if (t.app !== `physics-lab` || !t.data) throw Error(`bad`);
      for (let [e, n] of Object.entries(t.data))
        e.startsWith(`pl-`) && e !== `pl-cid` && localStorage.setItem(e, n);
      (this.toast(`記録を読み込みました。画面を読み込み直します`), setTimeout(() => location.reload(), 1200));
    } catch {
      this.toast(`このファイルは読み込めませんでした`);
    }
  }
  pickResearchers(e, t) {
    let n = t ? Xn(t) : Jn[Math.floor(Math.random() * Jn.length)];
    return Array.from({ length: e }, () => n);
  }
  faceOf(e) {
    let t = this.online ? this.online.cpuFace(e) : this.cpuFace.get(e),
      n = t ? Z(t) : void 0;
    return n ? `<span class="rface">${n.face}</span>` : null;
  }
  afterGame(e) {
    let t = this.game;
    if (!t || this.tut) return;
    let n = t.p(this.me),
      r = e ? null : this.setup.tier;
    this.newAch = Si({
      win: t.s.winner === this.me,
      tier: r,
      fields: t.s.fields ?? [],
      players: t.s.players.length,
      myDp: n.dp,
      rounds: t.s.round,
      themes: (t.s.themes ?? []).filter((e) => e.by === this.me).length,
      destroys: t.s.log.filter((e) => e.player === this.me && e.kind === `destroy`).length,
      online: e,
      myLog: t.s.log.filter((e) => e.player === this.me).map((e) => e.text),
      rivals: e ? [] : [...this.cpuFace.values()],
    });
  }
  announceAch(e) {
    e.forEach((e, t) =>
      setTimeout(
        () => {
          (this.toast(`🏅 実績達成！<br><b>${g(e.name)}</b><br><small>称号「${g(e.title)}」</small>`, !0),
            O(`dex`));
        },
        1600 + t * 1800,
      ),
    );
  }
  achHTML() {
    let e = fi(),
      t = [...new Set(ci.map((e) => e.group))],
      n = ci.filter((t) => e.got[t.id]).length,
      r = t.includes(this.achGroup) || this.achGroup === `__cos` ? this.achGroup : t[0],
      i = t
        .map((t) => {
          let n = ci.filter((e) => e.group === t),
            i = n.filter((t) => e.got[t.id]).length;
          return `<button class="${t === r ? `on` : ``}" data-a="achgroup" data-v="${g(t)}">${g(t)} ${i}/${n.length}</button>`;
        })
        .join(``),
      a =
        r === `__cos`
          ? this.cosHTML(e)
          : [r]
              .map((t) =>
                ci
                  .filter((e) => e.group === t)
                  .map((t) => {
                    let n = e.got[t.id];
                    return `<div class="achrow${n ? ` got` : ``}"><span class="achicon">${n ? `🏅` : `🔒`}</span><div class="achtxt"><b>${g(t.name)}</b><small>${g(t.how)}</small>${n ? `<small>称号「${g(t.title)}」・${n}</small>` : ``}</div>

        ${n ? `<button class="opt${e.title === t.id ? ` on` : ``}" data-a="settitle" data-v="${t.id}">${e.title === t.id ? `表示中` : `称号にする`}</button>` : ``}</div>`;
                  })
                  .join(``),
              )
              .join(``);
    return `<div class="page"><h1>🏅 実績</h1><div class="info">達成 <b>${n} / ${ci.length}</b>　${gi() ? `称号：<b>${g(gi())}</b>` : `称号はまだ選んでいません`}</div>
      ${e.title ? `<button class="btn sub" data-a="settitle" data-v="">称号を表示しない</button>` : ``}
      <div class="tabs">${i}</div><div class="achlist">${a}</div><button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`;
  }
  cosHTML(e) {
    let t = (t, n, r) =>
      n
        .map((n) => {
          let i = _i(n, e),
            a = n.need ? ci.find((e) => e.id === n.need) : null;
          return `<button class="cos ${t}-sw sw-${n.id}${r === n.id ? ` on` : ``}${i ? `` : ` lock`}" ${i ? `data-a="${t}" data-v="${n.id}"` : `disabled`} title="${g(i ? n.name : `実績「${a?.name ?? ``}」で解放`)}">
        <span class="swatch"></span><small>${i ? `` : `🔒`}${g(n.name)}</small></button>`;
        })
        .join(``);
    return `<div class="box"><h2>ごほうび：見た目</h2><p class="small">実績を取ると解放されます（対戦の強さには関係ありません）。</p>
      <h3 class="small">盤面の背景</h3><div class="cosrow">${t(`board`, li, e.board)}</div>
      <h3 class="small">カードの裏面</h3><div class="cosrow">${t(`back`, ui, e.back)}</div>
      <h3 class="small">カードの縁</h3>${e.got[`disc_${a.length}`] ? `<div class="opts">${this.opt(`gold`, `on`, `金の縁にする`, e.gold)}${this.opt(`gold`, `off`, `ふつう`, !e.gold)}</div>` : `<p class="small">🔒 金の縁：実績「図鑑の完成」で解放</p>`}</div>`;
  }
  showAbsent(e) {
    let t = e.room.players
        .map((e, t) => ({ pl: e, i: t }))
        .filter(({ i: t }) => t !== this.me && e.isAbsent(t))
        .map(({ pl: e }) => e.name),
      n = e.room.players
        .map((e, t) => ({ pl: e, i: t }))
        .filter(({ i: t }) => t !== this.me && e.away.has(t) && !e.isAbsent(t))
        .map(({ pl: e }) => e.name),
      r = document.getElementById(`absentbar`);
    !t.length && !n.length
      ? r?.remove()
      : (r || ((r = document.createElement(`div`)), (r.id = `absentbar`), document.body.appendChild(r)),
        (r.textContent = [
          t.length
            ? `${t.join(`・`)}がぬけています。もどるまで待ちます（あなたもぬけて、あとで戻れます）`
            : ``,
          n.length ? `🚶 ${n.join(`・`)}は移動中です。少し待ってください` : ``,
        ]
          .filter(Boolean)
          .join(`　`)));
  }
  netTick(e, t) {
    let n = e.game;
    if (this.online !== e || !n) {
      this.netTimer !== null && (clearInterval(this.netTimer), (this.netTimer = null));
      return;
    }
    if (n.s.finished) {
      Ro();
      return;
    }
    (t % 2 == 0 && e.catchUp(), this.showAbsent(e));
    let r = e.timeLimit;
    if (!r) return;
    let i = n.cur.idx;
    ((this.turnClock && this.turnClock.idx === i && this.turnClock.round === n.s.round) ||
      (this.turnClock = { idx: i, round: n.s.round, start: Date.now() }),
      [...e.choosing].some((e) => e !== i) && (this.turnClock.start += 1e3));
    let a = Math.ceil(r - (Date.now() - this.turnClock.start) / 1e3),
      o = document.getElementById(`tlimit`);
    o && ((o.textContent = `⏱ ${Math.max(0, a)}秒`), o.classList.toggle(`warn`, a <= 10));
    let s = i === this.me;
    if (
      (document.body.classList.toggle(`tlow`, s && a <= 10 && a > 0),
      s && a === 30 && r > 30 && this.toast(`⏱ 残り30秒です`),
      s && a <= 10 && a > 0)
    ) {
      O(`coin`);
      try {
        navigator.vibrate?.(60);
      } catch {}
    }
    let c = e.processing || !!this.pending;
    (a <= 0 && i === this.me && !c && !this.endSent
      ? ((this.endSent = !0), this.toast(`時間切れ：ターンを終えます`), e.send({ t: `end`, who: i }))
      : a <= -15 &&
        e.isHost &&
        i !== this.me &&
        !e.cpuSeats.has(i) &&
        !c &&
        !this.endSent &&
        !e.isAbsent(i) &&
        ((this.endSent = !0), e.send({ t: `end`, who: i })),
      a > 0 && (this.endSent = !1));
  }
  modalOpen() {
    return !!document.querySelector(`#modal-root .sheet`);
  }
  showNews() {
    (Gi(),
      this
        .openModal(`<div class="sheet newssheet"><h2>📢 お知らせ</h2>${Hi.map((e) => `<div class="newsitem"><div class="small">${g(e.date)}</div><h3>${g(e.title)}</h3><ul>${e.items.map((e) => `<li>${g(e)}</li>`).join(``)}</ul></div>`).join(``)}
      <div class="acts"><button class="btn sub" data-a="newsreform">🆕 大改革の説明を見る</button><button class="btn" data-a="close">とじる</button></div></div>`),
      this.screen === `home` && setTimeout(() => this.render(), 0));
  }
  bigQ = [];
  bigBusy = !1;
  shelfNew = !1;
  bigFx(e) {
    this.autoAll ||
      this.online?.replaying ||
      (this.bigQ.push(e),
      this.bigQ.length > 4 && this.bigQ.splice(0, this.bigQ.length - 4),
      this.bigBusy || this.nextBigFx());
  }
  nextBigFx() {
    if (document.querySelector(`.fxp-myturn, .fxp-vs`)) {
      ((this.bigBusy = !0), setTimeout(() => this.nextBigFx(), 300));
      return;
    }
    let e = this.bigQ.shift();
    if ((document.getElementById(`bigfx`)?.remove(), !e)) {
      this.bigBusy = !1;
      return;
    }
    this.bigBusy = !0;
    let t = e.src ? s(e.src) : null,
      n = this.game,
      i = n ? (e.who === this.me && !this.spectate ? `あなた` : n.p(e.who).name) : ``,
      a = document.createElement(`div`);
    ((a.id = `bigfx`), (a.className = `bigfx ${e.type}${this.st.motion ? `` : ` still`}`));
    let o = 2300;
    if (e.type === `coin`) {
      let n = (/コイン：([表裏→]+)/.exec(e.text)?.[1] ?? `表`).split(`→`),
        r = n.at(-1) === `表`;
      ((o = 1200 + n.length * 1100),
        (a.innerHTML = `<div class="bfhead">${t ? `「${g(t.name)}」` : ``}コインを投げる<small>${g(i)}・表なら成功</small></div>
        <div class="bfcoins">${n.map((e, t) => `<div class="bigcoin ${e === `表` ? `h` : `t`}" style="--d:${(t * 1.1).toFixed(1)}s"><span>${e}</span></div>`).join(``)}</div>
        <div class="bfres ${r ? `ok` : `ng`}" style="--d:${(n.length * 1.1).toFixed(1)}s">${r ? `表！` : `裏…`}<small>${r ? `成功` : `失敗`}</small></div>
        ${t ? `<div class="bffx" style="--d:${(n.length * 1.1).toFixed(1)}s">${g(t.text)}</div>` : ``}`),
        O(`coin`),
        n.forEach((e, t) => t && setTimeout(() => O(`coin`), t * 1100)),
        setTimeout(() => O(r ? `dp` : `turn`), n.length * 1100));
    } else {
      if (e.type === `newtheme` && n) {
        let t = n.s.themes?.find((t) => (e.text ?? ``).includes(`「${s(t.d).name}」`)) ?? n.s.themes?.at(-1);
        if (t) {
          ((a.innerHTML = `<div class="bfhead">${t.owners ? `🎤 学会発表！` : `新しい研究テーマ！`}</div>
            <div class="bftheme"><div class="bft-m">${r(t.a, { cost: !1, style: `--w:70px` })}</div><div class="bft-p">＋</div><div class="bft-m">${r(t.b, { cost: !1, style: `--w:70px` })}</div><div class="bft-p">→</div><div class="bft-d">${r(t.d, { cost: !1, style: `--w:84px` })}</div></div>
            <div class="bfreason">${t.owners ? `${g(i)}だけの研究テーマが1つ増えました。ほかの人がこの組み合わせで研究すると「試作」になります。材料はテーマの棚に並びます。` : `${g(i)}がテーマを作ったので、テーマが1つ増えました（全部で${n.s.themes.length}つ、最大${n.s.themeMax ?? n.s.params.themeAdd}つ）。材料はテーマの棚にも並びます。`}</div>
            <button class="btn gold" data-a="shelfgo">テーマを見る</button>`),
            O(`discovery`),
            document.body.appendChild(a),
            this.st.motion &&
              (gt(450),
              _t(`#a78bfa`),
              setTimeout(() => {
                let e = a.querySelector(`.bft-d`)?.getBoundingClientRect();
                e && ht(e, 26);
              }, 500)));
          let e = !1,
            o = () => {
              e || ((e = !0), a.classList.add(`out`), setTimeout(() => this.nextBigFx(), 250));
            };
          (a.addEventListener(`click`, (e) => {
            e.target.closest(`[data-a="shelfgo"]`) || o();
          }),
            a.querySelector(`[data-a="shelfgo"]`)?.addEventListener(`click`, (e) => {
              (e.stopPropagation(), (this.tab = `theme`), (this.shelfNew = !1), o(), this.render());
            }),
            setTimeout(o, 5200));
          return;
        }
      }
      if (e.type === `shelf`) {
        let e = n?.s.shelf ?? [],
          t = e.length,
          i = e.slice(0, 9);
        ((a.innerHTML = `<div class="bfhead">研究テーマの材料が<br>棚に並んだ！</div><div class="bfshelf">${i
          .map((e, t) => {
            let n = t - (i.length - 1) / 2;
            return r(e, {
              style: `--w:74px;--k:${t};transform:translateX(${n * 34}px) rotate(${n * 6}deg) translateY(${Math.abs(n) * 5}px);z-index:${10 - Math.round(Math.abs(n))}`,
            });
          })
          .join(``)}</div>
          <div class="bfreason">「テーマ」から ${t} 枚を${n?.s.params.shelfDiscount ? `${n.s.params.shelfDiscount}J安く` : ``}買えます。研究テーマの大発見を作ろう！</div>
          <button class="btn gold" data-a="shelfgo">テーマの棚を見る</button>`),
          O(`discovery`),
          document.body.appendChild(a));
        let o = !1,
          s = () => {
            o || ((o = !0), a.classList.add(`out`), setTimeout(() => this.nextBigFx(), 250));
          };
        (a.addEventListener(`click`, (e) => {
          e.target.closest(`[data-a="shelfgo"]`) || s();
        }),
          a.querySelector(`[data-a="shelfgo"]`)?.addEventListener(`click`, (e) => {
            (e.stopPropagation(), (this.tab = `theme`), (this.shelfNew = !1), s(), this.render());
          }),
          setTimeout(s, 5200));
        return;
      }
      if (e.type === `law`) {
        ((a.innerHTML = `<div class="bfhead">時代が変わった！</div><div class="bfcard">${t ? v(t.id) : ``}</div><div class="bfreason">この法則が全員に効きます${n?.s.lawNext ? `（次は「${g(s(n.s.lawNext).name)}」が${(n.s.lawAt ?? 0) + 1}周目から）` : ``}</div>`),
          O(`discovery`),
          document.body.appendChild(a));
        let e = !1,
          r = () => {
            e || ((e = !0), a.classList.add(`out`), setTimeout(() => this.nextBigFx(), 250));
          };
        (a.addEventListener(`click`, r), setTimeout(r, 4200));
        return;
      }
      let o = e.type === `fire` ? `発動！` : e.type === `miss` ? `不発` : `打ち消し！`,
        c = e.type === `cancel` ? e.text : e.text.split(`：`).slice(1).join(`：`) || e.text;
      ((a.innerHTML = `<div class="bfcard">${t ? r(t.id, { cost: !1 }) : ``}<div class="stamp">${o}</div></div>
        <div class="bfname">${t ? `「${g(t.name)}」` : ``}<small>${g(i)}</small></div><div class="bfreason">${e.type === `fire` ? `✓` : `✗`} ${g(c)}</div>`),
        O(e.type === `fire` ? `res` : e.type === `cancel` ? `destroy` : `turn`));
    }
    document.body.appendChild(a);
    let c = !1,
      l = () => {
        c || ((c = !0), a.classList.add(`out`), setTimeout(() => this.nextBigFx(), 250));
      };
    (a.addEventListener(`click`, l), setTimeout(l, o));
  }
  coinAnim(e) {
    if (this.autoAll || this.online?.replaying) return;
    let t = (/コイン：([表裏→]+)/.exec(e)?.[1] ?? `表`).split(`→`),
      n = t.at(-1) === `表`;
    document.getElementById(`coinfx`)?.remove();
    let r = document.createElement(`div`);
    ((r.id = `coinfx`),
      (r.className = this.st.motion ? `` : `still`),
      (r.innerHTML = `<div class="coins">${t.map((e, t) => `<div class="coin3d" style="--d:${(t * 0.8).toFixed(1)}s"><div class="cface ${e === `表` ? `front` : `back`}">${e}</div></div>`).join(``)}</div>
      <div class="coinres ${n ? `ok` : `ng`}" style="--d:${(t.length * 0.8).toFixed(1)}s">${n ? `表！` : `裏…`}</div>`),
      document.body.appendChild(r),
      O(`coin`),
      t.length > 1 && setTimeout(() => O(`coin`), 800),
      setTimeout(
        () => {
          (r.classList.add(`out`), setTimeout(() => r.remove(), 350));
        },
        900 + t.length * 800,
      ));
  }
  bigPromptHTML(e) {
    let t = this.game,
      n = e,
      i = n.kind === `target` && n.purpose === `attack`,
      a = i ? this.attackFrom : t.curSrc,
      o = a ? s(a) : null,
      c = n.amount ?? 0,
      l =
        n.kind === `hand`
          ? n.purpose === `trash_opt`
            ? `手札の<b>いらないカード</b>（エントロピー以外）を1枚タップすると<b>破棄</b>します。破棄しないときは「選ばない」を押してください。`
            : n.purpose === `trash`
              ? `手札から<b>廃棄する</b>カードを1枚タップしてください。廃棄したカードはデッキから取り除かれ、もう使えません。`
              : n.purpose === `discard_pre`
                ? `手札から<b>捨て札にする</b>カードを1枚タップしてください。やめるときは「← 戻る」。`
                : `手札から<b>捨て札にする</b>カードを1枚タップしてください。`
          : i
            ? `攻撃する<b>相手のカード</b>をタップしてください（力${this.attackPow}）。`
            : n.purpose === `radiation`
              ? `【放射線】で<b>${c}ダメージ</b>を与える<b>相手の粒子</b>をタップしてください。`
              : n.purpose === `damage`
                ? `<b>${c}ダメージ</b>を与える相手のカードをタップしてください。`
                : n.purpose === `destroy`
                  ? `<b>破壊する</b>相手のカードをタップしてください。`
                  : n.purpose === `weaken`
                    ? `<b>効果をかける</b>相手のカードをタップしてください。`
                    : n.purpose === `buff`
                      ? `<b>力を+${c}する</b>自分のカードをタップしてください。`
                      : n.purpose === `source`
                        ? `<b>力を使う</b>自分の粒子をタップしてください（その力だけダメージ）。`
                        : n.purpose === `sourceJ`
                          ? `<b>力の分だけJを得る</b>自分の粒子をタップしてください。`
                          : n.purpose === `mass`
                            ? `<b>エネルギーに変える</b>自分の粒子をタップしてください（廃棄されます）。`
                            : n.purpose === `nova`
                              ? `<b>爆発させる</b>自分の粒子をタップしてください（廃棄されます）。`
                              : n.purpose === `zeno`
                                ? `<b>崩壊を止める</b>自分の粒子をタップしてください。`
                                : n.purpose === `decay`
                                  ? `<b>崩壊を早める</b>自分の【半減期】の粒子をタップしてください。`
                                  : n.purpose === `retrigger`
                                    ? `<b>もう一度はたらかせる</b>自分のカードをタップしてください。`
                                    : n.purpose === `transform`
                                      ? `<b>変化させる</b>自分のカードをタップしてください。`
                                      : n.purpose === `observe`
                                        ? `<b>観測して確定させる</b>自分の粒子をタップしてください。`
                                        : n.purpose === `bounce`
                                          ? `<b>手札にもどす</b>自分のカードをタップしてください。`
                                          : n.purpose === `double`
                                            ? `<b>力を2倍にする</b>自分のカードをタップしてください。`
                                            : n.purpose === `flipown`
                                              ? `<b>極（N極・S極）を入れかえる</b>自分の磁石をタップしてください。`
                                              : n.purpose === `weaken`
                                                ? t.curActKey === `halve`
                                                  ? `<b>力を半分にする</b>相手のカードをタップしてください。`
                                                  : t.curActKey === `observe_opp`
                                                    ? `<b>観測して確定させる</b>相手の粒子をタップしてください。`
                                                    : `<b>力を−${c || 1}する</b>相手のカードをタップしてください。`
                                                : n.purpose === `pr_own`
                                                  ? `<b>圧力を+${c}する</b>自分のカードをタップしてください。`
                                                  : n.purpose === `pr_opp`
                                                    ? `<b>圧力を+${c}する</b>相手のカードをタップしてください。`
                                                    : n.purpose === `siphon`
                                                      ? `<b>圧力を${c}吸い取る</b>相手のカードをタップしてください（吸い取った圧力は自分の左端へ）。`
                                                      : n.purpose === `dam`
                                                        ? `<b>せき止める</b>相手のカードをタップしてください（次の流れで圧力が流れません）。`
                                                        : n.purpose === `depress`
                                                          ? `<b>圧力を抜いてJにする</b>自分のカードをタップしてください。`
                                                          : n.purpose === `shield`
                                                            ? `<b>シールドを+${c}する</b>自分のカードをタップしてください。`
                                                            : n.purpose === `lvup`
                                                              ? `<b>${c}段励起させる</b>自分の粒子をタップしてください。`
                                                              : n.purpose === `lvfrom`
                                                                ? `<b>準位を移す元</b>になる自分の粒子をタップしてください。`
                                                                : n.purpose === `lvupopp`
                                                                  ? `<b>${c}段励起させる</b>相手の粒子をタップしてください。`
                                                                  : n.purpose === `lvdown`
                                                                    ? `<b>準位を${c}段下げる</b>相手の粒子をタップしてください。`
                                                                    : n.purpose === `lvzero`
                                                                      ? `<b>基底状態（準位0）にもどす</b>相手の粒子をタップしてください。`
                                                                      : n.purpose === `discharge`
                                                                        ? `<b>放電で${c}ダメージ</b>を与える相手のカードをタップしてください。`
                                                                        : n.purpose === `swap`
                                                                          ? `<b>並びを入れかえる</b>カードの1枚目をタップしてください。`
                                                                          : n.purpose === `swap2`
                                                                            ? `<b>1枚目と入れかえる</b>カードをタップしてください。`
                                                                            : n.purpose === `flip`
                                                                              ? `<b>極（N極・S極）を入れかえる</b>相手の磁石をタップしてください。`
                                                                              : n.purpose === `entangle`
                                                                                ? `<b>もつれさせる</b>自分の【未確定】の粒子をタップしてください。`
                                                                                : `効果の対象にするカードをタップしてください。`,
      u = i ? `やめる` : `選ばない`;
    return `<div class="bigprompt ${n.kind === `hand` ? `top` : `bottom`}">${o ? `<div class="bpcard">${r(o.id, { cost: !1 })}</div>` : ``}<div class="bptext"><div class="bptitle">${o ? `「${g(o.name)}」の${i ? `攻撃` : `効果`}` : `選んでください`}</div>
      ${o && !i ? `<div class="bpfx">${g(o.text)}</div>` : ``}<div class="bpwhat">👉 ${l}</div></div>${n.kind === `hand` && n.purpose === `discard` ? `` : `<button class="btn sub" data-a="skip">${n.kind === `hand` && n.purpose === `discard_pre` ? `← 戻る` : u}</button>`}</div>`;
  }
  firePop(e, t) {
    if (this.autoAll || this.online?.replaying) return;
    let n = document.getElementById(`firebox`);
    n || ((n = document.createElement(`div`)), (n.id = `firebox`), document.body.appendChild(n));
    let r = document.createElement(`div`);
    for (
      r.className = `firepop ${t}`,
        r.textContent = t === `cancel` ? `✗ 打ち消された　${e}` : e,
        n.appendChild(r);
      n.children.length > 3;
    )
      n.firstElementChild?.remove();
    (t === `fire` ? O(`res`) : t === `miss` && O(`turn`),
      r.addEventListener(`click`, () => r.remove()),
      setTimeout(() => {
        (r.classList.add(`out`), setTimeout(() => r.remove(), 400));
      }, 5200));
  }
  bgmScene() {
    let e = this.game;
    return this.screen === `result` && e
      ? e.s.winner === this.me
        ? `win`
        : `lose`
      : this.screen === `battle` && e
        ? e.s.players.some((t) => t.dp >= e.s.params.target * 0.75)
          ? `late`
          : `battle`
        : `home`;
  }
  render() {
    this.screen === `home` && (this.checkOtherRooms(), this.checkInvites());
    let e =
        this.screen === `friends`
          ? this.friendsHTML()
          : this.screen === `replays`
            ? this.replaysHTML()
            : this.screen === `lobby`
              ? this.lobbyHTML()
              : this.screen === `room`
                ? this.roomHTML()
                : this.screen === `home`
                  ? this.homeHTML()
                  : this.screen === `settings`
                    ? this.settingsHTML()
                    : this.screen === `dex`
                      ? this.dexHTML()
                      : this.screen === `result`
                        ? this.resultHTML()
                        : this.screen === `ach`
                          ? this.achHTML()
                          : this.screen === `reform`
                            ? Jr()
                            : this.battleHTML(),
      t =
        this.screen !== `home` && this.screen !== `battle`
          ? `<button class="backfab" data-a="goback" aria-label="もどる">← もどる</button>`
          : ``,
      n = Ka(e) + t + `<div id="modal-root"></div>`;
    if (n !== this.lastHtml || !this.root.firstChild) {
      let e = [];
      (this.root.querySelectorAll(`*`).forEach((t) => {
        if (t.scrollLeft || t.scrollTop) {
          let n = t.className,
            r = Array.from(this.root.querySelectorAll(`*`))
              .filter((e) => e.className === n)
              .indexOf(t);
          e.push([n, r, t.scrollLeft, t.scrollTop]);
        }
      }),
        (this.root.innerHTML = n),
        (this.lastHtml = n),
        (this.lastModalHtml = null));
      for (let [t, n, r, i] of e) {
        let e = Array.from(this.root.querySelectorAll(`*`)).filter((e) => e.className === t)[n];
        e && ((e.scrollLeft = r), (e.scrollTop = i));
      }
    } else this.root.querySelectorAll(`.drop`).forEach((e) => e.classList.remove(`drop`));
    if (
      (this.practiceOpen && this.screen === `home`
        ? ((this.modal = this.practiceHTML()), this.renderModal())
        : (this.practiceOpen &&= !1),
      this.specOpen && this.screen === `home`
        ? ((this.modal = this.spectateSheetHTML()), this.renderModal())
        : (this.specOpen &&= !1),
      this.fitScreen(),
      Qe(this.bgmScene()),
      this.screen !== `battle` &&
        ((this.fxQ.length = 0),
        (this.fxRects.length = 0),
        document.querySelectorAll(`.fxpop,.card.ghost`).forEach((e) => e.remove())),
      this.screen === `battle` &&
        requestAnimationFrame(() => {
          document.querySelectorAll(`[data-a="unit"]`).forEach((e) => {
            let t = e.getBoundingClientRect();
            t.width > 0 && this.lastRects.set(Number(e.dataset.v), t);
          });
        }),
      this.screen === `result` && this.game?.s.finished && !this.confettiFor.has(this.game))
    ) {
      if ((this.confettiFor.add(this.game), this.series?.done && !this.series.shown)) {
        this.series.shown = !0;
        let e = this.series;
        setTimeout(() => void Vt(e, this.me), 1600);
      }
      (this.game.s.winner === this.me &&
        (this.confetti(),
        this.buzz([60, 40, 60, 40, 160]),
        this.st.motion && (vt(8), setTimeout(() => this.confetti(), 1800))),
        this.st.motion &&
          document
            .querySelectorAll(`.result .rp`)
            .forEach((e) => yt(e, Number(e.textContent?.replace(/\D/g, ``) || 0))));
    }
    if ((this.renderModal(), this.pending?.kind === `opp`)) {
      let e = this.game,
        t = this.pending.cands
          .map((t) => `<button class="btn" data-a="pickopp" data-v="${t}">${g(e.p(t).name)}</button>`)
          .join(``),
        n = e.curSrc ? s(e.curSrc) : null;
      ((this.modal = `<div class="sheet" data-nodismiss>${n ? `<div class="bpcard" style="display:flex;justify-content:center">${r(n.id, { cost: !1 })}</div><h2>「${g(n.name)}」の効果</h2><p class="small">${g(n.text)}</p>` : `<h2>相手を選ぶ</h2>`}<p>👉 <b>${this.pending.purpose === `junk` ? `いらないカードを渡す相手` : this.pending.purpose === `ent` || this.pending.purpose === `entropy` ? `エントロピーを移す相手` : `効果の相手`}</b>を選んでください。</p><div class="acts">${t}</div></div>`),
        this.renderModal());
    }
  }
  opt(e, t, n, r) {
    return `<button class="${r ? `on` : ``}" data-a="${e}" data-v="${t}">${n}</button>`;
  }
  practiceHTML() {
    let e = this.setup,
      t = (e, t, n) =>
        `<div class="seg">${t.map(([t, r]) => `<button class="${n === t ? `on` : ``}" data-a="${e}" data-v="${t}">${r}</button>`).join(``)}</div>`,
      n = xo();
    return `<div class="sheet practicesheet"><h2><span class="ico">${Q(`flask`)}</span>一人で練習</h2>
        <div class="small">人数</div>${t(
          `players`,
          [
            [`2`, `2人`],
            [`3`, `3人`],
            [`4`, `4人`],
          ],
          String(e.players),
        )}
        <div class="small">勝つための点</div>${t(
          `target`,
          [
            [`16`, `16点`],
            [`20`, `20点`],
            [`24`, `24点（標準）`],
            [`30`, `30点`],
          ],
          String(e.target ?? 24),
        )}
        <div class="small">対戦の形式</div>${t(
          `series`,
          e.players === 2
            ? [
                [`1`, `1回勝負`],
                [`2`, `2勝先取`],
                [`3`, `3勝先取`],
                [`4`, `4勝先取`],
                [`5`, `5勝先取`],
              ]
            : [
                [`1`, `1回勝負`],
                [`2`, `全3戦`],
                [`3`, `全5戦`],
                [`4`, `全7戦`],
                [`5`, `全9戦`],
              ],
          String(e.series),
        )}
        ${e.series > 1 ? `<p class="small">${e.players === 2 ? `先に${e.series}勝したほうが優勝（最大${2 * e.series - 1}戦）。` : `${2 * e.series - 1}戦すべて戦い、順位点の合計で優勝を決めます。`}同じ分野は1回だけ。1戦目の分野はルーレット、2戦目からは前の対戦で下位だった人が選びます。</p>` : ``}
        ${this.series && !this.series.done ? `<button class="btn gold" style="width:100%;margin-bottom:8px" data-a="seriesnext">🏆 先取戦の続き（第${this.series.games.length + 1}戦）</button>` : ``}
        <div class="small">コンピューターの強さ</div>
        <div class="tier"><input type="range" id="tier" min="1" max="${k(e.field)}" step="1" value="${Math.min(e.tier, k(e.field))}"><b id="tier-v">Lv.${Math.min(e.tier, k(e.field))} ${jn(k(e.field))[Math.min(e.tier, k(e.field)) - 1]}</b></div>
        <p class="small">強さの段階の数は分野ごとにちがいます（学習が進んだ分野から増えます）。</p>
        <p class="small">相手のコンピューターは、その分野の研究者です。</p>
        <div class="small">対戦の分野</div><div class="fieldpick">${Ao.map(([t, n]) => `<button class="${e.field === t ? `on` : ``}" data-a="field" data-v="${t}" style="--fc:var(--f-${t})">${n}</button>`).join(``)}</div>
        ${uo[e.field] ? `<button class="btn sub mini-btn" data-a="ftut" data-v="${e.field}">📘 ${g($[e.field])}のチュートリアル</button>` : ``}
        ${n ? `<button class="btn gold" style="width:100%;margin-bottom:8px" data-a="resume"><span class="ico">${Q(`play`)}</span>続きから（${n.round}周目・${n.players}人）</button>` : ``}
        <button class="btn${n ? ` sub` : ``}" style="width:100%" data-a="start"><span class="ico">${Q(`play`)}</span>${n ? `新しくはじめる` : `はじめる`}</button>
      <button class="btn sub" style="width:100%;margin-top:8px" data-a="practiceclose">とじる</button></div>
`;
  }
  homeHTML() {
    let e = this.setup,
      t = [`D03`, `D08`, `D108`, `D115`, `D34`, `D41`, `D73`, `D48`, `D132`]
        .map((e, t) =>
          r(e, {
            recipe: !1,
            style: `--w:74px;transform:translateX(${(t - 4) * 32}px) rotate(${(t - 4) * 6.5}deg) translateY(${Math.abs(t - 4) * 5.5}px);z-index:${9 - Math.abs(t - 4)}`,
          }),
        )
        .join(``),
      n = !So(),
      i = xo(),
      a = gi();
    return `<div class="home"><div class="logo">フィジクス・ラボ</div><p class="tag">物理の法則で競う、研究者たちのカードゲーム</p>${a ? `<p class="hometitle">🏅 ${g(this.st.nickname.trim() || `あなた`)}　<b>${g(a)}</b></p>` : ``}

      ${this.isStandalone() ? `` : `<button class="homeinstall" data-a="install" title="ホーム画面に追加">${Q(`phone`, 14)}<span>アプリにする</span></button>`}
      <div class="fan-deco">${t}</div>
      ${n ? `<button class="btn gold first-guide" data-a="guide" data-v="0" data-home="1"><span class="ico">${Q(`cap`)}</span>はじめての方は「遊び方」から</button>` : ``}
      <div class="practice"><button class="btn bigplay" data-a="${i ? `resume` : `start`}"><span class="ico">${Q(`play`)}</span>${i ? `続きから（${i.round}周目）` : `一人で練習`}</button>
        <button class="btn sub setupbtn" data-a="practice"><span>${e.players}人・Lv.${e.tier}・${g(Ao.find((t) => t[0] === e.field)?.[1] ?? `おまかせ`)}${e.opp === `auto` ? `` : `・${g(Yn(e.opp)?.name ?? ``)}`}</span><small>設定を変える ▾</small></button></div>
      ${this.otherRooms
        .filter((e) => e.code !== Io())
        .map(
          (e) =>
            `<button class="btn gold" style="width:100%;margin:6px 0" data-a="rejoinx" data-v="${g(e.code)}"><span class="ico">${Q(`globe`)}</span>オンライン対戦にもどる（別の端末で対戦中・合言葉 ${g(e.code)}）</button>`,
        )
        .join(``)}
      ${this.invites.map((e) => `<div class="invrow"><button class="btn gold" data-a="invjoin" data-v="${g(e.code)}"><span class="ico">${Q(`globe`)}</span>${g(e.fromName)}さんの部屋に入る（招待）</button><button class="btn sub" data-a="invno" data-v="${g(e.code)}" title="招待を消す">×</button></div>`).join(``)}
      ${Io() ? `<button class="btn gold" style="width:100%;margin:6px 0" data-a="rejoin"><span class="ico">${Q(`globe`)}</span>オンライン対戦にもどる（合言葉 ${g(Io())}）</button>` : ``}
      <div class="menu"><button class="btn sub" data-a="goto" data-v="lobby"><span class="ico">${Q(`globe`)}</span>オンライン対戦</button>
        <button class="btn sub newsbtn" data-a="goto" data-v="friends"><span class="ico">${Q(`globe`)}</span>友達${this.friends.some((e) => e.incoming) ? `<span class="dot"></span>` : ``}</button>
        <button class="btn sub" data-a="goto" data-v="dex"><span class="ico">${Q(`dex`)}</span>図鑑</button>
        <button class="btn sub newsbtn" data-a="news"><span class="ico">${Q(`news`)}</span>お知らせ${Wi() ? `<span class="dot"></span>` : ``}</button>
        <button class="btn sub" data-a="goto" data-v="ach"><span class="ico">${Q(`medal`)}</span>実績・称号</button>
        <button class="btn sub" data-a="guide" data-v="0" data-home="1"><span class="ico">${Q(`cap`)}</span>遊び方</button>
        <button class="btn sub" data-a="tutorial"><span class="ico">${Q(`pad`)}</span>練習対戦（案内つき）</button>
        <button class="btn sub" data-a="spectate"><span class="ico">${Q(`robot`)}</span>CPU同士の観戦</button>
        <button class="btn sub" data-a="replays"><span class="ico">${Q(`news`)}</span>対戦の記録（リプレイ）</button>
        <button class="btn sub" data-a="goto" data-v="settings"><span class="ico">${Q(`gear`)}</span>設定</button></div>
      <p class="small verline">版：2026-12-18 17:12</p></div>`;
  }
  needName() {
    return !this.st.nickname.trim() && (this.toast(`先に設定でユーザー名を決めてください`), !0);
  }
  async makeRoom() {
    if (!this.needName())
      try {
        let e =
          this.roomMode === `friends`
            ? [...this.friendSel].filter((e) =>
                this.friends.some((t) => t.uid === e && t.status === `accepted`),
              )
            : [];
        if (this.roomMode === `friends` && !e.length) {
          this.toast(`招待する友達を選んでください`);
          return;
        }
        if (e.length > 3) {
          this.toast(`招待できるのは3人までです（部屋は4人まで）`);
          return;
        }
        let t = await ue(
          this.st.nickname.trim(),
          `${Date.now()}-${Math.random()}|field=${this.setup.field}|time=${this.timeLimitSel}|series=${this.onlineSeriesSel}|target=${this.onlineTargetSel}|ver=${sn}`,
        );
        if ((await this.enterRoom(t), e.length))
          try {
            let n = await Se(t, e);
            this.toast(`${n}人の友達を招待しました。友達のメニューにこの部屋が出ます`);
          } catch (e) {
            this.toast(g(e.message));
          }
      } catch (e) {
        this.toast(g(e.message));
      }
  }
  async enterRoom(e) {
    if (!this.needName()) {
      if (!/^\d{4}$/.test(e)) this.toast(`合言葉は4けたの数字です`);
      else
        try {
          let t = await de(e, this.st.nickname.trim());
          if ((/\|ver=([^|]+)/.exec(t.seed)?.[1] ?? ``) !== `8f-2`) {
            this.toast(
              `この部屋は、ちがう版のアプリで作られています。全員がアプリを読み込み直して、新しい部屋を作ってください。`,
              !0,
            );
            return;
          }
          let n = Io();
          (n && n !== e && se(n, me()).catch(() => {}), this.leaveOnline(), Lo(e));
          let r = new ao(t);
          ((r.ensureDeck = (e) => this.ensureDeck(e)),
            (this.online = r),
            (r.onRoom = (e) => {
              e.status === `playing` ? this.beginOnline(r) : this.screen === `room` && this.render();
            }),
            (r.onChange = () => this.onOnlineChange()),
            (r.onApplied = (e, t) => this.onOnlineApplied(e, t.cid)),
            r.listen(),
            this.startRoomPoll(r),
            (this.screen = `room`),
            this.render(),
            t.status === `playing` && (await this.beginOnline(r)));
        } catch (e) {
          this.toast(g(e.message));
        }
    }
  }
  async beginOnline(e) {
    if (e.starting || e.game || this.online !== e) return;
    ((e.starting = !0),
      this.stopRoomPoll(),
      this.ais.clear(),
      (this.newAch = []),
      (this.tut = null),
      (this.undoSnap = null),
      this.seenUids.clear(),
      this.oppOpen.clear());
    let t;
    ((e.askPref = async (t, n, r) => (
      e.series &&
        e.series.games.length === 0 &&
        (await Lt(
          e.series.nextField,
          `${e.series.n === 2 ? `${e.series.need}勝先取` : `全${Et(e.series)}戦`} スタート！`,
        )),
      ot(t, n, r)
    )),
      (e.showOrder = async (t, n, r) => {
        (await ct(t, n, r), e.series && (await zt(e.series, e.series.nextField)));
      }),
      (e.onNewGame = (t, n) => this.onNextOnlineGame(e, t, n)));
    try {
      t = await e.startGame(() => new Fo(this));
    } catch (t) {
      ((e.starting = !1), this.toast(g(t.message)), this.startRoomPoll(e));
      return;
    }
    ((t.onEvent = (t) => {
      e.replaying || this.onGameEvent(t);
    }),
      (t.stepHook = (e, t) => this.showStep(e, t)),
      (t.onFx = (e) => this.queueFx(e)),
      (this.game = e.game ?? t),
      (this.series = e.series),
      (this.me = e.myIdx),
      (this.fxFeed = []),
      (this.screen = this.game.s.finished ? `result` : `battle`),
      this.render(),
      e.markLive(),
      !e.replaying &&
        this.game === t &&
        t.s.round === 0 &&
        t.s.curPos === 0 &&
        this.playVs()
          .then(() => this.announceThemes())
          .then(() => {
            this.game === t && t.cur.idx === this.me && !t.s.finished && this.myTurnAlert();
          }),
      this.resumeBetween(e),
      this.netTimer !== null && clearInterval(this.netTimer));
    let n = 0;
    this.netTimer = window.setInterval(() => this.netTick(e, ++n), 1e3);
  }
  onNextOnlineGame(e, t, n) {
    ((t.onEvent = (t) => {
      e.replaying || this.onGameEvent(t);
    }),
      (t.stepHook = (e, t) => this.showStep(e, t)),
      (t.onFx = (e) => this.queueFx(e)));
    let r = () => {
      (this.clearReplayView(),
        (this.game = t),
        this.seenUids.clear(),
        this.oppOpen.clear(),
        (this.undoSnap = null),
        (this.fxFeed = []));
    };
    e.replaying
      ? (r(), (this.screen = `battle`))
      : (async () => {
          let i = e.series;
          (await ct(i.names, n.prefs, { order: n.order, steps: n.steps }),
            await zt(i, n.field),
            r(),
            (this.screen = `battle`),
            this.render(),
            await this.playVs(),
            await this.announceThemes(),
            this.game === t && t.cur.idx === this.me && !t.s.finished && this.myTurnAlert(),
            (e.holdCpu = !1),
            e.driveCpu());
        })();
  }
  async betweenOnline(e, t, n, r) {
    let i = e.series;
    if (!i) return;
    let a = i.games[i.games.length - 1]?.ranking[i.n - 1] ?? 0;
    (r || (await Rt(i, i.names[a], !1, n)), (i.nextField = n));
    let o = e.myIdx >= 0 ? await ot(i.n, an(i.n, { fieldsFixed: [n] }), 15) : null;
    await e.betweenGames(t, n, o);
  }
  resumeBetween(e) {
    let t = e.series;
    if (!t || t.done || !e.game?.s.finished) return;
    let n = [...e.rows.values()].map((e) => e.payload).find((t) => t.t === `spick` && t.k === e.gameIdx + 1);
    n && this.betweenOnline(e, n.k, n.field, !0);
  }
  onOnlineChange() {
    let e = this.game;
    if (e?.s.voided && this.screen === `battle`) {
      (Ro(),
        document.getElementById(`absentbar`)?.remove(),
        this.leaveOnline(),
        (this.game = null),
        (this.screen = `home`),
        this.render(),
        this.openModal(
          `<div class="sheet"><h2>この対戦は終わりました</h2><p>どちらかが新しいオンライン対戦を始めたので、この対戦は<b>勝ち負けなし</b>で終わりました。</p><div class="acts"><button class="btn" data-a="close">OK</button></div></div>`,
        ));
      return;
    }
    e &&
      e.s.finished &&
      this.screen === `battle` &&
      (O(`end`),
      (this.screen = `result`),
      ni(e.s.winner === this.me, `online`),
      this.storeReplay(e, `online`),
      this.sendRecord(e, `online`),
      this.markOver(),
      this.afterGame(!0));
    let t = this.online,
      n = t?.series;
    if (t && n && e?.s.finished && !n.done && t.isHost && !t.replaying && !this.pickSent.has(t.gameIdx)) {
      let e = Mt(n);
      e >= t.room.players.length &&
        (this.pickSent.add(t.gameIdx),
        setTimeout(
          () =>
            void t.send({
              t: `spick`,
              k: t.gameIdx + 1,
              field: Nt(n, Yn(n.rids[e] ?? ``)?.field ?? null),
              cpu: e,
            }),
          2500,
        ));
    }
    this.render();
  }
  onOnlineApplied(e, t) {
    if (
      (e.t === `spick` &&
        this.online &&
        !this.online.replaying &&
        this.betweenOnline(this.online, e.k, e.field, t === me() && e.cpu === void 0),
      e.t === `research` && t === me() && e.cpu === void 0 && this.online && !this.online.replaying)
    ) {
      let t = e.ia,
        n = e.ib,
        r = o(t, n),
        i = ei(t, n, r);
      (this.showResearchResult(t, n, r, i), this.announceAch(Si()));
    }
    e.t === `end` &&
      this.game &&
      this.game.cur.idx === this.me &&
      !this.game.s.finished &&
      !this.online?.replaying &&
      this.myTurnAlert();
  }
  titleBlink = null;
  missedTurn = !1;
  myTurnAlert() {
    if ((O(`myturn`), this.buzz([160, 80, 160]), document.hidden)) {
      if (((this.missedTurn = !0), this.titleBlink === null)) {
        let e = document.title,
          t = !1;
        this.titleBlink = window.setInterval(() => {
          ((t = !t), (document.title = t ? `🔔 あなたのターンです！` : e));
        }, 900);
        let n = () => {
          document.hidden ||
            (document.removeEventListener(`visibilitychange`, n),
            this.titleBlink !== null && (clearInterval(this.titleBlink), (this.titleBlink = null)),
            (document.title = e),
            this.missedTurn &&
              this.game &&
              this.online &&
              this.game.cur.idx === this.me &&
              !this.game.s.finished &&
              this.whenStageFree(() => {
                (O(`myturn`), xt(this.st.motion, void 0, !0));
              }),
            (this.missedTurn = !1));
        };
        document.addEventListener(`visibilitychange`, n);
      }
    } else this.whenStageFree(() => void xt(this.st.motion, void 0, !!this.online));
  }
  roomPoll = null;
  startRoomPoll(e) {
    (this.stopRoomPoll(),
      (this.roomPoll = window.setInterval(() => {
        this.online === e && !e.game ? e.refreshRoom().catch(() => {}) : this.stopRoomPoll();
      }, 2e3)));
  }
  stopRoomPoll() {
    this.roomPoll !== null && (clearInterval(this.roomPoll), (this.roomPoll = null));
  }
  leaveOnline() {
    (this.stopRoomPoll(),
      this.netTimer !== null && (clearInterval(this.netTimer), (this.netTimer = null)),
      (this.online &&= (this.online.close(), null)));
  }
  async loadFriends(e = !1) {
    if (!this.friendsLoaded || e) {
      try {
        ((this.friends = await ve()), (this.friendsLoaded = !0));
      } catch (e) {
        this.toast(g(e.message));
      }
      for (let e of [...this.friendSel])
        this.friends.some((t) => t.uid === e && t.status === `accepted`) || this.friendSel.delete(e);
      this.render();
    }
  }
  async doFriendRequest() {
    try {
      let e = await ye(this.friendName);
      (this.toast(
        e === `accepted`
          ? `友達になりました`
          : e === `already`
            ? `もう友達です`
            : `申請を送りました。相手が承認すると友達になります`,
      ),
        (this.friendName = ``),
        await this.loadFriends(!0));
    } catch (e) {
      this.toast(g(e.message));
    }
  }
  checkInvites() {
    !navigator.onLine ||
      !w() ||
      Date.now() - this.invAt < 2e4 ||
      ((this.invAt = Date.now()),
      (async () => {
        let e = await Ce(),
          t = [];
        for (let n of e) {
          if (t.some((e) => e.code === n.code)) continue;
          let e = null;
          try {
            e = await ae(n.code);
          } catch {
            continue;
          }
          e && e.status === `waiting` && e.players.length < 4
            ? t.push({ code: n.code, fromName: n.fromName })
            : we(n.code);
        }
        let n = t.map((e) => e.code).join() !== this.invites.map((e) => e.code).join();
        this.invites = t;
        let r = !1;
        try {
          let e = await ve(),
            t = (e) => e.map((e) => e.uid + e.status + +!!e.incoming).join();
          ((r = t(e) !== t(this.friends)), (this.friends = e), (this.friendsLoaded = !0));
        } catch {}
        (n || r) && this.screen === `home` && this.render();
      })());
  }
  friendPickHTML() {
    let e = this.friends.filter((e) => e.status === `accepted`);
    return w()
      ? e.length
        ? `<p class="small">招待する友達を選んでください（3人まで）。選んだ友達のメニューに部屋が出て、合言葉を打たずに入れます。</p>
      <div class="opts">${e.map((e) => this.opt(`fsel`, e.uid, `${this.friendSel.has(e.uid) ? `✓ ` : ``}${g(e.name)}`, this.friendSel.has(e.uid))).join(``)}</div>`
        : `<p class="small">まだ友達がいません。メニューの「友達」から、ユーザー名で申請してください。</p><button class="btn sub" data-a="goto" data-v="friends">友達の画面へ</button>`
      : `<p class="small">友達を招待するには、ログインしてください。</p>`;
  }
  friendsHTML() {
    let e = this.friends.filter((e) => e.incoming),
      t = this.friends.filter((e) => e.status === `accepted`),
      n = this.friends.filter((e) => e.status === `pending` && !e.incoming);
    return w()
      ? `<div class="page"><h1>👥 友達</h1>
      <div class="panel"><h2>友達を追加</h2><p class="small">相手のユーザー名を入れて申請します。相手が承認すると友達になります。</p>
        <input class="field-input" id="friendname" maxlength="12" placeholder="相手のユーザー名" value="${g(this.friendName)}"><div style="height:8px"></div>
        <button class="btn" style="width:100%" data-a="freq">申請する</button></div>
      ${e.length ? `<div class="panel"><h2>届いた申請（${e.length}）</h2>${e.map((e) => `<div class="info cpurow">${g(e.name)}<span><button class="btn" data-a="fyes" data-v="${g(e.uid)}">承認</button> <button class="btn sub" data-a="fno" data-v="${g(e.uid)}">断る</button></span></div>`).join(``)}</div>` : ``}
      <div class="panel"><h2>友達（${t.length}）</h2>${t.length ? t.map((e) => `<div class="info cpurow">${g(e.name)}<button class="btn sub" data-a="fdel" data-v="${g(e.uid)}">外す</button></div>`).join(``) : `<p class="small">まだいません。</p>`}</div>
      ${n.length ? `<div class="panel"><h2>送った申請（承認待ち）</h2>${n.map((e) => `<div class="info cpurow">${g(e.name)}<button class="btn sub" data-a="fdelok" data-v="${g(e.uid)}">取り消す</button></div>`).join(``)}</div>` : ``}
      <p class="small">部屋を作るとき「友達を招待して作る」を選ぶと、選んだ友達のメニューに部屋が出ます。</p>
      <button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`
      : `<div class="page"><h1>👥 友達</h1><p>友達のしくみを使うには、ログインしてください。</p><button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`;
  }
  lobbyHTML() {
    return `<div class="page"><h1>🌐 オンライン対戦</h1>
      <div class="nickrow"><span>あなたの名前：<b>${g(this.st.nickname || `（未設定）`)}</b></span><button class="btn sub" data-a="renameuser">変える</button></div>
      <p class="small">本名は使わないでください。対戦相手と図鑑に表示されます。</p>
      <div class="tabs"><button class="${this.lobbyTab === `make` ? `on` : ``}" data-a="lobbytab" data-v="make">部屋を作る</button><button class="${this.lobbyTab === `join` ? `on` : ``}" data-a="lobbytab" data-v="join">部屋に入る</button></div>
      ${
        this.lobbyTab === `make`
          ? `<div class="panel"><div class="small">部屋の作り方</div><div class="opts">${this.opt(`roommode`, `code`, `合言葉で作る`, this.roomMode === `code`)}${this.opt(`roommode`, `friends`, `友達を招待して作る`, this.roomMode === `friends`)}</div>
        ${this.roomMode === `code` ? `<p class="small">4けたの合言葉が出ます。友人に伝えて入ってもらおう（2〜4人）。</p>` : this.friendPickHTML()}
        <div class="small">対戦の分野</div><div class="fieldpick">${Ao.map(([e, t]) => `<button class="${this.setup.field === e ? `on` : ``}" data-a="field" data-v="${e}" style="--fc:var(--f-${e})">${t}</button>`).join(``)}</div>
        <div class="small">勝つための点</div><div class="opts">${[
          [`16`, `16点`],
          [`20`, `20点`],
          [`24`, `24点`],
          [`30`, `30点`],
        ]
          .map(([e, t]) => this.opt(`otarget`, e, t, String(this.onlineTargetSel) === e))
          .join(``)}</div>
        <div class="small">対戦の形式</div><div class="opts">${[
          [`1`, `1回勝負`],
          [`2`, `2勝先取`],
          [`3`, `3勝先取`],
          [`4`, `4勝先取`],
          [`5`, `5勝先取`],
        ]
          .map(([e, t]) => this.opt(`oseries`, e, t, String(this.onlineSeriesSel) === e))
          .join(``)}</div>
        ${this.onlineSeriesSel > 1 ? `<p class="small">2人なら先に${this.onlineSeriesSel}勝で優勝。3〜4人なら全${2 * this.onlineSeriesSel - 1}戦の順位点の合計。同じ分野は1回だけ、下位の人が次の分野を選びます。</p>` : ``}
        <div class="small">ターンの制限時間</div><div class="opts">${[
          [`0`, `なし`],
          [`30`, `30秒`],
          [`60`, `60秒`],
          [`90`, `90秒`],
          [`120`, `120秒`],
          [`180`, `180秒`],
        ]
          .map(([e, t]) => this.opt(`tlimit`, e, t, String(this.timeLimitSel) === e))
          .join(``)}</div>
        <button class="btn" style="width:100%" data-a="mkroom"><span class="ico">${Q(`plus`)}</span>部屋を作る</button></div>`
          : `<div class="panel"><input class="field-input" id="code" inputmode="numeric" maxlength="4" placeholder="合言葉（4けた）" value="${g(this.codeInput)}">
        <div style="height:10px"></div><button class="btn" style="width:100%" data-a="joinroom"><span class="ico">${Q(`arrow`)}</span>入る</button></div>`
      }
      <button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`;
  }
  roomHTML() {
    let e = this.online;
    if (!e) return this.lobbyHTML();
    let t = e.room,
      n = this.onlineCpus.slice(0, 4 - t.players.length),
      r = t.players
        .map(
          (e, n) =>
            `<div class="info">${n + 1}. ${g(e.name)}${e.cid === t.host ? `　👑部屋を作った人` : ``}${e.cid === me() ? `（あなた）` : ``}</div>`,
        )
        .join(``);
    return `<div class="page"><h1>部屋</h1><div class="panel" style="text-align:center"><div class="small">合言葉</div>
        <div style="font:900 48px var(--num);letter-spacing:.2em;color:var(--accent)">${g(t.code)}</div><div class="small">この数字を友人に伝えてください</div></div>
      <div class="panel"><h2>集まった人（${t.players.length + (e.isHost ? n.length : 0)}/4）</h2>${r}
        ${e.isHost ? n.map((e, n) => `<div class="info cpurow">${t.players.length + n + 1}. ${e.rid && Yn(e.rid) ? `<span class="rface sm">${Yn(e.rid).face}</span>` : `🤖`} ${g(e.name)}<button class="btn sub" data-a="delcpu" data-v="${n}">外す</button></div>`).join(``) : ``}
        ${e.isHost && t.players.length + n.length < 4 ? `<div class="small" style="margin-top:8px">コンピューター（研究者）を入れる</div><div class="tier"><input type="range" id="cputier" min="1" max="${kn.length}" step="1" value="${this.cpuTier}"><b id="cputier-v">Lv.${this.cpuTier} ${Mn[this.cpuTier - 1]}</b></div><button class="opt" data-a="addcpu">＋ 入れる</button>` : ``}
        ${e.isHost && n.length ? `<p class="small">コンピューターは、あなた（部屋を作った人）の端末で考えます。対戦中はこの画面を閉じないでください。</p>` : ``}</div>
      ${
        e.isHost
          ? `<button class="btn gold" style="width:100%" data-a="startroom" ${t.players.length + n.length >= 2 ? `` : `disabled`}><span class="ico">${Q(`play`)}</span>対戦をはじめる</button>
        ${t.players.length + n.length < 2 ? `<p class="small">2人以上（コンピューターをふくむ）そろうと始められます。</p>` : ``}`
          : `<p class="small">部屋を作った人が始めるのを待っています…</p>`
      }
      ${
        e.isHost && t.players.length < 4 && this.friends.some((e) => e.status === `accepted`)
          ? `<div class="panel"><h2>友達を招待</h2><p class="small">押すと、その友達のメニューにこの部屋が出ます（合言葉なしで入れます）。</p>${this.friends
              .filter((e) => e.status === `accepted`)
              .map(
                (e) =>
                  `<div class="info cpurow">${g(e.name)}<button class="btn sub" data-a="invmore" data-v="${g(e.uid)}">招待</button></div>`,
              )
              .join(``)}</div>`
          : ``
      }
      <div style="height:10px"></div><button class="btn sub" data-a="leaveroom">部屋を出る</button></div>`;
  }
  dexHTML() {
    let e = Xr(),
      t = a.filter((t) => e.disc[t]).length,
      n = (e, t) =>
        `<button class="${this.dexTab === e ? `on` : ``}" data-a="dextab" data-v="${e}">${t}</button>`,
      o = ``;
    if (this.dexTab === `cards`) {
      let e = [`neutral`, `mech`, `heat`, `elec`, `mag`, `wave`, `atom`, `rel`, `qnt`, `fluid`],
        t = [...d(), `ENT`],
        n = (e) => /^S\d/.test(e),
        i = (e) => (n(e) ? `neutral` : e === `ENT` ? `heat` : s(e).field === `hidden` ? `qnt` : s(e).field),
        a = [...e.map((e) => [e, e === `neutral` ? `常設` : $[e]]), [`all`, `すべて`]]
          .map(
            ([e, t]) =>
              `<button class="${this.dexField === e ? `on` : ``}" data-a="dexfield" data-v="${e}" style="--fc:var(--f-${e === `all` ? `random` : e})">${t}</button>`,
          )
          .join(``),
        c = e
          .filter((e) => this.dexField === `all` || this.dexField === e)
          .map((a) => {
            let o = t.filter((e) => i(e) === a),
              c = o.filter((e) => s(e).type === `law`),
              l = o.filter((e) => n(e)),
              u = o.filter((e) => s(e).type !== `law` && !n(e)),
              d = (e) =>
                `<div class="dexwrap">${po.has(e) ? `<span class="newtag">NEW</span>` : ``}${r(e, { attrs: `data-a="dexcard" data-v="${e}"` })}</div>`;
            return o.length
              ? `<h2 class="dexgroup" style="--fc:var(--f-${a})">${a === `neutral` ? `常設` : $[a]}（${o.length}）</h2>${l.length ? `<h3 class="dexsub">共通（${u.length}）</h3>` : ``}<div class="listgrid">${u.map(d).join(``)}</div>${
                  l.length
                    ? `<p class="small">各分野の常設カード：その分野の対戦で常設の山に並び、最初のデッキに入れられます。</p>` +
                      e
                        .filter((e) => e !== `neutral`)
                        .map((e) => {
                          let t = l.filter((t) => s(t).field === e);
                          return t.length
                            ? `<h3 class="dexsub" style="--fc:var(--f-${e})">${$[e]}（${t.length}）</h3><div class="listgrid">${t.map(d).join(``)}</div>`
                            : ``;
                        })
                        .join(``)
                    : ``
                }${c.length ? `<h3 class="dexsub">§ 法則（${c.length}）：時代の法則の候補</h3><div class="listgrid">${c.map(d).join(``)}</div>` : ``}`
              : ``;
          })
          .join(``);
      o = `<a class="btn gold" style="width:100%;margin:4px 0 10px;text-decoration:none" href="./cards.html#cards-${this.dexField === `all` || e.includes(this.dexField) ? this.dexField : `neutral`}" target="_blank" rel="noopener"><span class="ico">${Q(`dex`)}</span>カード一覧（効果つき）を開く</a><p class="small lead">タップすると効果と物理の説明が読めます（量子の確定したあとの状態もふくむ）。</p><div class="fieldpick">${a}</div>${c}`;
    } else if (this.dexTab === `disc`) {
      let t = ii.map(([e]) => e),
        n = [...t.map((e) => [e, $[e]]), [`all`, `すべて`]]
          .map(([t, n]) => {
            let r = t === `all` ? a : si(t),
              i = r.filter((t) => e.disc[t]).length;
            return `<button class="${this.dexField === t ? `on` : ``}" data-a="dexfield" data-v="${t}" style="--fc:var(--f-${t === `all` ? `random` : t})">${n} ${i}/${r.length}</button>`;
          })
          .join(``),
        i = t.filter(
          (e) => this.dexField === `all` || this.dexField === e || (!t.includes(this.dexField) && e === t[0]),
        );
      o =
        `<p class="small">研究で、同じ分野・同じ種類の2枚を組み合わせると生まれる特別なカード（各分野12種）。どの2枚かは、自分で作るまで「？＋？」のまま。</p><div class="fieldpick">${n}</div>` +
        i
          .map(
            (t) =>
              `<h2 class="dexgroup" style="--fc:var(--f-${t})">${$[t]}（${si(t).filter((t) => e.disc[t]).length}/12）</h2><div class="listgrid">` +
              si(t)
                .map((t) =>
                  r(t, {
                    cost: !1,
                    recipe: !!e.disc[t],
                    cls: e.disc[t] ? `` : `dim locked`,
                    attrs: `data-a="dexcard" data-v="${t}"`,
                  }),
                )
                .join(``) +
              `</div>`,
          )
          .join(``);
    } else if (this.dexTab === `merge`) {
      let t = ii.map(([e]) => e),
        n = t.includes(this.dexField) ? this.dexField : t[0],
        i = t
          .map((t) => {
            let r = y(t),
              i = r.filter((t) => e.merge[t]).length;
            return `<button class="${n === t ? `on` : ``}" data-a="dexfield" data-v="${t}" style="--fc:var(--f-${t})">${$[t]} ${i}/${r.length}</button>`;
          })
          .join(``),
        a = y(n);
      o =
        `<p class="small">研究で、同じ分野・同じ種類の2枚を組み合わせると生まれるカード（研究テーマでないもの）。作ると明るくなり、タップすると作り方が読めます。</p><div class="fieldpick">${i}</div>
        <h2 class="dexgroup" style="--fc:var(--f-${n})">${$[n]}（${a.filter((t) => e.merge[t]).length}/${a.length}）</h2><div class="listgrid">` +
        a
          .map((t) => {
            let [n, i] = t.split(`|`),
              a = e.merge[t],
              o = a?.id ?? `G:${n}+${i}`;
            return r(o, {
              cost: !1,
              recipe: !!a,
              cls: a ? `` : `dim locked`,
              attrs: `data-a="dexcard" data-v="${o}"`,
            });
          })
          .join(``) +
        `</div>`;
    } else
      o = `<div class="info">大発見　<b>${t}／${a.length}</b></div><div class="info">発見　<b>${Object.keys(e.merge).length}</b> 種類</div>
        <div class="info">対戦　<b>${e.games}</b> 回（勝ち ${e.wins} 回）<br><span class="small">CPU戦 ${e.cpuGames ?? 0} 回（勝ち ${e.cpuWins ?? 0} 回）／オンライン戦 ${e.onGames ?? 0} 回（勝ち ${e.onWins ?? 0} 回）${e.games > (e.cpuGames ?? 0) + (e.onGames ?? 0) ? `／内訳を記録する前の対戦 ${e.games - (e.cpuGames ?? 0) - (e.onGames ?? 0)} 回` : ``}</span></div><p class="small">この記録はこの端末に保存されます（ログインしていれば、ほかの端末とも同期します）。</p>`;
    return `<div class="page"><h1>📖 図鑑</h1><div class="tabs">${n(`cards`, `カード ${d().length + 1 + i().length}`)}${n(`disc`, `★ 大発見 ${t}/${a.length}`)}${n(`merge`, `◆ 発見 ${y().filter((t) => e.merge[t]).length}/${y().length}`)}${n(`stats`, `記録`)}</div>
      ${o}<button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`;
  }
  showDexCard(e) {
    let t = Xr();
    if (!e.startsWith(`D`) && !e.includes(`+`) && !s(e).gen) {
      this.openModal(
        `<div class="sheet">${v(e)}${la(e)}<div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
      );
      return;
    }
    let n = e.startsWith(`D`)
        ? t.disc[e]
        : (Object.values(t.merge).find((t) => t.id === e) ??
          (s(e).parents ? t.merge[S(s(e).parents[0], s(e).parents[1])] : void 0)),
      r = n
        ? `<div class="info">作り方：<b>${g(ri(n))}</b><br><span class="small">はじめて作った日 ${n.date}・作った回数 ${n.count}</span></div>`
        : `<div class="info">作り方：<b>？ ＋ ？</b><br><span class="small">まだ見つけていません。物理の説明を手がかりに、同じ分野・同じ種類の2枚を研究で組み合わせてみよう。</span></div>`;
    this.openModal(
      `<div class="sheet">${v(e, { recipe: !!n })}${la(e)}${r}<div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
    );
  }
  settingsHTML() {
    let e = this.st;
    return `<div class="page"><h1>設定</h1>
      <div class="tabs">${[
        [`look`, `表示`],
        [`sound`, `音`],
        [`play`, `遊び`],
        [`deck`, `デッキ`],
        [`other`, `その他`],
      ]
        .map(
          ([e, t]) =>
            `<button class="${this.setTab === e ? `on` : ``}" data-a="settab" data-v="${e}">${t}</button>`,
        )
        .join(``)}</div>
      <div class="box">${
        this.setTab === `look`
          ? `<h2>見た目</h2><div class="opts">${this.opt(`theme`, `A`, `重厚な実験室`, e.theme === `A`)}${this.opt(`theme`, `B`, `ポップ`, e.theme === `B`)}${this.opt(`theme`, `C`, `SF研究所`, e.theme === `C`)}</div>
        <h2>文字の大きさ</h2><div class="opts">${this.opt(`font`, `s`, `小さい`, e.font === `s`)}${this.opt(`font`, `m`, `ふつう`, e.font === `m`)}${this.opt(`font`, `l`, `大きい`, e.font === `l`)}</div>
        <h2>動き（演出）</h2><div class="opts">${this.opt(`motion`, `on`, `ふつう`, e.motion)}${this.opt(`motion`, `off`, `動きを減らす`, !e.motion)}</div>`
          : this.setTab === `sound`
            ? `<h2>音</h2><div class="opts">${this.opt(`sound`, `on`, `鳴らす`, e.sound)}${this.opt(`sound`, `off`, `鳴らさない`, !e.sound)}</div>
        <div class="vol"><label for="bgmvol">BGM</label><input type="range" id="bgmvol" min="0" max="100" step="5" value="${e.bgmVol}"><b id="bgmvol-v">${e.bgmVol}</b></div>
        <div class="vol"><label for="sfxvol">効果音</label><input type="range" id="sfxvol" min="0" max="100" step="5" value="${e.sfxVol}"><b id="sfxvol-v">${e.sfxVol}</b></div>`
            : this.setTab === `deck`
              ? this.deckListHTML()
              : this.setTab === `play`
                ? `<h2>次にすることの案内</h2><div class="opts">${this.opt(`hints`, `on`, `出す`, e.hints)}${this.opt(`hints`, `off`, `出さない`, !e.hints)}</div>
        <h2>対戦中にカードを開いたときの「読み方」</h2><div class="opts">${this.opt(`gloss`, `on`, `出す`, !!e.gloss)}${this.opt(`gloss`, `off`, `出さない`, !e.gloss)}</div>
        <h2>コンピューターのターンの見せ方</h2><div class="opts">${[`step`, `slow`, `normal`, `fast`].map((t) => this.opt(`speed`, t, No[t], e.aiSpeed === t)).join(``)}</div>
        <h2>ユーザー名（オンライン対戦の名前）</h2><div class="nickrow"><b>${g(e.nickname || `（未設定）`)}</b><button class="btn sub" data-a="renameuser">変える</button><button class="btn sub" data-a="logout">ログアウト</button></div>
        <p class="small">ほかの端末でも、同じユーザー名とパスワードでログインすると、記録が同じになります。</p>
        <p class="small">本名は使わないでください（オンラインでは図鑑にも表示されます）。</p>`
                : `<h2>アプリとして使う</h2><p class="small">${this.isStandalone() ? `いまはアプリとして開いています。` : `ホーム画面にアイコンを追加すると、アドレスバーのない全画面で遊べます。`}</p>
        ${this.isStandalone() ? `` : `<div class="opts"><button class="opt" data-a="install">📲 ホーム画面に追加</button></div>`}
        <h2>記録の引っ越し</h2><p class="small">図鑑・対戦の成績・設定は、この端末の中だけに保存されています。ファイルに書き出して、別の端末で読み込めます。</p>
        <div class="opts"><button class="opt" data-a="export">書き出す</button><button class="opt" data-a="import">読み込む</button></div><input type="file" id="importfile" accept=".json,application/json" hidden>`
      }</div>
      <p class="small verline">版：2026-12-18 17:12（新しい版があると、画面の下に「読み込み直す」が出ます）</p>
      <button class="btn" data-a="goto" data-v="home">もどる</button></div>`;
  }
  resultHTML() {
    let e = this.game,
      t = e.ranked(),
      n = e.s.winner === this.me,
      i = e.p(this.me),
      a = (e) => {
        let t = e.measureDp ?? 0,
          n = e.destroyDp ?? 0,
          r = e.researchDp ?? 0,
          i = e.themeDp ?? 0,
          a = e.paperDp ?? 0;
        return [
          [`計測`, t, `var(--c-measure)`],
          [`破壊`, n, `var(--c-destroy)`],
          [`研究`, r, `var(--c-research)`],
          [`テーマ`, i, `var(--c-theme)`],
          [`論文`, a, `var(--c-paper)`],
          [`効果`, Math.max(0, e.dp - t - n - r - i - a), `var(--c-other)`],
        ];
      },
      o = Math.max(e.s.params.target, ...e.s.players.map((e) => e.dp)),
      c = t
        .map((t, n) => {
          let r = a(t).filter((e) => e[1] > 0),
            i = r
              .map(
                ([e, t, n]) =>
                  `<i style="width:${((100 * t) / o).toFixed(1)}%;background:${n}" title="${e} ${t}点"></i>`,
              )
              .join(``);
          return `<div class="rrow${t.idx === this.me ? ` me` : ``}${t.idx === e.s.winner ? ` win` : ``}" style="--d:${(n * 0.15).toFixed(2)}s">
        <div class="rhead"><span class="rk">${n + 1}位</span><span class="rn">${g(t.name)}${t.idx === e.s.winner ? ` 👑` : ``}${t.surrendered ? ` 🏳降参` : ``}</span><b class="rp">${t.dp}点</b></div>
        <div class="rbar">${i}</div>
        <div class="rparts">${r.map(([e, t, n]) => `<span><em style="background:${n}"></em>${e} ${t}</span>`).join(``)}</div></div>`;
        })
        .join(``),
      l = e.s.players.flatMap((e) => e.discovered.map((t) => ({ id: t, q: e }))),
      u = (e.s.themes ?? [])
        .map(
          (t) =>
            `<span class="rtheme${t.by === null ? `` : ` got`}">${g(s(t.d).name)}：${t.by === null ? `だれも作らなかった` : g(e.p(t.by).name)}</span>`,
        )
        .join(``),
      d = e.p(e.s.winner ?? t[0].idx);
    return `<div class="page result ${n ? `is-win` : `is-lose`}">
      <div class="rtitle"><div class="big">${!e.s.finished && i.surrendered ? `降参しました` : n && !this.spectate ? `勝利！` : `${g(d.name)}の勝ち`}</div>${i.surrendered ? `<div class="small">${e.s.finished ? `あなたは降参しました` : `ほかの人は対戦を続けています（降参したときの順位）`}</div>` : ``}
        ${gi() ? `<div class="small">🏅 ${g(gi())}</div>` : ``}<div class="small">${e.s.round}周・分野：${g((e.s.fields ?? []).map((e) => $[e] ?? e).join(`・`))}${this.spectate ? `　（観戦）` : `　あなたは ${t.findIndex((e) => e.idx === this.me) + 1}位（${i.dp}点）`}</div></div>
      ${this.series ? Bt(this.series, this.me) : ``}
      <div class="box result-box">${c}</div>
      ${this.rematchHTML(e)}
      ${this.resultHl() || (this.lastRpId && !this.spectate) ? `<div class="menu hlgo">${this.resultHl() ? `<button class="btn gold" data-a="highlight">🎬 ハイライトを見る</button>` : ``}${this.lastRpId && !this.spectate ? `<button class="btn sub" data-a="rplast">📼 この試合を見返す</button>` : ``}</div>` : ``}
      ${this.winChartHTML(e)}
      ${l.length ? `<div class="box"><h2>★ この対戦の大発見</h2><div class="listgrid">${l.map(({ id: e, q: t }) => `<div class="rdisc">${r(e, { cost: !1, attrs: `data-a="dexcard" data-v="${e}"` })}<small>${g(t.name)}</small></div>`).join(``)}</div></div>` : `<div class="box"><p class="small">この対戦では大発見は生まれませんでした。</p></div>`}
      ${u ? `<div class="box"><h2>研究テーマ</h2><div class="rthemes">${u}</div></div>` : ``}
      <div class="box"><h2>🂠 最終デッキ</h2><div class="rdecks">${t.map((e) => `<button class="btn sub" data-a="finaldeck" data-v="${e.idx}">${g(e.name)}${e.idx === this.me && !this.spectate ? `（あなた）` : ``}</button>`).join(``)}</div></div>
      ${this.newAch.length ? `<div class="box newach"><h2>🏅 新しい実績</h2>${this.newAch.map((e) => `<div class="achrow got"><span class="achicon">🏅</span><div class="achtxt"><b>${g(e.name)}</b><small>称号「${g(e.title)}」</small></div></div>`).join(``)}<button class="btn sub" data-a="goto" data-v="ach">実績を見る</button></div>` : ``}
      <div class="menu">${this.online && this.series ? (this.series.done ? `` : Mt(this.series) === this.me ? `<button class="btn gold" data-a="opick">次の分野を選ぶ（第${this.series.games.length + 1}戦）</button>` : `<p class="small">${g(this.series.names[Mt(this.series)])} が次の分野を選んでいます…</p>`) : this.series ? (this.series.done ? `<button class="btn gold" data-a="again">🏆 新しい先取戦</button>` : `<button class="btn gold" data-a="seriesnext">次の対戦へ（第${this.series.games.length + 1}戦）</button>`) : this.spectate ? `<button class="btn" data-a="specgo">もう一度観戦</button>` : `<button class="btn" data-a="again">もう一度</button>`}<button class="btn sub" data-a="goto" data-v="home">ホームへ</button></div></div>`;
  }
  battleHTML() {
    let e = this.game,
      i = e.p(this.me),
      a = this.isMyTurn(),
      o = this.pending,
      c = new Set(o?.kind === `target` ? o.cands.map((e) => e.uid) : []),
      l = [`#2f6fd0`, `#d1452f`, `#1f9a63`, `#8a4fd0`],
      u = e.ranked(),
      d = (e) => u.findIndex((t) => t.idx === e) + 1,
      f = (t) => {
        let n = this.lastDmg.get(t.uid) ?? 0,
          i = t.dmg > n ? t.dmg - n : 0;
        this.lastDmg.set(t.uid, t.dmg);
        let l = !this.seenUids.has(t.uid);
        this.seenUids.add(t.uid);
        let u = e.s.params.autoMeasure && e.measurable(e.p(t.owner)).includes(t),
          d = s(t.card).power,
          f = [
            d === null ? `` : e.power(t) > d ? `buffed` : e.power(t) < d ? `nerfed` : ``,
            c.has(t.uid) ? `pick` : ``,
            a && t.owner === this.me && !o && e.canAct(t) ? `ready` : ``,
            l ? `enter` : ``,
            u ? `scoring` : ``,
          ].join(` `),
          p = s(t.card).fx,
          m = p.decay
            ? Math.max(1, (p.life ?? 2) - (t.age ?? 0))
            : p.fuel
              ? Math.max(1, p.fuel - (t.age ?? 0))
              : 0,
          h =
            (i && this.st.motion ? `<span class="dmgnum">−${i}</span>` : ``) +
            (t.sp ? `<span class="ubadge sp" title="未確定">?</span>` : ``) +
            ((t.pr ?? 0) > 0 || (e.fieldRule() === `fluid` && s(t.card).type !== `experiment`)
              ? `<span class="ubadge pr${(t.pr ?? 0) >= e.turbAt(t) - 1 ? ` hot` : ``}${t.dam ? ` dam` : ``}" title="圧力（${e.turbAt(t) === 1 / 0 ? `乱流にならない` : `${e.turbAt(t)}で乱流`}）${t.dam ? `・せき止め中` : ``}">💧${t.pr ?? 0}</span>`
              : ``) +
            (t.lv === void 0
              ? ``
              : `<span class="ubadge lv" title="準位（上限${s(t.card).fx.lvMax ?? 0}）">✨${t.lv}/${s(t.card).fx.lvMax ?? 0}</span>`) +
            (t.shield
              ? `<span class="ubadge shield" title="シールド（次の自分のターンのはじめまで）">🛡+${t.shield}</span>`
              : ``) +
            (m ? `<span class="ubadge life" title="崩壊まで">⏳${m}</span>` : ``) +
            (t.pole
              ? `<span class="ubadge pole ${t.pole}${e.attracted(t) ? ` att` : ``}" title="${t.pole}極${e.attracted(t) ? `（引き合っている：力+1）` : ``}${e.repelled(t) ? `（反発している：耐久+1）` : ``}${e.inPoleChain(t) ? `（3枚以上の列：さらに+1）` : ``}">${t.pole}</span>`
              : ``) +
            (e.lawAttackBonus(t) > 0
              ? `<span class="ubadge lawatk" title="法則で攻撃のダメージ+${e.lawAttackBonus(t)}">⚔+${e.lawAttackBonus(t)}</span>`
              : ``),
          g = e.magPow(t),
          _ = e.magHp(t),
          v =
            (g ? `<span class="magtag mpw" title="引き合いで力+${g}">+${g}</span>` : ``) +
            (_ ? `<span class="magtag mhp" title="反発で耐久+${_}">+${_}</span>` : ``);
        return r(t.card, {
          cost: !1,
          power: s(t.card).power === null ? null : e.power(t),
          hp: e.hp(t),
          dmg: t.dmg,
          cls:
            f +
            (g ? ` magpw` : ``) +
            (_ ? ` maghp` : ``) +
            (t.sp ? ` superpos` : ``) +
            (i && this.st.motion ? ` hit` : ``),
          attrs: `data-a="unit" data-v="${t.uid}"`,
        }).replace(/<\/div>$/, `${h}${v}</div>`);
      },
      m = e.s.players.filter((e) => e.idx !== this.me),
      h = (e) => e.field.some((e) => c.has(e.uid)),
      _ = m
        .map(
          (
            t,
          ) => `<div class="pwrap ${this.oppOpen.has(t.idx) || h(t) ? `open` : ``}"><div class="pchip ${e.cur.idx === t.idx ? `cur` : ``}" data-a="opp" data-v="${t.idx}">
        <div class="avatar" style="background:${l[t.idx % 4]}">${this.faceOf(t.idx) ?? (this.ais.has(t.idx) ? Q(`robot`, 20) : g(t.name.slice(0, 1)))}<small style="position:absolute;margin:24px 0 0 24px;font-size:10px;background:#0006;border-radius:6px;padding:0 3px">${t.idx}</small></div>
        <div class="who"><b>${g(t.name.replace(/（Lv\.\d+）$/, ``))}</b><span>${/（Lv\.(\d+)）$/.exec(t.name) ? `Lv.${/（Lv\.(\d+)）$/.exec(t.name)[1]}・` : ``}${d(t.idx)}位・${t.J}J・手札${t.hand.length}・実験台${t.field.length}${e.fieldRule() === `elec` || (t.charge ?? 0) > 0 ? `・⚡${t.charge ?? 0}` : ``}${t.ambush?.length ? `・🪤待ちぶせ${t.ambush.length}` : ``}${e.fieldRule() === `wave` ? `・🎵${t.resCounter ?? 0}` : ``}</span></div>
        <div class="score">${Q(`star`, 16)}${t.dp}</div></div>
        <div class="ofield cardrow">${t.field.map(f).join(``) || `<span class="small">（実験台は空）</span>`}<button class="btn sub mini-btn" data-a="oppdeck" data-v="${t.idx}">🂠 デッキを見る</button></div></div>`,
        )
        .join(``),
      v = m.filter((e) => this.oppOpen.has(e.idx) || h(e)),
      y = v.length
        ? `<div class="oppfield">${v.map((e) => `<div class="lbl">${g(e.name.slice(0, 6))}</div>${e.field.map(f).join(``) || `<span class="small">（空）</span>`}<button class="btn sub mini-btn" data-a="oppdeck" data-v="${e.idx}">🂠 デッキを見る</button>`).join(``)}</div>`
        : ``,
      b = e.buyOptions(),
      x = (t, n, r) => b.find((e) => e.from === t && e.index === n)?.price ?? e.price(s(r)),
      S = (t, n = `market`, r = -1) =>
        a &&
        !o &&
        (r < 0 || b.some((e) => e.from === n && e.index === r)) &&
        (r < 0 ? e.price(s(t)) : x(n, r, t)) <= i.J,
      C =
        this.tab === `market`
          ? e.s.market
              .map((e, t) =>
                r(e, {
                  price: x(`market`, t, e),
                  cls: S(e, `market`, t) ? `can` : `dim`,
                  attrs: `data-a="market" data-v="${t}"`,
                }),
              )
              .join(``)
          : this.tab === `black`
            ? `<div class="themecard"><b>闇市</b><span>この分野のカードがいつでも買える（何枚でも）。値段は<b>2倍</b></span></div>` +
              (e.s.black ?? [])
                .map((e, t) =>
                  r(e, {
                    price: x(`black`, t, e),
                    priceCls: `black`,
                    cls: S(e, `black`, t) ? `can` : `dim`,
                    attrs: `data-a="blackbuy" data-v="${t}"`,
                  }),
                )
                .join(``)
            : this.tab === `supply`
              ? t
                  .map((t, n) => {
                    let i = Xt[t],
                      a = e.p(this.me).bought.filter((e) => e === t).length,
                      o = r(t, {
                        price: x(`supply`, n, t),
                        cls: S(t, `supply`, n) ? `can` : `dim`,
                        attrs: `data-a="supplybuy" data-v="${n}"`,
                      });
                    return s(t).type === `paper`
                      ? `<div class="suplim">${o}<small>1人1枚まで${a ? `（買った）` : ``}</small></div>`
                      : i
                        ? `<div class="suplim">${o}<small>1人${i}枚まで（あと${Math.max(0, i - a)}）</small></div>`
                        : o;
                  })
                  .join(``) +
                (e.s.base ?? [])
                  .map((e, t) =>
                    r(e, {
                      price: x(`base`, t, e),
                      cls: S(e, `base`, t) ? `can` : `dim`,
                      attrs: `data-a="basebuy" data-v="${t}"`,
                    }),
                  )
                  .join(``)
              : (e.s.themes ?? [])
                  .map(
                    (t) =>
                      `<div class="themecard${(t.all ?? []).includes(this.me) ? ` mine` : ``}"><b>${(t.all ?? []).includes(this.me) ? `<span class="mychk" title="あなたは作った">✓</span>` : t.owners ? (t.owners.includes(this.me) ? `🎤 あなたのテーマ` : `🎤 ${g(t.owners.map((t) => e.p(t).name).join(`・`))}のテーマ`) : `研究テーマ${e.themesOpen() ? `` : `（${(e.s.params.themeFrom ?? 0) + 1}周目から）`}`}</b>${r(t.d, { cost: !1, cls: `peekable`, style: `--w:64px` })}<span>${g(s(t.a).name)} ＋ ${g(s(t.b).name)}</span><small>${t.owners && !t.owners.includes(this.me) ? `あなたが作ると試作` : (e.s.params.themeClaimMax ?? 1) > 1 ? `${t.owners ? `1回` : `だれでも1回ずつ`}・研究${e.s.params.themeResearchCost ?? e.s.params.researchCost}J` : `最初に作ると +${e.s.params.themeBonus ?? 0}点`}</small></div>`,
                  )
                  .join(``) +
                (e.s.shelfLater?.length
                  ? `<div class="themecard"><b>材料の棚</b><span>${e.s.params.shelfRound ?? 4}周目から、テーマの材料が人数分ここに並ぶ</span></div>`
                  : ``) +
                (e.s.shelf ?? [])
                  .map((e, t) =>
                    r(e, {
                      price: x(`shelf`, t, e),
                      cls: S(e, `shelf`, t) ? `can` : `dim`,
                      attrs: `data-a="shelfbuy" data-v="${t}"`,
                    }),
                  )
                  .join(``),
      ee = (e) => {
        let t = s(e).type;
        return t === `entropy` || t === `junk`;
      },
      w = [];
    i.hand.forEach((e, t) => {
      if (ee(e)) {
        let n = w.find((t) => t.id === e);
        if (n) {
          (n.n++, o?.kind === `hand` && !o.cands.includes(n.i) && o.cands.includes(t) && (n.i = t));
          return;
        }
      }
      w.push({ id: e, i: t, n: 1 });
    });
    let te = w.length,
      ne = (te - 1) / 2,
      re = w
        .map(({ id: t, i: c, n: l }, u) => {
          let d = o?.kind === `hand` && o.cands.includes(c),
            f = (u - ne) * Math.min(6, 30 / Math.max(1, te)),
            p = Math.abs(u - ne) ** 2 * 2.2,
            m = s(t),
            h =
              ![`entropy`, `junk`, `paper`].includes(m.type) &&
              !(n(m) && i.field.length >= e.fieldCap()) &&
              !e.usedOnceAlready(i, t),
            g = a && !o ? (h ? ` can` : ` dim`) : ``,
            _ = this.keepId === t && i.hand.indexOf(t) === c,
            v = r(t, {
              cls: (d ? `pick ` : ``) + (this.liftHand === c ? `lift` : ``) + g + (_ ? ` kept` : ``),
              attrs: `data-a="hand" data-v="${c}" data-hand="${c}" draggable="${a && !o && !fo}"`,
              style: `transform:rotate(${f}deg) translateY(${p}px)`,
            });
          return l > 1 ? v.replace(/<\/div>$/, `<div class="stackn">×${l}</div></div>`) : v;
        })
        .join(``),
      T = e.s.law ? `§ ${g(s(e.s.law).name)}` : `§ 法則なし`,
      ie = e.s.params.target,
      ae = Math.min(1, i.dp / ie),
      oe = 2 * Math.PI * 22,
      se = `<button class="ring" data-a="status" title="あなたの状況"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="var(--line)" stroke-width="5"/>
      <circle cx="26" cy="26" r="22" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(oe * ae).toFixed(1)} ${oe.toFixed(1)}"/></svg>
      <div class="v">${i.dp}<small>/${ie}点</small></div></button>`,
      ce = i.field.filter((t) => e.canAct(t)).length,
      le = a
        ? (e.fieldRule() === `wave`
            ? `<span class="chip ok" title="共鳴カウンター（波のカードを出すと増え、【共鳴N】でN個使う。上限10・自分のターンのはじめに1減る。1ターンに4つまで、1枚につき力・耐久それぞれ2まで使える）">🎵共鳴${i.resCounter ?? 0}/${e.s.params.resCap ?? 10}</span>${e.cur === i && e.t.resTrail?.length ? `<span class="chip restrail" title="このターンの共鳴カウンターの動き">${g(e.t.resTrail.slice(-3).join(`、`))}</span>` : ``}`
            : ``) +
          `<span class="chip hide-chip ${e.t.researched ? `no` : `ok`}">${Q(`flask`, 14)}研究${e.t.researched ? `済` : `できる`}</span>
      <span class="chip ${e.measurable(i).length ? `ok` : `no`}">${Q(`ruler`, 14)}終わりに+${e.measurable(i).length}点</span>
      <button class="chip actchip ${this.activeCount() ? `ok` : `no`}" data-a="activefx">${Q(`bolt`, 14)}効果 ${this.activeCount()}</button>
      <span class="chip hide-chip ${ce ? `ok` : `no`}">${Q(`swords`, 14)}動けるカード${ce}</span>${i.nextJ ? `<span class="chip">次のターン +${i.nextJ}J</span>` : ``}`
        : `<span class="chip">${g(e.cur.name)}のターン</span>`,
      ue =
        o && (o.kind === `target` || o.kind === `hand`)
          ? this.bigPromptHTML(o)
          : !a && !e.s.finished
            ? `<div class="waiting">${g(e.cur.name)}が考えています…</div>`
            : a && this.st.hints && !this.tut
              ? this.hintHTML(`inboard`)
              : ``,
      de = !o && a && this.st.hints && !this.tut && !e.s.finished ? this.hintHTML(`outboard`) : ``,
      fe = [...e.s.log]
        .reverse()
        .slice(0, 40)
        .map(
          (t) =>
            `<div class="${t.kind ?? ``}${/点）|点\)/.test(t.text) ? ` scored` : ``}">${g(e.p(t.player).name)}：${g(t.text)}</div>`,
        )
        .join(``),
      pe = this.banner
        ? `<div class="cpustrip"><div class="bc">${this.banner.cards
            .slice(0, 3)
            .map((e, t) => (t ? `<span class="arrow">→</span>` : ``) + r(e, { cost: !1 }))
            .join(``)}</div><div class="bt">${g(this.banner.text)}</div>
      ${this.banner.step ? `<button class="btn" data-a="next">次へ ▶</button>` : ``}</div>`
        : ``,
      me = a && !o ? `` : `disabled`;
    return (
      pe +
      this.tutHTML() +
      `<div class="battle">
      <div class="hud"><span class="pill">${e.s.round + 1}周目</span>${this.online?.timeLimit ? `<span class="pill tlimit" id="tlimit">⏱</span>` : ``}${this.online && this.online.myIdx >= 0 ? `<button class="pill awaybtn${this.online.away.has(this.online.myIdx) ? ` on` : ``}" data-a="away" title="${this.online.away.has(this.online.myIdx) ? `もどったら押す（移動中の表示を消す）` : `相手に「移動中」と知らせる`}">${this.online.away.has(this.online.myIdx) ? `🚶移動中` : `🚶`}</button>` : ``}<span class="pill law" data-a="${e.s.law ? `lawcard` : `status`}">${T}</span>${this.specialRules(e).length ? `<button class="pill rulepill" data-a="rules">⚠特別ルール</button>` : ``}
        <button class="iconbtn" data-a="guide" data-v="0" title="遊び方">${Q(`book`)}</button><button class="iconbtn" data-a="log" title="対戦の記録">${Q(`scroll`)}</button><button class="iconbtn" data-a="quit" title="やめる">${Q(`close`)}</button></div>
      ${e.s.lawNext && e.s.lawAt !== void 0 && !e.s.finished ? `<div class="lawnext" data-a="lawnext">⏳ 次の法則：<b>${g(s(e.s.lawNext).name)}</b>（${e.s.lawAt + 1}周目から）</div>` : ``}
      ${e.s.law && e.s.lawOwner === null ? `<div class="lawbar" data-a="lawcard"><b>§ 時代の法則：${g(s(e.s.law).name)}</b><span>${g(s(e.s.law).text)}</span><small>（全員に効く）</small></div>` : e.s.law ? `<div class="lawbar" data-a="lawcard"><b>§ 今の法則：${g(s(e.s.law).name)}</b><span>${g(s(e.s.law).text)}</span><small>（${g(e.p(e.s.lawOwner ?? 0).name)}が出した・全員に効く）</small></div>` : ``}
      ${this.winBandHTML(e, l)}<div class="players">${_}</div>${y}
      <div class="board">
        <div class="shelf"><div class="tabs">${this.opt(`tab`, `market`, `${Q(`cart`, 16)}研究市場`, this.tab === `market`)}${this.opt(`tab`, `supply`, `${Q(`cards`, 16)}常設の山`, this.tab === `supply`)}${e.s.black?.length ? this.opt(`tab`, `black`, `${Q(`cart`, 16)}闇市`, this.tab === `black`) : ``}${e.s.themes?.length ? this.opt(`tab`, `theme`, `${Q(`flask`, 16)}テーマ ${e.s.themes.filter((e) => e.by === null).length}${this.shelfNew ? `<span class="newtag tabnew">NEW</span>` : ``}`, this.tab === `theme`) : ``}
          ${e.s.fields && e.s.fields.length < 7 ? `<span class="fieldtag" data-a="fieldsinfo">${e.s.fields.map((e) => `<i style="--fc:var(--f-${e})">${$[e] ?? e}</i>`).join(``)}</span>` : ``}</div>
          <div class="cardrow">${C}</div></div>
        <div class="bench mine field"><span class="lbl">${this.spectate ? `${g(i.name.replace(/（Lv\.\d+）$/, ``))}の実験台` : `あなたの実験台`} ${i.field.length}/${e.fieldCap()}</span><div class="cardrow">${i.field.map(f).join(``)}</div></div>
        ${ue}<div class="spacer"></div>
      </div>
      <div class="sidelog loglist"><b>⚡ 今はたらいている効果</b><div class="actfx">${this.activeHTML()}</div><b>📜 対戦の記録</b>${fe}</div>
      ${de}<div class="mybar"><div class="orb">${i.J}<small>J</small></div>${e.fieldRule() === `elec` || (i.charge ?? 0) > 0 ? `<button class="corb${this.isMyTurn() && e.chargeToJLeft(i) > 0 ? ` canconv` : ``}" data-a="chargeinfo"><b>${i.charge ?? 0}</b><small>⚡/${e.chargeCap(i)}</small></button>` : ``}${se}<div class="chips">${le}</div>
        <div class="piles">${p(i.deck.length, `山札`, `data-a="discard"`)}<div class="pile discard" data-a="discard"><div class="back">捨</div><div class="cnt">${i.discard.length}</div><div class="pl">捨て札</div></div></div></div>
      <div class="hand">${re}</div>
      ${this.rp ? this.replayBarHTML() : this.spectate ? `<div class="actions specbar"><span class="small">👀 観戦中：下の手札は ${g(i.name)} のもの。「次へ」で1手ずつ進みます</span></div>` : ``}<div class="actions${this.spectate ? ` hidden` : ``}"><button class="btn sub" data-a="playall" ${me}><span class="ico">${Q(`bolt`)}</span>まとめて出す</button>
        ${this.undoSnap && a && !o && !this.online ? `<button class="btn sub icon-only" data-a="undo" title="1つもどす">${Q(`undo`)}</button>` : ``}
        ${a && !o && e.canHasten() ? `<button class="btn sub icon-only hasten" data-a="hasten" title="予約を早める（相対論のルール：1ターンに1回、1Jで自分の予約を1ターン早める）" aria-label="予約を早める（${e.hastenCost(i)}J）">${Q(`clock`, 18)}<small>${e.hastenCost(i)}J</small></button>` : ``}
        <button class="btn${a && !o && this.canResearchNow() ? ` resready` : ``}" data-a="research" ${me}><span class="ico">${Q(`flask`)}</span>研究</button>
        <button class="btn gold" data-a="end" ${me}><span class="ico">${Q(`check`)}</span>ターン終了</button></div></div>`
    );
  }
};
function Bo(e) {
  (u(), (window.__app = new zo(e)));
}
if (
  ((window.__view = { mini: r, big: v }),
  (window.__galleryIds = (e) => {
    let t = d().filter((t) => s(t).field === e),
      n = a.filter((t) => s(t).field === e),
      r = [];
    for (let e of [`energy`, `particle`, `device`, `experiment`]) {
      let n = t.filter((t) => s(t).type === e);
      for (let e = 0; e < n.length; e++)
        for (let t = e + 1; t < n.length; t++) {
          let i = o(n[e], n[t]);
          i.startsWith(`D`) || r.push(i);
        }
    }
    return { a: t.slice(0, 20), b: t.slice(20), c: n, d: r.slice(0, 20), e: r.slice(20, 40) };
  }),
  matchMedia(`(hover: hover) and (pointer: fine)`).matches)
) {
  let e = null;
  (document.addEventListener(`mouseover`, (t) => {
    let n = t.target.closest(`.card.mini`);
    if (!n || n.closest(`.hoverbig`) || n.closest(`#peek`)) {
      (e?.remove(), (e = null));
      return;
    }
    if (e && e.dataset.src === n.outerHTML.length + n.className) return;
    (e?.remove(),
      (e = document.createElement(`div`)),
      (e.className = `hoverbig`),
      (e.dataset.src = n.outerHTML.length + n.className));
    let r = n.dataset.id;
    if (!r) {
      (e.remove(), (e = null));
      return;
    }
    ((e.innerHTML = v(r, n.classList.contains(`locked`) ? { recipe: !1 } : {})),
      document.body.appendChild(e));
    let i = n.getBoundingClientRect(),
      a = e.offsetWidth,
      o = e.offsetHeight,
      s = i.right + 12 + a < window.innerWidth ? i.right + 12 : Math.max(8, i.left - 12 - a),
      c = Math.min(Math.max(8, i.top + i.height / 2 - o / 2), window.innerHeight - o - 8);
    ((e.style.left = `${s}px`), (e.style.top = `${c}px`));
  }),
    document.addEventListener(`mouseleave`, () => {
      (e?.remove(), (e = null));
    }),
    document.addEventListener(`pointerdown`, () => {
      (e?.remove(), (e = null));
    }));
}
{
  let e = null,
    t = !1,
    n = () => document.getElementById(`peek`)?.remove();
  document.addEventListener(`pointerdown`, (r) => {
    if (r.pointerType === `mouse`) return;
    let i = r.target.closest(`.card.mini, .card.peekable`);
    i?.dataset.id &&
      !i.closest(`#peek`) &&
      ((t = !1),
      (e = window.setTimeout(() => {
        ((t = !0), n());
        let e = document.createElement(`div`);
        e.id = `peek`;
        let r = i.dataset.hand !== void 0,
          a = window.__app,
          o =
            r && a?.isMyTurn()
              ? `<button class="btn sub peekkeep">📌 ${a.keepId === i.dataset.id ? `残すのをやめる` : `次のターンに残す`}</button>`
              : ``;
        ((e.innerHTML = `<div class="peekin">${v(i.dataset.id, i.classList.contains(`locked`) ? { recipe: !1 } : {})}${o}<small>タップでとじる</small></div>`),
          e.querySelector(`.peekkeep`)?.addEventListener(`click`, (e) => {
            (e.stopPropagation(), n(), a?.toggleKeep(i.dataset.id));
          }),
          e.addEventListener(`click`, (e) => {
            (e.stopPropagation(), n());
          }),
          document.body.appendChild(e));
      }, 450)));
  });
  let r = () => {
    e !== null && (clearTimeout(e), (e = null));
  };
  (document.addEventListener(`pointerup`, r),
    document.addEventListener(`pointercancel`, r),
    document.addEventListener(`pointermove`, (t) => {
      e !== null && Math.abs(t.movementX) + Math.abs(t.movementY) > 6 && r();
    }),
    document.addEventListener(
      `click`,
      (e) => {
        t && ((t = !1), e.stopPropagation(), e.preventDefault());
      },
      !0,
    ),
    document.addEventListener(`contextmenu`, (e) => {
      e.target.closest(`.card.mini, .card.peekable`) && e.preventDefault();
    }));
}
export { Bo as startPhysics };
