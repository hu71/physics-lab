// 電気化学（lab-next/1-electrochem/electrochem-field-final.md）。2026-12-25 から。
// 金属の板・電池・つなぐ・充電・溶ける。力や結果の計算はここに1か所にまとめ、対戦・画面・CPU・試験で同じものを使う。
// 実験台の電池：u.card＝負極のカード、u.ec＝{ pos：正極のカード, lost：溶けた数, on：つないだ, chg：充電した,
//   atkOk：充電しても攻撃できる（急速充電・鉛蓄電池）, ser：直列で足した力, pst：ポテンショスタットの+1, cutAt：断線（持ち主の何ターン目につなげないか）,
//   protR：カソード防食（この周まで溶かされない）, cd：Jを払って充電した（1つの電池に1回だけ。2026-12-25 lab-echem-fix2【3】） }
// 実験台に1枚だけの金属：u.ec＝{ one: true }（力0・耐久∞・攻撃やダメージの対象にならない・「3つ以上」の数に入れない）
import { getCard, hasFlag } from "./view-20261226004527.js";

// カードの金属（合金は材料2つ）。金属でなければ []
export function ecMetalsOf(id) {
  let c = getCard(id);
  if (!c) return [];
  // 合金（研究でできたカード）は材料2つの金属。効果をまとめた fx.metal は使わない
  if (c.parents?.length === 2 && c.parents.every((p) => getCard(p)?.fx?.metal)) return c.parents.flatMap(ecMetalsOf);
  if (c.fx?.metal) return [{ m: c.fx.metal, pot: c.fx.pot, id }];
  return [];
}
export const ecIsMetal = (id) => ecMetalsOf(id).length > 0;
export const ecIsAlloy = (id) => ecMetalsOf(id).length > 1;
// 金属の短い名前（「板」をとる。合金はそのまま）
export const ecShort = (id) => getCard(id).name.replace(/板$/, ``);
// a と b を組んだとき。起電力は 0.01V 単位の整数で計算する。力は小数を切り上げる（例：Zn＋Cu＝110 → 力2、Al＋Cu＝200 → 力2）。
// 2026-12-25 lab-echem-fix2【2】：切り捨て → 切り上げ。同じカード2枚（合金どうしも）は力0（ユーザーの決定）。
// 合金は、組む相手ごとに、差がいちばん大きくなる材料の金属として数える（極もその金属で決める）
export function ecPair(a, b) {
  let best = null;
  if (a === b) return { pow: 0, aNeg: !0, d: 0, negM: null, same: !0 };
  for (let x of ecMetalsOf(a))
    for (let y of ecMetalsOf(b)) {
      let d = Math.abs(x.pot - y.pot);
      (!best || d > best.d) && (best = { d, aNeg: x.pot < y.pot, ma: x.m, mb: y.m });
    }
  return best ? { pow: Math.ceil(best.d / 100), aNeg: best.aNeg, d: best.d, negM: best.aNeg ? best.ma : best.mb } : { pow: 0, aNeg: !0, d: 0, negM: null };
}
// 組んだときの負極・正極（[負極, 正極]）
export function ecOrder(a, b) {
  return ecPair(a, b).aNeg ? [a, b] : [b, a];
}
// 電気分解の実験（電解槽・ファラデーの法則・イオン交換膜法で数える）：名前に「電気分解」が入る3枚と、それを材料にした大合成
export const ecIsElyz = (id) => hasFlag(getCard(id), `ec_elyz`);

export const EchemMixin = {
  ecOn() {
    return !!this.s.fields?.includes(`echem`);
  },
  ecBat(u) {
    return !!(u?.ec && !u.ec.one);
  },
  ecOne(u) {
    return !!u?.ec?.one;
  },
  ecNegMax(u) {
    return getCard(u.card).hp ?? 1;
  },
  ecNegLeft(u) {
    return this.ecNegMax(u) - (u.ec.lost ?? 0);
  },
  // 電池の2枚のどちらかがそのフラグをもつか
  ecHas(u, f) {
    return this.ecBat(u) ? hasFlag(getCard(u.card), f) || hasFlag(getCard(u.ec.pos), f) : hasFlag(getCard(u.card), f);
  },
  // もとの力（組の起電力だけ。法則やカードの+1は入れない）
  ecPairOf(u) {
    return ecPair(u.card, u.ec.pos);
  },
  ecBase(u) {
    return this.ecBat(u) ? ecPair(u.card, u.ec.pos).pow : 0;
  },
  // power() の土台：もとの力＋直列で足した力＋法則・ポテンショスタット
  ecPow(u) {
    if (!this.ecBat(u)) return 0;
    let r = this.ecBase(u) + (u.ec.ser ?? 0) + (u.ec.pst ?? 0);
    if (this.lawKey() === `ec_nernst`) {
      let l = u.ec.lost ?? 0;
      l === 0 ? (r += 1) : l >= 2 && (r -= 1);
    }
    return r;
  },
  // つないでいない電池の力は0。画面の「灰色の力」は、つないだらいくつになるか
  ecPowOff(u) {
    return this.ecBat(u) && !u.ec.on && this.ecAs !== u;
  },
  ecGray(u) {
    let o = this.ecAs;
    this.ecAs = u;
    try {
      return this.power(u);
    } finally {
      this.ecAs = o;
    }
  },
  ecHp(u) {
    return this.ecBat(u) ? this.ecNegLeft(u) + (getCard(u.ec.pos).hp ?? 1) : (getCard(u.card).hp ?? 1);
  },
  // 攻撃・ダメージの対象と「3つ以上」の数に入らない（1枚だけの金属）
  ecHidden(u) {
    return this.ecOne(u);
  },
  // 受けるダメージの減り（電池だけ）
  ecDmgRed(u, byExp) {
    if (!this.ecBat(u)) return 0;
    let r = 0;
    !u.ec.on && this.ecHas(u, `ec_offred`) && r++;
    this.ecHas(u, `ec_red_all`) && r++;
    !u.ec.on && this.lawKey() === `ec_passive` && r++;
    (u.ecPlateT ?? 0) > 0 && r++;
    return r;
  },
  // 攻撃のダメージ+（エレクトラム★）
  ecAtkBonus(u) {
    return this.ecBat(u) && this.ecHas(u, `ec_atk1`) ? 1 : 0;
  },
  // 計測できるか（充電した電池は、つないでも計測できない）
  ecNoMeasure(u) {
    return this.ecBat(u) && (!u.ec.on || !!u.ec.chg);
  },
  // ---- つなぐ ----
  ecConnectWhy(u) {
    if (!this.ecBat(u)) return `金属1枚だけでは、つなげない`;
    if (u.owner !== this.cur?.idx) return `自分のターンだけ、つなげる`;
    if (u.ec.on) return `もうつないだ`;
    if (this.ecBase(u) <= 0) return `この組は力0なので、つなげない`;
    if (u.ec.cutAt !== void 0 && this.p(u.owner).turns === u.ec.cutAt) return `断線で、このターンはつなげない`;
    if (u.ec.chg && !u.ec.atkOk) return `充電したので、このターンは休み`;
    if (this.ecGray(u) <= 0) return `今の力が0なので、つなげない`;
    return ``;
  },
  async ecConnect(uid) {
    let u = this.findUnit(uid),
      w = u ? this.ecConnectWhy(u) : `no such unit`;
    if (w) throw Error(w);
    let p = this.cur;
    u.ec.on = !0;
    // ポテンショスタット：そのターンに最初につないだ電池の力+1（台数ぶん）。2026-12-25 ユーザーの決定
    let n = p.field.filter((x) => hasFlag(getCard(x.card), `ec_pstat`)).length;
    n && !this.t.ecPst && ((this.t.ecPst = !0), (u.ec.pst = n), this.log(p.idx, `ポテンショスタット：${this.uName(u)}の力+${n}（このターン）`, `info`));
    this.log(p.idx, `${this.uName(u)}をつないだ（力${this.power(u)}${u.ec.chg ? `。充電したので計測はできない` : ``}）`, `play`);
    await this.step([u.card]);
  },
  // ---- 充電 ----
  // +n にかかるJ（鉛板・リチウムイオン電池★は1Jで+2。過電圧は1回につき+1J。充電器は1ターンに1回、1J安い）
  ecChargeCost(u, n) {
    let dbl = this.ecHas(u, `ec_pb`) || !!this.t.ecLi?.[u.owner],
      j = dbl ? Math.ceil(n / 2) : n;
    this.lawKey() === `ec_overv` && (j += 1);
    let p = this.p(u.owner);
    p.field.some((x) => hasFlag(getCard(x.card), `ec_charger`)) && !this.t.ecChgr?.[u.owner] && (j -= 1);
    return Math.max(0, j);
  },
  ecChargeRoom(u) {
    return this.ecBat(u) ? this.ecNegMax(u) - this.ecNegLeft(u) : 0;
  },
  // 1回の充電でふえる数（鉛板・リチウムイオン電池★は+2。上限は最初の耐久）
  ecChargeGain(u) {
    return Math.min(this.ecChargeRoom(u), this.ecHas(u, `ec_pb`) || !!this.t.ecLi?.[u.owner] ? 2 : 1);
  },
  // Jを払う充電は、1つの電池につき1回だけ（u.ec.cd）。負極を新しくしたら新しい電池なので、また1回できる。補充と急速充電は数えない
  ecChargedOnce(u) {
    return this.ecBat(u) && !!u.ec.cd;
  },
  ecChargeWhy(u) {
    if (!this.ecBat(u)) return `電池ではない`;
    if (u.owner !== this.cur?.idx) return `自分のターンだけ、充電できる`;
    if (u.ec.on) return `つないだので、このターンは充電できない`;
    if ((this.t.ecNoChg ?? []).includes(u.uid)) return `熱暴走で、このターンは充電できない`;
    if (this.ecNegLeft(u) < 1) return `負極が残っていない`;
    if (u.ec.cd) return `この電池は、もう1回充電した。負極を新しい金属にすると、また充電できる`;
    if (this.ecChargeRoom(u) <= 0) return `負極は減っていない（上限は最初の耐久）`;
    if (this.cur.J < this.ecChargeCost(u, 1)) return `エネルギーが足りない`;
    return ``;
  },
  // 充電（1回だけ。1回で+1、鉛・リチウムイオン★は+2。n は前の形の名残で、使わない）
  async ecCharge(uid, n = 1) {
    let u = this.findUnit(uid),
      w = u ? this.ecChargeWhy(u) : `no such unit`;
    if (w) throw Error(w);
    let p = this.cur;
    n = this.ecChargeGain(u);
    let j = this.ecChargeCost(u, n);
    if (p.J < j) throw Error(`エネルギーが足りない`);
    p.J -= j;
    p.field.some((x) => hasFlag(getCard(x.card), `ec_charger`)) && ((this.t.ecChgr ??= {})[p.idx] = !0);
    let a = this.ecNegLeft(u);
    u.ec.lost = Math.max(0, (u.ec.lost ?? 0) - n);
    u.ec.chg = !0;
    u.ec.cd = !0;
    (this.t.ecChg ??= {})[p.idx] = !0;
    this.log(p.idx, `${this.uName(u)}を充電した（${j}J、負極${a}→${this.ecNegLeft(u)}）。このターンは休み。この電池の充電は、これで1回`, `play`);
    await this.ecLeadAcid(p, u);
    await this.step([u.card]);
  },
  // 鉛蓄電池★：【毎ターン】充電した電池1つは、攻撃できる（計測はできない）。どれにするかは選ぶ（2026-12-25 ユーザーの決定）
  async ecLeadAcid(p, u) {
    if (u.ec.atkOk || !p.field.some((x) => hasFlag(getCard(x.card), `ec_leadacid`)) || this.t.ecLead?.[p.idx]) return;
    let d = this.deciders[p.idx],
      o = !d.chooseOption ? 0 : await d.chooseOption(this, p.idx, [`この電池を攻撃できるようにする（鉛蓄電池）`, `使わない`], `ec_lead`, [u.card, null]);
    if (o === 0) ((this.t.ecLead ??= {})[p.idx] = !0), (u.ec.atkOk = !0), this.log(p.idx, `鉛蓄電池：${this.uName(u)}は、充電しても攻撃できる（計測はできない）`, `info`);
  },
  // ---- 溶ける ----
  // 相手の実験で溶かされる・つなげなくされるのを防ぐか（金・カソード防食・素焼き板）
  ecGuarded(u, what) {
    if (this.ecHas(u, `ec_noble`)) return (this.log(u.owner, `${this.uName(u)}は金があるので、${what}`, `cancel`), !0);
    if ((u.ec.protR ?? -1) >= this.s.round) return (this.log(u.owner, `カソード防食：${this.uName(u)}は${what}`, `cancel`), !0);
    let o = this.p(u.owner);
    if (o.field.some((x) => hasFlag(getCard(x.card), `ec_guard`)) && !this.t.ecGuard?.[o.idx]) {
      (this.t.ecGuard ??= {})[o.idx] = !0;
      this.log(o.idx, `素焼き板：${this.uName(u)}は${what}`, `cancel`);
      return !0;
    }
    return !1;
  },
  // 負極を n 溶かす。byOpp：相手のカードで溶かすとき。溶けきったら負極だけ捨て札へ（点は入らない）。
  // 一部だけ溶けて、受けているダメージが耐久以上になったら壊れる（2026-12-25：任せる → 壊れる。相手のカードなら相手に+1点）
  async ecMelt(u, n, byOpp = !1) {
    if (!this.ecBat(u) || n <= 0) return !1;
    if (byOpp && this.ecGuarded(u, `溶かされない`)) return !1;
    this.lawKey() === `ec_tend` && [`Mg`, `Al`].includes(ecPair(u.card, u.ec.pos).negM) && ((n += 1), this.log(u.owner, `イオン化傾向：1多く溶ける`, `law`));
    let a = this.ecNegLeft(u);
    u.ec.lost = (u.ec.lost ?? 0) + n;
    let o = this.p(u.owner);
    if (this.ecNegLeft(u) <= 0) {
      let neg = u.card,
        nm = this.uName(u);
      o.discard.push(neg);
      u.card = u.ec.pos;
      u.ec = { one: !0 };
      u.dmg = 0;
      this.log(o.idx, `${nm}の負極（${getCard(neg).name}）が溶けきった。${getCard(u.card).name}は1枚だけの金属になった`, `destroy`);
      let g = getCard(neg).fx?.ecGone;
      g?.length && (await this.runFx(o, g, getCard(neg), `溶けきったとき`, null));
      return !0;
    }
    this.log(o.idx, `${this.uName(u)}の負極が${a - this.ecNegLeft(u)}溶けた（負極${a}→${this.ecNegLeft(u)}）`, `info`);
    u.dmg > 0 && u.dmg >= this.hp(u) && (await this.destroy(u));
    return !0;
  },
  // ---- 電池を作る ----
  // a・b は金属のカード。実験台の場所は1つ。電池になったとき：両方の ecMade（マグネシウム・鉄・黄銅★）
  async ecMake(p, a, b, at) {
    let [neg, pos] = ecOrder(a, b),
      u = { uid: this.s.uidNext++, card: neg, owner: p.idx, dmg: 0, accel: 0, temp: 0, debuff: 0, born: this.s.round, zeno: !1, ec: { pos, lost: 0, on: !1, chg: !1 } };
    at === void 0 ? p.field.push(u) : p.field.splice(at, 0, u);
    (this.t.ecMade ??= {})[p.idx] = !0;
    let pw = this.ecBase(u);
    this.log(p.idx, `${getCard(neg).name}（負極）と${getCard(pos).name}（正極）で電池を作った（力${pw}${pw ? `` : `：つなげない`}）`, `play`);
    for (let c of [neg, pos]) {
      let f = getCard(c).fx?.ecMade;
      f?.length && p.field.includes(u) && (await this.runFx(p, f, getCard(c), `電池になったとき`, u.uid));
    }
    await this.step([neg, pos]);
    return u;
  },
  ecSingle(p, id) {
    let u = { uid: this.s.uidNext++, card: id, owner: p.idx, dmg: 0, accel: 0, temp: 0, debuff: 0, born: this.s.round, zeno: !1, ec: { one: !0 } };
    p.field.push(u);
    this.log(p.idx, `${getCard(id).name}を1枚だけで置いた（力0・耐久∞）`, `play`);
    return u;
  },
  // 手札の金属を出すときの選択肢：実験台の1枚の金属と組む／手札のほかの金属と組む／1枚だけで置く
  ecPlayOpts(p, id, hi) {
    let r = [],
      room = p.field.length < this.fieldCap(p);
    for (let u of p.field) this.ecOne(u) && r.push({ k: `f`, u, id: u.card, ...ecPair(id, u.card) });
    if (room) {
      let seen = new Set();
      p.hand.forEach((h, i) => i !== hi && ecIsMetal(h) && !seen.has(h) && (seen.add(h), r.push({ k: `h`, i, id: h, ...ecPair(id, h) })));
      r.push({ k: `one` });
    }
    return r;
  },
  ecOptText(id, o) {
    if (o.k === `one`) return `1枚だけで置く（力0・耐久∞）`;
    let [neg, pos] = ecOrder(id, o.id),
      hp = (getCard(neg).hp ?? 1) + (getCard(pos).hp ?? 1);
    return `${o.k === `f` ? `実験台の` : `手札の`}${getCard(o.id).name}と組む：電池 ${o.pow}/${hp}（負極${ecShort(neg)}）${o.pow ? `` : `　力0：つなげない`}`;
  },
  // 手札から金属を出した（play から呼ぶ。手札からはもう抜いてある）
  async ecPlayMetal(p, card) {
    let id = card.id,
      o = this.ecPlayOpts(p, id, -1);
    if (!o.length) throw Error(`置く場所がない（実験台がいっぱい）`);
    let d = this.deciders[p.idx],
      i;
    // 画面用：出している金属と、選択肢の中身（実験台の金属は uid、手札の金属は h:カード、1枚だけは one）
    this.ecPlayCard = id;
    try {
      i = !d.chooseOption || o.length === 1 ? 0 : await d.chooseOption(this, p.idx, o.map((x) => this.ecOptText(id, x)), `ec_metal`, o.map((x) => (x.k === `f` ? x.u.uid : x.k === `h` ? `h:${x.id}` : `one`)));
    } finally {
      this.ecPlayCard = null;
    }
    let c = o[Math.max(0, Math.min(o.length - 1, i ?? 0))];
    if (c.k === `one`) return this.ecSingle(p, id);
    if (c.k === `f`) {
      let at = p.field.indexOf(c.u);
      p.field.splice(at, 1);
      return this.ecMake(p, id, c.id, at);
    }
    let hi = p.hand.indexOf(c.id);
    hi >= 0 && p.hand.splice(hi, 1);
    this.log(p.idx, `${getCard(c.id).name}も手札から出した`, `play`);
    return this.ecMake(p, id, c.id);
  },
  // 実験台の1枚の金属どうしで電池にする（2026-12-25 ユーザーの決定）
  async ecJoin(a, b) {
    let p = this.cur,
      u = this.findUnit(a),
      v = this.findUnit(b);
    if (!u || !v || u === v || u.owner !== p.idx || v.owner !== p.idx || !this.ecOne(u) || !this.ecOne(v)) throw Error(`実験台の1枚の金属を2つ選ぶ`);
    let at = p.field.indexOf(u);
    p.field.splice(p.field.indexOf(v), 1);
    p.field.splice(p.field.indexOf(u), 1);
    return this.ecMake(p, u.card, v.card, Math.min(at, p.field.length));
  },
  // ---- ターンのはじめ・終わり ----
  ecTurnStart(p) {
    for (let u of p.field) this.ecBat(u) && Object.assign(u.ec, { on: !1, chg: !1, atkOk: !1, ser: 0, pst: 0 });
  },
  // 電気量計：ターンの終わり（計測の前）に、つないだ自分の電池が3つ以上なら+1点（台数ぶん）。2026-12-25 ユーザーの決定
  ecBeforeMeasure(p) {
    let n = p.field.filter((x) => hasFlag(getCard(x.card), `ec_meter`)).length;
    if (!n) return;
    let k = p.field.filter((u) => this.ecBat(u) && u.ec.on).length;
    k >= 3 ? ((p.dp += n), this.log(p.idx, `電気量計：つないだ電池が${k}つ（+${n}点）`, `dp`)) : this.log(p.idx, `電気量計：つないだ電池が${k}つ（3つ以上で+1点）`, `miss`);
  },
  // 計測のあと：つないだ電池の負極が1溶ける（塩橋で1つ守れる）。電気二重層
  async ecEndTurn(p, measured) {
    let on = p.field.filter((u) => this.ecBat(u) && u.ec.on),
      keep = null;
    if (p.field.some((x) => hasFlag(getCard(x.card), `ec_bridge`))) {
      let c = on.filter((u) => !measured.has(u.uid));
      if (c.length) {
        let d = this.deciders[p.idx],
          o = !d.chooseOption ? 0 : await d.chooseOption(this, p.idx, [...c.map((u) => `${this.uName(u)}を溶かさない（負極の残り${this.ecNegLeft(u)}）`), `使わない`], `ec_bridge`, [...c.map((u) => u.uid), null]);
        keep = c[o ?? 0] ?? null;
        keep && this.log(p.idx, `塩橋：${this.uName(keep)}は溶けない`, `info`);
      }
    }
    for (let u of on) u !== keep && p.field.includes(u) && (await this.ecMelt(u, 1, !1));
    if (this.lawKey() === `ec_edl`) {
      let k = p.field.filter((u) => this.ecBat(u) && !u.ec.on).length;
      k >= 2 && ((p.nextJ += 1), this.log(p.idx, `電気二重層：つながなかった電池が${k}つ（次のターンに+1J）`, `law`));
    }
  },
  // 攻撃したとき（銅・銀など。電池の2枚とも）
  async ecAfterAtk(u) {
    for (let c of this.ecBat(u) ? [u.card, u.ec.pos] : []) {
      let f = getCard(c).fx?.onAtk;
      f?.length && this.cur.field.includes(u) && (await this.runFx(this.cur, f, getCard(c), `攻撃したとき`, u.uid));
    }
  },
  // 電池の名前（「マグネシウム＋銀」）
  ecName(u) {
    return `${ecShort(u.card)}＋${ecShort(u.ec.pos)}`;
  },
  // 電池が壊れたとき：正極も持ち主の捨て札へ
  ecLeave(u) {
    this.ecBat(u) && this.p(u.owner).discard.push(u.ec.pos);
    return u.card;
  },
  // 使う条件（playBlock）
  ecNeed(p, n) {
    let bats = p.field.filter((u) => this.ecBat(u));
    return n === `ec_bat`
      ? bats.length ? `` : `自分の電池がない`
      : n === `ec_on2`
        ? bats.filter((u) => u.ec.on).length >= 2 ? `` : `つないだ自分の電池が2つない`
        : n === `ec_made`
          ? this.t?.ecMade?.[p.idx] ? `` : `このターンに、まだ電池を作っていない`
          : ``;
  },
  // 電気分解の実験を使ったとき（電解槽・ファラデーの法則）、実験を使ったとき（イオン交換膜法★）
  async ecOnExp(p, card) {
    if (!this.ecOn()) return;
    if (ecIsElyz(card.id)) {
      let n = p.field.filter((x) => hasFlag(getCard(x.card), `ec_cell`)).length;
      for (let i = 0; i < n && (this.t.ecCell?.[p.idx] ?? 0) < 3; i++) ((this.t.ecCell ??= {})[p.idx] = (this.t.ecCell[p.idx] ?? 0) + 1), this.draw(p, 1), this.log(p.idx, `電解槽：1枚引いた`, `info`);
      this.lawKey() === `ec_faraday` && !this.t.ecFar?.[p.idx] && (((this.t.ecFar ??= {})[p.idx] = !0), (p.J += 1), this.log(p.idx, `ファラデーの電気分解の法則：+1J`, `law`));
    }
    p.field.some((x) => hasFlag(getCard(x.card), `ec_exp_j`)) && !this.t.ecExpJ?.[p.idx] && (((this.t.ecExpJ ??= {})[p.idx] = !0), (p.J += 1), this.log(p.idx, `イオン交換膜法：+1J`, `info`));
  },
  // ---- カードの効果（ec_ で始まる） ----
  async ecAct(e, t, n) {
    let r = t[0],
      i = typeof t[1] == `number` ? t[1] : 1,
      d = this.deciders[e.idx],
      mine = e.field.filter((u) => this.ecBat(u)),
      onB = mine.filter((u) => u.ec.on),
      choose = async (list, key, label) => (list.length <= 1 || !d.chooseOption ? 0 : await d.chooseOption(this, e.idx, list.map(label), key, list));
    switch (r) {
      case `ec_reclaim`: {
        for (let k = 0; k < i; k++) {
          let c = [...new Set(e.discard.filter(ecIsMetal))];
          if (!c.length) {
            this.log(e.idx, `捨て札に金属がない`, `miss`);
            break;
          }
          let x = c[Math.max(0, Math.min(c.length - 1, (await choose(c, `ec_reclaim`, (z) => getCard(z).name)) ?? 0))];
          e.discard.splice(e.discard.indexOf(x), 1);
          e.hand.push(x);
          this.log(e.idx, `捨て札の${getCard(x).name}を手札に加えた`, `info`);
        }
        break;
      }
      case `ec_sift`: {
        let t = [];
        for (let k = 0; k < i; k++) {
          !e.deck.length && e.discard.length && this.refill(e);
          if (!e.deck.length) break;
          t.push(e.deck.pop());
        }
        let m = t.filter(ecIsMetal);
        if (m.length) {
          let x = m[Math.max(0, Math.min(m.length - 1, (await choose(m, `ec_sift`, (z) => getCard(z).name)) ?? 0))];
          e.hand.push(x);
          t.splice(t.indexOf(x), 1);
          this.log(e.idx, `電位の測定：${getCard(x).name}を手札に加えた`, `info`);
        } else this.log(e.idx, `電位の測定：金属がなかった`, `miss`);
        e.discard.push(...t);
        break;
      }
      case `ec_swap_pos`: {
        let ok = (u, h) => ecPair(u.card, h).aNeg && ecPair(u.card, h).d > 0,
          c = mine.filter((u) => e.hand.some((h) => ecIsMetal(h) && ok(u, h)));
        if (!c.length) {
          this.log(e.idx, `入れかえられる電池と金属がない`, `miss`);
          break;
        }
        let u = await this.pickMine(e, `ec_swap_pos`, 0, c);
        if (!u) break;
        let hs = [...new Set(e.hand.filter((h) => ecIsMetal(h) && ok(u, h)))],
          h = hs[Math.max(0, Math.min(hs.length - 1, (await choose(hs, `ec_swap_hand`, (z) => `${getCard(z).name}にする（力${this.ecBase(u)}→${ecPair(u.card, z).pow}）`)) ?? 0))],
          old = u.ec.pos;
        e.hand.splice(e.hand.indexOf(h), 1);
        e.hand.push(old);
        u.ec.pos = h;
        this.log(e.idx, `${this.uName(u)}：正極を${getCard(old).name}から${getCard(h).name}に入れかえた（力${ecPair(u.card, old).pow}→${this.ecBase(u)}）`, `play`);
        break;
      }
      case `ec_plate`: {
        let u = await this.pickMine(e, `ec_plate`, 0, e.field.filter((u) => this.ecBat(u) || getCard(u.card).type === `device`));
        u ? ((u.ecPlateT = 2), this.log(e.idx, `${this.uName(u)}は、次の相手のターンの終わりまで、受けるダメージ−1`, `play`)) : this.log(e.idx, `自分の電池も器具もない`, `miss`);
        break;
      }
      case `ec_J_if_on`: {
        let k = t[2] ?? 1,
          ok = onB.length >= k;
        this.chk(e, n, ok, `つないだ自分の電池が${k}つ以上ある`, `つないだ自分の電池が${k}つより少ない`);
        ok && ((e.J += i), this.log(e.idx, `+${i}J`, `info`));
        break;
      }
      case `ec_J_if_chg`: {
        let ok = !!this.t.ecChg?.[e.idx];
        this.chk(e, n, ok, `このターンに電池を充電した`, `このターンに電池を充電していない`);
        ok && ((e.J += i), this.log(e.idx, `+${i}J`, `info`));
        break;
      }
      case `ec_melt`: {
        let u = await this.pick(e, `ec_melt`, i, (u) => this.ecBat(u));
        u ? await this.ecMelt(u, i, !0) : this.log(e.idx, `相手の電池がない`, `miss`);
        break;
      }
      case `ec_dmg_on`: {
        let k = onB.length ? t[2] : i,
          u = await this.pick(e, `damage`, k, (u) => !this.ecOne(u) && [`particle`, `device`].includes(getCard(u.card).type));
        u && (await this.damage(u, k, !0));
        break;
      }
      case `ec_boost`: {
        let u = await this.pickMine(e, `ec_boost`, 0, onB);
        u ? ((u.temp += i), this.log(e.idx, `${this.uName(u)}の力+${i}（このターン）`, `play`)) : this.log(e.idx, `つないだ自分の電池がない`, `miss`);
        break;
      }
      case `ec_brine`: {
        if (onB.length) for (let o of this.opponents(e)) for (let u of [...o.field]) getCard(u.card).type === `particle` && !this.ecOne(u) && o.field.includes(u) && (await this.damage(u, i, !0));
        else this.draw(e, 1), this.log(e.idx, `つないだ電池がないので、1枚引いた`, `info`);
        break;
      }
      case `ec_selfmelt`: {
        let u = await this.pickMine(e, `ec_selfmelt`, 0, mine);
        u && ((this.t.ecNoChg ??= []).push(u.uid), await this.ecMelt(u, i, !1), e.field.includes(u) && this.log(e.idx, `${this.uName(u)}は、このターン充電できない`, `info`));
        break;
      }
      case `ec_qcharge`:
      case `ec_refill`: {
        let c = mine.filter((u) => this.ecNegLeft(u) >= 1);
        let u = await this.pickMine(e, r, 0, c);
        if (!u) {
          this.log(e.idx, `自分の電池がない`, `miss`);
          break;
        }
        let a = this.ecNegLeft(u);
        u.ec.lost = Math.max(0, (u.ec.lost ?? 0) - i);
        // 急速充電も「充電」に数える（2026-12-25 ユーザーの決定）：休みになるが、つないで攻撃はできる（計測はできない）
        u.ec.chg = !0;
        (this.t.ecChg ??= {})[e.idx] = !0;
        r === `ec_qcharge` && (u.ec.atkOk = !0);
        this.log(e.idx, `${this.uName(u)}：負極${a}→${this.ecNegLeft(u)}。${r === `ec_qcharge` ? `このターン、つなげば攻撃できる（計測はできない）` : `充電と同じで、このターンは攻撃も計測もできない`}`, `play`);
        r === `ec_refill` && (await this.ecLeadAcid(e, u));
        break;
      }
      case `ec_cut`: {
        let u = await this.pick(e, `ec_cut`, 0, (u) => this.ecBat(u));
        if (!u) {
          this.log(e.idx, `相手の電池がない`, `miss`);
          break;
        }
        if (this.ecGuarded(u, `つなげなくされない`)) break;
        u.ec.cutAt = this.p(u.owner).turns + 1;
        this.log(e.idx, `断線：${this.uName(u)}は、次のその人のターン、つなげない`, `play`);
        break;
      }
      case `ec_series`: {
        if (onB.length < 2) {
          this.log(e.idx, `つないだ自分の電池が2つない`, `miss`);
          break;
        }
        let a = onB.length === 2 ? onB[0] : await this.pickMine(e, `ec_series1`, 0, onB),
          b = onB.length === 2 ? onB[1] : await this.pickMine(e, `ec_series2`, 0, onB.filter((u) => u !== a));
        if (!a || !b) break;
        let up = hasFlag(n, `ec_series_up`) ? 1 : 0,
          sum = this.ecBase(a) + this.ecBase(b) + up,
          pair = [a, b],
          k = await choose(pair, `ec_series_use`, (u) => `力${sum}を${this.uName(u)}で使う（${this.power(u)}→${this.power(u) - this.ecBase(u) + sum}）`),
          use = pair[Math.max(0, Math.min(1, k ?? 0))],
          other = use === a ? b : a;
        // もとの力を足してから、法則やカードの+1を足す（2026-12-25 ユーザーの決定）
        use.ec.ser = (use.ec.ser ?? 0) + this.ecBase(other) + up;
        this.log(e.idx, `直列接続：${this.ecBase(use)}＋${this.ecBase(other)}${up ? `＋1` : ``}＝${sum}。${this.uName(use)}の力${this.power(use)}（このターン）`, `play`);
        break;
      }
      case `ec_protect`: {
        for (let u of mine) u.ec.protR = this.s.round + 1;
        this.log(e.idx, `カソード防食：次の相手のターンの終わりまで、自分の電池は溶かされず、つなげなくされない`, `play`);
        break;
      }
      case `ec_li`: {
        (this.t.ecLi ??= {})[e.idx] = !0;
        this.log(e.idx, `このターン、充電は1Jで+2`, `info`);
        break;
      }
      default:
        console.warn(`unknown ec action`, r);
    }
  },
};
export function installEchem(G) {
  for (let [k, v] of Object.entries(EchemMixin)) G.prototype[k] = v;
}
