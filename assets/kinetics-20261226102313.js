// 反応速度論（lab-next/2-kinetics/kinetics-field-final.md）。2026-12-25 から。
// 物質は出すと反応が始まり（進み0）、自分のターンのはじめに1ずつ進む。決まった進みで生成物になり、種類ごとに
// 安定・過剰酸化・爆発・振動する。力・耐久・予定の計算はここに1か所にまとめ、対戦・画面・CPU・試験で同じものを使う。
// 実験台の物質：u.kn＝{ p：進み, stop：次のはじめに進まない, lockT：失活（持ち主のこの「ターン数」の間は進まない）, cT：カードで進めた数（律速段階） }
import { getCard, hasFlag } from "./view-20261226102313.js";

const PRI = { ex: 4, ox: 3, osc: 2, st: 1 };
export const KN_KIND = { ox: `過剰酸化`, ex: `爆発`, st: `安定`, osc: `振動` };
const mx = (a, b) => [Math.max(a[0], b[0]), Math.max(a[1], b[1])];
const prodOf = (x) => (x.k === `osc` ? x.bz.p : x.pr);
const cache = new Map();
// カードの反応の決まり。合成・大合成は材料2つから作る（種類は 爆発＞過剰酸化＞振動＞安定。力・耐久は大きいほう）。
// 振動と振動でない物を合わせるときは、振動の紫（2/5）と比べる（2026-12-25 ユーザーの決定）
export function knSpec(id) {
  if (cache.has(id)) return cache.get(id);
  let c = getCard(id),
    r = null;
  if (c?.fx?.kin && !c.parents) {
    let k = c.fx.kin;
    r = { k: k.k, raw: [c.power ?? 0, c.hp ?? 1], pr: k.k === `osc` ? k.bz.p : k.pr, bz: k.bz ?? null, af: k.af ?? null, an: k.an ?? null, boom: k.boom ?? 0, turn: k.turn ?? [], atk: k.atk ?? [], late: 0 };
  } else if (c?.parents?.length === 2) {
    let a = knSpec(c.parents[0]),
      b = knSpec(c.parents[1]);
    if (a && b) {
      let k = PRI[a.k] >= PRI[b.k] ? a.k : b.k;
      r = { k, raw: mx(a.raw, b.raw), pr: mx(prodOf(a), prodOf(b)), bz: null, af: null, an: null, boom: Math.max(a.boom, b.boom), turn: [...a.turn, ...b.turn], atk: [...a.atk, ...b.atk], late: 0 };
      if (k === `osc`) {
        let o = (x, col) => (x.k === `osc` ? x.bz[col] : prodOf(x));
        r.bz = { p: mx(o(a, `p`), o(b, `p`)), b: mx(o(a, `b`), o(b, `b`)) };
        r.pr = r.bz.p;
      }
      // 合成した物の過剰酸化のあとは、力1、耐久は生成物のときのまま
      k === `ox` && ((r.af = [1, r.pr[1]]), (r.an = null));
      hasFlag(c, `kn_ox_late`) && (r.late = 1);
    }
  }
  cache.set(id, r);
  return r;
}
export const knIsSub = (id) => !!knSpec(id);
// 進み p のときの段階。s：raw 原料・prod 生成物・ox 過剰酸化したあと・red/purple/blue 振動の色・boom 爆発する
export function knStageAt(sp, p) {
  if (sp.k === `ox`) {
    let end = 3 + (sp.late ?? 0);
    return p < 1 ? { s: `raw`, st: sp.raw } : p < end ? { s: `prod`, st: sp.pr, prod: !0 } : { s: `ox`, st: sp.af };
  }
  if (sp.k === `ex`) return p < 2 ? { s: `raw`, st: sp.raw } : p < 4 ? { s: `prod`, st: sp.pr, prod: !0 } : { s: `boom`, st: sp.pr };
  if (sp.k === `st`) return p < 2 ? { s: `raw`, st: sp.raw } : { s: `prod`, st: sp.pr, prod: !0 };
  let m = p % 4;
  return m < 2 ? { s: `red`, st: sp.raw } : m === 2 ? { s: `purple`, st: sp.bz.p, prod: !0 } : { s: `blue`, st: sp.bz.b, prod: !0 };
}
// n ターン分の予定（今の進みから。止めた分はのばす）
export function knPlan(id, p = 0, n = 6, stop = !1) {
  let sp = knSpec(id),
    r = [],
    q = p;
  for (let k = 0; k < n; k++) {
    k > 0 && !(k === 1 && stop) && (q += 1);
    let g = knStageAt(sp, q);
    r.push({ p: q, ...g });
    if (g.s === `boom`) break;
  }
  return r;
}

export const KineticsMixin = {
  knOn() {
    return !!this.s.fields?.includes(`kin`);
  },
  knStage(u) {
    return knStageAt(knSpec(u.card), u.kn.p);
  },
  knIsProd(u) {
    return !!u?.kn && !!this.knStage(u).prod;
  },
  knPow(u) {
    return this.knStage(u).st[0];
  },
  knHp(u) {
    let g = this.knStage(u),
      h = g.st[1];
    return g.prod && this.lawKey() === `kn_tst` ? Math.max(1, h - 1) : h;
  },
  knAtkBonus(u) {
    return this.knIsProd(u) && hasFlag(getCard(u.card), `kn_atk1`) ? 1 : 0;
  },
  async knAfterAtk(u) {
    let sp = knSpec(u.card);
    this.knIsProd(u) && sp.atk.length && this.cur.field.includes(u) && (await this.runFx(this.cur, sp.atk, getCard(u.card), `生成物が攻撃したとき`, u.uid));
  },
  knSubs(p) {
    return p.field.filter((u) => u.kn);
  },
  knProds(p) {
    return p.field.filter((u) => this.knIsProd(u));
  },
  knInit(u) {
    u.kn = { p: 0 };
  },
  // ---- 進める ----
  // 1ずつ進め、途中の「生成物になったとき」・過剰酸化・振動の色・爆発を起こす。進んだ数を返す
  async knStep(u, n) {
    let o = this.p(u.owner),
      moved = 0;
    for (let k = 0; k < n && o.field.includes(u); k++) {
      let a = this.knStage(u);
      u.kn.p += 1;
      moved++;
      let b = this.knStage(u),
        nm = this.uName(u);
      if (b.s === `boom`) {
        await this.knExplode(u, !1);
        break;
      }
      if (!a.prod && b.prod) {
        this.log(o.idx, `${nm}が生成物になった（${b.s === `purple` ? `紫 ` : ``}力${this.power(u)}/耐久${this.hp(u)}）`, `play`);
        await this.knBecame(u, a, b);
      } else if (a.s === `prod` && b.s === `ox`) {
        let sp = knSpec(u.card);
        this.log(o.idx, `${nm}は過剰酸化して${sp.an ?? `弱い物`}になった（力${this.power(u)}/耐久${this.hp(u)}）`, `info`);
      } else if (a.s === `purple` && b.s === `blue`) {
        this.log(o.idx, `${nm}が青になった（力${this.power(u)}/耐久${this.hp(u)}）`, `info`);
        this.knBzDraw(o, u);
      } else if (a.s === `blue` && b.s === `red`) {
        this.log(o.idx, `${nm}が赤にもどった：1枚引く`, `info`);
        this.draw(o, 1);
        this.knBzDraw(o, u);
      }
      // 耐久が下がって、受けていたダメージ以上になったら壊れる
      o.field.includes(u) && u.dmg > 0 && u.dmg >= this.hp(u) && (await this.destroy(u));
    }
    return moved;
  },
  // ブリッグス・ラウシャー反応★：色が変わるたびに1枚引く（1ターンに1回）
  knBzDraw(o, u) {
    hasFlag(getCard(u.card), `kn_bz_draw`) && !this.t.knBz?.[u.uid] && (((this.t.knBz ??= {})[u.uid] = !0), this.draw(o, 1), this.log(o.idx, `ブリッグス・ラウシャー反応：色が変わったので1枚引く`, `info`));
  },
  // 生成物になったとき（原料→生成物、振動の赤→紫）：分光光度計・三元触媒★・フェムト秒分光★
  async knBecame(u, a, b) {
    let o = this.p(u.owner);
    for (let d of o.field.filter((x) => hasFlag(getCard(x.card), `kn_spec`))) this.draw(o, 1), this.log(o.idx, `${this.uName(d)}：生成物になったので1枚引く`, `info`);
    o.field.some((x) => hasFlag(getCard(x.card), `kn_3way`)) && !this.t.kn3?.[o.idx] && (((this.t.kn3 ??= {})[o.idx] = !0), (o.J += 1), this.log(o.idx, `三元触媒：+1J`, `info`));
    let f = o.field.filter((x) => hasFlag(getCard(x.card), `kn_femto`)).length;
    f && ((u.temp += f), this.log(o.idx, `フェムト秒分光：${this.uName(u)}の力+${f}（このターン）`, `info`));
    a.s === `red` && b.s === `purple` && this.knBzDraw(o, u);
  },
  // 爆発：今のターンの人（自動で進んだときは持ち主、カードで爆発させたときは使った人）の相手全員の、物質・器具すべてにダメージ。
  // 爆発した物は、持ち主の捨て札へ（起爆のときだけ廃棄）。爆発した物の分は、だれの点にもならない
  async knExplode(u, exile) {
    let o = this.p(u.owner),
      by = this.cur,
      sp = knSpec(u.card),
      nm = this.uName(u);
    if (!o.field.includes(u)) return;
    o.field.splice(o.field.indexOf(u), 1);
    exile ? this.log(o.idx, `${nm}は廃棄した`, `info`) : o.discard.push(u.card);
    this.log(by.idx, `💥${nm}が爆発！ ${by.idx === o.idx ? `` : `（${by.name}が爆発させた）`}相手の物質・器具すべてに${sp.boom}ダメージ`, `destroy`);
    for (let q of this.s.players)
      if (q.idx !== by.idx)
        for (let v of [...q.field]) q.field.includes(v) && !v.ec?.one && [`particle`, `device`].includes(getCard(v.card).type) && (await this.damage(v, sp.boom, !0));
  },
  // カードで進められるか（失活・緩衝液）。p：使った人
  knCardBlock(p, u, what) {
    let o = this.p(u.owner);
    if (u.kn.lockT === o.turns && this.cur.idx === o.idx) return `失活で、このターンはカードでも進められない`;
    if (p.idx !== o.idx && o.field.some((x) => hasFlag(getCard(x.card), `kn_buffer`)) && !this.t.knBuf?.[o.idx]) {
      (this.t.knBuf ??= {})[o.idx] = !0;
      this.log(o.idx, `緩衝液：${this.uName(u)}は${what}`, `cancel`);
      return `-`;
    }
    return ``;
  },
  // カードや効果で進める（律速段階：1つの反応につき1ターンに1まで）。進んだ数
  async knCardAdv(p, u, n) {
    if (!u?.kn || !this.p(u.owner).field.includes(u)) return 0;
    let w = this.knCardBlock(p, u, `進まない`);
    if (w) return (w !== `-` && this.log(p.idx, `${this.uName(u)}：${w}`, `miss`), 0);
    if (this.lawKey() === `kn_rds`) {
      let key = `${this.s.round}:${this.cur.idx}`;
      u.kn.cT?.k !== key && (u.kn.cT = { k: key, n: 0 });
      n = Math.min(n, 1 - u.kn.cT.n);
      if (n <= 0) return (this.log(p.idx, `律速段階：${this.uName(u)}は、このターンもうカードで進められない`, `law`), 0);
      u.kn.cT.n += n;
    }
    let a = u.kn.p,
      m = await this.knStep(u, n);
    m && this.log(p.idx, `${this.uName(u)}を${m}進めた（進み${a}→${a + m}）`, `play`);
    return m;
  },
  knStop(p, u) {
    let w = this.knCardBlock(p, u, `止められない`);
    if (w) return (w !== `-` && this.log(p.idx, `${this.uName(u)}：${w}`, `miss`), !1);
    u.kn.stop = !0;
    this.log(p.idx, `${this.uName(u)}を止めた（次の持ち主のターンのはじめに進まない）`, `play`);
    return !0;
  },
  // 衝突理論：物質が3つ以上ある人は、カードや効果で自分の反応を早めるたびに1枚引く（1回の効果で1枚）
  knCollide(p, moved) {
    moved > 0 && this.lawKey() === `kn_coll` && this.knSubs(p).length >= 3 && (this.draw(p, 1), this.log(p.idx, `衝突理論：反応を早めたので1枚引く`, `law`));
  },
  // 選ぶ（選ばなくてもよい：null）
  async knPick(p, key, cands, amt = 0) {
    if (!cands.length) return null;
    let d = this.deciders[p.idx];
    return d.chooseTarget ? ((await d.chooseTarget(this, p.idx, cands, key, amt)) ?? null) : cands[0];
  },
  // ---- ターンのはじめ（前のダメージはもう消えている）→ 自動で進む → 生成物の【毎ターン】 ----
  async knTurnStart(p) {
    let go = [];
    for (let u of this.knSubs(p)) {
      if (u.kn.lockT === p.turns) {
        this.log(p.idx, `${this.uName(u)}は失活しているので進まない`, `info`);
        continue;
      }
      if (u.kn.stop) {
        u.kn.stop = !1;
        this.log(p.idx, `${this.uName(u)}は止めてあるので進まない`, `info`);
        continue;
      }
      go.push(u);
    }
    // 拡散律速：物質が4つ以上ある人は、自動で進む反応を3つまで選ぶ（2026-12-25 ユーザーの決定：自分で選ぶ）
    if (this.lawKey() === `kn_diff` && this.knSubs(p).length >= 4 && go.length > 3) {
      let pick = [];
      for (let k = 0; k < 3; k++) {
        let u = await this.knPick(p, `kn_diff`, go.filter((x) => !pick.includes(x)), 3 - k);
        if (!u) break;
        pick.push(u);
      }
      this.log(p.idx, `拡散律速：進むのは${pick.map((u) => this.uName(u)).join(`・`) || `なし`}`, `law`);
      go = pick;
    }
    for (let u of go) p.field.includes(u) && (await this.knStep(u, 1));
    for (let u of [...p.field]) {
      if (!p.field.includes(u) || !this.knIsProd(u)) continue;
      let sp = knSpec(u.card);
      sp.turn.length && (await this.runFx(p, sp.turn, getCard(u.card), `【毎ターン】（生成物）`, u.uid));
    }
    this.lawKey() === `kn_ssa` && this.knProds(p).length >= 2 && ((p.J += 1), this.log(p.idx, `定常状態近似：生成物が2つ以上なので+1J`, `law`));
  },
  knBuyLeft() {
    let e = this.cur;
    return e ? e.field.filter((x) => hasFlag(getCard(x.card), `kn_buy`)).length - (this.t?.knShelfBuy ?? 0) : 0;
  },
  // 使う条件（playBlock）
  knNeed(p, n) {
    return n === `kn_ex` ? (this.knSubs(p).some((u) => knSpec(u.card).k === `ex`) ? `` : `自分の爆発する物質がない`) : n === `kn_prod` ? (this.knProds(p).length ? `` : `自分の生成物がない`) : ``;
  },
  // 恒温槽：加熱か冷却を使うたびに1枚引く（台数ぶん。回数の制限なし）
  knBath(p) {
    for (let d of p.field.filter((x) => hasFlag(getCard(x.card), `kn_bath`))) this.draw(p, 1), this.log(p.idx, `${this.uName(d)}：1枚引く`, `info`);
  },
  // ---- カードの効果（kn_ で始まる） ----
  async knAct(e, t, n) {
    let r = t[0],
      i = typeof t[1] == `number` ? t[1] : 1,
      d = this.deciders[e.idx],
      mine = this.knSubs(e),
      opp = this.opponents(e).flatMap((q) => this.knSubs(q)),
      self = this.curUnitUid,
      // ids：選択肢がカードのときだけ、絵を出すためにカードを渡す
      choose = async (list, key, label, ids = !1) => (!d.chooseOption ? 0 : await d.chooseOption(this, e.idx, list.map(label), key, ids ? list : void 0));
    switch (r) {
      case `kn_heat`: {
        let u = await this.knPick(e, `kn_heat`, mine, this.lawKey() === `kn_arr` ? 2 : 1),
          m = u ? await this.knCardAdv(e, u, 1) : 0;
        u && this.lawKey() === `kn_arr` && e.field.includes(u) && (this.log(e.idx, `アレニウスの式：さらに1進む`, `law`), (m += await this.knStep(u, 1)));
        u || this.log(e.idx, mine.length ? `反応を選ばなかった` : `進められる反応がない`, `miss`);
        this.knCollide(e, m);
        this.knBath(e);
        break;
      }
      case `kn_cool`: {
        let u = await this.knPick(e, `kn_cool`, mine.filter((u) => !u.kn.stop));
        u ? this.knStop(e, u) : this.log(e.idx, mine.length ? `反応を選ばなかった` : `止められる反応がない`, `miss`);
        this.knBath(e);
        break;
      }
      case `kn_adv`: {
        let u = await this.knPick(e, `kn_adv`, mine.filter((u) => u.uid !== self), i);
        if (!u) {
          this.log(e.idx, mine.some((u) => u.uid !== self) ? `反応を選ばなかった` : `進められる反応がない`, `miss`);
          break;
        }
        let k = i;
        if (i > 1) {
          let opts = Array.from({ length: i }, (_, j) => j + 1),
            o = await choose(opts, `kn_amt`, (x) => `${x}進める：${this.knPreview(u, x)}`);
          k = opts[Math.max(0, Math.min(opts.length - 1, o ?? 0))];
        }
        this.knCollide(e, await this.knCardAdv(e, u, k));
        break;
      }
      case `kn_kmno4`: {
        let c = mine.filter((u) => u.uid !== self);
        let u = await this.knPick(e, `kn_kmno4`, c);
        if (!u) break;
        let o = await choose([`adv`, `stop`, null], `kn_kmno4`, (x) => (x === `adv` ? `1進める：${this.knPreview(u, 1)}` : x === `stop` ? `止める` : `使わない`));
        o === 0 ? this.knCollide(e, await this.knCardAdv(e, u, 1)) : o === 1 && this.knStop(e, u);
        break;
      }
      case `kn_stop`: {
        let done = [];
        for (let k = 0; k < i; k++) {
          let u = await this.knPick(e, `kn_stop`, mine.filter((u) => !u.kn.stop && !done.includes(u)), i - k);
          if (!u) break;
          this.knStop(e, u) && done.push(u);
        }
        done.length || this.log(e.idx, `止めなかった`, `miss`);
        break;
      }
      case `kn_lock`: {
        let u = await this.knPick(e, `kn_lock`, opp);
        if (!u) break;
        let w = this.knCardBlock(e, u, `失活しない`);
        if (w) break;
        u.kn.lockT = this.p(u.owner).turns + 1;
        this.log(e.idx, `失活：${this.uName(u)}は、次のその人のターン、進まない（カードでも進められない）`, `play`);
        break;
      }
      case `kn_heatx`: {
        let u = await this.knPick(e, `kn_heatx`, opp);
        if (!u) break;
        let o = await choose([`adv`, `stop`, null], `kn_heatx`, (x) => (x === `adv` ? `今すぐ1進める：${this.knPreview(u, 1)}` : x === `stop` ? `次のその人のターンのはじめに進まなくする` : `使わない`));
        o === 0 ? await this.knCardAdv(e, u, 1) : o === 1 && this.knStop(e, u);
        break;
      }
      case `kn_det`: {
        let u = await this.knPick(e, `kn_det`, mine.filter((u) => knSpec(u.card).k === `ex`));
        u && (await this.knExplode(u, !0));
        break;
      }
      case `kn_boost`: {
        let u = await this.knPick(e, `kn_boost`, this.knProds(e), i);
        u ? ((u.temp += i), this.log(e.idx, `${this.uName(u)}の力+${i}（このターン）`, `play`)) : this.log(e.idx, `生成物を選ばなかった`, `miss`);
        break;
      }
      case `kn_chain`: {
        let done = [],
          m = 0;
        for (;;) {
          let u = await this.knPick(e, `kn_chain`, mine.filter((u) => !done.includes(u) && e.field.includes(u)));
          if (!u) break;
          done.push(u);
          m += await this.knCardAdv(e, u, 1);
        }
        this.knCollide(e, m);
        break;
      }
      case `kn_runaway`: {
        let u = await this.pick(e, `damage`, i, (u) => getCard(u.card).type === `particle` && !u.ec?.one);
        if (!u) break;
        let o = this.p(u.owner),
          sp = u.kn ? knSpec(u.card) : null;
        await this.damage(u, i, !0);
        if (sp && (sp.k === `ox` || sp.k === `ex`) && o.field.includes(u)) {
          let k = t[2] ?? 2,
            c = await choose([`adv`, null], `kn_runaway`, (x) => (x ? `さらに${k}進める：${this.knPreview(u, k)}` : `進めない`));
          c === 0 && (await this.knCardAdv(e, u, k));
        }
        break;
      }
      case `kn_reclaim`: {
        let c = [...new Set(e.discard.filter(knIsSub))];
        if (!c.length) {
          this.log(e.idx, `捨て札に物質がない`, `miss`);
          break;
        }
        let x = c[Math.max(0, Math.min(c.length - 1, (c.length > 1 ? await choose(c, `kn_reclaim`, (z) => getCard(z).name, !0) : 0) ?? 0))];
        e.discard.splice(e.discard.indexOf(x), 1);
        e.hand.push(x);
        this.log(e.idx, `捨て札の${getCard(x).name}を手札に加えた`, `info`);
        break;
      }
      case `kn_sift`: {
        let t2 = [];
        for (let k = 0; k < i; k++) {
          !e.deck.length && e.discard.length && this.refill(e);
          if (!e.deck.length) break;
          t2.push(e.deck.pop());
        }
        let m = t2.filter(knIsSub);
        if (m.length) {
          let x = m[Math.max(0, Math.min(m.length - 1, (m.length > 1 ? await choose(m, `kn_sift`, (z) => getCard(z).name, !0) : 0) ?? 0))];
          e.hand.push(x);
          t2.splice(t2.indexOf(x), 1);
          this.log(e.idx, `生成物の分析：${getCard(x).name}を手札に加えた`, `info`);
        } else this.log(e.idx, `生成物の分析：物質がなかった`, `miss`);
        e.discard.push(...t2);
        break;
      }
      case `kn_J_if_prod`: {
        let k = t[2] ?? 1,
          ok = this.knProds(e).length >= k;
        this.chk(e, n, ok, `自分の生成物が${k}つ以上ある`, `自分の生成物が${k}つより少ない`);
        ok && ((e.J += i), this.log(e.idx, `+${i}J`, `info`));
        break;
      }
      case `kn_J_if_ex`: {
        let ok = mine.some((u) => knSpec(u.card).k === `ex`);
        this.chk(e, n, ok, `自分の実験台に爆発する物質がある`, `自分の実験台に爆発する物質がない`);
        ok && ((e.J += i), this.log(e.idx, `+${i}J`, `info`));
        break;
      }
      case `kn_dilute`: {
        let u = await this.pickMine(e, `kn_dilute`, 0, e.field.filter((u) => [`particle`, `device`].includes(getCard(u.card).type) && !u.ec?.one));
        u ? ((u.knRedT = 2), this.log(e.idx, `${this.uName(u)}は、次の相手のターンの終わりまで、受けるダメージ−1`, `play`)) : this.log(e.idx, `自分の物質も器具もない`, `miss`);
        break;
      }
      case `kn_press`: {
        if (this.knProds(e).length) for (let q of this.opponents(e)) for (let u of [...q.field]) q.field.includes(u) && getCard(u.card).type === `particle` && !u.ec?.one && (await this.damage(u, i, !0));
        else this.draw(e, 1), this.log(e.idx, `自分の生成物がないので、1枚引いた`, `info`);
        break;
      }
      case `kn_hi`: {
        let u = this.findUnit(self),
          j = u?.kn && u.kn.p >= 4 ? 2 : 1;
        (e.J += j), this.log(e.idx, `+${j}J`, `info`);
        break;
      }
      case `kn_flow`: {
        let ks = new Set(this.knProds(e).map((u) => knSpec(u.card).k)),
          ok = ks.size >= 3;
        this.chk(e, n, ok, `種類のちがう生成物が${ks.size}つ`, `種類のちがう生成物が${ks.size}つ（3つ以上で+1点）`);
        ok && ((e.dp += 1), this.log(e.idx, `+1点`, `dp`));
        break;
      }
      default:
        console.warn(`unknown kn action`, r);
    }
  },
  // 進めたときの結果（画面・CPU 用）：「進み1→2　生成物になる」など
  knPreview(u, n) {
    let sp = knSpec(u.card),
      a = u.kn.p,
      g0 = knStageAt(sp, a),
      t = ``;
    for (let k = 1; k <= n; k++) {
      let g = knStageAt(sp, a + k);
      if (g.s === `boom`) {
        // 爆発するのは、今のターンの人の相手側（カードで爆発させたとき）
        let n = this.s.players.filter((q) => q.idx !== this.cur.idx).reduce((s, q) => s + q.field.filter((v) => v !== u && !v.ec?.one && [`particle`, `device`].includes(getCard(v.card).type)).length, 0);
        return `進み${a}→${a + k}　💥爆発（${n}枚に${sp.boom}ダメージ）`;
      }
      !g0.prod && g.prod && !t && (t = `生成物になる`);
      g.s === `ox` && g0.s !== `ox` && (t = `過剰酸化する`);
      g.s === `blue` && g0.s !== `blue` && !t && (t = `青になる`);
      g.s === `red` && g0.s !== `red` && (t = `赤にもどる`);
    }
    let g = knStageAt(sp, a + n);
    return `進み${a}→${a + n}${t ? `　${t}` : ``}　${g.st[0]}/${g.st[1]}`;
  },
};
export function installKinetics(G) {
  for (let [k, v] of Object.entries(KineticsMixin)) G.prototype[k] = v;
}
