// 電気化学の画面（2026-12-25。lab-next/1-electrochem の見本 electrochem-ui-mockup.html の「出す情報と動き」を、今のゲームの部品で作る）
// 計算は echem.js（対戦と同じもの）だけを使う。ここは絵と表示だけ。
import { getCard, escapeHTML, miniCardHTML, pairKey, mergedIdOf, discoveryOf } from "./view-20261225193759.js";
import { ecPair, ecOrder, ecShort, ecMetalsOf, ecIsMetal } from "./echem-20261225193759.js";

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
      `<div class="ecdots" title="負極の残り${left}">${ecDots(left, mx)}</div>${(u.ec.ser ?? 0) > 0 ? `<span class="ubadge ecser" title="直列接続">直列+${u.ec.ser}</span>` : ``}${tag}</div>`,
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
  return `<div class="ecpairs"><b>組むと（相手の金属・このカードの極・力）</b>${L.filter((r) => r.pow)
    .map(
      (r) =>
        `<div class="ecpr"><span>＋${escapeHTML(getCard(r.x).name)}${r.pow >= 3 ? `<small>計測できる</small>` : ``}</span><span class="ecpole ${r.neg ? `neg` : `pos`}">${r.neg ? `負極` : `正極`}</span><span class="ecpw">${r.pow}</span></div>`,
    )
    .join(``)}${z.length ? `<p class="small">力0（つなげない）：${z.map((r) => escapeHTML(ecShort(r.x))).join(`・`)}</p>` : ``}</div>`;
}

// ---- 電池の表 ----
// 表：左の列の金属から見た、相手ごとの力と極（−：左が負極、＋：左が正極）
export function ecTableHTML(mine = []) {
  let ids = EC_BASE,
    h = (id) => `<span class="ecsym">${escapeHTML(metalOf(id)[0])}</span><small>${escapeHTML(ecShort(id))}</small>`;
  return `<div class="ectblw"><table class="ectbl"><tr><th></th>${ids.map((b) => `<th>${h(b)}</th>`).join(``)}</tr>${ids
    .map(
      (a) =>
        `<tr><th class="${mine.includes(a) ? `me` : ``}">${h(a)}</th>${ids
          .map((b) => {
            if (a === b) return `<td class="x">—</td>`;
            let p = ecPair(a, b),
              neg = ecOrder(a, b)[0] === a;
            return `<td class="${p.pow >= 3 ? `g3` : p.pow ? `` : `z`}${mine.includes(a) && mine.includes(b) ? ` me` : ``}"><b>${p.pow}</b><i>${neg ? `−` : `＋`}</i></td>`;
          })
          .join(``)}</tr>`,
    )
    .join(``)}</table></div><p class="small">大きい数字が力。下の−は左の金属が負極、＋は正極になる。金色は力3以上（そのまま計測できる）。</p>`;
}
// 今できる：手札と実験台の金属で作れる電池（力の大きい順）。作れるのは自分のターンだけ
export function ecNowRows(g, p) {
  let hand = p.hand.filter(ecIsMetal),
    one = p.field.filter((u) => g.ecOne(u)),
    seen = new Set(),
    r = [],
    add = (a, b, how) => {
      let [n, q] = ecOrder(a, b),
        k = `${n}|${q}`;
      if (seen.has(k)) return;
      seen.add(k);
      let pw = ecPair(a, b).pow;
      r.push({ neg: n, pos: q, pow: pw, hp: (getCard(n).hp ?? 1) + (getCard(q).hp ?? 1), how });
    };
  hand.forEach((a, i) => {
    one.forEach((u) => add(a, u.card, `手札の${getCard(a).name}を、実験台の${getCard(u.card).name}に付ける`));
    hand.forEach((b, j) => j > i && add(a, b, `手札の2枚で作る`));
  });
  one.forEach((u, i) => one.forEach((v, j) => j > i && add(u.card, v.card, `実験台の1枚どうしで組む`)));
  return r.sort((a, b) => b.pow - a.pow || b.hp - a.hp);
}
export function ecNowHTML(g, p, canMake) {
  let r = ecNowRows(g, p);
  if (!r.length) return `<p class="small">手札と実験台に、組める金属がありません（金属が2枚いります）。</p>`;
  return r
    .map(
      (x) =>
        `<div class="ecnow${x.pow >= 3 ? ` g3` : ``}">${miniCardHTML(x.neg, { cost: !1, power: x.pow, hp: x.hp, style: `--w:54px` }).replace(/<div class="nm[^"]*">[\s\S]*?<\/div>/, `<div class="nm sm">${escapeHTML(ecShort(x.neg))}<wbr>＋${escapeHTML(ecShort(x.pos))}</div>`).replace(/<div class="art">[\s\S]*?<\/svg><\/div>/, `<div class="art">${ecBatterySVG(x.neg, x.pos, 1, 1, x.pow > 0, !1, x.pow)}</div>`)}<div><b>${escapeHTML(ecShort(x.neg))}（負極）＋${escapeHTML(ecShort(x.pos))}（正極）　電池 ${x.pow}/${x.hp}</b><small>${escapeHTML(x.how)}${x.pow ? (x.pow >= 3 ? `。つなぐと計測できる` : ``) : `。力0：つなげない`}</small></div></div>`,
    )
    .join(``) + (canMake ? `<p class="small">作るときは、手札の金属を押してください。</p>` : ``);
}
// 研究したらできるカード（ゲームの研究と同じ決め方：この対戦の研究テーマなら★、テーマでなければ「試作」。図鑑では★）
export function ecResearchOf(g, a, b) {
  if (!g) return mergedIdOf(a, b);
  let me = g.cur?.idx,
    th = g.themesOpen?.() ? g.s.themes?.find((e) => pairKey(e.a, e.b) === pairKey(a, b) && (!e.owners || e.owners.includes(me)) && !(e.all ?? []).includes(me)) : void 0;
  return !th && g.s.params.discMode === `themes` && discoveryOf(a, b) !== void 0 ? `G:${a}+${b}` : mergedIdOf(a, b);
}
// 調べる：金属を2つ選ぶと、力・極・耐久・合金（研究でできるもの）
export function ecLookHTML(a, b, g) {
  let pick = (k, sel) =>
    `<div class="eclook">${EC_BASE.map((id) => `<button class="btn sub mini-btn${id === sel ? ` on` : ``}" data-a="ect" data-v="${k}|${id}">${escapeHTML(ecShort(id))}</button>`).join(``)}</div>`;
  let out = `<p class="small">1つ目</p>${pick(`a`, a)}<p class="small">2つ目</p>${pick(`b`, b)}`;
  if (a && b && a !== b) {
    let p = ecPair(a, b),
      [n, q] = ecOrder(a, b),
      hp = (getCard(n).hp ?? 1) + (getCard(q).hp ?? 1),
      gap = (p.d / 100).toFixed(2);
    out += `<div class="ecres"><div>${ecBatterySVG(n, q, 1, 1, p.pow > 0, !1, p.pow)}</div><div><b>${escapeHTML(getCard(n).name)}（負極）＋${escapeHTML(getCard(q).name)}（正極）</b><br>はなれ ${gap}V → <b>力${p.pow}</b>・耐久${hp}${p.pow >= 3 ? `（計測できる）` : p.pow ? `` : `（力0：つなげない）`}</div></div>`;
    let al = ecResearchOf(g, a, b);
    al && (out += `<p class="small">研究すると：${escapeHTML(getCard(al).name)}${al.startsWith(`D`) ? `（★大合成）` : `（試作）`}</p>`);
  }
  return out;
}
