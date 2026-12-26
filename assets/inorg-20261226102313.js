// 無機（2026-12-25）：ビーカー・イオンの反応・水溶液・有名な液・気体・沈殿の片づけ。設計は docs/inorganic-field-final.md
// ビーカーは、実験台の札（u.bk に中身）。カードの ID は中身で決まる（view.js の beakerCard）。
// u.bk = { i: 溶けているイオン [{k, o: 持ち主, n: 入れた順}], p: 沈殿 [{k: `Ag+Cl` か `lime`, i: [イオン]}], made: できたことのある水溶液・液, pick: 3つ混ぜで選んだ水溶液, pickSet }
import { getCard, hasFlag, IN_ION, IN_REACT, IN_ORDER, IN_PPT, IN_GAS, IN_SOL, IN_LIQ_BY_KEY, IN_LIQ_BY_ID } from "./view-20261226102313.js";

export const inSign = (k) => (k === `lime` ? 0 : IN_ION[k].sign);
export const inSym = (k) => (k === `lime` ? `石灰石の粉` : IN_ION[k].sym);
const ionCost = (k) => getCard(IN_ION[k].id).cost;
// 2つのイオンの結果：s 水溶液／p 沈殿／n 中和／g:気体（同じ符号は null）
export function inReactOf(a, b) {
  if (a === `lime` || b === `lime` || inSign(a) === inSign(b)) return null;
  let [c, n] = inSign(a) > 0 ? [a, b] : [b, a];
  return IN_REACT[c][n];
}
export const inSolKeyOf = (a, b) => (inSign(a) > 0 ? `${a}+${b}` : `${b}+${a}`);
// イオン k を入れたとき、反応する相手の候補（反応の順番どおり）。H⁺は、溶けているもののあとに、H⁺で溶ける沈殿
export function inCands(bk, k) {
  let out = [];
  bk.i.forEach((x, j) => {
    let r = inReactOf(k, x.k);
    r && r !== `s` && out.push({ t: r[0], j, x, gas: r.startsWith(`g:`) ? r.slice(2) : null });
  });
  let ord = IN_ORDER[k];
  ord && out.sort((a, b) => ord.indexOf(a.x.k) - ord.indexOf(b.x.k));
  k === `H` && bk.p.forEach((q, j) => IN_PPT[q.k]?.h && out.push({ t: `h`, j, q }));
  return out;
}
// 候補が2つ以上のときの理由（設計の10の2：2種類だけ）
export const inWhy = (k, c) =>
  c.length < 2 ? null : k === `H` || c[0].x?.k === `H` ? `酸の中では、先にH⁺と反応する` : `溶けにくい沈殿が先にできる`;
const copyBk = (b) => ({ ...b, i: b.i.map((x) => ({ ...x })), p: b.p.map((q) => ({ k: q.k, i: q.i.map((x) => ({ ...x })) })), made: [...(b.made ?? [])] });
function stepMix(bk, ion, r, ev) {
  if (r.t === `h`) {
    bk.p.splice(bk.p.indexOf(r.q), 1);
    let cat = r.q.i.find((x) => inSign(x.k) > 0) ?? null;
    ev.push({ t: `h`, key: r.q.k, gone: [ion, ...r.q.i.filter((x) => x !== cat)], back: cat });
    if (cat) {
      // 溶けてもどった陽イオンも、溶けている陰イオンと反応するか調べる
      let c = inCands(bk, cat.k).filter((e) => e.t !== `h`);
      c.length ? stepMix(bk, cat, c[0], ev) : bk.i.push(cat);
    }
    return;
  }
  let x = bk.i.splice(r.j, 1)[0];
  if (r.t === `p`) {
    let key = inSolKeyOf(x.k, ion.k);
    (bk.p.push({ k: key, i: inSign(x.k) > 0 ? [x, ion] : [ion, x] }), ev.push({ t: `p`, key }));
  } else ev.push({ t: r.t, gas: r.gas, gone: [x, ion] });
}
// 入れた結果（中身は変えない）：{ bk: 入れたあとの中身, ev: 起きたこと, why, c: 候補 }
export function inMixPure(bk0, ion) {
  let bk = copyBk(bk0),
    ev = [],
    c = inCands(bk, ion.k);
  c.length ? stepMix(bk, ion, c[0], ev) : bk.i.push(ion);
  return { bk, ev, why: inWhy(ion.k, c), c };
}
// 3つ混ぜ（有名な液でない）で選べる水溶液
export function inMixOpts(bk) {
  let ca = bk.i.filter((x) => inSign(x.k) > 0),
    an = bk.i.filter((x) => inSign(x.k) < 0),
    o = [];
  for (let a of ca) for (let b of an) o.includes(`${a.k}+${b.k}`) || o.push(`${a.k}+${b.k}`);
  return o;
}
// おすすめ：材料の値段の合計が高いほう → もとからあった水溶液 → 先に入れたイオンの水溶液
export function inMixRec(bk, opts, prev) {
  let mc = (k) => k.split(`+`).reduce((a, x) => a + ionCost(x), 0),
    first = (k) => Math.min(...k.split(`+`).map((x) => Math.min(...bk.i.filter((y) => y.k === x).map((y) => y.n ?? 0))));
  return [...opts].sort((a, b) => mc(b) - mc(a) || (b === prev) - (a === prev) || first(a) - first(b))[0];
}
// 中身からカードの ID（star：テーマの液の ID の集まり、pick：3つ混ぜで選んだ水溶液）
export function inIdOf(bk, star, pick) {
  let d = bk.i,
    ca = d.filter((x) => inSign(x.k) > 0),
    an = d.filter((x) => inSign(x.k) < 0);
  if (!d.length && !bk.p.length) return null;
  if (ca.length && an.length) {
    if (d.length === 2) return `B:S:${ca[0].k}+${an[0].k}`;
    let liq = IN_LIQ_BY_KEY.get(d.map((x) => x.k).sort().join(`+`));
    if (liq) return `B:${star?.has(liq.id) ? `L*` : `L`}:${liq.id}`;
    let o = inMixOpts(bk);
    return `B:X:${o.includes(pick) ? pick : inMixRec(bk, o, null)}`;
  }
  return d.length ? `B:0:${d.map((x) => IN_ION[x.k].id).join(`.`)}` : `B:P`;
}
export const inIsSolCard = (c) => !!(c?.sol || c?.liq);
const ppSlots = (g, u) => u.bk.i.length + u.bk.p.length - (u.bk.p.length && g.inHas(g.p(u.owner), `in_flask`) ? 1 : 0);
// 起きることの短い文（先出し・記録）
export function inEvText(ev, own) {
  return ev
    .map((e) =>
      e.t === `p`
        ? `${IN_PPT[e.key].name}の沈殿`
        : e.t === `n`
          ? `中和`
          : e.t === `g`
            ? `${IN_GAS[e.gas].name}${own ? `` : `（逃げる）`}`
            : `${IN_PPT[e.key].name}が溶ける`,
    )
    .join(`→`);
}

// ---- Game に足す処理 ----
export const InorgMixin = {
  inOn() {
    return !!this.s.fields?.includes(`inorg`);
  },
  // 効果が消えていない、そのフラグのカードが実験台にあるか
  inHas(p, f) {
    return p.field.some((u) => !u.inOffT && hasFlag(getCard(u.card), f));
  },
  inStars() {
    return new Set((this.s.themes ?? []).map((t) => t.d).filter((d) => IN_LIQ_BY_ID.has(d)));
  },
  inSlots(u) {
    return ppSlots(this, u);
  },
  inIsSol(u) {
    return inIsSolCard(getCard(u.card));
  },
  // 相手のビーカーに、このターンあと何回イオンを入れられるか（ビュレットで+1、ゴム栓で−1、窒素で0）
  inOppIonLeft(p, q) {
    if (q.inN2 !== void 0 && q.inN2 === p.turns && this.cur === p) return 0;
    let n = 1 + +this.inHas(p, `in_buret`) - +this.inHas(q, `in_stopper`);
    return Math.max(0, n - (this.t.inOppIon?.[p.idx] ?? 0));
  },
  inOppExpLeft(p) {
    return Math.max(0, 1 - (this.t.inOppExp?.[p.idx] ?? 0));
  },
  // イオン k を、プレイヤー p がビーカー u に入れられるか
  inCanInsert(p, u, k) {
    if (!u.bk) return !1;
    let c = inCands(u.bk, k);
    if (u.owner !== p.idx) {
      let q = this.p(u.owner);
      if (this.inOppIonLeft(p, q) <= 0 || (!u.inOffT && hasFlag(getCard(u.card), `in_blue`))) return !1;
      // 相手のビーカー：反応するイオンか、水溶液ができる・別の水溶液に変わるイオン（2026-12-25）。場所をふさぐだけのものは入れられない
      if (c.length) return !0;
      return this.inSlots(u) < 3 && this.inMakesSol(u, k);
    }
    return !!c.length || this.inSlots(u) < 3;
  },
  // 入れたあとのカードの ID（3つ混ぜは、おすすめで見る）
  inNextId(u, bk) {
    let set = bk.i.map((x) => x.k).sort().join(`+`),
      pick = u.bk.pick;
    if (set !== u.bk.pickSet) {
      let o = inMixOpts(bk);
      pick = bk.i.length === 3 && o.length && !IN_LIQ_BY_KEY.has(set) ? inMixRec(bk, o, getCard(u.card).sol ?? null) : null;
    }
    return inIdOf(bk, this.inStars(), pick);
  },
  // 反応しないイオン k を入れると、水溶液ができるか、別の水溶液に変わるか
  inMakesSol(u, k) {
    let r = inMixPure(u.bk, { k, o: -1, n: 1e9 }),
      id = this.inNextId(u, r.bk);
    return !!id && id !== u.card && inIsSolCard(getCard(id));
  },
  // 相手のビーカーを変えたあと、このターンの自分の攻撃で壊せるか（先出しの文）
  inKillNote(p, u, id) {
    if (!id || this.cur !== p) return ``;
    let old = u.card,
      before = this.power(u);
    u.card = id;
    let left = this.hp(u) - u.dmg,
      ut = getCard(id).type === `particle` && !hasFlag(getCard(id), `untargetable`),
      after = this.power(u);
    u.card = old;
    if (!ut) return ``;
    let o2 = (this.t.inO2?.[p.idx] ?? 0) > 0 ? 1 : 0,
      sum = 0;
    for (let a of p.field) {
      if (!this.canAct(a) || !(this.power(a) > 0)) continue;
      let x = a.inOffT ? null : getCard(a.card).fx?.atk;
      sum += this.power(a) + (x?.all ?? 0) + (x?.unit ?? 0) + (this.lawMod()?.dmg ?? 0);
    }
    sum += sum > 0 ? o2 : 0;
    let m = before >= 3 && after < 3 ? `　計測できなくなる` : ``;
    return sum <= 0 ? m : sum >= left ? `　攻撃で壊せる${m}` : `　あと${left - sum}足りない${m}`;
  },
  // 手札のイオンを出せる先（null は新しいビーカー）
  inIonTargets(p, k) {
    let t = this.s.players.flatMap((q) => q.field.filter((u) => this.inCanInsert(p, u, k)));
    return p.field.length < this.fieldCap() ? [null, ...t] : t;
  },
  // 先出しの文（選ぶ画面・CPU）
  inPreview(p, u, k) {
    if (!u) return `新しいビーカーに入れる（${inSym(k)}だけ：0/1）`;
    let own = u.owner === p.idx,
      r = inMixPure(u.bk, { k, o: p.idx, n: 1e9 }),
      id = this.inNextId(u, r.bk),
      c = id ? getCard(id) : null,
      ev = inEvText(r.ev, own),
      nJ = r.ev.filter((e) => e.t === `n`).length * ((own ? 2 : 1) + +(this.lawKey() === `in_hess`)),
      g = r.ev.find((e) => e.t === `g`),
      tail = !own && g ? `。1枚引く` : nJ ? ` +${nJ}J` : ``,
      // 有名な液：テーマは★、まだ点をもらっていなければ +2点（テーマ）・+1点。有名でない3つ混ぜは「耐久+1」
      pt = own && c?.liq && !(p.inLiq ?? []).includes(c.liq) ? ` +${c.star ? 2 : 1}点` : ``,
      rest = c ? `${c.star ? `★` : ``}${c.name}${c.power || c.hp > 1 ? ` ${c.power}/${c.hp + (this.lawKey() === `in_chatelier` && c.mix ? 1 : 0)}` : ``}${c.mix && c.sol ? `（耐久+1）` : ``}${pt}` : `空になる`;
    // 相手のビーカー：できた・変わった液は「〇〇 1/2 にする」。「できたとき」と発見の点はない。攻撃で壊せるか
    own || (rest = c && inIsSolCard(c) && id !== u.card ? `${rest.replace(/ \+\d点$/, ``)} にする` : rest);
    return `${own ? `自分` : `相手`}の${this.uName(u)}に入れる：${ev ? `→${ev}${tail}　残り：` : `→`}${rest}${own ? `` : this.inKillNote(p, u, id)}${r.why ? `（${r.why}）` : ``}`;
  },
  // 手札のイオン i を出す（play から呼ぶ）。ion の札は捨て札に行かず、ビーカーに入る
  async inPlayIon(p, i) {
    let k = i.fx.ion,
      t = this.inIonTargets(p, k);
    this.inIonCard = k;
    if (!t.length) throw Error(`入れられるビーカーがない`);
    let d = this.deciders[p.idx],
      o = !d.chooseOption ? 0 : await d.chooseOption(this, p.idx, t.map((u) => this.inPreview(p, u, k)), `in_ion`, t.map((u) => u?.uid ?? null)),
      u = t[Math.max(0, Math.min(t.length - 1, o ?? 0))];
    if (!u) {
      u = { uid: this.s.uidNext++, card: `B:P`, owner: p.idx, dmg: 0, accel: 0, temp: 0, debuff: 0, born: this.s.round, zeno: !1, bk: { i: [], p: [], made: [], pick: null } };
      p.field.push(u);
    }
    await this.inInsert(p, u, { k, o: p.idx, n: (this.s.inSeq = (this.s.inSeq ?? 0) + 1) });
  },
  // ビーカー u にイオン ion を入れる（p が入れた人）
  async inInsert(p, u, ion) {
    let own = u.owner === p.idx,
      nm = this.uName(u),
      prev = getCard(u.card).sol ?? null,
      r = inMixPure(u.bk, ion),
      same = own && u.bk.i.some((x) => x.k === ion.k);
    own || ((this.t.inOppIon ??= {})[p.idx] = (this.t.inOppIon[p.idx] ?? 0) + 1);
    ((u.bk.i = r.bk.i), (u.bk.p = r.bk.p));
    this.log(p.idx, `${inSym(ion.k)}を${own ? `` : `相手の`}${nm}に入れた${r.ev.length ? `：${inEvText(r.ev, own)}` : ``}`, `play`);
    // 候補が2つ以上のときは、どちらと反応したかと理由を短く（例：OH⁻はH⁺と中和した（Cu²⁺より先））
    if (r.why) {
      let a = r.c[0],
        b = r.c[1],
        nb = b.x ? inSym(b.x.k) : IN_PPT[b.q.k].name;
      this.log(p.idx, `${inSym(ion.k)}は${a.x ? `${inSym(a.x.k)}と${a.t === `n` ? `中和した` : a.t === `g` ? `気体になった` : `沈殿になった`}` : `${IN_PPT[a.q.k].name}を溶かした`}（${nb}より先）`, `play`);
    }
    await this.inEvents(p, u, r.ev, own);
    this.inInsBy = p.idx;
    try {
      await this.inRefresh(u, prev);
    } finally {
      this.inInsBy = void 0;
    }
    // 共通イオン効果：自分のビーカーに、もう溶けているのと同じイオンを入れたら1枚引く（1人1ターンに1回）
    same &&
      this.lawKey() === `in_common` &&
      !this.t.inCommon?.[p.idx] &&
      (((this.t.inCommon ??= {})[p.idx] = !0), this.draw(p, 1), this.log(p.idx, `共通イオン効果：同じイオンを入れたので1枚引いた`, `law`));
  },
  // 起きたことの効果（イオンの行き先・J・気体・溶解度積）
  async inEvents(p, u, ev, own) {
    for (let e of ev) {
      e.gone && this.inBack(e.gone);
      if (e.t === `p`) !own && this.lawKey() === `in_ksp` && (this.draw(p, 1), this.log(p.idx, `溶解度積：相手のビーカーに沈殿を作ったので1枚引いた`, `law`));
      else if (e.t === `n`) {
        let n = (own ? 2 : 1) + +(this.lawKey() === `in_hess`);
        (this.inGainJ(p, n), this.log(p.idx, `中和：+${n}J${this.lawKey() === `in_hess` ? `（ヘスの法則で+1）` : ``}`, `info`));
      } else if (e.t === `g`) await this.inGasMade(p, e.gas, own ? `own` : `opp`, u.card);
    }
  },
  inGainJ(p, n) {
    p === this.cur ? (p.J += n) : (p.nextJ += n);
  },
  // ビーカーからなくなったイオンは、カードの持ち主の捨て札へ
  inBack(list, toHand) {
    for (let x of list) {
      let id = x.k === `lime` ? `I21` : IN_ION[x.k].id,
        q = this.p(x.o);
      toHand?.(x) ? q.hand.push(id) : this.toDiscard(q, id);
    }
  },
  // 中身が変わったあと：カードを決め直す・できたとき・有名な液の点・壊れる・空になる
  async inRefresh(u, prev) {
    let p = this.p(u.owner);
    if (!p.field.includes(u)) return;
    let b = u.bk,
      old = u.card,
      nm = this.uName(u);
    if (!b.i.length && !b.p.length) {
      (p.field.splice(p.field.indexOf(u), 1), this.log(p.idx, `${nm}が空になった`, `info`));
      return;
    }
    let set = b.i.map((x) => x.k).sort().join(`+`);
    if (b.pickSet !== set) {
      ((b.pick = null), (b.pickSet = set));
      let o = inMixOpts(b);
      if (b.i.length === 3 && o.length && !IN_LIQ_BY_KEY.has(set) && b.i.some((x) => inSign(x.k) > 0) && b.i.some((x) => inSign(x.k) < 0))
        b.pick = await this.inChooseMix(u, o, prev);
    }
    let id = inIdOf(b, this.inStars(), b.pick),
      c = getCard(id);
    ((u.card = id), id !== old && getCard(old).name !== c.name && this.log(p.idx, `${nm}は${c.name}になった`, `info`));
    // ガラス棒の条件：このターンに自分の水溶液ができた
    id !== old && this.inIsSol(u) && u.owner === this.cur?.idx && ((this.t.inSolMade ??= {})[u.owner] = !0);
    let k = c.liq ?? c.sol,
      // 相手に入れられてできたときは、「できたとき」の効果と有名な液の点は、だれにも起きない（2026-12-25）
      byOpp = this.inInsBy !== void 0 && this.inInsBy !== u.owner;
    if (byOpp && k && id !== old && (c.fx.made?.length || (c.liq && !(p.inLiq ?? []).includes(c.liq))))
      this.log(p.idx, `相手に入れられてできたので、「できたとき」と有名な液の点はない`, `info`);
    if (!byOpp) {
      if (k && !b.made.includes(k)) {
        b.made.push(k);
        c.fx.made?.length && !u.inOffT && (await this.runFxOwner(p, c.fx.made, c, `できたとき`, u.uid));
      }
      c.liq && (await this.inLiqPoint(p, c.liq));
    }
    // 水溶液でなくなったビーカーは、ダメージを受けない（受けていた分も消える。lab-inorg-fix【1】）
    hasFlag(c, `in_lone`) && (u.dmg = 0);
    p.field.includes(u) && u.dmg > 0 && u.dmg >= this.hp(u) && ((u.inWasSol = inIsSolCard(getCard(old))), await this.destroy(u));
  },
  async inChooseMix(u, o, prev) {
    let rec = inMixRec(u.bk, o, prev),
      p = this.p(u.owner),
      d = this.deciders[p.idx];
    if (o.length === 1) return o[0];
    if (p !== this.cur || !d.chooseOption) return rec;
    let order = [rec, ...o.filter((x) => x !== rec)],
      ch = this.lawKey() === `in_chatelier` ? 1 : 0,
      i = await d.chooseOption(
        this,
        p.idx,
        order.map((k) => `${IN_SOL[k].name} ${IN_SOL[k].p}/${IN_SOL[k].h + 1 + ch}${IN_SOL[k].text ? `：${IN_SOL[k].text}` : ``}${k === rec ? `（おすすめ）` : ``}`),
        `in_mix`,
        order,
      );
    return order[Math.max(0, Math.min(order.length - 1, i ?? 0))];
  },
  // 有名な液ができた：持ち主に、テーマなら+2点、テーマ外なら+1点（同じ液について1人1回）
  async inLiqPoint(p, id) {
    if ((p.inLiq ??= []).includes(id)) return;
    p.inLiq.push(id);
    let th = this.s.themes?.find((t) => t.d === id),
      n = th ? 2 : 1;
    ((p.dp += n), (p.researchDp = (p.researchDp ?? 0) + n), p.discovered.includes(id) || p.discovered.push(id));
    th && (th.by === null && (th.by = p.idx), (th.all ??= []).includes(p.idx) || th.all.push(p.idx));
    this.onLiq?.(p.idx, id);
    this.log(p.idx, `有名な液「${IN_LIQ_BY_ID.get(id).name}」ができた（+${n}点${th ? `・研究テーマ` : ``}）`, `discovery`);
  },
  // 気体ができた（where：own 自分の所・opp 相手のビーカーで逃げた）
  async inGasMade(p, gas, where, src) {
    let g = IN_GAS[gas];
    this.lawKey() === `in_henry` && (this.inGainJ(p, 1), this.log(p.idx, `ヘンリーの法則：気体を作ったので+1J`, `law`));
    if (where === `opp`) {
      (this.draw(p, 1), this.log(p.idx, `${g.name}は逃げた（1枚引いた）`, `info`));
      return;
    }
    (this.t.inGas ??= {})[p.idx] = 1;
    this.inHas(p, `in_kipp`) && !this.t.inKipp?.[p.idx] && (((this.t.inKipp ??= {})[p.idx] = 1), this.draw(p, 1), this.log(p.idx, `キップの装置：気体ができたので1枚引いた`, `info`));
    let jar = p.field.find((u) => !u.inOffT && hasFlag(getCard(u.card), `in_jar`) && !u.inJar),
      d = this.deciders[p.idx];
    if (jar && p === this.cur && d.chooseOption) {
      let i = await d.chooseOption(this, p.idx, [`${g.name}を今使う：${g.text}`, `${g.name}を集気びんにためる`], `in_jar`, [gas, null]);
      if (i === 1) {
        ((jar.inJar = gas), this.log(p.idx, `${g.name}を集気びんにためた`, `info`));
        return;
      }
    }
    await this.inGasFx(p, gas, src);
  },
  async inGasFx(p, gas, src) {
    let g = IN_GAS[gas];
    (this.log(p.idx, `${g.name}ができた：${g.text}`, `play`), await this.runFxOwner(p, g.acts, getCard(src), g.name, null));
  },
  // 集気びんの気体を放つ（自分のターンに、いつでも）
  async inJarRelease(uid) {
    let p = this.cur,
      u = p.field.find((e) => e.uid === uid);
    if (!u?.inJar) throw Error(`集気びんに気体がない`);
    let gas = u.inJar;
    ((u.inJar = null), this.log(p.idx, `集気びんの${IN_GAS[gas].name}を放った`, `play`), await this.inGasFx(p, gas, u.card));
  },
  // ろ過（自分のターンに2J）：1つのビーカーの沈殿を全部取りのぞく
  inCanFilter(u) {
    let p = this.cur;
    return !!(this.inOn() && u?.bk && u.owner === p.idx && u.bk.p.length && p.J >= 2 && !this.s.finished);
  },
  async inFilter(uid) {
    let p = this.cur,
      u = p.field.find((e) => e.uid === uid);
    if (!this.inCanFilter(u)) throw Error(`ろ過できない`);
    ((p.J -= 2), this.log(p.idx, `2Jでろ過した（${u.bk.p.map((q) => IN_PPT[q.k].name).join(`・`)}を取りのぞいた）`, `play`));
    await this.inRemovePpt(u, u.bk.p.slice());
  },
  async inRemovePpt(u, qs, toHand) {
    let prev = getCard(u.card).sol ?? null;
    for (let q of qs) (u.bk.p.splice(u.bk.p.indexOf(q), 1), this.inBack(q.i, toHand));
    await this.inRefresh(u, prev);
  },
  // 片づけにくい沈殿から（ろ過しかできない → アンモニア水だけ → H⁺で溶ける）
  inWorstPpt(u) {
    let s = (q) => (IN_PPT[q.k].h ? 2 : 0) + (IN_PPT[q.k].am ? 1 : 0);
    return [...u.bk.p].sort((a, b) => s(a) - s(b))[0] ?? null;
  },
  // 二酸化硫黄の「効果を消す」：次の相手のターンの終わりまで
  inEndTurn() {
    for (let p of this.s.players)
      for (let u of p.field) ((u.inOffT ?? 0) > 0 && --u.inOffT, (u.inHpT ?? 0) > 0 && --u.inHpT === 0 && (u.inHp = 0));
  },
  inHpExtra(u) {
    let c = getCard(u.card),
      p = this.p(u.owner),
      n = u.inHp ?? 0;
    return (
      u.bk &&
        ((this.lawKey() === `in_chatelier` && c.mix && (n += 1)),
        p.field.some((e) => e !== u && e.bk && !e.inOffT && hasFlag(getCard(e.card), `in_bath`)) && (n += 2)),
      n
    );
  },
  // 攻撃のダメージに足す分（水溶液の効果・酸素）
  inAtkBonus(n, r) {
    let a = n.inOffT ? null : getCard(n.card).fx.atk,
      dev = getCard(r.card).type === `device`,
      x = (a?.all ?? 0) + (dev ? (a?.dev ?? 0) : (a?.unit ?? 0)),
      p = this.cur;
    return ((this.t.inO2?.[p.idx] ?? 0) > 0 && (this.t.inO2[p.idx]--, (x += 1), this.log(p.idx, `酸素：攻撃のダメージ+1`, `info`)), x);
  },
  async inAfterAtk(n, r, wasDev, killed) {
    let c = getCard(n.card),
      p = this.cur;
    if (n.inOffT || !this.cur.field.includes(n)) return;
    wasDev && killed && hasFlag(c, `in_aqua`) && (this.draw(p, 1), this.log(p.idx, `王水の★：器具を壊したので1枚引いた`, `info`));
    c.fx.onAtk?.length && ((this.inAtkTarget = r), await this.runFx(p, c.fx.onAtk, c, `攻撃したとき`, n.uid), (this.inAtkTarget = null));
  },
  // 実験台を離れる（壊れた・削った）とき：中のイオンは持ち主の捨て札へ
  inDrain(u) {
    (this.inBack(u.bk.i), u.bk.p.forEach((q) => this.inBack(q.i)), (u.bk.i = []), (u.bk.p = []));
  },
  // 自分の水溶液（溶けている2つ以上）のビーカー
  inSols(p) {
    return p.field.filter((u) => this.inIsSol(u));
  },
  // 気体を作る実験の材料の選び方：{ src: hand|own|opp, u, take: [イオン], gas }
  inGasOpts(p, mode) {
    let need = { zn: [[`H`]], cu: [[`H`, `NO3`], [`H`, `SO4`]], el: [[`H`, `Cl`]], o2: [[]], n2: [[]] }[mode],
      gasOf = (m) => ({ zn: `H2`, el: `Cl2`, o2: `O2`, n2: `N2` })[mode] ?? (m.includes(`NO3`) ? `NO2` : `SO2`),
      out = [],
      mine = p.field.filter((u) => u.bk);
    for (let m of need) {
      if (!m.length) {
        out.push({ src: `none`, take: [], gas: gasOf(m) });
        continue;
      }
      // 自分：材料は自分のビーカーに溶けているイオンだけ（2026-12-25 から。手札のイオンは使えない）。2枚いるものは同じビーカーに2枚とも
      for (let u of mine) {
        let has = (k) => u.bk.i.some((x) => x.k === k) && !(mode === `zn` && k === `H` && u.bk.i.some((x) => x.k === `NO3`));
        m.every(has) && out.push({ src: `own`, u, take: m.map((k) => ({ from: u.uid, k })), gas: gasOf(m) });
      }
      // 相手のビーカー（1ターンに実験1回）：材料がそろっているビーカー。消えるのは1枚（銅片は陰イオン）
      if (this.inOppExpLeft(p) > 0)
        for (let q of this.opponents(p))
          for (let u of q.field)
            u.bk && !(!u.inOffT && hasFlag(getCard(u.card), `in_blue`)) && m.every((k) => u.bk.i.some((x) => x.k === k)) && out.push({ src: `opp`, u, take: [{ from: u.uid, k: m[m.length - 1] }], gas: gasOf(m) });
    }
    return out;
  },
  inGasLabel(o) {
    let g = IN_GAS[o.gas],
      w = o.take.map((t) => `${inSym(t.k)}（${t.from === `hand` ? `手札` : this.uName(this.findUnit(t.from))}）`).join(`と`);
    return o.src === `opp` ? `相手の${this.uName(o.u)}に使う：${inSym(o.take[0].k)}が消える。1枚引く` : `${w ? `${w}を使い、` : ``}${g.name}を作る：${g.text}`;
  },
  // 実験台の札の中身を引き出す（中身が変わったビーカーは決め直す）
  async inTake(p, o) {
    let touched = new Map();
    for (let t of o.take) {
      if (t.from === `hand`) {
        let j = p.hand.findIndex((e) => getCard(e).fx?.ion === t.k);
        j >= 0 && this.toDiscard(p, p.hand.splice(j, 1)[0]);
        continue;
      }
      let u = this.findUnit(t.from),
        j = u.bk.i.findIndex((x) => x.k === t.k);
      (touched.has(u) || touched.set(u, getCard(u.card).sol ?? null), this.inBack(u.bk.i.splice(j, 1)));
    }
    for (let [u, prev] of touched) await this.inRefresh(u, prev);
  },
  async inAct(e, t, n) {
    let r = t[0],
      i = typeof t[1] == `number` ? t[1] : 1,
      d = this.deciders[e.idx],
      opp = () => this.opponents(e).flatMap((q) => q.field),
      lone = (u) => hasFlag(getCard(u.card), `in_lone`),
      self = this.curUnitUid;
    switch (r) {
      case `in_dmg`: {
        let k = t[1],
          v = t[2] ?? 1,
          f = (u) => !lone(u) && (k === `any` || (k === `dev`) === (getCard(u.card).type === `device`)),
          u = await this.pick(e, `damage`, v, f);
        u && (await this.damage(u, v));
        break;
      }
      case `in_dmg2`: {
        let a = await this.pick(e, `damage`, i, (u) => !lone(u));
        a && (await this.damage(a, i));
        let b = await this.pick(e, `damage`, i, (u) => !lone(u) && u !== a);
        b && (await this.damage(b, i));
        break;
      }
      case `in_dmg_all`:
        for (let u of opp().filter((u) => getCard(u.card).type === `particle` && !hasFlag(getCard(u.card), `untargetable`) && !(t[2] && lone(u)))) await this.damage(u, i);
        break;
      case `in_dmg_other`: {
        let a = this.inAtkTarget,
          u = await this.pick(e, `damage`, i, (u) => u !== a && getCard(u.card).type === `particle` && !lone(u));
        u && (await this.damage(u, i));
        break;
      }
      case `in_debuff`: {
        let u = await this.pick(e, `weaken`, i, (u) => getCard(u.card).type === `particle` && !lone(u));
        u && ((u.debuff = Math.max(u.debuff, i)), this.log(e.idx, `${this.uName(u)}の力−${i}（次の相手のターンの終わりまで）`, `info`));
        break;
      }
      case `in_debuff_target`: {
        let u = this.inAtkTarget;
        u && this.p(u.owner).field.includes(u) && getCard(u.card).power !== null && ((u.debuff = Math.max(u.debuff, i)), this.log(e.idx, `${this.uName(u)}の力−${i}（次の相手のターンの終わりまで）`, `info`));
        break;
      }
      case `in_so2`: {
        let u = await this.pick(e, `damage`, i, () => !0);
        u && ((u.inOffT = 2), this.log(e.idx, `${this.uName(u)}の効果が、次の相手のターンの終わりまで消えた`, `info`), await this.damage(u, i));
        break;
      }
      case `in_o2`:
        (this.t.inO2 ??= {})[e.idx] = (this.t.inO2[e.idx] ?? 0) + i;
        break;
      case `in_n2`: {
        let q = this.opponents(e)[0];
        q && ((e.inN2 = q.turns + (q === this.cur ? 0 : 1)), this.log(e.idx, `次の相手のターンの間、相手は自分のビーカーにイオンを入れられない`, `info`));
        break;
      }
      case `in_buff_own`: {
        let u = await this.pickMine(e, `buff`, i, e.field.filter((u) => u.bk && this.inIsSol(u)));
        u && ((u.temp += i), this.log(e.idx, `${this.uName(u)}の力+${i}（このターン）`, `info`));
        break;
      }
      case `in_conc`: {
        let u = await this.pickMine(e, `buff`, i, this.inSols(e));
        u && ((u.temp += i), this.log(e.idx, `${this.uName(u)}の力+${i}（このターン）`, `info`));
        break;
      }
      case `in_shield_own`:
      case `in_shield_other`: {
        let c = e.field.filter((u) => (r === `in_shield_own` || (u.bk && u.uid !== self)) && getCard(u.card).hp !== null),
          u = await this.pickMine(e, `in_shield`, i, c);
        u && ((u.inHp = (u.inHp ?? 0) + i), (u.inHpT = 2), this.log(e.idx, `${this.uName(u)}の耐久+${i}（次の相手のターンの終わりまで）`, `info`));
        break;
      }
      case `in_trash_junk`: {
        let j = e.hand.indexOf(`JI`);
        j >= 0 ? e.hand.splice(j, 1) : (j = e.discard.indexOf(`JI`)) >= 0 && e.discard.splice(j, 1);
        this.log(e.idx, j >= 0 ? `廃液を1枚廃棄した` : `廃棄する廃液がない`, `info`);
        break;
      }
      case `in_peek2`: {
        let top = [];
        for (let k = 0; k < 2; k++) (e.deck.length || this.refill(e)) && top.push(e.deck.pop());
        if (!top.length) break;
        let j = top.length === 1 || !d.chooseOption ? 0 : await d.chooseOption(this, e.idx, top.map((c) => `${getCard(c).name}を手札に加える`), `in_peek`, top);
        j = Math.max(0, Math.min(top.length - 1, j ?? 0));
        (e.hand.push(top[j]), top.length > 1 && e.deck.unshift(top[1 - j]), this.log(e.idx, `山札の上${top.length}枚を見て、1枚を手札に加えた`, `info`));
        break;
      }
      case `in_pay_draw`: {
        if (e.J < i || e !== this.cur) break;
        let j = d.chooseOption ? await d.chooseOption(this, e.idx, [`${i}Jを払って1枚引く`, `払わない`], `in_pay`, [1, 0]) : 0;
        j === 0 && ((e.J -= i), this.draw(e, 1), this.log(e.idx, `${i}Jを払って1枚引いた`, `info`));
        break;
      }
      case `in_rm_ppt`:
        for (let k = 0; k < i; k++) {
          let c = e.field.filter((u) => u.bk?.p.length),
            u = await this.pickMine(e, `in_rm`, 1, c);
          if (!u) break;
          let q = this.inWorstPpt(u);
          (this.log(e.idx, `${this.uName(u)}の${IN_PPT[q.k].name}を取りのぞいた`, `info`), await this.inRemovePpt(u, [q]));
        }
        break;
      case `in_rm_ppt_all`:
        for (let u of e.field.filter((u) => u.bk?.p.length)) (this.log(e.idx, `${this.uName(u)}の沈殿を全部取りのぞいた`, `info`), await this.inRemovePpt(u, u.bk.p.slice()));
        break;
      case `in_ammonia`: {
        let ok = (q) => !!IN_PPT[q.k].am,
          u = await this.pickMine(e, `in_rm`, 1, e.field.filter((u) => u.bk?.p.some(ok)));
        if (!u) {
          this.log(e.idx, `アンモニア水で溶ける沈殿がない`, `miss`);
          break;
        }
        let qs = u.bk.p.filter(ok);
        (this.log(e.idx, `アンモニア水：${this.uName(u)}の${qs.map((q) => IN_PPT[q.k].name).join(`・`)}が溶けた（銀・銅イオンは持ち主の手札へ）`, `info`),
          await this.inRemovePpt(u, qs, (x) => x.k === `Ag` || x.k === `Cu`));
        break;
      }
      case `in_flame`: {
        let top = [];
        for (let k = 0; k < i; k++) (e.deck.length || this.refill(e)) && top.push(e.deck.pop());
        let ions = top.filter((c) => getCard(c).fx?.ion),
          j = ions.length <= 1 || !d.chooseOption ? 0 : await d.chooseOption(this, e.idx, ions.map((c) => `${getCard(c).name}を手札に加える`), `in_flame`, ions);
        let got = ions[Math.max(0, Math.min(ions.length - 1, j ?? 0))];
        got && (top.splice(top.indexOf(got), 1), e.hand.push(got));
        (this.toDiscard(e, ...top), this.log(e.idx, `山札の上${i}枚を見た${got ? `（${getCard(got).name}を手札に加えた）` : `（イオンがなかった）`}`, `info`));
        break;
      }
      case `in_lime`: {
        if (this.inOppExpLeft(e) <= 0) {
          this.log(e.idx, `相手のビーカーへの実験は、1ターンに1回まで`, `miss`);
          break;
        }
        let c = opp().filter((u) => u.bk && !(!u.inOffT && hasFlag(getCard(u.card), `in_blue`)) && (u.bk.i.some((x) => x.k === `H`) || this.inSlots(u) < 3)),
          u = c.length ? await this.pickMine(e, `in_lime`, 1, c) : null;
        if (!u) {
          this.log(e.idx, `石灰石の粉を入れられるビーカーがない`, `miss`);
          break;
        }
        (this.t.inOppExp ??= {})[e.idx] = (this.t.inOppExp[e.idx] ?? 0) + 1;
        let prev = getCard(u.card).sol ?? null,
          h = u.bk.i.findIndex((x) => x.k === `H`);
        if (h >= 0) {
          (this.inBack(u.bk.i.splice(h, 1)), this.log(e.idx, `石灰石の粉が${this.uName(u)}のH⁺で溶けた（H⁺が1枚消えた）`, `play`));
        } else {
          let j = e.played.lastIndexOf(n.id);
          (j >= 0 && e.played.splice(j, 1), u.bk.p.push({ k: `lime`, i: [{ k: `lime`, o: e.idx }] }), this.log(e.idx, `石灰石の粉を${this.uName(u)}の底に入れた`, `play`));
        }
        await this.inRefresh(u, prev);
        break;
      }
      case `in_gas`: {
        let o = this.inGasOpts(e, t[1]);
        if (!o.length) {
          (this.draw(e, 1), this.log(e.idx, `材料のイオンがないので、1枚引いた`, `info`));
          break;
        }
        let j = o.length === 1 || !d.chooseOption ? 0 : await d.chooseOption(this, e.idx, o.map((x) => this.inGasLabel(x)), `in_gas`, o.map((x) => x.u?.uid ?? null)),
          x = o[Math.max(0, Math.min(o.length - 1, j ?? 0))];
        if (x.src === `opp`) (((this.t.inOppExp ??= {})[e.idx] = (this.t.inOppExp[e.idx] ?? 0) + 1), await this.inTake(e, x), this.draw(e, 1), this.log(e.idx, `相手の材料を使ったので、気体は逃げた（1枚引いた）`, `info`));
        else (await this.inTake(e, x), await this.inGasMade(e, x.gas, `own`, n.id));
        break;
      }
      case `in_J_if_sol`:
        this.inSols(e).length >= (t[2] ?? 2) && ((e.J += i), this.log(e.idx, `水溶液が${t[2] ?? 2}つ以上あるので+${i}J`, `info`));
        break;
      case `in_J_if_gas`:
        this.t.inGas?.[e.idx] && ((e.J += i), this.log(e.idx, `このターンに気体ができているので+${i}J`, `info`));
        break;
      case `in_reclaim`:
      case `in_reclaim_solvay`: {
        // ソルベー法：Na⁺かCO₃²⁻だけ
        let okk = r === `in_reclaim_solvay` ? [`I02`, `I10`] : null;
        for (let k = 0; k < i; k++) {
          let kinds = [...new Set(e.discard.filter((c) => getCard(c).fx?.ion && (!okk || okk.includes(c))))];
          if (!kinds.length) break;
          let lab = [...kinds.map((c) => `${getCard(c).name}を手札に加える`), ...(k > 0 || !okk ? [`もういらない`] : [])],
            j = !d.chooseOption ? 0 : await d.chooseOption(this, e.idx, lab, `in_reclaim`, [...kinds, null]),
            c = kinds[j ?? 0];
          if (!c) break;
          (e.discard.splice(e.discard.indexOf(c), 1), e.hand.push(c), this.log(e.idx, `捨て札の${getCard(c).name}を手札に加えた`, `info`));
        }
        break;
      }
      case `in_dev_disc`:
        ((this.t.inDevDisc = (this.t.inDevDisc ?? 0) + i), this.log(e.idx, `このターン、次に買う器具の値段−${i}J`, `info`));
        break;
      default:
        console.warn(`unknown action`, r);
    }
  },
};
export function installInorg(G) {
  for (let [k, v] of Object.entries(InorgMixin)) G.prototype[k] = v;
}
