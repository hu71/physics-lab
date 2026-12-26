// 電気化学の画面（2026-12-25。lab-next/1-electrochem の見本 electrochem-ui-mockup.html の「出す情報と動き」を、今のゲームの部品で作る）
// 計算は echem.js（対戦と同じもの）だけを使う。ここは絵と表示だけ。
import { getCard, escapeHTML, miniCardHTML, cardHTML, pairKey, mergedIdOf, discoveryOf } from "./view-20261226124438.js";
import { ecPair, ecOrder, ecShort, ecMetalsOf, ecIsMetal, ecIsAlloy } from "./echem-20261226124438.js";

const K = `#1f2937`;
const MC = {
  Mg: [`#e2e8f0`, `#f8fafc`, `#94a3b8`],
  Al: [`#cbd5e1`, `#eef2f7`, `#8b98ab`],
  Zn: [`#9fb0c4`, `#d5dee9`, `#6b7c93`],
  Fe: [`#6b7280`, `#9ca3af`, `#4b5563`],
  Pb: [`#7b8794`, `#a7b1bc`, `#4f5b67`],
  Cu: [`#c8743f`, `#eeb48a`, `#8f4a22`],
  Ag: [`#e5e7eb`, `#ffffff`, `#9ca3af`],
  Au: [`#f2c14e`, `#fde68a`, `#b7791f`],
};
// 合金の板の色は、材料2つの色を上下に分ける
const metalOf = (id) => ecMetalsOf(id).map((x) => x.m);
let gid = 0;
function plateSVG(id, x, y, w, h) {
  let ms = metalOf(id),
    a = MC[ms[0]] ?? MC.Fe,
    b = MC[ms[1] ?? ms[0]] ?? a,
    g = `ecg${gid++}`;
  return (
    `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a[0]}"/><stop offset="0.45" stop-color="${a[1]}"/><stop offset="0.55" stop-color="${b[1]}"/><stop offset="1" stop-color="${b[0]}"/></linearGradient></defs>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#${g})" stroke="${K}" stroke-width="3"/>` +
    `<path d="M${x + w * 0.3} ${y + 5} V${y + h - 5}" stroke="#fff" stroke-width="3" opacity="0.45"/>`
  );
}
const txt = (x, y, s, size, fill = K) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="900" text-anchor="middle" fill="${fill}" font-family="Noto Sans JP,sans-serif">${escapeHTML(s)}</text>`;
function bulbSVG(x, y, on, pow) {
  let c = pow >= 3 ? `#facc15` : pow === 2 ? `#fde047` : `#fef08a`;
  return (
    (on ? `<circle cx="${x}" cy="${y}" r="${pow >= 3 ? 24 : 19}" fill="${c}" opacity="0.45"/>` : ``) +
    `<circle cx="${x}" cy="${y}" r="11" fill="${on ? c : `#f1f5f9`}" stroke="${K}" stroke-width="2.5"/>` +
    `<path d="M${x - 4} ${y + 2} q4 -7 8 0" fill="none" stroke="${on ? `#b45309` : `#94a3b8`}" stroke-width="2"/>` +
    `<rect x="${x - 6}" y="${y + 10}" width="12" height="7" rx="2" fill="#9ca3af" stroke="${K}" stroke-width="2"/>`
  );
}
const boltSVG = (x, y, s, c) => `<path d="M${x} ${y} l${-10 * s} ${22 * s} h${9 * s} l${-6 * s} ${18 * s} l${20 * s} ${-26 * s} h${-10 * s} l${7 * s} ${-14 * s} Z" fill="${c}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
// 電池の絵：負極の板は残りで短くなる。つなぐと豆電球が光る。切っていると線がはなれる。充電したら緑の稲妻
export function ecBatterySVG(neg, pos, left, max, on, chg, pow = 1) {
  let hn = Math.max(8, Math.round((70 * left) / Math.max(1, max))),
    s =
      `<ellipse cx="100" cy="124" rx="56" ry="8" fill="#000" opacity="0.18"/>` +
      `<path d="M42 54 L42 110 Q42 116 48 116 L152 116 Q158 116 158 110 L158 54" fill="#fff" stroke="${K}" stroke-width="3"/>` +
      `<path d="M45 78 H155 V110 Q155 113 152 113 H48 Q45 113 45 110 Z" fill="#dbeafe" opacity="0.9"/>` +
      plateSVG(neg, 62, 104 - hn, 22, hn) +
      plateSVG(pos, 116, 34, 22, 70) +
      txt(73, 132, `−`, 14, `#1d4ed8`) +
      txt(127, 132, `＋`, 14, `#b91c1c`);
  s += on
    ? `<path d="M73 ${104 - hn} V14 H88 M112 14 H127 V34" fill="none" stroke="${K}" stroke-width="3"/>` + bulbSVG(100, 14, !0, pow)
    : `<path d="M73 ${104 - hn} V14 H82 M118 14 H127 V34" fill="none" stroke="${K}" stroke-width="3"/>` + bulbSVG(100, 14, !1, 0);
  chg && (s += boltSVG(176, 36, 0.8, `#4ade80`));
  return `<svg class="newart" viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
}
// 負極の残り（●は残り、○は溶けた分）
export const ecPairPow = (a, b) => ecPair(a, b).pow;
export const ecDots = (left, max) => `●`.repeat(Math.max(0, left)) + `○`.repeat(Math.max(0, max - left));

// 実験台の小さいカード：電池の絵・名前・灰色の力・●○・耐久∞・直列の印・つないだ／充電の札
export function ecMiniUnit(g, u, html, me) {
  if (g.ecOne(u)) return html.replace(/<div class="hp">[^<]*<\/div>/, `<div class="hp ecinf" title="1枚だけの金属は壊されない">∞</div>`);
  let neg = u.card,
    pos = u.ec.pos,
    mx = g.ecNegMax(u),
    left = g.ecNegLeft(u),
    on = !!u.ec.on,
    pw = on ? g.power(u) : g.ecGray(u),
    tag = on ? `<span class="ectag on">${u.ec.chg ? `✓つないだ（攻撃だけ）` : `✓つないだ`}</span>` : u.ec.chg ? `<span class="ectag chg">充電・休み</span>` : u.owner === me && g.cur?.idx === me && !g.ecConnectWhy(u) ? `<button class="ectag go" data-a="econ" data-v="${u.uid}">つなぐ</button>` : ``;
  return html
    .replace(/<div class="nm[^"]*">[\s\S]*?<\/div>/, `<div class="nm sm">${escapeHTML(ecShort(neg))}<wbr>＋${escapeHTML(ecShort(pos))}</div>`)
    .replace(/<div class="art">[\s\S]*?<\/svg><\/div>/, `<div class="art">${ecBatterySVG(neg, pos, left, mx, on, u.ec.chg, pw)}</div>`)
    .replace(/<div class="pw">[^<]*<\/div>/, `<div class="pw${on ? `` : ` ecoff`}" title="${on ? `今の力` : `つなぐと、この力になる`}">${pw}</div>`)
    .replace(
      /<\/div>$/,
      `<div class="ecdots" title="負極の残り${left}">${ecDots(left, mx)}</div>${(u.ec.ser ?? 0) > 0 ? `<span class="ubadge ecser" title="直列接続">直列+${u.ec.ser}</span>` : ``}${u.ec.cd ? `<span class="ubadge eccd" title="この電池は、もう1回充電した。負極を新しい金属にすると、また充電できる">充電ずみ</span>` : ``}${tag}</div>`,
    );
}
// 大きいカード（電池のとき：今の力・耐久と、負極の残り）
export function ecBigBattery(g, u, cardHTML) {
  let on = !!u.ec.on,
    pw = on ? g.power(u) : g.ecGray(u);
  // 名前は「負極＋正極」、効果は2枚とも（電池は2枚の効果をもつ）
  let fx = [u.card, u.ec.pos].map((c, k) => `<p class="ecfx"><span class="ecpole ${k ? `pos` : `neg`}">${k ? `正極` : `負極`}</span> ${escapeHTML(getCard(c).name)}：${escapeHTML(getCard(c).text)}</p>`).join(``);
  return cardHTML(u.card, { power: pw, hp: g.hp(u) })
    .replace(/<div class="hd">[\s\S]*?<\/span><\/div>/, `<div class="hd"><span>${escapeHTML(g.ecName(u))}</span></div>`)
    .replace(/<div class="tx">[\s\S]*?<\/div>(?=<div class="ph">|<div class="st">)/, `<div class="tx">${fx}</div>`)
    .replace(/<div class="art">[\s\S]*?<\/svg><\/div>/, `<div class="art">${ecBatterySVG(u.card, u.ec.pos, g.ecNegLeft(u), g.ecNegMax(u), on, u.ec.chg, pw)}</div>`);
}

// 「ターンの終わりに」：つないだ電池の負極が溶ける数と、溶けきる電池（塩橋で守る1つは、終わりに選ぶので数に入れる）
export function ecEndChipHTML(g, p) {
  let on = p.field.filter((u) => g.ecBat(u) && u.ec.on);
  if (!on.length) return ``;
  let gone = on.filter((u) => g.ecNegLeft(u) <= 1 + (g.lawKey() === `ec_tend` && [`Mg`, `Al`].includes(g.ecPairOf(u).negM) ? 1 : 0));
  return `<span class="chip no" title="ターンの終わりに、つないだ電池の負極が1ずつ溶ける">🔋溶ける${on.length}${gone.length ? `・溶けきる${gone.length}` : ``}</span>`;
}
// ---- 「組むと」の欄（大きいカードの下）：相手の金属・このカードの極・力 ----
export const EC_BASE = [`V01`, `V02`, `V03`, `V04`, `V05`, `V06`, `V07`, `V08`];
export function ecPairRows(id) {
  return EC_BASE.filter((x) => x !== id)
    .map((x) => {
      let p = ecPair(id, x);
      return { x, pow: p.pow, d: p.d, neg: ecOrder(id, x)[0] === id };
    })
    .sort((a, b) => b.pow - a.pow || b.d - a.d);
}
export function ecPairBoxHTML(id) {
  let L = ecPairRows(id),
    z = L.filter((r) => !r.pow);
  // 行を押すと、その電池のカードが出る（2026-12-25 公開後の直し）
  return `<div class="ecpairs"><b>組むと（相手の金属・このカードの極・力）。押すと電池のカード</b>${L.filter((r) => r.pow)
    .map(
      (r) =>
        `<button class="ecpr" data-a="ecpv" data-v="${id}|${r.x}"><span>＋${escapeHTML(getCard(r.x).name)}${r.pow >= 3 ? `<small>計測できる</small>` : ``}</span><span class="ecpole ${r.neg ? `neg` : `pos`}">${r.neg ? `負極` : `正極`}</span><span class="ecpw">${r.pow}</span></button>`,
    )
    .join(``)}${z.length ? `<p class="small">力0（つなげない）：${z.map((r) => escapeHTML(ecShort(r.x))).join(`・`)}</p>` : ``}</div>`;
}

// ---- 電池の表（2026-12-25 lab-echem-fix2【1】）----
// 見本 electrochem-ui-mockup.html の「並べ方・出す情報・動き」のとおり（この画面だけは見本を優先）。色や字、ボタンの質感は今のゲームに合わせる。
// 計算は対戦と同じもの（ecPair・ecOrder）だけを使う。
// 状態 r：{ tab：now|tbl|look, sa：左の金属（1つか2つ）, sb：右の金属, view：上に出すカード（{k:"card",id} か {k:"pair",a,b,mk}） }
const SYM = { V01: `Mg`, V02: `Al`, V03: `Zn`, V04: `Fe`, V05: `Pb`, V06: `Cu`, V07: `Ag`, V08: `Au` };
const potText = (m) => {
  let v = ecMetalsOf(m)[0]?.pot ?? 0;
  return `${v > 0 ? `+` : `−`}${(Math.abs(v) / 100).toFixed(2)}V`;
};
// 見出しの短い名前：金属は「Mg／マグネ」、合金は名前（長い名前は3字。試作は「黄銅／試作」、名前のない合金は「Mg+Zn／合金」）
function ecHead(id) {
  if (SYM[id]) {
    let n = ecShort(id);
    return [SYM[id], n.length > 4 ? n.slice(0, 3) : n];
  }
  let n = getCard(id).name,
    ms = metalOf(id).map((m) => m);
  if (/の試作$/.test(n)) {
    let b = n.replace(/の試作$/, ``);
    return [``, `${b.length > 4 ? b.slice(0, 3) : b}<br>試作`];
  }
  if (/の合金$/.test(n)) return [ms.join(`+`), `合金`];
  return [``, n.length > 4 ? n.slice(0, 3) : n];
}
const ecFxText = (id) => {
  let c = getCard(id);
  return c.special ? `${String(c.text ?? ``).split(`\n`)[0]}★${c.special}` : (c.text ?? ``);
};
const ecFxHTML = (id) => escapeHTML(ecFxText(id)).replace(/★/, `<br><b class="ecstar">★</b> `);
const ecHp = (a, b) => (getCard(a).hp ?? 1) + (getCard(b).hp ?? 1);
// 力の丸の色（0：灰、1・2：赤、3以上：金）
const powCls = (p) => (p >= 3 ? `m` : p ? `` : `z`);

// 研究したらできるカード（ゲームの研究と同じ決め方）と、その理由（1行）。me は見ている人
export function ecResearchInfo(g, a, b, me) {
  let d0 = discoveryOf(a, b);
  if (d0 === void 0) {
    let id = mergedIdOf(a, b);
    return { id, kind: `find`, why: `大合成の組ではない：作ると、ふつうの合成「${getCard(id).name}」になる` };
  }
  let nm = getCard(d0).name;
  if (!g) return { id: d0, kind: `great`, why: `★は研究テーマのときだけ（図鑑は対戦がないので、★つきで出している）` };
  let u = (e) => !e.owners || e.owners.includes(me),
    match = (e) => pairKey(e.a, e.b) === pairKey(a, b),
    open = g.themesOpen(),
    d = open ? g.s.themes?.find((e) => match(e) && u(e)) : void 0,
    p = d && !(d.all ?? []).includes(me) ? d : void 0,
    cap = !!p && (g.p(me)?.discovered.length ?? 0) >= (g.s.params.discCap ?? 99),
    proto = (g.s.params.discMode === `themes` && !p) || cap,
    id = proto ? `G:${a}+${b}` : d0,
    pn = getCard(`G:${a}+${b}`)?.name ?? `${nm}の試作`;
  if (!proto) return { id, kind: `great`, why: p ? `★ この対戦の研究テーマ：作ると大合成「${nm}」になり、★が付く` : `作ると大合成「${nm}」になり、★が付く` };
  let why = cap
    ? `大合成は1人${g.s.params.discCap}つまで：作ると「${pn}」になり、★は付かない`
    : d && !p
      ? `この研究テーマの大合成は、もう作った：作ると「${pn}」になり、★は付かない`
      : !open && g.s.themes?.some((e) => match(e) && u(e))
        ? `研究テーマは${(g.s.params.themeFrom ?? 0) + 1}周目から：今作ると「${pn}」になり、★は付かない`
        : g.s.themes?.some((e) => match(e) && !u(e))
          ? `ほかの人が学会発表で足した研究テーマ：作ると「${pn}」になり、★は付かない`
          : `この対戦の研究テーマではない：作ると「${pn}」になり、★は付かない`;
  return { id, kind: `proto`, why };
}
// 前の名前（physics.js から呼ぶことがある）
export const ecResearchOf = (g, a, b) => ecResearchInfo(g, a, b, g?.cur?.idx).id;

// 今できる：手札と、実験台の1枚だけの金属（合金も）で作れる電池。力0の組は出さない。力の大きい順
function ecSrcs(g, p) {
  if (!p) return [];
  return [...p.hand.map((k, h) => ({ k, h })).filter((x) => ecIsMetal(x.k)), ...p.field.filter((u) => g.ecOne(u)).map((u) => ({ k: u.card, o: u.uid }))];
}
export function ecNowPairs(g, p) {
  let S = ecSrcs(g, p),
    o = [],
    seen = {},
    room = p ? p.field.length < g.fieldCap(p) : !1;
  S.forEach((x, i) =>
    S.slice(i + 1).forEach((y) => {
      let pw = ecPair(x.k, y.k).pow,
        id = [x.k, y.k].sort().join(),
        fx = x.o != null || y.o != null;
      if (!pw || (seen[id] && !fx)) return;
      if (!fx && !room) return;
      seen[id] && o.splice(o.findIndex((q) => q.id === id), 1);
      seen[id] = 1;
      o.push({ x, y, p: pw, d: ecPair(x.k, y.k).d, id });
    }),
  );
  return o.sort((a, b) => b.p - a.p || b.d - a.d);
}
// 前の形（実験台の1枚の金属どうしの力と耐久。physics.js の「組む」ボタンで使う）
export function ecNowRows(g, p) {
  return ecNowPairs(g, p).map((r) => {
    let [n, q] = ecOrder(r.x.k, r.y.k);
    return { neg: n, pos: q, pow: r.p, hp: ecHp(n, q) };
  });
}
const picSm = (n, q, pw, w) => `<span class="ecpic" style="width:${w}px">${ecBatterySVG(n, q, 1, 1, pw > 0, !1, pw)}</span>`;
function ecNowTab(g, p, pairs) {
  let h = `<p class="ecn">手札と、実験台の1枚だけの金属で作れる電池。</p>`;
  if (!pairs.length) return h + `<p>今作れる電池はない</p>`;
  return (
    h +
    pairs
      .map((r, i) => {
        let [a, b] = ecOrder(r.x.k, r.y.k),
          src = (k) => `<span class="ecsrc">${(r.x.k === k ? r.x : r.y).o != null ? `実験台` : `手札`}</span>`;
        return `<button class="ecgo${r.p >= 3 ? ` th3` : ``}" data-a="ect" data-v="mk|${i}">${picSm(a, b, r.p, 60)}<span><b>${escapeHTML(ecShort(a))}＋${escapeHTML(ecShort(b))}</b><small>${src(a)}${escapeHTML(ecShort(a))}：${escapeHTML(ecFxText(a))}</small><small>${src(b)}${escapeHTML(ecShort(b))}：${escapeHTML(ecFxText(b))}</small>${r.p >= 3 ? `<small class="ecm">計測できる</small>` : ``}</span><span class="ecpwc"><span class="ecf ${powCls(r.p)}">${r.p}</span><br>/${ecHp(a, b)}</span></button>`;
      })
      .join(``)
  );
}
// 表：たても横も8つの金属。左の金属から横に見る。下に自分のデッキの合金の行
function ecGrid(mine, alloys) {
  let me = (k) => mine && mine.includes(k),
    h = (k) => {
      let [t, s] = ecHead(k);
      return `<button data-a="ect" data-v="card|${k}">${t ? `${escapeHTML(t)}<br>` : ``}<span class="ecsub">${s.split(`<br>`).map(escapeHTML).join(`<br>`)}</span></button>`;
    },
    row = (a) =>
      `<tr><th class="${me(a) ? `me` : ``}">${h(a)}</th>${EC_BASE.map((b) => {
        if (a === b) return `<td class="x">―</td>`;
        let p = ecPair(a, b).pow,
          ng = ecOrder(a, b)[0] === a;
        return `<td class="f${Math.min(3, p)}${mine && !(me(a) && me(b)) ? ` dim` : ``}"><button data-a="ect" data-v="pair|${a}|${b}" aria-label="${escapeHTML(ecShort(a))}と${escapeHTML(ecShort(b))} 力${p}">${p ? `<span class="ecbn">${p}</span><small>${ng ? `−` : `＋`}</small>` : `0`}</button></td>`;
      }).join(``)}</tr>`;
  return `<div class="ectblw"><table class="ectbl"><tr><th class="ecc">この金属＼相手</th>${EC_BASE.map((k) => `<th class="${me(k) ? `me` : ``}">${h(k)}</th>`).join(``)}</tr>${EC_BASE.map(row).join(``)}${
    alloys.length ? `<tr><th colspan="9" class="ecal">自分のデッキの合金</th></tr>${alloys.map(row).join(``)}` : ``
  }</table></div>`;
}
// 電位のものさし（sel：選んだ金属。2つなら、間を金色にして1Vごとに区切る）
export function ecRulerSVG(sel = []) {
  let x = (e) => 20 + ((e / 100 + 2.5) / 4.2) * 380,
    pot = (k) => {
      let L = ecMetalsOf(k);
      return L.length > 1 ? null : L[0].pot;
    },
    all = [...EC_BASE].sort((a, b) => pot(a) - pot(b)),
    [a, b] = sel.length > 1 ? ecOrder(sel[0], sel[1]) : [],
    s = `<path d="M14 73H406" stroke="currentColor" stroke-opacity="0.5" stroke-width="2"/>`;
  if (a && pot(a) != null && pot(b) != null) {
    let d = pot(b) - pot(a);
    s += `<rect x="${x(pot(a))}" y="66" width="${x(pot(b)) - x(pot(a))}" height="14" fill="#f0b429"/>`;
    for (let i = 0; i < Math.floor(d / 100 + 1e-9); i++) s += `<path d="M${x(pot(a) + (i + 1) * 100)} 58v30" stroke="#fff" stroke-width="3"/><text x="${x(pot(a) + (i + 0.5) * 100)}" y="78" fill="#2b2118" font-size="13" font-weight="700" text-anchor="middle">${i + 1}</text>`;
  }
  all.forEach((k, i) => {
    let on = sel.includes(k),
      up = i % 2,
      c = on ? (!a ? `#f0b429` : k === a ? `#3b82f6` : `#ef4444`) : `currentColor`;
    s += `<circle cx="${x(pot(k))}" cy="73" r="${on ? 8 : 5}" fill="${c}" ${on ? `` : `fill-opacity="0.6"`} stroke="#fff"/><text x="${x(pot(k))}" y="${up ? 44 : 112}" fill="currentColor" ${on ? `` : `fill-opacity="0.75"`} font-size="${on ? 19 : 16}" font-weight="700" text-anchor="middle">${SYM[k]}</text>`;
  });
  s += `<text x="12" y="142" fill="#3b82f6" font-size="14">← 溶けやすい（負極）</text><text x="408" y="142" fill="#ef4444" font-size="14" text-anchor="end">溶けにくい（正極） →</text>`;
  return `<svg class="ecruler" viewBox="0 0 420 150" role="img" aria-label="電位のものさし">${s}</svg>`;
}
// 調べる：左右に金属を選ぶ。1つなら金属の板、2つ押すと合金
const lookId = (g, s, me) => (s.length > 1 ? ecResearchInfo(g, ...[...s].sort(), me).id : s[0]);
function ecSide(g, s, side, title, me) {
  let k = s.length ? lookId(g, s, me) : null,
    ri = s.length > 1 ? ecResearchInfo(g, ...[...s].sort(), me) : null;
  return `<div class="ecbx"><b>${title}：${k ? `${ri && ri.kind === `great` ? `★ ` : ``}${escapeHTML(getCard(k).name)}` : `まだ選んでいない`}</b><div class="ecgr">${EC_BASE.map((m) => {
    let c = MC[SYM[m]];
    return `<button data-a="ect" data-v="sk|${side}|${m}" aria-pressed="${s.includes(m)}"><span class="ecch" style="background:${c[0]}"></span>${escapeHTML(ecHead(m)[1])}</button>`;
  }).join(``)}</div>${
    ri ? `<p class="ecwhy${ri.kind === `great` && g ? ` g` : ``}">${escapeHTML(ri.why)}</p><button class="btn sub ecfull" data-a="ect" data-v="card|${k}">「${escapeHTML(getCard(k).name)}」のカードを見る</button>` : ``
  }</div>`;
}
// 電池のカード（作る前の見本。絵、2枚の効果、電位の差と力の決まり方、力、耐久）
export function ecPairCardHTML(x, y) {
  let r = ecPair(x, y),
    [n, q] = ecOrder(x, y);
  if (!r.pow) {
    return `${cardHTML(n)}<div class="ecbx"><b>${escapeHTML(ecShort(n))}＋${escapeHTML(ecShort(q))}</b>${r.same ? `同じ金属どうしは、つなげない（電位の差が0）。` : `電位の差が0なので、つなげない。`}</div>`;
  }
  // 力を決めた金属（合金は、差が大きくなるほうの材料）
  let mN = metalOf(n),
    mQ = metalOf(q),
    best = null;
  for (let a of ecMetalsOf(n)) for (let b of ecMetalsOf(q)) (!best || b.pot - a.pot > best[2]) && (best = [a, b, b.pot - a.pot]);
  let lab = (c, m) => (mN.length > 1 || mQ.length > 1) && ecMetalsOf(c).length > 1 ? `${escapeHTML(ecShort(m.id))}の` : ``,
    ph = `${lab(q, best[1])}${potText(best[1].id)} と ${lab(n, best[0])}${potText(best[0].id)} の差は ${(r.d / 100).toFixed(2)}V。切り上げて、力${r.pow}。`,
    fx = [n, q].map((c, k) => `<p class="ecfx"><span class="ecpole ${k ? `pos` : `neg`}">${k ? `正極` : `負極`}</span> ${ecFxHTML(c)}</p>`).join(``);
  let h = cardHTML(n, { power: r.pow, hp: ecHp(n, q) })
    .replace(/<div class="hd">[\s\S]*?<\/span><\/div>/, `<div class="hd"><span>${escapeHTML(ecShort(n))}＋${escapeHTML(ecShort(q))}</span></div>`)
    .replace(/<div class="art">[\s\S]*?<\/svg><\/div>/, `<div class="art">${ecBatterySVG(n, q, 1, 1, !0, !1, r.pow)}</div>`)
    .replace(/<div class="big card[^"]*"/, `<div class="big card"`)
    .replace(/<div class="ty">[\s\S]*?<\/div>/, `<div class="ty"><span>● 電池</span><span>電気化学</span></div>`)
    .replace(/<div class="rcpb">[\s\S]*?<\/div>/, ``)
    .replace(/<div class="tx">[\s\S]*?(?=<div class="st">)/, `<div class="tx">${fx}</div><div class="ph">${ph}</div>`);
  return h + (r.pow < 3 ? `<div class="ecbx"><b>計測まで</b>あと力${3 - r.pow}</div>` : ``);
}
// 電池の表の中身（タブ・本文）。g：対戦（図鑑からは null）、p：見ている人、r：状態、canMake：作れるか
export function ecTableSheetHTML(g, p, r, canMake, me) {
  let pairs = g ? ecNowPairs(g, p) : [],
    tabs = [...(g ? [[`now`, `今できる ${pairs.length}`]] : []), [`tbl`, `表`], [`look`, `調べる`]],
    body = ``;
  if (r.view) {
    let v = r.view,
      card = v.k === `card` ? `${cardHTML(v.id)}${ecIsMetal(v.id) ? ecPairBoxHTML(v.id) : ``}` : ecPairCardHTML(v.a, v.b),
      mk = v.k === `pair` && v.mk != null && canMake ? `<button class="btn ecfull" data-a="ect" data-v="do|${v.mk}">この電池を作る</button>` : ``;
    body = `<div class="ecview">${card}${mk}<button class="btn sub ecfull" data-a="ect" data-v="back">${v.prev ? `${escapeHTML(getCard(v.prev.id)?.name ?? ``)}に戻る` : `表に戻る`}</button></div>`;
  } else if (r.tab === `now` && g) body = ecNowTab(g, p, pairs);
  else if (r.tab === `look`) {
    let sa = r.sa ?? [],
      sb = r.sb ?? [],
      ka = sa.length ? lookId(g, sa, me) : null,
      kb = sb.length ? lookId(g, sb, me) : null,
      th = g?.s.themes?.filter((e) => discoveryOf(e.a, e.b) && ecIsMetal(e.a) && ecIsMetal(e.b)).map((e) => getCard(discoveryOf(e.a, e.b)).name) ?? [];
    body =
      `<p class="ecn">左右に金属を選ぶ。1つなら金属の板、<b>2つ押すと合金</b>になる。持っていない金属も試せる。${g ? `<br>この対戦の研究テーマ（合金）：<b class="ecm">${th.length ? th.map(escapeHTML).join(`、`) : `なし`}</b>` : `<br>図鑑から開いたので、合金は★つきで出す（★は研究テーマのときだけ）。`}</p>` +
      ecSide(g, sa, `a`, `左の金属`, me) +
      ecSide(g, sb, `b`, `右の金属`, me) +
      (ka && kb ? `<div class="ecview">${ka === kb ? `<p>同じ金属どうしは、つなげない</p>` : ecPairCardHTML(ka, kb)}</div>` : ``);
  } else {
    let mine = g && p ? [...new Set(ecSrcs(g, p).map((s) => s.k))] : null,
      al = [];
    if (g && p)
      for (let c of [...p.hand, ...p.deck, ...p.discard, ...p.field.flatMap((u) => (u.ec?.pos ? [u.card, u.ec.pos] : [u.card]))]) ecIsAlloy(c) && !al.includes(c) && al.push(c);
    body =
      `<p class="ecn">左の金属から横に見る。大きい数字が力、下の−は左の金属が負極、＋は正極。金色は計測できる。${g ? `青い見出しは今持っている金属で、` : ``}見出しを押すとカードが出る。</p>` +
      ecGrid(mine, al) +
      (g ? `<p class="ecn">合金の行は、自分のデッキ（手札・山札・捨て札・実験台）にあるものだけ出る。</p>` : `<p class="ecn">合金は、それぞれのカードの「組むと」で見られる。対戦中は、自分のデッキの合金の行が出る。</p>`) +
      ecRulerSVG([]);
  }
  // 題・閉じる・タブは、スクロールしても上に残す（いつでも閉じる・戻れる。2026-12-25 公開後の直し）
  return `<div class="sheet dexrt ecsheet"><div class="ectop"><div class="ecth"><h2>🔋 電池の表</h2><button class="btn sub" data-a="close">閉じる</button></div><div class="rttabs">${tabs.map(([k, t]) => `<button data-a="ect" data-v="tab|${k}" aria-selected="${!r.view && r.tab === k}">${t}</button>`).join(``)}</div></div><div class="ecbd">${body}</div></div>`;
}
