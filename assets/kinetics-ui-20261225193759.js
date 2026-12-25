// 反応速度論の画面（lab-next/2-kinetics/kinetics-field-final.md 11節）。カードの形はほかの分野と同じで、足すのは
// 小さいカードの絵の下の「進みのマス」・右上の種類の印・下の「次：…」・状態で変わる絵・大きいカードの予定・反応の予定表。
import { getCard, escapeHTML, knArtSVG, knMergedArtSVG } from "./view-20261225193759.js";
import { knSpec, knStageAt, knPlan, KN_KIND } from "./kinetics-20261225193759.js";

export const KN_MARK = { ox: [`酸`, `過剰酸化する`], ex: [`爆`, `爆発する`], st: [`安`, `安定`], osc: [`振`, `振動する`] };
const ST_NAME = { raw: `原料`, prod: `生成物`, ox: `過剰酸化`, boom: `爆発`, red: `赤`, purple: `紫`, blue: `青` };
// 段階の名前と力/耐久（「生成物 3/4」「紫 2/5」）
export function knStText(g) {
  return g.s === `boom` ? `爆発` : `${ST_NAME[g.s]} ${g.st[0]}/${g.st[1]}`;
}
// 段階の絵の名前（K01p など）。爆発する物は、爆発の1つ前（進み3）にも絵がある
export function knArtKey(id, sp, p) {
  let g = knStageAt(sp, p),
    sfx = g.s === `prod` ? (sp.k === `ex` && p === 3 ? `x` : `p`) : g.s === `ox` ? `x` : g.s === `purple` ? `p` : g.s === `blue` ? `b` : ``;
  if (!sfx) return id;
  return knArtSVG(id + sfx) ? id + sfx : sp.k === `ex` && sfx === `x` && knArtSVG(id + `p`) ? id + `p` : id;
}
// 合成した物質（大合成の3枚以外）：材料2枚それぞれの、今の段階にあたる絵の名前
function knPartKey(pid, g, p) {
  let ps = knSpec(pid),
    want = g.s === `prod` || g.s === `purple` ? `p` : g.s === `blue` ? (ps.k === `osc` ? `b` : `p`) : g.s === `ox` ? `x` : ``;
  ps.k === `ex` && g.s === `prod` && p === 3 && (want = `x`);
  if (!want) return pid;
  for (let s of [want, `p`]) if (knArtSVG(pid + s)) return pid + s;
  return pid;
}
// 実験台の物質の絵（段階で変わる）。合成した物は材料2枚の今の絵を合わせる
export function knUnitArt(id, p) {
  let c = getCard(id),
    sp = knSpec(id);
  if (c.parents && !knArtSVG(id)) {
    let g = knStageAt(sp, p),
      [a, b] = c.parents;
    return knMergedArtSVG(id, knPartKey(a, g, p), knPartKey(b, g, p));
  }
  let k = knArtKey(id, sp, p);
  return k !== id ? knArtSVG(k) : null;
}
// 図鑑・大きいカードで見られる、ほかの状態の絵
export function knStatesHTML(id) {
  let sp = knSpec(id);
  if (!sp) return ``;
  let ps = sp.k === `ox` ? [[0, `原料`], [1, `生成物`], [3 + (sp.late ?? 0), `過剰酸化したあと`]] : sp.k === `ex` ? [[0, `原料`], [2, `生成物`], [3, `爆発の1つ前`]] : sp.k === `st` ? [[0, `原料`], [2, `生成物`]] : [[0, `赤`], [2, `紫`], [3, `青`]],
    c = getCard(id);
  let cell = (p, t) => {
    let a = knUnitArt(id, p) ?? knArtSVG(id) ?? ``;
    if (!a && c.parents) a = knMergedArtSVG(id, c.parents[0], c.parents[1]);
    let g = knStageAt(sp, p);
    return `<div class="knst ${g.prod ? `gold` : ``}">${a}<span>${t} ${g.st[0]}/${g.st[1]}</span></div>`;
  };
  return `<div class="knstates">${ps.map(([p, t]) => cell(p, t)).join(``)}</div>`;
}
// 進みのマス：1マス＝1ターン。黒いわくが今。生成物は金色（安定は「∞」）、過剰酸化はオレンジの「弱」、爆発は赤の「爆」、振動は色
export function knSquares(sp, p, n = 5, from = Math.max(0, p - 1)) {
  let st = from,
    o = ``;
  for (let q = st; q < st + n; q++) {
    let g = knStageAt(sp, q),
      cls = g.s,
      t = ``;
    g.s === `ox` && (t = `弱`);
    g.s === `boom` && (t = `爆`);
    g.s === `prod` && sp.k === `st` && q === st + n - 1 && (t = `∞`);
    o += `<i class="knq ${cls}${q === p ? ` now` : ``}">${t}</i>`;
    if (g.s === `boom`) break;
  }
  return `<div class="knqs">${o}</div>`;
}
// 次のターンのはじめにどうなるか
export function knNextText(g, u) {
  let sp = knSpec(u.card),
    o = g.p(u.owner);
  if (u.kn.lockT === o.turns + 1) return `次：失活で進まない`;
  if (u.kn.stop) return `次：止めてある`;
  let a = knStageAt(sp, u.kn.p),
    b = knStageAt(sp, u.kn.p + 1);
  if (b.s === `boom`) return `次：爆発！`;
  if (a.s === b.s) return b.s === `prod` && sp.k === `st` ? `安定（ずっと生成物）` : `次：${knStText(b)}`;
  if (b.s === `ox`) return `次：過剰酸化 ${b.st[0]}/${b.st[1]}`;
  return `次：${knStText(b)}`;
}
// 実験台の小さいカード：段階の絵・右上の種類の印・マス・「次：…」・止めた／失活の札
export function knMiniUnit(g, u, html) {
  let sp = knSpec(u.card);
  if (!sp) return html;
  let art = knUnitArt(u.card, u.kn.p),
    nx = knNextText(g, u),
    o = g.p(u.owner),
    // 失活：次のその人のターンまで（そのターンの間も）
    lock = u.kn.lockT !== void 0 && (o.turns < u.kn.lockT || (o.turns === u.kn.lockT && g.cur?.idx === o.idx)),
    m = KN_MARK[sp.k];
  art && (html = html.replace(/<div class="art">[\s\S]*?<\/svg><\/div>/, `<div class="art">${art}</div>`));
  // 生成物は光らせる。力0は灰色の丸
  g.knIsProd(u) && (html = html.replace(/^<div class="mini card /, `<div class="mini card knprod `));
  g.power(u) === 0 && (html = html.replace(/<div class="pw">/, `<div class="pw ecoff">`));
  let warn = nx === `次：爆発！` ? ` boom` : /過剰酸化/.test(nx) ? ` ox` : ``;
  return html.replace(
    /<\/div>$/,
    `<span class="knmark ${sp.k}" title="${m[1]}物質">${m[0]}</span>${knSquares(sp, u.kn.p)}<div class="knnext${warn}">${escapeHTML(nx)}</div>${u.kn.stop ? `<span class="ubadge knstop" title="止めてある：次のはじめに進まない">⏸</span>` : ``}${lock ? `<span class="ubadge knlock" title="失活">失活</span>` : ``}${(u.knRedT ?? 0) > 0 ? `<span class="ubadge pplast" title="希釈：受けるダメージ−1">薄</span>` : ``}</div>`,
  );
}
// 予定（6ターン分）の表。p：今の進み（手札などは0＝出したターン）。stop：次に進まない
export function knPlanHTML(id, p = 0, stop = !1, here = !1) {
  let sp = knSpec(id);
  if (!sp) return ``;
  let pl = knPlan(id, p, 6, stop),
    rows = pl
      .map((x, k) => {
        let lbl = here ? (k ? `${k}ターン後` : `今`) : `${k + 1}ターン目`;
        return `<tr class="${x.prod ? `gold` : ``} ${x.s}"><th>${lbl}</th><td>${knSquares(sp, x.p, 1, x.p).replace(`knqs`, `knqs one`)}</td><td>${escapeHTML(knStText(x))}${x.s === `boom` ? `（相手の物質・器具すべてに${sp.boom}ダメージ）` : ``}</td></tr>`;
      })
      .join(``);
  return `<div class="knplan"><b>${here ? `これからの予定` : `出してからの予定`}（${KN_KIND[sp.k]}）</b><table>${rows}</table><p class="small">${here ? `自分のターンのはじめに1ずつ進む。` : `出したターンが1ターン目（進み0）。自分のターンのはじめに1ずつ進む。`}金色は生成物（計測できる）。</p></div>`;
}
// 大きいカード（実験台の物質）：段階の絵と今の力・耐久
export function knBigCard(g, u, cardHTML) {
  let sp = knSpec(u.card),
    a = knUnitArt(u.card, u.kn.p),
    h = cardHTML(u.card, { power: g.power(u), hp: g.hp(u) });
  a && (h = h.replace(/<div class="art">[\s\S]*?<\/svg><\/div>/, `<div class="art">${a}</div>`));
  // 次に爆発するときは、当たる相手の物の一覧（自動で爆発するので、持ち主の相手側）
  let warn = ``;
  if (!u.kn.stop && knStageAt(sp, u.kn.p + 1).s === `boom`) {
    let o = g.p(u.owner),
      hit = g.opponents(o).flatMap((q) => q.field.filter((v) => !v.ec?.one && [`particle`, `device`].includes(getCard(v.card).type)));
    warn = `<div class="info knwarn">💥 次の${escapeHTML(o.name)}のターンのはじめに爆発。${hit.length ? `当たる物（${sp.boom}ダメージ）：${hit.map((v) => `${escapeHTML(g.uName(v))}${g.hp(v) - v.dmg <= sp.boom ? `（壊れる）` : ``}`).join(`・`)}` : `相手の物質・器具はありません。`}</div>`;
  }
  return h + warn + knPlanHTML(u.card, u.kn.p, !!u.kn.stop, !0) + knStatesHTML(u.card);
}
// 「ターンの終わりに」の札：次の自分のターンのはじめに起こること（生成物になる・過剰酸化・爆発）
export function knEndChipHTML(g, p) {
  let ss = g.knSubs(p);
  if (!ss.length) return ``;
  let n = { prod: 0, ox: 0, boom: 0 };
  for (let u of ss) {
    if (u.kn.stop) continue;
    let sp = knSpec(u.card),
      a = knStageAt(sp, u.kn.p),
      b = knStageAt(sp, u.kn.p + 1);
    b.s === `boom` ? n.boom++ : b.s === `ox` && a.s !== `ox` ? n.ox++ : !a.prod && b.prod && n.prod++;
  }
  let t = [n.prod ? `生成物${n.prod}` : ``, n.ox ? `過剰酸化${n.ox}` : ``, n.boom ? `爆発${n.boom}` : ``].filter(Boolean).join(`・`);
  return t ? `<span class="chip ${n.boom ? `no` : `ok`}" title="次の自分のターンのはじめに起こること">⏱次：${t}</span>` : ``;
}
// 反応の予定表：自分と相手の反応を、5ターン先まで（計測できるターンは金色）
export function knScheduleHTML(g, me) {
  let blk = (p) => {
    let ss = g.knSubs(p);
    if (!ss.length) return `<p class="small">反応はありません。</p>`;
    return `<table class="knsch"><tr><th></th>${[0, 1, 2, 3, 4, 5].map((k) => `<th>${k ? `${k}後` : `今`}</th>`).join(``)}</tr>${ss
      .map((u) => {
        let pl = knPlan(u.card, u.kn.p, 6, !!u.kn.stop),
          cells = pl.map((x) => `<td class="${x.prod ? `gold` : ``} ${x.s}">${escapeHTML(x.s === `boom` ? `💥爆発` : knStText(x))}</td>`).join(``);
        return `<tr><th>${escapeHTML(g.uName(u))}${u.kn.stop ? ` ⏸` : ``}</th>${cells}${`<td></td>`.repeat(6 - pl.length)}</tr>`;
      })
      .join(``)}</table>`;
  };
  let mine = g.p(me),
    opp = g.opponents(mine);
  return `<div class="sheet knschsheet"><h2>⏱ 反応の予定表</h2><p class="small">それぞれの人の、自分のターンのはじめに1ずつ進みます（止めた反応は1回休み）。<b class="gold">金色</b>は生成物で、計測できるターンです。</p>
    <h3>自分</h3>${blk(mine)}${opp.map((q) => `<h3>${escapeHTML(q.name)}</h3>${blk(q)}`).join(``)}<div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`;
}
// 反応の上に出す短い結果（「1→2 生成物に」「3→4 💥爆発」）
export function knShortPrev(g, u, n) {
  let sp = knSpec(u.card),
    a = u.kn.p,
    g0 = knStageAt(sp, a),
    ev = ``;
  for (let k = 1; k <= n; k++) {
    let x = knStageAt(sp, a + k);
    if (x.s === `boom`) return `${a}→${a + k} 💥爆発`;
    !g0.prod && x.prod && !ev && (ev = x.s === `purple` ? `紫に` : `生成物に`);
    x.s === `ox` && g0.s !== `ox` && (ev = `過剰酸化`);
    x.s === `blue` && g0.s !== `blue` && !ev && (ev = `青に`);
    x.s === `red` && g0.s !== `red` && (ev = `赤に`);
  }
  let x = knStageAt(sp, a + n);
  return `${a}→${a + n} ${ev || `${x.st[0]}/${x.st[1]}`}`;
}
// 加熱などで選ぶときの、反応の上の結果（「進み2→3　生成物になる」）。爆発するときは、こわれる相手のカードの数も
export function knPreview(g, purpose, cands, amt) {
  let o = {};
  for (let u of cands) {
    if (!u.kn) continue;
    let n = purpose === `kn_heat` ? amt || 1 : purpose === `kn_adv` || purpose === `kn_chain` || purpose === `kn_kmno4` || purpose === `kn_heatx` ? amt || 1 : 0;
    let o0 = g.p(u.owner);
    if (u.kn.lockT === o0.turns && g.cur?.idx === o0.idx && purpose !== `kn_cool` && purpose !== `kn_stop` && purpose !== `kn_det` && purpose !== `kn_boost`) o[u.uid] = `失活中：進められない`;
    else if (purpose === `kn_cool` || purpose === `kn_stop`) o[u.uid] = `止める（${u.kn.p}のまま）`;
    else if (purpose === `kn_lock`) o[u.uid] = `次は進まない`;
    else if (purpose === `kn_det`) o[u.uid] = `💥今すぐ爆発`;
    else if (purpose === `kn_boost`) o[u.uid] = `力${g.power(u)}→${g.power(u) + (amt || 1)}`;
    else if (purpose === `kn_diff`) o[u.uid] = knShortPrev(g, u, 1);
    else if (n) o[u.uid] = knShortPrev(g, u, n);
  }
  return o;
}
// 研究で物質どうしを選んだとき：できる物質の種類・生成物の力/耐久・予定（大合成になるかどうかは、研究したあとに分かる）
export function knMergePreviewHTML(id) {
  let sp = knSpec(id);
  if (!sp) return ``;
  let s = sp.k === `osc` ? `紫 ${sp.bz.p[0]}/${sp.bz.p[1]}・青 ${sp.bz.b[0]}/${sp.bz.b[1]}` : `生成物 ${sp.pr[0]}/${sp.pr[1]}`;
  return `<div class="info">合成すると：<b>${KN_KIND[sp.k]}する物質</b>（原料 ${sp.raw[0]}/${sp.raw[1]}、${s}${sp.k === `ex` ? `、爆発 ${sp.boom}ダメージ` : ``}）。進みは1本です。</div>${knPlanHTML(id, 0)}`;
}
// 図鑑の反応速度論のページ：化学で簡単にした所（設計の10節）
export function knDexNoteHTML() {
  return `<div class="info"><b>⏱ 化学で簡単にした所</b><br>反応の速さのちがいは、「何ターン目に生成物になるか」だけで表しました（0次・1次などの速さの変わり方は写していない）。ヨウ化水素の分解は実際には平衡になりますが、「安定」にまとめました。塩素と水素の爆発は、反応が一気に進む勢いを表したものです。実際のBZ反応は、閉じた容器ではいつか止まります。</div>`;
}
// 図鑑・手札・研究市場の大きいカードの下：物質なら予定
export function knCardExtra(id) {
  return knSpec(id) ? knPlanHTML(id, 0) + knStatesHTML(id) : ``;
}
