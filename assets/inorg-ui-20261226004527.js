// 無機の画面の部品（2026-12-25）：ビーカーの絵・イオンのカードの中身・反応表（表／イオンから／今できる）・図鑑の「反応でできるもの」。
// 見本は inorganic-ui-mockup.html、指示は inorganic-ui-spec.md の C。数字と効果は、ゲームのデータ（IN_SOL・IN_REACT・IN_LIQ・IN_PPT・IN_GAS）と、
// ゲームと同じ計算（inMixPure・inIdOf・inCanInsert・inOppIonLeft・inOppExpLeft・inGasOpts・inCanFilter）から出す。
import {
  getCard,
  escapeHTML,
  IN_ION,
  IN_CATS,
  IN_ANS,
  IN_REACT,
  IN_SOL,
  IN_PPT,
  IN_GAS,
  IN_LIQ,
  IN_PPT_COL,
  IN_GAS_HOW,
  inDark,
  inLiqColor,
  inResult,
  inPic,
} from "./view-20261226004527.js";
import { inMixPure, inIdOf } from "./inorg-20261226004527.js";

const S = (k) => (k === `lime` ? `石灰石` : IN_ION[k].sym),
  cl = (k) => (IN_ION[k].sign > 0 ? `cat` : `an`),
  esc = escapeHTML,
  ALL = [...IN_CATS, ...IN_ANS];
export const inIonPill = (k) => `<span class="inio ${cl(k)}">${S(k)}</span>`;
export const inMini = (p, h) => `<span class="inmini"><span class="ipw">${p}</span><span class="ihp">${h}</span></span>`;
const ions = (a) => `<span class="inii">${a.map(inIonPill).join(``)}</span>`,
  tag = (c, t) => `<span class="intag ${c}">${t}</span>`,
  handIons = (p) => p.hand.map((e) => getCard(e).fx?.ion).filter(Boolean);
// 気体を作る実験の作り方（mode ごと）
const MODE_GAS = { zn: [`H2`], cu: [`NO2`, `SO2`], el: [`Cl2`], o2: [`O2`], n2: [`N2`] },
  gasModes = (c) => (c.fx?.play ?? []).filter((a) => a[0] === `in_gas`).map((a) => a[1]);

// ---- ビーカーの絵（実験台の札・大きいカード）----
// marks：中のイオン（番号）や沈殿（p番号）に付ける札（「反応」「2番目」）
export function inGlassHTML(g, u, o = {}) {
  let bk = u.bk,
    slots = g ? g.inSlots(u) : bk.i.length + bk.p.length,
    empty = Math.max(0, 3 - slots),
    mk = o.marks ?? {},
    anyMk = Object.keys(mk).some((x) => x !== `fill`);
  return `<div class="ingl${o.big ? ` big` : ``}" style="--lq:${inLiqColor(bk.i)}"><div class="inlq"></div><div class="inions">${bk.i
    .map((x, j) => `<span class="inio ${cl(x.k)}${mk[j] ? ` mk ${mk[j] === `反応` ? `go` : `nx`}` : anyMk ? ` dim` : ``}">${S(x.k)}${mk[j] ? `<i>${mk[j]}</i>` : ``}</span>`)
    .join(``)}${Array.from({ length: empty }, (_, j) => (j === 0 && mk.fill ? `<span class="inio em fill">${S(mk.fill)}</span>` : `<span class="inio em">空き</span>`)).join(``)}</div>${bk.p
    .map((q, j) => {
      let c = IN_PPT_COL[q.k] ?? `#ddd`;
      return `<div class="inpp${mk[`p` + j] ? ` mk ${mk[`p` + j] === `反応` ? `go` : `nx`}` : anyMk ? ` dim` : ``}" style="background:${c};color:${inDark(c)}">▼ ${esc(IN_PPT[q.k].name)}${mk[`p` + j] ? `<i>${mk[`p` + j]}</i>` : ``}</div>`;
    })
    .join(``)}</div>`;
}
// 自分のビーカーだけ：あと1つで有名な液になるとき「あとNO₃⁻で王水」（テーマの液を先に）
export function inNextLiq(g, u) {
  let ks = u.bk.i.map((x) => x.k);
  if (ks.length !== 2 || new Set(ks).size !== 2 || g.inSlots(u) >= 3) return null;
  let st = g.inStars(),
    c = IN_LIQ.filter((l) => ks.every((k) => l.ions.includes(k)))
      .map((l) => ({ l, miss: l.ions.find((k) => !ks.includes(k)) }))
      .sort((a, b) => st.has(b.l.id) - st.has(a.l.id));
  return c.length ? `あと${S(c[0].miss)}で${st.has(c[0].l.id) ? `★` : ``}${c[0].l.name}` : null;
}
// 実験台の札（小さいカード）の絵の所を、中身のビーカーにする
export function inMiniGlass(g, u, html, me, marks) {
  // ほかの分野とそろえ、カードに足すのは絵の中のイオン・沈殿・空きだけ（2026-12-25 ユーザーの決定）
  return html.replace(/<div class="art">[\s\S]*?<\/svg><\/div>/, `<div class="art inart">${inGlassHTML(g, u, { marks })}</div>`);
}
// 大きいカード（今の中身・今の力と耐久）
export function inLiveCardHTML(g, u, cardHTML) {
  let c = getCard(u.card);
  return cardHTML(u.card, { power: c.power === null ? null : g.power(u), hp: g.hp(u) }).replace(
    /<div class="art">[\s\S]*?<\/svg><\/div>/,
    `<div class="art inart big">${inGlassHTML(g, u, { big: 1 })}</div>`,
  );
}

// ---- 入れた結果（ゲームと同じ計算）----
// u が null なら新しいビーカー
export function inTry(g, p, u, k) {
  let bk = u ? u.bk : { i: [], p: [], made: [], pick: null },
    r = inMixPure(bk, { k, o: p.idx, n: 1e9 }),
    id = u && g.inNextId ? g.inNextId(u, r.bk) : inIdOf(r.bk, g.inStars(), u?.bk.pick),
    card = id ? getCard(id) : null,
    own = !u || u.owner === p.idx,
    liqPt = own && card?.liq && !(p.inLiq ?? []).includes(card.liq) ? (card.star ? 2 : 1) : 0;
  return { r, ev: r.ev, id, card, own, liqPt };
}
// ビーカーの呼び名（「塩酸」「Cl⁻だけ」「沈殿だけ」「空」）
export function inBkName(id, bk) {
  if (!id) return `空`;
  let c = getCard(id);
  return id.startsWith(`B:0:`) ? `${bk.i.map((x) => S(x.k)).join(`・`)}だけ` : id === `B:P` ? `沈殿だけ` : c.name;
}
const evName = (e) => (e.t === `p` ? `${IN_PPT[e.key].name}の沈殿` : e.t === `n` ? `中和` : e.t === `g` ? IN_GAS[e.gas].name : `${IN_PPT[e.key].name}が溶ける`);
// 相手のビーカーに使えない理由（使えるなら ``）
export function inOppBlock(g, p, u, kind) {
  let q = g.p(u.owner),
    c = getCard(u.card);
  if (!u.inOffT && c.fx?.flags?.includes(`in_blue`)) return `青い複塩の★で使えない`;
  if (kind === `exp`) return g.inOppExpLeft(p) > 0 ? `` : `このターンはもう使った`;
  if (g.inOppIonLeft(p, q) > 0) return ``;
  if (q.inN2 !== void 0 && q.inN2 === p.turns) return `窒素で入れられない`;
  if (1 + +g.inHas(p, `in_buret`) - +g.inHas(q, `in_stopper`) <= 0) return `ゴム栓で防がれる`;
  return `このターンはもう使った`;
}
// 相手のビーカーに、このターンあと何回使えるか（ビュレット・ゴム栓・窒素も入れる）
export function inOppLeft(g, p) {
  let q = g.opponents(p)[0];
  return { ion: q ? g.inOppIonLeft(p, q) : 0, exp: g.inOppExpLeft(p) };
}

// ---- 作れるもの（手札のイオンで、自分のビーカーか新しいビーカーに順に入れる。相手のビーカーには1枚）----
// RT[key] = [{ tg: uid か `new`, seq: [イオン] }]（手札が少ない順）。key：S:陽+陰／L:Dxxx／P:陽+陰／N／G:気体／H:沈殿
export function inReach(g, p, mine = !0) {
  let hand = handIons(p),
    RT = {},
    add = (key, tg, seq) => {
      let a = (RT[key] ??= []);
      a.some((x) => x.tg === tg && x.seq.join() === seq.join()) || a.push({ tg, seq });
    },
    evKey = (e) => (e.t === `p` ? `P:${e.key}` : e.t === `n` ? `N` : e.t === `g` ? `G:${e.gas}` : `H:${e.key}`),
    st = g.inStars(),
    go = (bk, pick, left, tg, seq, cap) =>
      [...new Set(left)].forEach((k) => {
        if (seq.length >= 3) return;
        let r = inMixPure(bk, { k, o: p.idx, n: 1e9 }),
          q = [...seq, k];
        if (!r.ev.length && bk.i.length + bk.p.length >= cap) return;
        r.ev.forEach((e) => add(evKey(e), tg, q));
        let id = inIdOf(r.bk, st, pick),
          c = id ? getCard(id) : null;
        c?.liq ? add(`L:${c.liq}`, tg, q) : c?.sol && add(`S:${c.sol}`, tg, q);
        let l2 = [...left];
        l2.splice(l2.indexOf(k), 1);
        r.ev.length || go(r.bk, pick, l2, tg, q, cap);
      });
  if (mine && g.cur === p) {
    for (let u of p.field) u.bk && go(u.bk, u.bk.pick, hand, u.uid, [], 3 + (u.bk.p.length && g.inHas(p, `in_flask`) ? 1 : 0));
    p.field.length < g.fieldCap() && go({ i: [], p: [], made: [], pick: null }, null, hand, `new`, [], 3);
    for (let q of g.opponents(p))
      for (let u of q.field)
        if (u.bk && !inOppBlock(g, p, u, `ion`))
          for (let k of new Set(hand)) {
            let r = inMixPure(u.bk, { k, o: p.idx, n: 1e9 });
            r.ev.length && add(evKey(r.ev[0]), u.uid, [k]);
          }
  }
  for (let k of Object.keys(RT)) RT[k].sort((a, b) => a.seq.length - b.seq.length);
  return RT;
}
// 自分の実験台にもうあるか
function inHave(g, p, key) {
  let [t, x] = key.split(`:`);
  return p.field.some((u) => u.bk && (t === `S` ? getCard(u.card).sol === x : t === `L` ? getCard(u.card).liq === x : t === `P` ? u.bk.p.some((q) => q.k === x) : !1));
}
// 行の印：✓ できる／自分にある／あと○○／今は不可。o：0 できる 1 ある 2〜 作れない
export function inStatus(g, p, RT, key, ing, exp) {
  let own = p.field.flatMap((u) => u.bk?.i.map((x) => x.k) ?? []),
    have = [...handIons(p), ...own];
  if (exp) {
    let gas = key.slice(2),
      hasX = p.hand.some((c) => gasModes(getCard(c)).some((m) => MODE_GAS[m]?.includes(gas))),
      inB =
        p.field.some((u) => u.bk && ing.every((k) => u.bk.i.some((x) => x.k === k)) && !(exp === `I13` && u.bk.i.some((x) => x.k === `NO3`))) ||
        (g.inOppExpLeft(p) > 0 && g.opponents(p).some((q) => q.field.some((u) => u.bk && ing.every((k) => u.bk.i.some((x) => x.k === k)))));
    if (hasX && inB && g.cur === p) return { o: 0, c: `ok`, t: `✓ できる` };
    if (hasX) return { o: 3, c: `ng`, t: `${ing.map(S).join(`と`)}をビーカーに入れてから` };
    return { o: 4, c: `ng`, t: `あと${getCard(exp).name}${inB ? `` : `（材料はビーカーに）`}` };
  }
  if (RT[key]?.length) return { o: 0, c: `ok`, t: `✓ できる` };
  if (inHave(g, p, key)) return { o: 1, c: `has`, t: `自分にある` };
  let m = ing.filter((k) => !have.includes(k)).map(S);
  return { o: 1 + (m.length || 9), c: `ng`, t: m.length ? `あと${m.join(`・`)}` : `今は不可` };
}

// ---- 行（「今できる」と「イオンから」で同じ形）----
export function inRow(o) {
  return `<button class="inrow${o.cls ? ` ${o.cls}` : ``}" data-a="rt" data-v="${esc(o.v ?? ``)}">${o.left}<span class="inmid"><b>${o.title}</b><small>${o.text}</small></span><span class="inright">${o.right ?? ``}</span></button>`;
}
const lcol = (pic, c, w, n) => `<span class="inlc ${c}">${pic}<i>${w}<br>${esc(n)}</i></span>`;
// 結果の効果の文（中和・気体・沈殿は、起きることと残るもの）
function resText(t, own) {
  let e = t.ev[0],
    left = inBkName(t.id, t.r.bk);
  if (!e) return esc(t.card?.text?.split(`\n`)[0] || (t.id?.startsWith(`B:0`) ? `まだ水溶液ではない` : `効果なし`));
  if (e.t === `n`) return `2枚とも消える　残り：${esc(left)}`;
  if (e.t === `g`) return `${own ? esc(IN_GAS[e.gas].text) : `気体は逃げる。1枚引く`}　残り：${esc(left)}`;
  if (e.t === `p`) return `底にたまり、場所を1つふさぐ　残り：${esc(left)}`;
  return `${esc(IN_PPT[e.key].name)}が溶ける　→ ${esc(left)}${t.card?.sol || t.card?.liq ? ` ${inMini(t.card.power, t.card.hp)}` : ``}`;
}
// 「今できる」の「イオン」：選んだ手札のイオン k について、ビーカーごとの結果と、手札どうしで作れる水溶液
export function inNowIonRows(g, p, k) {
  let out = [],
    st = g.inStars();
  for (let u of p.field)
    if (u.bk && g.inCanInsert(p, u, k)) {
      let t = inTry(g, p, u, k),
        e = t.ev[0],
        n = inBkName(u.card, u.bk),
        star = t.card?.star,
        pic = e ? inPic(e.t === `n` ? `nn` : e.t === `h` ? `w` : e.t, e.key ?? e.gas, 26) : inPic(`b`, null, 26, inLiqColor(t.r.bk.i));
      out.push([
        t.liqPt ? (star ? 9 : 8) : 5,
        inRow({
          v: `put|${u.uid}|${k}`,
          cls: star ? `th` : ``,
          left: lcol(pic, `ow`, `自分`, n),
          title: e && e.t !== `h` ? `${esc(evName(e))}` : `${star ? `★ ` : ``}${esc(inBkName(t.id, t.r.bk))}${t.card?.power != null && !t.card.noStat ? ` ${inMini(t.card.power, t.card.hp + 0)}` : ``}`,
          text: resText(t, !0) + (star ? `<br><span class="instar">★ ${esc(t.card.text.split(`\n★`)[1] ?? ``)}</span>` : ``),
          right: t.liqPt ? tag(`pt${star ? `` : ` o`}`, `+${t.liqPt}点`) : e?.t === `n` ? tag(`nn`, `+2J`) : e ? tag(e.t === `p` ? `p` : e.t === `g` ? `g` : `w`, e.t === `p` ? `沈殿` : e.t === `g` ? `気体` : `溶ける`) : ``,
        }),
      ]);
    }
  for (let q of g.opponents(p))
    for (let u of q.field) {
      if (!u.bk) continue;
      let t = inTry(g, p, u, k),
        e = t.ev[0];
      if (!e) {
        // 相手のビーカーを水溶液にする（反応しないイオン。2026-12-25）：攻撃で壊せるかも出す
        if (!g.inMakesSol || g.inSlots(u) >= 3 || !g.inMakesSol(u, k)) continue;
        let why = inOppBlock(g, p, u, `ion`),
          note = (g.inKillNote(p, u, t.id) || ``).trim();
        out.push([
          why ? 1 : /攻撃で壊せる/.test(note) ? 4 : 2,
          inRow({
            v: why ? `` : `put|${u.uid}|${k}`,
            cls: why ? `no` : ``,
            left: lcol(inPic(`b`, null, 26, inLiqColor(t.r.bk.i)), `op`, `相手`, inBkName(u.card, u.bk)),
            title: `${t.card.star ? `★ ` : ``}${esc(t.card.name)} ${inMini(t.card.power, t.card.hp + (g.lawKey() === `in_chatelier` && t.card.mix ? 1 : 0))} にする`,
            text: `相手の水溶液にして、攻撃で壊す（壊すと+1点）。「できたとき」と発見の点はない${note.replace(/攻撃で壊せる\s*/, ``) ? `<br>${esc(note.replace(/攻撃で壊せる\s*/, ``))}` : ``}${why ? `<br>${esc(why)}` : ``}`,
            right: why ? tag(`ng`, `使えない`) : /攻撃で壊せる/.test(note) ? tag(`pt`, `壊せる`) : tag(`w`, `水溶液に`),
          }),
        ]);
        continue;
      }
      let why = inOppBlock(g, p, u, `ion`),
        n = inBkName(u.card, u.bk);
      out.push([
        why ? 1 : 2,
        inRow({
          v: why ? `` : `put|${u.uid}|${k}`,
          cls: why ? `no` : ``,
          left: lcol(inPic(e.t === `n` ? `nn` : e.t === `h` ? `w` : e.t, e.key ?? e.gas, 26), `op`, `相手`, n),
          title: esc(evName(e)),
          text: resText(t, !1) + (why ? `<br>${esc(why)}` : ``),
          right: why ? tag(`ng`, `使えない`) : tag(e.t === `n` ? `nn` : e.t === `g` ? `g` : `p`, e.t === `n` ? `+1J` : e.t === `g` ? `1枚引く` : `じゃま`),
        }),
      ]);
    }
  if (p.field.length < g.fieldCap()) {
    let h = handIons(p),
      seen = new Set();
    for (let x of h)
      if (x !== k && IN_ION[x].sign !== IN_ION[k].sign) {
        let [c, a] = IN_ION[k].sign > 0 ? [k, x] : [x, k];
        if (IN_REACT[c][a] !== `s` || seen.has(x)) continue;
        seen.add(x);
        let s = IN_SOL[`${c}+${a}`];
        out.push([0, inRow({ v: `pair|${k}|${x}`, left: lcol(inPic(`w`, `${c}+${a}`, 26), `nw`, `新しい`, `ビーカー`), title: `${esc(s.name)} ${inMini(s.p, s.h)}`, text: esc(s.text || `効果なし`), right: tag(`ng`, `手札の${S(x)}も`) })]);
      }
  }
  return out.sort((a, b) => b[0] - a[0]).map((x) => x[1]);
}
// 手札の実験で、使える使い方（ゲームの inGasOpts と、石灰石の粉）
export function inExpWays(g, p, ci) {
  let c = getCard(p.hand[ci]),
    out = [];
  for (let m of gasModes(c)) {
    for (let o of g.inGasOpts(p, m)) {
      let gas = IN_GAS[o.gas];
      if (o.src === `opp`) {
        let why = inOppBlock(g, p, o.u, `exp`);
        out.push({ m, o, no: why, t: `相手の「${inBkName(o.u.card, o.u.bk)}」の${S(o.take[0].k)}を消す`, s: `気体は逃げる。1枚引く`, tag: `じゃま`, c: `p`, pic: inPic(`w`, null, 26, inLiqColor(o.u.bk.i)) });
      } else
        out.push({
          m,
          o,
          t: o.take.length ? `${gas.name}を作る：自分の「${inBkName(o.u.card, o.u.bk)}」の${o.take.map((x) => S(x.k)).join(`と`)}` : `${gas.name}を作る`,
          s: `${gas.text}${o.u ? `　残り：${esc(inBkName(inIdOf(inMixLeft(o.u.bk, o.take), g.inStars(), o.u.bk.pick), inMixLeft(o.u.bk, o.take)))}` : ``}`,
          tag: /ダメージ/.test(gas.text) ? (gas.text.match(/\d+ダメージ/)?.[0] ?? `気体`) : `気体`,
          c: `g`,
          pic: inPic(`g`, o.gas, 26),
        });
    }
    // 相手のビーカーで、材料はあるのに今は使えないもの（理由つきで薄く出す）
    let need = { zn: [[`H`]], cu: [[`H`, `NO3`], [`H`, `SO4`]], el: [[`Cl`]] }[m] ?? [];
    for (let q of g.opponents(p))
      for (let u of q.field)
        for (let mm of need) {
          if (!u.bk || !mm.every((k) => u.bk.i.some((x) => x.k === k))) continue;
          if (out.some((x) => x.o?.src === `opp` && x.o.u === u && x.m === m && x.o.take[0].k === mm[mm.length - 1])) continue;
          let why = inOppBlock(g, p, u, `exp`) || `今は使えない`;
          out.push({ m, o: { src: `opp`, u, take: [{ from: u.uid, k: mm[mm.length - 1] }], gas: null }, no: why, t: `相手の「${inBkName(u.card, u.bk)}」の${S(mm[mm.length - 1])}を消す`, s: `気体は逃げる。1枚引く`, tag: `じゃま`, c: `p`, pic: inPic(`w`, null, 26, inLiqColor(u.bk.i)) });
        }
  }
  if ((c.fx?.play ?? []).some((a) => a[0] === `in_lime`))
    for (let q of g.opponents(p))
      for (let u of q.field) {
        if (!u.bk) continue;
        let why = inOppBlock(g, p, u, `exp`),
          n = inBkName(u.card, u.bk);
        u.bk.i.some((x) => x.k === `H`)
          ? out.push({ lime: u.uid, no: why, t: `相手の「${n}」へ：溶けてH⁺を消す`, s: `残り：${esc(inBkName(inIdOf(inMixLeft(u.bk, [{ k: `H` }]), g.inStars(), u.bk.pick), inMixLeft(u.bk, [{ k: `H` }])))}`, tag: `じゃま`, c: `p`, pic: inPic(`w`, null, 26, inLiqColor(u.bk.i)) })
          : g.inSlots(u) < 3 && out.push({ lime: u.uid, no: why, t: `相手の「${n}」へ：沈殿として入れる`, s: `底にたまり、場所を1つふさぐ`, tag: `じゃま`, c: `p`, pic: inPic(`p`, `lime`, 26) });
      }
  return out;
}
function inMixLeft(bk, take) {
  let i = bk.i.map((x) => ({ ...x }));
  for (let t of take) {
    let j = i.findIndex((x) => x.k === t.k);
    j >= 0 && i.splice(j, 1);
  }
  return { i, p: bk.p, made: [], pick: bk.pick };
}
export const inIsExp = (c) => gasModes(c).length > 0 || (c.fx?.play ?? []).some((a) => a[0] === `in_lime`);
// 「今できる」の「実験」：手札の実験を1枚1行
export function inNowExpRows(g, p) {
  return p.hand
    .map((id, ci) => [id, ci])
    .filter(([id], j, a) => inIsExp(getCard(id)) && a.findIndex((x) => x[0] === id) === j)
    .map(([id, ci]) => {
      let c = getCard(id),
        w = inExpWays(g, p, ci),
        ok = w.filter((x) => !x.no),
        m = gasModes(c);
      return inRow({
        v: `exp|${ci}`,
        cls: ok.length ? `` : `no`,
        left: `<span class="inlc">${m.length ? inPic(`g`, MODE_GAS[m[0]][0], 30) : inPic(`p`, `lime`, 30)}</span>`,
        title: `⚗ ${esc(c.name)}`,
        text: w.length
          ? w.map((x) => (x.no ? `<span class="indim">・${esc(x.t)}（${esc(x.no)}）</span>` : `・${esc(x.t)}：${esc(x.s.replace(/<[^>]+>/g, ``))}`)).join(`<br>`)
          : m.length
            ? `材料のイオンがビーカーにない（使うと1枚引くだけ）。${esc(m.map((x) => ({ zn: `H⁺`, cu: `H⁺とNO₃⁻かSO₄²⁻`, el: `Cl⁻` })[x]).filter(Boolean).join(`・`))}をビーカーに入れてから`
            : `今は入れられるビーカーがない`,
        right: tag(`w`, `${ok.length}通り ›`),
      });
    });
}
// 沈殿の片づけ方（今できるものだけ）：ろ過・H⁺・アンモニア水
export function inPptWays(g, p, u) {
  let w = [],
    names = u.bk.p.map((q) => IN_PPT[q.k].name).join(`・`);
  w.push({ k: `f`, t: `ろ過（2J）`, s: `${names}を全部取りのぞく。イオンは持ち主の捨て札へ`, no: p.J >= 2 ? `` : `Jが足りない` });
  let hi = p.hand.findIndex((c) => getCard(c).fx?.ion === `H`);
  if (hi >= 0) {
    let t = inTry(g, p, u, `H`);
    t.ev[0]?.t === `h` && w.push({ k: `h`, t: `H⁺を入れる`, s: `${IN_PPT[t.ev[0].key].name}が溶け、${t.ev[0].back ? S(t.ev[0].back.k) + `が戻って、` : ``}${inBkName(t.id, t.r.bk)}${t.card?.power != null ? ` ${t.card.power}/${t.card.hp}` : ``}になる` });
  }
  let ai = p.hand.findIndex((c) => (getCard(c).fx?.play ?? []).some((a) => a[0] === `in_ammonia`)),
    am = u.bk.p.filter((q) => IN_PPT[q.k].am);
  ai >= 0 &&
    am.length &&
    w.push({
      k: `a`,
      t: `アンモニア水`,
      s: `${am.map((q) => q.i.filter((x) => x.k === `Ag` || x.k === `Cu`).map((x) => `${S(x.k)}${x.o === p.idx ? `` : `（相手の手札へ）`}`).join(`・`)).join(`・`)}が持ち主の手札に戻る。1枚引く`,
    });
  return w;
}
export function inNowPptRows(g, p) {
  return p.field
    .filter((u) => u.bk?.p.length)
    .map((u) => {
      let w = inPptWays(g, p, u);
      return inRow({
        v: `ppt|${u.uid}`,
        left: `<span class="inlc">${inPic(`p`, u.bk.p[0].k, 30)}</span>`,
        title: esc(u.bk.p.map((q) => IN_PPT[q.k].name).join(`・`)),
        text: `自分の「${esc(inBkName(u.card, u.bk))}」の底<br>${w.map((x) => (x.no ? `<span class="indim">・${esc(x.t)}：${esc(x.no)}</span>` : `・${esc(x.t)}：${esc(x.s)}`)).join(`<br>`)}`,
        right: tag(`w`, `${w.filter((x) => !x.no).length}通り ›`),
      });
    });
}

// ---- 「イオンから」：選んだイオン q の有名な液・水溶液・反応 ----
const GAS_EXP = Object.entries(IN_GAS_HOW).flatMap(([gas, a]) => a.filter(([x]) => x).map(([x, i]) => ({ gas, x, i })));
export function inByIon(g, p, q, grp) {
  let RT = g && p ? inReach(g, p) : {},
    st = g ? g.inStars() : new Set(),
    status = (key, ing, exp) => (g && p ? inStatus(g, p, RT, key, ing, exp) : null),
    row = (key, z, o) => [z ? z.o : 0, inRow({ ...o, v: `show|${key}`, cls: `${o.cls ?? ``}${z && z.o > 1 ? ` no` : ``}`, right: (o.right ?? ``) + (z ? `<span class="inbd">${tag(z.c, z.t)}</span>` : ``) })],
    sorted = (a) => (g ? a.sort((x, y) => x[0] - y[0]) : a).map((x) => x[1]),
    pr = (IN_ION[q].sign > 0 ? IN_ANS : IN_CATS).map((x) => [x, IN_ION[q].sign > 0 ? inResult(q, x) : inResult(x, q)]),
    out = {};
  out.liq = sorted(
    IN_LIQ.filter((l) => l.ions.includes(q)).map((l) => {
      let th = st.has(l.id),
        got = (p?.inLiq ?? []).includes(l.id),
        z = status(`L:${l.id}`, l.ions);
      return row(`L:${l.id}`, z, {
        cls: th ? `th` : ``,
        left: `<span class="inlc">${inMini(l.p, l.h)}</span>`,
        title: `${th ? `★ ` : ``}${esc(l.name)} ${ions(l.ions)}`,
        text: `${esc(l.text)}${th ? `<br><span class="instar">★ ${esc(l.star)}</span>` : ``}`,
        right: got ? tag(`pt o`, `済み`) : tag(`pt${th ? `` : ` o`}`, `+${th ? 2 : 1}点`),
      });
    }),
  );
  let rx = (y) =>
    pr
      .filter(([, r]) => r.y === y)
      .map(([x, r]) => {
        let key = r.y === `w` ? `S:${r.key}` : r.y === `p` ? `P:${r.key}` : r.y === `nn` ? `N` : `G:${r.gas}`;
        return row(key, status(key, r.key.split(`+`)), {
          left: `<span class="inlc">${inPic(r.y, r.gas ?? r.key, 30)}</span>`,
          title: `＋${S(x)} → ${esc(r.name)}${r.y === `w` ? ` ${inMini(r.p, r.h)}` : ``}`,
          text: r.y === `nn` ? `自分なら+2J　相手なら+1J` : r.y === `g` ? `自分なら${esc(IN_GAS[r.gas].text)}<br>相手なら1枚引く` : r.y === `p` ? `片づけ方：${esc(r.text.replace(/^.*片づけ方：/, ``))}` : esc(r.text),
        });
      });
  out.sol = sorted(rx(`w`));
  let gx = GAS_EXP.filter((x) => x.i.includes(q)).map((x) => {
    let key = `G:${x.gas}`;
    return row(key, status(key, x.i, x.x), {
      left: `<span class="inlc">${inPic(`g`, x.gas, 30)}</span>`,
      title: `⚗${esc(getCard(x.x).name)}${x.i.filter((k) => k !== q).map((k) => `＋${S(k)}`).join(``)} → ${esc(IN_GAS[x.gas].name)}`,
      text: esc(IN_GAS[x.gas].text),
    });
  });
  out.rx = sorted([...rx(`p`), ...rx(`nn`), ...rx(`g`), ...gx]);
  return grp ? out[grp] : out;
}
// 有名な液・水溶液・反応の切りかえボタン（できる数/全部の数）
export function inByIonCounts(g, p, q) {
  let o = inByIon(g, p, q);
  return Object.fromEntries(Object.entries(o).map(([k, a]) => [k, [a.filter((h) => /intag ok/.test(h)).length, a.length]]));
}
// イオンの丸ボタン（6個×2段）。手札・自分・相手の印
export function inIonChips(g, p, sel) {
  let hand = p ? handIons(p) : [],
    own = p ? p.field.flatMap((u) => u.bk?.i.map((x) => x.k) ?? []) : [],
    opp = g && p ? g.opponents(p).flatMap((q) => q.field.flatMap((u) => u.bk?.i.map((x) => x.k) ?? [])) : [],
    a = p ? [...ALL].sort((x, y) => hand.includes(y) - hand.includes(x) || own.includes(y) - own.includes(x) || opp.includes(y) - opp.includes(x)) : ALL;
  return `<div class="inchips">${a
    .map(
      (k) =>
        `<button data-a="rt" data-v="ion|${k}" aria-pressed="${k === sel}" class="${cl(k)}"><b>${S(k)}</b><span class="inwh">${hand.includes(k) ? `<i>手札</i>` : ``}${own.includes(k) ? `<i class="ow">自分</i>` : ``}${opp.includes(k) ? `<i class="op">相手</i>` : ``}</span></button>`,
    )
    .join(``)}</div>`;
}
// 表（36マス）。手札にあるイオンの行と列を明るくする
export function inGridHTML(p, big) {
  let hand = p ? handIons(p) : null;
  return `<div class="ingrid${big ? ` big` : ``}"><span></span>${IN_ANS.map((a) => `<span class="${hand?.includes(a) ? `hv` : ``}">${S(a)}</span>`).join(``)}${IN_CATS.map(
    (c) =>
      `<span class="${hand?.includes(c) ? `hv` : ``}">${S(c)}</span>` +
      IN_ANS.map((a) => {
        let r = inResult(c, a),
          key = r.y === `w` ? `S:${r.key}` : r.y === `p` ? `P:${r.key}` : r.y === `nn` ? `N` : `G:${r.gas}`;
        return `<button class="ingc ${r.y}${hand && !hand.includes(c) && !hand.includes(a) ? ` dim` : ``}" data-a="rt" data-v="show|${key}" aria-label="${esc(r.name)}">${inPic(r.y, r.gas ?? r.key, big ? 44 : 28)}${big ? `<b>${esc(r.name)}</b>` : ``}<span>${r.y === `w` ? (big ? inMini(r.p, r.h) : `${r.p}/${r.h}`) : r.l}</span></button>`;
      }).join(``),
  ).join(``)}</div>`;
}
export const inLegend = () =>
  `<div class="inleg">${[[`w`, `Na+Cl`, `水溶液`], [`p`, `Ag+Cl`, `沈殿（底にたまる）`], [`nn`, ``, `中和`], [`g`, `CO2`, `気体（あわが出る）`]].map((x) => `<span>${inPic(x[0], x[1], 30)}${x[2]}</span>`).join(``)}</div>`;
// key から出すカードの ID
export const inKeyCard = (key) => {
  let [t, x] = key.split(`:`);
  return t === `S` ? `R:S:${x}` : t === `P` ? `R:P:${x}` : t === `N` ? `R:N` : t === `G` ? `R:G:${x}` : t === `L` ? x : null;
};
export const inKeyIons = (key) => {
  let [t, x] = key.split(`:`);
  return t === `L` ? IN_LIQ.find((l) => l.id === x).ions : t === `N` ? [`H`, `OH`] : t === `G` ? (IN_GAS_HOW[x]?.find(([e]) => !e)?.[1] ?? []) : x.split(`+`);
};
// イオンのカードを大きくしたとき：水溶液にすると・反応（行を押すとそのカード）
export function inIonDetailHTML(k, live = !0) {
  let pr = (IN_ION[k].sign > 0 ? IN_ANS : IN_CATS).map((x) => [x, IN_ION[k].sign > 0 ? inResult(k, x) : inResult(x, k)]),
    w = pr.filter(([, r]) => r.y === `w`),
    o = pr.filter(([, r]) => r.y !== `w`),
    b = (x, r, right) => `<${live ? `button` : `div`} class="inli" ${live ? `data-a="inshow" data-v="${r.id}"` : ``}><span>${inIonPill(x)}</span><span class="lk">${esc(r.name)}</span><span>${right}${live ? ` ›` : ``}</span></${live ? `button` : `div`}>`;
  return `<div class="inionx">${w.length ? `<div class="inbx"><b>水溶液にすると</b>${w.map(([x, r]) => b(x, r, `${r.p}/${r.h}`)).join(``)}</div>` : ``}${o.length ? `<div class="inbx"><b>反応</b>${o.map(([x, r]) => b(x, r, tag(r.y, r.l))).join(``)}</div>` : ``}</div>`;
}
// イオンのカードの中の一覧（設計の10の1）。水溶液は手札にあるイオンとの組を先に、5つ目からは「ほか」を押して見る。
//   反応は、できる物と効果。H⁺は溶かせる沈殿。材料に使う実験も。live なら行を押すとそのカード
export function inIonFaceHTML(k, hand = [], live = !0) {
  let pr = (IN_ION[k].sign > 0 ? IN_ANS : IN_CATS).map((x) => [x, IN_ION[k].sign > 0 ? inResult(k, x) : inResult(x, k)]),
    w = pr.filter(([, r]) => r.y === `w`).sort((a, b) => hand.includes(b[0]) - hand.includes(a[0])),
    o = pr.filter(([, r]) => r.y !== `w`),
    row = (left, id, name, right, sub) =>
      `<${live && id ? `button` : `div`} class="inli${sub ? ` sub` : ``}" ${live && id ? `data-a="inshow" data-v="${id}"` : ``}><span>${left}</span><span><span class="lk">${esc(name)}</span>${sub ? `<small>${sub}</small>` : ``}</span><span>${right}${live && id ? ` ›` : ``}</span></${live && id ? `button` : `div`}>`,
    ws = w.map(([x, r]) => row(inIonPill(x), r.id, r.name, `${hand.includes(x) ? `<span class="intag has">手札</span> ` : ``}${r.p}/${r.h}`)),
    os = o.map(([x, r]) =>
      row(
        inIonPill(x),
        r.id,
        r.y === `g` ? IN_GAS[r.gas].name : r.name,
        tag(r.y, r.l),
        r.y === `p` ? `底にたまる。片づけ：${esc(r.text.replace(/^.*片づけ方：/, ``))}` : r.y === `nn` ? `2枚とも消える。自分なら+2J・相手なら+1J` : `${esc(IN_GAS[r.gas].text)}（相手のビーカーなら逃げて1枚引く）`,
      ),
    ),
    dis = k === `H` ? Object.keys(IN_PPT).filter((q) => q !== `lime` && IN_PPT[q].h).map((q) => row(inPic(`p`, q, 22), `R:P:${q}`, IN_PPT[q].name, ``, `溶けて、陽イオンがビーカーにもどる`)) : [],
    ex = Object.entries(IN_GAS_HOW).flatMap(([gas, a]) =>
      a.filter(([x, ks]) => x && ks.includes(k)).map(([x, ks]) => row(`⚗`, x, `${getCard(x).name} → ${IN_GAS[gas].name}`, ``, `${ks.map(S).join(`と`)}を自分のビーカーに入れてから使う。${esc(IN_GAS[gas].text)}`)),
    ),
    box = (t, a, more) => (a.length ? `<div class="inbx"><b>${t}</b>${more && a.length > 4 ? `${a.slice(0, 4).join(``)}<details class="inmore"><summary>ほか${a.length - 4}つ</summary>${a.slice(4).join(``)}</details>` : a.join(``)}</div>` : ``);
  return `<div class="inface">${box(`水溶液にすると`, ws, !0)}${box(`反応`, os)}${box(`溶かせる沈殿`, dis)}${box(`材料に使う実験`, ex)}</div>`;
}
// 手札で小さいとき：沈殿・中和・気体の印と数
export function inIonDots(k) {
  let pr = (IN_ION[k].sign > 0 ? IN_ANS : IN_CATS).map((x) => (IN_ION[k].sign > 0 ? inResult(k, x) : inResult(x, k))),
    n = (y) => pr.filter((r) => r.y === y).length;
  return `<div class="indots">${n(`p`) ? tag(`p`, `▼${n(`p`)}`) : ``}${n(`nn`) ? tag(`nn`, `◆${n(`nn`)}`) : ``}${n(`g`) ? tag(`g`, `●${n(`g`)}`) : ``}</div>`;
}
// 図鑑の「反応でできるもの」の5つの欄のカードの ID
export function inDexGroups() {
  let sol = Object.keys(IN_SOL).map((k) => `R:S:${k}`),
    ppt = Object.keys(IN_PPT).filter((k) => k !== `lime`).map((k) => `R:P:${k}`);
  return [
    [`水溶液`, sol],
    [`沈殿`, ppt],
    [`中和`, [`R:N`]],
    [`気体`, Object.keys(IN_GAS).map((g) => `R:G:${g}`)],
    [`有名な液`, IN_LIQ.map((l) => l.id)],
  ];
}
// 入れ方の文（「NO₃⁻ → 自分の「塩酸」」）
export function inWayText(g, p, w) {
  let u = w.tg === `new` ? null : g.findUnit(w.tg);
  return `${w.seq.map(S).join(`と`)} → ${u ? `${u.owner === p.idx ? `自分` : `相手`}の「${esc(inBkName(u.card, u.bk))}」` : `新しいビーカー`}`;
}
export { S as inS, gasModes as inGasModes };
