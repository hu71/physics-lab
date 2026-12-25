import __data_data_chemistry_js from "./data-chemistry-20261225151636.js";
import {
  f as e,
  i as t,
  supabase,
} from "./main-20261225151636.js";
import {
  anonClient,
  clientId,
} from "./net-20261225151636.js";
var a = [
    {
      id: `2026-12-11-v2`,
      date: `2026-12-11`,
      title: `新しいルールの試作版（無機）を公開しました`,
      html: `ケミストリー・ラボを、<b>自分で組んだデッキで戦う1対1のカードゲーム</b>に作り直しました。まずは<b>無機分野</b>だけです。<br>・相手の体力（20）を0にしたら勝ち。30ターンで終わったら、体力の多いほうの勝ち。<br>・手札を1ターンに1枚、<b>エネルギー置き場</b>に伏せると、次のターンから毎ターン1エネルギー。物質・器具・試薬・触媒はエネルギーを払って出します。<br>・実験台の材料と器具のしるし（🔥加熱・⚡電気・⬆高圧）がそろうと、<b>合成の束</b>から上の段の合成物を出せます（最大3段）。合成と攻撃はエネルギーなし。<br>・<b>デッキを作る</b>で、おすすめデッキを写して自由に組めます。すべての反応を、カードを矢印でつないだ図で見られます。<br>・<b>オンライン対戦</b>：部屋を作ると4けたの合言葉が出ます。2人そろったら部屋を作った人が始めます（先手はランダム）。<br>・カードは、タップか長押しで説明が見られます。<br>CPU戦・リプレイ・実績は、新しいルールではまだありません。遊んだ感想を聞かせてください。`,
    },
  ],
  o = null,
  s = null,
  c = !0;
function l(e) {
  c = e;
}
function u() {
  if (!o)
    try {
      ((o = new AudioContext()), (s = o.createGain()), (s.gain.value = 0.7), s.connect(o.destination));
    } catch {
      return null;
    }
  return (o.state === `suspended` && o.resume(), o);
}
var d = (e) => 440 * 2 ** ((e - 69) / 12);
function f(e, t = {}) {
  let n = u();
  if (!n || !s) return;
  let r = n.currentTime + (t.delay ?? 0),
    i = t.dur ?? 0.3,
    a = n.createOscillator(),
    o = n.createGain();
  ((a.type = t.type ?? `sine`),
    a.frequency.setValueAtTime(e, r),
    t.to && a.frequency.exponentialRampToValueAtTime(t.to, r + i),
    o.gain.setValueAtTime(1e-4, r),
    o.gain.exponentialRampToValueAtTime(t.vol ?? 0.1, r + (t.attack ?? 0.01)),
    o.gain.exponentialRampToValueAtTime(1e-4, r + i),
    a.connect(o).connect(s),
    a.start(r),
    a.stop(r + i + 0.05));
}
function p(e, t = {}) {
  let n = u();
  if (!n || !s) return;
  let r = n.currentTime + (t.delay ?? 0),
    i = n.createBuffer(1, Math.ceil(n.sampleRate * e), n.sampleRate),
    a = i.getChannelData(0);
  for (let e = 0; e < a.length; e++) a[e] = Math.random() * 2 - 1;
  let o = n.createBufferSource();
  o.buffer = i;
  let c = n.createBiquadFilter();
  ((c.type = t.type ?? `bandpass`),
    c.frequency.setValueAtTime(t.freq ?? 1e3, r),
    (c.Q.value = t.q ?? 1),
    t.to && c.frequency.exponentialRampToValueAtTime(t.to, r + e));
  let l = n.createGain();
  (l.gain.setValueAtTime(t.vol ?? 0.1, r),
    l.gain.exponentialRampToValueAtTime(1e-4, r + e),
    o.connect(c).connect(l).connect(s),
    o.start(r));
}
function m(e, t = 0) {
  for (let n = 0; n < e; n++) {
    let e = 300 + Math.random() * 500;
    f(e, {
      to: e * 2.4,
      dur: 0.07 + Math.random() * 0.05,
      vol: 0.06,
      delay: t + n * 0.07 + Math.random() * 0.04,
    });
  }
}
function h(e) {
  if (c)
    switch (e) {
      case `tap`:
        f(d(88), { dur: 0.06, vol: 0.04, type: `triangle` });
        break;
      case `play`:
        (p(0.06, { type: `highpass`, freq: 3e3, vol: 0.06 }),
          f(d(79), { dur: 0.25, vol: 0.06, type: `triangle`, delay: 0.02 }));
        break;
      case `place`:
        (f(d(64), { dur: 0.12, vol: 0.09, type: `triangle` }),
          p(0.05, { type: `highpass`, freq: 5e3, vol: 0.04 }));
        break;
      case `glass`:
        [91, 96].forEach((e, t) => f(d(e), { dur: 0.5, vol: 0.05, delay: t * 0.05 }));
        break;
      case `buy`:
        [88, 95].forEach((e, t) => f(d(e), { dur: 0.5, vol: 0.05, delay: t * 0.07 }));
        break;
      case `pick`:
        (f(d(84), { dur: 0.1, vol: 0.06, type: `triangle` }), m(1, 0.03));
        break;
      case `synth`:
        (m(9),
          p(0.9, { freq: 600, to: 2400, vol: 0.04, delay: 0.1 }),
          [72, 76, 79, 84].forEach((e, t) =>
            f(d(e), { dur: 0.7, vol: 0.06, delay: 0.75 + t * 0.07, type: `triangle` }),
          ));
        break;
      case `goal`:
        (m(6),
          [60, 64, 67, 72, 76, 79, 84].forEach((e, t) =>
            f(d(e), { dur: 1.3, vol: 0.07, delay: 0.3 + t * 0.07, type: `triangle` }),
          ),
          [96, 100, 103].forEach((e, t) => f(d(e), { dur: 2, vol: 0.03, delay: 0.9 + t * 0.04 })));
        break;
      case `cat`:
        [100, 103, 108].forEach((e, t) => f(d(e), { dur: 0.35, vol: 0.035, delay: t * 0.05 }));
        break;
      case `attack`:
        (p(0.18, { freq: 400, to: 2600, vol: 0.12, q: 1.2 }),
          f(140, { to: 70, dur: 0.18, vol: 0.2, delay: 0.15 }));
        break;
      case `poison`:
        (p(0.6, { type: `lowpass`, freq: 900, to: 200, vol: 0.08 }), m(4, 0.05));
        break;
      case `explode`:
        (f(90, { to: 40, dur: 0.5, vol: 0.3 }),
          p(0.6, { type: `lowpass`, freq: 3e3, to: 120, vol: 0.25, q: 0.5 }));
        break;
      case `break`:
        f(110, { to: 60, dur: 0.25, vol: 0.2 });
        for (let e = 0; e < 7; e++)
          f(d(96 + Math.floor(Math.random() * 12)), { dur: 0.12, vol: 0.05, delay: 0.03 + e * 0.035 });
        p(0.3, { type: `highpass`, freq: 4e3, vol: 0.08 });
        break;
      case `hot`:
        p(0.5, { type: `bandpass`, freq: 700, to: 1800, vol: 0.08, q: 0.7 });
        break;
      case `cold`:
        ([96, 91].forEach((e, t) => f(d(e), { dur: 0.4, vol: 0.04, delay: t * 0.08 })),
          p(0.3, { type: `highpass`, freq: 6e3, vol: 0.03 }));
        break;
      case `pts`:
        [84, 91].forEach((e, t) => f(d(e), { dur: 0.8, vol: 0.08, delay: t * 0.09, type: `triangle` }));
        break;
      case `turn`:
        [72, 79].forEach((e, t) => f(d(e), { dur: 0.4, vol: 0.06, delay: t * 0.09, type: `triangle` }));
        break;
      case `myturn`:
        (f(180, { to: 90, dur: 0.15, vol: 0.15 }),
          [76, 81, 84, 88].forEach((e, t) => f(d(e), { dur: 0.8, vol: 0.06, delay: 0.05 + t * 0.08 })));
        break;
      case `win`:
        [67, 72, 76, 79, 84].forEach((e, t) =>
          f(d(e), { dur: 1.3, vol: 0.09, delay: t * 0.11, type: `triangle` }),
        );
        break;
      case `lose`:
        [64, 60, 57].forEach((e, t) => f(d(e), { dur: 1, vol: 0.07, delay: t * 0.18, type: `triangle` }));
    }
}
var g = !(typeof matchMedia < `u` && matchMedia(`(prefers-reduced-motion: reduce)`).matches);
function ee(e) {
  g = e;
}
var te = (e) => new Promise((t) => setTimeout(t, e));
function _(e, t, n, r = ``) {
  let i = document.createElement(`div`);
  return (
    (i.className = e),
    (i.style.left = `${t}px`),
    (i.style.top = `${n}px`),
    (i.innerHTML = r),
    document.body.appendChild(i),
    i
  );
}
var ne = (e) => [e.left + e.width / 2, e.top + e.height / 2];
function re(e, t = `#5ff2c8`, n = 1) {
  if (!g) return;
  let [r, i] = ne(e),
    a = _(`cf-ring`, r, i);
  (a.style.setProperty(`--c`, t),
    (a.animate(
      [
        { transform: `translate(-50%,-50%) scale(.2)`, opacity: 1 },
        { transform: `translate(-50%,-50%) scale(${2.4 * n})`, opacity: 0 },
      ],
      { duration: 520, easing: `ease-out` },
    ).onfinish = () => a.remove()));
}
function ie(e, t, n = `#ff5a5a`) {
  let [r, i] = ne(e),
    a = _(`cf-num`, r, i, t);
  ((a.style.color = n),
    (a.animate(
      [
        { transform: `translate(-50%,-50%) scale(.4)`, opacity: 0 },
        { transform: `translate(-50%,-90%) scale(1.25)`, opacity: 1, offset: 0.25 },
        { transform: `translate(-50%,-160%) scale(1)`, opacity: 0 },
      ],
      { duration: 1100, easing: `ease-out` },
    ).onfinish = () => a.remove()));
}
function ae(e) {
  if (!g) return;
  let [t, n] = ne(e);
  for (let e = 0; e < 16; e++) {
    let r = _(`cf-glass`, t, n),
      i = (Math.PI * 2 * e) / 16 + Math.random() * 0.4,
      a = 50 + Math.random() * 60;
    ((r.style.width = `${6 + Math.random() * 10}px`),
      (r.style.height = `${8 + Math.random() * 12}px`),
      (r.animate(
        [
          { transform: `translate(-50%,-50%) rotate(0)`, opacity: 1 },
          {
            transform: `translate(calc(-50% + ${Math.cos(i) * a}px), calc(-50% + ${Math.sin(i) * a + 40}px)) rotate(${Math.random() * 600}deg)`,
            opacity: 0,
          },
        ],
        { duration: 800, easing: `cubic-bezier(.2,.7,.3,1)` },
      ).onfinish = () => r.remove()));
  }
}
function oe(e, t = 14, n = [`#5ff2c8`, `#b8fff0`, `#9fd3ff`, `#fff4c2`]) {
  if (!g) return;
  let [r, i] = ne(e);
  for (let e = 0; e < t; e++) {
    let t = _(`cf-spark`, r, i);
    t.style.background = n[e % n.length];
    let a = Math.random() * Math.PI * 2,
      o = 30 + Math.random() * 70;
    t.animate(
      [
        { transform: `translate(-50%,-50%)`, opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(a) * o}px), calc(-50% + ${Math.sin(a) * o}px)) scale(.3)`,
          opacity: 0,
        },
      ],
      { duration: 600 + Math.random() * 300, easing: `ease-out` },
    ).onfinish = () => t.remove();
  }
}
function se(e = 450, t = `#fff`) {
  if (!g) return;
  let n = _(`cf-flash`, 0, 0);
  ((n.style.background = t),
    (n.animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: e }).onfinish = () => n.remove()));
}
function ce(e = `#5ff2c8`) {
  if (!g) return;
  let t = _(`cf-wave`, innerWidth / 2, innerHeight / 2);
  ((t.style.borderColor = e),
    (t.animate(
      [
        { transform: `translate(-50%,-50%) scale(.1)`, opacity: 1 },
        { transform: `translate(-50%,-50%) scale(5)`, opacity: 0 },
      ],
      { duration: 900, easing: `ease-out` },
    ).onfinish = () => t.remove()));
}
function le(e = 80) {
  if (!g) return;
  let t = [`#5ff2c8`, `#3b82f6`, `#ef4444`, `#facc15`, `#a855f7`, `#f59e0b`];
  for (let n = 0; n < e; n++) {
    let e = _(`cf-confetti`, Math.random() * innerWidth, -20);
    ((e.style.background = t[n % t.length]),
      (e.animate(
        [
          { transform: `translateY(0) rotate(0)`, opacity: 1 },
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
      ).onfinish = () => e.remove()));
  }
}
async function ue(e = 6) {
  if (g)
    for (let t = 0; t < e; t++) {
      let e = new DOMRect(
        innerWidth * (0.15 + Math.random() * 0.7),
        innerHeight * (0.15 + Math.random() * 0.35),
        0,
        0,
      );
      (oe(e, 26, [`#ffd66b`, `#ff6a3d`, `#5ff2c8`, `#c084fc`, `#9fd3ff`]),
        re(e, `#ffd66b`, 1.3),
        await te(320));
    }
}
function v(e, t = !0, n = ``) {
  let r =
      document.getElementById(`cf-pops`) ??
      (() => {
        let e = document.createElement(`div`);
        return ((e.id = `cf-pops`), document.body.appendChild(e), e);
      })(),
    i = document.createElement(`div`);
  for (
    i.className = `cf-pop ${t ? `good` : `bad`}`,
      i.innerHTML = `${n ? `<small>${n}</small>` : ``}<b>${e}</b>`,
      r.appendChild(i);
    r.children.length > 3;
  )
    r.firstElementChild?.remove();
  (setTimeout(() => i.classList.add(`out`), 2300), setTimeout(() => i.remove(), 2700));
}
function de(e, t, n) {
  return new Promise((r) => {
    let i = document.createElement(`div`);
    ((i.className = `cf-over ${e}${g ? `` : ` still`}`), (i.innerHTML = t), document.body.appendChild(i));
    let a = !1,
      o = () => {
        a ||
          ((a = !0),
          i.classList.add(`out`),
          setTimeout(() => {
            (i.remove(), r());
          }, 250));
      };
    (i.addEventListener(`click`, o), setTimeout(o, n));
  });
}
var fe = [
    { v: `a`, label: `白い実験室` },
    { v: `b`, label: `夜の実験室` },
    { v: `c`, label: `周期表` },
  ],
  pe = `chem-settings`,
  me = () => typeof matchMedia < `u` && matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function he() {
  let e = { bg: `b`, sound: !0, motion: !me() };
  try {
    let t = JSON.parse(localStorage.getItem(pe) ?? `null`);
    if (t) return { ...e, ...t };
  } catch {}
  return e;
}
function ge(e) {
  try {
    localStorage.setItem(pe, JSON.stringify(e));
  } catch {}
  _e(e);
}
function _e(e = he()) {
  let t = document.body;
  (t.classList.remove(`ch-bg-a`, `ch-bg-b`, `ch-bg-c`),
    t.classList.add(`ch-bg-${e.bg}`),
    t.style.setProperty(`--ch-bg-a`, `url("./chem-bg/lab-white.svg")`),
    t.style.setProperty(`--ch-bg-c`, `url("./chem-bg/periodic.svg")`),
    l(e.sound),
    ee(e.motion));
}
var y = {
  version: `v2-inorg-draft1`,
  rules: {
    hp: 20,
    deck: 30,
    synth: 10,
    hand1: 6,
    hand2: 7,
    handMax: 8,
    benchUnits: 5,
    benchTools: 3,
    drawCost: 2,
    turnLimit: 30,
    synthPerTurn: 1,
  },
  arch: {
    S: `硫黄・硫酸（【酸】で削る）`,
    N: `窒素・硝酸（合成をつないで引く）`,
    Cl: `塩素・電気分解（相手を弱らせる）`,
    Fe: `鉄・金属（【守り】と体力で押す）`,
    "*": `どの型でも使える`,
  },
  cards: [
    {
      name: `酸素`,
      kind: `sub`,
      cost: 0,
      atk: 0,
      hp: 2,
      tags: [`気体`],
      arch: `*`,
      fx: [],
      limit: 3,
      note: `多くの合成の材料`,
      token: !1,
      id: `X001`,
      text: ``,
    },
    {
      name: `水`,
      kind: `sub`,
      cost: 0,
      atk: 0,
      hp: 2,
      tags: [],
      arch: `*`,
      fx: [],
      limit: 3,
      note: `多くの合成の材料`,
      token: !1,
      id: `X002`,
      text: ``,
    },
    {
      name: `水素`,
      kind: `sub`,
      cost: 1,
      atk: 1,
      hp: 2,
      tags: [`気体`],
      arch: `*`,
      fx: [{ on: `static`, do: [[`haste`]] }],
      limit: 3,
      note: ``,
      token: !1,
      id: `X003`,
      text: `【速い】`,
    },
    {
      name: `窒素`,
      kind: `sub`,
      cost: 1,
      atk: 0,
      hp: 3,
      tags: [`気体`],
      arch: `N`,
      fx: [{ on: `play`, do: [[`search`, `水素`]] }],
      limit: 3,
      note: ``,
      token: !1,
      id: `X004`,
      text: `出たとき：山札から「水素」1枚を手札に加える。`,
    },
    {
      name: `硫黄`,
      kind: `sub`,
      cost: 1,
      atk: 1,
      hp: 3,
      tags: [],
      arch: `S`,
      fx: [],
      limit: 3,
      note: ``,
      token: !1,
      id: `X005`,
      text: ``,
    },
    {
      name: `黄鉄鉱`,
      kind: `sub`,
      cost: 2,
      atk: 1,
      hp: 3,
      tags: [],
      arch: `S`,
      fx: [{ on: `play`, do: [[`search`, `硫黄`]] }],
      limit: 3,
      note: `FeS2。焼くと二酸化硫黄になる`,
      token: !1,
      id: `X006`,
      text: `出たとき：山札から「硫黄」1枚を手札に加える。`,
    },
    {
      name: `二酸化硫黄`,
      kind: `sub`,
      cost: 2,
      atk: 3,
      hp: 3,
      tags: [`気体`, `酸`],
      arch: `S`,
      fx: [{ on: `play`, do: [[`dmg`, 1, `ut`]] }],
      limit: 3,
      note: ``,
      token: !1,
      id: `X007`,
      text: `出たとき：相手の物質か器具1枚に1ダメージ。`,
    },
    {
      name: `塩化ナトリウム`,
      kind: `sub`,
      cost: 1,
      atk: 0,
      hp: 3,
      tags: [],
      arch: `Cl`,
      fx: [{ on: `play`, do: [[`search`, `水`]] }],
      limit: 3,
      note: ``,
      token: !1,
      id: `X008`,
      text: `出たとき：山札から「水」1枚を手札に加える。`,
    },
    {
      name: `塩素`,
      kind: `sub`,
      cost: 2,
      atk: 1,
      hp: 3,
      tags: [`気体`, `塩素`],
      arch: `Cl`,
      fx: [{ on: `play`, do: [[`weak`, 1, `u`]] }],
      limit: 3,
      note: `塩化水素と二酸化マンガンから作る（実験室）`,
      token: !1,
      id: `X009`,
      text: `出たとき：相手の物質1枚の攻撃力−1。`,
    },
    {
      name: `塩化水素`,
      kind: `sub`,
      cost: 2,
      atk: 2,
      hp: 4,
      tags: [`気体`, `酸`],
      arch: `Cl`,
      fx: [],
      limit: 3,
      note: ``,
      token: !1,
      id: `X010`,
      text: ``,
    },
    {
      name: `石灰石`,
      kind: `sub`,
      cost: 1,
      atk: 0,
      hp: 4,
      tags: [],
      arch: `Cl`,
      fx: [],
      limit: 3,
      note: ``,
      token: !1,
      id: `X011`,
      text: ``,
    },
    {
      name: `鉄`,
      kind: `sub`,
      cost: 2,
      atk: 1,
      hp: 5,
      tags: [`金属`],
      arch: `Fe`,
      fx: [],
      limit: 3,
      note: ``,
      token: !1,
      id: `X012`,
      text: ``,
    },
    {
      name: `鉄鉱石`,
      kind: `sub`,
      cost: 1,
      atk: 0,
      hp: 4,
      tags: [],
      arch: `Fe`,
      fx: [],
      limit: 3,
      note: ``,
      token: !1,
      id: `X013`,
      text: ``,
    },
    {
      name: `コークス`,
      kind: `sub`,
      cost: 1,
      atk: 0,
      hp: 2,
      tags: [],
      arch: `Fe`,
      fx: [{ on: `play`, do: [[`search`, `酸素`]] }],
      limit: 3,
      note: ``,
      token: !1,
      id: `X014`,
      text: `出たとき：山札から「酸素」1枚を手札に加える。`,
    },
    {
      name: `亜鉛`,
      kind: `sub`,
      cost: 1,
      atk: 1,
      hp: 3,
      tags: [`金属`],
      arch: `Fe`,
      fx: [],
      limit: 3,
      note: ``,
      token: !1,
      id: `X015`,
      text: ``,
    },
    {
      name: `アルミニウム`,
      kind: `sub`,
      cost: 3,
      atk: 2,
      hp: 4,
      tags: [`金属`],
      arch: `Fe`,
      fx: [{ on: `play`, do: [[`heal`, 99, `ownMetal`]] }],
      limit: 2,
      note: ``,
      token: !1,
      id: `X016`,
      text: `出たとき：自分の【金属】1枚の受けたダメージをすべてなおす。`,
    },
    {
      name: `炭酸水素ナトリウム`,
      kind: `sub`,
      cost: 1,
      atk: 0,
      hp: 3,
      tags: [],
      arch: `*`,
      fx: [{ on: `play`, do: [[`hpP`, 3]] }],
      limit: 3,
      note: `重曹`,
      token: !1,
      id: `X017`,
      text: `出たとき：自分の体力+3。`,
    },
    {
      name: `二酸化炭素`,
      kind: `sub`,
      cost: 0,
      atk: 0,
      hp: 2,
      tags: [`気体`],
      arch: `*`,
      fx: [],
      limit: 3,
      note: `副生成物としてだけ手に入る（山札には入れない）`,
      token: !0,
      id: `X018`,
      text: ``,
    },
    {
      name: `ガスバーナー`,
      kind: `tool`,
      cost: 2,
      hp: 3,
      mark: `加熱`,
      fx: [{ on: `turn`, do: [[`dmg`, 1, `u`]] }],
      arch: `S`,
      limit: 2,
      note: ``,
      id: `X019`,
      text: `【毎ターン】相手の物質1枚に1ダメージ。`,
    },
    {
      name: `溶鉱炉`,
      kind: `tool`,
      cost: 3,
      hp: 5,
      mark: `加熱`,
      fx: [{ on: `turn`, do: [[`heal`, 2, `ownMetal`]] }],
      arch: `Fe`,
      limit: 2,
      note: ``,
      id: `X020`,
      text: `【毎ターン】自分の【金属】1枚の受けたダメージを2なおす。`,
    },
    {
      name: `電気分解装置`,
      kind: `tool`,
      cost: 3,
      hp: 4,
      mark: `電気`,
      fx: [{ on: `turn`, do: [[`weak`, 1, `u`]] }],
      arch: `Cl`,
      limit: 2,
      note: ``,
      id: `X021`,
      text: `【毎ターン】相手の物質1枚の攻撃力−1。`,
    },
    {
      name: `マンガン乾電池`,
      kind: `tool`,
      cost: 2,
      hp: 2,
      mark: `電気`,
      fx: [{ on: `turn`, do: [[`energy`, 1]] }],
      arch: `*`,
      limit: 2,
      note: ``,
      id: `X022`,
      text: `【毎ターン】このターンのエネルギー+1。`,
    },
    {
      name: `高圧反応器（オートクレーブ）`,
      kind: `tool`,
      cost: 2,
      hp: 4,
      mark: `高圧`,
      fx: [{ on: `turn`, do: [[`atkTmp`, 1]] }],
      arch: `N`,
      limit: 2,
      note: ``,
      id: `X023`,
      text: `【毎ターン】自分の物質1枚の攻撃力+1（このターン）。`,
    },
    {
      name: `デシケーター`,
      kind: `tool`,
      cost: 2,
      hp: 3,
      mark: null,
      fx: [{ on: `turn`, do: [[`heal`, 99, `own`]] }],
      arch: `*`,
      limit: 2,
      note: ``,
      id: `X024`,
      text: `【毎ターン】自分の物質1枚の受けたダメージをすべてなおす。`,
    },
    {
      name: `ドラフトチャンバー`,
      kind: `tool`,
      cost: 3,
      hp: 4,
      mark: null,
      fx: [{ on: `static`, do: [[`dmgReduce`, 1]] }],
      arch: `*`,
      limit: 2,
      note: ``,
      id: `X025`,
      text: `自分の物質が受ける攻撃のダメージ−1。`,
    },
    {
      name: `分液ろうと`,
      kind: `tool`,
      cost: 1,
      hp: 2,
      mark: null,
      fx: [{ on: `turn`, do: [[`filter`]] }],
      arch: `*`,
      limit: 2,
      note: ``,
      id: `X026`,
      text: `【毎ターン】手札を1枚捨て札にして、カードを1枚引いてよい。`,
    },
    {
      name: `酸化`,
      kind: `rea`,
      cost: 1,
      fx: [{ on: `play`, do: [[`dmg`, 2, `ut`]] }],
      arch: `*`,
      limit: 3,
      note: ``,
      id: `X027`,
      text: `相手の物質か器具1枚に2ダメージ。`,
    },
    {
      name: `還元`,
      kind: `rea`,
      cost: 1,
      fx: [
        {
          on: `play`,
          do: [
            [`heal`, 99, `own`],
            [`draw`, 1],
          ],
        },
      ],
      arch: `*`,
      limit: 2,
      note: ``,
      id: `X028`,
      text: `自分の物質1枚の受けたダメージをすべてなおす。カードを1枚引く。`,
    },
    {
      name: `沈殿の生成`,
      kind: `rea`,
      cost: 2,
      fx: [{ on: `play`, do: [[`draw`, 2]] }],
      arch: `*`,
      limit: 2,
      note: ``,
      id: `X029`,
      text: `カードを2枚引く。`,
    },
    {
      name: `実験ノート`,
      kind: `rea`,
      cost: 1,
      fx: [{ on: `play`, do: [[`filter`], [`filter`]] }],
      arch: `*`,
      limit: 2,
      note: `手札を1枚捨てて1枚引く、を2回まで`,
      id: `X030`,
      text: `手札を1枚捨て札にして、カードを1枚引いてよい。手札を1枚捨て札にして、カードを1枚引いてよい。`,
    },
    {
      name: `不動態化`,
      kind: `rea`,
      cost: 1,
      fx: [{ on: `play`, do: [[`buffHp`, 2, 4, `金属`]] }],
      arch: `Fe`,
      limit: 2,
      note: ``,
      id: `X031`,
      text: `自分の物質1枚の体力+2（【金属】なら+4）。`,
    },
    {
      name: `テルミット反応`,
      kind: `rea`,
      cost: 3,
      fx: [{ on: `play`, do: [[`dmgMetal`, 3, 4]] }],
      arch: `Fe`,
      limit: 2,
      note: ``,
      id: `X032`,
      text: `相手の物質1枚に3ダメージ（自分の実験台に【金属】があれば4）。`,
    },
    {
      name: `中和`,
      kind: `rea`,
      cost: 2,
      fx: [{ on: `play`, do: [[`neutral`, 2, 5]] }],
      arch: `*`,
      limit: 2,
      note: ``,
      id: `X033`,
      text: `相手の物質1枚に2ダメージ（【酸】の物質なら5）。`,
    },
    {
      name: `酸性雨`,
      kind: `rea`,
      cost: 2,
      fx: [
        {
          on: `play`,
          do: [
            [`dmg`, 1, `U`],
            [`ifTagP`, `酸`, 3],
          ],
        },
      ],
      arch: `S`,
      limit: 2,
      note: ``,
      id: `X034`,
      text: `相手の物質すべてに1ダメージ。自分の実験台に【酸】があれば、相手の体力に3ダメージ。`,
    },
    {
      name: `王水で溶かす`,
      kind: `rea`,
      cost: 4,
      fx: [{ on: `play`, do: [[`killHp`, 5, `ut`]] }],
      arch: `*`,
      limit: 1,
      note: ``,
      id: `X035`,
      text: `相手の物質か器具1枚で、残りの体力が5以下のものを倒す。`,
    },
    {
      name: `白金・ロジウム網`,
      kind: `cat`,
      cost: 1,
      fx: [{ on: `synth`, do: [[`extraSynth`]] }],
      arch: `*`,
      limit: 2,
      note: `このターン、もう1回合成できる`,
      id: `X036`,
      text: `合成のとき：このターン、もう1回合成できる。`,
    },
    {
      name: `酸化バナジウム(V)`,
      kind: `cat`,
      cost: 1,
      fx: [{ on: `synth`, do: [[`markAny`]] }],
      arch: `*`,
      limit: 2,
      note: `このターンの合成で、器具のしるしを1つ満たしたことにする`,
      id: `X037`,
      text: `合成のとき：このターンの合成で、器具のしるしを1つ満たしたことにする。`,
    },
    {
      name: `塩化銅(II)`,
      kind: `cat`,
      cost: 2,
      fx: [{ on: `synth`, do: [[`lessMat`]] }],
      arch: `*`,
      limit: 1,
      note: `このターンの合成で、材料を1つ少なくしてよい`,
      id: `X038`,
      text: `合成のとき：このターンの合成で、材料を1つ少なくしてよい。`,
    },
    {
      name: `鉄触媒`,
      kind: `cat`,
      cost: 0,
      fx: [{ on: `synth`, do: [[`hasteProd`]] }],
      arch: `*`,
      limit: 2,
      note: `このターンに合成した合成物は、このターンから攻撃できる`,
      id: `X039`,
      text: `合成のとき：このターンに合成した合成物は、このターンから攻撃できる。`,
    },
    {
      name: `ゼオライト`,
      kind: `cat`,
      cost: 1,
      fx: [{ on: `synth`, do: [[`drawAfter`, 2]] }],
      arch: `*`,
      limit: 2,
      note: `合成したあと、カードを2枚引く`,
      id: `X040`,
      text: `合成のとき：合成したあと、カードを2枚引く。`,
    },
    {
      name: `三酸化硫黄`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`二酸化硫黄`, `酸素`], mark: `加熱` }],
      atk: 6,
      hp: 7,
      tags: [`気体`, `酸`],
      arch: `S`,
      fx: [{ on: `play`, do: [[`dmg`, 2, `ut`]] }],
      bp: null,
      limit: 2,
      note: `接触法（酸化バナジウム触媒）`,
      id: `X041`,
      text: `出たとき：相手の物質か器具1枚に2ダメージ。`,
    },
    {
      name: `硫化水素`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`硫黄`, `水素`], mark: null }],
      atk: 4,
      hp: 6,
      tags: [`気体`, `酸`],
      arch: `S`,
      fx: [{ on: `play`, do: [[`dmg`, 1, `U`]] }],
      bp: null,
      limit: 2,
      note: `腐った卵のにおいの有毒な気体`,
      id: `X042`,
      text: `出たとき：相手の物質すべてに1ダメージ。`,
    },
    {
      name: `硫酸`,
      kind: `prod`,
      stage: 2,
      recipes: [{ mats: [`三酸化硫黄`, `水`], mark: null }],
      atk: 7,
      hp: 9,
      tags: [`酸`],
      arch: `S`,
      fx: [{ on: `turn`, do: [[`dmg`, 1, `P`]] }],
      bp: null,
      limit: 2,
      note: ``,
      id: `X043`,
      text: `【毎ターン】相手の体力に1ダメージ。`,
    },
    {
      name: `発煙硫酸`,
      kind: `prod`,
      stage: 3,
      recipes: [{ mats: [`硫酸`, `二酸化硫黄`], mark: `加熱` }],
      atk: 9,
      hp: 11,
      tags: [`酸`],
      arch: `S`,
      fx: [{ on: `play`, do: [[`dmg`, 2, `U`]] }],
      bp: null,
      limit: 1,
      note: `濃硫酸に三酸化硫黄をとかしたもの（二酸化硫黄から三酸化硫黄を作る所を簡略化）`,
      id: `X044`,
      text: `出たとき：相手の物質すべてに2ダメージ。`,
    },
    {
      name: `硫酸アンモニウム`,
      kind: `prod`,
      stage: 3,
      recipes: [{ mats: [`硫酸`, `アンモニア`], mark: null }],
      atk: 5,
      hp: 10,
      tags: [],
      arch: `*`,
      fx: [
        {
          on: `turn`,
          do: [
            [`hpP`, 2],
            [`heal`, 1, `ownAll`],
          ],
        },
      ],
      bp: null,
      limit: 1,
      note: `硫安。肥料`,
      id: `X045`,
      text: `【毎ターン】自分の体力+2。自分の物質すべての受けたダメージを1なおす。`,
    },
    {
      name: `アンモニア`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`窒素`, `水素`], mark: `高圧` }],
      atk: 3,
      hp: 7,
      tags: [`気体`],
      arch: `N`,
      fx: [
        { on: `play`, do: [[`draw`, 1]] },
        { on: `consumed`, do: [[`draw`, 1]] },
      ],
      bp: null,
      limit: 2,
      note: `ハーバー・ボッシュ法（鉄触媒・高圧）`,
      id: `X046`,
      text: `出たとき：カードを1枚引く。材料になったとき：カードを1枚引く。`,
    },
    {
      name: `一酸化窒素`,
      kind: `prod`,
      stage: 1,
      recipes: [
        { mats: [`窒素`, `酸素`], mark: `電気` },
        { mats: [`アンモニア`, `酸素`], mark: null },
      ],
      atk: 3,
      hp: 5,
      tags: [`気体`],
      arch: `N`,
      fx: [
        { on: `static`, do: [[`haste`]] },
        { on: `consumed`, do: [[`draw`, 1]] },
      ],
      bp: null,
      limit: 2,
      note: `放電で作る／オストワルト法①（白金触媒）`,
      id: `X047`,
      text: `【速い】材料になったとき：カードを1枚引く。`,
    },
    {
      name: `二酸化窒素`,
      kind: `prod`,
      stage: 2,
      recipes: [{ mats: [`一酸化窒素`, `酸素`], mark: null }],
      atk: 5,
      hp: 6,
      tags: [`気体`, `酸`],
      arch: `N`,
      fx: [
        { on: `static`, do: [[`haste`]] },
        { on: `play`, do: [[`draw`, 1]] },
        { on: `consumed`, do: [[`draw`, 1]] },
      ],
      bp: null,
      limit: 2,
      note: ``,
      id: `X048`,
      text: `【速い】出たとき：カードを1枚引く。材料になったとき：カードを1枚引く。`,
    },
    {
      name: `硝酸`,
      kind: `prod`,
      stage: 3,
      recipes: [{ mats: [`二酸化窒素`, `水`], mark: null }],
      atk: 7,
      hp: 8,
      tags: [`酸`],
      arch: `N`,
      fx: [
        { on: `static`, do: [[`haste`]] },
        { on: `play`, do: [[`dmg`, 3, `ut`]] },
      ],
      bp: null,
      limit: 1,
      note: `オストワルト法③`,
      id: `X049`,
      text: `【速い】出たとき：相手の物質か器具1枚に3ダメージ。`,
    },
    {
      name: `塩化アンモニウム`,
      kind: `prod`,
      stage: 2,
      recipes: [{ mats: [`アンモニア`, `塩化水素`], mark: null }],
      atk: 3,
      hp: 9,
      tags: [],
      arch: `*`,
      fx: [
        { on: `static`, do: [[`guard`]] },
        { on: `play`, do: [[`hpP`, 3]] },
      ],
      bp: null,
      limit: 2,
      note: ``,
      id: `X050`,
      text: `【守り】出たとき：自分の体力+3。`,
    },
    {
      name: `水酸化ナトリウム`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`塩化ナトリウム`, `水`], mark: `電気` }],
      atk: 3,
      hp: 6,
      tags: [`塩基`],
      arch: `Cl`,
      fx: [{ on: `play`, do: [[`dmg`, 2, `acid`]] }],
      bp: `水素`,
      limit: 2,
      note: `食塩水の電気分解（塩素も出る）`,
      id: `X051`,
      text: `出たとき：相手の【酸】の物質1枚に2ダメージ。`,
    },
    {
      name: `酸化カルシウム`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`石灰石`], mark: `加熱` }],
      atk: 2,
      hp: 5,
      tags: [`塩基`],
      arch: `Cl`,
      fx: [{ on: `static`, do: [[`guard`]] }],
      bp: `二酸化炭素`,
      limit: 2,
      note: `生石灰`,
      id: `X052`,
      text: `【守り】`,
    },
    {
      name: `水酸化カルシウム`,
      kind: `prod`,
      stage: 2,
      recipes: [{ mats: [`酸化カルシウム`, `水`], mark: null }],
      atk: 4,
      hp: 8,
      tags: [`塩基`],
      arch: `Cl`,
      fx: [{ on: `static`, do: [[`guard`]] }],
      bp: null,
      limit: 2,
      note: `消石灰`,
      id: `X053`,
      text: `【守り】`,
    },
    {
      name: `次亜塩素酸ナトリウム`,
      kind: `prod`,
      stage: 2,
      recipes: [{ mats: [`水酸化ナトリウム`, `塩素`], mark: null }],
      atk: 4,
      hp: 7,
      tags: [`塩素`],
      arch: `Cl`,
      fx: [{ on: `play`, do: [[`weak`, 1, `U`]] }],
      bp: null,
      limit: 2,
      note: `漂白剤`,
      id: `X054`,
      text: `出たとき：相手の物質すべての攻撃力−1。`,
    },
    {
      name: `さらし粉`,
      kind: `prod`,
      stage: 3,
      recipes: [{ mats: [`水酸化カルシウム`, `塩素`], mark: null }],
      atk: 5,
      hp: 9,
      tags: [`塩素`],
      arch: `Cl`,
      fx: [
        {
          on: `play`,
          do: [
            [`dmg`, 1, `U`],
            [`weak`, 1, `U`],
          ],
        },
      ],
      bp: `水`,
      limit: 1,
      note: ``,
      id: `X055`,
      text: `出たとき：相手の物質すべてに1ダメージ。相手の物質すべての攻撃力−1。`,
    },
    {
      name: `一酸化炭素`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`コークス`, `酸素`], mark: null }],
      atk: 4,
      hp: 3,
      tags: [`気体`],
      arch: `Fe`,
      fx: [
        { on: `static`, do: [[`haste`]] },
        { on: `play`, do: [[`dmg`, 1, `u`]] },
      ],
      bp: null,
      limit: 2,
      note: ``,
      id: `X056`,
      text: `【速い】出たとき：相手の物質1枚に1ダメージ。`,
    },
    {
      name: `還元鉄`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`鉄鉱石`, `水素`], mark: null }],
      atk: 3,
      hp: 6,
      tags: [`金属`],
      arch: `Fe`,
      fx: [],
      bp: `水`,
      limit: 2,
      note: `水素で直接還元する製鉄`,
      id: `X057`,
      text: ``,
    },
    {
      name: `硫化鉄(II)`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`硫黄`, `鉄`], mark: `加熱` }],
      atk: 3,
      hp: 7,
      tags: [`金属`],
      arch: `*`,
      fx: [{ on: `death`, do: [[`dmg`, 1, `U`]] }],
      bp: null,
      limit: 2,
      note: ``,
      id: `X058`,
      text: `倒れたとき：相手の物質すべてに1ダメージ。`,
    },
    {
      name: `塩化鉄(III)`,
      kind: `prod`,
      stage: 1,
      recipes: [{ mats: [`鉄鉱石`, `塩化水素`], mark: null }],
      atk: 3,
      hp: 5,
      tags: [`金属`, `塩素`],
      arch: `*`,
      fx: [{ on: `play`, do: [[`weak`, 1, `u`]] }],
      bp: `水`,
      limit: 2,
      note: ``,
      id: `X059`,
      text: `出たとき：相手の物質1枚の攻撃力−1。`,
    },
    {
      name: `銑鉄`,
      kind: `prod`,
      stage: 2,
      recipes: [{ mats: [`一酸化炭素`, `鉄鉱石`], mark: `加熱` }],
      atk: 4,
      hp: 8,
      tags: [`金属`],
      arch: `Fe`,
      fx: [{ on: `static`, do: [[`guard`]] }],
      bp: `二酸化炭素`,
      limit: 2,
      note: `溶鉱炉`,
      id: `X060`,
      text: `【守り】`,
    },
    {
      name: `鋼`,
      kind: `prod`,
      stage: 3,
      recipes: [
        { mats: [`銑鉄`, `酸素`], mark: `加熱` },
        { mats: [`還元鉄`, `還元鉄`], mark: `電気` },
      ],
      atk: 6,
      hp: 11,
      tags: [`金属`],
      arch: `Fe`,
      fx: [{ on: `static`, do: [[`guard`], [`auraHp`, 2, `金属`]] }],
      bp: null,
      limit: 1,
      note: `転炉／電気炉`,
      id: `X061`,
      text: `【守り】。自分のほかの【金属】の体力+2。`,
    },
  ],
  decks: {
    S: {
      name: `硫酸で削る`,
      main: {
        酸素: 3,
        水: 3,
        硫黄: 3,
        黄鉄鉱: 2,
        二酸化硫黄: 3,
        水素: 2,
        鉄: 1,
        炭酸水素ナトリウム: 1,
        ガスバーナー: 2,
        デシケーター: 1,
        酸化: 3,
        酸性雨: 2,
        中和: 1,
        "白金・ロジウム網": 1,
        "酸化バナジウム(V)": 2,
      },
      synth: [
        `三酸化硫黄`,
        `三酸化硫黄`,
        `硫化水素`,
        `硫化水素`,
        `硫酸`,
        `硫酸`,
        `発煙硫酸`,
        `硫化鉄(II)`,
        `硫化鉄(II)`,
      ],
    },
    N: {
      name: `硝酸までつなぐ`,
      main: {
        酸素: 3,
        水: 3,
        窒素: 3,
        水素: 3,
        塩化水素: 2,
        炭酸水素ナトリウム: 1,
        "高圧反応器（オートクレーブ）": 2,
        マンガン乾電池: 2,
        酸化: 3,
        沈殿の生成: 2,
        "白金・ロジウム網": 1,
        鉄触媒: 1,
        ゼオライト: 1,
        "酸化バナジウム(V)": 1,
        中和: 1,
        王水で溶かす: 1,
      },
      synth: [
        `アンモニア`,
        `アンモニア`,
        `一酸化窒素`,
        `一酸化窒素`,
        `二酸化窒素`,
        `二酸化窒素`,
        `硝酸`,
        `塩化アンモニウム`,
        `塩化アンモニウム`,
      ],
    },
    Cl: {
      name: `塩素で弱らせる`,
      main: {
        水: 3,
        酸素: 1,
        塩化ナトリウム: 3,
        塩化水素: 2,
        塩素: 3,
        石灰石: 3,
        水素: 1,
        電気分解装置: 2,
        ガスバーナー: 1,
        デシケーター: 1,
        酸化: 3,
        中和: 2,
        実験ノート: 1,
        "白金・ロジウム網": 1,
        "酸化バナジウム(V)": 2,
        王水で溶かす: 1,
      },
      synth: [
        `水酸化ナトリウム`,
        `水酸化ナトリウム`,
        `酸化カルシウム`,
        `酸化カルシウム`,
        `水酸化カルシウム`,
        `水酸化カルシウム`,
        `次亜塩素酸ナトリウム`,
        `次亜塩素酸ナトリウム`,
        `さらし粉`,
      ],
    },
    Fe: {
      name: `鋼で守り勝つ`,
      main: {
        酸素: 3,
        水素: 3,
        鉄鉱石: 3,
        コークス: 3,
        鉄: 2,
        亜鉛: 1,
        アルミニウム: 2,
        水: 1,
        溶鉱炉: 2,
        ドラフトチャンバー: 1,
        不動態化: 2,
        テルミット反応: 2,
        酸化: 2,
        "白金・ロジウム網": 1,
        "酸化バナジウム(V)": 2,
      },
      synth: [`一酸化炭素`, `一酸化炭素`, `還元鉄`, `還元鉄`, `銑鉄`, `銑鉄`, `鋼`],
    },
    Mix1: {
      name: `まぜ：酸と鉄`,
      main: {
        酸素: 3,
        水: 2,
        硫黄: 2,
        鉄: 2,
        鉄鉱石: 2,
        二酸化硫黄: 2,
        塩化水素: 2,
        水素: 2,
        コークス: 1,
        ガスバーナー: 2,
        デシケーター: 1,
        酸化: 3,
        テルミット反応: 1,
        中和: 1,
        "白金・ロジウム網": 1,
        "酸化バナジウム(V)": 2,
        ゼオライト: 1,
      },
      synth: [
        `三酸化硫黄`,
        `硫酸`,
        `硫化鉄(II)`,
        `硫化鉄(II)`,
        `塩化鉄(III)`,
        `塩化鉄(III)`,
        `一酸化炭素`,
        `銑鉄`,
        `還元鉄`,
        `発煙硫酸`,
      ],
    },
    Mix2: {
      name: `まぜ：アンモニアと塩素`,
      main: {
        酸素: 2,
        水: 3,
        窒素: 3,
        水素: 3,
        塩化水素: 2,
        塩素: 2,
        塩化ナトリウム: 2,
        石灰石: 1,
        "高圧反応器（オートクレーブ）": 2,
        電気分解装置: 1,
        酸化: 2,
        中和: 1,
        沈殿の生成: 1,
        "白金・ロジウム網": 2,
        "酸化バナジウム(V)": 2,
        還元: 1,
      },
      synth: [
        `アンモニア`,
        `アンモニア`,
        `塩化アンモニウム`,
        `塩化アンモニウム`,
        `一酸化窒素`,
        `二酸化窒素`,
        `水酸化ナトリウム`,
        `水酸化ナトリウム`,
        `次亜塩素酸ナトリウム`,
        `酸化カルシウム`,
      ],
    },
  },
};
y.version;
var b = y.rules,
  ve = y.arch,
  x = y.cards,
  ye = y.decks,
  be = new Map(),
  xe = new Map();
for (let e of x) (be.set(e.id, e), xe.set(e.name, e));
function S(e) {
  let t = be.get(e.endsWith(`*`) ? e.slice(0, -1) : e);
  if (!t) throw Error(`カードがない：` + e);
  return t;
}
function C(e) {
  let t = xe.get(e);
  if (!t) throw Error(`カードがない：` + e);
  return t;
}
var Se = (e) => e.endsWith(`*`);
function w(e, t) {
  return e.fx.some((e) => e.on === `static` && e.do.some((e) => e[0] === t));
}
function Ce(e, t) {
  for (let n of e.fx)
    if (n.on === `static`) {
      for (let e of n.do) if (e[0] === t) return e;
    }
}
var we = {
    二酸化炭素: `T008`,
    水: `T009`,
    塩化アンモニウム: `T010`,
    コーヒー豆: `T011`,
    ジクロロメタン: `T012`,
    デンプン: `T013`,
    マロン酸: `T014`,
    ヨウ化カリウム: `T015`,
    亜鉛: `T016`,
    塩素: `T017`,
    水酸化カルシウム: `T018`,
    水酸化ナトリウム: `T019`,
    油脂: `T020`,
    硝酸: `T021`,
    "硫酸銅(II)": `T022`,
    窒素: `T023`,
    臭素: `T024`,
    酢酸: `T025`,
    酸素: `T026`,
    鉄: `T027`,
    銅: `T028`,
    過酸化水素: `T029`,
    アンモニア: `T030`,
    ヨウ素: `T031`,
    一酸化窒素: `T032`,
    "塩化鉄(III)": `T033`,
    水素: `T034`,
    炭酸: `T035`,
    炭酸カルシウム: `T036`,
    酢酸ナトリウム: `T037`,
    アンモニア緩衝液: `T038`,
    コーヒー抽出液: `T039`,
    セッケン: `T040`,
    ヨウ素デンプン複合体: `T041`,
    ヨウ素酸カリウム: `T042`,
    二酸化窒素: `T043`,
    "水酸化鉄(III)コロイド": `T044`,
    炭酸水素カルシウム: `T045`,
    臭素酸ナトリウム: `T046`,
    超臨界二酸化炭素: `T047`,
    酢酸緩衝液: `T048`,
    カフェイン: `T049`,
    "セッケンのミセル（コロイド）": `T050`,
    四酸化二窒素: `T051`,
    塩化水素: `T052`,
    "BZ反応（振動反応）": `T053`,
    "ブリッグス・ラウシャー反応（振動反応）": `T054`,
    鉄触媒: `T068`,
    "マンガン(II)塩": `T069`,
    白金: `T070`,
    "セリウム(IV)塩": `T071`,
    ボーキサイト: `I011`,
    アルミ缶: `I012`,
    ケイ砂: `I014`,
    コークス: `I015`,
    二酸化マンガン: `I016`,
    塩化ナトリウム: `I018`,
    石灰石: `I021`,
    硫黄: `I022`,
    鉄鉱石: `I025`,
    黄血塩: `I026`,
    黄鉄鉱: `I027`,
    アルミニウム: `I028`,
    一酸化炭素: `I029`,
    二酸化硫黄: `I030`,
    炭酸水素ナトリウム: `I031`,
    硫化水素: `I032`,
    "硫化鉄(II)": `I033`,
    赤血塩: `I034`,
    還元鉄: `I035`,
    酸化アルミニウム: `I036`,
    ケイ素: `I037`,
    炭酸ナトリウム: `I041`,
    酸化カルシウム: `I042`,
    三酸化硫黄: `I043`,
    四塩化ケイ素: `I045`,
    "塩化鉄(II)": `I046`,
    銑鉄: `I049`,
    鋼: `I050`,
    さらし粉: `I051`,
    ソーダ石灰ガラス: `I052`,
    トリクロロシラン: `I053`,
    プルシアンブルー: `I054`,
    硫酸: `I056`,
    高純度ケイ素: `I057`,
    "酸化バナジウム(V)": `I069`,
    "塩化銅(II)": `I070`,
    白金・ロジウム網: `I071`,
    エチレン: `P008`,
    "p-キシレン": `P010`,
    アクリロニトリル: `P011`,
    アセトン: `P012`,
    イソプレン: `P013`,
    カーバイド: `P014`,
    カーボンブラック: `P015`,
    シクロヘキサノール: `P016`,
    スチレン: `P017`,
    フェノール: `P018`,
    ブタジエン: `P019`,
    プロペン: `P020`,
    ヘキサメチレンジアミン: `P021`,
    ヘキサメチレンテトラミン: `P022`,
    メタノール: `P023`,
    ラテックス: `P024`,
    乳酸: `P026`,
    塩化チオニル: `P027`,
    炭酸ジメチル: `P031`,
    酢酸ビニル: `P035`,
    "1,2-ジクロロエタン": `P037`,
    アセチレン: `P038`,
    スチレン・ブタジエンゴム: `P039`,
    ニトリルゴム: `P040`,
    ポリスチレン: `P041`,
    ポリ酢酸ビニル: `P042`,
    天然ゴム: `P043`,
    アジピン酸: `P044`,
    エチレンオキシド: `P045`,
    テレフタル酸: `P046`,
    テレフタル酸ジメチル: `P047`,
    ビスフェノールA: `P048`,
    ホスゲン: `P049`,
    ホルムアルデヒド: `P050`,
    ポリビニルアルコール: `P051`,
    ラクチド: `P052`,
    乳酸オリゴマー: `P053`,
    低密度ポリエチレン: `P054`,
    塩化ビニル: `P055`,
    炭酸ジフェニル: `P056`,
    配合ゴム: `P057`,
    アジピン酸ジクロリド: `P058`,
    エチレングリコール: `P059`,
    ナイロン66塩: `P060`,
    ポリイソプレン: `P061`,
    ポリブタジエン: `P062`,
    ポリプロピレン: `P063`,
    ポリ乳酸: `P064`,
    ポリ塩化ビニル: `P065`,
    加硫ゴム: `P066`,
    高密度ポリエチレン: `P067`,
    ナイロン66: `P068`,
    ノボラック: `P069`,
    ポリカーボネート: `P070`,
    レゾール: `P071`,
    ビニロン: `P072`,
    "ベークライト（フェノール樹脂）": `P073`,
    "PET（ポリエチレンテレフタラート）": `P074`,
    スズ触媒: `P084`,
    塩基触媒: `P085`,
    活性炭: `P086`,
    銀触媒: `P087`,
    コバルト・マンガン触媒: `P088`,
    チーグラー・ナッタ触媒: `P089`,
    三酸化アンチモン: `P090`,
    "塩化水銀(II)": `P091`,
    "濃硫酸（酸触媒）": `P094`,
    "ドライアイス（二酸化炭素）": `O012`,
    "2-ナフトール": `O013`,
    "N,N-ジメチルアニリン": `O014`,
    "p-ニトロトルエン": `O015`,
    アニリン: `O016`,
    クロロ酢酸: `O018`,
    亜硝酸ナトリウム: `O021`,
    過マンガン酸カリウム: `O027`,
    ナトリウムアミド: `O028`,
    "N-フェニルグリシン": `O029`,
    "p-ニトロフェノール": `O030`,
    スルファニル酸: `O031`,
    ナトリウムフェノキシド: `O032`,
    無水酢酸: `O033`,
    "p-ニトロ安息香酸": `O034`,
    インドキシル: `O035`,
    スルファニル酸のジアゾニウム塩: `O036`,
    塩化アセチル: `O037`,
    インジゴ: `O038`,
    エタノール: `O039`,
    オレンジII: `O040`,
    サリチル酸: `O041`,
    メチルオレンジ: `O042`,
    "p-アミノフェノール": `O043`,
    "アスピリン（アセチルサリチル酸）": `O044`,
    "p-アミノ安息香酸": `O045`,
    アセトアミノフェン: `O046`,
    "サリチル酸メチル（冬緑油）": `O047`,
    "p-ニトロ安息香酸エチル": `O048`,
    ベンゾカイン: `O049`,
    "ニッケル（ラネーニッケル）": `O057`,
    パラジウム触媒: `O058`,
    リン酸: `O059`,
    学内予算: `T001`,
    クラウドファンディング: `T002`,
    企業との共同研究: `T003`,
    学振特別研究員: `T004`,
    特許収入: `T005`,
    研究助成財団: `T006`,
    科研費: `T007`,
    ガスバーナー: `T055`,
    氷浴: `T056`,
    光源ランプ: `T057`,
    冷凍機: `T058`,
    恒温槽: `T059`,
    "高圧反応器（オートクレーブ）": `T060`,
    ドラフトチャンバー: `T061`,
    還流冷却器: `T062`,
    電気化学測定装置: `T063`,
    ダニエル電池: `T064`,
    ボルタ電池: `T065`,
    亜鉛空気電池: `T066`,
    燃料電池: `T067`,
    共同研究: `T072`,
    実験ノート: `T073`,
    文献調査: `T074`,
    中和: `T075`,
    凝析: `T076`,
    加圧: `T077`,
    実験事故: `T078`,
    急冷: `T079`,
    減圧: `T080`,
    濃度を上げる: `T081`,
    触媒毒: `T082`,
    過熱: `T083`,
    塩析: `T084`,
    希釈: `T085`,
    電解質を加える: `T086`,
    デシケーター: `I061`,
    溶鉱炉: `I063`,
    "溶融塩電解槽（氷晶石）": `I065`,
    電気分解装置: `I066`,
    マンガン乾電池: `I068`,
    不動態化: `I075`,
    再結晶: `I076`,
    沈殿の生成: `I079`,
    炎色反応: `I080`,
    還元: `I083`,
    配位子の交換: `I084`,
    王水で溶かす: `I085`,
    酸化: `I086`,
    押出成形機: `P077`,
    減圧装置: `P080`,
    窒素置換装置: `P081`,
    紡糸装置: `P082`,
    "重合反応器（オートクレーブ）": `P083`,
    ケミカルリサイクル: `P098`,
    ラジカル開始剤: `P099`,
    延伸: `P101`,
    架橋: `P103`,
    紫外線劣化: `P104`,
    加水分解: `P107`,
    可塑剤: `P108`,
    解重合: `P109`,
    ロータリーエバポレーター: `O052`,
    分液ろうと: `O054`,
    カラムクロマトグラフィー: `O064`,
    ラジカル反応: `O065`,
    保護基をつける: `O066`,
    脱水: `O070`,
    蒸留: `O071`,
    求核置換: `O075`,
    テルミット反応: `X032`,
    酸性雨: `X034`,
    ゼオライト: `X040`,
    発煙硫酸: `X044`,
    硫酸アンモニウム: `X045`,
    次亜塩素酸ナトリウム: `X054`,
  },
  Te = {
    version: `v4+rules7`,
    fields: __data_data_chemistry_js,
    params: {
      target: { theo: 20, inorg: 20, poly: 20, org: 25 },
      second_bonus: 1,
      hand: 5,
      types: 30,
      types_by_players: { 2: 30, 3: 34, 4: 40 },
      board_mats: 5,
      board_tools: 3,
      synth_per_turn: 1,
      goal_bonus: 1,
      carry: `half_up`,
      maxround: 40,
      search_limit: 1,
      start_budget_in_hand: 4,
    },
  },
  Ee = {
    T001: [`大学から配られる研究費。研究の毎日を支える基本のお金。`, ``],
    T002: [`インターネットで多くの人から少しずつ研究費を集める方法。`, ``],
    T003: [`会社と一緒に研究し、研究費を出してもらう。研究の成果が製品になることもある。`, ``],
    T004: [`日本学術振興会が若い研究者を選んで、研究に打ちこめるよう支援するしくみ。`, ``],
    T005: [`発明を特許にして、使った会社から受け取るお金。`, ``],
    T006: [`研究を応援するために作られた財団からの研究費。`, ``],
    T007: [`国（日本学術振興会など）が出す、いちばん大きな研究費のしくみ（科学研究費助成事業）。`, ``],
    T008: [`炭素が燃えるとできる気体。水に少しとけて弱い酸性を示し、石灰水を白くにごらせる。`, ``],
    T009: [`H₂O。極性が大きく、多くのイオン性物質をとかす。水素結合のため、分子量のわりに沸点が高い。`, ``],
    T010: [
      `アンモニアと塩化水素からできる塩。水溶液は弱い酸性。水酸化カルシウムと加熱するとアンモニアが出る。`,
      ``,
    ],
    T011: [`カフェインなど多くの成分をふくむ植物の種子。熱水や超臨界二酸化炭素で成分を取り出せる。`, ``],
    T012: [
      `CH₂Cl₂。水にとけにくく、有機物をよくとかす溶媒。水より重いので、分液ろうとでは下の層になる。`,
      ``,
    ],
    T013: [`α-グルコースが多数つながった高分子。ヨウ素を加えると青紫色になる（ヨウ素デンプン反応）。`, ``],
    T014: [
      `HOOC−CH₂−COOH。2つのカルボキシ基にはさまれたCH₂が反応しやすく、振動反応（BZ反応）の材料になる。`,
      ``,
    ],
    T015: [`KI。水によくとける。ヨウ化物イオンは酸化されやすく、塩素や過酸化水素でヨウ素になる。`, ``],
    T016: [
      `Zn。両性金属で、酸にも強塩基にもとける。イオン化傾向が銅より大きいので、電池の負極に使われる。`,
      ``,
    ],
    T017: [`Cl₂。黄緑色の有毒な気体。酸化力が強く、ヨウ化物イオンを酸化してヨウ素にする。`, ``],
    T018: [`Ca(OH)₂（消石灰）。水溶液は石灰水と呼ばれ、二酸化炭素を通すと炭酸カルシウムで白くにごる。`, ``],
    T019: [`NaOH。代表的な強塩基。空気中の水分を吸ってとける（潮解）。油脂をけん化してセッケンにする。`, ``],
    T020: [
      `グリセリンと脂肪酸のエステル（図の R は炭化水素の鎖）。水酸化ナトリウムでけん化するとセッケンとグリセリンになる。`,
      ``,
    ],
    T021: [`HNO₃。強酸で、酸化力も強い。銅や銀のようにイオン化傾向の小さい金属もとかす。`, ``],
    T022: [
      `CuSO₄。五水和物は青い結晶で、加熱して水を失うと白くなる。水溶液に亜鉛を入れると銅が出てくる。`,
      ``,
    ],
    T023: [`N₂。空気の約78%。三重結合が強く、ふつうは反応しにくい。`, ``],
    T024: [`Br₂。常温で液体の非金属元素の単体（赤褐色）。強い酸化剤。`, ``],
    T025: [`CH₃COOH。食酢の酸っぱさのもと。弱酸で、水溶液中では一部だけが電離する。`, ``],
    T026: [`O₂。空気の約21%。多くの物質と結びつき（酸化）、燃焼を助ける。`, ``],
    T027: [`Fe。最も多く使われる金属。湿った空気中でさびる。塩酸にとけて水素を出す。`, ``],
    T028: [`Cu。電気・熱をよく通す赤色の金属。塩酸にはとけないが、硝酸や熱濃硫酸にはとける。`, ``],
    T029: [`H₂O₂。酸化剤にも還元剤にもなる。二酸化マンガンを触媒にすると分解して酸素を出す。`, ``],
    T030: [
      `NH₃。刺激臭のある気体で、水によくとけて弱塩基性を示す。工業的にはハーバー・ボッシュ法で作る。`,
      `N₂ + 3H₂ ⇄ 2NH₃`,
    ],
    T031: [`I₂。黒紫色の固体で、昇華しやすい。デンプンと青紫色の複合体を作る。`, `Cl₂ + 2KI → 2KCl + I₂`],
    T032: [
      `NO。無色の気体で、空気中ですぐ酸化されて二酸化窒素になる。銅と希硝酸の反応で出る。`,
      `3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O`,
    ],
    T033: [
      `FeCl₃。黄褐色。水溶液を沸騰水に加えると、水酸化鉄(III)のコロイドができる。`,
      `2Fe + 3Cl₂ → 2FeCl₃`,
    ],
    T034: [
      `H₂。最も軽い気体。燃えると水だけができる。水の電気分解や、金属と酸の反応で得られる。`,
      `2H₂O → 2H₂ + O₂（電気分解）`,
    ],
    T035: [
      `H₂CO₃。二酸化炭素が水にとけてできる弱酸。温度が低いほど二酸化炭素はよくとける。`,
      `CO₂ + H₂O ⇄ H₂CO₃`,
    ],
    T036: [
      `CaCO₃。石灰石・大理石・貝殻の主成分。塩酸にとけて二酸化炭素を出す。`,
      `Ca(OH)₂ + CO₂ → CaCO₃ + H₂O`,
    ],
    T037: [
      `CH₃COONa。弱酸と強塩基からできる塩で、水溶液は弱い塩基性。酢酸と混ぜると緩衝液になる。`,
      `CH₃COOH + NaOH → CH₃COONa + H₂O`,
    ],
    T038: [
      `アンモニアと塩化アンモニウムを混ぜた水溶液。酸や塩基を少し加えても pH がほとんど変わらない。`,
      `NH₃ + NH₄Cl（混合）`,
    ],
    T039: [
      `コーヒー豆の成分を熱水でとかし出した液。カフェインのほか、多くの物質がまざっている。`,
      `コーヒー豆 ＋ 熱水 → 抽出液`,
    ],
    T040: [
      `脂肪酸のナトリウム塩。油になじむ部分と水になじむ部分をあわせ持つ。`,
      `油脂 + 3NaOH → 3RCOONa + C₃H₅(OH)₃`,
    ],
    T041: [
      `デンプンのらせんの中にヨウ素が入りこみ、青紫色に見える。温めるとらせんがほどけて色が消える。`,
      `デンプン ＋ I₂ → 青紫色の複合体`,
    ],
    T042: [
      `KIO₃。ヨウ素の酸化数が+5の強い酸化剤。振動反応（ブリッグス・ラウシャー反応）に使われる。`,
      `KI + 3H₂O → KIO₃ + 3H₂（電気分解）`,
    ],
    T043: [`NO₂。赤褐色で有毒な気体。2分子が結びつくと無色の四酸化二窒素になる（平衡）。`, `2NO + O₂ → 2NO₂`],
    T044: [
      `赤褐色のコロイド溶液。光を当てると通り道が光って見える（チンダル現象）。少量の電解質で沈殿する（凝析）。`,
      `FeCl₃ + 3H₂O → Fe(OH)₃ + 3HCl`,
    ],
    T045: [
      `Ca(HCO₃)₂。水にとけた状態でだけ存在する。石灰岩が二酸化炭素をふくむ水にとけて鍾乳洞ができる。`,
      `CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂`,
    ],
    T046: [
      `NaBrO₃。臭素の酸化数が+5の酸化剤。BZ反応で色の変化をくり返すもとになる。`,
      `3Br₂ + 6NaOH → NaBrO₃ + 5NaBr + 3H₂O`,
    ],
    T047: [
      `31℃・7.4MPa をこえた二酸化炭素。気体と液体の中間の性質で、コーヒー豆からカフェインを取り出すのに使う。`,
      `CO₂ → 超臨界流体（31℃・7.4MPa 以上）`,
    ],
    T048: [
      `酢酸と酢酸ナトリウムを混ぜた水溶液。H⁺ が加わると酢酸イオンが、OH⁻ が加わると酢酸が反応して pH を保つ。`,
      `CH₃COOH + CH₃COONa（混合）`,
    ],
    T049: [
      `コーヒーや茶にふくまれる窒素をふくむ化合物。抽出（分液ろうと・超臨界二酸化炭素）で取り出せる。`,
      `コーヒー豆 ＋ 超臨界CO₂ → カフェイン（抽出）`,
    ],
    T050: [
      `セッケンの分子が油になじむ部分を内側に向けて集まった粒子（会合コロイド）。油よごれを包みこんで落とす。`,
      `セッケン ＋ 水 → ミセル`,
    ],
    T051: [
      `N₂O₄。無色の気体。二酸化窒素との平衡は、低温ほど四酸化二窒素の側に移る（発熱反応）。`,
      `2NO₂ ⇄ N₂O₄`,
    ],
    T052: [`HCl。刺激臭のある気体で、水溶液は塩酸（強酸）。`, `H₂ + Cl₂ → 2HCl`],
    T053: [
      `ベロウソフ・ジャボチンスキー反応。臭素酸イオンとマロン酸の反応で、色が周期的に変わり続ける。`,
      `BrO₃⁻ ＋ マロン酸（触媒 Ce⁴⁺/Ce³⁺）→ 色が振動`,
    ],
    T054: [
      `ヨウ素酸イオン・過酸化水素・マロン酸の反応で、無色→金色→青色をくり返す。`,
      `IO₃⁻ ＋ H₂O₂ ＋ マロン酸（触媒 Mn²⁺）→ 色が振動`,
    ],
    T055: [`ガスを燃やして物質を加熱する器具。空気の量で炎の温度が変わる。`, ``],
    T056: [`氷水で容器を冷やす。ジアゾ化のように低温でしか進められない反応に使う。`, ``],
    T057: [`光を当てて反応を起こす（光化学反応）。塩素と水素は光で爆発的に反応する。`, ``],
    T058: [`物質をとても低い温度に保つ装置。`, ``],
    T059: [
      `水などで容器の温度を一定に保つ装置。反応速度は温度で大きく変わるので、比べる実験に欠かせない。`,
      ``,
    ],
    T060: [
      `高い圧力で反応させる丈夫な容器。気体の分子が減る反応は、高圧ほど進みやすい（ルシャトリエの原理）。`,
      ``,
    ],
    T061: [`有毒な気体を外に出しながら実験できる箱。塩素や硫化水素を扱うときに使う。`, ``],
    T062: [`加熱して出た蒸気を冷やして元の容器にもどす器具。溶媒を失わずに長く加熱できる。`, ``],
    T063: [`電池の電圧や電流を測る装置。`, ``],
    T064: [
      `亜鉛板と硫酸亜鉛水溶液、銅板と硫酸銅(II)水溶液を素焼き板で仕切った電池。約1.1V。`,
      `（−）Zn → Zn²⁺ + 2e⁻　（＋）Cu²⁺ + 2e⁻ → Cu`,
    ],
    T065: [
      `亜鉛板と銅板を希硫酸にひたした最初の電池。正極で水素が出て、すぐ電圧が下がる（分極）。`,
      `（−）Zn → Zn²⁺ + 2e⁻　（＋）2H⁺ + 2e⁻ → H₂`,
    ],
    T066: [`空気中の酸素を正極の活物質に使う電池。補聴器などに使われる。`, `2Zn + O₂ → 2ZnO`],
    T067: [`水素と酸素の反応のエネルギーを直接電気にする装置。できるのは水だけ。`, `2H₂ + O₂ → 2H₂O`],
    T068: [
      `ハーバー・ボッシュ法でアンモニアを作るときの触媒。四酸化三鉄に酸化カリウムなどを加えたもの。`,
      ``,
    ],
    T069: [`Mn²⁺。ブリッグス・ラウシャー反応で、色の振動を起こす触媒としてはたらく。`, ``],
    T070: [`Pt。多くの反応の触媒になる貴金属。燃料電池の電極や自動車の排ガスの浄化にも使う。`, ``],
    T071: [`Ce⁴⁺。BZ反応の触媒。Ce⁴⁺ と Ce³⁺ の行き来で色が変わる。`, ``],
    T072: [`ほかの研究者と力を合わせる。化学の大きな発見の多くはチームで生まれている。`, ``],
    T073: [`実験の手順と結果を正確に記録するノート。発見を証明する大切な証拠になる。`, ``],
    T074: [`論文や本を調べて、ほかの人の研究から必要な情報を探す。`, ``],
    T075: [`酸の H⁺ と塩基の OH⁻ が反応して水ができる反応。`, `H⁺ + OH⁻ → H₂O`],
    T076: [`疎水コロイドに少量の電解質を加えると、粒子が集まって沈殿する。`, ``],
    T077: [`圧力を上げると、気体の分子の数が減る向きに平衡が移る（ルシャトリエの原理）。`, ``],
    T078: [`実験では、思わぬ反応で事故が起きることがある。安全の確認が何より大切。`, ``],
    T079: [`急に冷やして反応を止めたり、平衡を発熱の向きに移したりする。`, ``],
    T080: [`圧力を下げると、気体の分子の数が増える向きに平衡が移る。`, ``],
    T081: [`濃度を上げると、ぶつかる回数が増えて反応が速くなる。`, ``],
    T082: [`触媒の表面にくっついて、触媒をはたらかなくする物質。`, ``],
    T083: [`強く熱する。温度が10℃上がると、反応速度が2〜3倍になることが多い。`, ``],
    T084: [`親水コロイドに多量の電解質を加えると沈殿する。セッケンを食塩水で取り出すときに使う。`, ``],
    T085: [`水などを加えてうすめる。`, ``],
    T086: [`水にとけてイオンになる物質を加える。コロイドの凝析を起こす。`, ``],
    I001: [`大学から配られる研究費。研究の毎日を支える基本のお金。`, ``],
    I002: [`インターネットで多くの人から少しずつ研究費を集める方法。`, ``],
    I003: [`会社と一緒に研究し、研究費を出してもらう。研究の成果が製品になることもある。`, ``],
    I004: [`日本学術振興会が若い研究者を選んで、研究に打ちこめるよう支援するしくみ。`, ``],
    I005: [`発明を特許にして、使った会社から受け取るお金。`, ``],
    I006: [`研究を応援するために作られた財団からの研究費。`, ``],
    I007: [`国（日本学術振興会など）が出す、いちばん大きな研究費のしくみ（科学研究費助成事業）。`, ``],
    I008: [`炭素が燃えるとできる気体。水に少しとけて弱い酸性を示し、石灰水を白くにごらせる。`, ``],
    I009: [`H₂O。極性が大きく、多くのイオン性物質をとかす。水素結合のため、分子量のわりに沸点が高い。`, ``],
    I010: [`O₂。空気の約21%。多くの物質と結びつき（酸化）、燃焼を助ける。`, ``],
    I011: [
      `アルミニウムの原料になる鉱石。主成分は酸化アルミニウムの水和物で、鉄の酸化物などがまざって赤っぽい。`,
      ``,
    ],
    I012: [`アルミニウムでできた缶。とかして再生すると、鉱石から作るときの約3%の電力ですむ。`, ``],
    I013: [
      `NH₃。刺激臭のある気体で、水によくとけて弱塩基性を示す。工業的にはハーバー・ボッシュ法で作る。`,
      ``,
    ],
    I014: [`二酸化ケイ素（石英）の砂。ガラスやケイ素の原料になる。`, ``],
    I015: [`石炭を蒸し焼きにしてできる炭素のかたまり。製鉄で燃料と還元剤をかねる。`, ``],
    I016: [`MnO₂。黒い粉。過酸化水素の分解の触媒になる。マンガン乾電池の正極にも使う。`, ``],
    I017: [
      `Zn。両性金属で、酸にも強塩基にもとける。イオン化傾向が銅より大きいので、電池の負極に使われる。`,
      ``,
    ],
    I018: [
      `NaCl（食塩）。Na⁺ と Cl⁻ が交互に並んだイオン結晶。水溶液を電気分解すると水酸化ナトリウムができる。`,
      ``,
    ],
    I019: [`Cl₂。黄緑色の有毒な気体。酸化力が強く、ヨウ化物イオンを酸化してヨウ素にする。`, ``],
    I020: [`H₂。最も軽い気体。燃えると水だけができる。水の電気分解や、金属と酸の反応で得られる。`, ``],
    I021: [`炭酸カルシウムが主成分の岩石。強く熱すると酸化カルシウム（生石灰）になる。`, ``],
    I022: [`S。8個の原子が環になった分子（S₈）。燃えると二酸化硫黄になる。`, ``],
    I023: [`N₂。空気の約78%。三重結合が強く、ふつうは反応しにくい。`, ``],
    I024: [`Fe。最も多く使われる金属。湿った空気中でさびる。塩酸にとけて水素を出す。`, ``],
    I025: [`酸化鉄（Fe₂O₃ など）をふくむ鉱石。溶鉱炉で一酸化炭素により還元されて鉄になる。`, ``],
    I026: [
      `K₄[Fe(CN)₆]（ヘキサシアニド鉄(II)酸カリウム）。黄色の結晶。Fe³⁺ と反応して濃い青色の沈殿を作る。`,
      ``,
    ],
    I027: [`FeS₂。金色の立方体の結晶で「愚か者の金」とも呼ばれる。焼くと二酸化硫黄が出る。`, ``],
    I028: [
      `Al。軽くてさびにくい金属（表面に酸化被膜ができる）。酸化アルミニウムの溶融塩電解で作る。`,
      `2Al₂O₃ + 3C → 4Al + 3CO₂（溶融塩電解）`,
    ],
    I029: [
      `CO。無色・無臭で有毒。酸化物から酸素をうばう力（還元力）があり、製鉄に使われる。`,
      `2C + O₂ → 2CO`,
    ],
    I030: [`SO₂。刺激臭のある有毒な気体。還元剤としてはたらき、硫酸の原料になる。`, `S + O₂ → SO₂`],
    I031: [
      `NaHCO₃（重曹）。加熱すると二酸化炭素を出すので、ふくらし粉に使われる。`,
      `NaCl + NH₃ + CO₂ + H₂O → NaHCO₃ + NH₄Cl`,
    ],
    I032: [
      `H₂S。腐った卵のようなにおいの有毒な気体。多くの金属イオンと黒い沈殿を作る。`,
      `FeS + 2HCl → FeCl₂ + H₂S`,
    ],
    I033: [`FeS。黒色の固体。鉄と硫黄を加熱するとできる。塩酸を加えると硫化水素が出る。`, `Fe + S → FeS`],
    I034: [
      `K₃[Fe(CN)₆]（ヘキサシアニド鉄(III)酸カリウム）。赤い結晶。Fe²⁺ と反応して濃い青色の沈殿を作る。`,
      `2K₄[Fe(CN)₆] + Cl₂ → 2K₃[Fe(CN)₆] + 2KCl`,
    ],
    I035: [
      `鉄鉱石を水素などで直接還元してできる鉄。水素を使うと二酸化炭素を出さずに製鉄できる。`,
      `Fe₂O₃ + 3H₂ → 2Fe + 3H₂O`,
    ],
    I036: [
      `Al₂O₃（アルミナ）。かたくて融点が高い。ボーキサイトから取り出し、アルミニウムの原料にする。`,
      `Al₂O₃·nH₂O → Al₂O₃ + nH₂O`,
    ],
    I037: [`Si。ダイヤモンドと同じ形の共有結合の結晶。半導体の材料。`, `SiO₂ + 2C → Si + 2CO`],
    I038: [
      `NO。オストワルト法では、アンモニアを白金触媒で酸化して作る（硝酸の原料）。`,
      `4NH₃ + 5O₂ → 4NO + 6H₂O`,
    ],
    I039: [`HCl。水素と塩素を反応させて作り、水にとかすと塩酸になる。`, `H₂ + Cl₂ → 2HCl`],
    I040: [
      `NaOH。食塩水を電気分解して作る（イオン交換膜法）。陽極で塩素、陰極で水素も出る。`,
      `2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂`,
    ],
    I041: [
      `Na₂CO₃。ガラスやセッケンの原料。ソルベー法で炭酸水素ナトリウムを熱分解して作る。`,
      `2NaHCO₃ → Na₂CO₃ + H₂O + CO₂`,
    ],
    I042: [
      `CaO（生石灰）。水と激しく反応して発熱し、水酸化カルシウムになる。乾燥剤に使う。`,
      `CaCO₃ → CaO + CO₂`,
    ],
    I043: [
      `SO₃。二酸化硫黄を酸化バナジウム(V)触媒で酸化してできる（接触法）。水と反応して硫酸になる。`,
      `2SO₂ + O₂ ⇄ 2SO₃`,
    ],
    I044: [`NO₂。オストワルト法で一酸化窒素を空気で酸化してできる。`, `2NO + O₂ → 2NO₂`],
    I045: [
      `SiCl₄。揮発しやすい液体。蒸留で精製でき、還元すると純度の高いケイ素になる。`,
      `Si + 2Cl₂ → SiCl₄`,
    ],
    I046: [`FeCl₂。うすい緑色。鉄を塩酸にとかすとできる。空気中で酸化されやすい。`, `Fe + 2HCl → FeCl₂ + H₂`],
    I047: [`FeCl₃。酸化鉄を塩酸にとかすとできる。`, `Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O`],
    I048: [`Ca(OH)₂（消石灰）。生石灰に水を加えると発熱してできる。`, `CaO + H₂O → Ca(OH)₂`],
    I049: [`溶鉱炉でできる、炭素を約4%ふくむ鉄。かたくてもろい。`, `Fe₂O₃ + 3CO → 2Fe + 3CO₂`],
    I050: [
      `炭素を2%未満にした鉄。ねばり強く、建物や車に使う。転炉で銑鉄に酸素を吹きこんで作る。`,
      `C + O₂ → CO₂（銑鉄の炭素を減らす）`,
    ],
    I051: [
      `CaCl(ClO)·H₂O。次亜塩素酸イオンが酸化剤としてはたらき、漂白・殺菌に使われる。`,
      `Ca(OH)₂ + Cl₂ → CaCl(ClO)·H₂O`,
    ],
    I052: [
      `窓ガラスやびんのガラス。ケイ砂・炭酸ナトリウム・石灰石をとかして作る。決まった融点がない。`,
      `SiO₂ + Na₂CO₃ → Na₂SiO₃ + CO₂（簡略化）`,
    ],
    I053: [`SiHCl₃。蒸留でとても純度を高くでき、半導体用のケイ素の原料になる。`, `Si + 3HCl → SiHCl₃ + H₂`],
    I054: [
      `Fe₄[Fe(CN)₆]₃。濃い青色の顔料。Fe³⁺ と黄血塩の反応でできる（Fe²⁺ の検出にも使う）。`,
      `4FeCl₃ + 3K₄[Fe(CN)₆] → Fe₄[Fe(CN)₆]₃ + 12KCl`,
    ],
    I055: [`HNO₃。オストワルト法の最後に、二酸化窒素を水に吸収させて作る。`, `3NO₂ + H₂O → 2HNO₃ + NO`],
    I056: [`H₂SO₄。代表的な強酸。濃硫酸は脱水作用が強い。接触法で工業的に作る。`, `SO₃ + H₂O → H₂SO₄`],
    I057: [
      `純度 99.999999999%（イレブンナイン）のケイ素。コンピューターの半導体に使う。`,
      `SiHCl₃ + H₂ → Si + 3HCl`,
    ],
    I058: [
      `アンモニアと塩化水素からできる塩。水溶液は弱い酸性。水酸化カルシウムと加熱するとアンモニアが出る。`,
      ``,
    ],
    I059: [`ガスを燃やして物質を加熱する器具。空気の量で炎の温度が変わる。`, ``],
    I060: [`氷水で容器を冷やす。ジアゾ化のように低温でしか進められない反応に使う。`, ``],
    I061: [`乾燥剤を入れたふたつきの容器。水分を吸う物質を乾いたまま保存する。`, ``],
    I062: [`光を当てて反応を起こす（光化学反応）。塩素と水素は光で爆発的に反応する。`, ``],
    I063: [`鉄鉱石・コークス・石灰石を入れ、下から熱風を送って鉄を取り出す巨大な炉。`, ``],
    I064: [`有毒な気体を外に出しながら実験できる箱。塩素や硫化水素を扱うときに使う。`, ``],
    I065: [
      `氷晶石をとかした中に酸化アルミニウムをとかして電気分解し、アルミニウムを取り出す（ホール・エルー法）。`,
      ``,
    ],
    I066: [`電流を流して、ふつうは起こらない酸化還元反応を起こす装置。`, ``],
    I067: [
      `高い圧力で反応させる丈夫な容器。気体の分子が減る反応は、高圧ほど進みやすい（ルシャトリエの原理）。`,
      ``,
    ],
    I068: [`負極に亜鉛、正極に二酸化マンガンを使う身近な電池。約1.5V。`, `Zn + 2MnO₂ + …（簡略化）`],
    I069: [`V₂O₅。接触法で二酸化硫黄を三酸化硫黄に酸化するときの触媒。`, ``],
    I070: [`CuCl₂。塩化水素を酸素で酸化して塩素を取り出す反応や、オキシ塩素化の触媒。`, ``],
    I071: [`白金とロジウムの合金の網。オストワルト法で、アンモニアを一瞬で酸化して一酸化窒素にする。`, ``],
    I072: [`ほかの研究者と力を合わせる。化学の大きな発見の多くはチームで生まれている。`, ``],
    I073: [`実験の手順と結果を正確に記録するノート。発見を証明する大切な証拠になる。`, ``],
    I074: [`論文や本を調べて、ほかの人の研究から必要な情報を探す。`, ``],
    I075: [`鉄やアルミニウムを濃硝酸に入れると、表面にうすい酸化被膜ができて、それ以上反応しなくなる。`, ``],
    I076: [`温度による溶けやすさのちがいを使い、結晶を取り出して純度を高める。`, ``],
    I077: [`実験では、思わぬ反応で事故が起きることがある。安全の確認が何より大切。`, ``],
    I078: [`急に冷やして反応を止めたり、平衡を発熱の向きに移したりする。`, ``],
    I079: [`水にとけにくい物質ができて、固体として出てくる。イオンの検出に使う。`, `Ag⁺ + Cl⁻ → AgCl↓ など`],
    I080: [`金属の元素を炎に入れると、元素ごとに決まった色が出る（Li 赤・Na 黄・K 赤紫・Cu 青緑など）。`, ``],
    I081: [`触媒の表面にくっついて、触媒をはたらかなくする物質。`, ``],
    I082: [`強く熱する。温度が10℃上がると、反応速度が2〜3倍になることが多い。`, ``],
    I083: [`電子を受け取る変化（酸素を失う・水素を受け取る）。`, ``],
    I084: [`錯イオンの金属に結合している分子やイオン（配位子）が、別のものと入れかわる。`, ``],
    I085: [`濃硝酸と濃塩酸を 1：3 でまぜた液。金や白金もとかす。`, ``],
    I086: [`電子を失う変化（酸素と結びつく・水素を失う）。`, ``],
    P001: [`大学から配られる研究費。研究の毎日を支える基本のお金。`, ``],
    P002: [`インターネットで多くの人から少しずつ研究費を集める方法。`, ``],
    P003: [`会社と一緒に研究し、研究費を出してもらう。研究の成果が製品になることもある。`, ``],
    P004: [`日本学術振興会が若い研究者を選んで、研究に打ちこめるよう支援するしくみ。`, ``],
    P005: [`発明を特許にして、使った会社から受け取るお金。`, ``],
    P006: [`研究を応援するために作られた財団からの研究費。`, ``],
    P007: [`国（日本学術振興会など）が出す、いちばん大きな研究費のしくみ（科学研究費助成事業）。`, ``],
    P008: [
      `CH₂=CH₂。最も簡単なアルケン。二重結合が開いて次々につながり（付加重合）、ポリエチレンになる。`,
      ``,
    ],
    P009: [`H₂O。極性が大きく、多くのイオン性物質をとかす。水素結合のため、分子量のわりに沸点が高い。`, ``],
    P010: [`ベンゼン環の向かい合う位置にメチル基が2つある化合物。酸化するとテレフタル酸になる。`, ``],
    P011: [`CH₂=CH−CN。アクリル繊維やニトリルゴムの原料。`, ``],
    P012: [`CH₃COCH₃。代表的なケトンで、よく使われる溶媒。フェノールと反応してビスフェノールAになる。`, ``],
    P013: [`天然ゴムのくり返しの単位になる、二重結合を2つ持つ化合物。`, ``],
    P014: [`CaC₂（炭化カルシウム）。水を加えるとアセチレンが出る。`, ``],
    P015: [`すすのような細かい炭素の粒。ゴムにまぜると強くなり、タイヤが黒いのはこのため。`, ``],
    P016: [`6個の炭素の環にヒドロキシ基がついたアルコール。硝酸で酸化するとアジピン酸になる。`, ``],
    P017: [`ベンゼン環にビニル基がついた化合物。付加重合してポリスチレンになる。`, ``],
    P018: [
      `ベンゼン環にヒドロキシ基がついた化合物。弱い酸性を示す。フェノール樹脂やビスフェノールAの原料。`,
      ``,
    ],
    P019: [`CH₂=CH−CH=CH₂。合成ゴムの原料。`, ``],
    P020: [`CH₂=CH−CH₃（プロピレン）。付加重合してポリプロピレンになる。`, ``],
    P021: [`両はしにアミノ基を持つ化合物。アジピン酸と縮合重合してナイロン66になる。`, ``],
    P022: [`ホルムアルデヒドとアンモニアからできるかご形の分子。ノボラックを硬化させる硬化剤。`, ``],
    P023: [`CH₃OH。最も簡単なアルコール。酸化するとホルムアルデヒドになる。`, ``],
    P024: [`ゴムの木から出る白い樹液。ポリイソプレンの粒が水にちらばったもので、酸を加えると固まる。`, ``],
    P025: [`CO。無色・無臭で有毒。酸化物から酸素をうばう力（還元力）があり、製鉄に使われる。`, ``],
    P026: [`CH₃CH(OH)COOH。1分子にヒドロキシ基とカルボキシ基を持ち、縮合重合してポリ乳酸になる。`, ``],
    P027: [`SOCl₂。カルボン酸の −OH を −Cl に変えて、反応しやすい酸塩化物にする。`, ``],
    P028: [`HCl。刺激臭のある気体で、水溶液は塩酸（強酸）。`, ``],
    P029: [`Cl₂。黄緑色の有毒な気体。酸化力が強く、ヨウ化物イオンを酸化してヨウ素にする。`, ``],
    P030: [`NaOH。代表的な強塩基。空気中の水分を吸ってとける（潮解）。油脂をけん化してセッケンにする。`, ``],
    P031: [`CH₃OCOOCH₃。毒性の強いホスゲンの代わりに使える、環境にやさしい原料。`, ``],
    P032: [`HNO₃。強酸で、酸化力も強い。銅や銀のようにイオン化傾向の小さい金属もとかす。`, ``],
    P033: [`S。8個の原子が環になった分子（S₈）。燃えると二酸化硫黄になる。`, ``],
    P034: [`CH₃COOH。食酢の酸っぱさのもと。弱酸で、水溶液中では一部だけが電離する。`, ``],
    P035: [`CH₂=CH−OCOCH₃。付加重合してポリ酢酸ビニル（接着剤など）になる。`, ``],
    P036: [`O₂。空気の約21%。多くの物質と結びつき（酸化）、燃焼を助ける。`, ``],
    P037: [
      `ClCH₂CH₂Cl。エチレンに塩素を付加させて作り、熱分解すると塩化ビニルになる。`,
      `CH₂=CH₂ + Cl₂ → ClCH₂CH₂Cl`,
    ],
    P038: [
      `HC≡CH。三重結合を持つ。燃やすと高温の炎が出る。昔は化学工業の重要な原料だった。`,
      `CaC₂ + 2H₂O → C₂H₂ + Ca(OH)₂`,
    ],
    P039: [
      `スチレンとブタジエンの共重合でできる合成ゴム（SBR）。タイヤに多く使われる。`,
      `スチレン ＋ ブタジエン → 共重合体`,
    ],
    P040: [
      `ブタジエンとアクリロニトリルの共重合体（NBR）。油に強く、ガソリンのホースなどに使う。`,
      `ブタジエン ＋ アクリロニトリル → 共重合体`,
    ],
    P041: [`スチレンの付加重合体。発泡させると発泡スチロールになる。`, `nCH₂=CH(C₆H₅) → [−CH₂−CH(C₆H₅)−]ₙ`],
    P042: [
      `酢酸ビニルの付加重合体。接着剤やガムに使う。けん化するとポリビニルアルコールになる。`,
      `nCH₂=CHOCOCH₃ → [−CH₂−CH(OCOCH₃)−]ₙ`,
    ],
    P043: [
      `ラテックスを酸で固めたもの。成分はシス形のポリイソプレン。`,
      `ラテックス ＋ 酸 → 天然ゴム（凝固）`,
    ],
    P044: [
      `HOOC(CH₂)₄COOH。ナイロン66の原料のジカルボン酸。`,
      `シクロヘキサノール ＋ HNO₃ → アジピン酸（酸化）`,
    ],
    P045: [
      `3員環のエーテル。環がひずんでいて反応しやすく、水と反応してエチレングリコールになる。`,
      `2CH₂=CH₂ + O₂ → 2C₂H₄O`,
    ],
    P046: [
      `ベンゼン環の向かい合う位置にカルボキシ基を持つ。PET の原料。`,
      `p-キシレン ＋ 3O₂ → テレフタル酸 ＋ 2H₂O`,
    ],
    P047: [
      `テレフタル酸のメチルエステル。エチレングリコールとエステル交換して PET になる。`,
      `テレフタル酸 ＋ 2CH₃OH → テレフタル酸ジメチル ＋ 2H₂O`,
    ],
    P048: [
      `フェノール2分子とアセトンからできる。ポリカーボネートの原料。`,
      `2C₆H₅OH + (CH₃)₂CO → ビスフェノールA + H₂O`,
    ],
    P049: [`COCl₂。とても毒性が強い。ポリカーボネートなどの原料に使われてきた。`, `CO + Cl₂ → COCl₂`],
    P050: [`HCHO。最も簡単なアルデヒド。フェノール樹脂やビニロンの原料。`, `2CH₃OH + O₂ → 2HCHO + 2H₂O`],
    P051: [
      `ポリ酢酸ビニルをけん化した高分子。−OH が多く水にとける。ビニロンの原料。`,
      `[−CH₂−CH(OCOCH₃)−]ₙ + nNaOH → [−CH₂−CH(OH)−]ₙ + nCH₃COONa`,
    ],
    P052: [
      `乳酸2分子が環になった化合物。環が開いてつながる（開環重合）とポリ乳酸になる。`,
      `2乳酸 → ラクチド ＋ 2H₂O`,
    ],
    P053: [
      `乳酸が数個〜数十個つながったもの。さらにつなげるとポリ乳酸になる。`,
      `n乳酸 → 乳酸オリゴマー ＋ (n−1)H₂O`,
    ],
    P054: [
      `高圧でラジカル重合して作る、枝分かれの多いポリエチレン。やわらかく、ポリ袋に使う。`,
      `nCH₂=CH₂ → [−CH₂−CH₂−]ₙ（高圧法）`,
    ],
    P055: [`CH₂=CHCl。付加重合してポリ塩化ビニルになる。`, `ClCH₂CH₂Cl → CH₂=CHCl + HCl`],
    P056: [
      `炭酸とフェノールのエステル。ホスゲンを使わないポリカーボネートの作り方で使う。`,
      `炭酸ジメチル ＋ 2C₆H₅OH → 炭酸ジフェニル ＋ 2CH₃OH`,
    ],
    P057: [
      `生ゴムにカーボンブラックや硫黄などをまぜたもの。加硫する前の状態。`,
      `ゴム ＋ カーボンブラック（練りこむ）`,
    ],
    P058: [
      `ClOC(CH₂)₄COCl。アジピン酸より反応しやすく、ナイロン66の界面重合に使う。`,
      `HOOC(CH₂)₄COOH + 2SOCl₂ → ClOC(CH₂)₄COCl + 2SO₂ + 2HCl`,
    ],
    P059: [`HOCH₂CH₂OH。2価アルコール。不凍液や PET の原料。`, `C₂H₄O + H₂O → HOCH₂CH₂OH`],
    P060: [
      `アジピン酸とヘキサメチレンジアミンの中和でできる塩。加熱すると縮合重合してナイロン66になる。`,
      `HOOC(CH₂)₄COOH + H₂N(CH₂)₆NH₂ → 塩`,
    ],
    P061: [
      `イソプレンの付加重合体。合成でも天然ゴムと同じシス形を作れる。`,
      `nCH₂=C(CH₃)CH=CH₂ → [−CH₂C(CH₃)=CHCH₂−]ₙ`,
    ],
    P062: [`ブタジエンの付加重合体（ブタジエンゴム）。`, `nCH₂=CHCH=CH₂ → [−CH₂CH=CHCH₂−]ₙ`],
    P063: [
      `プロペンの付加重合体。軽くて熱に比較的強い。チーグラー・ナッタ触媒で作る。`,
      `nCH₂=CHCH₃ → [−CH₂−CH(CH₃)−]ₙ`,
    ],
    P064: [
      `乳酸の縮合重合体。微生物に分解される（生分解性）。トウモロコシなどの植物から作れる。`,
      `n乳酸 → [−OCH(CH₃)CO−]ₙ ＋ nH₂O`,
    ],
    P065: [
      `塩化ビニルの付加重合体（塩ビ）。水道管などに使う。可塑剤を加えるとやわらかくなる。`,
      `nCH₂=CHCl → [−CH₂−CHCl−]ₙ`,
    ],
    P066: [
      `ゴムに硫黄を加えて加熱し、鎖の間に硫黄の橋をかけたもの。弾性が強くなる。`,
      `ゴム ＋ 硫黄 → 加硫ゴム（橋かけ）`,
    ],
    P067: [
      `チーグラー・ナッタ触媒で作る、枝分かれの少ないポリエチレン。かたく、容器などに使う。`,
      `nCH₂=CH₂ → [−CH₂−CH₂−]ₙ（触媒法）`,
    ],
    P068: [
      `アジピン酸とヘキサメチレンジアミンの縮合重合体（ポリアミド）。カロザースが発明した最初の合成繊維。`,
      `nHOOC(CH₂)₄COOH + nH₂N(CH₂)₆NH₂ → [−CO(CH₂)₄CONH(CH₂)₆NH−]ₙ + 2nH₂O`,
    ],
    P069: [
      `酸触媒でフェノールとホルムアルデヒドから作る、フェノール樹脂の中間体。硬化剤で固める。`,
      `フェノール ＋ HCHO（酸触媒）→ ノボラック ＋ H₂O`,
    ],
    P070: [
      `ビスフェノールAの炭酸エステルの高分子。透明で割れにくい。`,
      `ビスフェノールA ＋ COCl₂ → ポリカーボネート ＋ 2HCl`,
    ],
    P071: [
      `塩基触媒でフェノールとホルムアルデヒドから作る、フェノール樹脂の中間体。加熱すると固まる。`,
      `フェノール ＋ HCHO（塩基触媒）→ レゾール`,
    ],
    P072: [
      `ポリビニルアルコールをホルムアルデヒドでアセタール化した繊維。日本の桜田一郎らが開発した。`,
      `PVA ＋ HCHO → ビニロン ＋ H₂O`,
    ],
    P073: [
      `フェノールとホルムアルデヒドからできる網目状の高分子。熱で固まると、もうとけない（熱硬化性）。`,
      `ノボラック ＋ 硬化剤（加熱）→ ベークライト`,
    ],
    P074: [
      `テレフタル酸とエチレングリコールの縮合重合体（ポリエステル）。ペットボトルや衣服の繊維に使う。`,
      `nテレフタル酸 ＋ nエチレングリコール → PET ＋ 2nH₂O`,
    ],
    P075: [`ガスを燃やして物質を加熱する器具。空気の量で炎の温度が変わる。`, ``],
    P076: [`氷水で容器を冷やす。ジアゾ化のように低温でしか進められない反応に使う。`, ``],
    P077: [`とかしたプラスチックを型から押し出して、管や板などの形にする機械。`, ``],
    P078: [`加熱して出た蒸気を冷やして元の容器にもどす器具。溶媒を失わずに長く加熱できる。`, ``],
    P079: [`有毒な気体を外に出しながら実験できる箱。塩素や硫化水素を扱うときに使う。`, ``],
    P080: [`容器の中の気圧を下げる装置。気圧が低いと低い温度で沸騰するので、熱に弱い物質の蒸留に使う。`, ``],
    P081: [`容器の中の空気を窒素に入れかえる装置。酸素や水分で反応がじゃまされないようにする。`, ``],
    P082: [`とかした高分子を細い穴から押し出して、繊維にする装置。`, ``],
    P083: [`高分子を作るための、圧力と温度を調節できる反応容器。`, ``],
    P084: [`スズの化合物。エステル化やポリ乳酸の開環重合の触媒に使われる。`, ``],
    P085: [`OH⁻ など。フェノールとホルムアルデヒドからレゾールを作るときなどに使う。`, ``],
    P086: [
      `小さな穴がたくさんあいた炭素。表面積がとても大きく、においの成分を吸着したり触媒になったりする。`,
      ``,
    ],
    P087: [`Ag。エチレンを酸素で酸化してエチレンオキシドを作るときの触媒。`, ``],
    P088: [`コバルトとマンガンの塩。p-キシレンを空気で酸化してテレフタル酸を作るときの触媒。`, ``],
    P089: [
      `塩化チタンと有機アルミニウム化合物からなる触媒。常圧でもエチレンやプロペンを重合できる（ノーベル化学賞）。`,
      ``,
    ],
    P090: [`Sb₂O₃。PET を縮合重合させるときの触媒。`, ``],
    P091: [`HgCl₂。昔、アセチレンと塩化水素から塩化ビニルを作るときの触媒。毒性が強い。`, ``],
    P092: [`CuCl₂。塩化水素を酸素で酸化して塩素を取り出す反応や、オキシ塩素化の触媒。`, ``],
    P093: [`FeCl₃。ベンゼンの塩素化などの触媒（ルイス酸）。`, ``],
    P094: [`H₂SO₄。エステル化や脱水などの反応で、H⁺ を与えて反応を速める触媒。`, ``],
    P095: [`ほかの研究者と力を合わせる。化学の大きな発見の多くはチームで生まれている。`, ``],
    P096: [`実験の手順と結果を正確に記録するノート。発見を証明する大切な証拠になる。`, ``],
    P097: [`論文や本を調べて、ほかの人の研究から必要な情報を探す。`, ``],
    P098: [`使い終わったプラスチックを化学反応で原料にもどして、また使う。`, ``],
    P099: [`熱や光で分解して、不対電子を持つラジカルを作る物質。付加重合のきっかけになる。`, ``],
    P100: [`実験では、思わぬ反応で事故が起きることがある。安全の確認が何より大切。`, ``],
    P101: [`繊維やフィルムを引きのばして、高分子の鎖をそろえ、強くする。`, ``],
    P102: [`急に冷やして反応を止めたり、平衡を発熱の向きに移したりする。`, ``],
    P103: [`高分子の鎖どうしを橋のようにつなぐ。かたく、とけにくくなる。`, ``],
    P104: [`紫外線のエネルギーで高分子の結合が切れ、もろくなる。`, ``],
    P105: [`触媒の表面にくっついて、触媒をはたらかなくする物質。`, ``],
    P106: [`強く熱する。温度が10℃上がると、反応速度が2〜3倍になることが多い。`, ``],
    P107: [`水と反応して分子が分かれる。エステルは酸か塩基で加水分解される。`, ``],
    P108: [`高分子の鎖の間に入りこんで、やわらかくする物質。`, ``],
    P109: [`高分子をもとの単量体に分解する。ケミカルリサイクルの方法の1つ。`, ``],
    O001: [`大学から配られる研究費。研究の毎日を支える基本のお金。`, ``],
    O002: [`インターネットで多くの人から少しずつ研究費を集める方法。`, ``],
    O003: [`会社と一緒に研究し、研究費を出してもらう。研究の成果が製品になることもある。`, ``],
    O004: [`日本学術振興会が若い研究者を選んで、研究に打ちこめるよう支援するしくみ。`, ``],
    O005: [`発明を特許にして、使った会社から受け取るお金。`, ``],
    O006: [`研究を応援するために作られた財団からの研究費。`, ``],
    O007: [`国（日本学術振興会など）が出す、いちばん大きな研究費のしくみ（科学研究費助成事業）。`, ``],
    O008: [`H₂O。極性が大きく、多くのイオン性物質をとかす。水素結合のため、分子量のわりに沸点が高い。`, ``],
    O009: [`H₂。最も軽い気体。燃えると水だけができる。水の電気分解や、金属と酸の反応で得られる。`, ``],
    O010: [`CH₃COOH。食酢の酸っぱさのもと。弱酸で、水溶液中では一部だけが電離する。`, ``],
    O011: [`O₂。空気の約21%。多くの物質と結びつき（酸化）、燃焼を助ける。`, ``],
    O012: [`固体の二酸化炭素。−79℃で液体にならずに気体になる（昇華）。コルベ・シュミット反応の材料。`, ``],
    O013: [
      `ナフタレンにヒドロキシ基がついた化合物。ジアゾニウム塩とカップリングしてオレンジ色の染料になる。`,
      ``,
    ],
    O014: [`アニリンの窒素にメチル基が2つついた化合物。ジアゾカップリングでメチルオレンジになる。`, ``],
    O015: [`トルエンのパラ位にニトロ基がついた化合物。側鎖のメチル基を酸化するとカルボキシ基になる。`, ``],
    O016: [`C₆H₅NH₂。ベンゼン環にアミノ基がついた弱塩基。染料の原料。さらし粉で赤紫色になる。`, ``],
    O017: [
      `CH₂=CH₂。最も簡単なアルケン。二重結合が開いて次々につながり（付加重合）、ポリエチレンになる。`,
      ``,
    ],
    O018: [`ClCH₂COOH。塩素が置換されやすく、アニリンと反応して N-フェニルグリシンになる。`, ``],
    O019: [
      `ベンゼン環にヒドロキシ基がついた化合物。弱い酸性を示す。フェノール樹脂やビスフェノールAの原料。`,
      ``,
    ],
    O020: [`CH₃OH。最も簡単なアルコール。酸化するとホルムアルデヒドになる。`, ``],
    O021: [`NaNO₂。低温で酸性にして芳香族アミンと反応させると、ジアゾニウム塩ができる（ジアゾ化）。`, ``],
    O022: [`SOCl₂。カルボン酸の −OH を −Cl に変えて、反応しやすい酸塩化物にする。`, ``],
    O023: [`NaOH。代表的な強塩基。空気中の水分を吸ってとける（潮解）。油脂をけん化してセッケンにする。`, ``],
    O024: [`CH₃OCOOCH₃。毒性の強いホスゲンの代わりに使える、環境にやさしい原料。`, ``],
    O025: [`HNO₃。強酸で、酸化力も強い。銅や銀のようにイオン化傾向の小さい金属もとかす。`, ``],
    O026: [`H₂SO₄。代表的な強酸。濃硫酸は脱水作用が強い。接触法で工業的に作る。`, ``],
    O027: [`KMnO₄。赤紫色の強い酸化剤。ベンゼン環の側鎖を酸化してカルボキシ基にする。`, ``],
    O028: [`NaNH₂。とても強い塩基。インジゴの工業的な合成で使われた。`, ``],
    O029: [
      `アニリンの窒素に −CH₂COOH がついた化合物。アルカリ融解するとインドキシルになる。`,
      `C₆H₅NH₂ + ClCH₂COOH → C₆H₅NHCH₂COOH + HCl`,
    ],
    O030: [
      `フェノールのパラ位にニトロ基がついた化合物。還元すると p-アミノフェノールになる。`,
      `C₆H₅OH + HNO₃ → HOC₆H₄NO₂ + H₂O`,
    ],
    O031: [
      `アニリンのパラ位にスルホ基がついた化合物。ジアゾ化して染料の原料にする。`,
      `C₆H₅NH₂ + H₂SO₄ → H₂NC₆H₄SO₃H + H₂O`,
    ],
    O032: [`C₆H₅ONa。フェノールが水酸化ナトリウムと中和してできる塩。`, `C₆H₅OH + NaOH → C₆H₅ONa + H₂O`],
    O033: [
      `(CH₃CO)₂O。酢酸2分子から水がとれた化合物。−OH や −NH₂ をアセチル化する。`,
      `2CH₃COOH → (CH₃CO)₂O + H₂O`,
    ],
    O034: [
      `安息香酸のパラ位にニトロ基がついた化合物。局所麻酔薬ベンゾカインの原料。`,
      `p-ニトロトルエン ＋ KMnO₄ → p-ニトロ安息香酸（側鎖の酸化）`,
    ],
    O035: [
      `インジゴのもとになる化合物。空気で酸化されると2分子が結びついてインジゴになる。`,
      `N-フェニルグリシン（アルカリ融解）→ インドキシル ＋ H₂O`,
    ],
    O036: [
      `−N≡N⁺ を持つ化合物。5℃以下でないと分解する。フェノール類やアミンとカップリングしてアゾ染料になる。`,
      `H₂NC₆H₄SO₃H + NaNO₂ + 2HCl → ⁻O₃SC₆H₄N₂⁺ + NaCl + 2H₂O`,
    ],
    O037: [
      `CH₃COCl。酢酸の −OH を −Cl に変えた酸塩化物。無水酢酸よりさらに反応しやすい。`,
      `CH₃COOH + SOCl₂ → CH₃COCl + SO₂ + HCl`,
    ],
    O038: [
      `ジーンズの青色の染料。昔は植物（藍）から取り出していたが、今は合成して作る。`,
      `2インドキシル ＋ O₂ → インジゴ ＋ 2H₂O`,
    ],
    O039: [
      `C₂H₅OH。酒にふくまれるアルコール。工業的にはエチレンに水を付加して作る。`,
      `CH₂=CH₂ + H₂O → C₂H₅OH`,
    ],
    O040: [
      `ジアゾカップリングでできるアゾ染料。羊毛や絹を橙色に染める。`,
      `ジアゾニウム塩 ＋ 2-ナフトール → オレンジII`,
    ],
    O041: [
      `ベンゼン環の隣り合う位置に −OH と −COOH を持つ。アスピリンやサリチル酸メチルの原料。`,
      `C₆H₅ONa + CO₂ → C₆H₄(OH)COONa（コルベ・シュミット反応）→ 酸で サリチル酸`,
    ],
    O042: [
      `アゾ化合物の pH 指示薬。酸性で赤、塩基性で黄色になる。`,
      `ジアゾニウム塩 ＋ C₆H₅N(CH₃)₂ → メチルオレンジ`,
    ],
    O043: [
      `フェノールのパラ位にアミノ基がついた化合物。アセチル化するとアセトアミノフェンになる。`,
      `HOC₆H₄NO₂ + 3H₂ → HOC₆H₄NH₂ + 2H₂O`,
    ],
    O044: [
      `サリチル酸の −OH をアセチル化した解熱鎮痛薬。100年以上使われ続けている。`,
      `C₆H₄(OH)COOH + (CH₃CO)₂O → C₆H₄(OCOCH₃)COOH + CH₃COOH`,
    ],
    O045: [
      `安息香酸のパラ位にアミノ基がついた化合物。エステルにするとベンゾカインになる。`,
      `O₂NC₆H₄COOH + 3H₂ → H₂NC₆H₄COOH + 2H₂O`,
    ],
    O046: [
      `p-アミノフェノールのアミノ基をアセチル化した解熱鎮痛薬。`,
      `HOC₆H₄NH₂ + (CH₃CO)₂O → HOC₆H₄NHCOCH₃ + CH₃COOH`,
    ],
    O047: [
      `サリチル酸のメチルエステル。湿布薬のにおいのもと。`,
      `C₆H₄(OH)COOH + CH₃OH → C₆H₄(OH)COOCH₃ + H₂O`,
    ],
    O048: [
      `p-ニトロ安息香酸のエチルエステル。ニトロ基を還元するとベンゾカインになる。`,
      `O₂NC₆H₄COOH + C₂H₅OH → O₂NC₆H₄COOC₂H₅ + H₂O`,
    ],
    O049: [
      `p-アミノ安息香酸のエチルエステル。のどの薬などに使う局所麻酔薬。`,
      `H₂NC₆H₄COOH + C₂H₅OH → H₂NC₆H₄COOC₂H₅ + H₂O`,
    ],
    O050: [`ガスを燃やして物質を加熱する器具。空気の量で炎の温度が変わる。`, ``],
    O051: [`氷水で容器を冷やす。ジアゾ化のように低温でしか進められない反応に使う。`, ``],
    O052: [`フラスコを回しながら減圧して、溶媒を速く蒸発させる装置。`, ``],
    O053: [`有毒な気体を外に出しながら実験できる箱。塩素や硫化水素を扱うときに使う。`, ``],
    O054: [`混ざり合わない2つの液体を分ける器具。溶けやすさのちがいで物質を取り出す（抽出）。`, ``],
    O055: [`加熱して出た蒸気を冷やして元の容器にもどす器具。溶媒を失わずに長く加熱できる。`, ``],
    O056: [
      `高い圧力で反応させる丈夫な容器。気体の分子が減る反応は、高圧ほど進みやすい（ルシャトリエの原理）。`,
      ``,
    ],
    O057: [`すきまの多いニッケルの粉。水素を付加する反応（ニトロ基の還元など）の触媒。`, ``],
    O058: [`Pd。水素の付加や、炭素どうしをつなぐ反応（クロスカップリング：ノーベル化学賞）の触媒。`, ``],
    O059: [`H₃PO₄。エチレンに水を付加してエタノールを作るときの酸触媒。`, ``],
    O060: [`H₂SO₄。エステル化や脱水などの反応で、H⁺ を与えて反応を速める触媒。`, ``],
    O061: [`ほかの研究者と力を合わせる。化学の大きな発見の多くはチームで生まれている。`, ``],
    O062: [`実験の手順と結果を正確に記録するノート。発見を証明する大切な証拠になる。`, ``],
    O063: [`論文や本を調べて、ほかの人の研究から必要な情報を探す。`, ``],
    O064: [`つめ物の中を流れる速さのちがいで、混合物を分ける方法。`, ``],
    O065: [`不対電子を持つラジカルが次々に反応していく連鎖反応。`, ``],
    O066: [`反応させたくない官能基を一時的にふさいでおく。あとで外してもとにもどす。`, ``],
    O067: [`温度による溶けやすさのちがいを使い、結晶を取り出して純度を高める。`, ``],
    O068: [`実験では、思わぬ反応で事故が起きることがある。安全の確認が何より大切。`, ``],
    O069: [`急に冷やして反応を止めたり、平衡を発熱の向きに移したりする。`, ``],
    O070: [`分子から水がとれる反応。濃硫酸などを使う。`, ``],
    O071: [`沸点のちがいで液体の混合物を分ける方法。`, ``],
    O072: [`触媒の表面にくっついて、触媒をはたらかなくする物質。`, ``],
    O073: [`強く熱する。温度が10℃上がると、反応速度が2〜3倍になることが多い。`, ``],
    O074: [`水と反応して分子が分かれる。エステルは酸か塩基で加水分解される。`, ``],
    O075: [`電子の多い原子（求核剤）が炭素を攻撃して、別の原子や原子団と入れかわる反応。`, ``],
  },
  De = we,
  Oe = `./`,
  T = (e) =>
    String(e).replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
  ke = new Map();
{
  let e = Te.fields,
    t = Ee;
  for (let n of [`inorg`, `theo`, `org`, `poly`])
    for (let r of e[n].cards) !ke.has(r.name) && t[r.id] && ke.set(r.name, t[r.id]);
}
var Ae = (e) => ke.get(e),
  E = { sub: `物質`, prod: `合成物`, tool: `器具`, rea: `試薬`, cat: `触媒` },
  je = { sub: `⚛`, prod: `✨`, tool: `⚗`, rea: `🧪`, cat: `💎` },
  D = { 加熱: `🔥`, 電気: `⚡`, 高圧: `⬆`, 光: `☀` },
  Me = (e) =>
    e.kind === `prod`
      ? e.stage >= 3
        ? `t-gold`
        : e.stage === 2
          ? `t-silver`
          : `t-copper`
      : e.kind === `sub`
        ? `t-base`
        : `t-plain`,
  Ne = (e) => ({ sub: `k-mat`, prod: `k-mat`, tool: `k-tool`, rea: `k-exp`, cat: `k-cat` })[e.kind];
function Pe(e) {
  let t = De[e.name] ?? De[e.name.replace(/（.*?）/g, ``)];
  return t
    ? `<div class="cc-art pic"><img src="${Oe}chem-art/${t}.svg" alt="" loading="lazy" decoding="async"></div>`
    : `<div class="cc-art"><span>${T(e.name.replace(/（.*?）/g, ``).slice(0, 8))}</span></div>`;
}
function Fe(e) {
  let t = [];
  for (let n of e.fx)
    if (n.on === `static`)
      for (let e of n.do) (e[0] === `guard` && t.push(`守り`), e[0] === `haste` && t.push(`速い`));
  return [...t.map((e) => `【${e}】`), ...(e.tags ?? []).map((e) => `〔${e}〕`)].join(``);
}
function O(e, t = {}) {
  if (t.back) return `<div class="cc cc-back ${t.cls ?? ``}"><span>⚗</span></div>`;
  let n = S(e),
    r = t.atk ?? n.atk,
    i = t.hp ?? n.hp,
    a =
      n.kind === `sub` || n.kind === `prod`
        ? `<b class="cc-r" title="攻撃力">${r}</b><b class="cc-s" title="体力">${(i ?? 0) - (t.dmg ?? 0)}</b>`
        : n.kind === `tool`
          ? `<b class="cc-s" title="体力">${(i ?? 0) - (t.dmg ?? 0)}</b>`
          : ``,
    o =
      n.cost == null
        ? n.kind === `prod`
          ? `<i class="cc-stage">${`★`.repeat(n.stage ?? 1)}</i>`
          : ``
        : `<i class="cc-cost">${n.cost}</i>`,
    s = n.kind === `tool` && n.mark ? `<i class="cc-mark">${D[n.mark] ?? ``}</i>` : ``;
  return `<div class="cc ${Ne(n)} ${Me(n)} ${t.cls ?? ``}${t.sleep ? ` sleep` : ``}" data-cid="${n.id}"${t.uid == null ? `` : ` data-uid="${t.uid}"`}>
    ${o}${s}<div class="cc-name">${T(n.name.replace(/（.*?）/g, ``))}</div>${Pe(n)}
    <div class="cc-kw">${T(Fe(n))}</div><div class="cc-kind">${je[n.kind]} ${E[n.kind]}</div>${a}
    ${t.count == null ? `` : `<i class="cc-count">×${t.count}</i>`}${t.badge ? `<i class="cc-badge">${T(t.badge)}</i>` : ``}</div>`;
}
function Ie(e, t, n = {}) {
  let r = e.recipes[t],
    i = r.mats
      .map((e) => {
        let t = x.find((t) => t.name === e);
        return `<div class="rx-c${n.have && !n.have.has(e) ? ` miss` : ``}">${O(t.id)}</div>`;
      })
      .join(`<b class="rx-plus">＋</b>`),
    a = e.bp
      ? `<div class="rx-bp"><small>副生成物</small>${O(x.find((t) => t.name === e.bp).id, { cls: `tiny` })}</div>`
      : ``;
  return `<div class="rx${n.small ? ` small` : ``}">${i}<div class="rx-arrow"><span>${r.mark ? `${D[r.mark] ?? ``}${T(r.mark)}` : ``}</span><i></i></div><div class="rx-c prod">${O(e.id)}</div>${a}</div>`;
}
function Le(e) {
  return x.filter((t) => t.kind === `prod` && t.recipes.some((t) => t.mats.includes(e)));
}
function Re(e, t) {
  let n = S(e),
    r = Ae(n.name),
    i =
      n.kind === `sub` || n.kind === `prod`
        ? `<div class="dt-stats"><span class="r">攻撃力 ${t?.atk ?? n.atk}</span><span class="s">体力 ${t ? `${t.hp - t.dmg} / ${t.hp}` : n.hp}</span></div>`
        : n.kind === `tool`
          ? `<div class="dt-stats"><span class="s">体力 ${t ? `${t.hp - t.dmg} / ${t.hp}` : n.hp}</span>${n.mark ? `<span>しるし ${D[n.mark] ?? ``}${T(n.mark)}</span>` : ``}</div>`
          : ``,
    a = [
      E[n.kind],
      n.kind === `prod` ? `${n.stage}段目` : `エネルギー ${n.cost}`,
      ve[n.arch]?.split(`（`)[0],
      n.token ? `副生成物` : `デッキに${n.limit}枚まで`,
    ]
      .filter(Boolean)
      .join(`・`),
    o =
      n.kind === `prod` ? `<h4>作り方</h4>${n.recipes.map((e, t) => Ie(n, t, { small: !0 })).join(``)}` : ``,
    s = n.kind === `sub` || n.kind === `prod` ? Le(n.name) : [],
    c = s.length
      ? `<h4>この物質を材料にする合成物</h4><div class="dt-used">${s.map((e) => `<span>${`★`.repeat(e.stage ?? 1)} ${T(e.name)}</span>`).join(``)}</div>`
      : ``;
  return `<div class="dt2"><div class="dt-card">${O(e)}</div><div class="dt-body">
    <h3>${T(n.name)}</h3><p class="dt-head">${T(a)}</p>${i}
    ${Fe(n) ? `<p class="dt-kw">${T(Fe(n))}</p>` : ``}
    <p class="dt-text">${T(n.text || `（効果なし）`)}</p>${ze(n)}
    ${o}${c}
    ${r ? `<h4>化学の説明</h4><p class="dt-ex">${T(r[0])}</p>${r[1] ? `<p class="dt-eq">${T(r[1])}</p>` : ``}` : n.note ? `<h4>メモ</h4><p class="dt-ex">${T(n.note)}</p>` : ``}
  </div></div>`;
}
function ze(e) {
  let t = [],
    n = Fe(e);
  return (
    n.includes(`守り`) &&
      t.push(`【守り】相手は、先にこのカードを倒さないと、体力やほかのカードを攻撃できない。`),
    n.includes(`速い`) && t.push(`【速い】出したターン（合成したターン）から攻撃できる。`),
    e.kind === `cat` && t.push(`触媒は、合成するときにだけ手札から使える（1回で捨て札へ）。`),
    t.length ? `<p class="dt-help">${t.map(T).join(`<br>`)}</p>` : ``
  );
}
var Be = () => void 0;
function Ve(e) {
  Be = e;
}
var He = (e) => e?.closest?.(`.cc[data-cid]`) ?? null,
  Ue = (e) => !!e.closest(`#c2-peek, .c2-hover, .cf-over, .dt-card, .c2-noPeek`),
  We = (e) => Re(e.dataset.cid, e.dataset.uid ? Be(Number(e.dataset.uid)) : void 0);
function Ge(e, t) {
  document.getElementById(`c2-peek`)?.remove();
  let n = document.createElement(`div`);
  ((n.id = `c2-peek`),
    (n.innerHTML = `<div class="c2-peekin">${Re(e, t == null ? void 0 : Be(t))}<small>タップでとじる</small></div>`),
    n.addEventListener(`click`, (e) => {
      (e.stopPropagation(), n.remove());
    }),
    document.body.appendChild(n));
}
var Ke = !1;
function qe() {
  if (Ke) return;
  if (((Ke = !0), matchMedia(`(hover: hover) and (pointer: fine)`).matches)) {
    let e = null,
      t = null,
      n = () => {
        (e?.remove(), (e = null), (t = null));
      };
    (document.addEventListener(`mouseover`, (r) => {
      let i = He(r.target);
      if (!i || Ue(i) || !i.closest(`[data-hover]`)) {
        n();
        return;
      }
      if (i === t) return;
      (n(),
        (t = i),
        (e = document.createElement(`div`)),
        (e.className = `c2-hover`),
        (e.innerHTML = We(i)),
        document.body.appendChild(e));
      let a = i.getBoundingClientRect(),
        o = e.offsetWidth,
        s = e.offsetHeight,
        c = a.right + 12 + o < innerWidth ? a.right + 12 : Math.max(8, a.left - 12 - o),
        l = Math.min(Math.max(8, a.top + a.height / 2 - s / 2), innerHeight - s - 8);
      ((e.style.left = `${c}px`), (e.style.top = `${l}px`));
    }),
      document.addEventListener(`pointerdown`, n));
  }
  let e = null,
    t = !1;
  document.addEventListener(`pointerdown`, (n) => {
    let r = He(n.target);
    r &&
      !Ue(r) &&
      ((t = !1),
      (e = window.setTimeout(() => {
        ((e = null), (t = !0), Ge(r.dataset.cid, r.dataset.uid ? Number(r.dataset.uid) : void 0));
      }, 450)));
  });
  let n = () => {
    e !== null && (clearTimeout(e), (e = null));
  };
  (document.addEventListener(`pointerup`, n),
    document.addEventListener(`pointercancel`, n),
    document.addEventListener(`pointermove`, (t) => {
      e !== null && Math.abs(t.movementX) + Math.abs(t.movementY) > 6 && n();
    }),
    document.addEventListener(
      `click`,
      (e) => {
        if (t) {
          ((t = !1), e.stopPropagation(), e.preventDefault());
          return;
        }
        let n = He(e.target);
        n &&
          !Ue(n) &&
          (e.target.closest(`[data-act],button`) ||
            Ge(n.dataset.cid, n.dataset.uid ? Number(n.dataset.uid) : void 0));
      },
      !0,
    ),
    document.addEventListener(`contextmenu`, (e) => {
      He(e.target) && e.preventDefault();
    }));
}
var Je = `chem2-decks`,
  Ye = `chem2-deck-sel`;
function k() {
  try {
    let e = JSON.parse(localStorage.getItem(Je) ?? `null`);
    if (Array.isArray(e)) return e;
  } catch {}
  return [];
}
function Xe(e) {
  try {
    localStorage.setItem(Je, JSON.stringify(e));
  } catch {}
}
function Ze() {
  return Object.entries(ye).map(([e, t]) => ({
    ...t,
    id: `rec:` + e,
    main: { ...t.main },
    synth: [...t.synth],
  }));
}
function Qe() {
  return [...k(), ...Ze()];
}
function $e(e) {
  return Qe().find((t) => t.id === e);
}
function A() {
  let e = ``;
  try {
    e = localStorage.getItem(Ye) ?? ``;
  } catch {}
  let t = $e(e);
  return t && tt(t).length === 0 ? t : Ze()[0];
}
function et(e) {
  try {
    localStorage.setItem(Ye, e);
  } catch {}
}
function tt(e) {
  let t = [],
    n = Object.values(e.main).reduce((e, t) => e + t, 0);
  (n !== b.deck && t.push(`山札は${b.deck}枚ちょうど（いま${n}枚）`),
    e.synth.length > b.synth && t.push(`合成の束は${b.synth}枚まで（いま${e.synth.length}枚）`));
  for (let [n, r] of Object.entries(e.main)) {
    let e = x.find((e) => e.name === n);
    !e || e.kind === `prod` || e.token
      ? t.push(`${n}は山札に入れられない`)
      : r > e.limit && t.push(`${n}は${e.limit}枚まで`);
  }
  let r = new Map();
  for (let t of e.synth) r.set(t, (r.get(t) ?? 0) + 1);
  for (let [e, n] of r) {
    let r = x.find((t) => t.name === e);
    !r || r.kind !== `prod`
      ? t.push(`${e}は合成の束に入れられない`)
      : n > r.limit && t.push(`${e}は${r.limit}枚まで`);
  }
  return t;
}
function nt(e) {
  let t = new Set(Object.keys(e.main)),
    n = new Set();
  for (let r = 0; r < 4; r++)
    for (let r of new Set(e.synth))
      C(r).recipes.some((e) => e.mats.every((e) => t.has(e) || n.has(e))) && n.add(r);
  return [...new Set(e.synth)].filter((e) => !n.has(e));
}
function rt() {
  return `my` + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
}
var it = [`S`, `N`, `Cl`, `Fe`, `*`],
  at = (e) => ve[e]?.split(`（`)[0] ?? e;
function ot(e, t) {
  let n = it
    .map((n) => {
      let r = x.filter((e) => e.kind === `prod` && e.arch === n).sort((e, t) => e.stage - t.stage);
      return r.length
        ? `<h3 class="rx-g">${T(at(n))}</h3>` +
            r
              .map((n) =>
                n.recipes
                  .map(
                    (r, i) =>
                      `<div class="rx-row${t?.has(n.name) ? ` inpile` : ``}"><span class="rx-st">${`★`.repeat(n.stage ?? 1)}</span>${Ie(n, i, { have: e })}</div>`,
                  )
                  .join(``),
              )
              .join(``)
        : ``;
    })
    .join(``);
  return `<div class="rx-legend">★の数＝段（1〜3段目）。🔥⚡⬆ は、実験台に置いておく器具のしるし（合成の条件）。${e ? `うすいカードは、いまのデッキの山札に入っていない材料。` : ``}</div>${n}`;
}
var st = class {
    root;
    onExit;
    deck;
    dirty = !1;
    tab = `main`;
    kind = `all`;
    arch = `all`;
    constructor(e, t) {
      ((this.root = e),
        (this.onExit = t),
        (this.deck = structuredClone(A())),
        e.addEventListener(`click`, (e) => this.click(e)),
        e.addEventListener(`change`, (e) => this.change(e)),
        this.draw());
    }
    get readonly() {
      return this.deck.id.startsWith(`rec:`);
    }
    count(e) {
      return this.deck.main[e] ?? 0;
    }
    scount(e) {
      return this.deck.synth.filter((t) => t === e).length;
    }
    draw() {
      let e = this.deck,
        t = Object.values(e.main).reduce((e, t) => e + t, 0),
        n = tt(e),
        r = nt(e),
        i = Qe()
          .map(
            (t) =>
              `<option value="${T(t.id)}"${t.id === e.id ? ` selected` : ``}>${t.id.startsWith(`rec:`) ? `おすすめ：` : ``}${T(t.name)}</option>`,
          )
          .join(``),
        a =
          this.tab === `main`
            ? `<div class="db-filter">${[`all`, `sub`, `tool`, `rea`, `cat`].map((e) => `<button class="ch-opt${this.kind === e ? ` on` : ``}" data-kind="${e}">${e === `all` ? `すべて` : E[e]}</button>`).join(``)}</div>`
            : ``,
        o =
          this.tab === `main` || this.tab === `synth`
            ? `<div class="db-filter">${[`all`, ...it].map((e) => `<button class="ch-opt${this.arch === e ? ` on` : ``}" data-arch="${e}">${e === `all` ? `すべての型` : T(at(e))}</button>`).join(``)}</div>`
            : ``;
      this.root.innerHTML = `<div class="db">
      <div class="db-top"><button class="ch-sbtn" data-db="back">← もどる</button>
        <select class="db-sel">${i}</select>
        <button class="ch-sbtn" data-db="new">＋ 新しく</button><button class="ch-sbtn" data-db="copy">写す</button>${this.readonly ? `` : `<button class="ch-sbtn" data-db="del">消す</button>`}</div>
      <div class="db-head">${this.readonly ? `<span class="db-ro">おすすめデッキ（変えると、写したデッキになります）</span>` : `<input class="db-name" maxlength="16" value="${T(e.name)}">`}
        <span class="db-cnt${t === b.deck ? ` ok` : ``}">山札 ${t}/${b.deck}</span><span class="db-cnt${e.synth.length <= b.synth ? ` ok` : ``}">合成の束 ${e.synth.length}/${b.synth}</span>
        <button class="ch-sbtn gold" data-db="use"${n.length ? ` disabled` : ``}>${A().id === e.id ? `✓ 対戦に使うデッキ` : `対戦に使う`}</button></div>
      ${n.length ? `<p class="db-err">${n.map(T).join(`　`)}</p>` : r.length ? `<p class="db-hint">ヒント：この山札では材料がそろわない合成物があります：${r.map(T).join(`、`)}</p>` : `<p class="db-ok">このデッキで対戦できます。</p>`}
      <div class="ch-tabs db-tabs">${[
        [`main`, `山札のカード`],
        [`synth`, `合成の束`],
        [`rx`, `反応の図`],
        [`list`, `デッキの中身`],
      ]
        .map(([e, t]) => `<button class="${this.tab === e ? `on` : ``}" data-tab="${e}">${t}</button>`)
        .join(``)}</div>
      ${a}${o}
      <div class="db-body">${this.body()}</div></div>`;
    }
    body() {
      let e = this.deck,
        t = (e) => this.arch === `all` || e.arch === this.arch;
      if (this.tab === `main`)
        return `<div class="db-grid">${x
          .filter(
            (e) => e.kind !== `prod` && !e.token && (this.kind === `all` || e.kind === this.kind) && t(e),
          )
          .map((e) => this.cell(e, this.count(e.name), `m`))
          .join(
            ``,
          )}</div><p class="ch-note">カードをタップすると説明が出ます。＋／−で枚数を変えます。山札は${b.deck}枚ちょうど。</p>`;
      if (this.tab === `synth`) {
        let n = x.filter((e) => e.kind === `prod` && t(e)).sort((e, t) => e.stage - t.stage),
          r = new Set(Object.keys(e.main)),
          i = new Set(e.synth);
        return `<p class="ch-note">合成の束には、合成で出せるカードを${b.synth}枚まで入れます（相手には見えません）。材料は、自分の実験台（1つは手札からでもよい）から使います。</p>
        <div class="db-plist">${n.map((e) => `<div class="db-prow">${this.cell(e, this.scount(e.name), `s`)}<div class="db-precipes">${e.recipes.map((t, n) => Ie(e, n, { small: !0, have: new Set([...r, ...i]) })).join(``)}</div></div>`).join(``)}</div>`;
      }
      if (this.tab === `rx`) return ot(new Set([...Object.keys(e.main), ...e.synth]), new Set(e.synth));
      let n = [`sub`, `tool`, `rea`, `cat`]
          .map((t) => {
            let n = Object.entries(e.main).filter(([e]) => C(e).kind === t);
            return n.length
              ? `<h4>${E[t]}（${n.reduce((e, [, t]) => e + t, 0)}枚）</h4><div class="db-mini">${n.map(([e, t]) => O(C(e).id, { count: t })).join(``)}</div>`
              : ``;
          })
          .join(``),
        r = [...new Set(e.synth)];
      return `<h4>エネルギーの重さ（山札）</h4><div class="db-curve">${Array.from({ length: 6 }, (t, n) =>
        Object.entries(e.main)
          .filter(([e]) => (C(e).cost ?? 0) === n)
          .reduce((e, [, t]) => e + t, 0),
      )
        .map((e, t) => `<div><i style="height:${e * 6}px"></i><span>${t}</span><b>${e}</b></div>`)
        .join(``)}</div>${n}
      <h4>合成の束（${e.synth.length}枚）</h4><div class="db-mini">${r.map((e) => O(C(e).id, { count: this.scount(e) })).join(``)}</div>`;
    }
    cell(e, t, n) {
      return `<div class="db-cell${t ? ` in` : ``}">${O(e.id, t ? { count: t } : {})}
      <div class="db-pm"><button data-act="-" data-w="${n}" data-n="${T(e.name)}"${t ? `` : ` disabled`}>−</button><b>${t}/${e.limit}</b><button data-act="+" data-w="${n}" data-n="${T(e.name)}"${t >= e.limit ? ` disabled` : ``}>＋</button></div></div>`;
    }
    editable() {
      if (!this.readonly) return !0;
      let e = k();
      return e.length >= 8
        ? (alert(`自分のデッキは8個までです。いらないデッキを消してください。`), !1)
        : ((this.deck = { ...structuredClone(this.deck), id: rt(), name: this.deck.name + `（写し）` }),
          e.unshift(this.deck),
          Xe(e),
          !0);
    }
    save() {
      if (this.readonly) return;
      let e = k(),
        t = e.findIndex((e) => e.id === this.deck.id);
      (t >= 0 ? (e[t] = this.deck) : e.unshift(this.deck), Xe(e), (this.dirty = !1));
    }
    click(e) {
      let t = e.target.closest(`[data-db],[data-tab],[data-kind],[data-arch],[data-act]`);
      if (!t) return;
      if ((h(`tap`), t.dataset.tab)) {
        ((this.tab = t.dataset.tab), this.draw(), this.root.querySelector(`.db-body`)?.scrollTo(0, 0));
        return;
      }
      if (t.dataset.kind) {
        ((this.kind = t.dataset.kind), this.draw());
        return;
      }
      if (t.dataset.arch) {
        ((this.arch = t.dataset.arch), this.draw());
        return;
      }
      if (t.dataset.act) {
        if (!this.editable()) return;
        let e = t.dataset.n,
          n = t.dataset.act === `+`;
        if (t.dataset.w === `m`) {
          let t = (this.deck.main[e] ?? 0) + (n ? 1 : -1);
          t <= 0 ? delete this.deck.main[e] : (this.deck.main[e] = Math.min(t, C(e).limit));
        } else if (n)
          this.deck.synth.length < b.synth
            ? this.deck.synth.push(e)
            : alert(`合成の束は${b.synth}枚までです。`);
        else {
          let t = this.deck.synth.lastIndexOf(e);
          t >= 0 && this.deck.synth.splice(t, 1);
        }
        this.save();
        let r = this.root.querySelector(`.db-body`)?.scrollTop ?? 0;
        (this.draw(), this.root.querySelector(`.db-body`)?.scrollTo(0, r));
        return;
      }
      let n = t.dataset.db;
      if (n === `back`) (this.dirty && this.save(), this.onExit());
      else if (n === `use`) (et(this.deck.id), this.draw());
      else if (n === `new` || n === `copy`) {
        let e = k();
        if (e.length >= 8) {
          alert(`自分のデッキは8個までです。`);
          return;
        }
        ((this.deck =
          n === `new`
            ? { id: rt(), name: `デッキ${e.length + 1}`, main: {}, synth: [] }
            : { ...structuredClone(this.deck), id: rt(), name: this.deck.name + `（写し）` }),
          e.unshift(this.deck),
          Xe(e),
          this.draw());
      } else if (n === `del`) {
        if (!confirm(`「${this.deck.name}」を消しますか？`)) return;
        (Xe(k().filter((e) => e.id !== this.deck.id)), (this.deck = structuredClone(A())), this.draw());
      }
    }
    change(e) {
      let t = e.target;
      if (t.classList.contains(`db-sel`)) {
        let e = $e(t.value);
        e && ((this.deck = structuredClone(e)), this.draw());
      }
      t.classList.contains(`db-name`) &&
        ((this.deck.name = t.value.trim() || `デッキ`), this.save(), this.draw());
    }
  },
  ct = [`#9fe8ff`, `#ffb36b`],
  lt = (e) => (ve[e] ?? e).split(`・`)[0].split(`（`)[0];
function ut(e) {
  let t = x.filter((t) => t.kind === `prod` && t.arch === e && !t.token),
    n = new Map();
  (t.forEach((e) => n.set(e.name, e)),
    t.forEach((e) =>
      e.recipes?.forEach((e) =>
        e.mats.forEach((e) => {
          n.has(e) || n.set(e, C(e));
        }),
      ),
    ));
  let r = (e) => (e.kind === `prod` ? (e.stage ?? 1) : 0),
    i = [[], [], [], []];
  n.forEach((e) => i[r(e)].push(e));
  let a = (e) => t.filter((t) => t.recipes?.some((t) => t.mats.includes(e))),
    o = new Map();
  i[3].forEach((e, t) => o.set(e.name, (t + 0.5) / i[3].length));
  for (let t = 2; t >= 0; t--) {
    let n = (e) => {
      let t = a(e.name).filter((e) => o.has(e.name));
      return t.length ? t.reduce((e, t) => e + o.get(t.name), 0) / t.length : e.kind === `prod` ? -1 : 2;
    };
    (i[t].sort((t, r) => n(t) - n(r) || (t.arch === e ? 0 : 1) - (r.arch === e ? 0 : 1)),
      i[t].forEach((e, n) => o.set(e.name, (n + 0.5) / i[t].length)));
  }
  let s = [`物質（デッキ）`, `★ 1段目`, `★★ 2段目`, `★★★ 3段目`];
  return `<div class="fl2-wrap"><div class="fl2" data-arch="${T(e)}">${i
    .map(
      (t, n) =>
        `<div class="fl2-col"><div class="fl2-h">${s[n]}</div><div class="fl2-cards">${t
          .map((t) => {
            let n = t.arch !== e && t.kind === `prod`;
            return `<div class="fl2-c${n ? ` other` : ``}" data-n="${T(t.name)}">${O(t.id)}<span>${T(t.name)}</span>${n ? `<small>${T(lt(t.arch))}の合成物</small>` : ``}</div>`;
          })
          .join(``)}</div></div>`,
    )
    .join(``)}<svg class="fl2-lines" aria-hidden="true"></svg></div></div>`;
}
function dt(e) {
  e.querySelectorAll(`.fl2`).forEach((e) => {
    let t = e.querySelector(`svg`),
      n = e.getBoundingClientRect(),
      r = e.dataset.arch;
    if (!n.width) return;
    t.setAttribute(`viewBox`, `0 0 ${n.width} ${n.height}`);
    let i = (t) => {
        let r = e.querySelector(`.fl2-c[data-n="${CSS.escape(t)}"] .cc`);
        if (!r) return null;
        let i = r.getBoundingClientRect();
        return { l: i.left - n.left, r: i.right - n.left, y: i.top - n.top + i.height / 2 };
      },
      a = `fl2${r.replace(/\W/g, ``)}`,
      o = `<defs>${ct.map((e, t) => `<marker id="${a}${t}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${e}"/></marker>`).join(``)}</defs>`;
    (x
      .filter((e) => e.kind === `prod` && e.arch === r && !e.token)
      .forEach((e) => {
        let t = i(e.name);
        if (!t) return;
        let n = e.recipes ?? [];
        n.forEach((e, r) => {
          let s = n.length,
            c = ct[r % 2],
            l = t.l - 30,
            u = t.y + (s > 1 ? (r - (s - 1) / 2) * 28 : 0);
          (e.mats.forEach((e) => {
            let t = i(e);
            if (!t) return;
            let n = t.r,
              r = t.y,
              a = Math.max(26, (l - n) / 2);
            o += `<path d="M${n} ${r}C${n + a} ${r} ${l - a} ${u} ${l} ${u}" fill="none" stroke="${c}" stroke-width="2" opacity=".85"/>`;
          }),
            (o += `<circle cx="${l}" cy="${u}" r="4.5" fill="${c}"/><path d="M${l} ${u}L${t.l - 3} ${t.y}" stroke="${c}" stroke-width="2.5" marker-end="url(#${a}${r % 2})"/>`),
            e.mark &&
              (o += `<g><rect x="${l - 30}" y="${u - 23}" width="44" height="17" rx="8" fill="#10222a" stroke="${c}"/><text x="${l - 8}" y="${u - 10.5}" text-anchor="middle" font-size="11" font-weight="700" fill="#ffd66b">${D[e.mark] ?? ``}${T(e.mark)}</text></g>`));
        });
      }),
      (t.innerHTML = o));
  });
}
function ft(e) {
  let t = new ResizeObserver(() => dt(e));
  return (
    e.querySelectorAll(`.fl2`).forEach((e) => t.observe(e)),
    requestAnimationFrame(() => dt(e)),
    e.querySelectorAll(`.fl2 img`).forEach((t) => t.addEventListener(`load`, () => dt(e), { once: !0 })),
    () => t.disconnect()
  );
}
function pt() {
  return [`S`, `N`, `Cl`, `Fe`]
    .filter((e) => x.some((t) => t.kind === `prod` && t.arch === e))
    .map((e) => `<h3 class="rx-g">${T(ve[e] ?? e)}</h3>${ut(e)}`)
    .join(``);
}
function mt(e) {
  let t = (e.rng = (e.rng + 0x6d2b79f5) | 0);
  return (
    (t = Math.imul(t ^ (t >>> 15), t | 1)),
    (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
    ((t ^ (t >>> 14)) >>> 0) / 4294967296
  );
}
function ht(e, t) {
  for (let n = t.length - 1; n > 0; n--) {
    let r = Math.floor(mt(e) * (n + 1));
    [t[n], t[r]] = [t[r], t[n]];
  }
  return t;
}
function gt(e) {
  let t = [];
  for (let [n, r] of Object.entries(e.main)) for (let e = 0; e < r; e++) t.push(C(n).id);
  return { main: t, pile: e.synth.map((e) => C(e).id) };
}
function _t(e, t, n) {
  let r = {
    v: 2,
    seed: n,
    rng: n | 0,
    uid: 0,
    players: [],
    cur: 0,
    turn: 0,
    finished: !1,
    winner: -1,
    log: [],
    hpLog: [],
  };
  for (let n = 0; n < 2; n++) {
    let { main: i, pile: a } = gt(e[n]),
      o = {
        name: t[n],
        hp: b.hp,
        deck: ht(r, i),
        hand: [],
        discard: [],
        zone: [],
        energy: 0,
        units: [],
        tools: [],
        pile: a,
        placed: !1,
        synthLeft: 0,
        drew: !1,
        turns: 0,
        mulled: !1,
        acted: !1,
        stats: {
          synth: [0, 0, 0, 0],
          faceDmg: 0,
          kills: 0,
          toolKills: 0,
          played: [],
          made: [],
          placed: 0,
          drawPaid: 0,
          attacks: 0,
          unitAttacks: 0,
        },
      };
    r.players.push(o);
    for (let e = 0; e < (n === 0 ? b.hand1 : b.hand2); e++) P(r, o);
  }
  return (Ct(r), r);
}
var j = (e, t) => e.players[1 - t],
  M = (e) => e.players[e.cur];
function N(e, t) {
  e.log.push(t);
}
function P(e, t) {
  if (t.deck.length === 0) {
    if (t.discard.length === 0) return !1;
    ((t.deck = ht(e, t.discard)), (t.discard = []), N(e, `${t.name}：捨て札を切って山札にした`));
  }
  return (t.hand.push(t.deck.pop()), !0);
}
function F(e, t) {
  Se(t) || e.discard.push(t);
}
function vt(e, t) {
  let n = 0,
    r = S(t.id);
  for (let i of e.units) {
    if (i === t) continue;
    let e = Ce(S(i.id), `auraHp`);
    e && (r.tags ?? []).includes(String(e[2])) && (n += Number(e[1]));
  }
  return n;
}
var I = (e, t) => Math.max(1, (S(t.id).hp ?? 0) + t.hpMod + vt(e, t)),
  L = (e) => Math.max(0, (S(e.id).atk ?? 0) + e.atkMod + e.tmpAtk),
  R = (e, t) => I(e, t) - t.dmg,
  z = (e) => (S(e.id).hp ?? 1) - e.dmg,
  yt = (e) => e.units.some((e) => w(S(e.id), `guard`)),
  bt = (e) => w(S(e.id), `guard`),
  xt = (e) => new Set(e.tools.map((e) => S(e.id).mark).filter(Boolean));
function St(e, t) {
  for (let n = 0; n < 2; n++) {
    let r = e.players[n],
      i = r.units.find((e) => e.uid === t);
    if (i) return { p: r, pi: n, u: i };
    let a = r.tools.find((e) => e.uid === t);
    if (a) return { p: r, pi: n, t: a };
  }
  return null;
}
function Ct(e) {
  e.turn++;
  let t = M(e);
  if (
    (t.turns++,
    (t.placed = !1),
    (t.drew = !1),
    (t.synthLeft = b.synthPerTurn),
    (t.acted = !1),
    e.cur !== 0 || t.turns !== 1)
  )
    for (let n = 0; n < (b.drawPerTurn ?? 1); n++) P(e, t);
  t.energy = t.zone.length;
  for (let e of t.units) ((e.sick = !1), (e.attacked = !1), (e.tmpAtk = 0));
  for (let n of [...t.units]) t.units.includes(n) && H(e, e.cur, S(n.id), `turn`, []);
  for (let n of [...t.tools]) t.tools.includes(n) && H(e, e.cur, S(n.id), `turn`, []);
  Et(e);
}
function wt(e, t = []) {
  let n = M(e);
  if (n.hand.length > b.handMax) {
    let e = n.hand.length - b.handMax,
      r = [...new Set(t)].filter((e) => e >= 0 && e < n.hand.length).slice(0, e);
    (r.length < e && (r = Tt(n, e)), r.sort((e, t) => t - e).forEach((e) => F(n, n.hand.splice(e, 1)[0])));
  }
  for (let e of n.units) e.tmpAtk = 0;
  if ((e.hpLog.push([e.players[0].hp, e.players[1].hp]), e.turn >= b.turnLimit)) {
    e.finished = !0;
    let [t, n] = [e.players[0].hp, e.players[1].hp];
    ((e.winner = t > n ? 0 : n > t ? 1 : -1), N(e, `${b.turnLimit}ターンで終わり：体力 ${t} 対 ${n}`));
  } else ((e.cur = 1 - e.cur), Ct(e));
}
function Tt(e, t) {
  return e.hand
    .map((e, t) => ({ i: t, c: S(e).cost ?? 0 }))
    .sort((e, t) => t.c - e.c)
    .slice(0, t)
    .map((e) => e.i);
}
function Et(e) {
  if (e.finished) return;
  let t = e.players.map((e) => e.hp <= 0);
  (t[0] || t[1]) &&
    ((e.finished = !0),
    (e.winner = t[0] && t[1] ? -1 : +!!t[0]),
    e.hpLog.push([e.players[0].hp, e.players[1].hp]),
    N(e, e.winner < 0 ? `引き分け` : `${e.players[e.winner].name}の勝ち`));
}
function B(e, t, n, r, i) {
  let a = e.players[t];
  if (i)
    for (let e of a.tools) {
      let t = Ce(S(e.id), `dmgReduce`);
      t && (r -= Number(t[1]));
    }
  r <= 0 || ((n.dmg += r), n.dmg >= I(a, n) && Dt(e, t, n));
}
function Dt(e, t, n) {
  let r = e.players[t],
    i = r.units.indexOf(n);
  if (i < 0) return;
  r.units.splice(i, 1);
  let a = S(n.id);
  (a.kind === `prod` ? r.pile.push(n.id) : F(r, n.id),
    j(e, t).stats.kills++,
    N(e, `${r.name}の${a.name}が倒れた`),
    H(e, t, a, `death`, []));
  for (let n of [...r.units]) n.dmg >= I(r, n) && Dt(e, t, n);
}
function Ot(e, t, n, r) {
  let i = e.players[t];
  ((n.dmg += r),
    n.dmg >= (S(n.id).hp ?? 1) &&
      (i.tools.splice(i.tools.indexOf(n), 1),
      F(i, n.id),
      j(e, t).stats.toolKills++,
      N(e, `${i.name}の${S(n.id).name}がこわれた`)));
}
function kt(e, t, n) {
  ((e.players[t].hp -= n), (j(e, t).stats.faceDmg += n));
}
function At(e, t, n, r) {
  let i = j(e, t),
    a = e.players[t],
    o = (e, t) => L(t) * 2 + I(e, t) + (S(t.id).kind === `prod` ? 4 + 2 * (S(t.id).stage ?? 0) : 0);
  if (n === `u` || n === `ut` || n === `acid`) {
    let e = i.units.filter((e) => n !== `acid` || (S(e.id).tags ?? []).includes(`酸`));
    if (e.length === 0)
      return n === `ut` && i.tools.length ? [...i.tools].sort((e, t) => z(e) - z(t))[0].uid : null;
    let t = e.filter((e) => R(i, e) <= r).sort((e, t) => o(i, t) - o(i, e));
    if (t.length) return t[0].uid;
    if (n === `ut`) {
      let e = i.tools.filter((e) => z(e) <= r);
      if (e.length) return e[0].uid;
    }
    return e.sort((e, t) => o(i, t) - o(i, e))[0].uid;
  }
  if (n === `weak`) {
    let e = i.units.filter((e) => L(e) > 0).sort((e, t) => L(t) - L(e));
    return e.length ? e[0].uid : null;
  }
  if (n === `own` || n === `ownMetal`) {
    let e = a.units
      .filter((e) => e.dmg > 0 && (n === `own` || (S(e.id).tags ?? []).includes(`金属`)))
      .sort((e, t) => t.dmg - e.dmg);
    return e.length ? e[0].uid : null;
  }
  if (n === `buff`) {
    let e = [...a.units].sort((e, t) => o(a, t) - o(a, e));
    return e.length ? e[0].uid : null;
  }
  if (n === `atk`) {
    let e = a.units.filter((e) => !e.attacked && !e.sick).sort((e, t) => L(t) - L(e));
    return e.length ? e[0].uid : (a.units[0]?.uid ?? null);
  }
  return null;
}
function V(e, t, n) {
  return n == null ? void 0 : e.players[t].units.find((e) => e.uid === n);
}
function H(e, t, n, r, i) {
  let a = 0,
    o = (n, r) => (a < i.length ? i[a++] : At(e, t, n, r)),
    s = e.players[t],
    c = 1 - t,
    l = e.players[c];
  for (let i of n.fx)
    if (i.on === r)
      for (let n of i.do) {
        if (e.finished) return;
        jt(e, t, c, s, l, n, o);
      }
  Et(e);
}
function jt(e, t, n, r, i, a, o) {
  let s = String(a[0]),
    c = Number(a[1] ?? 0);
  switch (s) {
    case `dmg`: {
      let t = String(a[2]);
      if (t === `U`) {
        for (let t of [...i.units]) i.units.includes(t) && B(e, n, t, c, !1);
        break;
      }
      if (t === `P`) {
        kt(e, n, c);
        break;
      }
      let r = o(t === `acid` ? `acid` : t, c);
      if (r == null) break;
      let s = St(e, r);
      if (!s || s.pi !== n) break;
      if (s.u) {
        if (t === `acid` && !(S(s.u.id).tags ?? []).includes(`酸`)) break;
        B(e, n, s.u, c, !1);
      } else s.t && t === `ut` && Ot(e, n, s.t, c);
      break;
    }
    case `weak`: {
      if (a[2] === `U`) {
        for (let e of i.units) e.atkMod -= c;
        break;
      }
      let t = V(e, n, o(`weak`, c));
      t && (t.atkMod -= c);
      break;
    }
    case `draw`:
      for (let t = 0; t < c; t++) P(e, r);
      break;
    case `heal`: {
      let n = String(a[2]);
      if (n === `ownAll`) {
        for (let e of r.units) e.dmg = Math.max(0, e.dmg - c);
        break;
      }
      let i = V(e, t, o(n, c));
      i && (n !== `ownMetal` || (S(i.id).tags ?? []).includes(`金属`)) && (i.dmg = Math.max(0, i.dmg - c));
      break;
    }
    case `hpP`:
      r.hp = Math.min(b.hp, r.hp + c);
      break;
    case `energy`:
      r.energy += c;
      break;
    case `search`: {
      let e = r.deck.findIndex((e) => S(e).name === a[1]);
      e >= 0 && r.hand.push(r.deck.splice(e, 1)[0]);
      break;
    }
    case `buffHp`: {
      let n = V(e, t, o(`buff`, c));
      n && (n.hpMod += (S(n.id).tags ?? []).includes(String(a[3])) ? Number(a[2]) : c);
      break;
    }
    case `atkTmp`: {
      let n = V(e, t, o(`atk`, c));
      n && (n.tmpAtk += c);
      break;
    }
    case `filter`: {
      let t = o(`filter`, 0),
        n = t != null && t >= 0 ? t : -1;
      if (t == null) {
        let e = r.hand
          .map((e, t) => ({ j: t, c: S(e).cost ?? 0 }))
          .filter((e) => e.c > r.zone.length + 1)
          .sort((e, t) => t.c - e.c);
        e.length && (n = e[0].j);
      }
      n >= 0 && n < r.hand.length && (F(r, r.hand.splice(n, 1)[0]), P(e, r));
      break;
    }
    case `killHp`: {
      let t = o(`ut`, c);
      if (t == null) break;
      let r = St(e, t);
      if (!r || r.pi !== n) break;
      r.u && R(i, r.u) <= c ? Dt(e, n, r.u) : r.t && z(r.t) <= c && Ot(e, n, r.t, 99);
      break;
    }
    case `neutral`: {
      let t = V(e, n, o(i.units.filter((e) => (S(e.id).tags ?? []).includes(`酸`)).length ? `acid` : `u`, c));
      if (!t) break;
      B(e, n, t, (S(t.id).tags ?? []).includes(`酸`) ? Number(a[2] ?? c) : c, !1);
      break;
    }
    case `dmgMetal`: {
      let t = r.units.some((e) => (S(e.id).tags ?? []).includes(`金属`)) ? Number(a[2]) : c,
        i = V(e, n, o(`u`, t));
      i && B(e, n, i, t, !1);
      break;
    }
    case `ifTagP`:
      r.units.some((e) => (S(e.id).tags ?? []).includes(String(a[1]))) && kt(e, n, Number(a[2]));
  }
}
function U(e, t) {
  if (e.finished) return `試合は終わっています`;
  let n = M(e);
  switch (t.t) {
    case `mull`:
      return n.turns === 1 && !n.acted && !n.mulled ? null : `引き直しは最初のターンの最初だけ`;
    case `place`:
      return n.placed ? `置き場には1ターンに1枚` : t.h >= 0 && t.h < n.hand.length ? null : `手札がない`;
    case `play`: {
      let e = n.hand[t.h];
      if (e == null) return `手札がない`;
      let r = S(e);
      return r.kind === `cat`
        ? `触媒は合成のときだけ使える`
        : (r.cost ?? 0) > n.energy
          ? `エネルギーが足りない`
          : r.kind === `sub` && n.units.length >= b.benchUnits
            ? `実験台がいっぱい`
            : r.kind === `tool` && n.tools.length >= b.benchTools
              ? `器具の置き場がいっぱい`
              : null;
    }
    case `synth`:
      return W(e, t) ? null : Mt;
    case `atk`: {
      let r = n.units.find((e) => e.uid === t.u);
      if (!r) return `攻撃するカードがない`;
      if (r.attacked) return `このターンはもう攻撃した`;
      if (r.sick && !w(S(r.id), `haste`)) return `出したターンは攻撃できない`;
      if (L(r) <= 0) return `攻撃力が0`;
      let i = j(e, e.cur);
      if (t.tg === -1) return yt(i) ? `【守り】を先に倒す` : null;
      let a = St(e, t.tg);
      return !a || a.pi === e.cur
        ? `攻撃する相手がいない`
        : yt(i) && !(a.u && bt(a.u))
          ? `【守り】を先に倒す`
          : null;
    }
    case `draw`:
      return n.drew ? `1ターンに1回` : n.energy < b.drawCost ? `エネルギーが足りない` : null;
    case `end`:
      return null;
  }
}
var Mt = ``;
function W(e, t) {
  let n = M(e),
    r = (e) => ((Mt = e), null);
  if (n.synthLeft <= 0) return r(`このターンはもう合成した`);
  let i = n.pile.find((e) => e === t.p);
  if (!i) return r(`合成の束にない`);
  let a = S(i),
    o = a.recipes?.[t.r];
  if (!o) return r(`材料の組み合わせがない`);
  let s = [...new Set(t.cats ?? [])],
    c = 0,
    l = new Set(),
    u = 0;
  for (let e of s) {
    let t = n.hand[e];
    if (t == null || S(t).kind !== `cat`) return r(`触媒がない`);
    c += S(t).cost ?? 0;
    for (let e of S(t).fx)
      for (let t of e.do) (l.add(String(t[0])), t[0] === `drawAfter` && (u += Number(t[1])));
  }
  let d = [];
  for (let e of [...new Set(t.mats)]) {
    let t = n.units.find((t) => t.uid === e);
    if (!t) return r(`材料が実験台にない`);
    d.push(t);
  }
  let f = null;
  if (t.hm != null) {
    let e = n.hand[t.hm];
    if (e == null || s.includes(t.hm)) return r(`手札の材料がない`);
    let i = S(e);
    if (i.kind !== `sub`) return r(`手札から使えるのは物質だけ`);
    ((f = t.hm), (c += i.cost ?? 0));
  }
  let p = [...o.mats],
    m = [...d.map((e) => S(e.id).name), ...(f == null ? [] : [S(n.hand[f]).name])];
  for (let e of m) {
    let t = p.indexOf(e);
    if (t < 0) return r(`${e}はこの合成の材料ではない`);
    p.splice(t, 1);
  }
  return p.length > +!!l.has(`lessMat`)
    ? r(`材料が足りない：` + p.join(`・`))
    : m.length === 0
      ? r(`材料が足りない`)
      : o.mark && !xt(n).has(o.mark) && !l.has(`markAny`)
        ? r(`器具のしるし（${o.mark}）がない`)
        : c > n.energy
          ? r(`エネルギーが足りない`)
          : n.units.length - d.length + 1 > b.benchUnits
            ? r(`実験台がいっぱい`)
            : { prod: a, matUnits: d, handMat: f, cats: s, cost: c, fx: l, draw: u };
}
function Nt(e, t) {
  let n = U(e, t);
  if (n) throw Error(n);
  let r = e.cur,
    i = M(e);
  switch ((j(e, r), t.t !== `end` && t.t !== `mull` && (i.acted = !0), t.t)) {
    case `mull`: {
      i.mulled = !0;
      let t = i.hand.length;
      (i.deck.push(...i.hand), (i.hand = []), ht(e, i.deck));
      for (let n = 0; n < t; n++) P(e, i);
      N(e, `${i.name}：手札を引き直した`);
      break;
    }
    case `place`:
      (i.zone.push(i.hand.splice(t.h, 1)[0]), (i.placed = !0), i.stats.placed++, b.placeDraw && P(e, i));
      break;
    case `play`: {
      let n = i.hand.splice(t.h, 1)[0],
        a = S(n);
      ((i.energy -= a.cost ?? 0),
        i.stats.played.push(n),
        N(e, `${i.name}：${a.name}`),
        a.kind === `sub`
          ? (i.units.push({
              uid: ++e.uid,
              id: n,
              dmg: 0,
              atkMod: 0,
              hpMod: 0,
              tmpAtk: 0,
              sick: !0,
              attacked: !1,
            }),
            H(e, r, a, `play`, t.tg ?? []))
          : a.kind === `tool`
            ? (i.tools.push({ uid: ++e.uid, id: n, dmg: 0 }), H(e, r, a, `play`, t.tg ?? []))
            : (H(e, r, a, `play`, t.tg ?? []), F(i, n)));
      break;
    }
    case `synth`: {
      let n = W(e, t);
      ((i.energy -= n.cost), i.synthLeft--, n.fx.has(`extraSynth`) && i.synthLeft++);
      let a = [...n.cats, ...(n.handMat == null ? [] : [n.handMat])]
        .sort((e, t) => t - e)
        .map((e) => ({ i: e, id: i.hand.splice(e, 1)[0] }));
      for (let e of a) (i.stats.played.push(e.id), F(i, e.id));
      for (let t of n.matUnits) {
        i.units.splice(i.units.indexOf(t), 1);
        let n = S(t.id);
        (n.kind === `prod` ? i.pile.push(t.id) : F(i, t.id), H(e, r, n, `consumed`, []));
      }
      i.pile.splice(i.pile.indexOf(n.prod.id), 1);
      let o = {
        uid: ++e.uid,
        id: n.prod.id,
        dmg: 0,
        atkMod: 0,
        hpMod: 0,
        tmpAtk: 0,
        sick: !n.fx.has(`hasteProd`),
        attacked: !1,
      };
      (i.units.push(o),
        i.stats.synth[n.prod.stage ?? 1]++,
        i.stats.made.push(n.prod.id),
        N(e, `${i.name}：合成 → ${n.prod.name}`),
        n.prod.bp && i.hand.push(C(n.prod.bp).id + `*`),
        H(e, r, n.prod, `play`, t.tg ?? []));
      for (let t = 0; t < n.draw; t++) P(e, i);
      break;
    }
    case `atk`: {
      let n = i.units.find((e) => e.uid === t.u),
        a = L(n);
      if (((n.attacked = !0), i.stats.attacks++, t.tg === -1))
        (kt(e, 1 - r, a), N(e, `${i.name}の${S(n.id).name}が攻撃：体力に${a}`));
      else {
        let n = St(e, t.tg);
        (i.stats.unitAttacks++, n.u ? B(e, 1 - r, n.u, a, !0) : n.t && Ot(e, 1 - r, n.t, a));
      }
      Et(e);
      break;
    }
    case `draw`:
      ((i.energy -= b.drawCost), (i.drew = !0), i.stats.drawPaid++, P(e, i));
      break;
    case `end`:
      wt(e, t.disc ?? []);
  }
}
function Pt(e) {
  let t = M(e),
    n = [];
  if (t.synthLeft <= 0) return n;
  let r = new Set();
  for (let i of t.pile)
    r.has(i) ||
      (r.add(i),
      S(i).recipes.forEach((r, a) => {
        let o = new Set(),
          s = [],
          c,
          l = !0;
        for (let e of r.mats) {
          let n = t.units.find((t) => !o.has(t.uid) && S(t.id).name === e);
          if (n) (o.add(n.uid), s.push(n.uid));
          else {
            if (c === void 0) {
              let n = t.hand.findIndex((t) => S(t).name === e && S(t).kind === `sub`);
              if (n >= 0) {
                c = n;
                continue;
              }
            }
            l = !1;
            break;
          }
        }
        if (!l) return;
        let u = { t: `synth`, p: i, r: a, mats: s, hm: c };
        W(e, u) && n.push(u);
      }));
  return n;
}
var Ft = { zoneTarget: 6 },
  It = [];
function Lt(e, t) {
  (Nt(e, t), It.push(t));
}
var G = (e) =>
  (e.atk ?? 0) * 1.3 +
  (e.hp ?? 0) +
  (e.kind === `prod` ? 3 + 2 * (e.stage ?? 0) : 0) +
  +!!w(e, `guard`) +
  +!!w(e, `haste`) +
  e.fx.filter((e) => e.on === `turn`).length * 3;
function Rt(e) {
  let t = new Map();
  for (let n of new Set(e.pile)) {
    let r = S(n);
    for (let n of r.recipes ?? []) {
      let i = [...e.units.map((e) => S(e.id).name)],
        a = n.mats.filter((e) => {
          let t = i.indexOf(e);
          return t >= 0 ? (i.splice(t, 1), !1) : !0;
        }),
        o = 2 + 2 * (r.stage ?? 1) - a.length * 1.5;
      for (let e of a) t.set(e, Math.max(t.get(e) ?? 0, o));
    }
  }
  return t;
}
function zt(e) {
  let t = new Set();
  for (let n of new Set(e.pile)) for (let e of S(n).recipes ?? []) e.mark && t.add(e.mark);
  return t;
}
function Bt(e, t, n) {
  let r = S(n),
    i = Rt(t),
    a = 0;
  return (
    r.kind === `sub`
      ? (a = G(r) / 2 + (i.get(r.name) ?? 0))
      : r.kind === `tool`
        ? (a =
            (r.mark && zt(t).has(r.mark) && !xt(t).has(r.mark) ? 6 : 2) +
            (t.tools.length >= b.benchTools ? -4 : 0))
        : r.kind === `rea`
          ? (a = 3 + (r.cost ?? 0) * 0.5)
          : r.kind === `cat` && (a = 2.5),
    (r.cost ?? 0) > t.zone.length + 2 && (a -= 2),
    a
  );
}
function Vt(e) {
  let t = M(e),
    n = Pt(e),
    r = (e) =>
      t.hand.findIndex((t) => S(t).kind === `cat` && S(t).fx.some((t) => t.do.some((t) => t[0] === e))),
    i = [],
    a = r(`markAny`),
    o = r(`lessMat`);
  if (a >= 0 || o >= 0)
    for (let e of new Set(t.pile))
      S(e).recipes.forEach((n, r) => {
        let s = new Set(),
          c = [],
          l = 0,
          u;
        for (let e of n.mats) {
          let n = t.units.find((t) => !s.has(t.uid) && S(t.id).name === e);
          if (n) (s.add(n.uid), c.push(n.uid));
          else {
            if (u === void 0) {
              let n = t.hand.findIndex((t) => S(t).name === e && S(t).kind === `sub`);
              if (n >= 0) {
                u = n;
                continue;
              }
            }
            l++;
          }
        }
        let d = [];
        if (l === 1 && o >= 0) d.push(o);
        else if (l > 0) return;
        if (n.mark && !xt(t).has(n.mark)) {
          if (a < 0) return;
          d.push(a);
        }
        d.length && i.push({ t: `synth`, p: e, r, mats: c, hm: u, cats: d });
      });
  let s = [...n, ...i].filter((t) => W(e, t));
  if (!s.length) return !1;
  let c = (t) => {
    let n = W(e, t),
      r = n.matUnits.reduce((e, t) => e + G(S(t.id)) * 0.5, 0);
    return G(n.prod) - r - n.cost * 0.8;
  };
  s.sort((e, t) => c(t) - c(e));
  let l = s[0];
  if (c(l) < 0) return !1;
  let u = W(e, l),
    d = t.energy - u.cost,
    f = [...(l.cats ?? [])],
    p = (e) => {
      let n = t.hand.findIndex(
        (t, n) =>
          !f.includes(n) &&
          n !== l.hm &&
          S(t).kind === `cat` &&
          S(t).fx.some((t) => t.do.some((t) => t[0] === e)),
      );
      n >= 0 && (S(t.hand[n]).cost ?? 0) <= d && (f.push(n), (d -= S(t.hand[n]).cost ?? 0));
    };
  (s.length > 1 && p(`extraSynth`),
    L({ id: u.prod.id, atkMod: 0, tmpAtk: 0 }) >= 4 && p(`hasteProd`),
    t.hand.length <= 3 && p(`drawAfter`));
  let m = { ...l, cats: f };
  return (W(e, m) ? Lt(e, m) : Lt(e, l), !0);
}
function Ht(e) {
  let t = M(e),
    n = j(e, e.cur),
    r = Rt(t),
    i = zt(t),
    a = null;
  return (
    t.hand.forEach((o, s) => {
      let c = S(o),
        l = c.cost ?? 0;
      if (c.kind === `cat` || l > t.energy) return;
      let u = -1;
      if (c.kind === `sub`) {
        if (t.units.length >= b.benchUnits) return;
        u = G(c) + (r.get(c.name) ?? 0) * 1.5 - l * 0.6;
      } else if (c.kind === `tool`) {
        if (t.tools.length >= b.benchTools || t.tools.some((e) => S(e.id).name === c.name)) return;
        u =
          (c.mark && i.has(c.mark) && !xt(t).has(c.mark) ? 8 : 1) +
          c.fx.filter((e) => e.on === `turn` || e.on === `static`).length * 2 -
          l * 0.5;
      } else c.kind === `rea` && (u = Ut(e, t, n, c) - l * 0.5);
      u > 0 && (!a || u > a.v) && (a = { a: { t: `play`, h: s }, v: u });
    }),
    a ? a.a : null
  );
}
function Ut(e, t, n, r) {
  let i = 0;
  for (let e of r.fx)
    for (let r of e.do) {
      let e = r[0],
        a = Number(r[1] ?? 0);
      if (e === `dmg` && r[2] === `U`)
        i += n.units.reduce((e, t) => e + (R(n, t) <= a ? G(S(t.id)) : a), 0) * 0.8;
      else if (e === `dmg` || e === `dmgMetal`) {
        let o =
            e === `dmgMetal` && t.units.some((e) => (S(e.id).tags ?? []).includes(`金属`)) ? Number(r[2]) : a,
          s = n.units.filter((e) => R(n, e) <= o).map((e) => G(S(e.id)));
        i += s.length ? Math.max(...s) : n.units.length ? o * 0.6 : r[2] === `ut` && n.tools.length ? 2 : 0;
      } else if (e === `neutral`) {
        let e = Number(r[2] ?? a),
          t = n.units
            .filter((t) => R(n, t) <= ((S(t.id).tags ?? []).includes(`酸`) ? e : a))
            .map((e) => G(S(e.id)));
        i += t.length ? Math.max(...t) : n.units.length ? a * 0.6 : 0;
      } else if (e === `killHp`) {
        let e = n.units.filter((e) => R(n, e) <= a).map((e) => G(S(e.id)));
        i += e.length ? Math.max(...e) : 0;
      } else
        e === `draw`
          ? (i += t.hand.length <= 4 ? 2.5 * a : +a)
          : e === `heal`
            ? (i += t.units.reduce((e, t) => e + t.dmg, 0) > 2 ? 3 : 0)
            : e === `buffHp`
              ? (i += t.units.length ? 3 : 0)
              : e === `ifTagP`
                ? (i += t.units.some((e) => (S(e.id).tags ?? []).includes(String(r[1])))
                    ? Number(r[2]) * 1.5
                    : 0)
                : e === `filter` && (i += 0.5);
    }
  return i;
}
function Wt(e) {
  let t = e.cur,
    n = M(e),
    r = j(e, t);
  for (let t = 0; t < 20 && !e.finished; t++) {
    let t = n.units
      .filter((e) => !e.attacked && (!e.sick || w(S(e.id), `haste`)) && L(e) > 0)
      .sort((e, t) => L(t) - L(e));
    if (!t.length) return;
    let i = t.reduce((e, t) => e + L(t), 0),
      a = t[0],
      o;
    if (yt(r)) o = r.units.filter(bt).sort((e, t) => R(r, e) - R(r, t))[0].uid;
    else if (i >= r.hp) o = -1;
    else {
      let e = r.hp / Math.max(1, i),
        t = r.units.reduce((e, t) => e + L(t), 0),
        s = n.hp / Math.max(1, t),
        c = r.units.filter((e) => R(r, e) <= L(a)).sort((e, t) => G(S(t.id)) - G(S(e.id)))[0],
        l = e + 0.5 < s;
      if (c && (!l || L(c) >= 3) && (G(S(c.id)) >= 5 || S(c.id).kind === `prod`)) o = c.uid;
      else {
        let e = r.tools
          .filter((e) => z(e) <= L(a))
          .sort((e, t) => (S(t.id).cost ?? 0) - (S(e.id).cost ?? 0))[0];
        o = e && !l && (S(e.id).cost ?? 0) >= 3 ? e.uid : -1;
      }
    }
    let s = { t: `atk`, u: a.uid, tg: o };
    U(e, s) ? (a.attacked = !0) : Lt(e, s);
  }
}
function Gt(e, t = Ft) {
  It = [];
  let n = e.cur,
    r = M(e),
    i = (t) => Lt(e, t);
  r.turns !== 1 ||
    r.acted ||
    r.mulled ||
    r.hand.some((e) => S(e).kind === `sub` && (S(e).cost ?? 0) <= 1) ||
    i({ t: `mull` });
  for (let t = 0; t < 30 && !e.finished && e.cur === n; t++) {
    let t = e.uid + e.log.length + r.hand.length + r.energy;
    if (Vt(e)) continue;
    let n = Ht(e);
    if (n) i(n);
    else if (!r.drew && r.energy >= b.drawCost && r.hand.length <= 3) i({ t: `draw` });
    else {
      if (t === e.uid + e.log.length + r.hand.length + r.energy) break;
      break;
    }
  }
  return (
    !e.finished && e.cur === n && Wt(e),
    !e.finished &&
      e.cur === n &&
      !r.placed &&
      r.zone.length < t.zoneTarget &&
      r.hand.length &&
      i({ t: `place`, h: r.hand.map((t, n) => ({ i: n, v: Bt(e, r, t) })).sort((e, t) => e.v - t.v)[0].i }),
    !e.finished && e.cur === n && i({ t: `end` }),
    It
  );
}
var K = (e) =>
    e.replace(
      /[&<>"']/g,
      (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` })[e],
    ),
  q = (e, t = ``) => {
    let n = document.createElement(`div`);
    return ((n.className = e), (n.innerHTML = t), document.body.appendChild(n), n);
  },
  Kt = (e) => new Promise((t) => setTimeout(t, e));
function J(e = 8, t = 380) {
  let n = document.getElementById(`app`);
  if (!n) return;
  let r = [];
  for (let t = 0; t < 7; t++) {
    let n = e * (1 - t / 7);
    r.push({ transform: `translate(${(Math.random() - 0.5) * 2 * n}px,${(Math.random() - 0.5) * 2 * n}px)` });
  }
  (r.push({ transform: `translate(0,0)` }), n.animate(r, { duration: t, easing: `linear` }));
}
function Y(e, t = `#ffd66b`, n = 1) {
  let r = e.left + e.width / 2,
    i = e.top + e.height / 2,
    a = q(`fxp-ring`);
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
  let o = q(`fxp-flash`);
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
function qt(e, t, n = `#ff4d4d`) {
  let r = q(`fxp-num`, K(t));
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
function Jt(e, t = `破壊！`) {
  let n = q(`fxp-stamp`, K(t));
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
function X(e, t = 18, n = [`#ffd66b`, `#fff4c2`, `#7dd3fc`, `#f0abfc`]) {
  let r = e.left + e.width / 2,
    i = e.top + e.height / 2;
  for (let e = 0; e < t; e++) {
    let t = q(`fxp-spark`);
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
function Yt(e = 450, t = `#fff`) {
  let n = q(`fxp-white`);
  ((n.style.background = t),
    (n.animate([{ opacity: 0.95 }, { opacity: 0 }], { duration: e, easing: `ease-out` }).onfinish = () =>
      n.remove()));
}
function Xt(e = `#ffd66b`) {
  for (let t = 0; t < 3; t++) {
    let n = q(`fxp-wave`);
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
async function Zt(e = 7) {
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
      a = q(`fxp-spark`);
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
          let n = q(`fxp-spark big`);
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
      await Kt(380 + Math.random() * 250));
  }
}
async function Qt(e, t, n) {
  let r = q(
    `fxp-vs chem`,
    `<div class="fxp-vs-bands">${e.map((e, t) => `<div class="fxp-band b${t % 4}" style="--i:${t}"><span>${K(e)}</span></div>`).join(`<div class="fxp-vsword">VS</div>`)}</div>
    <div class="fxp-vs-field">${K(t)}</div><div class="fxp-vs-go">対戦開始！<small>${K(n)}</small></div>`,
  );
  (r.addEventListener(`click`, () => r.classList.add(`out`)),
    await Kt(2300),
    r.classList.add(`out`),
    await Kt(320),
    r.remove());
}
async function $t(e, t = `カードを出して、合成して、攻撃しよう`, n = !1) {
  document.querySelector(`.fxp-myturn`)?.remove();
  let r = q(
    `fxp-myturn chem${e ? `` : ` still`}`,
    `<div class="fxp-mt-band"></div><div class="fxp-mt-text">あなたのターン！</div><div class="fxp-mt-sub">${K(t)}</div>`,
  );
  (document.body.classList.add(`myturn-glow`, `chem-glow`),
    setTimeout(() => document.body.classList.remove(`myturn-glow`, `chem-glow`), 3200),
    e &&
      (Xt(`#5ff2c8`),
      setTimeout(
        () =>
          X(new DOMRect(innerWidth / 2 - 10, innerHeight * 0.42 - 10, 20, 20), 28, [
            `#5ff2c8`,
            `#bdf7ea`,
            `#ffd66b`,
            `#9fe8ff`,
          ]),
        180,
      ),
      J(6, 300)));
  let i = !1,
    a = () => {
      i || ((i = !0), r.classList.add(`out`), setTimeout(() => r.remove(), 300));
    };
  (r.addEventListener(`click`, a),
    n
      ? (r.classList.add(`stay`),
        r.insertAdjacentHTML(`beforeend`, `<div class="fxp-mt-tap">タップしてはじめる</div>`),
        await new Promise((e) => r.addEventListener(`click`, () => e())))
      : (await Kt(1900), a()));
}
async function en(e) {
  let t = q(`fxp-oppturn`, `<span>${K(e)}のターン</span>`);
  (await t.animate(
    [
      { transform: `translateX(-110%) skewY(-3deg)`, opacity: 0 },
      { transform: `translateX(0) skewY(-3deg)`, opacity: 1, offset: 0.25 },
      { transform: `translateX(0) skewY(-3deg)`, opacity: 1, offset: 0.75 },
      { transform: `translateX(110%) skewY(-3deg)`, opacity: 0 },
    ],
    { duration: 1200, easing: `cubic-bezier(.3,.9,.4,1)` },
  ).finished,
    t.remove());
}
function tn(e, t) {
  let n = e >= 3 ? `#ffd66b` : e === 2 ? `#e6f0ff` : `#ff9d5c`,
    r = new DOMRect(innerWidth / 2 - 10, innerHeight * 0.45 - 10, 20, 20);
  (Yt(e >= 3 ? 650 : 380, e >= 3 ? `#fff6d0` : `#ffffff`),
    Xt(n),
    X(r, 16 + e * 10, [n, `#ffffff`, `#5ff2c8`, `#9fe8ff`]),
    e >= 2 && J(e * 4, 420));
  let i = q(`fxp-synth s${e}`, `<b>合成成功！</b><span>${`★`.repeat(e)} ${K(t)}</span>`);
  i.animate(
    [
      { transform: `translate(-50%,-50%) scale(2.4)`, opacity: 0 },
      { transform: `translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.2 },
      { transform: `translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.8 },
      { transform: `translate(-50%,-60%) scale(.95)`, opacity: 0 },
    ],
    { duration: 1500, easing: `cubic-bezier(.2,1.4,.4,1)` },
  ).onfinish = () => i.remove();
}
async function nn(e, t) {
  let n = q(
    `fxp-result ${t ? `draw` : e ? `win` : `lose`}`,
    `<b>${t ? `引き分け` : e ? `勝利！` : `敗北…`}</b>`,
  );
  (e && (Yt(500, `#fff6d0`), Xt(`#ffd66b`), J(10, 500)),
    await n.animate(
      [
        { transform: `translate(-50%,-50%) scale(3)`, opacity: 0 },
        { transform: `translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.25 },
        { transform: `translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.85 },
        { transform: `translate(-50%,-50%) scale(1.05)`, opacity: 0 },
      ],
      { duration: 1900, easing: `cubic-bezier(.2,1.5,.4,1)` },
    ).finished,
    n.remove());
}
function rn(e) {
  let t = [];
  for (let n of e.fx)
    if (n.on === `play`)
      for (let e of n.do) {
        let n = String(e[0]),
          r = Number(e[1] ?? 0),
          i = String(e[2] ?? ``);
        n === `dmg` && (i === `u` || i === `ut` || i === `acid`)
          ? t.push({ k: i, n: r, label: `${r}ダメージを与える相手のカード` })
          : n === `weak` && i !== `U`
            ? t.push({ k: `weak`, n: r, label: `攻撃力を${r}下げる相手のカード` })
            : n === `heal` && (i === `own` || i === `ownMetal`)
              ? t.push({ k: i, n: r, label: `回復する自分のカード` })
              : n === `buffHp`
                ? t.push({ k: `buff`, n: r, label: `体力を上げる自分のカード` })
                : n === `atkTmp`
                  ? t.push({ k: `atk`, n: r, label: `攻撃力を${r}上げる自分のカード` })
                  : n === `killHp`
                    ? t.push({ k: `kill`, n: r, label: `倒す相手のカード（残りの体力${r}以下）` })
                    : n === `neutral`
                      ? t.push({ k: `neutral`, n: r, label: `ダメージを与える相手のカード` })
                      : n === `dmgMetal`
                        ? t.push({ k: `u`, n: r, label: `ダメージを与える相手のカード` })
                        : n === `filter` &&
                          t.push({
                            k: `filter`,
                            n: r,
                            label: `捨てて1枚引く手札（捨てないなら「捨てない」）`,
                          });
      }
  return t;
}
var an = class {
  root;
  o;
  s;
  me;
  mode = null;
  busy = !1;
  ended = !1;
  hint = ``;
  constructor(e, t) {
    ((this.root = e),
      (this.o = t),
      (this.me = t.me),
      (this.s = _t(t.decks, t.names, t.seed)),
      Ve((e) => {
        for (let t of this.s.players) {
          let n = t.units.find((t) => t.uid === e);
          if (n) return { atk: L(n), hp: I(t, n), dmg: n.dmg };
          let r = t.tools.find((t) => t.uid === e);
          if (r) return { atk: 0, hp: S(r.id).hp ?? 1, dmg: r.dmg };
        }
      }),
      e.addEventListener(`click`, (e) => this.click(e)),
      this.begin());
  }
  get P() {
    return this.s.players[this.me];
  }
  get O() {
    return this.s.players[1 - this.me];
  }
  get myTurn() {
    return !this.s.finished && this.s.cur === this.me && !this.ended;
  }
  async begin() {
    if ((this.render(), this.o.link)) {
      let e = this.o.link;
      if (
        ((e.onPresence = () => this.renderTop()),
        (e.onRoomGone = () => {
          this.ended || v(`部屋がなくなりました`, !1);
        }),
        await e.start((e, t) => this.onRow(e, t)),
        this.render(),
        this.s.finished)
      ) {
        await this.finish();
        return;
      }
      await this.intro();
    } else (await this.intro(), await this.cpuLoop());
  }
  async intro() {
    if (!(this.s.turn > 1 || this.s.finished)) {
      if ((h(`turn`), g)) {
        let e =
          this.s.cur === this.me
            ? `あなたの先手（最初のターンは引きません）`
            : `${this.s.players[this.s.cur].name}の先手（あなたは手札が1枚多い）`;
        (await Qt([this.s.players[0].name, this.s.players[1].name], `⚗ 無機分野`, e),
          this.myTurn && (await this.turnBanner()));
      } else
        (await de(
          `vs`,
          `<div class="vs-field">⚗ 無機分野</div><div class="vs-row"><span>${T(this.s.players[0].name)}</span><i>VS</i><span>${T(this.s.players[1].name)}</span></div>
      <div class="vs-sub">${this.me === 0 ? `あなたが先手です（最初のターンは引きません）` : `あなたは後手です（手札が1枚多い）`}</div>`,
          1800,
        ),
          this.myTurn && (await this.turnBanner()));
    }
  }
  async turnBanner() {
    (h(`myturn`),
      g || this.o.link
        ? await $t(g, `${this.s.turn}ターン目 / ${b.turnLimit}・エネルギー ${this.P.energy}`, !!this.o.link)
        : await de(
            `myturn`,
            `<div class="mt-t">あなたのターン</div><div class="mt-s">${this.s.turn}ターン目 / ${b.turnLimit}・エネルギー ${this.P.energy}</div>`,
            1e3,
          ));
  }
  async onRow(e, t) {
    if (e.t === `act`) await this.apply(e.a, !t);
    else if (e.t === `resign`) {
      let n = Number(e.who);
      ((this.s.finished = !0),
        (this.s.winner = 1 - n),
        this.s.log.push(`${this.s.players[n].name}が降参した`),
        t ? this.render() : await this.finish());
    }
    t && this.render();
  }
  async doAct(e) {
    let t = U(this.s, e);
    if (t) (v(t, !1), h(`tap`));
    else {
      ((this.busy = !0), (this.mode = null), (this.hint = ``));
      try {
        this.o.link
          ? (await this.o.link.sendAct(e)) || v(`通信が混み合っています。もう一度どうぞ`, !1)
          : await this.apply(e, !0);
      } finally {
        ((this.busy = !1), this.render());
      }
      this.o.link || (await this.cpuLoop());
    }
  }
  async cpuLoop() {
    for (; this.o.cpu != null && this.s.cur === this.o.cpu && !this.s.finished && !this.ended;) {
      ((this.busy = !0), this.render());
      let e = Gt(structuredClone(this.s));
      for (let t of e) {
        if ((await te(500), this.ended)) return;
        await this.apply(t, !0);
      }
      ((this.busy = !1), this.render());
    }
  }
  async apply(e, t) {
    let n = this.s,
      r = n.cur,
      i = n.players[r];
    if (!t) {
      try {
        Nt(n, e);
      } catch (e) {
        console.warn(e);
      }
      return;
    }
    let a = this.snap(),
      o = n.cur;
    e.t === `atk` && (await this.lunge(e.u, e.tg));
    let s = null;
    if (e.t === `synth`) {
      let t = W(n, e);
      t &&
        (s = {
          mats: [...t.matUnits.map((e) => e.id), ...(t.handMat == null ? [] : [i.hand[t.handMat]])],
          p: t.prod.id,
          cats: t.cats.map((e) => i.hand[e]),
        });
    }
    let c = e.t === `play` ? i.hand[e.h] : null;
    try {
      Nt(n, e);
    } catch (e) {
      (v(e.message, !1), this.render());
      return;
    }
    (s ? await this.synthFx(s, r) : c && r !== this.me && (await this.playedFx(c, r)),
      e.t === `play` && h(S(c).kind === `rea` ? `glass` : `place`),
      e.t === `place` && h(`place`),
      e.t === `draw` && h(`pick`),
      e.t === `mull` && v(`${i.name}：手札を引き直した`, r === this.me),
      this.render(),
      this.diffFx(a, new Set(e.t === `synth` ? e.mats : [])),
      n.finished
        ? await this.finish()
        : n.cur !== o &&
          (n.cur === this.me
            ? await this.turnBanner()
            : (h(`turn`), g ? en(n.players[n.cur].name) : v(`${n.players[n.cur].name}のターン`, !1))));
  }
  snap() {
    let e = new Map();
    return (
      this.s.players.forEach((t, n) => {
        for (let r of t.units)
          e.set(r.uid, {
            dmg: r.dmg,
            life: R(t, r),
            hp: I(t, r),
            rect: this.rectOf(r.uid),
            mine: n === this.me,
          });
        for (let r of t.tools)
          e.set(r.uid, {
            dmg: r.dmg,
            life: z(r),
            hp: S(r.id).hp ?? 1,
            rect: this.rectOf(r.uid),
            mine: n === this.me,
          });
      }),
      { m: e, hp: this.s.players.map((e) => e.hp), hpRect: [0, 1].map((e) => this.hpRect(e)) }
    );
  }
  rectOf(e) {
    return this.root.querySelector(`[data-uid="${e}"]`)?.getBoundingClientRect();
  }
  hpRect(e) {
    return this.root.querySelector(`[data-hp="${e}"]`)?.getBoundingClientRect();
  }
  diffFx(e, t) {
    let n = new Map();
    this.s.players.forEach((e) => {
      for (let t of e.units) n.set(t.uid, R(e, t));
      for (let t of e.tools) n.set(t.uid, z(t));
    });
    let r = !1;
    for (let [i, a] of e.m) {
      let e = this.rectOf(i) ?? a.rect;
      if (!e) continue;
      if (!n.has(i)) {
        t.has(i) ||
          (ae(e),
          (r = !0),
          g &&
            (Jt(e, `破壊！`), X(e, 22, [`#ff6a5a`, `#ffd66b`, `#ffffff`, `#9fe8ff`]), Y(e, `#ff6a5a`, 1.4)));
        continue;
      }
      let o = a.life - n.get(i);
      o > 0
        ? g
          ? (Y(e, `#ff6a5a`, 1), qt(e, `-${o}`), X(e, 10, [`#ff6a5a`, `#ffd66b`, `#fff`]))
          : ie(e, `-${o}`)
        : o < 0 &&
          (g
            ? (qt(e, `+${-o}`, `#5ff2c8`), X(e, 14, [`#5ff2c8`, `#bdf7ea`, `#fff`]))
            : ie(e, `+${-o}`, `#5ff2c8`));
    }
    (r && (h(`explode`), h(`break`), g && J(10, 420)),
      this.s.players.forEach((t, n) => {
        let r = e.hp[n] - t.hp,
          i = this.hpRect(n) ?? e.hpRect[n];
        i &&
          r !== 0 &&
          (r > 0
            ? (h(`attack`),
              g
                ? (qt(i, `-${r}`),
                  Y(i, `#ff5a5a`, 1.6),
                  X(i, 16, [`#ff5a5a`, `#ffd66b`, `#fff`]),
                  J(Math.min(16, 4 + r * 2), 420),
                  n === this.me && Yt(320, `#ff2a2a`))
                : ie(i, `-${r}`))
            : g
              ? (qt(i, `+${-r}`, `#5ff2c8`), X(i, 14, [`#5ff2c8`, `#bdf7ea`]))
              : ie(i, `+${-r}`, `#5ff2c8`));
      }),
      this.s.players.forEach((t) => {
        for (let n of [...t.units, ...t.tools])
          if (!e.m.has(n.uid)) {
            let e = this.root.querySelector(`[data-uid="${n.uid}"]`);
            if ((e?.classList.add(`c2-enter`), e && g)) {
              let t = e.getBoundingClientRect();
              setTimeout(() => {
                (Y(t, `#5ff2c8`, 0.8), X(t, 10, [`#5ff2c8`, `#bdf7ea`, `#fff`]));
              }, 120);
            }
          }
      }));
  }
  async lunge(e, t) {
    let n = this.root.querySelector(`[data-uid="${e}"]`),
      r = t === -1 ? this.hpRect(1 - this.s.cur) : this.rectOf(t);
    if (!n || !r || !g) {
      h(`attack`);
      return;
    }
    let i = n.getBoundingClientRect(),
      a = (r.left + r.width / 2 - (i.left + i.width / 2)) * 0.75,
      o = (r.top + r.height / 2 - (i.top + i.height / 2)) * 0.75;
    ((n.style.zIndex = `20`),
      h(`attack`),
      n.animate(
        [
          { filter: `none` },
          { filter: `drop-shadow(0 0 14px #ffd66b) brightness(1.3)`, offset: 0.5 },
          { filter: `none` },
        ],
        { duration: 420 },
      ),
      setTimeout(() => {
        (Y(r, `#ffd66b`, 1.1), J(5, 220));
      }, 230),
      await n.animate(
        [
          { transform: `none` },
          { transform: `translate(${a * 0.12}px,${o * 0.12}px) scale(1.05)`, offset: 0.2 },
          { transform: `translate(${a}px,${o}px) scale(1.18) rotate(${a > 0 ? 6 : -6}deg)`, offset: 0.55 },
          { transform: `none` },
        ],
        { duration: 480, easing: `cubic-bezier(.5,0,.3,1)` },
      ).finished);
  }
  async synthFx(e, t) {
    (h(`synth`), e.cats.length && h(`cat`));
    let n = S(e.p),
      r = n.stage >= 3 ? `t-gold` : n.stage === 2 ? `t-silver` : `t-copper`,
      i = r === `t-gold` ? `#ffd66b` : r === `t-silver` ? `#e6f0ff` : `#ff9d5c`,
      a = S(e.p).recipes.find((t) => t.mats.length >= e.mats.length) ?? S(e.p).recipes[0],
      o = a.mark ? `<div class="sy-mark">${D[a.mark] ?? ``} ${T(a.mark)}</div>` : ``;
    (n.stage >= 3 && (se(400, `#fff6d0`), ce(`#ffd66b`)),
      await de(
        `synth ${r}`,
        `<div class="sy-who">${T(this.s.players[t].name)}の合成</div>
      <div class="sy-stage" style="--c:${i}">
        ${e.mats[0] ? `<div class="sy-m a">${O(e.mats[0])}</div>` : ``}${e.mats[1] ? `<div class="sy-m b">${O(e.mats[1])}</div>` : ``}
        ${e.cats[0] ? `<div class="sy-cat">${O(e.cats[0])}<span>💎触媒 → 捨て札</span></div>` : ``}
        <svg class="sy-flask" viewBox="0 0 120 150"><path d="M45 8 h30 M50 8 v42 L14 132 q-4 10 8 10 h76 q12 0 8 -10 L70 50 V8" fill="rgba(255,255,255,.06)" stroke="#bdf7ea" stroke-width="3"/>
          <path class="sy-liq" d="M28 104 L92 104 L104 132 q4 8 -6 8 H22 q-10 0 -6 -8 Z" fill="${i}" opacity=".55"/>
          ${Array.from({ length: 8 }, (e, t) => `<circle class="sy-bub" cx="${40 + ((t * 37) % 44)}" cy="130" r="${2 + (t % 3)}" fill="#fff" style="--d:${(t * 0.13).toFixed(2)}s"/>`).join(``)}</svg>
        <div class="sy-p">${O(e.p)}</div>
      </div>${o}
      <div class="sy-name">${T(n.name)}<small>${`★`.repeat(n.stage ?? 1)} ${n.stage}段目${n.bp ? `・副生成物「${T(n.bp)}」が手札に` : ``}</small></div>`,
        2300,
      ),
      g && (tn(n.stage ?? 1, n.name), h(`pts`)));
  }
  async playedFx(e, t) {
    let n = S(e);
    await de(
      `c2-played`,
      `<div class="pl-who">${T(this.s.players[t].name)}が${n.kind === `rea` ? `使った` : `出した`}</div><div class="pl-card">${O(e)}</div><div class="pl-text">${T(n.text)}</div>`,
      1300,
    );
  }
  async finish() {
    if (this.ended) return;
    ((this.ended = !0), this.render());
    let e = this.s.winner,
      t = e === this.me,
      n = e < 0;
    t ? (h(`win`), le(90), g ? Zt(8) : ue(5)) : h(`lose`);
    let r = this.P,
      i = this.O;
    g ? await nn(t, n) : await te(600);
    let a = document.createElement(`div`);
    ((a.className = `ch-sheetbg`),
      (a.innerHTML = `<div class="ch-sheet c2-result ${t ? `win` : n ? `draw` : `lose`}"><h2>${n ? `引き分け` : t ? `🏆 あなたの勝ち！` : `負け…`}</h2>
      <p class="c2-res-hp">体力　あなた ${r.hp}　／　${T(i.name)} ${i.hp}</p>
      <table class="c2-res"><tr><th></th><th>あなた</th><th>${T(i.name)}</th></tr>
      <tr><td>合成（1・2・3段目）</td><td>${r.stats.synth.slice(1).join(`・`)}</td><td>${i.stats.synth.slice(1).join(`・`)}</td></tr>
      <tr><td>相手の体力に与えたダメージ</td><td>${r.stats.faceDmg}</td><td>${i.stats.faceDmg}</td></tr>
      <tr><td>倒したカード</td><td>${r.stats.kills}</td><td>${i.stats.kills}</td></tr></table>
      <p class="ch-note">${T(this.s.log[this.s.log.length - 1] ?? ``)}</p>
      <button class="ch-sbtn gold" data-res="home">メニューへ</button><button class="ch-sbtn" data-res="look">盤面を見る</button></div>`),
      a.addEventListener(`click`, (e) => {
        let t = e.target.closest(`[data-res]`);
        t && (a.remove(), t.dataset.res === `home` && this.exit());
      }),
      document.body.appendChild(a));
  }
  exit() {
    ((this.ended = !0),
      this.o.link?.close(),
      document.querySelectorAll(`.ch-sheetbg, #c2-peek`).forEach((e) => e.remove()),
      this.o.onExit());
  }
  render() {
    let e = this.s,
      t = this.P,
      n = this.O,
      r = e.cur === this.me ? `あなたのターン` : `${T(n.name)}のターン`,
      i = this.targets(),
      a = (e, t) => (n) => {
        let r =
            t &&
            this.myTurn &&
            !this.mode &&
            !n.attacked &&
            (!n.sick || S(n.id).fx.some((e) => e.on === `static` && e.do.some((e) => e[0] === `haste`))) &&
            L(n) > 0,
          a = i.has(n.uid),
          o = this.mode?.t === `atk` && this.mode.u === n.uid,
          s = [
            n.sick && !r && t ? `sleep` : ``,
            bt(n) ? `guard` : ``,
            r ? `ready` : ``,
            a ? `tgt` : ``,
            o ? `sel` : ``,
            n.attacked ? `done` : ``,
          ].join(` `);
        return `<div class="c2-slot"${a ? ` data-act="tg" data-v="${n.uid}"` : r || o ? ` data-act="u" data-v="${n.uid}"` : ``}>${O(n.id, { uid: n.uid, atk: L(n), hp: I(e, n), dmg: n.dmg, cls: s })}</div>`;
      },
      o = (e) => {
        let t = i.has(e.uid);
        return `<div class="c2-slot tool"${t ? ` data-act="tg" data-v="${e.uid}"` : ``}>${O(e.id, { uid: e.uid, dmg: e.dmg, cls: t ? `tgt` : `` })}</div>`;
      },
      s = i.has(-1),
      c = (
        e,
        t,
        n,
      ) => `<div class="c2-hp${s && !n ? ` tgt` : ``}" data-hp="${t}"${s && !n ? ` data-act="tg" data-v="-1"` : ``}>
      <i style="width:${(Math.max(0, e.hp) / b.hp) * 100}%"></i><b>❤ ${e.hp}</b><small>/${b.hp}</small></div>`,
      l = (e, t) => `<div class="c2-piles">
      <button data-act="pile" data-v="${t ? `my-deck` : `op-deck`}">山札<b>${e.deck.length}</b></button>
      <button data-act="pile" data-v="${t ? `my-disc` : `op-disc`}">捨て札<b>${e.discard.length}</b></button>
      <button data-act="pile" data-v="${t ? `my-pile` : `op-pile`}">合成の束<b>${e.pile.length}</b></button>
      <button data-act="pile" data-v="${t ? `my-zone` : `op-zone`}">⚡置き場<b>${e.zone.length}</b></button></div>`,
      u = this.myTurn && t.turns === 1 && !t.acted && !t.mulled,
      d = t.hand.length,
      f = (d - 1) / 2,
      p = t.hand
        .map((e, t) => {
          let n = S(e);
          return `<div class="c2-hc${this.myTurn && !this.mode && n.kind !== `cat` && U(this.s, { t: `play`, h: t }) === null ? ` ok` : ``}" style="--r:${((t - f) * 3).toFixed(1)}deg;--y:${(Math.abs(t - f) * 3).toFixed(0)}px" data-act="h" data-v="${t}">${O(e)}</div>`;
        })
        .join(``),
      m = this.myTurn && t.synthLeft > 0 && t.pile.length > 0,
      h = this.o.link?.oppAbsent();
    ((this.root.innerHTML = `<div class="ch-battle c2${this.myTurn ? ` myturn` : ``}${this.busy ? ` busy` : ``}">
      <div class="c2-bar"><button class="ib" data-act="menu" title="メニュー">≡</button>
        <div class="c2-who opp"><b>${T(n.name)}</b>${h ? `<small class="warn">通信待ち</small>` : ``}<span>手札 ${n.hand.length}</span></div>
        ${c(n, 1 - this.me, !1)}</div>
      ${l(n, !1)}
      <div class="c2-field opp"><div class="c2-tools">${n.tools.map(o).join(``) || `<span class="c2-empty">器具なし</span>`}</div>
        <div class="c2-units">${n.units.map(a(n, !1)).join(``) || `<span class="c2-empty">実験台は空</span>`}</div></div>
      <div class="c2-mid"><span class="c2-turn${e.cur === this.me ? ` mine` : ``}">${r}</span><span class="c2-tn">${e.turn}/${b.turnLimit}</span>
        <span class="c2-hint">${T(this.hintText())}</span>${this.mode ? `<button class="c2-cancel" data-act="cancel">やめる</button>` : ``}
        ${u ? `<button class="c2-mull" data-act="mull">手札を引き直す</button>` : ``}</div>
      <div class="c2-field me"><div class="c2-units">${t.units.map(a(t, !0)).join(``) || `<span class="c2-empty">実験台（物質・合成物 ${b.benchUnits}枚まで）</span>`}</div>
        <div class="c2-tools">${t.tools.map(o).join(``) || `<span class="c2-empty">器具（${b.benchTools}つまで）</span>`}</div></div>
      <div class="c2-mebar">${c(t, this.me, !0)}<div class="c2-en" title="エネルギー（置き場の枚数だけ毎ターン）">${Array.from({ length: Math.max(t.zone.length, t.energy) }, (e, n) => `<i class="${n < t.energy ? `on` : ``}"></i>`).join(``)}<b>⚡${t.energy}</b></div>${l(t, !0)}</div>
      <div class="c2-hand" data-hover style="--n:${Math.max(5, d)}">${p}</div>
      <div class="c2-btns"><button class="ch-b synth" data-act="synth"${m ? `` : ` disabled`}>⚗ 合成</button>
        <button class="ch-b" data-act="draw"${this.myTurn && !t.drew && t.energy >= b.drawCost ? `` : ` disabled`}>1枚引く ⚡${b.drawCost}</button>
        <button class="ch-b end" data-act="end"${this.myTurn && !this.busy ? `` : ` disabled`}>ターン終了</button></div>
    </div>`),
      this.root.querySelectorAll(`.c2-field, .c2-units`).forEach((e) => e.setAttribute(`data-hover`, ``)));
  }
  renderTop() {
    this.ended || this.render();
  }
  hintText() {
    return this.hint
      ? this.hint
      : this.mode?.t === `atk`
        ? `攻撃する相手を選んでください（光っているもの）`
        : this.mode?.t === `tg`
          ? this.mode.p.label + `を選んでください`
          : this.s.finished
            ? `対戦は終わりました`
            : this.myTurn
              ? !this.P.placed && this.P.hand.length
                ? `手札を1枚、エネルギー置き場に伏せられます`
                : ``
              : this.busy
                ? `相手が考えています…`
                : `相手の番です`;
  }
  targets() {
    let e = new Set(),
      t = this.mode,
      n = this.O,
      r = this.P;
    if (!t) return e;
    if (t.t === `atk`) {
      let t = yt(n);
      for (let r of n.units) (!t || bt(r)) && e.add(r.uid);
      if (!t) {
        for (let t of n.tools) e.add(t.uid);
        e.add(-1);
      }
      return e;
    }
    let i = t.p.k,
      a = t.p.n,
      o = (e) => S(e).tags ?? [];
    return (
      (i === `u` || i === `weak` || i === `neutral`) && n.units.forEach((t) => e.add(t.uid)),
      i === `ut` && (n.units.forEach((t) => e.add(t.uid)), n.tools.forEach((t) => e.add(t.uid))),
      i === `acid` && n.units.filter((e) => o(e.id).includes(`酸`)).forEach((t) => e.add(t.uid)),
      i === `kill` &&
        (n.units.filter((e) => R(n, e) <= a).forEach((t) => e.add(t.uid)),
        n.tools.filter((e) => z(e) <= a).forEach((t) => e.add(t.uid))),
      (i === `own` || i === `buff` || i === `atk`) && r.units.forEach((t) => e.add(t.uid)),
      i === `ownMetal` && r.units.filter((e) => o(e.id).includes(`金属`)).forEach((t) => e.add(t.uid)),
      e
    );
  }
  click(e) {
    let t = e.target.closest(`[data-act]`);
    if (!t) return;
    let n = t.dataset.act,
      r = t.dataset.v ?? ``;
    if (n === `menu`) this.menuSheet();
    else if (n === `pile`) this.pileSheet(r);
    else if (n === `cancel`) {
      let e = this.mode;
      ((this.mode = null), this.render(), e?.t === `tg` && e.done(`cancel`));
    } else if (n === `tg` && this.mode) {
      let e = this.mode,
        t = Number(r);
      if (e.t === `atk`) {
        this.doAct({ t: `atk`, u: e.u, tg: t });
        return;
      }
      ((this.mode = null), this.render(), e.done(t));
    } else if (this.busy || !this.myTurn) n === `h` && Ge(this.P.hand[Number(r)]);
    else if ((h(`tap`), n === `u`)) {
      let e = Number(r);
      if (this.mode?.t === `atk` && this.mode.u === e) {
        ((this.mode = null), this.render());
        return;
      }
      ((this.mode = { t: `atk`, u: e }),
        this.render(),
        this.targets().size === 0 && ((this.mode = null), v(`攻撃できる相手がいません`, !1), this.render()));
    } else
      this.mode ||
        (n === `h`
          ? this.handSheet(Number(r))
          : n === `mull`
            ? confirm(`手札をすべて山札にもどして、同じ枚数を引き直しますか？（1回だけ）`) &&
              this.doAct({ t: `mull` })
            : n === `draw`
              ? this.doAct({ t: `draw` })
              : n === `synth`
                ? this.synthSheet()
                : n === `end` && this.endTurn());
  }
  async endTurn() {
    let e = this.P,
      t = e.hand.length - b.handMax;
    if (t > 0) {
      let e = await this.pickHand(`手札は${b.handMax}枚までです。捨てるカードを${t}枚選んでください`, t);
      if (!e) return;
      await this.doAct({ t: `end`, disc: e });
    } else
      (e.placed ||
        !e.hand.length ||
        confirm(`まだエネルギー置き場にカードを伏せていません。ターンを終えますか？`)) &&
        (await this.doAct({ t: `end` }));
  }
  sheet(e, t) {
    document.querySelector(`.ch-sheetbg`)?.remove();
    let n = document.createElement(`div`);
    ((n.className = `ch-sheetbg`),
      (n.innerHTML = `<div class="ch-sheet c2-sheet">${e}<button class="ch-btn ch-close">とじる</button></div>`));
    let r = () => n.remove();
    return (
      n.addEventListener(`click`, (e) => {
        let i = e.target;
        if (i === n || i.closest(`.ch-close`)) {
          r();
          return;
        }
        let a = i.closest(`[data-x]`);
        a && t && t(a, r);
      }),
      document.body.appendChild(n),
      n
    );
  }
  handSheet(e) {
    let t = this.P.hand[e],
      n = S(t),
      r = U(this.s, { t: `play`, h: e }),
      i = U(this.s, { t: `place`, h: e }),
      a = n.kind === `rea` ? `使う` : n.kind === `tool` ? `器具として置く` : `実験台に出す`,
      o =
        n.kind === `cat`
          ? `<p class="ch-note">💎 触媒は「⚗ 合成」のときに、いっしょに使えます。</p>`
          : `<button class="ch-sbtn gold" data-x="play"${r ? ` disabled` : ``}>${a}（⚡${n.cost ?? 0}）${r ? `<small>${T(r)}</small>` : ``}</button>`;
    this.sheet(
      `<div class="c2-hs">${O(t, { cls: `c2-noPeek` })}<div><h3>${T(n.name)}</h3><p>${T(n.text || `（効果なし）`)}</p></div></div>
      ${o}<button class="ch-sbtn" data-x="place"${i ? ` disabled` : ``}>⚡ エネルギー置き場に伏せる${i ? `<small>${T(i)}</small>` : `<small>次の自分のターンから毎ターン1エネルギー</small>`}</button>
      <button class="ch-sbtn" data-x="info">くわしい説明</button>`,
      async (r, i) => {
        let a = r.dataset.x;
        if ((i(), a === `info`)) Ge(t);
        else if (a === `place`) await this.doAct({ t: `place`, h: e });
        else if (a === `play`) {
          let t = await this.askTargets(rn(n), e);
          if (t === `cancel`) return;
          await this.doAct({ t: `play`, h: e, tg: t });
        }
      },
    );
  }
  async askTargets(e, t) {
    let n = [],
      r = [];
    for (let i of e) {
      if (i.k === `filter`) {
        let e = this.P.hand.map((e, t) => ({ id: e, i: t })).filter((e) => e.i !== t && !r.includes(e.i));
        if (!e.length) break;
        let a = await this.pickHand(
          i.label,
          1,
          e.map((e) => e.i),
          !0,
        );
        if (a === null) return `cancel`;
        if (a.length === 0) {
          n.push(-1);
          continue;
        }
        let o = a[0],
          s = o - +(t != null && t < o);
        ((s -= r.filter((e) => e < o).length), r.push(o), n.push(s));
        continue;
      }
      if (((this.mode = { t: `tg`, p: i, done: () => {} }), this.targets().size === 0)) {
        this.mode = null;
        break;
      }
      let e = await new Promise((e) => {
        ((this.mode.done = e), this.render());
      });
      if (e === `cancel`) return `cancel`;
      if (e == null) break;
      n.push(e);
    }
    return (this.render(), n);
  }
  pickHand(e, t, n, r = !1) {
    return new Promise((i) => {
      let a = new Set(),
        o = !1,
        s =
          () => `<h3>${T(e)}</h3><div class="c2-pick">${this.P.hand.map((e, t) => (n && !n.includes(t) ? `` : `<div class="c2-pk${a.has(t) ? ` on` : ``}" data-x="k" data-i="${t}">${O(e, { cls: `c2-noPeek` })}</div>`)).join(``)}</div>
        <button class="ch-sbtn gold" data-x="ok"${a.size === t ? `` : ` disabled`}>決める（${a.size}/${t}）</button>${r ? `<button class="ch-sbtn" data-x="none">捨てない</button>` : ``}`,
        c = this.sheet(s(), (e, n) => {
          if (e.dataset.x === `k`) {
            let n = Number(e.dataset.i);
            (a.has(n) ? a.delete(n) : a.size < t ? a.add(n) : t === 1 && (a.clear(), a.add(n)),
              (c.querySelector(`.ch-sheet`).innerHTML =
                s() + `<button class="ch-btn ch-close">とじる</button>`));
          } else
            (e.dataset.x === `ok` && ((o = !0), n(), i([...a])),
              e.dataset.x === `none` && ((o = !0), n(), i([])));
        });
      new MutationObserver((e, t) => {
        c.isConnected || (t.disconnect(), o || i(null));
      }).observe(document.body, { childList: !0 });
    });
  }
  cats = new Set();
  buildSynth(e, t) {
    let n = this.P,
      r = S(e).recipes[t],
      i = new Set(),
      a = [],
      o;
    [...this.cats].some((e) => S(n.hand[e]).fx.some((e) => e.do.some((e) => e[0] === `lessMat`)));
    let s = 0;
    for (let e of r.mats) {
      let t = n.units.filter((t) => !i.has(t.uid) && S(t.id).name === e).sort((e, t) => t.dmg - e.dmg)[0];
      if (t) (i.add(t.uid), a.push(t.uid));
      else {
        if (o === void 0) {
          let t = n.hand.findIndex((t, n) => S(t).name === e && S(t).kind === `sub` && !this.cats.has(n));
          if (t >= 0) {
            o = t;
            continue;
          }
        }
        s++;
      }
    }
    return { t: `synth`, p: e, r: t, mats: a, hm: o, cats: [...this.cats] };
  }
  synthSheet() {
    let e = this.P,
      t = e.hand.map((e, t) => ({ id: e, i: t })).filter((e) => S(e.id).kind === `cat`),
      n = e.units.map((e) => S(e.id).name),
      r = e.hand.filter((e) => S(e).kind === `sub`).map((e) => S(e).name),
      i = () => {
        let i = [...new Set(e.pile)]
          .map(S)
          .sort((e, t) => e.stage - t.stage)
          .map((t) =>
            t.recipes
              .map((i, a) => {
                let o = this.buildSynth(t.id, a),
                  s = U(this.s, o),
                  c = new Set([...n, ...r]),
                  l =
                    (o.hm == null ? 0 : (S(e.hand[o.hm]).cost ?? 0)) +
                    [...this.cats].reduce((t, n) => t + (S(e.hand[n]).cost ?? 0), 0);
                return `<div class="c2-sy${s ? `` : ` ok`}">${Ie(t, a, { small: !0, have: c })}
          <div class="c2-sy-go">${s ? `<small>${T(s)}</small>` : `<button class="ch-sbtn gold" data-x="go" data-p="${t.id}" data-r="${a}">合成する${l ? `（⚡${l}）` : ``}${o.hm == null ? `` : `<small>材料1つは手札から</small>`}</button>`}</div></div>`;
              })
              .join(``),
          )
          .join(``);
        return `<h2>⚗ 合成</h2><p class="ch-note">材料は自分の実験台から（1つまでは手札から。その物質のエネルギーを払う）。🔥⚡⬆ のしるしの合成は、その器具が要ります。合成は1ターンに${b.synthPerTurn}回。</p>
        ${t.length ? `<div class="c2-cats"><b>触媒もいっしょに使う：</b>${t.map((e) => `<button class="ch-opt${this.cats.has(e.i) ? ` on` : ``}" data-x="cat" data-i="${e.i}">💎${T(S(e.id).name)}（⚡${S(e.id).cost}）<small>${T(S(e.id).text)}</small></button>`).join(``)}</div>` : ``}
        ${i || `<p>合成の束が空です。</p>`}`;
      };
    this.cats.clear();
    let a = this.sheet(i(), async (e, t) => {
      if (e.dataset.x === `cat`) {
        let t = Number(e.dataset.i);
        (this.cats.has(t) ? this.cats.delete(t) : this.cats.add(t),
          (a.querySelector(`.ch-sheet`).innerHTML = i() + `<button class="ch-btn ch-close">とじる</button>`));
      } else if (e.dataset.x === `go`) {
        let n = this.buildSynth(e.dataset.p, Number(e.dataset.r));
        t();
        let r = await this.askTargets(rn(S(n.p)), null);
        if (r === `cancel`) return;
        await this.doAct({ ...n, tg: r });
      }
    });
  }
  pileSheet(e) {
    let t = e.startsWith(`my`),
      n = t ? this.P : this.O,
      r = e.slice(3),
      i = (e) => `<div class="c2-list">${e.map((e) => O(e)).join(``)}</div>`,
      a = ``;
    (r === `deck` &&
      (a = `<h2>${t ? `自分` : `相手`}の山札（${n.deck.length}枚）</h2><p class="ch-note">山札の順番は見えません。なくなったら、捨て札を切って山札にします。</p>${t ? i([...n.deck].sort()) : ``}`),
      r === `disc` && (a = `<h2>${t ? `自分` : `相手`}の捨て札（${n.discard.length}枚）</h2>${i(n.discard)}`),
      r === `pile` &&
        (a = `<h2>${t ? `自分` : `相手`}の合成の束（${n.pile.length}枚）</h2>${t ? i(n.pile) : `<p class="ch-note">相手の合成の束は見えません（伏せてあります）。</p>`}`),
      r === `zone` &&
        (a = `<h2>${t ? `自分` : `相手`}のエネルギー置き場（${n.zone.length}枚）</h2>${t ? i(n.zone) : `<p class="ch-note">伏せてあるので、相手には見えません。</p>`}<p class="ch-note">置いた次の自分のターンから、1枚につき毎ターン1エネルギー。使わなかったエネルギーは持ちこせません。</p>`),
      this.sheet(a));
  }
  menuSheet() {
    let e = this.s.log
      .slice(-14)
      .map((e) => `<li>${T(e)}</li>`)
      .join(``);
    this.sheet(
      `<h2>メニュー</h2><h4>最近のできごと</h4><ol class="c2-log">${e || `<li>まだありません</li>`}</ol>
      <details class="c2-rules"><summary>ルールのまとめ</summary><ul>
      <li>相手の体力（${b.hp}）を0にしたら勝ち。${b.turnLimit}ターン（1人${b.turnLimit / 2}回）で終わったら、体力の多いほうの勝ち。</li>
      <li>毎ターン1枚引く（先手の最初のターンは引かない）。⚡${b.drawCost}を払うと、もう1枚引ける（1ターン1回）。手札は${b.handMax}枚まで。</li>
      <li>手札を1ターンに1枚、エネルギー置き場に伏せられる。次の自分のターンから毎ターン1エネルギー。</li>
      <li>物質・器具・試薬・触媒はエネルギーを払う。合成と攻撃はエネルギーなし。</li>
      <li>合成：実験台の材料（1つは手札からでもよい）と、しるしの器具で、合成の束から合成物を出す。材料は捨て札へ（合成物は束にもどる）。1ターン1回。</li>
      <li>出したターンは攻撃できない（【速い】は別）。【守り】がいると、先にそれを倒さないと体力やほかのカードを攻撃できない。器具は攻撃しない。</li>
      </ul></details>
      ${this.ended ? `<button class="ch-sbtn gold" data-x="home">メニューへもどる</button>` : `<button class="ch-sbtn red" data-x="resign">降参する</button>`}`,
      async (e, t) => {
        if (e.dataset.x === `home`) (t(), this.exit());
        else if (e.dataset.x === `resign`) {
          if (!confirm(`降参しますか？（相手の勝ちになります）`)) return;
          if ((t(), this.o.link)) {
            if (!(await this.o.link.sendResign())) {
              v(`通信できませんでした。もう一度どうぞ`, !1);
              return;
            }
          } else
            ((this.s.finished = !0),
              (this.s.winner = 1 - this.me),
              this.s.log.push(`${this.P.name}が降参した`),
              await this.finish());
        }
      },
    );
  }
};
function Z(e) {
  let t = e?.message ?? String(e);
  return t.includes(`room not found`)
    ? `その合言葉の部屋は見つかりませんでした。`
    : t.includes(`already started`)
      ? `その部屋はもう対戦が始まっています。`
      : t.includes(`room full`)
        ? `その部屋はもう4人そろっています。`
        : t.includes(`Failed to fetch`) || t.includes(`NetworkError`)
          ? `インターネットにつながりません。`
          : t.includes(`chem_`) && (t.includes(`does not exist`) || t.includes(`Could not find`))
            ? `オンライン対戦の準備（サーバーの設定）がまだです。`
            : `通信でエラーが起きました：` + t;
}
async function on(e, t) {
  try {
    let r = await supabase.rpc(e, t);
    if (!r.error) return r;
  } catch {}
  return await anonClient.rpc(e, t);
}
async function sn(e) {
  let t = String(Math.floor(Math.random() * 1e9)),
    { data: n, error: r } = await on(`chem_create_room`, { p_cid: clientId(), p_name: e, p_seed: t });
  if (r) throw Error(Z(r));
  return n;
}
async function cn(e, t) {
  let { data: n, error: r } = await on(`chem_join_room`, { p_code: e, p_cid: clientId(), p_name: t });
  if (r) throw Error(Z(r));
  return n;
}
async function ln(e) {
  let { error: t } = await anonClient.rpc(`chem_start_room`, { p_code: e, p_cid: clientId() });
  if (t) throw Error(Z(t));
}
async function un(e) {
  try {
    await anonClient.rpc(`chem_leave_room`, { p_code: e, p_cid: clientId() });
  } catch {}
}
async function Q(e) {
  let { data: t, error: n } = await anonClient.from(`chem_rooms`).select(`*`).eq(`code`, e).maybeSingle();
  if (n) throw Error(Z(n));
  return t;
}
async function $(e) {
  let { data: t, error: n } = await anonClient
    .from(`chem_actions`)
    .select(`seq,cid,payload`)
    .eq(`room`, e)
    .order(`seq`);
  if (n) throw Error(Z(n));
  return t ?? [];
}
async function dn(e, t) {
  let { data: n, error: i } = await anonClient
    .from(`chem_actions`)
    .select(`seq,cid,payload`)
    .eq(`room`, e)
    .gt(`seq`, t)
    .order(`seq`);
  if (i) throw Error(Z(i));
  return n ?? [];
}
async function fn(e, t, n) {
  let { error: a } = await anonClient.from(`chem_actions`).insert({ room: e, seq: t, cid: clientId(), payload: n });
  if (a) throw Error(Z(a));
}
function pn(e, t, n, a) {
  let o = anonClient.channel(`chem-room-${e}`, { config: { presence: { key: clientId() } } });
  return (
    o
      .on(
        `postgres_changes`,
        { event: `*`, schema: `public`, table: `chem_rooms`, filter: `code=eq.${e}` },
        (n) => {
          n.new && n.new.code ? t(n.new) : t({ code: e, host: ``, seed: ``, status: `gone`, players: [] });
        },
      )
      .on(
        `postgres_changes`,
        { event: `INSERT`, schema: `public`, table: `chem_actions`, filter: `room=eq.${e}` },
        (e) => n(e.new),
      )
      .on(`presence`, { event: `sync` }, () => a(Object.keys(o.presenceState())))
      .subscribe((e) => {
        e === `SUBSCRIBED` && o.track({ cid: clientId() });
      }),
    o
  );
}
var mn = `chem2-online-last`;
function hn() {
  try {
    return localStorage.getItem(mn);
  } catch {
    return null;
  }
}
function gn(e) {
  try {
    e ? localStorage.setItem(mn, e) : localStorage.removeItem(mn);
  } catch {}
}
var _n = class e {
  code;
  room;
  setup;
  me;
  rows = new Map();
  applied;
  historyUpTo;
  pumping = !1;
  waiters = [];
  ch = null;
  present = new Set();
  poll = null;
  onRow = async () => {};
  onPresence = () => {};
  onRoomGone = () => {};
  constructor(e, t) {
    ((this.code = e.code), (this.room = e));
    for (let e of t) this.rows.set(e.seq, e);
    let n = t.find((e) => e.payload.t === `setup2`);
    ((this.setup = n.payload),
      (this.applied = n.seq),
      (this.me = this.setup.cids.indexOf(clientId())),
      (this.historyUpTo = Math.max(0, ...t.map((e) => e.seq))));
  }
  static async open(t) {
    let n = await Q(t);
    if (!n) return null;
    let r = await $(t);
    return r.some((e) => e.payload.t === `setup2`) ? new e(n, r) : null;
  }
  oppAbsent() {
    let e = this.setup.cids[1 - this.me];
    return this.present.size > 0 && !this.present.has(e);
  }
  async start(e) {
    ((this.onRow = e),
      (this.ch = pn(
        this.code,
        (e) => {
          e.status === `gone` ? this.onRoomGone() : (this.room = e);
        },
        (e) => this.receive(e),
        (e) => {
          ((this.present = new Set(e)), this.onPresence());
        },
      )));
    for (let e of await $(this.code)) this.receive(e);
    ((this.poll = window.setInterval(async () => {
      try {
        for (let e of await dn(this.code, this.applied)) this.receive(e);
        let e = await Q(this.code);
        e ? (this.room = e) : this.onRoomGone();
      } catch {}
    }, 2500)),
      await this.pump());
  }
  close() {
    ((this.ch &&= (this.ch.unsubscribe(), null)),
      this.poll !== null && (clearInterval(this.poll), (this.poll = null)));
  }
  receive(e) {
    this.rows.has(e.seq) || (this.rows.set(e.seq, e), this.pump());
  }
  async pump() {
    if (!this.pumping) {
      this.pumping = !0;
      try {
        for (; this.rows.has(this.applied + 1);) {
          let e = this.applied + 1;
          (await this.onRow(this.rows.get(e).payload, e <= this.historyUpTo),
            (this.applied = e),
            (this.waiters = this.waiters.filter((t) => (t.seq <= e ? (t.res(), !1) : !0))));
        }
      } finally {
        this.pumping = !1;
      }
    }
  }
  nextSeq() {
    return Math.max(0, ...this.rows.keys()) + 1;
  }
  async send(e) {
    let t = this.nextSeq();
    try {
      return (
        await fn(this.code, t, e),
        this.receive({ seq: t, cid: clientId(), payload: e }),
        await new Promise((e) => {
          this.applied >= t ? e() : this.waiters.push({ seq: t, res: e });
        }),
        !0
      );
    } catch {
      try {
        for (let e of await $(this.code)) this.receive(e);
      } catch {}
      return !1;
    }
  }
  sendAct(e) {
    return this.send({ t: `act`, a: e });
  }
  sendResign() {
    return this.send({ t: `resign`, who: this.me });
  }
};
async function vn(e, t) {
  for (let n = 0; n < 6; n++) {
    let n = await $(e),
      r = Math.max(0, ...n.map((e) => e.seq)) + 1;
    try {
      await fn(e, r, { t: `deck2`, cid: clientId(), deck: t });
      return;
    } catch {
      await new Promise((e) => setTimeout(e, 300 + Math.random() * 400));
    }
  }
  throw Error(`デッキを送れませんでした。`);
}
function yn(e) {
  let t = new Map();
  for (let n of e) n.payload.t === `deck2` && t.set(String(n.payload.cid), n.payload.deck);
  return t;
}
async function bn(e, t) {
  for (let n = 0; n < 6; n++) {
    let n = await $(e);
    if (n.some((e) => e.payload.t === `setup2`)) return;
    let r = Math.max(0, ...n.map((e) => e.seq)) + 1;
    try {
      await fn(e, r, t);
      return;
    } catch {
      await new Promise((e) => setTimeout(e, 300));
    }
  }
  throw Error(`対戦を始められませんでした。`);
}
var xn = `chem-online-name`,
  Sn = () => {
    let e = t();
    if (e?.name) return e.name;
    try {
      return localStorage.getItem(xn) ?? ``;
    } catch {
      return ``;
    }
  },
  Cn = class {
    host;
    room = null;
    ch = null;
    busy = !1;
    started = !1;
    present = [];
    poll = null;
    onStart;
    onClose;
    constructor(e, t, n) {
      ((this.host = e),
        (this.onStart = t),
        (this.onClose = n),
        e.addEventListener(`click`, (e) => void this.click(e)),
        e.addEventListener(`change`, (e) => void this.change(e)),
        this.drawEntry(),
        this.checkLast());
    }
    set(e) {
      this.host.innerHTML =
        e + `<button class="ch-btn ch-close" data-lb="close">${this.room ? `部屋を出る` : `とじる`}</button>`;
    }
    err(e) {
      let t = this.host.querySelector(`.lb-err`);
      t && (t.textContent = e);
    }
    drawEntry() {
      let e = t(),
        n = A();
      this.set(`<h2>🌐 オンライン対戦（無機）</h2><p class="lb-err"></p>
      <div class="lb-row"><b>名前</b>${e ? `<span>${T(e.name)}（ログイン中）</span>` : `<input id="lb-name" maxlength="12" placeholder="ニックネーム" value="${T(Sn())}">`}</div>
      <div class="lb-row"><b>デッキ</b><span>${T(n.name)}</span><small>（待合室で変えられます）</small></div>
      <div id="lb-back"></div>
      <button class="ch-sbtn gold lb-big" data-lb="create">部屋を作る</button>
      <div class="lb-row"><input id="lb-code" inputmode="numeric" maxlength="4" placeholder="合言葉（4けた）"><button class="ch-sbtn" data-lb="join">入る</button></div>
      <p class="ch-note">1対1の対戦です。部屋を作った人が合言葉を相手に伝え、おたがいにデッキを選んだら、部屋を作った人が始めます。先手・後手はランダム。ぬけても、同じ端末なら入り直せます。</p>`);
    }
    async checkLast() {
      let e = hn();
      if (e)
        try {
          let t = await Q(e);
          if (
            !t ||
            t.status !== `playing` ||
            !t.players.some((e) => e.cid === clientId()) ||
            (await $(e)).some((e) => e.payload.t === `resign`)
          ) {
            gn(null);
            return;
          }
          let n = this.host.querySelector(`#lb-back`);
          n &&
            (n.innerHTML = `<button class="ch-sbtn lb-big" data-lb="back">↩ 対戦中の部屋（${T(e)}）にもどる</button>`);
        } catch {}
    }
    name() {
      let e = t();
      if (e?.name) return e.name;
      let n = (this.host.querySelector(`#lb-name`)?.value ?? ``).trim();
      if (!n) return (this.err(`名前を入れてください。`), null);
      try {
        localStorage.setItem(xn, n);
      } catch {}
      return n;
    }
    async click(e) {
      let t = e.target.closest(`[data-lb]`);
      if (!t || this.busy) return;
      h(`tap`);
      let n = t.dataset.lb;
      this.busy = !0;
      try {
        if (n === `close`) (await this.leave(), this.onClose());
        else if (n === `create`) {
          let e = this.name();
          if (e) {
            let t = await sn(e);
            await this.enter(t);
          }
        } else if (n === `join`) {
          let e = (this.host.querySelector(`#lb-code`)?.value ?? ``).trim(),
            t = this.name();
          /^\d{4}$/.test(e)
            ? t && ((await cn(e, t)).status === `playing` ? await this.resume(e) : await this.enter(e))
            : this.err(`合言葉は4けたの数字です。`);
        } else if (n === `back`) {
          let e = hn();
          e && (await cn(e, Sn() || `参加者`), await this.resume(e));
        } else n === `start` && (await this.start());
      } catch (e) {
        this.err(e.message);
      } finally {
        this.busy = !1;
      }
    }
    async change(e) {
      let t = e.target;
      t.classList.contains(`lb-deck`) && this.room && (et(t.value), this.drawRoom());
    }
    async enter(e) {
      if (((this.room = await Q(e)), !this.room)) throw Error(`その合言葉の部屋は見つかりませんでした。`);
      if (this.room.players.length > 2 && !this.room.players.slice(0, 2).some((e) => e.cid === clientId()))
        throw (await un(e), (this.room = null), Error(`その部屋はもう2人そろっています。`));
      ((this.ch = pn(
        e,
        (t) => {
          t.status === `gone`
            ? ((this.room = null), this.closeCh(), this.drawEntry(), this.err(`ホストが部屋を閉じました。`))
            : ((this.room = t), t.status === `playing` ? this.resume(e) : this.drawRoom());
        },
        () => {},
        (e) => {
          ((this.present = e), this.drawRoom());
        },
      )),
        this.drawRoom(),
        (this.poll = window.setInterval(async () => {
          if (this.room && !this.started)
            try {
              let t = await Q(e);
              if (!t) {
                ((this.room = null),
                  this.closeCh(),
                  this.drawEntry(),
                  this.err(`ホストが部屋を閉じました。`));
                return;
              }
              ((this.room = t),
                t.status === `playing`
                  ? this.resume(e).catch((e) => this.err(e.message))
                  : this.host.querySelector(`select:focus`) || this.drawRoom());
            } catch {}
        }, 3e3)));
    }
    closeCh() {
      ((this.ch &&= (this.ch.unsubscribe(), null)),
        this.poll !== null && (clearInterval(this.poll), (this.poll = null)));
    }
    async leave() {
      (this.room && this.room.status === `waiting` && (await un(this.room.code)),
        this.closeCh(),
        (this.room = null));
    }
    drawRoom() {
      let e = this.room;
      if (!e) return;
      let t = e.host === clientId(),
        n = e.players.slice(0, 2),
        r = n.length === 2,
        a = n
          .map(
            (t) => `<li>${t.cid === e.host ? `👑 ` : ``}${T(t.name)}${t.cid === clientId() ? `（あなた）` : ``}
${t.cid === clientId() ? ` <small>デッキ「${T(A().name)}」</small>` : ``}${this.present.length && !this.present.includes(t.cid) ? ` <small>（通信待ち）</small>` : ``}</li>`,
          )
          .join(``),
        o = Qe()
          .filter((e) => tt(e).length === 0)
          .map(
            (e) =>
              `<option value="${T(e.id)}"${e.id === A().id ? ` selected` : ``}>${e.id.startsWith(`rec:`) ? `おすすめ：` : ``}${T(e.name)}</option>`,
          )
          .join(``);
      this
        .set(`<h2>🌐 部屋の合言葉</h2><div class="lb-code">${T(e.code)}</div><p class="ch-note">この合言葉を、対戦する相手に伝えてください。</p><p class="lb-err"></p>
      <ol class="lb-seats">${a}${n.length < 2 ? `<li class="cpu">相手を待っています…</li>` : ``}</ol>
      <div class="lb-row"><b>使うデッキ</b><select class="lb-deck">${o}</select></div>
      ${t ? `<button class="ch-sbtn gold lb-big" data-lb="start"${r ? `` : ` disabled`}>▶ 対戦を始める</button>` : `<p class="lb-wait">${n.length < 2 ? `` : `ホストが始めるのを待っています…`}</p>`}
      <p class="ch-note">デッキは、対戦が始まるときに送ります。先手・後手はランダムです。</p>`);
    }
    async start() {
      let e = this.room;
      e.players.length < 2
        ? this.err(`2人そろってから始められます。`)
        : (await ln(e.code), await this.resume(e.code));
    }
    async hostSetup(e) {
      let t = await Q(e);
      if (!t || t.host !== clientId()) return;
      let n = await $(e);
      if (n.some((e) => e.payload.t === `setup2`)) return;
      let r = t.players.slice(0, 2),
        a = yn(n);
      if (r.length < 2 || !r.every((e) => a.has(e.cid))) return;
      let o = Number(t.seed) % 2 == 0 ? [0, 1] : [1, 0],
        s = new Set();
      await bn(e, {
        t: `setup2`,
        v: 2,
        names: o.map((e) => {
          let t = r[e].name;
          return (s.has(t) && (t += `2`), s.add(t), t);
        }),
        cids: o.map((e) => r[e].cid),
        decks: o.map((e) => a.get(r[e].cid)),
        seed: Math.floor(Number(t.seed) / 2) % 1e9,
      });
    }
    async resume(e) {
      if (this.started) return;
      this.started = !0;
      let t = await $(e);
      !t.some((e) => e.payload.t === `setup2`) && !yn(t).has(clientId()) && (await vn(e, A()));
      for (let t = 0; t < 60; t++) {
        await this.hostSetup(e).catch(() => {});
        let t = await _n.open(e);
        if (t) {
          if (t.me < 0) throw ((this.started = !1), Error(`この部屋の席がありません（1対1の対戦です）。`));
          (this.closeCh(), gn(e), this.onStart(t));
          return;
        }
        await new Promise((e) => setTimeout(e, 500));
      }
      throw (
        (this.started = !1),
        Error(`対戦を始められませんでした（ホストの準備を待ちきれませんでした）。`)
      );
    }
  },
  wn = `<svg class="ch-deco" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g fill="none" stroke="#5ff2c8" stroke-width="2" opacity=".22">
    <path d="M40 300 v-60 h14 v60 M47 240 v-40"/><path d="M90 300 l18 -70 h-10 v-40 h24 v40 h-10 l18 70 z"/>
    <path d="M300 300 q-24 0 -24 -26 q0 -24 22 -34 v-36 h16 v36 q22 10 22 34 q0 26 -24 26 z"/><path d="M350 300 v-90 h12 v90"/>
  </g></svg>`,
  Tn = [`発煙硫酸`, `硝酸`, `さらし粉`, `鋼`, `硫酸`, `アンモニア`, `銑鉄`],
  En = [
    { k: `deck`, icon: `🃏`, label: `デッキを作る（無機）` },
    { k: `dex`, icon: `📖`, label: `図鑑（無機）` },
    { k: `news`, icon: `📰`, label: `お知らせ` },
    { k: `settings`, icon: `⚙`, label: `設定` },
  ],
  Dn = class {
    root;
    constructor(e) {
      ((this.root = e),
        document.body.classList.add(`chem-body`),
        (document.title = `ケミストリー・ラボ`),
        _e(),
        qe(),
        this.home());
    }
    resetRoot() {
      let e = this.root.cloneNode(!1);
      (this.root.replaceWith(e), (this.root = e));
    }
    home() {
      (this.resetRoot(), document.body.classList.remove(`ch-in-battle`, `ch-in-dex`));
      let e = (Tn.length - 1) / 2,
        t = Tn.map(
          (t, n) =>
            `<div class="ch-fan-card" style="transform:translateX(${(n - e) * 34}px) rotate(${(n - e) * 7}deg) translateY(${Math.abs(n - e) * 6}px);z-index:${9 - Math.abs(n - e)}">${O(C(t).id, { cls: `c2-noPeek` })}</div>`,
        ).join(``),
        n = A();
      ((this.root.innerHTML = `<div class="ch-home">${wn}
      <div class="ch-hl"><div class="ch-logo">ケミストリー・ラボ</div>
      <p class="ch-tag">デッキを組んで、合成で上のカードを作り、相手の体力を削る化学のカードゲーム</p>
      <div class="ch-fan">${t}</div></div><div class="ch-hr">
      <div class="ch-prep">🧪 新しいルールの試作版です（無機分野だけ）。人どうしで遊んで、感想を聞かせてください。</div>
      <div class="ch-practice"><button class="ch-bigplay" data-k="online">🌐 オンライン対戦（無機）</button>
        <button class="ch-setup" data-k="deck"><span>使うデッキ：${T(n.name)}</span><small>デッキを変える ▾</small></button></div>
      <div class="ch-menu3 c2-menu">${En.map((e) => `<button class="ch-mbtn" data-k="${e.k}"><span class="ch-ico">${e.icon}</span><span>${T(e.label)}</span></button>`).join(``)}
        </div>
      <button class="ch-switch" data-k="physics">⚛ Physics Labへ</button>
    </div></div>`),
        this.root
          .querySelectorAll(`[data-k]`)
          .forEach((e) => e.addEventListener(`click`, () => this.act(e.dataset.k))));
    }
    act(t) {
      (h(`tap`),
        t === `physics`
          ? e(`physics`)
          : t === `deck`
            ? (this.resetRoot(),
              document.body.classList.add(`ch-in-dex`),
              new st(this.root, () => this.home()))
            : t === `dex`
              ? this.dex()
              : t === `news`
                ? this.news()
                : t === `settings`
                  ? this.settingsSheet()
                  : t === `online`
                    ? this.onlineSheet()
                    : t === `cpu` && this.cpuGame());
    }
    cpuGame() {
      let e = A(),
        t = Object.keys(ye),
        n = ye[t[Math.floor(Math.random() * t.length)]],
        r = Math.random() < 0.5;
      (this.resetRoot(),
        document.body.classList.add(`ch-in-battle`),
        new an(this.root, {
          decks: r ? [e, n] : [n, e],
          names: r ? [`あなた`, `CPU`] : [`CPU`, `あなた`],
          seed: Math.floor(Math.random() * 1e9),
          me: +!r,
          cpu: +!!r,
          onExit: () => this.home(),
        }));
    }
    onlineSheet() {
      document.querySelector(`.ch-sheetbg`)?.remove();
      let e = document.createElement(`div`);
      ((e.className = `ch-sheetbg`),
        (e.innerHTML = `<div class="ch-sheet"></div>`),
        document.body.appendChild(e),
        new Cn(
          e.firstElementChild,
          (t) => {
            (e.remove(), this.playOnline(t));
          },
          () => e.remove(),
        ));
    }
    playOnline(e) {
      (this.resetRoot(), document.body.classList.add(`ch-in-battle`));
      let t = e.setup;
      new an(this.root, {
        decks: t.decks,
        names: t.names,
        seed: t.seed,
        me: e.me,
        link: e,
        onExit: () => this.home(),
      });
    }
    dexTab = `cards`;
    dexKind = `all`;
    dexRx = `flow`;
    unFlow = null;
    dex() {
      (this.resetRoot(), document.body.classList.add(`ch-in-dex`));
      let e = [`all`, `sub`, `prod`, `tool`, `rea`, `cat`],
        t = x.filter((e) => !e.token && (this.dexKind === `all` || e.kind === this.dexKind)),
        n = [`S`, `N`, `Cl`, `Fe`, `*`];
      (this.unFlow?.(), (this.unFlow = null));
      let r =
        this.dexTab === `rx`
          ? this.dexRx === `flow`
            ? pt()
            : ot()
          : n
              .map((e) => {
                let n = t.filter((t) => t.arch === e);
                return n.length
                  ? `<h3 class="rx-g">${T(ve[e] ?? e)}</h3><div class="dx2-grid">${n.map((e) => `<div class="dx2-c">${O(e.id)}<span>${T(e.name)}</span></div>`).join(``)}</div>`
                  : ``;
              })
              .join(``);
      ((this.root.innerHTML = `<div class="db dx2"><div class="db-top"><button class="ch-sbtn" data-dx="back">← もどる</button><h2>📖 図鑑（無機）</h2></div>
      <div class="ch-tabs db-tabs"><button class="${this.dexTab === `cards` ? `on` : ``}" data-dt="cards">カード（${x.filter((e) => !e.token).length}種類）</button><button class="${this.dexTab === `rx` ? `on` : ``}" data-dt="rx">反応の図</button></div>
      ${this.dexTab === `cards` ? `<div class="db-filter">${e.map((e) => `<button class="ch-opt${this.dexKind === e ? ` on` : ``}" data-dk="${e}">${e === `all` ? `すべて` : E[e]}</button>`).join(``)}</div>` : ``}
      ${this.dexTab === `rx` ? `<div class="db-filter"><button class="ch-opt${this.dexRx === `flow` ? ` on` : ``}" data-dr="flow">段階の図</button><button class="ch-opt${this.dexRx === `list` ? ` on` : ``}" data-dr="list">式の一覧</button></div>` : ``}
      <p class="ch-note">${this.dexTab === `rx` && this.dexRx === `flow` ? `左から 物質 → ★1段目 → ★★2段目 → ★★★3段目。線が集まる●が1つの合成で、材料がそろうと矢印の先ができます。作り方が2通りあるものは青とオレンジの線で分けています。🔥⚡⬆ は実験台に置く器具のしるし（合成の条件）。うすいカードは、ほかの型の合成物を材料に借りているもの。図は横にずらせます。` : `カードをタップすると、効果・作り方・化学の説明が見られます。`}</p>
      <div class="db-body">${r}</div></div>`),
        this.dexTab === `rx` && this.dexRx === `flow` && (this.unFlow = ft(this.root)),
        this.root.addEventListener(`click`, (e) => {
          let t = e.target.closest(`[data-dx],[data-dt],[data-dk],[data-dr]`);
          t &&
            (h(`tap`),
            t.dataset.dx
              ? (this.unFlow?.(), (this.unFlow = null), this.home())
              : (t.dataset.dr && (this.dexRx = t.dataset.dr),
                t.dataset.dt && (this.dexTab = t.dataset.dt),
                t.dataset.dk && (this.dexKind = t.dataset.dk),
                this.dex()));
        }));
    }
    settingsSheet() {
      let e = he(),
        t = (e, t, n) => `<button class="ch-opt wide${e ? ` on` : ``}" ${t}>${T(n)}</button>`,
        n = () => `<h2>⚙ 設定</h2>
      <div class="ch-setrow"><b>背景</b>${fe.map((n) => t(e.bg === n.v, `data-bg="${n.v}"`, n.label)).join(``)}</div>
      <div class="ch-setrow"><b>効果音</b>${t(e.sound, `data-snd="1"`, `鳴らす`)}${t(!e.sound, `data-snd="0"`, `鳴らさない`)}</div>
      <div class="ch-setrow"><b>動き</b>${t(e.motion, `data-mo="1"`, `ふつう`)}${t(!e.motion, `data-mo="0"`, `減らす`)}</div>
      <p class="ch-note">「減らす」にすると、ゆれ・光・紙吹雪などの動きを止めます。設定はこの端末に保存され、Physics Labの設定とは別です。</p>`;
      this.sheet(n());
      let r = document.querySelector(`.ch-sheet`);
      r.addEventListener(`click`, (t) => {
        let i = t.target.closest(`[data-bg],[data-snd],[data-mo]`);
        i &&
          (i.dataset.bg && (e.bg = i.dataset.bg),
          i.dataset.snd && (e.sound = i.dataset.snd === `1`),
          i.dataset.mo && (e.motion = i.dataset.mo === `1`),
          ge(e),
          h(`tap`),
          (r.innerHTML = n() + `<button class="ch-btn ch-close">とじる</button>`));
      });
    }
    news() {
      this.sheet(
        `<h2>📰 お知らせ</h2>${a.map((e) => `<div class="ch-news"><div class="ch-news-d">${T(e.date)}</div><b>${T(e.title)}</b><p>${e.html}</p></div>`).join(``)}`,
      );
    }
    sheet(e) {
      let t = document.createElement(`div`);
      ((t.className = `ch-sheetbg`),
        (t.innerHTML = `<div class="ch-sheet">${e}<button class="ch-btn ch-close">とじる</button></div>`),
        t.addEventListener(`click`, (e) => {
          (e.target === t || e.target.closest(`.ch-close`)) && t.remove();
        }),
        document.body.appendChild(t));
    }
  };
export {
  Dn as ChemApp2,
};
