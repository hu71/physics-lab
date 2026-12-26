// 糖質化学（lab-sugar2。2026-12-26）の対戦の決まり。Game に足す（installSugar）。
// 実験台の糖は、どれも1枚のカード（u.card が今の形）。切ると u.card が短い形に変わり、外れたブドウ糖が別のカードとして実験台に出る。
// 分解すると J になり、カードは破棄（捨て札に行かない）。壊されたら、そのときの形のまま捨て札へ（rules.js の leaveId）。
// 1ターンの決まり：切るのは1枚につき決まった回数（ふつう1、アミロペクチン入り2、グリコーゲン入り3）。分解は全部で3つまで（実験カードの分も数える）。
// u.sg：{ inh：酵素の阻害（持ち主の次のターン、切る・分解できない）, lock：メイラード反応（壊れるまで切る・分解・つなぐ不可）,
//         noDec：イソマルトース（持ち主の turns がこの数より大きくなるまで＝次の自分のターンまで、分解できない）, honey：はちみつ★（分解すると+1J）,
//         frz：凍結乾燥（持ち主の次のターンのはじめまでダメージ−1）, blood：血糖の調節★（持ち主の turns がこの数のターンは、4回まで切れる） }
import { getCard, hasFlag, sgSpecOf } from "./view-20261226124438.js";
import { sgCutOnce, sgFormId, SG_GLU, SG_FRU, SG_MALT, SG_JUNK, SG_STAGE } from "./sugar-core-20261226124438.js";

const MONO = new Set([SG_GLU, SG_FRU]);
export const sgIsSugarId = (id) => !!sgSpecOf(id);
export const SugarMixin = {
  sgOn() {
    return this.s.fields?.length === 1 && this.s.fields[0] === `sugar`;
  },
  sgSpec(u) {
    return u ? sgSpecOf(u.card) : null;
  },
  sgIs(u) {
    return !!this.sgSpec(u);
  },
  sgMono(u) {
    return this.sgSpec(u)?.len === 1;
  },
  sgT(k) {
    return (this.t[k] ??= {});
  },
  // ---- 1ターンの数 ----
  sgDecCap(p) {
    return this.t.sgDecCap?.[p.idx] ?? this.s.params.sugarDecMax ?? 3;
  },
  sgDecUsed(p) {
    return this.t.sgDec?.[p.idx] ?? 0;
  },
  sgDecLeft(p) {
    return Math.max(0, this.sgDecCap(p) - this.sgDecUsed(p));
  },
  // ブドウ糖の分解の残り（法則「フィードバック阻害」：1人1ターンに2つまで）
  sgGluDecLeft(p) {
    let l = this.sgDecLeft(p);
    return this.lawKey() === `sg_fb` ? Math.min(l, Math.max(0, 2 - (this.t.sgGluDec?.[p.idx] ?? 0))) : l;
  },
  sgCutUsed(u) {
    return this.t.sgCut?.[u.uid] ?? 0;
  },
  // 1ターンに切れる回数（法則「デンプンの老化」：四糖以上は1回。血糖の調節★：最初に切ったターンは4回）
  sgCutMax(u) {
    let s = this.sgSpec(u);
    if (!s) return 0;
    // 切って麦芽糖などになっても、もとの回数（アミロペクチン2・グリコーゲン3）は残る
    let k = Math.max(s.k ?? 1, u.sg?.k ?? 1);
    u.sg?.blood !== void 0 && u.sg.blood === this.p(u.owner).turns && this.cur?.idx === u.owner && (k = Math.max(k, 4));
    this.lawKey() === `sg_retro` && s.len >= 4 && (k = 1);
    return k;
  },
  // 固定化酵素カラム：自分の糖1つを、もう1回（1ターンに1回）。まだ使っていなければ +1
  sgColumnLeft(p) {
    return this.hasFlagP(p, `sg_column`) && !this.t.sgColumn?.[p.idx] ? 1 : 0;
  },
  sgCutsLeft(u) {
    let p = this.p(u.owner);
    return Math.max(0, this.sgCutMax(u) - this.sgCutUsed(u)) + this.sgColumnLeft(p);
  },
  // 遠心分離機：物質を買う値段−1J（1ターンに1回）
  sgCentriLeft() {
    return this.hasFlagP(this.cur, `sg_centri`) && !this.t.sgCentri ? 1 : 0;
  },
  sgFree(p) {
    return Math.max(0, this.fieldCap() - p.field.length);
  },
  // ---- できるか（できないときは理由の文） ----
  // 切る：自分のターンの、自分の糖。opt は sgCutOnce と同じ（two・malt）
  sgCutWhy(u, opt) {
    let s = this.sgSpec(u),
      p = this.p(u.owner);
    if (!s) return `糖ではない`;
    if (p !== this.cur) return `自分のターンだけ切れる`;
    if (s.cel) return `セルロースは、自分では切れない（セルラーゼか酸による加水分解で切れる）`;
    if (s.len < 2) return `単糖は切れない（分解するとJになる）`;
    if (u.sg?.lock) return `メイラード反応で、壊れるまで切れない`;
    if (u.sg?.inh) return `酵素の阻害で、このターンは切れない`;
    if (this.sgCutsLeft(u) <= 0) return `このターンはもう切れない（1ターンに${this.sgCutMax(u)}回まで）`;
    let r = sgCutOnce(s, opt);
    if (!r) return `この切り方はできない`;
    // 外れる物が実験台に入らなければ、その場で分解する（分解の残りが要る）。麦芽糖は分解できないので、空きが要る
    let free = this.sgFree(p),
      over = r.out.slice(free),
      placed = r.out.slice(0, free);
    if (over.some((x) => !MONO.has(x))) return `実験台に空きがない`;
    // 法則「浸透圧」：ブドウ糖が2つをこえる分も、その場で分解する（分解できなければ切れない。実験台がいっぱいのときと同じ）
    let rest = sgFormId(r.rest.g, r.rest.f, r.rest.k, r.rest.br),
      osmo = this.lawKey() === `sg_osmo` ? Math.max(0, p.field.filter((x) => x !== u && x.card === SG_GLU).length + (rest === SG_GLU) + placed.filter((x) => x === SG_GLU).length - 2) : 0,
      dec = over.length + osmo,
      glu = over.filter((x) => x === SG_GLU).length + osmo;
    if (dec > this.sgDecLeft(p) || glu > this.sgGluDecLeft(p)) return over.length ? `実験台がいっぱいで、分解ももうできない` : `浸透圧でこえるブドウ糖を、もう分解できない`;
    return null;
  },
  // 分解する：自分のターンの、自分の単糖
  sgDecWhy(u) {
    let p = this.p(u.owner);
    if (!this.sgMono(u)) return `分解できるのは、ブドウ糖と果糖だけ（ほかの糖は、切ってから）`;
    if (p !== this.cur) return `自分のターンだけ分解できる`;
    if (u.sg?.lock) return `メイラード反応で、壊れるまで分解できない`;
    if (u.sg?.inh) return `酵素の阻害で、このターンは分解できない`;
    if (u.sg?.noDec !== void 0 && p.turns <= u.sg.noDec) return `次の自分のターンまで分解できない（イソマルトース）`;
    if (this.t.acted?.includes(u.uid)) return `攻撃した糖は、このターンは分解できない`;
    if (this.sgDecLeft(p) <= 0) return `分解は1ターンに${this.sgDecCap(p)}つまで`;
    if (u.card === SG_GLU && this.sgGluDecLeft(p) <= 0) return `法則「フィードバック阻害」：ブドウ糖の分解は1ターンに2つまで`;
    return null;
  },
  // 分解したときのJ（引く枚数）。amt：実験カードの決まったJ（アルコール発酵3・呼吸4）
  sgDecGain(p, u, amt) {
    let glu = u.card === SG_GLU,
      first = glu && !(this.t.sgGluDec?.[p.idx] ?? 0),
      J = glu ? (amt ?? 1) : 1;
    // 法則「パスツール効果」：そのターン最初のブドウ糖は+2J、2つ目からは+1J（2026-12-26 値段の見直し）
    glu && amt === void 0 && this.lawKey() === `sg_pasteur` && (J = first ? 2 : 1);
    glu && first && this.hasFlagP(p, `sg_fermenter`) && (J += 1);
    u.sg?.honey && (J += 1);
    return { J, draw: glu ? 0 : 1 };
  },
  // ---- 実験台に糖を出す（切って外れた物・植物工場・光合成） ----
  sgNewUnit(p, card, from, at) {
    let u = { uid: this.s.uidNext++, card, owner: p.idx, dmg: 0, accel: 0, temp: 0, debuff: 0, born: from ? from.born : this.s.round, zeno: !1, sg: {} };
    at === void 0 ? p.field.push(u) : p.field.splice(at, 0, u);
    from && this.t.acted?.includes(from.uid) && this.t.acted.push(u.uid);
    return u;
  },
  // ---- 切る ----
  // 自分で切る（ボタン）。uid：自分の糖、opt：two（デキストリン入りの最初：2つ外す）・malt（糖鎖の解析★）・all（全部切る：切れるだけ続ける）
  async sgCut(uid, opt) {
    let p = this.cur,
      u = p.field.find((x) => x.uid === uid);
    if (!u) throw Error(`no such unit`);
    if (opt === `all`) {
      let n = 0;
      while (p.field.includes(u) && !this.sgCutWhy(u, n === 0 && this.sgSpec(u)?.x.includes(`dex`) ? `two` : void 0)) {
        await this.sgCut(u.uid, n === 0 && this.sgSpec(u)?.x.includes(`dex`) ? `two` : void 0);
        n++;
        if (!this.sgSpec(u) || this.sgSpec(u).len < 2) break;
      }
      return;
    }
    let w = this.sgCutWhy(u, opt);
    if (w) throw Error(w);
    let snap = this.onFx ? this.fxSnap() : null,
      src = u.card;
    // 回数：ふつうの回数を使い切ったら、固定化酵素カラムの1回
    this.sgCutUsed(u) >= this.sgCutMax(u) ? (this.sgT(`sgColumn`)[p.idx] = 1) : (this.sgT(`sgCut`)[u.uid] = this.sgCutUsed(u) + 1);
    await this.sgCutCore(p, u, opt, `self`);
    snap && this.fxEmit(snap, p.idx, src, `切る`, u.uid);
  },
  // ---- 演出（画面があるときだけ。状態には入れない） ----
  // hide：差分の表示から外す糖（切った糖・分解した糖）、item：その糖の位置などに出す札
  sgFxNote(hide, item) {
    if (!this.onFx) return;
    hide !== void 0 && hide >= 0 && (this.sgFxHide ??= new Set()).add(hide);
    item && (this.sgFxItems ??= []).push(item);
  },
  sgFxTake(snap, items) {
    if (this.sgFxHide) for (let x of this.sgFxHide) snap.units.delete(x);
    this.sgFxItems && items.push(...this.sgFxItems);
    this.sgFxHide = this.sgFxItems = null;
  },
  // ほかの演出にのらなかった分を出す（ターンのはじめ・カードを置いたあとなど）
  sgFxFlush(p, src, tag) {
    if (!this.onFx || !this.sgFxItems?.length) return void (this.sgFxHide = null);
    let items = this.sgFxItems;
    this.sgFxHide = this.sgFxItems = null;
    this.onFx({ player: p.idx, src, tag, srcUid: null, items });
  },
  // J を足す：自分のターンならすぐ、相手のターンなら次の自分のターンに
  sgAddJ(p, n) {
    p === this.cur ? (p.J += n) : (p.nextJ += n);
  },
  // 切る本体。how：self（自分で）・own（自分のカードで）・opp（相手のカードで）
  async sgCutCore(p, u, opt, how) {
    let s = this.sgSpec(u),
      r = sgCutOnce(s, opt);
    if (!r) return !1;
    let before = this.uName(u),
      c = getCard(u.card),
      star = (f) => hasFlag(c, f),
      firstX = s.x ?? [],
      rest = sgFormId(r.rest.g, r.rest.f, r.rest.k, r.rest.br),
      honey = star(`sg_star_honey`) || u.sg?.honey,
      i = p.field.indexOf(u);
    // 血糖の調節★：最初に切ったターンは、4回まで切れて、分解も5つまで（自分のターンだけ）
    star(`sg_star_blood`) && p === this.cur && ((u.sg ??= {}).blood = p.turns, (this.sgT(`sgDecCap`)[p.idx] = Math.max(this.sgDecCap(p), 5)), this.log(p.idx, `血糖の調節★：このターンは4回まで切れて、分解も5つまで`, `info`));
    // 残る糖（名前・★・材料の効果は無くなる。ダメージは長いほうに残る）。1ターンに切れる回数は残す
    (s.k ?? 1) > 1 && ((u.sg ??= {}).k = Math.max(u.sg.k ?? 1, s.k));
    u.card = rest;
    honey && this.sgMono(u) && ((u.sg ??= {}).honey = 1);
    let outs = [],
      gone = [],
      free = this.sgFree(p);
    for (let k = 0; k < r.out.length; k++) {
      let x = r.out[k];
      if (k < free) {
        let v = this.sgNewUnit(p, x, u, p.field.indexOf(u) + 1 + k);
        // アミロース入り：最初に切って出たブドウ糖は、そのターン攻撃できない。イソマルトース入り：次の自分のターンまで分解できない
        k === 0 && firstX.includes(`amy`) && x === SG_GLU && (this.t.acted ??= []).push(v.uid);
        // イソマルトース入り：最初に切ってできたブドウ糖は2つとも（外れた1つと、残ったのがブドウ糖ならそれも）次の自分のターンまで分解できない（設計の表。ユーザーの確認 2026-12-26）
        k === 0 && firstX.includes(`iso`) && x === SG_GLU && ((v.sg.noDec = p.turns), u.card === SG_GLU && ((u.sg ??= {}).noDec = p.turns));
        honey && (v.sg.honey = 1);
        outs.push(v);
      } else gone.push(x);
    }
    this.log(p.idx, `${before}を切った → ${[this.uName(u), ...outs.map((v) => this.uName(v))].join(`＋`)}`, `info`);
    this.sgFxNote(u.uid, { uid: u.uid, card: c.id, player: p.idx, text: `✂ ${[this.uName(u), ...outs.map((v) => this.uName(v)), ...gone.map((x) => getCard(x).name)].join(`＋`)}`, good: !0, sgCut: 1 });
    // 入らなかった分は、その場で分解する。相手のカードで切られたときは、持ち主が分解する（相手のターンなので、分解の数の上限はない。ユーザーの決定 2026-12-26）
    for (let x of gone) {
      let v = { uid: -1, card: x, owner: p.idx, sg: { honey: honey ? 1 : 0 } };
      if (how === `opp`) {
        await this.sgGain(p, v, void 0, `実験台に空きがないので、その場で分解`);
        continue;
      }
      if (this.sgDecLeft(p) > 0 && (x !== SG_GLU || this.sgGluDecLeft(p) > 0)) await this.sgGain(p, v, void 0, `実験台がいっぱいなので、その場で分解`);
      else this.log(p.idx, `実験台に空きがなく、分解もできないので、${getCard(x).name}は消えた`, `miss`);
    }
    if (how !== `opp`) {
      p === this.cur && (this.sgT(`sgCutTurn`)[p.idx] = 1);
      // ミキサー：自分の糖を切るたびに1枚引く
      let mx = p.field.filter((x) => hasFlag(getCard(x.card), `sg_mixer`)).length;
      mx && (this.draw(p, mx), this.log(p.idx, `ミキサー：切ったので${mx}枚引いた`, `info`));
      // 異性化糖の工業生産★：自分の糖を切ったとき+1J（1ターンに1回）
      this.hasFlagP(p, `sg_star_isom`) && !this.t.sgIsom?.[p.idx] && ((this.sgT(`sgIsom`)[p.idx] = 1), this.sgAddJ(p, 1), this.log(p.idx, `異性化糖の工業生産★：切ったので+1J`, `info`));
    }
    // デンプン★：最初に切ったとき2枚引く
    star(`sg_star_draw2`) && (this.draw(p, 2), this.log(p.idx, `デンプン★：切ったので2枚引いた`, `info`));
    u.dmg >= this.hp(u) && (await this.destroy(u));
    await this.sgAfterPlace(p);
    return !0;
  },
  // ---- 分解する ----
  async sgDecompose(uid) {
    let p = this.cur,
      u = p.field.find((x) => x.uid === uid);
    if (!u) throw Error(`no such unit`);
    let w = this.sgDecWhy(u);
    if (w) throw Error(w);
    let snap = this.onFx ? this.fxSnap() : null,
      src = u.card;
    await this.sgGain(p, u);
    snap && this.fxEmit(snap, p.idx, src, `分解`, uid);
  },
  // 分解の本体（u は実験台の糖。uid -1 は実験台に出なかった糖）。カードは破棄
  async sgGain(p, u, amt, why) {
    let g = this.sgDecGain(p, u, amt),
      glu = u.card === SG_GLU;
    this.sgT(`sgDec`)[p.idx] = this.sgDecUsed(p) + 1;
    glu && (this.sgT(`sgGluDec`)[p.idx] = (this.t.sgGluDec?.[p.idx] ?? 0) + 1);
    let i = p.field.indexOf(u);
    i >= 0 && p.field.splice(i, 1);
    // 相手のターンに分解したときの J は、次の自分のターンに入る（ターンのはじめに J は nextJ で置きかわるため。ほかの分野と同じ）
    let mine = p === this.cur;
    this.sgAddJ(p, g.J);
    g.draw && this.draw(p, g.draw);
    this.sgFxNote(u.uid, u.uid >= 0 ? { uid: u.uid, card: u.card, player: p.idx, text: `⚡ 分解`, good: !0, sgDec: 1 } : null);
    mine || this.sgFxNote(void 0, { player: p.idx, text: `次のターン+${g.J}J`, good: !0 });
    u.uid < 0 && mine && this.sgFxNote(void 0, { player: p.idx, text: `${getCard(u.card).name}を分解`, good: !0 });
    this.log(p.idx, `${why ? `${why}：` : ``}${getCard(u.card).name}を分解した（${mine ? `+${g.J}J` : `次のターン+${g.J}J`}${g.draw ? `、${g.draw}枚引いた` : ``}${mine ? `。分解 あと${this.sgDecLeft(p)}` : ``}）`, `info`);
    // 日本酒の並行複発酵★：切ったターンに分解すると1枚引く（1ターンに2回まで）
    if (this.hasFlagP(p, `sg_star_sake`) && this.t.sgCutTurn?.[p.idx] && (this.t.sgSake?.[p.idx] ?? 0) < 2)
      ((this.sgT(`sgSake`)[p.idx] = (this.t.sgSake?.[p.idx] ?? 0) + 1), this.draw(p, 1), this.log(p.idx, `日本酒の並行複発酵★：1枚引いた`, `info`));
    return g;
  },
  // ---- つなぐ（糖転移・糖鎖合成機）：自分のブドウ糖1つを、自分の二糖か三糖につなぐ ----
  sgLinkTargets(p) {
    return p.field.filter((u) => {
      let s = this.sgSpec(u);
      return s && !s.cel && (s.len === 2 || s.len === 3) && !u.sg?.lock;
    });
  },
  sgLinkGlu(p) {
    return p.field.filter((u) => u.card === SG_GLU && !u.sg?.lock);
  },
  async sgLink(p, glu, to) {
    let s = this.sgSpec(to),
      before = this.uName(to);
    p.field.splice(p.field.indexOf(glu), 1);
    to.card = sgFormId(s.g + 1, s.f, s.k, s.br);
    this.log(p.idx, `ブドウ糖を${before}につないだ → ${this.uName(to)}`, `info`);
  },
  // ---- 置いたあと：法則「浸透圧」（ブドウ糖は2つまで。こえた分は、その場で分解。相手のターンは上限なし、自分のターンに分解を使いきっていたら消える） ----
  async sgAfterPlace(p) {
    if (this.lawKey() !== `sg_osmo`) return;
    for (let pl of this.s.players) {
      let g = pl.field.filter((u) => u.card === SG_GLU);
      for (let u of g.slice(2)) {
        // 相手のターンは、持ち主が上限なしで分解する。自分のターンは分解の残りで分解し、使いきっていたら消える（案A。ユーザーの決定 2026-12-26）
        if (pl !== this.cur || (this.sgDecLeft(pl) > 0 && this.sgGluDecLeft(pl) > 0)) await this.sgGain(pl, u, void 0, `浸透圧`);
        else (pl.field.splice(pl.field.indexOf(u), 1), this.log(pl.idx, `浸透圧：ブドウ糖は2つまでで、もう分解できないので、1つ消えた`, `law`));
      }
    }
  },
  // ---- 相手のカードから守る（シクロデキストリン：切られない。冷暗室：切られる・使えなくされるのを1ターンに1回） ----
  sgGuard(u, what) {
    let s = this.sgSpec(u),
      o = this.p(u.owner);
    if (what === `cut` && s?.x.includes(`cyc`)) return (this.log(o.idx, `${this.uName(u)}は、相手のカードでは切られない`, `info`), !0);
    if (this.hasFlagP(o, `sg_cold`) && !this.t.sgCold?.[o.idx]) return ((this.sgT(`sgCold`)[o.idx] = 1), this.log(o.idx, `冷暗室：${this.uName(u)}を守った`, `info`), !0);
    return !1;
  },
  // ---- ダメージ・耐久 ----
  // 耐久の足し引き（法則「デンプンの老化」：四糖以上+1。「水素結合の束」：セルロース入り+2）
  sgExtraHp(u) {
    let s = this.sgSpec(u);
    if (!s) return 0;
    let k = this.lawKey();
    return (k === `sg_retro` && s.len >= 4 ? 1 : 0) + (k === `sg_hbond` && s.cel ? 2 : 0);
  },
  // 受けるダメージを減らす（トレハロース：自分のほかの物質−1、1ターンに1回。大量生産★は回数なし。凍結乾燥−1）
  sgDmgRed(u) {
    let o = this.p(u.owner),
      r = 0;
    u.sg?.frz && (r += 1);
    if (getCard(u.card).type === `particle`)
      for (let t of o.field) {
        if (t === u || !this.sgSpec(t)?.x.includes(`treh`)) continue;
        let free = hasFlag(getCard(t.card), `sg_star_treh`);
        if (free || !this.t.sgTreh?.[t.uid]) {
          free || (this.sgT(`sgTreh`)[t.uid] = 1);
          r += 1;
          this.log(o.idx, `${this.uName(t)}：${this.uName(u)}のダメージ−1`, `info`);
          break;
        }
      }
    return r;
  },
  // 壊されたときの点：ブドウ糖・果糖は点が入らない
  sgNoPoint(u) {
    return this.sgOn() && this.sgMono(u);
  },
  // 残せる手札の数（シクロデキストリン：+1。切ると輪が開いて無くなる）
  sgKeepMax(p) {
    return 1 + p.field.filter((u) => this.sgSpec(u)?.x.includes(`cyc`)).length;
  },
  // ---- ターン ----
  async sgTurnStart(p) {
    for (let u of p.field) u.sg && (delete u.sg.frz);
    // 法則「光合成」：実験台に物質がない人は、ブドウ糖を1つ出す
    if (this.lawKey() === `sg_photo` && !p.field.some((u) => getCard(u.card).type === `particle`) && this.sgFree(p) > 0)
      (this.sgNewUnit(p, SG_GLU), this.log(p.idx, `光合成：ブドウ糖を1つ出した`, `law`), await this.sgAfterPlace(p), this.sgFxFlush(p, `UL2`, `浸透圧`));
  },
  sgEndTurn(p) {
    for (let u of p.field) u.sg && delete u.sg.inh;
  },
  // ---- カードの効果 ----
  async sgAct(e, t, n) {
    let r = t[0],
      i = typeof t[1] == `number` ? t[1] : 1,
      d = this.deciders[e.idx],
      mine = () => e.field.filter((u) => this.sgIs(u)),
      opp = () => this.opponents(e).flatMap((p) => p.field),
      choose = async (list, key, label) => (list.length <= 1 || !d.chooseOption ? 0 : Math.max(0, Math.min(list.length - 1, (await d.chooseOption(this, e.idx, list.map(label), key, list)) ?? 0)));
    switch (r) {
      case `sg_extract`: {
        let top = [];
        for (let k = 0; k < i; k++) {
          !e.deck.length && e.discard.length && this.refill(e);
          if (!e.deck.length) break;
          top.push(e.deck.pop());
        }
        let m = top.filter((x) => getCard(x).type === `particle`);
        if (m.length) {
          let x = m[await choose(m, `sg_extract`, (z) => getCard(z).name)];
          (top.splice(top.indexOf(x), 1), e.hand.push(x), this.log(e.idx, `抽出：${getCard(x).name}を手札に加えた`, `info`));
        } else this.log(e.idx, `抽出：物質がなかった`, `miss`);
        e.discard.push(...top);
        break;
      }
      case `sg_crystal`: {
        let m = [...new Set(e.discard.filter((x) => getCard(x).type === `particle`))];
        if (!m.length) {
          this.log(e.idx, `捨て札に物質がない`, `miss`);
          break;
        }
        let x = m[await choose(m, `sg_crystal`, (z) => getCard(z).name)];
        (e.discard.splice(e.discard.indexOf(x), 1), e.hand.push(x), this.log(e.idx, `結晶化：捨て札の${getCard(x).name}を手札に加えた`, `info`));
        break;
      }
      case `sg_freeze`: {
        let c = e.field.filter((u) => [`particle`, `device`].includes(getCard(u.card).type)),
          u = await this.pickMine(e, `shield`, 1, c);
        u ? (((u.sg ??= {}).frz = 1), this.log(e.idx, `凍結乾燥：${this.uName(u)}は、次の相手のターンの終わりまでダメージ−1`, `info`)) : this.log(e.idx, `凍結乾燥：守る物がない`, `miss`);
        break;
      }
      case `sg_iodine`:
        this.s.players.some((p) => p.field.some((u) => (this.sgSpec(u)?.len ?? 0) >= 4))
          ? (this.draw(e, i), this.log(e.idx, `ヨウ素デンプン反応：四糖以上があるので、もう${i}枚引いた`, `info`))
          : this.log(e.idx, `ヨウ素デンプン反応：四糖以上がない`, `miss`);
        break;
      case `sg_decomp`: {
        let c = e.field.filter((u) => u.card === SG_GLU && !this.sgDecWhy(u));
        if (!c.length) {
          this.log(e.idx, `分解できるブドウ糖がない`, `miss`);
          this.fxAbort = !1;
          break;
        }
        let u = await this.pickMine(e, `sg_decomp`, i, c);
        await this.sgGain(e, u, i, getCard(n?.id ?? ``)?.name);
        break;
      }
      case `sg_link`: {
        // 糖転移（実験）はかならず、糖鎖合成機（【毎ターン】、t[1]=1）は「つないでもよい」
        let g = this.sgLinkGlu(e),
          to = this.sgLinkTargets(e);
        if (!g.length || !to.length) {
          n?.type === `experiment` && this.log(e.idx, `つなげるブドウ糖か、二糖・三糖がない`, `miss`);
          break;
        }
        if (n?.type === `device`) {
          let k = await choose([`つながない`, `つなぐ`], `sg_link_opt`, (z) => z);
          if (k !== 1) break;
        }
        let x = await this.pickMine(e, `sg_link_to`, 1, to),
          y = await this.pickMine(e, `sg_link_glu`, 1, g);
        x && y && (await this.sgLink(e, y, x));
        break;
      }
      case `sg_silver`: {
        let k = Math.min(i, e.field.filter((u) => [SG_GLU, SG_FRU, SG_MALT].includes(u.card)).length) || 1;
        (this.draw(e, k), this.log(e.idx, `銀鏡反応：${k}枚引いた`, `info`));
        break;
      }
      case `sg_inhibit`: {
        let c = opp().filter((u) => this.sgIs(u)),
          u = c.length ? await this.pick(e, `sg_inhibit`, 1, (u) => this.sgIs(u)) : null;
        if (!u) {
          this.log(e.idx, `相手の糖がない`, `miss`);
          break;
        }
        this.sgGuard(u, `lock`) || (((u.sg ??= {}).inh = 1), this.log(e.idx, `酵素の阻害：${this.uName(u)}は、次の相手のターン、切ることも分解することもできない`, `info`));
        break;
      }
      case `sg_caramel`: {
        let u = await this.pick(e, `dmg`, i, (u) => getCard(u.card).type === `particle`);
        u ? await this.damage(u, i, !0) : this.log(e.idx, `相手の物質がない`, `miss`);
        (e.discard.push(SG_JUNK), this.log(e.idx, `カラメル化：焦げが1枚、捨て札に入った`, `info`));
        break;
      }
      case `sg_amylase`: {
        for (let k = 0; k < i; k++) {
          let u = await this.pick(e, `sg_cut`, 1, (u) => (this.sgSpec(u)?.len ?? 0) >= 2 && !this.sgSpec(u).cel && !u.sg?.lock);
          if (!u) {
            this.log(e.idx, `切れる相手の糖がない`, `miss`);
            break;
          }
          this.sgGuard(u, `cut`) || (await this.sgCutCore(this.p(u.owner), u, void 0, `opp`));
        }
        break;
      }
      case `sg_cellulase`: {
        let c = this.s.players.flatMap((p) => p.field).filter((u) => this.sgSpec(u)?.cel && !u.sg?.lock);
        if (!c.length) {
          (this.draw(e, 1), this.log(e.idx, `セルラーゼ：セルロースがないので1枚引いた`, `info`));
          break;
        }
        let u = await this.pickMine(e, `sg_cel`, 1, c);
        if (u.owner !== e.idx && this.sgGuard(u, `cut`)) break;
        await this.sgCelCut(this.p(u.owner), u, u.owner === e.idx ? `own` : `opp`);
        break;
      }
      case `sg_acid`: {
        let c = mine().filter((u) => this.sgSpec(u).len >= 2 && !u.sg?.lock);
        if (!c.length) {
          this.log(e.idx, `切れる自分の糖がない`, `miss`);
          break;
        }
        let u = await this.pickMine(e, `sg_acid`, 1, c),
          n0 = 0;
        if (this.sgSpec(u).cel) {
          this.sgFree(e) > 0 ? await this.sgCelCut(e, u, `own`) : this.log(e.idx, `実験台に空きがない`, `miss`);
          break;
        }
        while (e.field.includes(u) && this.sgSpec(u).len >= 2 && this.sgFree(e) > 0 && n0 < 8) (await this.sgCutCore(e, u, void 0, `own`), n0++);
        n0 || this.log(e.idx, `実験台に空きがないので、外せなかった`, `miss`);
        break;
      }
      case `sg_maillard`: {
        let u = await this.pick(e, `sg_lock`, 1, (u) => this.sgIs(u) && !u.sg?.lock && !this.sgSpec(u).x.includes(`nored`));
        if (!u) {
          this.log(e.idx, `メイラード反応が効く相手の糖がない（ショ糖・トレハロースには効かない）`, `miss`);
          break;
        }
        this.sgGuard(u, `lock`) || (((u.sg ??= {}).lock = 1), this.log(e.idx, `メイラード反応：${this.uName(u)}は、壊れるまで切る・分解する・つなぐことができない`, `info`));
        break;
      }
      case `sg_spawn`: {
        let k = i * (n && hasFlag(n, `sg_star_spawn2`) ? 2 : 1),
          m = 0;
        for (; m < k && this.sgFree(e) > 0; m++) this.sgNewUnit(e, SG_GLU);
        m ? this.log(e.idx, `${n?.name ?? ``}：ブドウ糖を${m}つ出した`, `info`) : this.log(e.idx, `${n?.name ?? ``}：実験台に空きがない`, `miss`);
        await this.sgAfterPlace(e);
        break;
      }
      case `sg_lc`: {
        let st = new Set(mine().map((u) => (this.sgSpec(u).cel ? `c` : this.sgSpec(u).len)));
        st.size >= 3 ? ((e.dp += i), this.log(e.idx, `液体クロマトグラフ：段階のちがう糖が${st.size}種類（+${i}点）`, `dp`)) : this.log(e.idx, `液体クロマトグラフ：段階のちがう糖が${st.size}種類（3種類で+1点）`, `miss`);
        break;
      }
      default:
        console.warn(`unknown sugar action`, r);
    }
  },
  // セルロース（入り）を切る：ブドウ糖2つ（その糖がブドウ糖になり、もう1つ出る。入らなければ、その場で分解。相手のカードで切られたときは持ち主が上限なしで分解。ユーザーの決定 2026-12-26）
  async sgCelCut(p, u, how) {
    let before = this.uName(u);
    u.card = SG_GLU;
    let m = this.sgFree(p) > 0 ? (this.sgNewUnit(p, SG_GLU, u, p.field.indexOf(u) + 1), 1) : 0;
    this.log(p.idx, `${before}を切った → ブドウ糖＋ブドウ糖`, `info`);
    this.sgFxNote(u.uid, { uid: u.uid, player: p.idx, text: `✂ ブドウ糖＋ブドウ糖`, good: !0, sgCut: 1 });
    if (!m) {
      let v = { uid: -1, card: SG_GLU, owner: p.idx, sg: {} };
      if (how === `opp` || (this.sgDecLeft(p) > 0 && this.sgGluDecLeft(p) > 0)) await this.sgGain(p, v, void 0, `実験台に空きがないので、その場で分解`);
      else this.log(p.idx, `実験台に空きがなく、分解もできないので、ブドウ糖は消えた`, `miss`);
    }
    if (how === `own`) {
      let mx = p.field.filter((x) => hasFlag(getCard(x.card), `sg_mixer`)).length;
      mx && (this.draw(p, mx), this.log(p.idx, `ミキサー：切ったので${mx}枚引いた`, `info`));
    }
    u.dmg >= this.hp(u) && (await this.destroy(u));
    await this.sgAfterPlace(p);
  },
  // 画面とCPUのための「切ると」：1回切ったときにできる物（[残る形, 外れる物...]）。opt は sgCutOnce と同じ
  sgCutPreview(u, opt) {
    let s = this.sgSpec(u),
      r = s && sgCutOnce(s, opt);
    return r ? [sgFormId(r.rest.g, r.rest.f, r.rest.k, r.rest.br), ...r.out] : null;
  },
};
export function installSugar(G) {
  for (let [k, v] of Object.entries(SugarMixin)) G.prototype[k] = v;
}
export { SG_GLU, SG_FRU, SG_STAGE };
