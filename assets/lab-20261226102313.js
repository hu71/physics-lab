// 2つのラボ（2026-12-25、lab-split2【2】）。アプリの名前は「ラボ」。中にフィジクス・ラボ（物理）とケミストリー・ラボ（化学）がある。
// プログラムは1つのまま、「今どちらのラボか」（LAB）で、出す分野・保存の名前・呼び名を切りかえる。
// 今どちらのラボかは、タブごと（sessionStorage の lab-now）。最後にいたラボだけを端末に残す（lab-last。pl- で始めないので同期しない）。
// 分野がどちらのラボかは、fields.js の chem の印だけで決まる（分野を足しても、ここは直さなくてよい）。
import { FIELDS as ALL_UI_FIELDS, DISCOVERIES_PER_FIELD } from "./fields-20261226102313.js";

export const LAB_IDS = [`physics`, `chem`];
const okLab = (l) => LAB_IDS.includes(l);
function readLab() {
  try {
    let q = new URLSearchParams(location.search).get(`lab`);
    if (okLab(q)) return q;
    let s = sessionStorage.getItem(`lab-now`);
    if (okLab(s)) return s;
    let l = localStorage.getItem(`lab-last`);
    if (okLab(l)) return l;
  } catch {}
  return `physics`;
}
export const LAB = readLab();
export const IS_CHEM = LAB === `chem`;
export const OTHER_LAB = IS_CHEM ? `physics` : `chem`;
// 分野の ID からラボ（物理・化学）
export const labOfField = (id) => (ALL_UI_FIELDS.find((f) => f.id === id)?.chem ? `chem` : `physics`);
// 分野の組（ミックスなど）。1つでも化学なら化学、全部が物理なら物理。分野がないときは null
export const labOfFields = (ids) => (!ids?.length ? null : ids.some((f) => labOfField(f) === `chem`) ? `chem` : `physics`);
export const fieldsOfLab = (lab) => ALL_UI_FIELDS.filter((f) => !!f.chem === (lab === `chem`));
export const LAB_FIELDS = fieldsOfLab(LAB);
export const LAB_FIELD_IDS = LAB_FIELDS.map((f) => f.id);
export const inLab = (fieldId) => LAB_FIELD_IDS.includes(fieldId);

export const LAB_INFO = {
  physics: {
    id: `physics`,
    name: `フィジクス・ラボ`,
    icon: `⚛`,
    tag: `物理法則で競う、研究者たちのカードゲーム`,
    // メニューの扇に並べるカード（分野ごとに1枚。README【2】のとおり）
    fan: [`ジャイロスコープ`, `蒸気機関`, `フランクリンの凧の実験`, `オーロラ`, `二重スリットの実験`, `核分裂の連鎖反応`, `ブラックホールの撮影`, `ルビーレーザー`, `台風`, `超伝導磁気浮上`],
  },
  chem: {
    id: `chem`,
    name: `ケミストリー・ラボ`,
    icon: `⚗`,
    tag: `化学反応で競う、研究者たちのカードゲーム`,
    fan: [`尿素の合成`, `ナイロンの発明`, `ハーバー・ボッシュ法`, `リチウムイオン電池`, `ブリッグス・ラウシャー反応`, `クエン酸回路の発見`], // 分野を足すたびに、その分野の大合成を1枚足す（糖質化学：lab-sugar2）
  },
};
export const THIS_LAB = LAB_INFO[LAB];

// 大発見（大合成）の数：そのラボの分野だけ
export const labDiscoveryTotal = (lab = LAB) => fieldsOfLab(lab).reduce((n, f) => n + (f.discs ?? DISCOVERIES_PER_FIELD), 0);

// ---- 保存の名前 ----
// フィジクス・ラボは今の名前のまま。ケミストリー・ラボは pl- のあとに chem- を入れる（同期は pl- で始まる物をまとめて送るので、pl- で始める）
export const labKey = (name, lab = LAB) => (lab === `chem` ? name.replace(/^pl-/, `pl-chem-`) : name);
// ラボごとに分ける保存（それ以外の pl- は2つのラボで共通）
export const LAB_KEYS = [`pl-ach`, `pl-save`, `pl-lastroom`, `pl-settings`, `pl-news-seen`, `pl-tut`, `pl-reform2`];

// ---- ラボを移る ----
export function rememberLab(lab) {
  try {
    sessionStorage.setItem(`lab-now`, lab);
    localStorage.setItem(`lab-last`, lab);
  } catch {}
}
export function switchLab(lab) {
  if (!okLab(lab)) return;
  rememberLab(lab);
  // ?lab= で開いていたときは外す（タブごとの記録に任せる）
  let u = new URL(location.href);
  u.searchParams.delete(`lab`);
  location.replace(u.toString());
}
// 選択画面を出したか（端末ごと。ログアウトで消す。この変更の前からログインしている人には、最初の1回だけ出る）
export const LAB_CHOSEN_KEY = `lab-chosen`;
export function labChosen() {
  try {
    return localStorage.getItem(LAB_CHOSEN_KEY) === `1`;
  } catch {
    return !0;
  }
}
export function markLabChosen(on = !0) {
  try {
    on ? localStorage.setItem(LAB_CHOSEN_KEY, `1`) : localStorage.removeItem(LAB_CHOSEN_KEY);
  } catch {}
}

// ---- 呼び名（README【5】）----
// ケミストリー・ラボの中では、すべての画面と文で化学の呼び名を使う。文を画面ごとに書き分けず、ここで1か所で決める。
// 長い言葉から先に置きかえる（「大発見」を「発見」より先に）。物理の言葉がふつうの言葉の一部になっている物は、例外に書く。
const CHEM_TERMS = [
  [`大発見`, `大合成`],
  [`発見`, `合成`],
  [`粒子`, `物質`],
  [`装置`, `器具`],
  [`物理学者`, `化学者`],
  [`物理学`, `化学`],
  [`物理`, `化学`],
];
// 置きかえない言葉（物理の言葉を含むが、意味が別の物）。置きかえる前に印に変え、あとでもどす
// カードの名前（「NMR装置」「白金ナノ粒子」「加硫ゴムの発見」など）は、physics.js が起動するときに addChemKeep で足す
let CHEM_KEEP = [`フィジクス・ラボ`, `物理と化学`, `物理法則`];
export function addChemKeep(list) {
  CHEM_KEEP = [...new Set([...CHEM_KEEP, ...list])].sort((a, b) => b.length - a.length);
}
export const chemKeepList = () => [...CHEM_KEEP];
// 言いかえない言葉か（カードの名前に改行の印 <wbr> が入ると、言葉の表と合わなくなるので、名前の時点で見る。lab-sugar2）
export const isChemKeep = (s) => IS_CHEM && CHEM_KEEP.includes(s);
// 言いかえない所の印（lab-sugar2【0】）：過去のお知らせの文・人が入れた名前（ユーザー名・部屋の名前）は、keepWords で包む。
// 包んだ所はそのまま出し、印は消える。フィジクス・ラボでは包まない（何も変わらない）
const KW_OPEN = `\uE000`,
  KW_CLOSE = `\uE001`;
export const keepWords = (s) => (IS_CHEM && s != null ? KW_OPEN + String(s).replaceAll(KW_OPEN, ``).replaceAll(KW_CLOSE, ``) + KW_CLOSE : s);
export function chemWords(s) {
  if (!IS_CHEM || typeof s !== `string`) return s;
  if (s.includes(KW_OPEN))
    return s
      .split(/(\uE000[^\uE001]*\uE001)/)
      .map((p) => (p.startsWith(KW_OPEN) ? p.slice(1, -1) : chemWords1(p)))
      .join(``);
  return chemWords1(s);
}
function chemWords1(s) {
  if (!/[発粒装物]/.test(s)) return s;
  let keep = [];
  for (let k of CHEM_KEEP) s.includes(k) && (s = s.split(k).join(`\u0000${keep.push(k) - 1}\u0000`));
  for (let [a, b] of CHEM_TERMS) s = s.split(a).join(b);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[+i]);
}
// フィジクス・ラボの呼び名を、そのラボの呼び名に（物理のラボでは何もしない）
export const T = (s) => chemWords(s);

// ---- 今までの記録の引っこし（lab-split2【6】。ユーザーの決定：案＋5つ）----
// ・図鑑 pl-dex2・リプレイ・デッキ pl-decks は動かさない（ラボの分野だけを見せる）
// ・実績 pl-ach → pl-chem-ach：分野に関係ない実績・ごほうび・数の実績は両方に（写す。pl-ach からは消さない）。化学の分野の実績・勝った分野・倒した研究者（化学の5人）は化学へ
// ・設定・お知らせの既読・チュートリアルの済みの印は、pl-chem-… に写す。途中の練習が化学なら pl-chem-save へ移す
// ・対戦の数・勝ち数は合計しかないので分けられない（フィジクス・ラボに残し、化学は0から）
// ・「引っこし済み」の印 pl-chem-split は同期する。印があれば実績も設定も写さない（別の端末があとから開いても、上書きしない）
// ・印があっても、古い版の端末が pl-ach に書いた「化学の分野の実績」は、化学へ写し続ける
// ・引っこしの前の記録は、端末だけの名前（pl- で始めない＝同期しない）に、アカウントの uid ごとに残す。1回だけ（2回目は上書きしない）
// ・何度動いても同じ結果になる（どれも「なければ写す」「足し合わせる」だけ）。途中で止まっても、元の記録は消していないので、そのまま使える
export const SPLIT_FLAG = `pl-chem-split`;
// 化学の研究者（相手の研究者の ID。README【3】：ケクレ、シュタウディンガー、デービー、ネルンスト、アレニウス）
export const CHEM_RIVAL_IDS = [`kekule`, `staudinger`, `davy`, `nernst`, `arrhenius`, `fischer`]; // フィッシャー：糖質化学（lab-sugar2【1】）
const CHEM_IDS = () => fieldsOfLab(`chem`).map((f) => f.id);
// 分野ごとの実績の ID → その分野（分野に関係ない実績は null）
export function achField(id) {
  let m = /^(field|feat|fdisc)_(.+)$/.exec(id);
  return m ? m[2] : null;
}
export function achLab(id) {
  let f = achField(id);
  if (f) return CHEM_IDS().includes(f) ? `chem` : `physics`;
  let r = /^rival_(.+)$/.exec(id);
  if (r && r[1] !== `all`) return CHEM_RIVAL_IDS.includes(r[1]) ? `chem` : `physics`;
  return null;
}
const readJ = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? `null`);
  } catch {
    return null;
  }
};
const writeJ = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const copyIfMissing = (from, to) => {
  let v = localStorage.getItem(from);
  if (v !== null && localStorage.getItem(to) === null) return (localStorage.setItem(to, v), !0);
  return !1;
};
// 化学の分野の実績・勝った分野・倒した研究者を、pl-ach から pl-chem-ach へ足す（なければ足すだけ。何度動いても同じ）
function pullChemAch(src, dst) {
  let ch = !1,
    chem = CHEM_IDS();
  dst.got ??= {};
  for (let [id, d] of Object.entries(src?.got ?? {})) achLab(id) === `chem` && !dst.got[id] && ((dst.got[id] = d), (ch = !0));
  for (let f of src?.fieldsWon ?? []) chem.includes(f) && !(dst.fieldsWon ??= []).includes(f) && (dst.fieldsWon.push(f), (ch = !0));
  for (let r of src?.rivals ?? []) CHEM_RIVAL_IDS.includes(r) && !(dst.rivals ??= []).includes(r) && (dst.rivals.push(r), (ch = !0));
  return ch;
}
// 引っこし。ログインのあとの最初の同期が終わってから呼ぶ（uid はログインしているアカウント）。記録を変えたら true
export function splitMigrate(uid) {
  if (!uid) return !1;
  let ch = !1;
  try {
    let ach = readJ(`pl-ach`),
      chemAch = readJ(`pl-chem-ach`);
    if (localStorage.getItem(SPLIT_FLAG) !== `1`) {
      // 控え：引っこしの前の pl- の記録（ログインの記録 pl-auth は入れない）。アカウントごと。2回目は上書きしない
      let bk = `lab-split-backup-${uid}`;
      if (localStorage.getItem(bk) === null) {
        let keys = {};
        for (let i = 0; i < localStorage.length; i++) {
          let k = localStorage.key(i);
          k && k.startsWith(`pl-`) && !k.startsWith(`pl-auth`) && (keys[k] = localStorage.getItem(k));
        }
        writeJ(bk, { uid, at: new Date().toISOString(), keys });
      }
      // 実績：分野に関係ない物（数の実績・ごほうびも）は両方へ。物理の分野と物理の研究者の実績は写さない
      if (ach?.got) {
        let c = chemAch?.got ? chemAch : { got: {}, title: null, gold: !1, fieldsWon: [], rivals: [], streak: 0, board: `std`, back: `std` };
        for (let [id, d] of Object.entries(ach.got)) achLab(id) !== `physics` && !c.got[id] && (c.got[id] = d);
        pullChemAch(ach, c);
        // 称号：物理の分野・研究者の称号なら、化学では外す
        c.title ??= ach.title && achLab(ach.title) !== `physics` ? ach.title : null;
        c.gold ||= !!ach.gold;
        (!c.board || c.board === `std`) && (c.board = ach.board ?? `std`);
        (!c.back || c.back === `std`) && (c.back = ach.back ?? `std`);
        c.streak ??= 0;
        writeJ(`pl-chem-ach`, c);
        chemAch = c;
        ch = !0;
      }
      // 設定・お知らせの既読・チュートリアル：今の物を写す（もうあれば写さない）
      for (let k of [`pl-settings`, `pl-news-seen`, `pl-tut`, `pl-reform2`]) copyIfMissing(k, labKey(k, `chem`)) && (ch = !0);
      // 途中の練習が化学の分野なら、ケミストリー・ラボへ移す（ケミストリー・ラボにもう途中の練習があれば、動かさない）
      let sv = readJ(`pl-save`),
        fs = sv?.s?.fields ?? [];
      if (fs.length && labOfFields(fs) === `chem` && localStorage.getItem(`pl-chem-save`) === null)
        (localStorage.setItem(`pl-chem-save`, localStorage.getItem(`pl-save`)), localStorage.removeItem(`pl-save`), (ch = !0));
      localStorage.setItem(SPLIT_FLAG, `1`);
    }
    // 印があっても：古い版の端末が pl-ach に書いた化学の分野の実績を写す
    let ca = chemAch ?? { got: {}, title: null, gold: !1, fieldsWon: [], rivals: [], streak: 0, board: `std`, back: `std` };
    if (ach?.got && pullChemAch(ach, ca)) (writeJ(`pl-chem-ach`, ca), (ch = !0));
  } catch {}
  return ch;
}

// ---- 2つのラボは独立している（lab-split2【2の2】）----
// もう片方のラボに途中の対戦があるか：練習の保存（pl-save／pl-chem-save）か、入っている部屋（pl-lastroom／pl-chem-lastroom）
export function otherLabBusy(lab, rv) {
  try {
    // 練習の保存は、今の版の物だけ（古い版の物は、そのラボを開いたときに消して知らせる）
    let sv = JSON.parse(localStorage.getItem(labKey(`pl-save`, lab)) ?? `null`);
    return (!!sv && (!rv || sv.rv === rv)) || !!localStorage.getItem(labKey(`pl-lastroom`, lab));
  } catch {
    return !1;
  }
}
// オンラインの番を見守る情報（端末だけ。pl- で始めないので同期しない）：{ code, me, order, out, cur, seq, over }
export function saveRoomWatch(lab, w) {
  try {
    w ? localStorage.setItem(`lab-watch-${lab}`, JSON.stringify(w)) : localStorage.removeItem(`lab-watch-${lab}`);
  } catch {}
}
export function loadRoomWatch(lab) {
  try {
    let w = JSON.parse(localStorage.getItem(`lab-watch-${lab}`) ?? `null`);
    // 部屋を出た・別の部屋に入ったときは、見守らない
    if (w && localStorage.getItem(labKey(`pl-lastroom`, lab)) !== w.code) return null;
    return w;
  } catch {
    return null;
  }
}
// 番の回り方（rules.js の advanceTurn と同じ）：order の順に次の人。降参した人はとばす
export function nextTurn(order, out, who) {
  let i = order.indexOf(who);
  for (let k = 1; k <= order.length; k++) {
    let n = order[(i + k) % order.length];
    if (!out.includes(n)) return n;
  }
  return who;
}
// ラボを移ったあとにすること（タブごと）：{ resume: 1 }（続きにもどる）・{ join: 合言葉 }（その部屋に入る）
export function setLabIntent(x) {
  try {
    sessionStorage.setItem(`lab-intent`, JSON.stringify(x));
  } catch {}
}
export function takeLabIntent() {
  try {
    let x = JSON.parse(sessionStorage.getItem(`lab-intent`) ?? `null`);
    sessionStorage.removeItem(`lab-intent`);
    return x;
  } catch {
    return null;
  }
}
// 部屋がどちらのラボか：seed の lab=（2026-12-25 から）。なければ分野から（おまかせ・混合は物理）
export function labOfSeed(seed) {
  let l = /\|lab=([^|]+)/.exec(seed ?? ``)?.[1];
  if (okLab(l)) return l;
  let f = /\|field=([^|]+)/.exec(seed ?? ``)?.[1];
  return f ? labOfField(f) : `physics`;
}
// ケミストリー・ラボの画面に出る文を、すべてここを通して化学の呼び名にする（画面ごとに書き分けない。README【5】）。
// 文を画面に入れる共通の入り口（innerHTML・insertAdjacentHTML・textContent・title・読み上げ）を、ケミストリー・ラボのときだけ包む
export function installChemWords() {
  if (!IS_CHEM || window.__chemWords) return;
  window.__chemWords = !0;
  let d = Object.getOwnPropertyDescriptor(Element.prototype, `innerHTML`);
  Object.defineProperty(Element.prototype, `innerHTML`, { ...d, set(v) { d.set.call(this, chemWords(v)); } });
  let ia = Element.prototype.insertAdjacentHTML;
  Element.prototype.insertAdjacentHTML = function (p, v) { return ia.call(this, p, chemWords(v)); };
  let tc = Object.getOwnPropertyDescriptor(Node.prototype, `textContent`);
  Object.defineProperty(Node.prototype, `textContent`, { ...tc, set(v) { tc.set.call(this, chemWords(v)); } });
  let ti = Object.getOwnPropertyDescriptor(Document.prototype, `title`);
  ti && Object.defineProperty(document, `title`, { configurable: !0, get() { return ti.get.call(document); }, set(v) { ti.set.call(document, chemWords(v)); } });
  if (window.SpeechSynthesisUtterance) {
    let U = window.SpeechSynthesisUtterance;
    window.SpeechSynthesisUtterance = function (t) { return new U(chemWords(t)); };
    window.SpeechSynthesisUtterance.prototype = U.prototype;
  }
}
