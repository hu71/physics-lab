import "./preload-20261226102313.js";
import {
  DISCOVERIES_PER_FIELD,
  FIELD_NAMES,
} from "./fields-20261226102313.js";
import * as LB from "./lab-20261226102313.js";
import {
  DISCOVERY_IDS as ALL_DISCOVERY_IDS,
  activeCardIds,
  cardHTML,
  applyCardLook,
  ensureArtDefs,
  getCard,
  namedFindPairs,
} from "./view-20261226102313.js";
// カード一覧も、今のラボ（?lab= か、最後に開いたラボ）の分野と常設だけ（lab-split2【9-6】）
var APP_NAME = LB.THIS_LAB.name,
  FIELD_IDS = LB.LAB_FIELD_IDS,
  DISCOVERY_IDS = ALL_DISCOVERY_IDS.filter((e) => LB.inLab(getCard(e).field.split(`+`)[0])),
  DISCOVERY_NOTE = ``,
  o = { neutral: `常設`, ...FIELD_NAMES },
  s = [`neutral`, ...FIELD_IDS],
  c = s.slice(1);
// ケミストリー・ラボの呼び名（カードの名前は置きかえない）
if (LB.IS_CHEM) {
  let re = /発見|粒子|装置|物理/,
    names = [...activeCardIds(), ...ALL_DISCOVERY_IDS].map(getCard).filter((t) => t && re.test(t.name)).map((t) => t.name);
  (LB.addChemKeep(names), LB.installChemWords());
}
document.title = `カード一覧 - ${APP_NAME}`;
try {
  // 見た目は、今のラボの設定（化学の設定がまだなければ、共通の設定）
  let t = JSON.parse(localStorage.getItem(LB.labKey(`pl-settings`)) ?? localStorage.getItem(`pl-settings`) ?? `{}`),
    e = t.theme;
  applyCardLook(t);
  (e === `A` || e === `B` || e === `C`) && (document.body.className = `theme-${e} lab-${LB.LAB}`); // ラボの印を残す（lab-sugar2【0】）
} catch {}
document.body.classList.add(`lab-${LB.LAB}`); // テーマの設定がなくても、ラボの印を付ける（lab-sugar2【0】）
LB.IS_CHEM && (getCard(`N03`).text = getCard(`N03`).text.replace(`（エントロピー以外）`, ``)); // 化学にはエントロピーがない（lab-sugar2【0】）
var l = (e) => /^S\d/.test(e) && getCard(e).cost !== 100,
  u = (e) => (l(e) ? `neutral` : e === `ENT` ? `heat` : getCard(e).field),
  groupOf = u,
  d = (e) => getCard(e).field.split(`+`)[0],
  f = (e) => cardHTML(e, { recipe: !1 }),
  p = (e) => `<div class="cl-grid">${e.map(f).join(``)}</div>`,
  // 物性：派ごとに分けて並べる（冷やす派・温める派・両派共通）。派のない分野はそのまま
  FAC_ORDER = [`冷やす派`, `温める派`],
  facOf = (e) => {
    let t = getCard(e);
    return FAC_ORDER.includes(t.archetype) ? t.archetype : t.type === `discovery` ? FAC_ORDER.find((n) => (t.parents ?? []).some((e) => getCard(e)?.archetype === n)) : void 0;
  },
  pf = (e) =>
    e.some(facOf)
      ? [...FAC_ORDER, void 0]
          .map((t) => {
            let n = e.filter((e) => facOf(e) === t);
            return n.length ? `<h3 class="dexsub">${t ?? `両派共通`}（${n.length}）</h3>${p(n)}` : ``;
          })
          .join(``)
      : p(e);
function m(e) {
  let n = [...activeCardIds(), ...(LB.inLab(`heat`) ? [`ENT`] : [])];
  return s
    .filter((t) => e === `all` || e === t)
    .map((e) => {
      // 常設は、共通と今のラボの分野の物だけ（lab-sugar2【0】）
      let r = n.filter((t) => u(t) === e && (e !== `neutral` || !FIELD_NAMES[getCard(t).field] || c.includes(getCard(t).field)));
      if (!r.length) return ``;
      let i = r.filter((e) => getCard(e).type === `law`),
        a = r.filter(l),
        // 値段100のカードは、いちばん後ろ（2026-12-25）
        s = r.filter((e) => getCard(e).type !== `law` && !l(e)).sort((e, t) => (getCard(e).cost === 100) - (getCard(t).cost === 100)),
        d = `<h2 class="dexgroup" style="--fc:var(--f-${e})">${o[e]}（${r.length}）</h2>`;
      return (
        a.length
          ? ((d += `<h3 class="dexsub">共通（${s.length}）</h3>${p(s)}<p class="small">各分野の常設カード：その分野の対戦で常設の山に並び、最初のデッキに入れられます。</p>`),
            (d += c
              .map((e) => {
                let n = a.filter((n) => getCard(n).field === e);
                return n.length
                  ? `<h3 class="dexsub" style="--fc:var(--f-${e})">${o[e]}（${n.length}）</h3>${p(n)}`
                  : ``;
              })
              .join(``)))
          : (d += pf(s)),
        i.length && (d += `<h3 class="dexsub">§ 法則（${i.length}）：時代の法則の候補</h3>${p(i)}`),
        // 糖質化学：切ってできる糖（買えない・研究に使えない。lab-sugar2【3】）
        e === `sugar` && (d += `<h3 class="dexsub">切ってできる糖（買えない・研究に使えない）</h3>${p([`SG:3.0.2.1`, `SG:4.0.1.0`, `SG:5.0.1.0`, `SG:6.0.1.0`, `SG:7.0.1.0`, `SG:2.1.1.0`, `SG:3.1.1.0`, `SG:4.1.1.0`])}`),
        d
      );
    })
    .join(``);
}
function h(t) {
  return c
    .filter((e) => t === `all` || t === e)
    .map((t) => {
      let n = DISCOVERY_IDS.filter((e) => d(e) === t);
      return `<h2 class="dexgroup" style="--fc:var(--f-${t})">${o[t]}（${n.length}）</h2>${pf(n)}`;
    })
    .join(``);
}
function g(e) {
  let t = namedFindPairs(e).map((e) => {
    let [t, n] = e.split(`|`);
    return `G:${t}+${n}`;
  });
  return `<h2 class="dexgroup" style="--fc:var(--f-${e})">${o[e]}（${t.length}）</h2>${p(t)}`;
}
var _ = {
  cards: `ふだんのカード・常設カード・法則・エントロピー。`,
  disc: `研究で、同じ分野・同じ種類の2枚を組み合わせると生まれる特別なカード（各分野${DISCOVERIES_PER_FIELD}種${DISCOVERY_NOTE ? `。${DISCOVERY_NOTE}` : ``}）。どの2枚かは、対戦で見つけてください。`,
  merge: `研究で、同じ分野・同じ種類の2枚を組み合わせると生まれるカード（大発見でないもの）。どの2枚かは、対戦で見つけてください。`,
};
function v() {
  let [e, t] = location.hash.replace(/^#/, ``).split(`-`),
    n = e === `disc` || e === `merge` ? e : `cards`;
  return {
    tab: n,
    field: (n === `cards` ? [...s, `all`] : n === `disc` ? [...c, `all`] : c).includes(t)
      ? t
      : n === `cards`
        ? `neutral`
        : c[0],
  };
}
var y = document.getElementById(`cards`);
function b() {
  let { tab: t, field: n } = v(),
    i = [
      [`cards`, `カード ${[...activeCardIds(), `ENT`].filter((e) => s.includes(groupOf(e))).length}`],
      [`disc`, `★ 大発見 ${DISCOVERY_IDS.length}`],
      [`merge`, `◆ 発見 ${c.reduce((n, f) => n + namedFindPairs(f).length, 0)}`],
    ]
      .map(
        ([e, n]) =>
          `<button class="${t === e ? `on` : ``}" data-h="${e}-${e === `cards` ? `neutral` : c[0]}">${n}</button>`,
      )
      .join(``),
    l = (t === `cards` ? [...s, `all`] : t === `disc` ? [...c, `all`] : c)
      .map(
        (e) =>
          `<button class="${n === e ? `on` : ``}" data-h="${t}-${e}" style="--fc:var(--f-${e === `all` ? `random` : e})">${e === `all` ? `すべて` : o[e]}</button>`,
      )
      .join(``),
    u = t === `cards` ? m(n) : t === `disc` ? h(n) : g(n);
  y.innerHTML = `<div class="page cl-page"><h1>📖 カード一覧</h1>
    <a class="btn sub cl-back" href="./">← ${APP_NAME}を開く</a>
    <div class="tabs">${i}</div><p class="small lead">${_[t]}</p><div class="fieldpick">${l}</div>${u}</div>`;
}
(ensureArtDefs(),
  addEventListener(`hashchange`, () => {
    (b(), scrollTo(0, 0));
  }),
  y.addEventListener(`click`, (e) => {
    let t = e.target.closest(`[data-h]`);
    t && (location.hash = t.dataset.h);
  }),
  b());
