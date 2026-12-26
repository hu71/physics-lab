// 糖質化学（lab-sugar2【3】【4】）の画面：実験台の小さい札、カードの「切ると」、切る・分解するの説明。
// 対戦の決まりは sugar.js、粒の計算と絵は sugar-core.js。
import { getCard, escapeHTML, sgSpecOf } from "./view-20261226124438.js";
import { sgCutOnce, sgFormId, sgFullValue, sgArtSVG, SG_STAGE } from "./sugar-core-20261226124438.js";

const VB = `viewBox="0 0 200 140"`;
const pw = (id) => `${getCard(id).power}/${getCard(id).hp}`;
// 小さい粒の絵（「切ると」の中の物）
const mini = (id, cut) => `<svg class="sgmini" ${VB} aria-hidden="true">${sgArtSVG(sgSpecOf(id), { cut: !!cut })}</svg>`;
// 名前を押すと、そのカードを開く（data-sgnav。前のカードには「もどる」で戻れる）
const nav = (id) => `<button class="sgnav" data-sgnav="${id}">${mini(id)}<b>${escapeHTML(getCard(id).name)}</b><small>${pw(id)}</small></button>`;

// カードの下の「切ると」（図鑑・手札・市場・研究のカード）。糖でなければ空
export function sgCardExtra(id) {
  let s = sgSpecOf(id);
  if (!s) return ``;
  let f = sgFullValue(s),
    full = `全部分解すると：<b>${f.J}J</b>${f.draw ? `と<b>${f.draw}枚</b>引く` : ``}`;
  if (s.len === 1) return `<div class="sgcut info" data-sgfrom="${id}"><b>分解すると</b>：${id === `S79` ? `+1Jと1枚引く` : `+1J`}（1ターンに全部で3つまで）。実験台から無くなる。</div>`;
  if (s.cel)
    return `<div class="sgcut info" data-sgfrom="${id}"><b>切ると</b>：自分では切れない。セルラーゼか酸による加水分解で ${nav(`S78`)}＋${nav(`S78`)}<br>${full}</div>`;
  let r = sgCutOnce(s),
    rest = sgFormId(r.rest.g, r.rest.f, r.rest.k, r.rest.br),
    two = s.x?.includes(`dex`) ? sgCutOnce(s, `two`) : null,
    k = s.k ?? 1;
  return `<div class="sgcut info" data-sgfrom="${id}"><b>✂ 切ると</b>（1ターンに${k}回${k > 1 ? `まで` : ``}）：<div class="sgrow">${nav(rest)}＋${r.out.map(nav).join(`＋`)}</div>${
    two ? `<div class="small">最初は2つ外してもよい：</div><div class="sgrow">${[sgFormId(two.rest.g, two.rest.f, two.rest.k, two.rest.br), ...two.out].map(nav).join(`＋`)}</div>` : ``
  }<div class="small">名前・★・効果は最初に切ったときに無くなる。外れたブドウ糖は、元の糖と同じく攻撃できるか・できないかを引きつぐ。</div>${full}</div>`;
}
// 実験台の小さいカード：「✂ あと2回」「✂ すみ」「1J になる」「切れない」の札。粒の絵
export function sgMiniUnit(g, u, html) {
  let s = sgSpecOf(u.card);
  if (!s) return html;
  let mine = g.cur?.idx === u.owner,
    tag = ``;
  if (u.sg?.lock) tag = `<span class="sgtag no">🔒 メイラード</span>`;
  else if (s.len === 1) tag = `<span class="sgtag dec">${u.card === `S79` ? `1J＋1枚` : `1J`} になる</span>`;
  else if (s.cel) tag = `<span class="sgtag no">切れない</span>`;
  else if (mine) {
    let n = g.sgCutsLeft(u);
    tag = n > 0 ? `<span class="sgtag ok">✂ あと${n}回</span>` : `<span class="sgtag no">✂ すみ</span>`;
  }
  u.sg?.inh && (tag += `<span class="ubadge" title="酵素の阻害：このターンは切る・分解するができない">阻害</span>`);
  u.sg?.frz && (tag += `<span class="ubadge" title="凍結乾燥：ダメージ−1">凍</span>`);
  html = html.replace(/<div class="art">[\s\S]*?<\/svg><\/div>/, `<div class="art"><svg ${VB}>${sgArtSVG(s, { cut: s.len >= 2 && !s.cel, brown: !!u.sg?.lock })}</svg></div>`);
  return html.replace(/<\/div>$/, `${tag}</div>`);
}
// 分解の残り「分解 残り ●●○」（自分のターンの上の列）
export function sgEndChipHTML(g, p) {
  if (!g.sgOn?.()) return ``;
  let cap = g.sgDecCap(p),
    left = g.sgDecLeft(p);
  return `<span class="chip ${left ? `ok` : `no`}" title="ブドウ糖・果糖を分解してJにできる数（1ターンに全部で${cap}つまで。実験カードの分も数える）">分解 残り <b class="sgdots">${`●`.repeat(left)}${`○`.repeat(cap - left)}</b></span>`;
}
// 実験台の糖を押したときの説明とボタン。btns・acts に足す。app は画面（doOrSend など）
export function sgInfoHTML(app, g, u, mine, btns, acts) {
  let s = sgSpecOf(u.card);
  if (!s) return ``;
  let my = mine && app.isMyTurn() && !app.pending;
  if (my) {
    if (s.len >= 2) {
      let w = g.sgCutWhy(u);
      if (w) btns.push(`<p class="small">切れない：${escapeHTML(w)}</p>`);
      else {
        let opts = [[``, void 0]];
        s.x?.includes(`dex`) && !g.sgCutWhy(u, `two`) && opts.push([`two`, `two`]);
        g.hasFlagP(g.p(u.owner), `sg_star_malt`) && s.len >= 4 && !g.sgCutWhy(u, `malt`) && opts.push([`malt`, `malt`]);
        for (let [k, o] of opts) {
          let pv = g.sgCutPreview(u, o),
            lbl = o === `two` ? `✂ 2つ切る` : o === `malt` ? `✂ 麦芽糖を外す（糖鎖の解析★）` : s.x?.includes(`dex`) ? `✂ 1つ切る` : `✂ 切る`;
          btns.push(`<button class="btn" data-a="sgcut${k}">${lbl}：${pv.map((x) => escapeHTML(getCard(x).name)).join(`＋`)}</button>`);
          acts[`sgcut${k}`] = () => (app.closeModal(), app.doOrSend({ t: `sgc`, u: u.uid, o }, async () => g.sgCut(u.uid, o)));
        }
        g.sgCutsLeft(u) > 1 &&
          (btns.push(`<button class="btn sub" data-a="sgcutall">✂ 全部切る（このターンに切れるだけ。あと${g.sgCutsLeft(u)}回）</button>`),
          (acts.sgcutall = () => (app.closeModal(), app.doOrSend({ t: `sgc`, u: u.uid, o: `all` }, async () => g.sgCut(u.uid, `all`)))));
      }
    } else {
      let w = g.sgDecWhy(u);
      if (w) btns.push(`<p class="small">分解できない：${escapeHTML(w)}</p>`);
      else {
        let gn = g.sgDecGain(g.p(u.owner), u);
        btns.push(`<button class="btn" data-a="sgdec">⚡ 分解する：+${gn.J}J${gn.draw ? `・${gn.draw}枚引く` : ``}（分解 残り${g.sgDecLeft(g.p(u.owner))}）</button>`);
        acts.sgdec = () => (app.closeModal(), app.doOrSend({ t: `sgd`, u: u.uid }, async () => g.sgDecompose(u.uid)));
      }
    }
  }
  let st = [];
  u.sg?.lock && st.push(`メイラード反応：壊れるまで、切る・分解する・つなぐことができない`);
  u.sg?.inh && st.push(`酵素の阻害：このターンは切る・分解するができない`);
  u.sg?.noDec !== void 0 && g.p(u.owner).turns <= u.sg.noDec && st.push(`次の自分のターンまで分解できない`);
  u.sg?.honey && st.push(`はちみつ★：分解すると+1J多い`);
  return `<div class="info">${SG_STAGE[s.len]}${s.cel ? `（セルロース入り）` : ``}　粒 ${s.len}${s.len >= 2 && !s.cel ? `　このターン あと${g.sgCutsLeft(u)}回切れる` : ``}${st.length ? `<br>${st.map(escapeHTML).join(`<br>`)}` : ``}</div>${sgCardExtra(u.card)}`;
}
// 研究の前に、できる糖を出す（粒の絵と力/耐久）。a,b：材料のカードID
export function sgResearchPreview(id) {
  let s = sgSpecOf(id);
  if (!s) return ``;
  let c = getCard(id);
  return `<div class="info sgprev"><svg class="sgmini big" ${VB} aria-hidden="true">${sgArtSVG(s)}</svg>できる糖：<b>${escapeHTML(c.name)}</b>　${s.cel ? `セルロース入り` : `${SG_STAGE[s.len]}（粒${s.len}）`}　力${c.power}/耐久${c.hp}</div>`;
}
// 「切ると」の名前を押したとき：そのカードを開く。open(id, from)
export function installSgNav(open) {
  if (globalThis.__sgNavOn) return;
  globalThis.__sgNavOn = !0;
  document.addEventListener(
    `click`,
    (e) => {
      let b = e.target.closest?.(`[data-sgnav]`);
      if (!b) return;
      (e.preventDefault(), e.stopPropagation());
      open(b.dataset.sgnav, b.closest(`[data-sgfrom]`)?.dataset.sgfrom);
    },
    !0,
  );
}
