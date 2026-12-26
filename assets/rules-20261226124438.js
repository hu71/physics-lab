import {
  CHEM_FIELD_IDS,
  fieldTable,
  fieldsForPlayers,
} from "./fields-20261226124438.js";
import {
  ATOM_PARTICLE_IDS,
  CARD_FIELD_IDS,
  COMMON_PARTICLE_IDS,
  DISCOVERY_IDS,
  SUPPLY_IDS,
  TYPE_RANK,
  activeCardIds,
  discoveryOf,
  getCard,
  hasFlag,
  isDecayCard,
  isUnitCard,
  isWaveCard,
  mergedIdOf,
  pairKey,
  GRP,
  withGroups,
  polyChainId,
  polyKinds,
  polyLenOf,
  polyMatched,
  polyStatOf,
  IN_LIQ,
  IN_LIQ_BY_ID,
  IN_ION,
} from "./view-20261226124438.js";
import { installInorg } from "./inorg-20261226124438.js";
import { installEchem, ecIsMetal } from "./echem-20261226124438.js";
import { installKinetics, knIsSub } from "./kinetics-20261226124438.js";
import { installSugar } from "./sugar-20261226124438.js";
var WIN_DATA = {
  mech: {
    top: [
      { id: `M09`, n: 69, wr: 0.768, round: 7.9 },
      { id: `M30`, n: 20, wr: 0.7, round: 12.1 },
      { id: `M02`, n: 61, wr: 0.689, round: 3.9 },
      { id: `M23`, n: 69, wr: 0.623, round: 6.9 },
      { id: `N04`, n: 113, wr: 0.611, round: 11.9 },
      { id: `N10`, n: 61, wr: 0.607, round: 0.3 },
      { id: `M12`, n: 109, wr: 0.606, round: 3.8 },
      { id: `M06`, n: 145, wr: 0.593, round: 4.5 },
    ],
    resWin: 2.4,
    resLose: 1.9,
    games: 240,
    updated: `2026-12-07`,
  },
  heat: {
    top: [
      { id: `H08`, n: 114, wr: 0.728, round: 8.6 },
      { id: `H22`, n: 24, wr: 0.708, round: 9 },
      { id: `H04`, n: 46, wr: 0.63, round: 0.3 },
      { id: `N09`, n: 21, wr: 0.619, round: 6.3 },
      { id: `N05`, n: 108, wr: 0.611, round: 9.2 },
      { id: `H39`, n: 74, wr: 0.595, round: 3.8 },
      { id: `H14`, n: 73, wr: 0.589, round: 5.9 },
      { id: `N06`, n: 102, wr: 0.588, round: 8.3 },
    ],
    resWin: 3.5,
    resLose: 3.3,
    games: 240,
    updated: `2026-12-07`,
  },
  elec: {
    top: [
      { id: `E58`, n: 26, wr: 0.692, round: 16 },
      { id: `E43`, n: 93, wr: 0.688, round: 8.4 },
      { id: `E41`, n: 131, wr: 0.641, round: 8.3 },
      { id: `N05`, n: 53, wr: 0.623, round: 15.3 },
      { id: `E48`, n: 73, wr: 0.589, round: 9.7 },
      { id: `N10`, n: 102, wr: 0.578, round: 0.5 },
      { id: `N06`, n: 23, wr: 0.565, round: 12.1 },
      { id: `E37`, n: 239, wr: 0.561, round: 1.4 },
    ],
    resWin: 4,
    resLose: 3.2,
    games: 240,
    updated: `2026-12-07`,
  },
  mag: {
    top: [
      { id: `E73`, n: 164, wr: 0.628, round: 4.2 },
      { id: `N06`, n: 175, wr: 0.623, round: 8.6 },
      { id: `E67`, n: 196, wr: 0.617, round: 6.4 },
      { id: `N05`, n: 148, wr: 0.595, round: 10.4 },
      { id: `E62`, n: 76, wr: 0.579, round: 8.8 },
      { id: `E16`, n: 154, wr: 0.571, round: 3 },
      { id: `E02`, n: 155, wr: 0.561, round: 7.1 },
      { id: `E14`, n: 83, wr: 0.554, round: 6.5 },
    ],
    resWin: 3.5,
    resLose: 3.1,
    games: 320,
    updated: `2026-12-07`,
    deck: [`N01`, `N01`, `N01`, `N01`, `N02`, `N03`, `N09`, `N09`, `S06`, `S06`],
    deckWR: 0.575,
  },
  wave: {
    top: [
      { id: `W03`, n: 96, wr: 0.854, round: 1.1 },
      { id: `W09`, n: 223, wr: 0.812, round: 6.2 },
      { id: `W07`, n: 223, wr: 0.776, round: 5.7 },
      { id: `N06`, n: 96, wr: 0.771, round: 9.5 },
      { id: `W01`, n: 304, wr: 0.704, round: 2.2 },
      { id: `N05`, n: 46, wr: 0.696, round: 10.4 },
      { id: `W23`, n: 249, wr: 0.647, round: 3.1 },
      { id: `W04`, n: 143, wr: 0.622, round: 6.7 },
    ],
    resWin: 3.4,
    resLose: 2.7,
    games: 560,
    updated: `2026-12-07`,
    mul: {
      econ: 1.5,
      dp: 1.2,
      aggro: 1.1,
      research: 1.16,
      unit: 0.65,
      synergy: 1.13,
      buff: 1.33,
      paperLate: 0.76,
    },
    mulWR: 0.56,
  },
  atom: {
    top: [
      { id: `N06`, n: 33, wr: 0.697, round: 7.8 },
      { id: `A12`, n: 99, wr: 0.606, round: 5.5 },
      { id: `A42`, n: 144, wr: 0.597, round: 6.4 },
      { id: `A46`, n: 51, wr: 0.588, round: 4.1 },
      { id: `A33`, n: 370, wr: 0.581, round: 3.2 },
      { id: `N09`, n: 40, wr: 0.575, round: 2.9 },
      { id: `A27`, n: 269, wr: 0.565, round: 1.8 },
      { id: `A35`, n: 79, wr: 0.557, round: 3 },
    ],
    resWin: 1.4,
    resLose: 1.3,
    games: 640,
    updated: `2026-12-07`,
    deck: [`N01`, `N01`, `N02`, `N03`, `N03`, `N09`, `S10`, `S10`, `S11`, `S11`],
    deckWR: 0.619,
    mul: {
      econ: 1.05,
      dp: 0.93,
      aggro: 0.86,
      research: 1.04,
      unit: 1.2,
      synergy: 1.09,
      buff: 1.1,
      paperLate: 0.84,
    },
    mulWR: 0.575,
  },
  rel: {
    top: [
      { id: `R21`, n: 90, wr: 0.711, round: 1.4 },
      { id: `N06`, n: 141, wr: 0.66, round: 9.5 },
      { id: `R13`, n: 227, wr: 0.648, round: 7.5 },
      { id: `N09`, n: 30, wr: 0.633, round: 4.4 },
      { id: `R16`, n: 121, wr: 0.62, round: 7 },
      { id: `R09`, n: 309, wr: 0.612, round: 5.2 },
      { id: `R10`, n: 119, wr: 0.605, round: 5.9 },
      { id: `N10`, n: 25, wr: 0.6, round: 2.7 },
    ],
    resWin: 2.9,
    resLose: 2.3,
    games: 240,
    updated: `2026-12-07`,
  },
};
function seedToState(e) {
  let t = 0x6a09e667,
    n = 0xbb67ae85,
    r = 0x3c6ef372,
    i = 0xa54ff53a;
  for (let a = 0; a < e.length; a++) {
    let o = e.charCodeAt(a);
    ((t = n ^ Math.imul(t ^ o, 597399067)),
      (n = r ^ Math.imul(n ^ o, 0xab0e9789)),
      (r = i ^ Math.imul(r ^ o, 951274213)),
      (i = t ^ Math.imul(i ^ o, 0xa1e38b93)));
  }
  return (
    (t = Math.imul(r ^ (t >>> 18), 597399067)),
    (n = Math.imul(i ^ (n >>> 22), 0xab0e9789)),
    (r = Math.imul(t ^ (r >>> 17), 951274213)),
    (i = Math.imul(n ^ (i >>> 19), 0xa1e38b93)),
    [(t ^ n ^ r ^ i) >>> 0, (n ^ t) >>> 0, (r ^ t) >>> 0, (i ^ t) >>> 0]
  );
}
function nextRandom(e) {
  let [t, n, r, i] = e;
  ((t >>>= 0), (n >>>= 0), (r >>>= 0), (i >>>= 0));
  let a = (t + n) | 0;
  ((t = n ^ (n >>> 9)), (n = (r + (r << 3)) | 0), (r = (r << 21) | (r >>> 11)), (i = (i + 1) | 0));
  let o = (a + i) | 0;
  return (
    (r = (r + o) | 0),
    (e[0] = t >>> 0),
    (e[1] = n >>> 0),
    (e[2] = r >>> 0),
    (e[3] = i >>> 0),
    (o >>> 0) / 4294967296
  );
}
function randomInt(e, t) {
  return Math.floor(nextRandom(e) * t);
}
function shuffleInPlace(e, t) {
  for (let n = t.length - 1; n > 0; n--) {
    let r = randomInt(e, n + 1),
      i = t[n];
    ((t[n] = t[r]), (t[r] = i));
  }
}
var MARKET_S_IDS = new Set([`S39`, `S40`]),
  // 研究に使える常設（糖質化学のブドウ糖・果糖だけ）
  SG_RES_IDS = new Set([`S78`, `S79`]),
  // 常設の「最初のデッキに入れられない」と「1人2枚まで」を別々に決める（2026-12-25）
  //   物理と物性はどちらも付く。有機・高分子・無機の条件つきダメージの6枚は、デッキに入れられないだけ（買う枚数は自由）
  BUY_LIMITED_BASIC_IDS = new Set([...Array.from({ length: 16 }, (e, t) => `S${16 + t}`), `S35`, `S36`, `S56`, `S57`]),
  NO_DECK_BASIC_IDS = new Set([...BUY_LIMITED_BASIC_IDS, `S53`, `S54`, `S60`, `S61`, `S65`, `S66`, `S70`, `S71`, `S75`, `S76`, `S80`, `S81`]),
  BUY_LIMITS = { N02: 1, N10: 2, N04: 1, ...Object.fromEntries([...BUY_LIMITED_BASIC_IDS].map((e) => [e, 2])) };
function starterCardLimits(e) {
  let t = { N01: 6, N02: 1, N03: 2, N09: 2 };
  for (let n of FIELD_BASICS[e] ?? []) NO_DECK_BASIC_IDS.has(n) || (t[n] = 2);
  // 無機：最初のデッキの H⁺・Cl⁻ は1枚ずつまで（常設のカードは、ほかの常設と同じ2枚まで。電気化学）
  for (let n of FIELD_DECK[e] ?? []) (FIELD_BASICS[e] ?? []).includes(n) || (t[n] = 1);
  // 糖質化学：ブドウ糖と果糖は、合わせて1枚まで（2枚目は deckComboProblem で止める。lab-sugar2【1】）
  e === `sugar` && ((t.S78 = 1), (t.S79 = 1));
  return t;
}
// 1枚ずつの上限のほかの決まり（糖質化学：ブドウ糖と果糖は合わせて1枚まで）。問題がなければ null
function deckComboProblem(e, t) {
  return e === `sugar` && t.filter((x) => x === `S78` || x === `S79`).length > 1 ? `ブドウ糖と果糖は、合わせて1枚までです` : null;
}
var FIELD_BASICS = fieldTable(`basics`),
  FIELD_DECK = fieldTable(`deck`),
  FIELD_WIN_DATA = WIN_DATA;
function recommendedDeck(e) {
  let t = FIELD_WIN_DATA[e]?.deck;
  if (!t || t.length !== 10) return null;
  let n = starterCardLimits(e);
  for (let e of new Set(t)) if (t.filter((t) => t === e).length > (n[e] ?? 0)) return null;
  if (deckComboProblem(e, t)) return null;
  return [...t];
}
function starterDeck(e) {
  return recommendedDeck(e) || plainStarterDeck(e);
}
function plainStarterDeck(e) {
  // 無機だけ：最初のデッキに H⁺ と Cl⁻ を入れる（fields.js の deck。ユーザーの決定 2026-12-25）
  if (FIELD_DECK[e]) return [...[, , , , ,].fill(`N01`), `N02`, `N03`, `N09`, ...FIELD_DECK[e]];
  let t = (FIELD_BASICS[e] ?? []).filter((e) => Number(e.slice(1)) <= 15),
    n = t.length === 1 ? [t[0], `N09`, `N03`] : t.length ? [t[0], t[1], `N09`] : [`N01`, `N09`, `N03`];
  return [...[, , , , ,].fill(`N01`), `N02`, `N03`, ...n];
}
var SEAT_START_J = { 2: [0, 2], 3: [0, 1, 2], 4: [0, 0, 1, 1] };
function seatStartJ(e, t = {}) {
  let n = { ...DEFAULT_PARAMS, ...t },
    r = n.fieldsFixed?.length === 1 ? n.fieldsFixed[0] : null;
  return n.seatJ ?? (e === 2 && r ? n.seatJByField?.[r] : void 0) ?? SEAT_START_J[e] ?? [];
}
var DEFAULT_PARAMS = {
    target: 24,
    researchCost: 2,
    researchDp: 1,
    discoveryDp: 2,
    maxRounds: 40,
    fieldMax: 5,
    handSize: 5,
    autoMeasure: !0,
    paperCap: 7,
    starter: `M05`,
    fieldsPerGame: 1,
    subset: 0,
    marketSize: 5,
    themeCount: 3,
    themeFrom: 3,
    marketMode: `even`,
    blackMarket: !0,
    measureSpend: !0,
    magAttNoMeasure: !0,
    lawEvery: 3,
    themeBonus: 0,
    shelfCopies: 0,
    discMode: `themes`,
    themeClaimMax: 99,
    themeAdd: 0,
    themeResearchCost: 1,
    adjacentAttack: !0,
    carryHalf: !0,
    carryCeil: !0,
    catchUp: [5, 1],
    trashBuy: !0,
    shield: !0,
    keepOne: !0,
    shieldDevice: !0,
    paperDisc: !0,
    paperEscalate: !0,
    elecConvert: 2,
    confTheme: !0,
    heatEntDiff: !1,
    resCap: 10,
    resDecay: 1,
    resSpendCap: 4,
    resUnitCap: 2,
    qLevels: !0,
    qSpont: !0,
    qExciteCap: 99,
    qHitExcite: !0,
    resPowMeasure: !0,
    dealMaterial: !1,
    baseShelf: 0,
    shelfDiscount: 0,
    shelfMode: `late`,
    shelfRound: 4,
    // 物性：はじめの場の温度、周の終わりに室温（5）へ戻る量、協力現象の耐久、状態を失ったときのダメージ
    solidStart: 5,
    solidRoom: 5,
    solidReturn: 3,
    solidReturnEach: !0,
    solidCoop: 1,
    solidBreakDmg: 0,
    // 状態を失ったときの罰：秩序相がこわれたら次の持ち主のターンまで耐久−2、導通が止まったら次の相手のターンまで力−1
    solidPenHp: 2,
    solidPenPow: 1,
    starterByField: fieldTable(`starter`),
    fieldShelf: fieldTable(`basics`),
    fieldBlack: fieldTable(`black`),
    seatJByField: fieldTable(`seatJ`),
  },
  RULES_VERSION = `9s-30`,
  JUNK_BY_FIELD = fieldTable(`junk`),
  NOT_RESEARCHABLE_IDS = [`N01`, `N02`, ...Array.from({ length: 12 }, (e, t) => `I${String(t + 1).padStart(2, `0`)}`)];
function isAttackerCard(e) {
  let t = getCard(e);
  return (
    Object.values(t.fx ?? {})
      .flatMap((e) => (Array.isArray(e) ? e : []))
      .filter((e) => Array.isArray(e))
      .some((e) => typeof e[0] == `string` && /^(dmg_|destroy_unit)/.test(e[0])) ||
    (t.type === `particle` && (t.power ?? 0) >= 4)
  );
}
function shuffled(e, t) {
  return (shuffleInPlace(e, t), t);
}
// 符号つきの数（+3、−3）
function signed(n) {
  return n < 0 ? `−${-n}` : `+${n}`;
}
function newTurnState() {
  return {
    waves: 0,
    resonateAll: !1,
    resHappened: !1,
    noent: !1,
    heads: !1,
    waveDisc: 0,
    lastPlayable: null,
    researched: !1,
    measured: !1,
    acted: [],
    cloud: {},
    ant: {},
    buys: 0,
  };
}
// ---- 有機の官能基（docs/organic-field-final.md） ----
// 官能基カード（研究で合わせたものも）なら、中身の官能基の一覧。そうでなければ null
// 高分子：1枚だけの単量体のカード（合成・鎖のカードではない）
function isMonomer(e) {
  return !!e?.fx?.poly && !e.parents && !e.polyIds;
}
function groupsOf(e) {
  let t = getCard(e)?.fx?.groups;
  return t?.length ? t : null;
}
// ---- 物性の派（冷やす派 cold／温める派 hot） ----
var FACTION_KEYS = [`market`, `mdeck`, `black`, `base`, `baseUnlimited`, `themes`, `shelf`, `shelfLater`, `shelfOpenAt`, `shelfOpenBuys`, `themeRest`, `themeMax`, `themeField`, `themePool`, `themeOrder`, `dealt`];
function factionOf(e) {
  let t = getCard(e).archetype;
  return t === `冷やす派` ? `cold` : t === `温める派` ? `hot` : null;
}
// 対のカード（大発見は、材料の対から探す）。対のないカードはそのまま
function pairCard(e) {
  let t = getCard(e);
  if (typeof t.pair == `string`) return t.pair;
  if (DISCOVERY_IDS.includes(e) && t.parents) {
    let [n, r] = t.parents.map(pairCard),
      i = discoveryOf(n, r);
    if (i) return i;
  }
  return e;
}
function factionSet(e, t) {
  let n = (e) => (Array.isArray(e) ? e.map((e) => (typeof e == `string` ? t(e) : e && typeof e == `object` ? n(e) : e)) : e && typeof e == `object` ? Object.fromEntries(Object.entries(e).map(([e, r]) => [e, typeof r == `string` && /^(a|b|d)$/.test(e) ? t(r) : n(r)])) : e),
    r = {};
  for (let i of FACTION_KEYS)
    e[i] !== void 0 && (r[i] = typeof e[i] == `string` ? t(e[i]) : n(JSON.parse(JSON.stringify(e[i]))));
  return (r.black && (r.black = [...r.black].sort()), r);
}
// 派を決める：希望 [席0, 席1]（cold／hot／null）。かぶったら、くじで決める
function solidFactions(e, t) {
  let [n, r] = t ?? [null, null];
  return (
    n && r && n !== r
      ? [n, r]
      : n && !r
        ? [n, n === `cold` ? `hot` : `cold`]
        : r && !n
          ? [r === `cold` ? `hot` : `cold`, r]
          : randomInt(e, 2)
            ? [`cold`, `hot`]
            : [`hot`, `cold`]
  );
}
var Game = class r {
    s;
    deciders;
    onEvent = () => {};
    stepHook = null;
    async step(e) {
      let t = this.s.log[this.s.log.length - 1];
      this.stepHook && t && (await this.stepHook(t, e));
    }
    constructor(e, t) {
      ((this.s = e), (this.deciders = t));
    }
    static create(e, n, i, o = {}) {
      let c = seedToState(n),
        l = { ...DEFAULT_PARAMS, ...o },
        u = [],
        f = null;
      if (l.fieldsFixed?.length) f = [...l.fieldsFixed];
      else if (l.fieldsPerGame && l.fieldsPerGame < CARD_FIELD_IDS.length) {
        let p = fieldsForPlayers(e.length, CARD_FIELD_IDS);
        (shuffleInPlace(c, p), (f = p.slice(0, l.fieldsPerGame)));
      }
      // 物性の2人対戦：冷やす派と温める派。市場などは冷やす派の分で作り、温める派の分は対のカードに置きかえて作る
      let FAC = f?.length === 1 && f[0] === `solid` && e.length === 2 && l.fieldRules !== !1 && l.factions !== !1;
      let facs = FAC ? solidFactions(c, l.factions) : null;
      let p = activeCardIds().filter(
          (e) =>
            !e.startsWith(`N`) &&
            (!e.startsWith(`S`) || MARKET_S_IDS.has(e)) &&
            getCard(e).field !== `neutral` &&
            getCard(e).type !== `junk` &&
            (!f || f.includes(getCard(e).field)) &&
            (!FAC || factionOf(e) !== `hot`),
        ),
        h = p;
      if (l.subset && f && f.length === 1 && p.length > l.subset) {
        let e = [...p];
        (shuffleInPlace(c, e), (h = e.slice(0, l.subset)));
      }
      for (let e of COMMON_PARTICLE_IDS) p.includes(e) && !h.includes(e) && (h = [...h, e]);
      let g = h.filter((e) => getCard(e).type === `law`);
      l.lawEvery && (h = h.filter((e) => getCard(e).type !== `law`));
      for (let e of h) u.push(e, e);
      if ((shuffleInPlace(c, u), l.marketMode === `lateAttack`)) {
        let e = u.filter((e) => isAttackerCard(e)),
          t = u.filter((e) => !isAttackerCard(e)),
          n = t.splice(0, Math.floor(t.length / 2));
        ((u.length = 0), u.push(...shuffled(c, [...e, ...n]), ...t));
      }
      let v = e.map((e, t) => {
          let n = (f?.length === 1 ? l.starterByField?.[f[0]] : void 0) ?? l.starter,
            r = l.decks?.[t],
            i = r?.length
              ? [...r]
              : f?.length === 1
                ? starterDeck(f[0])
                : n
                  ? [...[, , , , , ,].fill(`N01`), n, `N02`]
                  : [...Array(7).fill(`N01`), `N02`],
            a = [];
          if (l.openBatteries !== !1)
            for (let e = 0; e < 4; e++) {
              let e = i.indexOf(`N01`);
              if (e < 0) break;
              a.push(i.splice(e, 1)[0]);
            }
          return (
            facs && (i = i.map((e) => (factionOf(e) && factionOf(e) !== facs[t] ? pairCard(e) : e))),
            shuffleInPlace(c, i),
            {
              ...(facs ? { fac: facs[t] } : {}),
              idx: t,
              name: e,
              dp: 0,
              J: 0,
              nextJ: 0,
              carryCap: 0,
              deck: i,
              hand: a,
              discard: [],
              played: [],
              field: [],
              resLast: !1,
              wavesLast: 0,
              ncUsed: !1,
              quarkDone: !1,
              researchCount: 0,
              researchDp: 0,
              turns: 0,
              bought: [],
              discovered: [],
            }
          );
        }),
        y = randomInt(c, e.length),
        b = e.map((t, n) => (y + n) % e.length);
      l.startOrder &&
        l.startOrder.length === e.length &&
        new Set(l.startOrder).size === e.length &&
        l.startOrder.every((t) => t >= 0 && t < e.length) &&
        (b = [...l.startOrder]);
      let x =
        l.seatJ ??
        (e.length === 2 && f?.length === 1 ? l.seatJByField?.[f[0]] : void 0) ??
        SEAT_START_J[e.length] ??
        [];
      b.forEach((e, t) => {
        v[e].nextJ = x[t] ?? 0;
      });
      let S = {
        seed: n,
        rng: c,
        params: l,
        players: v,
        order: b,
        curPos: 0,
        round: 0,
        market: [],
        mdeck: u,
        law: null,
        lawOwner: null,
        fields: f ?? [...CARD_FIELD_IDS],
        seen: [],
        uidNext: 1,
        turn: newTurnState(),
        finished: !1,
        winner: null,
        log: [],
      };
      f?.length === 1 && f[0] === `solid` && l.fieldRules !== !1 && (S.temp = l.solidStart);
      b.forEach((e, t) => {
        x[t] &&
          S.log.push({ round: 0, player: e, text: `後の番なので、最初のターンに+${x[t]}J`, kind: `info` });
      });
      (S.grpSlot = !!f?.includes(`org`) || !f);
      f?.includes(`poly`) && (S.polySlot = !0);
      for (let e = 0; e < (l.marketSize ?? 6); e++) S.market.push(r.drawMarket(S));
      S.market = S.market.filter(Boolean);
      l.baseShelf && (S.base = COMMON_PARTICLE_IDS.flatMap((e) => Array(l.baseShelf).fill(e)));
      let C = f?.length === 1 ? l.fieldShelf?.[f[0]] : void 0;
      if ((C?.length && ((S.base = [...C]), (S.baseUnlimited = !0)), l.blackMarket && f?.length === 1)) {
        let e = new Set(S.base ?? []);
        S.black = p.filter((t) => ![`law`, `paper`, `junk`].includes(getCard(t).type) && !e.has(t)).sort();
        l.fieldBlack?.[f[0]] && S.black.push(l.fieldBlack[f[0]]);
      }
      if (l.lawEvery && g.length) {
        ((S.lawPool = g), (S.law = g[randomInt(c, g.length)]), (S.lawOwner = null));
        let e = g.filter((e) => e !== S.law);
        ((S.lawNext = e.length ? e[randomInt(c, e.length)] : S.law), (S.lawAt = l.lawEvery));
      }
      // 無機：研究テーマは3つ。2つはイオン3つの液（下で足す）、1つは実験・器具・エネルギー源の大合成
      let inorgOnly = f?.length === 1 && f[0] === `inorg`,
        ee = inorgOnly ? 1 : (l.themeCount ?? 3);
      if (ee > 0) {
        let n = (f?.length === 1 ? l.starterByField?.[f[0]] : void 0) ?? l.starter,
          r = new Set([
            ...h,
            ...(l.baseShelf ? COMMON_PARTICLE_IDS : []),
            `N01`,
            `N02`,
            ...(n ? [n] : []),
            `N03`,
            `N09`,
            `N10`,
          ]);
        [...SUPPLY_IDS, ...(l.baseShelf ? COMMON_PARTICLE_IDS : []), ...(n ? [n] : [])];
        let i = new Set([...r, ...p.filter((e) => getCard(e).type !== `law`)]),
          o = new Set(activeCardIds()),
          u = (e) => {
            // 無機の有名な液は、研究ではなくビーカーで作る（研究テーマは別に足す）
            if (getCard(e).ionLiq) return !1;
            let [t, n] = getCard(e).parents;
            return (
              o.has(t) &&
              o.has(n) &&
              getCard(t).type === getCard(n).type &&
              getCard(t).field !== `neutral` &&
              getCard(n).field !== `neutral`
            );
          },
          m = DISCOVERY_IDS.filter((e) => u(e) && getCard(e).parents.some((e) => (l.themeGuest ? r : i).has(e)));
        shuffleInPlace(c, m);
        let g = m.filter((e) => getCard(e).parents.every((e) => (l.themeGuest ? r : i).has(e))),
          y = m.filter((e) => !g.includes(e)),
          b = [],
          x = new Set(),
          C = (e, t) => {
            for (let n of e) {
              if (b.length >= t) break;
              let [e, r] = getCard(n).parents;
              x.has(e) || x.has(r) || (b.push(n), x.add(e), x.add(r));
            }
          },
          w = l.shelfMode ?? `all`,
          te = (e, t) => C(e, t),
          ne = (e) => getCard(e).parents.reduce((e, t) => e + (getCard(t).cost ?? 0), 0);
        if (ee === 3 && !l.themeGuest && g.length >= 3) {
          let e = [...g].sort((e, t) => ne(e) - ne(t)),
            t = Math.ceil(e.length / 3);
          for (let n of [e.slice(0, t), e.slice(t, 2 * t), e.slice(2 * t)]) {
            let e = b.length;
            (C(shuffled(c, n), e + 1), b.length === e && te(shuffled(c, n), e + 1));
          }
          b.sort((e, t) => ne(e) - ne(t));
        }
        if (
          (w === `none` || !l.themeGuest
            ? (C(g, ee), te(g, ee), C(y, ee))
            : (C(g, ee - 1), C(y, ee), C(g, ee)),
          (S.themes = b.map((e) => {
            let [t, n] = getCard(e).parents;
            return { d: e, a: t, b: n, by: null };
          })),
          l.themeAdd &&
            ((S.themeRest = g.filter((e) => !b.includes(e))),
            (S.themeField = [...i]),
            (S.themeMax = Math.min(l.themeAdd, S.themes.length + (e.length === 2 ? 2 : 1)))),
          l.confTheme &&
            !S.themeRest &&
            ((S.themeRest = g.filter((e) => !b.includes(e))), (S.themeField = [...i])),
          !l.themeGuest)
        ) {
          for (let e of S.themes)
            for (let t of [e.a, e.b])
              if (!r.has(t) && i.has(t)) {
                for (let e = 0; e < 2; e++) S.mdeck.splice(randomInt(c, S.mdeck.length + 1), 0, t);
                r.add(t);
              }
        }
        if (l.dealMaterial && S.themes.length) {
          let e = (e, t) =>
              [e, t]
                .filter((e) => ![`N01`, `N02`].includes(e) && (getCard(e).cost ?? 0) <= 3)
                .sort((e, t) => (getCard(e).cost ?? 0) - (getCard(t).cost ?? 0)),
            t = S.themes.findIndex((t) => e(t.a, t.b).length > 0);
          if (t < 0) {
            let n = new Set(S.themes.slice(0, -1).flatMap((e) => [e.a, e.b])),
              a = (t) => {
                let [n, r] = getCard(t).parents;
                return !b.includes(t) && e(n, r).length > 0;
              },
              o = g.find((e) => {
                let [t, r] = getCard(e).parents;
                return a(e) && !n.has(t) && !n.has(r);
              });
            if (o) {
              let [e, n] = getCard(o).parents;
              ((S.themes[S.themes.length - 1] = { d: o, a: e, b: n, by: null }), (t = S.themes.length - 1));
              for (let t of [e, n])
                if (!r.has(t) && i.has(t)) {
                  for (let e = 0; e < 2; e++) S.mdeck.splice(randomInt(c, S.mdeck.length + 1), 0, t);
                  r.add(t);
                }
            }
          }
          if (t >= 0) {
            let r = S.themes[t],
              i = e(r.a, r.b)[0];
            S.dealt = i;
            for (let e of v) {
              let r = e.fac === `hot` ? pairCard(i) : i,
                t = n ? e.deck.indexOf(e.fac === `hot` ? pairCard(n) : n) : -1;
              t >= 0 ? (e.deck[t] = r) : e.deck.splice(randomInt(c, e.deck.length + 1), 0, r);
            }
            if (n && !h.includes(n) && S.themes.some((e) => e.a === n || e.b === n))
              for (let e = 0; e < 2; e++) S.mdeck.splice(randomInt(c, S.mdeck.length + 1), 0, n);
          }
        }
        ((S.shelf = []), (S.shelfLater = []));
        for (let t of S.themes)
          for (let n of [t.a, t.b]) {
            if (n === `N01` || n === `N02`) continue;
            let t = !r.has(n);
            if (w === `none`) continue;
            if (w === `guest`) {
              t && S.shelf.push(n);
              continue;
            }
            let i = w === `late` ? S.shelfLater : S.shelf;
            for (let t = 0; t < (l.shelfCopies || e.length); t++) i.push(n);
            t && i.push(n);
          }
      }
      inorgOnly && ee > 0 && r.inThemes(S, c, l, e.length);
      if (
        (S.themeRest &&
          (S.themePool = [...new Set([...h, ...S.mdeck, `N01`, `N02`, ...(S.dealt ? [S.dealt] : [])])]),
        l.confTheme && S.themes && S.themeRest)
      ) {
        let e = [...S.themeRest],
          t = new Set(S.themes.flatMap((e) => [e.a, e.b])),
          n = new Set(S.themePool ?? []),
          r = [];
        for (; e.length;) {
          let i = (e) => getCard(e).parents.every((e) => n.has(e)),
            a = (e) => getCard(e).parents.every((e) => !t.has(e)),
            o = e.findIndex((e) => i(e) && a(e));
          (o < 0 && (o = e.findIndex(i)), o < 0 && (o = e.findIndex(a)), o < 0 && (o = 0));
          let c = e.splice(o, 1)[0];
          r.push(c);
          for (let e of getCard(c).parents) t.add(e);
        }
        S.themeOrder = r;
      }
      facs && (S.fsets = { cold: factionSet(S, (e) => e), hot: factionSet(S, pairCard) }, (S.curFac = `cold`));
      let w = new r(S, i);
      for (let e of v) w.draw(e, Math.max(0, l.handSize - e.hand.length));
      return w;
    }
    // 有機：研究市場の1枚は、いつも官能基（grpSlot）。ほかの場所には官能基を出さない
    // 高分子：研究市場の1枚は、いつも単量体（polySlot。有機の官能基と同じ形）
    // 2026-12-25（ユーザーの決定）：どの分野でも、研究市場に毎回、粒子・装置・実験・エネルギー源が並ぶ。
    // 有機は官能基1枚＋4種類、高分子は単量体2枚＋装置・実験・エネルギー源。足りない種類から先に補充し、残りはどの種類でも
    // 無機の研究テーマ：有名な液を2つ足す。4周目からの棚に、材料のイオンを2枚ずつ（2つのテーマで使うイオンは4枚）
    static inThemes(S, c, l, np) {
      let L = shuffled(c, IN_LIQ.map((e) => e.id)).slice(0, 2);
      for (let d of L) {
        S.themes.push({ d, liq: !0, ions: IN_LIQ_BY_ID.get(d).ions.map((e) => IN_ION[e].id), by: null });
        for (let n of IN_LIQ_BY_ID.get(d).ions) for (let t = 0; t < (l.shelfCopies || np); t++) (l.shelfMode === `late` ? S.shelfLater : S.shelf).push(IN_ION[n].id);
      }
    }
    static marketNeeds(e) {
      let t = (t) => (e) => getCard(e).type === t,
        n = (e) => isMonomer(getCard(e)),
        i = (e) => !!groupsOf(e);
      return e.fields?.length === 1 && e.fields[0] === `inorg`
        ? [[(e) => !!getCard(e).fx?.ion, 2, !0], [t(`device`), 1], [t(`experiment`), 1], [t(`energy`), 1]]
        : e.fields?.length === 1 && e.fields[0] === `echem`
        ? [[(e) => !!getCard(e).fx?.metal, 2, !0], [t(`device`), 1], [t(`experiment`), 1], [t(`energy`), 1]]
        : e.fields?.length === 1 && e.fields[0] === `kin`
        ? [[(e) => !!getCard(e).fx?.kin, 2, !0], [t(`device`), 1], [t(`experiment`), 1], [t(`energy`), 1]]
        : // 糖質化学：物質2（ちがう種類）・実験2・器具1（エネルギー源のカードはない。lab-sugar2【2】）
          e.fields?.length === 1 && e.fields[0] === `sugar`
        ? [[(e) => !!getCard(e).fx?.sugar, 2, !0], [t(`experiment`), 2], [t(`device`), 1]]
        : e.polySlot
        ? [[n, 2], [t(`device`), 1], [t(`experiment`), 1], [t(`energy`), 1]]
        : e.grpSlot
          ? [[i, 1], [t(`particle`), 1], [t(`device`), 1], [(e) => t(`experiment`)(e) && !i(e), 1], [t(`energy`), 1]]
          : [[t(`particle`), 1], [t(`device`), 1], [t(`experiment`), 1], [t(`energy`), 1]];
    }
    static drawMarket(e) {
      let m = e.market.filter(Boolean);
      // 3つ目が真のとき：その枚数を「ちがう種類」で並べる（無機のイオン。2026-12-25 ユーザーの決定）
      for (let [t, n, d] of r.marketNeeds(e)) {
        let h = m.filter(t);
        if ((d ? new Set(h).size : h.length) < n) {
          let i = e.mdeck.findLastIndex((e) => t(e) && !(d && h.includes(e)));
          if (i >= 0) return e.mdeck.splice(i, 1)[0];
        }
      }
      return r.drawMarketRest(e);
    }
    static drawMarketRest(e) {
      if (!e.grpSlot && !e.polySlot) return r.drawMarketBase(e);
      let t = e.polySlot ? (e) => isMonomer(getCard(e)) : (e) => !!groupsOf(e);
      if (!e.market.some(t)) {
        let n = e.mdeck.findLastIndex(t);
        if (n >= 0) return e.mdeck.splice(n, 1)[0];
      }
      // 高分子は「少なくとも1枚」：ほかの場所にも単量体が出てよい
      if (e.polySlot) return r.drawMarketBase(e);
      let n = e.mdeck.filter(t);
      e.mdeck = e.mdeck.filter((e) => !t(e));
      let i = e.mdeck.length ? r.drawMarketBase(e) : null;
      return ((e.mdeck = [...n, ...e.mdeck]), i);
    }
    static drawMarketBase(e) {
      if (e.params.marketMode === `spread` && e.market.filter((e) => (getCard(e).cost ?? 0) <= 3).length < 2) {
        for (let t = e.mdeck.length - 1; t >= 0; t--)
          if ((getCard(e.mdeck[t]).cost ?? 0) <= 3) return e.mdeck.splice(t, 1)[0];
      }
      if (e.params.marketMode === `even`) {
        let t = (e) => (e <= 3 ? 0 : e <= 5 ? 1 : 2),
          n = Math.min(12, e.mdeck.length),
          r = e.mdeck.length - 1,
          i = -1 / 0;
        for (let a = 0; a < n; a++) {
          let n = e.mdeck.length - 1 - a,
            o = getCard(e.mdeck[n]),
            c = e.market.filter((e) => getCard(e).type === o.type).length,
            l = e.market.filter((e) => t(getCard(e).cost ?? 0) === t(o.cost ?? 0)).length,
            u = (c === 0 ? 2 : -c) + (l === 0 ? 1.5 : -0.5 * l) - 0.05 * a;
          u > i && ((i = u), (r = n));
        }
        return e.mdeck.splice(r, 1)[0];
      }
      if (e.params.marketMode === `balance`)
        for (let t = 0; t < e.mdeck.length; t++) {
          let t = e.mdeck[e.mdeck.length - 1];
          if (e.market.filter((e) => getCard(e).type === getCard(t).type).length < 2) return e.mdeck.pop();
          e.mdeck.unshift(e.mdeck.pop());
        }
      return e.mdeck.pop();
    }
    get cur() {
      return this.s.players[this.s.order[this.s.curPos]];
    }
    get t() {
      return this.s.turn;
    }
    p(e) {
      return this.s.players[e];
    }
    defType(e) {
      return getCard(e).type;
    }
    onFx = null;
    onTurnStart = null;
    fxSnap() {
      let e = new Map();
      for (let t of this.s.players)
        for (let n of t.field)
          e.set(n.uid, {
            pw: getCard(n.card).power === null ? 0 : this.power(n),
            dmg: n.dmg,
            hp: this.hp(n),
            card: n.card,
            owner: n.owner,
          });
      return {
        pl: this.s.players.map((e) => ({
          J: e.J,
          dp: e.dp,
          hand: e.hand.length,
          ent: e.discard.filter((e) => e === `ENT`).length,
        })),
        units: e,
      };
    }
    fxEmit(e, t, n, r, i, a = []) {
      if (!this.onFx) return;
      // 糖質化学：切った糖・分解した糖は「力−」「破壊」と出さず、「✂」「分解」の札にする（sugar.js の sgFxTake）
      this.sgFxTake?.(e, a);
      let o = this.fxSnap(),
        s = [...a];
      this.s.players.forEach((n, r) => {
        let i = e.pl[r],
          a = o.pl[r];
        (r === t &&
          (a.J !== i.J &&
            s.push({ player: r, text: `${a.J > i.J ? `+` : `−`}${Math.abs(a.J - i.J)}J`, good: a.J > i.J }),
          a.hand > i.hand && s.push({ player: r, text: `${a.hand - i.hand}枚引いた`, good: !0 })),
          a.dp > i.dp && s.push({ player: r, text: `+${a.dp - i.dp}点`, good: !0 }),
          a.ent > i.ent && s.push({ player: r, text: `エントロピー+${a.ent - i.ent}`, good: !1 }),
          a.ent < i.ent && r === t && s.push({ player: r, text: `エントロピー−${i.ent - a.ent}`, good: !0 }));
      });
      for (let [t, n] of e.units) {
        let e = o.units.get(t),
          r = { uid: t, card: n.card, player: n.owner };
        e
          ? (e.dmg > n.dmg && s.push({ ...r, text: `${e.dmg - n.dmg}ダメージ`, good: !1 }),
            e.pw !== n.pw &&
              s.push({
                ...r,
                text: `力${e.pw > n.pw ? `+` : `−`}${Math.abs(e.pw - n.pw)}`,
                good: e.pw > n.pw,
              }),
            e.hp !== n.hp &&
              s.push({
                ...r,
                text: `耐久${e.hp > n.hp ? `+` : `−`}${Math.abs(e.hp - n.hp)}`,
                good: e.hp > n.hp,
              }))
          : s.push({ ...r, text: `破壊`, good: !1 });
      }
      s.length && this.onFx({ player: t, src: n, tag: r, srcUid: i, items: s });
    }
    curUnitUid = null;
    repelKill = !1;
    fxAbort = !1;
    lastDiscarded = null;
    async runFx(e, t, n, r, i) {
      if (!t?.length) return;
      this.curUnitUid = i;
      let a = this.onFx ? this.fxSnap() : null,
        o = this.s.log.length;
      this.fxAbort = !1;
      for (let r of t) {
        if (this.fxAbort) break;
        await this.act(e, r, n);
      }
      if (((this.fxAbort = !1), a)) {
        let t = this.s.log
          .slice(o)
          .filter((e) => e.kind === `coin`)
          .map((t) => ({ player: e.idx, text: t.text, good: t.text.includes(`表`) }));
        this.fxEmit(a, e.idx, n.id, r, i, t);
      }
    }
    stat = null;
    chk(e, t, n, r, i) {
      this.log(e.idx, `${n ? `✓ 発動` : `✗ 不発`}　${t.name}：${n ? r : i}`, n ? `fire` : `miss`);
    }
    st(e) {
      this.stat && (this.stat[e] = (this.stat[e] ?? 0) + 1);
    }
    fieldCap() {
      return this.fieldRule() === `mag`
        ? (this.s.params.magFieldMax ?? this.s.params.fieldMax)
        : this.s.params.fieldMax;
    }
    repelled(e) {
      if (!e.pole) return !1;
      let t = this.p(e.owner).field,
        n = t.indexOf(e);
      return [t[n - 1], t[n + 1]].some((t) => t && t.pole && t.pole === e.pole);
    }
    inPoleChain(e) {
      if (!e.pole || this.s.params.poleChain === !1) return !1;
      let t = this.p(e.owner).field,
        n = t.indexOf(e),
        r = n,
        i = n;
      for (; r > 0 && t[r - 1].pole;) r--;
      for (; i < t.length - 1 && t[i + 1].pole;) i++;
      return i - r + 1 >= 3;
    }
    fieldRule() {
      return this.s.params.fieldRules === !1 ? null : this.s.fields?.length === 1 ? this.s.fields[0] : null;
    }
    lawMod() {
      return this.s.law ? getCard(this.s.law).fx.lawMod : void 0;
    }
    lawKey() {
      return this.s.law ? (getCard(this.s.law).fx.law ?? null) : null;
    }
    log(e, t, n) {
      let r = { round: this.s.round, player: e, text: t, kind: n };
      (this.s.log.push(r), this.onEvent(r));
    }
    coin() {
      if (this.t.heads) return ((this.lastFlips = []), !0);
      let e = this.lawKey() === `coin23` ? 2 / 3 : (this.t.coinP ?? 0.5),
        t = nextRandom(this.s.rng) < e;
      this.lastFlips = [t];
      let n = this.cur,
        r = this.t;
      return (
        !t &&
          n &&
          this.hasFlagP(n, `coin_reroll`) &&
          (r.reroll ?? 0) < 1 &&
          ((r.reroll = (r.reroll ?? 0) + 1),
          (t = nextRandom(this.s.rng) < e),
          this.lastFlips.push(t),
          this.log(n.idx, `量子誤り訂正：裏だったので投げ直した → ${t ? `表` : `裏`}`, `coin`)),
        t
      );
    }
    lastFlips = [];
    coinText(e) {
      return `コイン：${this.lastFlips.length ? (e ? `表` : `裏`) : `表（必ず表）`}`;
    }
    draw(e, t) {
      for (let n = 0; n < t; n++) {
        if (!e.deck.length && !this.refill(e)) return;
        e.hand.push(e.deck.pop());
      }
    }
    refill(e) {
      if (!e.discard.length) return !1;
      let t = e.discard;
      return (
        (e.discard = []),
        shuffleInPlace(this.s.rng, t),
        (e.deck = [...t, ...e.deck]),
        (e.refills = (e.refills ?? 0) + 1),
        e.refills === 1 && this.s.params.openBatteries !== !1 && shuffleInPlace(this.s.rng, e.deck),
        !0
      );
    }
    opponents(e) {
      return this.s.players.filter((t) => t !== e && !t.surrendered);
    }
    leaderFirst(e) {
      return this.opponents(e).sort((e, t) => t.dp - e.dp || e.idx - t.idx);
    }
    leftOf(e) {
      let t = this.s.players.length;
      for (let n = 1; n < t; n++) {
        let r = this.s.players[(e.idx + n) % t];
        if (!r.surrendered) return r;
      }
      return this.s.players[(e.idx + 1) % t];
    }
    eraLaw() {
      let e = this.s,
        t = e.params.lawEvery;
      if (!t || !e.lawPool?.length || e.lawAt === void 0 || e.round < e.lawAt || !e.lawNext) return;
      ((e.law = e.lawNext), (e.lawOwner = null));
      let n = e.lawPool.filter((t) => t !== e.law);
      ((e.lawNext = n.length ? n[randomInt(e.rng, n.length)] : e.law),
        (e.lawAt = e.round + t),
        this.log(this.cur.idx, `時代が変わった：法則「${getCard(e.law).name}」が全員に効く`, `law`));
    }
    rightOf(e) {
      let t = this.s.players.length;
      for (let n = 1; n < t; n++) {
        let r = this.s.players[(e.idx + t - n) % t];
        if (!r.surrendered) return r;
      }
      return this.s.players[(e.idx + t - 1) % t];
    }
    researchAvailable() {
      return !this.t.researched || (this.t.extraRes ?? 0) > 0;
    }
    themesOpen() {
      return this.s.round >= (this.s.params.themeFrom ?? 0);
    }
    researchCostFor(e, t) {
      if (this.t?.researched) return 2;
      let n = this.s.params.themeResearchCost,
        r = (this.lawMod()?.research ?? 0) - (this.s.turn?.resDisc ?? 0);
      return n !== void 0 && this.themesOpen() && this.s.themes?.some((n) => pairKey(n.a, n.b) === pairKey(e, t))
        ? Math.max(0, n + r)
        : Math.max(+!this.s.turn?.resDisc, this.s.params.researchCost + r);
    }
    normalResearchCost() {
      if (this.t?.researched) return 2;
      let e = (this.lawMod()?.research ?? 0) - (this.s.turn?.resDisc ?? 0);
      return Math.max(+!this.s.turn?.resDisc, this.s.params.researchCost + e);
    }
    minResearchCost() {
      if (this.t?.researched) return 2;
      let e = this.s.params.themeResearchCost,
        t = (this.lawMod()?.research ?? 0) - (this.s.turn?.resDisc ?? 0),
        n = e !== void 0 && this.themesOpen() && this.s.themes?.length ? Math.max(0, e + t) : 1 / 0;
      return Math.min(this.normalResearchCost(), n);
    }
    hasFlagP(e, t) {
      return e.field.some((e) => !e.inOffT && hasFlag(getCard(e.card), t));
    }
    debuffBlockReason(e) {
      let t = getCard(e.card);
      if (this.lawKey() === `inertia` && t.type === `particle`)
        return `法則「${getCard(this.s.law).name}」で粒子の力は下がらない`;
      if (hasFlag(t, `inertia`)) return `${t.name}は【慣性】で力が下がらない`;
      let n = this.p(e.owner).field.find((e) => hasFlag(getCard(e.card), `gyro`));
      return n ? `${this.uName(n)}があるので力が下がらない` : null;
    }
    debuffImmune(e) {
      let t = getCard(e.card);
      return (
        (this.lawKey() === `inertia` && t.type === `particle`) ||
        hasFlag(t, `inertia`) ||
        this.hasFlagP(this.p(e.owner), `gyro`)
      );
    }
    power(e) {
      let t = getCard(e.card);
      if (t.power === null) return 0;
      let n = e.accel,
        r =
          (e.kn ? this.knPow(e) : e.ec ? this.ecPow(e) : e.chain ? polyStatOf(e.chain, `power`) : t.power) +
          this.polyExtra(e, `power`) +
          n +
          e.temp +
          (e.cboost ?? 0) +
          (e.penPow ?? 0) +
          this.grpPow(e) +
          (e.lv ?? 0) +
          +(this.lawKey() === `correspond` && (e.lv ?? 0) >= 4),
        i = this.p(e.owner);
      (t.base.includes(`E05`) && i.field.some((t) => t !== e && getCard(t.card).base.includes(`E06`)) && (r += 2),
        t.base.includes(`E09`) &&
          i.field.some(
            (e) =>
              getCard(e.card).type === `device` &&
              (getCard(e.card).field.includes(`elec`) || getCard(e.card).field.includes(`mag`)),
          ) &&
          (r += 1),
        t.base.includes(`M14`) && this.lawKey() === `reaction` && (r += 2),
        t.base.includes(`W09`) &&
          i.field.some((t) => t !== e && getCard(t.card).base.some((e) => e === `W08` || e === `W28`)) &&
          (r += 3),
        this.lawKey() === `idealgas` && t.base.some((e) => [`H05`, `H06`, `H07`].includes(e)) && (r += 1),
        hasFlag(t, `power_if_charge5`) && (i.charge ?? 0) >= 5 && (r += 2),
        e.pole &&
          this.attracted(e) &&
          (r += (this.lawKey() === `biot` ? 2 : 1) + +!!hasFlag(t, `neodymium`) + +!!this.inPoleChain(e)));
      let a = this.lawMod()?.power;
      return (
        !a ||
          (a.type && t.type !== a.type) ||
          (a.field && !t.field.includes(a.field)) ||
          (a.flag && !hasFlag(t, a.flag)) ||
          (r += a.n),
        e.pr && (r += e.pr * (hasFlag(t, `sail`) ? 2 : 1)),
        (e.ord || e.cond) && (r += this.phasePow(e)),
        t.type === `particle` && this.s.temp !== void 0 && (r += i.field.filter((e) => hasFlag(getCard(e.card), `team_pow1`)).length),
        this.debuffImmune(e) || (r -= e.debuff),
        // 電気化学：つないでいない電池の力は0（画面の灰色の力は ecGray）
        e.ec && this.ecPowOff(e) ? 0 : Math.max(0, r)
      );
    }
    magPow(e) {
      let t = getCard(e.card);
      return t.power === null || !e.pole || !this.attracted(e)
        ? 0
        : (this.lawKey() === `biot` ? 2 : 1) + +!!hasFlag(t, `neodymium`) + +!!this.inPoleChain(e);
    }
    magHp(e) {
      return !e.pole || !this.repelled(e) ? 0 : 1 + +!!hasFlag(getCard(e.card), `repel_hp`) + +!!this.inPoleChain(e);
    }
    hp(e) {
      let t = getCard(e.card),
        n = (e.kn ? this.knHp(e) : e.ec ? this.ecHp(e) : e.chain ? polyStatOf(e.chain, `hp`) : (t.hp ?? 1)) + this.polyExtra(e, `hp`) + this.sgExtraHp(e) + (e.shield ?? 0) + (e.penHp ?? 0) + this.grpHp(e) + (e.bk || e.inHp ? this.inHpExtra(e) : 0);
      if (
        (e.sp && this.lawKey() === `wavefn` && (n += 2),
        t.base.includes(`E06`) &&
          this.p(e.owner).field.some((t) => t !== e && getCard(t.card).base.includes(`E05`)) &&
          (n += 2),
        e.pole && this.repelled(e) && (n += 1 + +!!hasFlag(t, `repel_hp`) + +!!this.inPoleChain(e)),
        t.type === `particle`)
      ) {
        let t = this.p(e.owner).field,
          r = t.indexOf(e);
        for (let e of [t[r - 1], t[r + 1]]) e && hasFlag(getCard(e.card), `float`) && (n += 1);
      }
      this.s.temp !== void 0 && (n += this.phaseHp(e));
      let r = this.lawMod()?.hp;
      return (
        !r ||
          (r.type && t.type !== r.type) ||
          (r.base && !t.base.some((e) => r.base.includes(e))) ||
          (n += r.n),
        n
      );
    }
    lawAttackBonus(e) {
      let t = this.lawKey(),
        n = getCard(e.card);
      return n.power === null
        ? 0
        : (t === `coulomb` && hasFlag(n, `charged`) ? 1 : 0) +
            +(t === `gravity` && this.hp(e) >= 4) +
            (this.lawMod()?.dmg ?? 0);
    }
    unitValue(e) {
      let t = getCard(e.card);
      return (
        this.power(e) +
        this.hp(e) * 0.4 +
        (t.type === `device` ? 3 : 0) +
        (t.fx.turn?.length ?? 0) * 1.5 +
        (this.s.temp === void 0 ? 0 : this.phaseUnitValue(e, t))
      );
    }
    chargeCap(e) {
      return Math.min(20, 10 + (e.chargeCapAdd ?? 0) + (this.lawKey() === `gauss` ? 5 : 0));
    }
    addCharge(e, t) {
      if (t <= 0) return;
      let n = e.charge ?? 0;
      ((e.charge = Math.min(this.chargeCap(e), n + t)),
        e.charge > n &&
          this.log(e.idx, `電荷+${e.charge - n}（${e.charge}／${this.chargeCap(e)}）`, `charge`));
    }
    loseCharge(e, t, n) {
      if (this.lawKey() === `conserve` || this.hasFlagP(e, `charge_guard`)) {
        this.log(n.idx, `${e.name}の電荷は減らなかった（守られている）`, `miss`);
        return;
      }
      let r = e.charge ?? 0;
      ((e.charge = Math.max(0, r - t)),
        r > e.charge && this.log(n.idx, `${e.name}の電荷−${r - e.charge}（${e.charge}）`, `attack`));
    }
    circuits(e) {
      return e.field.filter((e) => hasFlag(getCard(e.card), `circuit`)).length;
    }
    async dischargeHit(e, t) {
      let n = this.p(e.owner);
      this.hasFlagP(n, `lightning_rod`)
        ? this.log(n.idx, `避雷針が放電を地面に逃がした`, `cancel`)
        : await this.damage(e, t - +!!this.hasFlagP(n, `ground`));
    }
    gainJunk(e, t, n) {
      if (!(e === this.cur && this.t.noent)) for (let r = 0; r < n; r++) e.discard.push(t);
    }
    gainEnt(e, t, n = !1) {
      if (!(n && this.hasFlagP(e, `no_ent_from_opp`)) && !(e === this.cur && this.t.noent))
        for (let n = 0; n < t; n++) e.discard.push(`ENT`);
    }
    entCount(e) {
      return [...e.deck, ...e.hand, ...e.discard, ...e.played].filter((e) => e === `ENT`).length;
    }
    findUnit(e) {
      for (let t of this.s.players) for (let n of t.field) if (n.uid === e) return n;
      return null;
    }
    async destroy(e) {
      let t = this.p(e.owner),
        n = t.field.indexOf(e);
      if (n < 0) return;
      if (this.cur !== t && !this.natural) {
        let n = this.s.params,
          r = this.t,
          i = this.fieldRule() === `atom` ? 99 : (n.destroyCap ?? 99),
          a = (e.bk && !(this.inIsSol(e) || e.inWasSol)) || this.sgNoPoint(e) ? 0 : Math.max(0, Math.min(n.destroyDp ?? 1, i - (r.dPts ?? 0)));
        ((r.dPts = (r.dPts ?? 0) + a),
          (this.cur.dp += a),
          (this.cur.destroyDp = (this.cur.destroyDp ?? 0) + a),
          n.lostJ && (t.nextJ += n.lostJ),
          this.log(this.cur.idx, `${this.uName(e)}を破壊した${a ? `（+${a}点）` : ``}`, `destroy`));
      } else this.log(t.idx, `${this.uName(e)}が壊れた`, `destroy`);
      (t.field.splice(n, 1),
        this.toDiscard(t, this.leaveId(e)),
        isDecayCard(getCard(e.card)) && (await this.decayUnit(t, e, `destroyed`)));
      let r = getCard(e.card).fx.death;
      if (r?.length) {
        if (t === this.cur) await this.runFx(t, r, getCard(e.card), `破壊されたとき`, null);
        else {
          let n = t.J;
          await this.runFx(t, r, getCard(e.card), `破壊されたとき`, null);
          let i = t.J - n;
          ((t.J = n),
            i > 0 &&
              ((t.nextJ += i),
              this.log(t.idx, `${this.uName(e)}が破壊されたので、次のターンに+${i}J`, `info`)));
        }
      }
      getCard(e.card).type === `particle` && (await this.chainReact(t));
      for (let e of this.s.players)
        this.hasFlagP(e, `cloud_all`)
          ? this.draw(e, 1)
          : this.hasFlagP(e, `cloud`) &&
            (this.t.cloud[e.idx] ?? 0) < 2 &&
            ((this.t.cloud[e.idx] = (this.t.cloud[e.idx] ?? 0) + 1), this.draw(e, 1));
      this.s.temp !== void 0 && (await this.phaseCheck());
    }
    async damage(e, t, n = !1, r = null) {
      let i = this.p(e.owner);
      // 無機：水溶液になっていないビーカー（イオンだけ・同じ符号だけ・沈殿だけ）は、ダメージを受けない（2026-12-25 lab-inorg-fix【1】）
      if (hasFlag(getCard(e.card), `in_lone`)) return;
      // 電気化学：1枚だけの金属は壊れない（ダメージを受けない）
      if (e.ec?.one) return;
      e.ec && (t -= this.ecDmgRed(e, n));
      // 糖質化学：トレハロース・凍結乾燥
      this.sgOn() && t > 0 && (t -= this.sgDmgRed(e));
      if ((e.shieldT ?? 0) > 0 || ((i.shieldT ?? 0) > 0 && getCard(e.card).type !== `law`)) {
        this.log(i.idx, `${this.uName(e)}はダメージを受けない（守られている）`, `info`);
        return;
      }
      e.ord && getCard(e.card).fx.crit?.red && (t -= getCard(e.card).fx.crit.red);
      t -= this.grpRed(e, r);
      (n && this.hasFlagP(i, `protect_exp`)) ||
        (n && i !== this.cur && hasFlag(getCard(e.card), `sub_exp`)
          ? this.log(i.idx, `${this.uName(e)}は相手の実験からダメージを受けない`, `info`)
          : n && e.sp && i !== this.cur && this.hasFlagP(i, `qcrypt`)
            ? this.log(i.idx, `量子暗号：${this.uName(e)}は実験からダメージを受けない`, `info`)
            : (hasFlag(getCard(e.card), `dmg_reduce`) && --t,
              n && i !== this.cur && this.polyHas(e, `poly_pvc`) && --t,
              (e.polyRedT ?? 0) > 0 && --t,
              (e.knRedT ?? 0) > 0 && --t,
              e.cf && --t,
              n && this.lawKey() === `entangle` && this.polyLen(e) >= 5 && --t,
              this.polyIds(e) && this.hasFlagP(i, `poly_imide`) && --t,
              this.s.temp !== void 0 && !this.breaking && this.coilGuard(i) && --t,
              r && this.hasFlagP(i, `gyro`) && --t,
              r && getCard(e.card).type === `particle` && this.hasFlagP(i, `ground`) && --t,
              getCard(e.card).type === `device` && this.hasFlagP(i, `qec`) && --t,
              getCard(e.card).type === `device` && this.hasFlagP(i, `in_plate`) && --t,
              r && (t += this.lawMod()?.dmg ?? 0),
              t <= 0 ||
                ((e.dmg += t),
                e.dmg >= this.hp(e)
                  ? await this.destroy(e)
                  : r &&
                    this.s.params.qHitExcite &&
                    e.lv !== void 0 &&
                    this.exciteBy(e, 1) &&
                    this.log(i.idx, `${this.uName(e)}：ぶつかって励起した（準位${e.lv}）`, `info`))));
    }
    async pick(e, t, n, r) {
      let i = this.opponents(e)
        .flatMap((e) => e.field)
        .filter(r)
        .filter((e) => !hasFlag(getCard(e.card), `untargetable`) && !e.ec?.one)
        .filter((e) => !(e.ord && this.phaseHidden(e)));
      return i.length ? this.deciders[e.idx].chooseTarget(this, e.idx, i, t, n) : null;
    }
    trashFromHand(e) {
      let t = this.cur,
        n = this.t;
      if (!this.s.params.trashBuy || n.trashed || t.J < 2 || !t.hand[e] || getCard(t.hand[e]).type !== `junk`)
        return !1;
      ((t.J -= 2), (n.trashed = !0));
      let r = t.hand.splice(e, 1)[0];
      return (this.log(t.idx, `2Jで${getCard(r).name}をデッキから取り除いた`, `info`), !0);
    }
    canHasten() {
      let e = this.cur,
        t = this.t;
      return (
        this.fieldRule() === `rel` &&
        !t.hastened &&
        e.J >= this.hastenCost(e) &&
        !!e.pend?.length &&
        !this.s.finished
      );
    }
    hastenCost(e) {
      return this.lawKey() === `equiv` &&
        e.field.some((e) => getCard(e.card).base.some((e) => [`R08`, `R09`, `R12`].includes(e)))
        ? 0
        : 1;
    }
    pendFired(e) {
      this.hasFlagP(e, `lightclock`) && this.draw(e, 1);
      let t = e.field.filter((e) => hasFlag(getCard(e.card), `pulsar`)).length;
      t &&
        (e === this.cur ? (e.J += t) : (e.nextJ += t),
        this.log(e.idx, `パルサー：予約が起きたので+${t}J`, `info`));
    }
    async hasten() {
      if (!this.canHasten()) return !1;
      let e = this.cur,
        t = e.pend,
        n = 0,
        r = this.deciders[e.idx];
      if (t.length > 1 && r.chooseOption) {
        let i = (e) => {
            let t = /【予約\d*】([^【]*)/.exec(getCard(e.src).text);
            return t ? t[1].trim().replace(/。$/, ``) : ``;
          },
          a = t.map((e) => `${getCard(e.src).name}：${i(e)}（あと${e.left}ターン）`);
        n = Math.max(
          0,
          Math.min(
            t.length - 1,
            await r.chooseOption(
              this,
              e.idx,
              a,
              `hasten`,
              t.map((e) => e.src),
            ),
          ),
        );
      }
      let i = this.hastenCost(e);
      ((e.J -= i), (this.t.hastened = !0));
      let a = t[n];
      return (
        --a.left,
        a.left > 0
          ? (this.log(
              e.idx,
              `${i}Jで${getCard(a.src).name}の【予約】を早めた（相対論のルール）：あと${a.left}ターン`,
              `info`,
            ),
            !0)
          : (t.splice(n, 1),
            this.log(
              e.idx,
              `${i}Jで${getCard(a.src).name}の【予約】を早めて、今すぐ起こした（相対論のルール）`,
              `info`,
            ),
            await this.runFx(e, a.acts, getCard(a.src), `【予約】`, null),
            this.pendFired(e),
            !0)
      );
    }
    refreshMarket() {
      let e = this.cur,
        t = this.t;
      if (!this.s.params.marketRefresh || t.refreshed || e.J < 1 || !this.s.mdeck.length) return !1;
      (--e.J, (t.refreshed = !0));
      let n = this.s.market.splice(0);
      this.s.mdeck.unshift(...n);
      for (let e = 0; e < (this.s.params.marketSize ?? 6) && this.s.mdeck.length; e++)
        this.s.market.push(r.drawMarket(this.s));
      this.s.market = this.s.market.filter(Boolean);
      return (this.log(e.idx, `1Jで市場を入れかえた`, `info`), !0);
    }
    toDiscard(e, ...t) {
      for (let n of t) n.startsWith(`B:`) || hasFlag(getCard(n), `vanish`) || e.discard.push(n);
    }
    async pickMine(e, t, n, r) {
      return r.length
        ? r.length === 1
          ? r[0]
          : ((await this.deciders[e.idx].chooseTarget(this, e.idx, r, t, n)) ?? r[0])
        : null;
    }
    curSrc = null;
    curActKey = null;
    async act(e, t, n) {
      this.actCard = n;
      (await this.actInner(e, t, n), this.s.temp !== void 0 && (await this.phaseCheck()));
    }
    async actInner(e, t, n) {
      this.curSrc = n.id;
      let r = t[0];
      this.curActKey = r;
      let i = typeof t[1] == `number` ? t[1] : 1,
        a = this.t,
        o = this.lawKey();
      switch (r) {
        case `J`:
          e.J += i + (a.resonateAll && isWaveCard(n) && n.type === `energy` ? 1 : 0);
          break;
        case `draw`:
          this.draw(e, i);
          break;
        case `scry`: {
          !e.deck.length && e.discard.length && this.refill(e);
          let t = e.deck[e.deck.length - 1];
          t &&
            (await this.deciders[e.idx].scryDiscard?.(this, e.idx, t)) &&
            (e.discard.push(e.deck.pop()),
            this.log(e.idx, `観察：山札の上の「${getCard(t).name}」を捨て札にした`, `play`));
          break;
        }
        case `res_disc`:
          this.t.resDisc = (this.t.resDisc ?? 0) + i;
          break;
        case `dp`:
          e.dp += i;
          break;
        case `poly_cut`:
          await this.polyCutFx(e, t[2] ?? `any`);
          break;
        case `poly_addlink`:
          (this.t.polyAddX ??= {})[e.idx] = (this.t.polyAddX[e.idx] ?? 0) + i;
          break;
        case `poly_nolimit`:
          ((this.t.polyNoLimit ??= {})[e.idx] = 1), this.log(e.idx, `このターン、つなげる数の制限がなくなった`, `info`);
          break;
        case `poly_sift`: {
          let t = [];
          for (let n = 0; n < i; n++) {
            !e.deck.length && e.discard.length && this.refill(e);
            if (!e.deck.length) break;
            t.push(e.deck.pop());
          }
          let n = t.filter((e) => isMonomer(getCard(e)));
          if (n.length) {
            let r = n.length === 1 || !this.deciders[e.idx].chooseOption ? 0 : await this.deciders[e.idx].chooseOption(this, e.idx, n.map((e) => getCard(e).name), `poly_sift`, n),
              a = n[Math.max(0, Math.min(n.length - 1, r ?? 0))];
            (e.hand.push(a), t.splice(t.indexOf(a), 1), this.log(e.idx, `分別沈殿：${getCard(a).name}を手札に加えた`, `info`));
          } else this.log(e.idx, `分別沈殿：単量体がなかった`, `miss`);
          e.discard.push(...t);
          break;
        }
        case `poly_reclaim`: {
          let t = [...new Set(e.discard.filter((e) => isMonomer(getCard(e))))];
          if (!t.length) {
            this.log(e.idx, `捨て札に単量体がない`, `miss`);
            break;
          }
          let n = t.length === 1 || !this.deciders[e.idx].chooseOption ? 0 : await this.deciders[e.idx].chooseOption(this, e.idx, t.map((e) => getCard(e).name), `poly_reclaim`, t),
            r = t[Math.max(0, Math.min(t.length - 1, n ?? 0))];
          (e.discard.splice(e.discard.indexOf(r), 1), e.hand.push(r), this.log(e.idx, `捨て札の${getCard(r).name}を手札に加えた`, `info`));
          break;
        }
        case `poly_plast`: {
          let t = await this.pickMine(e, `poly_plast`, 0, e.field.filter((e) => !!this.polyIds(e)));
          t ? ((t.polyRedT = 2), this.log(e.idx, `${this.uName(t)}は、次の相手のターンの終わりまで、受けるダメージ−1`, `play`)) : this.log(e.idx, `自分の鎖がない`, `miss`);
          break;
        }
        case `poly_stretch`: {
          let t = await this.pickMine(e, `poly_stretch`, 0, e.field.filter((e) => this.polyLen(e) >= 2));
          t ? ((t.temp += i), this.log(e.idx, `${this.uName(t)}は、このターン力+${i}`, `play`)) : this.log(e.idx, `長さ2以上の自分の鎖がない`, `miss`);
          break;
        }
        case `poly_cf`: {
          let t = await this.pickMine(e, `poly_cf`, 0, e.field.filter((e) => !!this.polyIds(e) && !this.polyMix(e)));
          t ? ((t.noCut = 1), (t.cf = 1), this.log(e.idx, `${this.uName(t)}は、壊れるまで切られず、受けるダメージ−1`, `play`)) : this.log(e.idx, `自分の鎖がない`, `miss`);
          break;
        }
        case `poly_mw`: {
          let n = e.field.filter((e) => this.polyLen(e) >= 2).length;
          n >= i ? ((e.dp += t[2] ?? 1), this.log(e.idx, `分子量測定装置：長さ2以上の鎖が${n}つ（+${t[2] ?? 1}点）`, `dp`)) : 0;
          break;
        }
        case `poly_xl3_dp`: {
          let n = e.field.filter((e) => e.xl).length;
          this.chk(e, getCard(this.curSrc ?? ``) ?? { name: `` }, n >= i, `架橋された鎖が${n}つ`, `架橋された鎖が${n}つ`);
          n >= i && (e.dp += t[2] ?? 1);
          break;
        }
        case `J_if_polylen`: {
          let n = e.field.some((e) => this.polyLen(e) >= (t[2] ?? 3));
          n && (e.J += i);
          break;
        }
        case `poly_longJ`: {
          let t = Math.floor(Math.max(0, ...e.field.map((e) => this.polyLen(e))) / 2);
          t && ((e.J += t), this.log(e.idx, `ポリアセチレン膜：+${t}J`, `info`));
          break;
        }
        case `poly_water_j`: {
          let t = Math.min(i, e.hand.filter((e) => e === `JP`).length);
          if (!t) break;
          let n = this.deciders[e.idx],
            r = Array.from({ length: t + 1 }, (e, t) => t),
            a = n.chooseOption ? await n.chooseOption(this, e.idx, r.map((e) => (e ? `手札の水を${e}枚廃棄する（+${e}J）` : `廃棄しない`)), `poly_water_j`, r) : t,
            o = r[Math.max(0, Math.min(t, a ?? t))];
          for (let t = 0; t < o; t++) e.hand.splice(e.hand.indexOf(`JP`), 1);
          o && ((e.J += o), this.log(e.idx, `手札の水を${o}枚廃棄した（+${o}J）`, `info`));
          break;
        }
        case `junk_trash_j`: {
          let t = 0;
          for (let n of [e.hand, e.discard])
            for (let r = n.length - 1; r >= 0 && t < i; r--) [`junk`, `entropy`].includes(getCard(n[r]).type) && (n.splice(r, 1), t++);
          t && ((e.J += t), this.log(e.idx, `いらないカードを${t}枚廃棄した（+${t}J）`, `info`));
          break;
        }
        case `poly_xl`: {
          let n = t[2] ?? `S`,
            r = e.field.filter((e) => this.polyLen(e) >= 2 && !e.xl && !this.polyMix(e) && (n !== `S` || polyKinds(this.polyIds(e)).add > 0) && (n !== `C` || polyKinds(this.polyIds(e)).acid + polyKinds(this.polyIds(e)).base > 0)),
            a = await this.pickMine(e, `poly_xl`, 0, r);
          if (!a) {
            this.log(e.idx, `架橋できる鎖がない`, `miss`);
            break;
          }
          ((a.xl = n), this.log(e.idx, `${this.uName(a)}を架橋した（耐久+1${n === `T` ? `・外れない` : ``}）`, `play`));
          break;
        }
        case `poly_dexl`: {
          let n = this.opponents(e).flatMap((e) => e.field.filter((e) => e.xl && e.xl !== `T` && !hasFlag(getCard(e.card), `untargetable`)));
          if (n.length) {
            let t = await this.pickAmong(e, `poly_dexl`, n);
            if (this.polyGuard(t, e)) break;
            (delete t.xl, this.log(e.idx, `${this.uName(t)}の架橋を外した`, `attack`), this.draw(e, 1));
          } else this.log(e.idx, `外せる架橋がない`, `miss`);
          break;
        }
        case `poly_stop`: {
          let n = await this.pick(e, `poly_stop`, 0, (e) => !!this.polyIds(e) && !this.polyMix(e));
          if (!n) {
            this.log(e.idx, `止められる鎖がない`, `miss`);
            break;
          }
          if (this.polyGuard(n, e)) break;
          ((n.noLink = 1), this.log(e.idx, `${this.uName(n)}は、次の${this.p(n.owner).name}のターン、つなげない`, `attack`));
          break;
        }
        case `poly_block`: {
          let n = (t) => !!this.polyIds(t) && !t.xl && !this.polyMix(t) && !t.noLink,
            r = e.field.filter((t) => n(t) && e.field.some((e) => e !== t && n(e) && this.polyLen(e) + this.polyLen(t) <= (this.s.params.polyMaxLen ?? 6)));
          if (!r.length) {
            this.log(e.idx, `つなげる鎖が2つない`, `miss`);
            break;
          }
          let a = await this.pickMine(e, `poly_block`, 0, r),
            o = await this.pickMine(e, `poly_block2`, 0, e.field.filter((e) => e !== a && n(e) && this.polyLen(e) + this.polyLen(a) <= (this.s.params.polyMaxLen ?? 6))),
            c = this.uName(a),
            l = this.uName(o);
          ((a.chain = [...this.polyIds(a), ...this.polyIds(o)]),
            (a.block = !0),
            (a.dmg += o.dmg),
            this.t.acted.includes(o.uid) && !this.t.acted.includes(a.uid) && this.t.acted.push(a.uid),
            e.field.splice(e.field.indexOf(o), 1),
            this.log(e.idx, `ブロック共重合：${c}と${l}をつないだ（長さ${this.polyLen(a)}。もうつなげない）`, `play`));
          a.dmg >= this.hp(a) && (await this.destroy(a));
          break;
        }
        // 高分子：手札の水を i 枚まで廃棄してもよい
        case `trash_water`: {
          for (let t = 0; t < i; t++) {
            let t = e.hand.indexOf(`JP`);
            if (t < 0) break;
            let n = this.deciders[e.idx],
              r = n.chooseOption ? await n.chooseOption(this, e.idx, [`手札の水を1枚廃棄する`, `廃棄しない`], `trash_water`, [`JP`, null]) : 0;
            if (r) break;
            (e.hand.splice(t, 1), this.log(e.idx, `手札の水を1枚廃棄した`, `info`));
          }
          break;
        }
        case `ent`:
          this.gainEnt(e, i);
          break;
        case `charge`:
          this.addCharge(e, i);
          break;
        case `if_superpos`: {
          let r = e.field.some((e) => e.sp);
          if ((this.chk(e, n, r, `未確定の粒子がある`, `未確定の粒子がない`), r))
            for (let r of t[2]) await this.act(e, r, n);
          break;
        }
        case `cancel_res_opp`:
          for (let t of this.opponents(e)) t.noResNext = !0;
          this.log(e.idx, `逆位相：相手の次のターンは【共鳴】が起きない`, `info`);
          break;
        case `tunnel`:
          ((this.t.tunnel = !0),
            this.log(
              e.idx,
              `トンネル：このターンの攻撃は、未確定のコインとファラデーケージを無視する`,
              `info`,
            ));
          break;
        case `entangle_own`: {
          let t = e.field.find((e) => e.uid === this.curUnitUid);
          if (!t?.sp) break;
          let n = await this.pickMine(
            e,
            `entangle`,
            0,
            e.field.filter((e) => e !== t && e.sp && e.entangle === void 0),
          );
          n &&
            ((t.entangle = n.uid),
            (n.entangle = t.uid),
            this.log(
              e.idx,
              `${this.uName(t)}と${this.uName(n)}がもつれた（片方が確定すると、もう片方は逆の状態になる）`,
              `info`,
            ));
          break;
        }
        case `decay_now`: {
          let t = await this.pickMine(
            e,
            `decay`,
            0,
            e.field.filter((e) => isDecayCard(getCard(e.card))),
          );
          t && (await this.decayUnit(e, t, `forced`));
          break;
        }
        case `chain_all`:
          await this.chainReact(e);
          break;
        case `hasten_decay`: {
          let t = await this.pickMine(
            e,
            `decay`,
            0,
            e.field.filter((e) => isDecayCard(getCard(e.card))),
          );
          if (!t) break;
          t.age = (t.age ?? 0) + i;
          let n = Math.max(1, (getCard(t.card).fx.life ?? 2) - +(this.lawKey() === `weak`));
          (this.log(e.idx, `${this.uName(t)}の崩壊まで、あと${Math.max(0, n - t.age)}ターン`, `info`),
            t.age >= n && (await this.decayUnit(e, t, `forced`)));
          break;
        }
        case `decay_all_own`: {
          let n = 0;
          for (let t of e.field.filter((e) => isDecayCard(getCard(e.card))))
            e.field.includes(t) && (await this.decayUnit(e, t, `forced`), n++);
          if (typeof t[1] == `number` && n) {
            let r = Math.min(n * t[1], typeof t[2] == `number` ? t[2] : 99);
            ((e.J += r), this.log(e.idx, `崩壊させた${n}体の分、+${r}J`, `info`));
          }
          break;
        }
        case `J_per_decay`:
          e.J +=
            i * Math.min(e.field.filter((e) => isDecayCard(getCard(e.card))).length, typeof t[2] == `number` ? t[2] : 99);
          break;
        case `dmg_by_rad`: {
          let t = e.field.reduce((e, t) => e + (getCard(t.card).fx.rad ?? 0), 0) + i,
            r = await this.pick(e, `damage`, t, (e) => getCard(e.card).type === `particle`);
          r && (await this.damage(r, t, n.type === `experiment`));
          break;
        }
        case `debuff_other_ctx`: {
          let t = this.induceCtx.unit;
          if (!t) break;
          let n = this.p(t.owner).field.filter(
            (e) => e !== t && getCard(e.card).type === `particle` && !this.debuffImmune(e),
          );
          if (!n.length) break;
          let r = n.length === 1 ? n[0] : await this.pick(e, `weaken`, i, (e) => n.includes(e));
          r && ((r.debuff += i), this.log(e.idx, `${this.uName(r)}の力−${i}`, `info`));
          break;
        }
        case `J_per_opp_induce`: {
          let n = this.opponents(e).reduce(
            (e, t) => e + t.field.filter((e) => !!getCard(e.card).fx.induce?.length).length,
            0,
          );
          e.J += i * Math.min(n, typeof t[2] == `number` ? t[2] : 99);
          break;
        }
        case `if_pending`: {
          let r = !!e.pend?.length;
          if ((this.chk(e, n, r, `予約がある`, `予約がない`), r)) for (let r of t[1]) await this.act(e, r, n);
          break;
        }
        case `J_if_disc_energy`: {
          let t = this.lastDiscarded,
            r = !!t && getCard(t).type === `energy`;
          (this.chk(e, n, r, `捨てたカードがエネルギー源`, `捨てたカードがエネルギー源でない`),
            r && (e.J += i));
          break;
        }
        case `res_half_opp`:
          for (let t of this.opponents(e)) t.resCounter = Math.ceil((t.resCounter ?? 0) / 2);
          this.log(e.idx, `相手の共鳴カウンターを半分にした（切り上げ）`, `info`);
          break;
        case `debuff_ctx`: {
          let t = this.induceCtx.unit;
          t &&
            this.p(t.owner).field.includes(t) &&
            !this.debuffImmune(t) &&
            ((t.debuff += i), this.log(e.idx, `${this.uName(t)}の力−${i}`, `info`));
          break;
        }
        case `shield_ctx`: {
          let t = this.induceCtx.target;
          t &&
            t.owner === e.idx &&
            e.field.includes(t) &&
            ((t.shield = (t.shield ?? 0) + i),
            this.log(e.idx, `${this.uName(t)}の耐久+${i}（守り）`, `info`));
          break;
        }
        case `dmg_ctx`: {
          let e = this.induceCtx.unit;
          e && this.p(e.owner).field.includes(e) && (await this.damage(e, i));
          break;
        }
        case `J_if_opp_active`: {
          let r = typeof t[2] == `number` ? t[2] : 3,
            a = this.opponents(e).some((e) => (e.playsLast ?? 0) >= r);
          (this.chk(
            e,
            n,
            a,
            `相手が前のターンに${r}枚以上出した`,
            `相手が前のターンに出したのは${r - 1}枚以下`,
          ),
            a && (e.J += i));
          break;
        }
        case `J_per_induce`:
          e.J += i * e.field.filter((e) => !!getCard(e.card).fx.induce?.length).length;
          break;
        case `J_per_opp_units`:
          e.J += Math.min(
            typeof t[2] == `number` ? t[2] : 99,
            i * this.opponents(e).reduce((e, t) => e + t.field.length, 0),
          );
          break;
        case `J_per_magnet`:
          e.J += Math.min(typeof t[2] == `number` ? t[2] : 99, i * e.field.filter((e) => !!e.pole).length);
          break;
        case `if_attracted`: {
          let r = e.field.some((e) => this.attracted(e));
          if ((this.chk(e, n, r, `引き合っている磁石がある`, `引き合っている磁石がない`), r))
            for (let r of t[2]) await this.act(e, r, n);
          break;
        }
        case `buff_one_att`: {
          let r = await this.pickMine(
            e,
            `buff`,
            i,
            e.field.filter((e) => getCard(e.card).type === `particle`),
          );
          if (r) {
            let a = this.attracted(r) ? t[2] : i;
            ((r.temp += a),
              (r.tempSrc ??= []).push(n.name),
              this.log(
                e.idx,
                `${this.uName(r)}の力+${a}${this.attracted(r) ? `（引き合い）` : ``}`,
                `info`,
              ));
          }
          break;
        }
        case `flip_own`: {
          let t = await this.pickMine(
            e,
            `flipown`,
            0,
            e.field.filter((e) => !!e.pole),
          );
          t &&
            ((t.pole = t.pole === `N` ? `S` : `N`),
            this.log(e.idx, `${this.uName(t)}の極を${t.pole}極に入れかえた`, `info`));
          break;
        }
        case `flip_opp`: {
          let t = await this.pick(e, `flip`, 0, (e) => !!e.pole);
          t &&
            ((t.pole = t.pole === `N` ? `S` : `N`),
            this.log(e.idx, `${this.uName(t)}の極を${t.pole}極に入れかえた`, `info`));
          break;
        }
        case `flip_self_opt`: {
          let t = e.field.find((e) => e.uid === this.curUnitUid);
          if (!t?.pole) break;
          let n = this.deciders[e.idx];
          n.chooseOption &&
            (await n.chooseOption(
              this,
              e.idx,
              [`極を入れかえる（${t.pole}極→${t.pole === `N` ? `S` : `N`}極）`, `そのまま`],
              `flip`,
              [t.card, t.card],
            )) === 0 &&
            ((t.pole = t.pole === `N` ? `S` : `N`),
            this.log(e.idx, `${this.uName(t)}の極を${t.pole}極に切りかえた`, `info`));
          break;
        }
        case `tutor`: {
          if (!e.deck.length && !e.discard.length) {
            this.log(e.idx, `山札にも捨て札にもカードがない`, `miss`);
            break;
          }
          let t = [...new Set([...e.deck, ...e.discard])].sort(),
            n = this.deciders[e.idx],
            r =
              t.length === 1 || !n.chooseOption
                ? 0
                : await n.chooseOption(
                    this,
                    e.idx,
                    t.map((e) => getCard(e).name),
                    `tutor`,
                    t,
                  ),
            i = t[Math.max(0, Math.min(t.length - 1, r))],
            a = e.deck.includes(i);
          (a ? e.deck.splice(e.deck.indexOf(i), 1) : e.discard.splice(e.discard.lastIndexOf(i), 1),
            e.hand.push(i),
            this.log(e.idx, `${a ? `山札` : `捨て札`}から「${getCard(i).name}」を手札に加えた`, `info`));
          break;
        }
        case `ent_opp_deck`: {
          let t = this.opponents(e).filter((e) => !this.hasFlagP(e, `no_ent_from_opp`));
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `entropy`,
                  ),
                );
          for (let e = 0; e < i; e++) n.deck.splice(randomInt(this.s.rng, n.deck.length + 1), 0, `ENT`);
          this.log(e.idx, `${n.name}の山札にエントロピー${i}枚を入れた`, `info`);
          break;
        }
        // pend_hasten：自分の予約を1つ、iターン早める（ワームホール）。pend_hasten1：1ターン（時空の近道）
        case `pend_hasten`:
        case `pend_hasten1`:
        case `pend_delay_opp`: {
          let t = r !== `pend_delay_opp`,
            turns = r === `pend_hasten` ? i : 1,
            n = e;
          if (!t) {
            let t = this.opponents(e).filter((e) => e.pend?.length);
            if (!t.length) {
              this.log(e.idx, `予約のある相手がいない`, `miss`);
              break;
            }
            n =
              t.length === 1
                ? t[0]
                : this.p(
                    await this.deciders[e.idx].chooseOpponent(
                      this,
                      e.idx,
                      t.map((e) => e.idx),
                      `pending`,
                    ),
                  );
          }
          let list = n.pend ?? [];
          if (!list.length) {
            this.log(e.idx, `予約がない`, `miss`);
            break;
          }
          let a = 0,
            o = this.deciders[e.idx];
          list.length > 1 &&
            o.chooseOption &&
            (a = Math.max(
              0,
              Math.min(
                list.length - 1,
                await o.chooseOption(
                  this,
                  e.idx,
                  list.map((e) => `${getCard(e.src).name}（あと${e.left}ターン）`),
                  t ? `hasten` : `delay`,
                  list.map((e) => e.src),
                ),
              ),
            ));
          let c = list[a];
          if (!t) {
            ((c.left += 1),
              this.log(
                e.idx,
                `${n.name}の${getCard(c.src).name}の予約を1ターン遅らせた（あと${c.left}ターン）`,
                `info`,
              ));
            break;
          }
          if (this.lawKey() === `c_fixed`) {
            this.log(e.idx, `光速度不変の原理：カードの効果では予約を早められない`, `law`);
            break;
          }
          if (((c.left -= turns), c.left > 0)) {
            this.log(e.idx, `${getCard(c.src).name}の予約を${turns}ターン早めた（あと${c.left}ターン）`, `info`);
            break;
          }
          (this.log(e.idx, `${getCard(c.src).name}の【予約】を今すぐ起こした`, `info`),
            list.splice(a, 1), await this.runFx(e, c.acts, getCard(c.src), `【予約】`, null), this.pendFired(e));
          break;
        }
        case `coin_p_up`:
          ((a.coinP = 0.6),
            this.log(
              e.idx,
              `このターン、コインの表の確率が3/5${this.lawKey() === `coin23` ? `（法則の2/3が優先）` : ``}`,
              `info`,
            ));
          break;
        case `coin_p_down_opp`: {
          let t = this.opponents(e);
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `coin`,
                  ),
                );
          ((n.coinPNext = 0.4),
            this.log(
              e.idx,
              `${n.name}の次のターン、コインの表の確率が2/5${this.lawKey() === `coin23` ? `（法則の2/3が優先）` : ``}`,
              `info`,
            ));
          break;
        }
        case `coin_up`:
        case `coin_down`: {
          if (
            !(r === `coin_up`
              ? e.field.some((e) => getCard(e.card).type === `particle`)
              : this.opponents(e).some((e) =>
                  e.field.some((e) => getCard(e.card).type === `particle` && !hasFlag(getCard(e.card), `untargetable`)),
                ))
          ) {
            this.log(
              e.idx,
              `${n.name}：${r === `coin_up` ? `自分` : `相手`}の粒子がいないので、何も起きなかった`,
              `miss`,
            );
            break;
          }
          let t = this.coin();
          if ((this.log(e.idx, `${n.name}：${this.coinText(t)}`, `coin`), !t)) break;
          let i = r === `coin_up`,
            a = i
              ? await this.pickMine(
                  e,
                  `buff`,
                  1,
                  e.field.filter((e) => getCard(e.card).type === `particle`),
                )
              : await this.pick(e, `weaken`, 1, (e) => getCard(e.card).type === `particle`);
          if (!a) break;
          let o = this.deciders[e.idx],
            c = o.chooseOption
              ? await o.chooseOption(
                  this,
                  e.idx,
                  i
                    ? [`力+1（このターン）`, `耐久+1（相手の次のターンの終わりまで）`]
                    : [`力−1（このターン）`, `耐久−1（このターン）`],
                  i ? `coinup` : `coindown`,
                  [a.card, a.card],
                )
              : 0;
          (i
            ? c === 0
              ? ((a.temp += 1), (a.tempSrc ??= []).push(`${n.name} +1`))
              : (a.shield = (a.shield ?? 0) + 1)
            : c === 0
              ? this.debuffImmune(a) || (a.debuff += 1)
              : await this.damage(a, 1, !0),
            this.log(e.idx, `${this.uName(a)}の${c === 0 ? `力` : `耐久`}${i ? `+1` : `−1`}`, `info`));
          break;
        }
        case `rearrange_opt`: {
          let t = this.deciders[e.idx];
          if (e.J < i || !t.chooseOption) break;
          let r = await t.chooseOption(
            this,
            e.idx,
            [`${i}Jで自分の実験台を並べかえる`, `${i}Jで相手の実験台を並べかえる`, `使わない`],
            `rearrange`,
            [n.id, n.id, n.id],
          );
          if (r === 2) break;
          e.J -= i;
          for (
            let i = 0;
            i < 6 &&
            (await this.act(e, [r === 0 ? `swap_own` : `swap_opp`], n),
            (await t.chooseOption(this, e.idx, [`もう2枚入れかえる`, `終わる`], `rearrange2`, [
              n.id,
              n.id,
            ])) === 0);
            i++
          );
          break;
        }
        case `swap_own`:
        case `swap_own_opt`:
        case `swap_opp`: {
          let t = r !== `swap_opp`;
          if (r === `swap_own_opt`) {
            let t = this.deciders[e.idx];
            if (
              e.field.length < 2 ||
              !t.chooseOption ||
              (await t.chooseOption(this, e.idx, [`並びを入れかえる`, `入れかえない`], `swap`, [
                n.id,
                n.id,
              ])) !== 0
            )
              break;
          }
          let i = t
            ? await this.pickMine(e, `swap`, 0, e.field.length >= 2 ? [...e.field] : [])
            : await this.pick(e, `swap`, 0, (e) => this.p(e.owner).field.length >= 2);
          if (!i) break;
          let a = this.p(i.owner).field,
            o = t
              ? await this.pickMine(
                  e,
                  `swap2`,
                  0,
                  a.filter((e) => e !== i),
                )
              : await this.pick(e, `swap2`, 0, (e) => e !== i && e.owner === i.owner);
          if (!o) break;
          let c = a.indexOf(i),
            l = a.indexOf(o);
          ((a[c] = o),
            (a[l] = i),
            this.log(e.idx, `${this.uName(i)}と${this.uName(o)}の並びを入れかえた`, `info`));
          break;
        }
        case `if_charge`: {
          let r = (e.charge ?? 0) >= i;
          if ((this.chk(e, n, r, `電荷が${i}以上`, `電荷が${i}未満`), r))
            for (let r of t[2]) await this.act(e, r, n);
          break;
        }
        case `if_circuits`: {
          let r = this.circuits(e) >= i;
          if ((this.chk(e, n, r, `回路が${i}つ以上`, `回路が${i}つ未満`), r))
            for (let r of t[2]) await this.act(e, r, n);
          break;
        }
        case `series_charge`: {
          let t = 0;
          for (let n = e.hand.length - 1; n >= 0; n--)
            e.hand[n] === `N01` && (e.hand.splice(n, 1), e.played.push(`N01`), t++);
          ((e.J += t), this.addCharge(e, i * t));
          break;
        }
        case `charge_cap`:
          e.chargeCapAdd = (e.chargeCapAdd ?? 0) + i;
          break;
        case `charge_per_circuit`:
          this.addCharge(e, i * this.circuits(e));
          break;
        case `J_per_circuit`:
          e.J += i * Math.min(this.circuits(e), typeof t[2] == `number` ? t[2] : 99);
          break;
        case `charge_opp`: {
          let t = this.opponents(e).filter((e) => (e.charge ?? 0) > 0);
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `charge`,
                  ),
                );
          this.loseCharge(n, i, e);
          break;
        }
        case `short`: {
          let t = this.opponents(e).filter((e) => (e.charge ?? 0) > 0);
          if (!t.length) {
            this.log(e.idx, `ショート：電荷のある相手がいない`, `miss`);
            break;
          }
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `charge`,
                  ),
                );
          this.loseCharge(n, Math.min(5, Math.ceil((n.charge ?? 0) / 2)), e);
          break;
        }
        case `spend`:
        case `spend_opt`: {
          let a = t[2];
          if ((e.charge ?? 0) < i) {
            this.log(e.idx, `電荷が足りない（${e.charge ?? 0}／${i}）`, `miss`);
            break;
          }
          if (r === `spend_opt`) {
            let t = this.deciders[e.idx];
            if (
              t.chooseOption &&
              (await t.chooseOption(
                this,
                e.idx,
                [
                  `使う：電荷${i} → ${n.text.replace(/^.*?電荷\d+を使って/, ``).slice(0, 30)}`,
                  `使わない（電荷をためておく）`,
                ],
                `spend`,
                [n.id, n.id],
              )) !== 0
            )
              break;
          }
          ((e.charge = (e.charge ?? 0) - i),
            this.log(e.idx, `電荷を${i}使った（のこり${e.charge}）`, `info`));
          for (let t of a) await this.act(e, t, n);
          break;
        }
        case `discharge`:
        case `discharge_split`:
        case `discharge_plus`: {
          let t = r === `discharge_plus` ? i : 0,
            n = e.charge ?? 0;
          if (n <= 0) {
            this.log(e.idx, `放電：電荷がない`, `miss`);
            break;
          }
          e.charge = 0;
          let a = +(this.lawKey() === `joule`);
          if (r !== `discharge_split`) {
            let r = await this.pick(e, `discharge`, n + a + t, () => !0);
            (this.log(e.idx, `放電！ 電荷${n}を一気に使った`, `attack`),
              r && (await this.dischargeHit(r, n + a + t)));
          } else {
            this.log(e.idx, `放電！ 電荷${n}を分けて使う`, `attack`);
            for (let t = 0; t < n; t++) {
              let t = await this.pick(e, `discharge`, 1 + a, () => !0);
              if (!t) break;
              await this.dischargeHit(t, 1 + a);
            }
          }
          a && this.gainJunk(e, `JE`, 1);
          break;
        }
        case `junk`:
          this.gainJunk(e, JUNK_BY_FIELD[n.field] ?? `JM`, i);
          break;
        case `junk_opp`: {
          let t = this.opponents(e);
          if (!t.length) break;
          let r =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `junk`,
                  ),
                );
          this.gainJunk(r, JUNK_BY_FIELD[n.field] ?? `JM`, i);
          break;
        }
        case `trash_junk_opt`:
          for (let t = 0; t < i; t++) {
            let t = e.hand
              .map((e, t) => (e !== `ENT` && getCard(e).type === `junk` ? t : -1))
              .filter((e) => e >= 0);
            if (!t.length) {
              this.log(e.idx, `破棄できるいらないカードがなかった`, `info`);
              break;
            }
            let n = await this.deciders[e.idx].chooseHand(this, e.idx, t, `trash_opt`);
            if (n === null || !t.includes(n)) break;
            let [r] = e.hand.splice(n, 1);
            this.log(e.idx, `「${getCard(r).name}」を破棄した`, `info`);
          }
          break;
        case `trash`:
        case `discard`:
          for (let t = 0; t < i; t++) {
            let t = e.hand.map((e, t) => (r === `trash` && e === `ENT` ? -1 : t)).filter((e) => e >= 0);
            if (!t.length) {
              r === `discard` && (this.fxAbort = !0);
              break;
            }
            let n = await this.deciders[e.idx].chooseHand(this, e.idx, t, r);
            if ((n === null && r === `discard` && (n = t[0]), n === null)) break;
            let [i] = e.hand.splice(n, 1);
            r === `discard` && (e.discard.push(i), (this.lastDiscarded = i));
          }
          break;
        case `buff_all`:
          for (let t of e.field)
            getCard(t.card).power !== null && ((t.temp += i), (t.tempSrc ??= []).push(`${n.name} +${i}`));
          break;
        case `buff_one`:
        case `double_one`: {
          let t = e.field.filter((e) => getCard(e.card).power !== null),
            a = await this.pickMine(e, r === `buff_one` ? `buff` : `double`, i, t);
          if (!a) break;
          let o = a.temp;
          ((a.temp += r === `buff_one` ? i : this.power(a)),
            r === `double_one` && hasFlag(getCard(a.card), `charged`) && (a.temp += 1),
            (a.tempSrc ??= []).push(`${n.name} +${a.temp - o}${r === `double_one` ? `（2倍）` : ``}`));
          break;
        }
        case `next_J`:
          e.nextJ += i;
          break;
        case `carry`:
          e.carryCap = Math.max(e.carryCap, i);
          break;
        case `dmg_unit`:
        case `dmg_any`: {
          let t = await this.pick(e, `damage`, i, (e) => r === `dmg_any` || getCard(e.card).type === `particle`);
          t && (await this.damage(t, i, n.type === `experiment`));
          break;
        }
        case `dmg_all_if`:
        case `dmg_one_if`: {
          let i = t[1],
            a = t[2],
            o = (e) => e.field.filter((e) => !e.ec?.one && (getCard(e.card).type === `particle` || getCard(e.card).type === `device`)),
            c = this.opponents(e).filter((e) => o(e).length >= i);
          if (
            (this.chk(
              e,
              n,
              c.length > 0,
              `相手の${CHEM_FIELD_IDS.includes(n.field) ? `物質・器具` : `粒子・装置`}が${i}以上ある`,
              `相手の${CHEM_FIELD_IDS.includes(n.field) ? `物質・器具` : `粒子・装置`}が${i}より少ない`,
            ),
            r === `dmg_all_if`)
          )
            for (let e of c) for (let t of o(e)) e.field.includes(t) && (await this.damage(t, a, !0));
          else {
            let t = new Set(c.flatMap(o)),
              n = await this.pick(e, `damage`, a, (e) => t.has(e));
            n && (await this.damage(n, a, !0));
          }
          break;
        }
        case `dmg_all`:
          for (let t of this.opponents(e))
            for (let e of [...t.field]) getCard(e.card).type === `particle` && !e.ec?.one && (await this.damage(e, i, !0));
          break;
        case `dmg_by_power`: {
          let t = e.field.filter((e) => getCard(e.card).power !== null);
          if (!t.length) break;
          let n = await this.pickMine(e, `source`, 0, t),
            r = n ? this.power(n) : 0,
            i = await this.pick(e, `damage`, r, (e) => getCard(e.card).type === `particle`);
          i && (await this.damage(i, r, !0));
          break;
        }
        case `destroy_unit`:
        case `destroy_any`:
        case `destroy_device`: {
          let t = await this.pick(
            e,
            `destroy`,
            99,
            (e) => r === `destroy_any` || getCard(e.card).type === (r === `destroy_unit` ? `particle` : `device`),
          );
          t && !this.hasFlagP(this.p(t.owner), `protect_exp`) && (await this.destroy(t));
          break;
        }
        case `coin`: {
          let r = this.coin();
          if ((this.log(e.idx, this.coinText(r), `coin`), this.chk(e, n, r, `コインが表`, `コインが裏`), r))
            for (let r of t[1]) await this.act(e, r, n);
          break;
        }
        case `coin_else`: {
          let r = this.coin();
          this.log(e.idx, this.coinText(r), `coin`);
          for (let i of r ? t[1] : t[2]) await this.act(e, i, n);
          break;
        }
        case `coin_destroy_device`: {
          let t = this.coin();
          (this.log(e.idx, this.coinText(t), `coin`), t && (await this.act(e, [`destroy_device`], n)));
          break;
        }
        case `J_if_magnet`: {
          this.st(`try:J_if_magnet`);
          let t = e.field.some(
            (e) =>
              getCard(e.card).base.some((e) => e === `E08` || e === `E09`) ||
              (!!this.s.params.broadSynergy &&
                getCard(e.card).type === `particle` &&
                getCard(e.card).field.includes(`em`)),
          );
          (this.chk(e, n, t, `実験台に磁石がある`, `実験台に磁石がない`),
            t && ((e.J += i), this.st(`hit:J_if_magnet`)));
          break;
        }
        case `J_if_photon`: {
          this.st(`try:J_if_photon`);
          let t = e.field.some((e) => getCard(e.card).base.includes(`W05`));
          (this.chk(e, n, t, `実験台に光子がある`, `実験台に光子がない`),
            t && ((e.J += i), this.st(`hit:J_if_photon`)));
          break;
        }
        case `J_if_steam`: {
          this.st(`try:J_if_steam`);
          let t = e.field.some(
            (e) =>
              getCard(e.card).base.includes(`H06`) ||
              getCard(e.card).base.includes(`H05`) ||
              (!!this.s.params.broadSynergy &&
                getCard(e.card).type === `particle` &&
                getCard(e.card).field.includes(`heat`)),
          );
          (this.chk(e, n, t, `実験台に気体の粒子がある`, `実験台に気体の粒子がない`),
            t && ((e.J += i), this.st(`hit:J_if_steam`)));
          break;
        }
        case `J_if_res_last`: {
          this.st(`try:J_if_res_last`);
          let t = e.resLast;
          (this.chk(e, n, t, `前のターンに共鳴が起きた`, `前のターンに共鳴が起きていない`),
            t && ((e.J += i), this.st(`hit:J_if_res_last`)));
          break;
        }
        case `J_by_power`: {
          let t = e.field.filter((e) => getCard(e.card).power !== null),
            n = await this.pickMine(e, `sourceJ`, i, t);
          n && (e.J += Math.min(i, this.power(n)));
          break;
        }
        case `J_if_entlead`: {
          let t = e.discard.filter((e) => e === `ENT`).length,
            r = this.opponents(e).some((e) => e.discard.filter((e) => e === `ENT`).length > t);
          (this.chk(e, n, r, `相手のエントロピーが自分より多い`, `相手のエントロピーが自分より多くない`),
            r && (e.J += i));
          break;
        }
        case `dmg_by_opp_ent`: {
          let t = await this.pick(e, `damage`, i, (e) => getCard(e.card).type === `particle`);
          if (t) {
            let r = Math.min(i, this.p(t.owner).discard.filter((e) => e === `ENT`).length);
            (this.log(e.idx, `相手のエントロピー${r}枚ぶんのダメージ`, `info`),
              r > 0 && (await this.damage(t, r, n.type === `experiment`)));
          }
          break;
        }
        case `move_ent_hand`: {
          let n = Math.min(e.hand.filter((e) => e === `ENT`).length, typeof t[1] == `number` ? i : 99);
          if (!n) {
            this.log(e.idx, `手札にエントロピーがない`, `miss`);
            break;
          }
          let r = this.opponents(e)
            .filter((e) => !this.hasFlagP(e, `no_ent_from_opp`))
            .map((e) => e.idx);
          if (!r.length) break;
          let a = this.p(
            r.length === 1 ? r[0] : await this.deciders[e.idx].chooseOpponent(this, e.idx, r, `entropy`),
          );
          for (let t = 0; t < n; t++) (e.hand.splice(e.hand.indexOf(`ENT`), 1), a.discard.push(`ENT`));
          this.log(e.idx, `手札のエントロピー${n}枚を${a.name}の捨て札に移した`, `info`);
          break;
        }
        case `move_ent`:
        case `move_ent_left`: {
          let t = [];
          for (let n = 0; n < i; n++) {
            let n = e.discard.indexOf(`ENT`);
            if (n < 0) break;
            let i;
            if (r === `move_ent_left`) i = this.leftOf(e);
            else {
              let t = this.opponents(e)
                .filter((e) => !this.hasFlagP(e, `no_ent_from_opp`))
                .map((e) => e.idx);
              if (!t.length) break;
              i = this.p(await this.deciders[e.idx].chooseOpponent(this, e.idx, t, `entropy`));
            }
            this.hasFlagP(i, `no_ent_from_opp`) ||
              (e.discard.splice(n, 1), i.discard.push(`ENT`), t.push(i.name));
          }
          t.length &&
            this.log(
              e.idx,
              `捨て札のエントロピー${t.length}枚を${[...new Set(t)].join(`・`)}の捨て札に移した`,
              `info`,
            );
          break;
        }
        case `fridge`:
          e.J >= 1 && e.discard.includes(`ENT`)
            ? (--e.J,
              this.log(e.idx, `冷蔵庫：1J払ってエントロピーを移す`, `info`),
              await this.act(e, [`move_ent`, 2], n))
            : this.log(
                e.idx,
                `冷蔵庫：${e.J < 1 ? `ターンのはじめにJがないので` : `捨て札にエントロピーがないので`}使えなかった`,
                `info`,
              );
          break;
        case `debuff_charged`:
        case `debuff`:
        case `halve`: {
          let t = await this.pick(
            e,
            `weaken`,
            i,
            (e) => getCard(e.card).power !== null && (r !== `debuff_charged` || hasFlag(getCard(e.card), `charged`)),
          );
          if (t) {
            let a = r === `halve` ? Math.ceil(this.power(t) / 2) : i;
            (a >= t.debuff && (t.debuffSrc = `${n.name}（${e.name}）`), (t.debuff = Math.max(t.debuff, a)));
            let o = this.debuffBlockReason(t);
            this.log(
              e.idx,
              o
                ? `${n.name}：${this.uName(t)}の力は下がらなかった（${o}）`
                : `${n.name}：${this.uName(t)}の力−${a}（いま${this.power(t)}）`,
              `info`,
            );
          }
          break;
        }
        case `wave_disc`:
          a.waveDisc += i;
          break;
        case `wave_disc_next`:
          ((e.nextWaveDisc = (e.nextWaveDisc ?? 0) + i),
            this.log(e.idx, `次のターン、波カードを買うときのコスト−${i}`, `info`));
          break;
        case `resonate_all`:
          a.resonateAll = !0;
          break;
        case `extra_research`:
          ((a.extraRes = (a.extraRes ?? 0) + i),
            this.log(e.idx, `このターン、研究をもう${i}回できる`, `info`));
          break;
        case `lv_up`: {
          let t = await this.pickMine(
            e,
            `lvup`,
            i,
            e.field.filter((e) => e.lv !== void 0 && (e.lv ?? 0) < (getCard(e.card).fx.lvMax ?? 0)),
          );
          if (t) {
            let n = this.exciteBy(t, i);
            this.log(e.idx, `${this.uName(t)}を${n}段励起した（準位${t.lv}）`, `info`);
          }
          break;
        }
        case `lv_up_all`:
          for (let t of e.field) t.lv !== void 0 && this.exciteBy(t, i);
          this.log(e.idx, `自分の粒子すべてを${i}段励起した`, `info`);
          break;
        case `lv_up_opp`: {
          let t = await this.pick(e, `lvupopp`, i, (e) => e.lv !== void 0);
          t &&
            (this.exciteBy(t, i),
            this.log(e.idx, `${this.uName(t)}を${i}段励起した（準位${t.lv}）`, `info`));
          break;
        }
        case `lv_down_opp`: {
          let t = await this.pick(e, `lvdown`, i, (e) => (e.lv ?? 0) > 0);
          t &&
            ((t.lv = Math.max(0, t.lv - i)),
            this.log(e.idx, `${this.uName(t)}の準位を${i}段下げた（準位${t.lv}）`, `info`));
          break;
        }
        case `lv_zero_opp`: {
          let t = await this.pick(e, `lvzero`, i, (e) => (e.lv ?? 0) > 0);
          t && ((t.lv = 0), this.log(e.idx, `${this.uName(t)}を基底状態（準位0）にもどした`, `info`));
          break;
        }
        case `lv_steal`: {
          let t = await this.pick(e, `lvdown`, 1, (e) => (e.lv ?? 0) > 0);
          if (t) {
            (--t.lv, this.log(e.idx, `${this.uName(t)}の準位を1段下げた`, `info`));
            let n = await this.pickMine(
              e,
              `lvup`,
              1,
              e.field.filter((e) => e.lv !== void 0 && (e.lv ?? 0) < (getCard(e.card).fx.lvMax ?? 0)),
            );
            n &&
              (this.exciteBy(n, 1), this.log(e.idx, `${this.uName(n)}を1段励起した（準位${n.lv}）`, `info`));
          }
          break;
        }
        case `lv_move`: {
          let t = await this.pickMine(
            e,
            `lvfrom`,
            0,
            e.field.filter((e) => (e.lv ?? 0) > 0),
          );
          if (!t) break;
          let n = await this.pickMine(
            e,
            `lvup`,
            t.lv,
            e.field.filter((e) => e !== t && e.lv !== void 0),
          );
          if (!n) break;
          let r = this.exciteBy(n, t.lv);
          ((t.lv = 0),
            this.log(e.idx, `${this.uName(t)}の準位を${this.uName(n)}に移した（+${r}）`, `info`));
          break;
        }
        case `emit_chain`: {
          let t = 0;
          for (let n of [...e.field])
            (n.lv ?? 0) > 0 &&
              getCard(n.card).fx.emit &&
              e.field.includes(n) &&
              (t++, await this.emitRun(n, Math.min(n.lv ?? 0, this.lawKey() === `selection` ? 2 : 1), !0));
          this.log(e.idx, `誘導放出：${t}体が連鎖して【放出】した`, `info`);
          let n = e.field.filter((e) => hasFlag(getCard(e.card), `cavity`)).length;
          n &&
            t &&
            ((e.J += t * n),
            this.log(e.idx, `光共振器：連鎖した${t}体分 +${t * n}J`, `info`),
            t >= 3 && (e.dp += 1));
          break;
        }
        case `J_per_excited`: {
          let n = Math.min(
            typeof t[2] == `number` ? t[2] : 99,
            e.field.filter((e) => (e.lv ?? 0) > 0).length,
          );
          e.J += i * n;
          break;
        }
        case `J_if_lvsum`: {
          let r = e.field.reduce((e, t) => e + (t.lv ?? 0), 0) >= i;
          (this.chk(e, n, r, `準位の合計が${i}以上`, `準位の合計が${i}未満`), r && (e.J += t[2] ?? 1));
          break;
        }
        case `dp_if_lvsum`: {
          let r = e.field.reduce((e, t) => e + (t.lv ?? 0), 0) >= i;
          (this.chk(e, n, r, `準位の合計が${i}以上`, `準位の合計が${i}未満`), r && (e.dp += t[2] ?? 1));
          break;
        }
        case `J_if_ground`: {
          let t = e.field.some((e) => e.lv === 0);
          (this.chk(e, n, t, `基底状態の粒子がある`, `基底状態の粒子がない`), t && (e.J += i));
          break;
        }
        case `draw_per_emit`: {
          let t = (e.emitLast ?? 0) * i;
          t && this.draw(e, t);
          break;
        }
        case `pr_self`: {
          let t = e.field.find((e) => e.uid === this.curUnitUid);
          t && (await this.addPr(t, i, !0));
          break;
        }
        case `pr_left`: {
          let t = e.field.find((e) => e.uid === this.curUnitUid),
            n = t ? e.field.indexOf(t) : -1;
          n > 0 && (await this.addPr(e.field[n - 1], i, !0));
          break;
        }
        case `pr_leftmost`:
          e.field.length && (await this.addPr(e.field[0], i, !0));
          break;
        case `pr_all_pos`:
          for (let t of [...e.field]) (t.pr ?? 0) >= 1 && (await this.addPr(t, i, !0));
          break;
        case `pr_own`: {
          let t = await this.pickMine(e, `pr_own`, i, [...e.field]);
          t && (await this.addPr(t, i, !0));
          break;
        }
        case `pr_opp`: {
          let t = await this.pick(e, `pr_opp`, i, () => !0);
          t && (await this.addPr(t, i, !0));
          break;
        }
        case `dam_opp`: {
          let t = await this.pick(e, `dam`, 1, () => !0);
          t &&
            ((t.dam = !0),
            this.log(e.idx, `${this.uName(t)}をせき止めた（次の流れで圧力が流れない）`, `info`));
          break;
        }
        case `siphon`: {
          let t = await this.pick(e, `siphon`, i, (e) => (e.pr ?? 0) > 0);
          if (t) {
            let n = Math.min(i, t.pr ?? 0);
            ((t.pr = (t.pr ?? 0) - n),
              this.log(e.idx, `サイフォン：${this.uName(t)}の圧力を${n}吸い取った`, `info`),
              e.field.length && (await this.addPr(e.field[0], n, !1)));
          }
          break;
        }
        case `rev_opp_field`:
          for (let t of this.opponents(e))
            t.field.length > 1 &&
              (t.field.reverse(), this.log(e.idx, `${t.name}の実験台の並びを左右逆にした`, `info`));
          break;
        case `pr_zero_opp_all`:
          for (let t of this.opponents(e)) for (let e of t.field) e.pr = 0;
          this.log(e.idx, `相手の圧力をすべて失わせた`, `info`);
          break;
        case `depress`: {
          let t = await this.pickMine(
            e,
            `depress`,
            0,
            e.field.filter((e) => (e.pr ?? 0) > 0),
          );
          if (t) {
            let n = t.pr ?? 0;
            ((t.pr = 0), (e.J += n), this.log(e.idx, `${this.uName(t)}の圧力${n}を抜いて+${n}J`, `info`));
          }
          break;
        }
        case `flush`:
          await this.flushRight(e);
          break;
        case `straw`: {
          let t = e.field[e.field.length - 1];
          t && (t.pr ?? 0) >= i
            ? ((t.pr -= i), await this.fluidExit(e, t, i, !1))
            : this.log(e.idx, `右端のカードに圧力がない`, `info`);
          break;
        }
        case `J_if_prsum`: {
          let r = e.field.reduce((e, t) => e + (t.pr ?? 0), 0) >= i;
          (this.chk(e, n, r, `圧力の合計が${i}以上`, `圧力の合計が${i}より少ない`), r && (e.J += t[2]));
          break;
        }
        case `J_if_prcount`: {
          let r = e.field.filter((e) => (e.pr ?? 0) >= 1).length >= i;
          (this.chk(e, n, r, `圧力のあるカードが${i}枚以上`, `圧力のあるカードが${i}枚より少ない`),
            r && (e.J += t[2]));
          break;
        }
        case `draw_if_emit3`: {
          let t = (e.emitLast ?? 0) >= 3;
          (this.chk(e, n, t, `前のターンに3段以上【放出】した`, `前のターンの【放出】が3段未満`),
            t && this.draw(e, i));
          break;
        }
        case `shield_own`: {
          let t = await this.pickMine(e, `shield`, i, e.field);
          t && (t.shield = (t.shield ?? 0) + i);
          break;
        }
        case `res_add`:
          (this.addRes(e, i, `${n.name}で`),
            this.log(e.idx, `共鳴カウンター+${i}（いま${e.resCounter}）`, `info`));
          break;
        case `res_opp`: {
          let t = this.opponents(e);
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `res`,
                  ),
                );
          (this.addRes(n, -i),
            this.log(e.idx, `${n.name}の共鳴カウンター−${i}（いま${n.resCounter ?? 0}）`, `info`));
          break;
        }
        case `res_spend`:
          if (this.t.noRes || (e.resCounter ?? 0) < i) break;
          ((e.resCounter = (e.resCounter ?? 0) - i),
            (a.resTrail ??= []).push(`共鳴で−${i}`),
            (a.resHappened = !0),
            (a.resCount = (a.resCount ?? 0) + 1),
            this.log(e.idx, `共鳴！（共鳴カウンターを${i}使った）`, `res`));
          for (let r of t[2]) await this.act(e, r, n);
          this.lawKey() === `res_J` &&
            ((e.J += 1), this.log(e.idx, `重ね合わせの原理：共鳴したので+1J`, `law`));
          break;
        case `dmg_everything`:
          for (let t of this.opponents(e))
            for (let e of [...t.field]) t.field.includes(e) && (await this.damage(e, i, !0));
          break;
        case `res_zero_opp`:
          for (let t of this.opponents(e)) t.resCounter = 0;
          this.log(e.idx, `相手の共鳴カウンターを0にした`, `info`);
          break;
        case `repeat_last`: {
          let t = a.lastPlayable ? getCard(a.lastPlayable) : null;
          if (t && !(t.fx.play ?? []).some((e) => e[0] === `repeat_last`)) {
            let n = e.dp;
            for (let n of t.fx.play ?? []) n[0] !== `dp` && (await this.act(e, n, t));
            (e.dp > n && (e.dp = n),
              (t.fx.play ?? []).some((e) => e[0] === `dp`) &&
                this.log(e.idx, `重ね合わせ：${t.name}の点の部分は、もう一度は起きない`, `info`));
          }
          break;
        }
        case `noent`:
          a.noent = !0;
          break;
        case `zeno`: {
          let t = await this.pickMine(
            e,
            `zeno`,
            0,
            e.field.filter((e) => isDecayCard(getCard(e.card))),
          );
          t && (t.zeno = !0);
          break;
        }
        case `interfero`: {
          this.st(`try:interfero`);
          let t = (e.resGainedLast ?? 0) >= 2;
          (this.chk(
            e,
            n,
            t,
            `前のターンに共鳴カウンターが2以上増えた`,
            `前のターンに共鳴カウンターが増えたのは${e.resGainedLast ?? 0}`,
          ),
            t && ((e.dp += 1), this.st(`hit:interfero`)));
          break;
        }
        case `if_field`: {
          let r = t[1],
            i = e.field.some((e) => getCard(e.card).base.some((e) => r.includes(e)));
          (this.st(`try:if_${n.gen ? `merged` : n.id}`),
            i && this.st(`hit:if_${n.gen ? `merged` : n.id}`),
            t[2]?.length &&
              this.chk(
                e,
                n,
                i,
                `実験台に${r.map((e) => getCard(e).name).join(`か`)}がある`,
                `実験台に${r.map((e) => getCard(e).name).join(`か`)}がない`,
              ));
          for (let r of (i ? t[2] : t[3]) ?? []) await this.act(e, r, n);
          break;
        }
        case `dmg_device`: {
          let t = await this.pick(e, `damage`, i, (e) => getCard(e.card).type === `device`);
          t && (await this.damage(t, i, n.type === `experiment`));
          break;
        }
        case `buff_accel`:
        case `buff_pick`:
        case `buff_pick_hp`: {
          let a = await this.pickMine(
            e,
            `buff`,
            i,
            e.field.filter(
              (e) =>
                getCard(e.card).power !== null &&
                (r === `buff_accel`
                  ? hasFlag(getCard(e.card), `accel`)
                  : r === `buff_pick`
                    ? getCard(e.card).base.some((e) => t[2].includes(e))
                    : this.hp(e) >= t[2]),
            ),
          );
          if (!a) break;
          ((a.temp += i), (a.tempSrc ??= []).push(`${n.name} +${i}`));
          break;
        }
        case `retrigger`: {
          let t = e.field.filter((e) => getCard(e.card).fx.turn?.length),
            r = await this.pickMine(e, `retrigger`, 0, t);
          if (!r) break;
          await this.runFx(e, getCard(r.card).fx.turn, getCard(r.card), `${n.name}`, r.uid);
          break;
        }
        case `retrigger_dev`: {
          // 自分の装置1つの【毎ターン】をもう1回（この効果をもつ装置は選べない）
          let t = e.field.filter(
              (e) =>
                getCard(e.card).type === `device` &&
                this.turnActs(e).length &&
                !this.turnActs(e).some((e) => e[0] === `retrigger_dev`),
            ),
            r = await this.pickMine(e, `retrigger`, 0, t);
          if (!r) {
            this.log(e.idx, `${n.name}：もう1回起こせる装置がない`, `miss`);
            break;
          }
          await this.runFx(e, this.turnActs(r), getCard(r.card), `${n.name}`, r.uid);
          break;
        }
        case `temp`:
          await this.setTemp(this.s.temp + t[1], e, n);
          break;
        case `temp_set`:
          await this.setTemp(t[1], e, n);
          break;
        case `tmod_opp`: {
          let r = this.opponents(e).map((e) => e.idx),
            i = this.p(
              r.length === 1
                ? r[0]
                : await this.deciders[e.idx].chooseOpponent(this, e.idx, r, t[1] < 0 ? `cool` : `heat`),
            );
          ((i.tmods ??= []).push(t[1]),
            this.log(
              e.idx,
              `${n.name}：${i.name}の温度調整を${signed(t[1])}（次の${i.name}のターンの終わりまで。実験台の温度${this.benchTemp(i)}）`,
              `info`,
            ));
          break;
        }
        case `crit_up`:
        case `hot_down`: {
          let a = r === `crit_up` ? `crit` : `hot`,
            o = e.field.filter((e) => getCard(e.card).fx[a]),
            s = await this.pickMine(e, r, i, o);
          if (!s) {
            this.log(e.idx, `${n.name}：${a === `crit` ? `【臨界】` : `【高温】`}のカードがない`, `miss`);
            break;
          }
          ((s[a + `Add`] = (s[a + `Add`] ?? 0) + i),
            this.log(
              e.idx,
              `${this.uName(s)}は${a === `crit` ? `【臨界${this.critNum(s)}】` : `【高温${this.hotNum(s)}】`}になった`,
              `info`,
            ));
          break;
        }
        case `bounce_if_ord`: {
          if (!e.field.some((e) => e.ord && getCard(e.card).type === `particle`)) {
            this.chk(e, n, !1, ``, `自分の秩序相の粒子がいない`);
            break;
          }
          let t = await this.pick(e, `bounce_opp`, 0, (e) => getCard(e.card).type === `particle`);
          if (!t) break;
          let r = this.p(t.owner);
          (r.field.splice(r.field.indexOf(t), 1),
            r.hand.push(this.leaveId(t)),
            this.log(e.idx, `${this.uName(t)}を${r.name}の手札に戻した`, `attack`));
          break;
        }
        case `dmg_device_if_cond`: {
          if (!e.field.some((e) => e.cond && getCard(e.card).type === `particle`)) {
            this.chk(e, n, !1, ``, `自分の導通している粒子がいない`);
            break;
          }
          let t = await this.pick(e, `damage`, i, (e) => getCard(e.card).type === `device`);
          t && (await this.damage(t, i, n.type === `experiment`));
          break;
        }
        case `J_if_tle`: {
          let r = this.benchTemp(e) <= i;
          (this.chk(e, n, r, `自分の実験台の温度が${i}以下`, `自分の実験台の温度が${i}より高い`), r && (e.J += t[2]));
          break;
        }
        // 相手の粒子 i 体を、次のその人のターンの終わりまで攻撃できなくする
        case `stun_opp`: {
          let t = [];
          for (let r = 0; r < i; r++) {
            let r = await this.pick(e, `stun`, 0, (e) => getCard(e.card).type === `particle` && !t.includes(e));
            if (!r) break;
            (t.push(r),
              (r.noAtkT = 2),
              this.log(e.idx, `${n.name}：${this.uName(r)}は次の${this.p(r.owner).name}のターンの終わりまで攻撃できない`, `attack`));
          }
          t.length || this.log(e.idx, `${n.name}：止める相手の粒子がいない`, `miss`);
          break;
        }
        case `dmg_any_n`: {
          let r = [];
          for (let a = 0; a < i; a++) {
            let i = await this.pick(e, `damage`, t[2], (e) => !r.includes(e));
            if (!i) break;
            (r.push(i), await this.damage(i, t[2], n.type === `experiment`));
          }
          break;
        }
        case `dmg_any_if_cond`: {
          if (!e.field.some((e) => e.cond && getCard(e.card).type === `particle`)) {
            this.chk(e, n, !1, ``, `自分の導通している粒子がいない`);
            break;
          }
          let t = await this.pick(e, `damage`, i, () => !0);
          t && (await this.damage(t, i, n.type === `experiment`));
          break;
        }
        case `dmg_all_units`:
          for (let t of this.opponents(e))
            for (let e of [...t.field])
              [`particle`, `device`].includes(getCard(e.card).type) && (await this.damage(e, i, n.type === `experiment`));
          break;
        case `shield_one`: {
          let t = await this.pickMine(e, `shield`, 0, e.field.filter((e) => getCard(e.card).type === `particle`));
          t
            ? ((t.shieldT = 2), this.log(e.idx, `${this.uName(t)}は次の相手のターンの終わりまでダメージを受けない`, `info`))
            : this.log(e.idx, `${n.name}：守る粒子がいない`, `miss`);
          break;
        }
        case `shield_all`:
          ((e.shieldT = 2), this.log(e.idx, `${n.name}：次の相手のターンの終わりまで、自分の粒子・装置はダメージを受けない`, `info`));
          break;
        case `tmod_self`:
          ((e.tmods ??= []).push(i),
            (e.tmodKeep ??= []).push(i),
            this.log(e.idx, `${n.name}：自分の温度調整を${signed(i)}（次の自分のターンの終わりまで。実験台の温度${this.benchTemp(e)}）`, `info`));
          break;
        case `measure_ord`:
        case `measure_cond`: {
          let t = r === `measure_ord` ? `ord` : `cond`,
            a = await this.pickMine(e, `measure`, 0, e.field.filter((e) => e[t] && getCard(e.card).type === `particle`));
          if (!a) {
            this.chk(e, n, !1, ``, t === `ord` ? `自分の秩序相の粒子がいない` : `自分の導通している粒子がいない`);
            break;
          }
          ((e.dp += 1),
            (e.measureDp = (e.measureDp ?? 0) + 1),
            this.log(e.idx, `${this.uName(a)}で計測した（+1点）`, `dp`));
          break;
        }
        case `bounce_opp`: {
          let t = await this.pick(e, `bounce_opp`, 0, (e) => getCard(e.card).type === `particle`);
          if (!t) break;
          let r = this.p(t.owner);
          (r.field.splice(r.field.indexOf(t), 1),
            r.hand.push(this.leaveId(t)),
            this.log(e.idx, `${this.uName(t)}を${r.name}の手札に戻した`, `attack`));
          break;
        }
        case `J_if_tge`: {
          let r = this.benchTemp(e) >= i;
          (this.chk(e, n, r, `自分の実験台の温度が${i}以上`, `自分の実験台の温度が${i}より低い`), r && (e.J += t[2]));
          break;
        }
        case `dp_if_tle`: {
          let r = this.benchTemp(e) <= i;
          (this.chk(e, n, r, `自分の実験台の温度が${i}以下`, `自分の実験台の温度が${i}より高い`),
            r && ((e.dp += t[2]), this.log(e.idx, `${n.name}：DP+${t[2]}`, `dp`)));
          break;
        }
        case `dp_if_ord`: {
          let r = e.field.filter((e) => e.ord).length >= i;
          (this.chk(e, n, r, `秩序相のカードが${i}枚以上`, `秩序相のカードが${i}枚より少ない`),
            r && ((e.dp += t[2]), this.log(e.idx, `${n.name}：DP+${t[2]}`, `dp`)));
          break;
        }
        case `draw_if_cooling`: {
          let t = this.benchAdj(e) < 0;
          (this.chk(e, n, t, `自分の温度調整がマイナス`, `自分の温度調整がマイナスではない`), t && this.draw(e, i));
          break;
        }
        case `purge_ent`:
        case `purge_ent_any`:
          for (let t = 0; t < i; t++) {
            let t = e.discard.indexOf(`ENT`);
            if (t >= 0) e.discard.splice(t, 1);
            else {
              if (((t = e.deck.indexOf(`ENT`)), t < 0)) break;
              e.deck.splice(t, 1);
            }
          }
          break;
        case `transform`: {
          let n = await this.pickMine(
            e,
            `transform`,
            0,
            e.field.filter((e) => getCard(e.card).base.includes(t[1])),
          );
          n && ((n.card = t[2]), (n.dmg = 0));
          break;
        }
        case `series`: {
          let n = 0;
          for (let t = e.hand.length - 1; t >= 0; t--)
            e.hand[t] === `N01` && (e.hand.splice(t, 1), e.played.push(`N01`), n++);
          e.J += (1 + (typeof t[1] == `number` ? t[1] : 1)) * n;
          break;
        }
        case `J_if_atk_last`: {
          let t = !!e.atkLast;
          (this.chk(e, n, t, `前のターンに攻撃した`, `前のターンに攻撃していない`), t && (e.J += i));
          break;
        }
        case `dp_if_res2`: {
          let t = (a.resGained ?? 0) >= 2;
          (this.chk(
            e,
            n,
            t,
            `このターン共鳴カウンターが2以上増えた`,
            `このターン共鳴カウンターが増えたのは${a.resGained ?? 0}`,
          ),
            t && (e.dp += i));
          break;
        }
        case `draw_if_waves_last`: {
          let t = e.wavesLast >= 2;
          (this.chk(e, n, t, `前のターンに波を2枚以上出した`, `前のターンの波が2枚未満`),
            t && this.draw(e, i));
          break;
        }
        case `J_if_decayunit`: {
          let t = e.field.some((e) => isDecayCard(getCard(e.card)));
          (this.chk(e, n, t, `実験台に半減期の粒子がある`, `実験台に半減期の粒子がない`), t && (e.J += i));
          break;
        }
        case `dmg_by_count`: {
          let n = t[1],
            r = e.field.filter((e) => getCard(e.card).base.some((e) => n.includes(e))).length + 1,
            i = await this.pick(e, `damage`, r, (e) => getCard(e.card).type === `particle`);
          i && (await this.damage(i, r, !0));
          break;
        }
        case `dmg_device_pierce`: {
          let t = await this.pick(e, `damage`, i, (e) => getCard(e.card).type === `device`);
          t && (await this.damage(t, i, !1));
          break;
        }
        case `observe_own`:
          for (let t = 0; t < i; t++) {
            let t = await this.pickMine(
              e,
              `observe`,
              0,
              e.field.filter((e) => e.sp),
            );
            if (!t) break;
            (await this.collapse(t, e.idx), (e.J += 1), this.log(e.idx, `観測のボーナス：+1J`, `info`));
          }
          break;
        case `observe_opp`: {
          let t = await this.pick(e, `weaken`, i, (e) => !!e.sp);
          t && (await this.collapse(t, e.idx));
          break;
        }
        case `bounce`: {
          let t = await this.pickMine(e, `bounce`, 0, [...e.field]);
          if (!t) break;
          (e.field.splice(e.field.indexOf(t), 1), e.hand.push(this.leaveId(t)));
          break;
        }
        case `J_if_dupe`: {
          let t = e.field.map((e) => this.uName(e));
          t.some((e, n) => t.indexOf(e) !== n) && (e.J += i);
          break;
        }
        case `dp_if_superpos`: {
          let t = e.field.some((e) => e.sp);
          (this.chk(e, n, t, `実験台に未確定の粒子がある`, `実験台に未確定の粒子がない`), t && (e.dp += i));
          break;
        }
        case `J_if_superpos`: {
          let t = e.field.some((e) => e.sp);
          (this.chk(e, n, t, `実験台に未確定の粒子がある`, `実験台に未確定の粒子がない`), t && (e.J += i));
          break;
        }
        case `delay`:
          (e.pend ??= []).push({ left: i, acts: t[2], src: n.id });
          break;
        case `tick`: {
          if (this.lawKey() === `c_fixed`) {
            this.log(e.idx, `光速度不変の原理：カードの効果では予約を早められない`, `law`);
            break;
          }
          let t = e.pend ?? [];
          e.pend = [];
          for (let n of t)
            (--n.left,
              n.left > 0
                ? e.pend.push(n)
                : (this.log(e.idx, `${getCard(n.src).name}の【予約】が早まって起きた`, `info`),
                  await this.runFx(e, n.acts, getCard(n.src), `【予約】`, null),
                  this.pendFired(e)));
          break;
        }
        case `J_if_pending`:
          e.pend?.length && (e.J += i);
          break;
        case `pending_now`: {
          if (!e.pend?.length) break;
          if (this.lawKey() === `c_fixed`) {
            this.log(e.idx, `光速度不変の原理：カードの効果では予約を早められない`, `law`);
            break;
          }
          let t = 0,
            n = this.deciders[e.idx];
          if (e.pend.length > 1 && n.chooseOption) {
            let r = (e) => {
                let t = /【予約\d*】([^【]*)/.exec(getCard(e.src).text);
                return t
                  ? t[1].trim().replace(/。$/, ``)
                  : e.acts
                      .map((e) =>
                        e[0] === `J`
                          ? `+${e[1]}J`
                          : e[0] === `draw`
                            ? `カードを${e[1]}枚引く`
                            : e[0] === `dp`
                              ? `DP+${e[1]}`
                              : String(e[0]),
                      )
                      .join(`、`);
              },
              i = e.pend.map((e) => `${getCard(e.src).name}：${r(e)}（あと${e.left}ターン）`);
            t = Math.max(
              0,
              Math.min(
                e.pend.length - 1,
                await n.chooseOption(
                  this,
                  e.idx,
                  i,
                  `pending`,
                  e.pend.map((e) => e.src),
                ),
              ),
            );
          }
          let r = e.pend.splice(t, 1)[0];
          (await this.runFx(e, r.acts, getCard(r.src), `【予約】`, null), this.pendFired(e));
          break;
        }
        case `mass_to_J`:
        case `nova`: {
          let n = e.field.filter((e) => getCard(e.card).type === `particle`),
            i = await this.pickMine(e, r === `nova` ? `nova` : `mass`, 0, n);
          if (!i) break;
          let a = this.power(i),
            o = (a + this.hp(i)) * (r === `mass_to_J` && typeof t[1] == `number` ? t[1] : 1);
          if ((e.field.splice(e.field.indexOf(i), 1), r === `mass_to_J`)) e.J += o;
          else {
            let n = Math.min(a, typeof t[1] == `number` ? t[1] : 99);
            for (let t of this.opponents(e))
              for (let e of [...t.field])
                [`particle`, `device`].includes(getCard(e.card).type) && (await this.damage(e, n, !0));
          }
          break;
        }
        case `dp_if_heavy`: {
          let t = e.field.some((e) => getCard(e.card).type === `particle` && this.hp(e) >= 5);
          (this.chk(e, n, t, `実験台に耐久5以上の粒子がある`, `実験台に耐久5以上の粒子がない`),
            t && (e.dp += i));
          break;
        }
        case `gain_card`:
          for (let n = 0; n < t[2]; n++) e.hand.push(t[1]);
          break;
        case `ent_opp`: {
          let t = this.opponents(e);
          if (!t.length) break;
          let n =
            t.length === 1
              ? t[0]
              : this.p(
                  await this.deciders[e.idx].chooseOpponent(
                    this,
                    e.idx,
                    t.map((e) => e.idx),
                    `ent`,
                  ),
                );
          this.gainEnt(n, i, !0);
          break;
        }
        case `pay`: {
          let r = e.J >= i;
          if ((this.chk(e, n, r, `${i}J 払った`, `${i}J 足りない`), r)) {
            e.J -= i;
            for (let r of t[2] ?? []) await this.act(e, r, n);
          }
          break;
        }
        // ---- 有機：官能基 ----
        case `attach`:
          await this.grpAttach(e, n);
          break;
        case `grp_off`: {
          let t = this.opponents(e).flatMap((e) => e.field.filter((e) => e.grps?.length && e.grpOff === void 0)),
            r = await this.pickMine(e, `grp_off`, n, t);
          if (!r) {
            this.log(e.idx, `官能基の付いた相手の物質がない`, `miss`);
            break;
          }
          ((r.grpOff = 1), (r.grpOffTill = r.owner), this.log(e.idx, `${this.uName(r)}の官能基は、次の${this.p(r.owner).name}のターンの終わりまではたらかない`, `play`));
          break;
        }
        case `grp_swap`: {
          let t = [];
          for (let n of e.field)
            for (let r of e.field)
              if (n.uid < r.uid)
                for (let i of n.grps ?? [])
                  for (let a of r.grps ?? [])
                    !this.grpLocked(n, i) && !this.grpLocked(r, a) && this.grpFits(n, a.g, i) && this.grpFits(r, i.g, a) && t.push({ n, r, i, a });
          if (!t.length) {
            this.log(e.idx, `交換できる官能基がない`, `miss`);
            break;
          }
          let i =
            t.length === 1 || !this.deciders[e.idx].chooseOption
              ? 0
              : await this.deciders[e.idx].chooseOption(
                  this,
                  e.idx,
                  t.map(({ n: e, r: t, i: n, a: r }) => `${this.uName(e)}の${this.grpName(n)} ⇔ ${this.uName(t)}の${this.grpName(r)}`),
                  `grp_swap`,
                  t.map(({ n: e, r: t, i: n, a: r }) => ({ a: e.uid, b: t.uid, x: n.id, y: r.id })),
                ),
            { n: a, r: o, i: c, a: l } = t[Math.max(0, Math.min(t.length - 1, i ?? 0))];
          ((a.grps[a.grps.indexOf(c)] = l), (o.grps[o.grps.indexOf(l)] = c));
          this.log(e.idx, `${this.uName(a)}と${this.uName(o)}の官能基を交換した`, `play`);
          break;
        }
        case `grp_ox`:
          await this.grpChange(e, { CHO: `COOH` }, n, `grp_ox`);
          break;
        case `grp_red`:
          await this.grpChange(e, { NO2: `NH2`, COOH: `CHO` }, n, `grp_red`);
          break;
        case `grp_prot`: {
          let t = await this.pickMine(e, `grp_prot`, n, e.field.filter((e) => e.grps?.length));
          if (!t) {
            this.log(e.idx, `官能基の付いた自分の物質がない`, `miss`);
            break;
          }
          ((t.grpProt = e.idx), this.log(e.idx, `${this.uName(t)}の官能基は、次の相手のターンの終わりまで外されず、変えられない`, `play`));
          break;
        }
        case `grp_remove`: {
          let t = [];
          for (let n of this.opponents(e)) for (let r of n.field) for (let n of r.grps ?? []) this.grpLocked(r, n) || t.push({ u: r, x: n });
          let r = await this.grpPick(e, `grp_remove`, t);
          if (!r) {
            this.log(e.idx, `外せる官能基がない`, `miss`);
            break;
          }
          this.grpGuard(r.u, e) || this.grpDrop(r.u, r.x, `脱離反応`);
          break;
        }
        case `sep5`: {
          let t = [];
          for (let n = 0; n < 5; n++) {
            !e.deck.length && e.discard.length && this.refill(e);
            if (!e.deck.length) break;
            t.push(e.deck.pop());
          }
          if (!t.length) break;
          let r =
              t.length === 1 || !this.deciders[e.idx].chooseOption
                ? 0
                : await this.deciders[e.idx].chooseOption(this, e.idx, t.map((e) => getCard(e).name), `sep5`, t),
            i = Math.max(0, Math.min(t.length - 1, r ?? 0));
          (e.hand.push(t[i]), t.splice(i, 1), e.discard.push(...t), this.log(e.idx, `分液ろうと：5枚から1枚を手札に加え、残りを捨て札にした`, `info`));
          break;
        }
        case `dp_if_grp`: {
          let g = new Set(e.field.flatMap((e) => this.grpOn(e)));
          g.size >= i && ((e.dp += t[2] ?? 1), this.log(e.idx, `NMR装置：官能基が${g.size}種類（+${t[2] ?? 1}点）`, `dp`));
          break;
        }
        case `J_if_bare`:
          e.field.some((e) => this.grpSlots(e) > 0 && !e.grps?.length) && (e.J += i);
          break;
        // テーマを助ける常設カード（2026-12-25）
        case `tmp_hp_grp`:
        case `tmp_hp_chain`: {
          let g = r === `tmp_hp_grp`,
            c = e.field.filter((u) => (g ? u.grps?.length : this.polyLen(u) >= 2)),
            u = await this.pickMine(e, g ? `tmp_hp_grp` : `tmp_hp_chain`, i, c);
          if (!u) break;
          let n = g ? i : this.polyLen(u) >= 4 ? 2 : 1;
          ((u.inHp = (u.inHp ?? 0) + n), (u.inHpT = 2), this.log(e.idx, `${this.uName(u)}の耐久+${n}（次の相手のターンの終わりまで）`, `info`));
          break;
        }
        case `grp_disc`:
          ((this.t.grpDisc = (this.t.grpDisc ?? 0) + i), this.log(e.idx, `このターン、次に買う官能基の値段−${i}J`, `info`));
          break;
        case `J_if_dev`:
          e.field.filter((e) => getCard(e.card).type === `device`).length >= i && (e.J += t[2] ?? 2);
          break;
        default:
          if (typeof r == `string` && r.startsWith(`in_`)) {
            await this.inAct(e, t, n);
            break;
          }
          if (typeof r == `string` && r.startsWith(`ec_`)) {
            await this.ecAct(e, t, n);
            break;
          }
          if (typeof r == `string` && r.startsWith(`kn_`)) {
            await this.knAct(e, t, n);
            break;
          }
          if (typeof r == `string` && r.startsWith(`sg_`)) {
            await this.sgAct(e, t, n);
            break;
          }
          console.warn(`unknown action`, r, o);
      }
    }
    async collapse(e, t) {
      let n = getCard(e.card);
      if (!e.sp || !n.fx.states) return;
      let r = this.p(e.owner),
        i =
          n.fx.states.length === 1
            ? n.fx.states[0]
            : await this.deciders[t].chooseState(this, t, e, n.fx.states, t === e.owner);
      ((e.sp = void 0),
        (e.orig = n.id),
        (e.card = i),
        this.log(r.idx, `${n.name}が「${getCard(i).name}」に確定した`, `info`),
        this.lawKey() === `schrod` &&
          (this.draw(r, 1), this.log(r.idx, `シュレーディンガー方程式：確定したので1枚引いた`, `law`)),
        this.hasFlagP(r, `entangle`) &&
          ((this.t.ent2 ??= {}),
          (this.t.ent2[r.idx] ?? 0) < 2 &&
            ((this.t.ent2[r.idx] = (this.t.ent2[r.idx] ?? 0) + 1), this.draw(r, 1))));
      let a = e.entangle === void 0 ? void 0 : r.field.find((t) => t.uid === e.entangle);
      if (((e.entangle = void 0), a?.sp && getCard(a.card).fx.states)) {
        a.entangle = void 0;
        let e = n.fx.states.indexOf(i),
          t = getCard(a.card).fx.states,
          o = t[((e < 0 ? 0 : e) ^ 1) % t.length],
          c = getCard(a.card);
        ((a.sp = void 0),
          (a.orig = c.id),
          (a.card = o),
          this.log(r.idx, `もつれ：${c.name}は「${getCard(o).name}」に確定した`, `info`));
        for (let e of getCard(o).fx.onset ?? [])
          if (e[0] === `selfdestroy`) {
            let e = r.field.indexOf(a);
            e >= 0 && (r.field.splice(e, 1), this.toDiscard(r, c.id));
          } else await this.act(r, e, getCard(o));
      }
      for (let t of getCard(i).fx.onset ?? [])
        if (t[0] === `selfdestroy`) {
          let t = r.field.indexOf(e);
          t >= 0 && (r.field.splice(t, 1), this.toDiscard(r, n.id));
        } else await this.act(r, t, getCard(i));
    }
    stateScore(e) {
      let t = getCard(e);
      return (
        (t.power ?? 0) +
        ((t.power ?? 0) >= 3 ? 2.5 : 0) +
        0.4 * (t.hp ?? 0) +
        1.5 * (t.fx.turn?.length ?? 0) +
        (t.fx.onset?.length ?? 0)
      );
    }
    addRes(e, t, n) {
      let r = e.resCounter ?? 0;
      e.resCounter = Math.max(0, Math.min(this.s.params.resCap ?? 5, r + t));
      let i = e.resCounter - r;
      (i > 0 && e === this.cur && (this.t.resGained = (this.t.resGained ?? 0) + i),
        n && e === this.cur && (this.t.resTrail ??= []).push(`${n}${i >= 0 ? `+` : `−`}${Math.abs(i)}`));
    }
    resonant(e) {
      return this.t.resonateAll
        ? !0
        : this.t.noRes
          ? !1
          : this.t.waves >= 1 || this.opponents(e).some((e) => (e.wavesLast ?? 0) >= 1)
            ? !0
            : this.t.waves === 0 && this.hasFlagP(e, `speaker`);
    }
    async cancelled(e, t) {
      if (this.lawKey() === `fermat_never`) return !1;
      for (let n of this.opponents(e)) {
        let r = (n.ambush ?? []).findIndex((e) => [`cancel`, `cancel_draw2`].includes(getCard(e).fx.react ?? ``));
        if (
          r >= 0 &&
          this.lawKey() !== `no_cancel` &&
          (await this.deciders[n.idx].wantsCancel(this, n.idx, e.idx, t.id))
        ) {
          let [e] = n.ambush.splice(r, 1);
          return (
            getCard(e).fx.react === `cancel_draw2` && this.draw(n, 2),
            this.log(n.idx, `${getCard(e).name}で${t.name}を打ち消した`, `cancel`),
            !0
          );
        }
        if (
          this.hasFlagP(n, `nc`) &&
          !n.ncUsed &&
          (await this.deciders[n.idx].wantsCancel(this, n.idx, e.idx, t.id))
        )
          return (
            (n.ncUsed = !0),
            this.log(n.idx, `ノイズキャンセラーで${t.name}を打ち消した`, `cancel`),
            !0
          );
      }
      return !1;
    }
    // 条件つきの常設カード（fx.need）：条件を満たしていないときの理由（満たしていれば空の文字）
    playBlock(e, t) {
      let n = getCard(t).fx?.need;
      return !n
        ? ``
        : n === `grp`
          ? e.field.some((u) => u.grps?.length) ? `` : `官能基の付いた自分の物質がない`
          : n === `chain2`
            ? e.field.some((u) => this.polyLen(u) >= 2) ? `` : `長さ2以上の自分の鎖がない`
            : n === `link`
              ? this.t?.linked?.[e.idx] ? `` : `このターンに、まだ単量体をつないでいない`
              : n === `sol`
                ? this.t?.inSolMade?.[e.idx] ? `` : `このターンに、まだ自分の水溶液ができていない`
                : n === `ppt`
                  ? e.field.some((u) => u.bk?.p.length) ? `` : `自分のビーカーに沈殿がない`
                  : n === `xl`
                    ? this.opponents(e).some((q) => q.field.some((u) => u.xl && u.xl !== `T` && !hasFlag(getCard(u.card), `untargetable`))) ? `` : `相手に架橋された鎖がない`
                    : n.startsWith(`ec_`)
                      ? this.ecNeed(e, n)
                      : n.startsWith(`kn_`)
                        ? this.knNeed(e, n)
                        : ``;
    }
    usedOnceAlready(e, t) {
      let n = getCard(t);
      return hasFlag(n, `once_game`) && (e.usedOnce ?? []).includes(n.name);
    }
    async play(e) {
      let t = this.cur,
        r = t.hand[e];
      if (r === void 0) throw Error(`no such card`);
      let i = getCard(r);
      // 無機：イオンは、入れられるビーカー（か空いている所）がないと出せない
      if (i.fx.ion && !this.inIonTargets(t, i.fx.ion).length) throw Error(`入れられるビーカーがない（実験台がいっぱい）`);
      if (i.type === `entropy` || i.type === `junk` || i.type === `paper`)
        throw Error(`このカードは出せない`);
      if (i.fx.play?.[0]?.[0] === `discard` && t.hand.length <= 1)
        throw Error(`捨てる手札がないので使えない`);
      if (this.usedOnceAlready(t, r)) throw Error(`1試合に1回まで（もう使った）`);
      if (this.playBlock(t, r)) throw Error(this.playBlock(t, r));
      (hasFlag(i, `once_game`) && (t.usedOnce ??= []).push(i.name),
        i.fx.react &&
          ((t.ambush ??= []).push(i.id),
          this.log(t.idx, `${i.name}を待ちぶせに置いた（相手の次のターンの間）`, `info`)));
      let a = this.t;
      if ((t.hand.splice(e, 1), i.type === `law`)) {
        (this.s.law !== null && this.s.lawOwner !== null && this.p(this.s.lawOwner).discard.push(this.s.law),
          (this.s.law = i.id),
          (this.s.lawOwner = t.idx),
          this.log(t.idx, `法則「${i.name}」を置いた`, `law`),
          await this.step([i.id]));
        return;
      }
      if ((this.log(t.idx, `${i.name}を出した`, `play`), await this.step([i.id]), i.type === `experiment`)) {
        for (let e of this.opponents(t))
          this.hasFlagP(e, `antenna_all`)
            ? this.draw(e, 1)
            : this.hasFlagP(e, `antenna`) && !a.ant[e.idx] && ((a.ant[e.idx] = !0), this.draw(e, 1));
        if (await this.cancelled(t, i)) {
          t.played.push(i.id);
          return;
        }
        // 電気化学：電解槽・ファラデーの法則・イオン交換膜法★
        this.ecOn() && (await this.ecOnExp(t, i));
      }
      let o = i.fx.resCost ?? 1,
        c = isWaveCard(i) && !!i.fx.res && !this.t.noRes && (t.resCounter ?? 0) >= o,
        u = t.resCounter ?? 0;
      if (
        (c && ((t.resCounter = u - o), (this.t.resTrail ??= []).push(`共鳴で−${o}`)),
        isWaveCard(i) && i.fx.res && (this.st(`try:resonance`), c && this.st(`hit:resonance`)),
        isUnitCard(i))
      ) {
        if (
          this.lawKey() === `pauli` &&
          i.type === `particle` &&
          (i.base.some((e) => ATOM_PARTICLE_IDS.has(e)) || i.fx.lvMax !== void 0) &&
          t.field.some((e) => e.card === i.id)
        ) {
          (t.discard.push(i.id), this.log(t.idx, `パウリの排他原理で出せなかった`, `law`));
          return;
        }
        // 無機：イオンは、ビーカーに入れる（新しいビーカー・自分のビーカー・相手のビーカー）
        if (i.fx.ion) {
          (await this.inPlayIon(t, i), (a.plays = (a.plays ?? 0) + 1));
          return;
        }
        // 電気化学：金属は、実験台の金属か手札の金属と組んで電池にするか、1枚だけで置く
        if (this.ecOn() && ecIsMetal(i.id)) {
          (await this.ecPlayMetal(t, i), (a.plays = (a.plays ?? 0) + 1));
          return;
        }
        // 高分子：単量体は、新しく出すか、自分の鎖につなぐかを選ぶ
        if (i.fx.poly && (await this.polyTryLink(t, i))) {
          a.plays = (a.plays ?? 0) + 1;
          return;
        }
        if (t.field.length >= this.fieldCap()) throw Error(`実験台がいっぱい`);
        let e = {
          uid: this.s.uidNext++,
          card: i.grpBase ?? i.id,
          owner: t.idx,
          dmg: 0,
          accel: 0,
          temp: 0,
          debuff: 0,
          born: this.s.round,
          zeno: !1,
          sp: hasFlag(i, `superpos`) || void 0,
          lv:
            this.s.params.qLevels && i.fx.lvMax !== void 0 ? Math.min(i.fx.lvMax, i.fx.lvStart ?? 0) : void 0,
        };
        // 有機：合成で官能基を引きついだカードは、官能基が付いたまま出る（「付けたとき」の効果は起きない）
        i.grpIds && (e.grps = i.grpIds.map((e) => ({ id: e, g: [...(groupsOf(e) ?? [])] })));
        // 高分子：鎖のカードは、つながったまま出る（「出したとき」の効果は起きない）。ブロック共重合の鎖はもうつなげない
        i.polyIds && ((e.card = i.polyIds[0]), (e.chain = [...i.polyIds]), i.polyFlags.includes(`b`) && (e.block = !0), i.polyFlags.includes(`T`) && (e.xl = `T`));
        !i.polyIds && getCard(e.card).parents && getCard(e.card).field === `poly` && getCard(e.card).type === `particle` && (e.chain = [e.card]);
        hasFlag(i, `poly_haste`) && (e.hasteR = this.s.round);
        // 反応速度論：物質は出すと反応が始まる（進み0の原料）
        this.knOn() && knIsSub(e.card) && this.knInit(e);
        // 高分子：PETボトルの発明の★（実験台を離れたあと、もう一度出したとき2枚引く）。大合成は、前に実験台に出たことがあれば「出し直し」
        if (e.chain) {
          let n = e.chain.filter((e) => /^D\d/.test(e));
          (i.polyIds || n.some((e) => (t.polySeen ?? []).includes(e))) && e.chain.some((e) => hasFlag(getCard(e), `poly_redeploy_draw2`)) && (this.draw(t, 2), this.log(t.idx, `PETボトルの発明：出し直したので2枚引いた`, `info`));
          for (let e of n) (t.polySeen ??= []).includes(e) || t.polySeen.push(e);
        }
        if (this.isMagnet(i)) {
          let n = this.deciders[t.idx],
            r = n.choosePlacement
              ? await n.choosePlacement(this, t.idx, i.id)
              : { pole: `N`, pos: t.field.length };
          ((e.pole = r.pole === `S` ? `S` : `N`),
            t.field.splice(Math.max(0, Math.min(t.field.length, r.pos)), 0, e),
            this.log(t.idx, `${i.name}を${e.pole}極で置いた`, `info`));
        } else if (this.fieldRule() === `fluid`) {
          let n = this.deciders[t.idx],
            r = n.choosePlacement
              ? await n.choosePlacement(this, t.idx, i.id)
              : { pole: `N`, pos: t.field.length };
          (t.field.splice(Math.max(0, Math.min(t.field.length, r.pos)), 0, e),
            this.log(
              t.idx,
              `${i.name}を左から${Math.max(0, Math.min(t.field.length - 1, r.pos)) + 1}番目に置いた`,
              `info`,
            ));
        } else t.field.push(e);
        hasFlag(i, `quark`) &&
          !t.quarkDone &&
          t.field.filter((e) => getCard(e.card).base.includes(`A08`)).length >= 3 &&
          ((t.quarkDone = !0),
          (t.dp += 2),
          this.st(`hit:quark3`),
          this.log(t.idx, `クォークが3つそろった（+2点）`, `dp`));
      } else
        (!hasFlag(i, `exhaust`) && !hasFlag(i, `vanish`) && t.played.push(i.id),
          (i.fx.play ?? []).some((e) => e[0] === `repeat_last`) || (a.lastPlayable = i.id));
      let d = isUnitCard(i) ? ([...t.field].sort((e, t) => t.uid - e.uid)[0] ?? null) : null,
        f = d?.uid ?? null;
      (this.s.temp !== void 0 && isUnitCard(i) && (await this.phaseCheck()),
        this.sgOn() && isUnitCard(i) && (await this.sgAfterPlace(t), this.sgFxFlush(t, `UL2`, `浸透圧`)),
        (a.plays = (a.plays ?? 0) + 1),
        await this.runFx(t, i.fx.play, i, isUnitCard(i) ? `出したとき` : ``, f),
        c &&
          ((a.resHappened = !0),
          (a.resCount = (a.resCount ?? 0) + 1),
          this.log(t.idx, `共鳴！（共鳴カウンターを${o}使った）`, `res`),
          await this.runFx(t, i.fx.res, i, `【共鳴】`, f),
          this.lawKey() === `res_J` &&
            ((t.J += 1), this.log(t.idx, `重ね合わせの原理：共鳴したので+1J`, `law`))),
        isWaveCard(i) &&
          (this.addRes(t, i.fx.resGain ?? 1, `${i.name}を出したので`),
          this.log(
            t.idx,
            `共鳴カウンター ${u}→${t.resCounter}（${c ? `共鳴で−${o}、` : ``}出したので+${(t.resCounter ?? 0) - (u - (c ? o : 0))}${(t.resCounter ?? 0) === (this.s.params.resCap ?? 5) ? `・上限${this.s.params.resCap ?? 5}` : ``}）`,
            `info`,
          )),
        isWaveCard(i) && ((a.waves += 1), a.waves === 2 && this.lawKey() === `huygens` && (t.J += 1)),
        await this.induce(isUnitCard(i) ? `unit` : i.type === `experiment` ? `experiment` : `energy`, {
          unit: isUnitCard(i) ? d : null,
          card: i.id,
        }));
    }
    // ---- 物性（場の温度・秩序相・導通） ----
    // 自分の温度調整：実験台の冷凍機・電気炉などの合計＋急冷・クエンチ
    benchAdj(e) {
      let t = 0;
      for (let n of e.field) t += getCard(n.card).fx.tadj ?? 0;
      for (let n of e.tmods ?? []) t += n;
      return t;
    }
    // 自分の実験台の温度＝場の温度＋自分の温度調整（0〜10）
    benchTemp(e, t = this.s.temp) {
      return Math.max(0, Math.min(10, (t ?? 5) + this.benchAdj(e)));
    }
    // 【臨界】の数字（4より大きくならない）／【高温】の数字（6より小さくならない）。もたないカードは null
    critNum(e) {
      let t = getCard(e.card).fx.crit;
      return t
        ? Math.min(4, t.n + (e.critAdd ?? 0) + +(this.lawKey() === `bcs`) + +this.hasFlagP(this.p(e.owner), `team_crit1`))
        : null;
    }
    hotNum(e) {
      let t = getCard(e.card).fx.hot;
      return t
        ? Math.max(6, t.n - (e.hotAdd ?? 0) - +(this.lawKey() === `band`) - +this.hasFlagP(this.p(e.owner), `team_hot1`))
        : null;
    }
    phasePow(e) {
      return e.cond ? (getCard(e.card).fx.hot?.pow ?? 0) : 0;
    }
    // 秩序相の耐久、協力現象（秩序相の粒子が3体以上）、マティーセンの法則
    phaseHp(e) {
      let t = getCard(e.card),
        n = 0;
      return (
        e.ord &&
          ((n += t.fx.crit?.hp ?? 0),
          t.type === `particle` && this.cooperating(this.p(e.owner)) && (n += this.s.params.solidCoop ?? 0)),
        (t.type === `particle` || t.type === `device`) && (n += 2 * this.p(e.owner).field.filter((e) => hasFlag(getCard(e.card), `team_hp2`)).length),
        this.lawKey() === `matthiessen` && t.type === `particle` && !e.ord && !e.cond && (n += 1),
        n
      );
    }
    // CPU が使う、物性のカードの値うち（温度調整と、秩序相・導通の効果の分）
    phaseUnitValue(e, t) {
      let n = Math.abs(t.fx.tadj ?? 0) * 1.5;
      return (
        e.ord && (n += 2 * +(t.type === `particle`) + (t.fx.crit?.turn?.length ?? 0) * 1.5 + 2 * +!!t.fx.crit?.guard),
        e.cond && (n += (t.fx.hot?.turn?.length ?? 0) * 1.5),
        n
      );
    }
    cooperating(e) {
      return e.field.filter((e) => e.ord && getCard(e.card).type === `particle`).length >= 3;
    }
    phaseHidden(e) {
      let t = getCard(e.card).fx.crit;
      return !!t?.hide || (!!t?.noexp && this.actCard?.type === `experiment`);
    }
    // 物性の攻撃のダメージ+：導通の【攻撃+】、装置への攻撃+（前の版）、サイリスタ（自分の粒子）、pn接合の★
    phaseDevAtk(e, t) {
      if (this.s.temp === void 0) return 0;
      let n = getCard(e.card),
        r = e.cond ? (n.fx.hot?.atk ?? 0) + (getCard(t.card).type === `device` ? (n.fx.hot?.devAtk ?? 0) : 0) : 0;
      return (
        n.type === `particle` &&
          (r += this.p(e.owner).field.filter((e) => e.cond && getCard(e.card).fx.hot?.teamAtk).length),
        hasFlag(n, `atk_plus`) && (r += 1),
        r
      );
    }
    coilGuard(e) {
      return e.field.some((e) => e.ord && getCard(e.card).fx.crit?.guard);
    }
    turnActs(e) {
      let t = getCard(e.card).fx;
      return [...(t.turn ?? []), ...((e.ord && t.crit?.turn) || []), ...((e.cond && t.hot?.turn) || [])];
    }
    onPhase = null;
    async setTemp(e, t, n) {
      let r = this.s.temp,
        i = Math.max(0, Math.min(10, e));
      (this.log(t.idx, `${n.name}：場の温度 ${r}→${i}`, `temp`),
        i !== r && ((this.s.temp = i), this.onPhase?.({ kind: `temp`, from: r, to: i, src: n.id ?? null })),
        await this.phaseCheck());
    }
    // 周の終わり：場の温度が室温（5）へ戻る。ここで壊れたカードは、だれの点にもならない
    async roomReturn() {
      let e = this.s.temp,
        room = this.s.params.solidRoom ?? 5;
      if (e === void 0 || e === room) return;
      let t = (this.s.params.solidReturn ?? 1) + +(this.lawKey() === `newtoncool`),
        n = e < room ? Math.min(room, e + t) : Math.max(room, e - t);
      if (n === e) return;
      this.natural = !0;
      try {
        ((this.s.temp = n),
          this.log(this.cur.idx, `${this.s.params.solidReturnEach ? `ターンの終わり` : `周の終わり`}：場の温度が室温へ戻る ${e}→${n}`, `temp`),
          this.onPhase?.({ kind: `temp`, from: e, to: n, src: null }),
          await this.phaseCheck());
      } finally {
        this.natural = !1;
      }
    }
    // 温度が変わるたびに、秩序相・導通になる／失うを判定する（変わらなくなるまでくり返す）
    async phaseCheck() {
      if (this.s.temp === void 0 || this.phasing) return;
      this.phasing = !0;
      try {
        for (let e = 0; e < 60; e++) {
          let e = this.nextPhaseChange();
          if (!e) break;
          await this.phaseFlip(...e);
        }
      } finally {
        this.phasing = !1;
      }
    }
    nextPhaseChange() {
      for (let e of this.s.players) {
        if (!e.field.length) continue;
        let t = this.benchTemp(e);
        for (let n of e.field) {
          let r = this.critNum(n);
          if (r !== null && t <= r != !!n.ord) return [e, n, `ord`, t <= r];
          if (((r = this.hotNum(n)), r !== null && t >= r != !!n.cond)) return [e, n, `cond`, t >= r];
        }
      }
      return null;
    }
    async phaseFlip(e, t, n, r) {
      let i = getCard(t.card),
        a = n === `ord`,
        o = this.lawKey();
      if (((t[n] = r), r)) {
        (this.log(e.idx, `${i.name}が${a ? `秩序相になった` : `導通した`}`, `phase`),
          this.onPhase?.({ kind: a ? `order` : `conduct`, uid: t.uid }),
          a &&
            i.fx.crit.first &&
            !e.firstOrder &&
            ((e.firstOrder = !0),
            (e.dp += i.fx.crit.first),
            this.log(e.idx, `${i.name}：はじめて秩序相になった（+${i.fx.crit.first}点）`, `dp`)),
          !a &&
            i.fx.hot?.first &&
            !e.firstCond &&
            ((e.firstCond = !0),
            (e.dp += i.fx.hot.first),
            this.log(e.idx, `${i.name}：はじめて導通した（+${i.fx.hot.first}点）`, `dp`)),
          a &&
            o === `landau` &&
            (e === this.cur ? (e.J += 1) : (e.nextJ += 1), this.log(e.idx, `ランダウの相転移理論：+1J`, `law`)),
          !a &&
            o === `fermidirac` &&
            (e === this.cur ? (e.J += 1) : (e.nextJ += 1), this.log(e.idx, `フェルミ＝ディラック統計：+1J`, `law`)));
        return;
      }
      // 周の終わりに室温へ戻ったとき（natural）は、状態を失うだけでダメージなし（後手だけが弱ったまま先手の番を迎えるのを防ぐ）
      let s = this.natural ? 0 : ((a ? this.s.params.solidQuenchDmg : this.s.params.solidFreezeDmg) ?? this.s.params.solidBreakDmg ?? 2);
      (this.log(
        e.idx,
        `${a ? `クエンチ` : `キャリア凍結`}：${i.name}の${a ? `秩序相がこわれた` : `導通が止まった`}${s ? `（${s}ダメージ）` : this.natural && this.s.params.solidBreakDmg ? `（室温への戻りなのでダメージなし）` : ``}`,
        `attack`,
      ),
        this.onPhase?.({ kind: a ? `quench` : `freeze`, uid: t.uid, dmg: s }));
      // 罰：室温への戻りでは起きない
      let pen = this.natural ? 0 : a ? (this.s.params.solidPenHp ?? 0) : (this.s.params.solidPenPow ?? 0);
      if (pen) {
        let o = this.s.players.find((t) => t !== e) ?? e;
        a ? ((t.penHp = -pen), (t.penHpTill = e.idx)) : ((t.penPow = -pen), (t.penPowTill = o.idx));
        this.log(e.idx, a ? `${i.name}：次の自分のターンまで耐久−${pen}` : `${i.name}：次の相手のターンまで力−${pen}`, `attack`);
        if (a && e.field.includes(t) && t.dmg >= this.hp(t)) await this.destroy(t);
      }
      if (!s) return;
      this.breaking = !0;
      try {
        await this.damage(t, s);
      } finally {
        this.breaking = !1;
      }
    }
    // 場の温度を動かすカードの予告：使ったときに変わるカードの一覧（画面と CPU が使う）
    phasePreview(e, t = null, n = 0) {
      let r = [];
      for (let i of this.s.players) {
        let a = Math.max(0, Math.min(10, Math.max(0, Math.min(10, e)) + this.benchAdj(i) + (i === t ? n : 0)));
        for (let e of i.field) {
          let t = this.critNum(e),
            n = this.hotNum(e);
          (t !== null && a <= t != !!e.ord && r.push({ u: e, p: i, kind: a <= t ? `order` : `quench` }),
            n !== null && a >= n != !!e.cond && r.push({ u: e, p: i, kind: a >= n ? `conduct` : `freeze` }));
        }
      }
      return r;
    }
    isMagnet(e) {
      return isUnitCard(e) && e.field.split(`+`).includes(`mag`);
    }
    attracted(e) {
      if (!e.pole) return !1;
      let t = this.p(e.owner).field,
        n = t.indexOf(e);
      return [t[n - 1], t[n + 1]].some((t) => t && t.pole && t.pole !== e.pole);
    }
    induceCtx = {};
    async induce(e, t) {
      let n = `${this.s.round}-${this.s.curPos}`,
        r = this.lawKey() === `lenz` ? 2 : 1;
      for (let i of this.opponents(this.cur))
        for (let a of [...i.field]) {
          let o = getCard(a.card);
          for (let s of o.fx.induce ?? [])
            (s.on === e || (s.on === `play` && [`unit`, `experiment`, `energy`].includes(e))) &&
              ((a.induced === n && (a.inducedN ?? 0) >= r) ||
                (i.field.includes(a) &&
                  ((s.self && t.target !== a) ||
                    ((a.inducedN = a.induced === n ? (a.inducedN ?? 0) + 1 : 1),
                    (a.induced = n),
                    (this.induceCtx = t),
                    (this.curSrc = o.id),
                    this.log(i.idx, `【誘導】${o.name}が反応した`, `induce`),
                    await this.runFx(i, s.acts, o, `【誘導】`, a.uid),
                    this.lawKey() === `faraday` &&
                      ((i.nextJ += 1), this.log(i.idx, `ファラデーの電磁誘導の法則：次のターン+1J`, `law`)),
                    (this.induceCtx = {})))));
        }
    }
    canScrap(e) {
      return (
        e.owner === this.cur.idx &&
        !((hasFlag(getCard(e.card), `haste`) || (e.cond && getCard(e.card).fx.hot?.haste) || this.grpHas(e, `CHO`) || e.hasteR === this.s.round) && e.born === this.s.round)
      );
    }
    scrapUnit(e) {
      let t = this.cur,
        n = t.field.findIndex((t) => t.uid === e);
      if (n < 0) throw Error(`no such unit`);
      if (!this.canScrap(t.field[n])) throw Error(`片づけられない`);
      this.st(`scrap`);
      let [r] = t.field.splice(n, 1);
      this.toDiscard(t, this.leaveId(r));
      if (this.s.temp !== void 0) return this.phaseCheck();
    }
    price(e) {
      let t =
        e.cost +
        (e.type === `paper`
          ? (this.s.params.paperCostAdd ?? 0) + (this.s.params.paperEscalate ? (this.s.paperCount ?? 0) : 0)
          : 0);
      return (
        (t += this.s.params.costAdj?.[e.id] ?? 0),
        this.lawKey() === `maxwell` &&
          (e.field.includes(`elec`) || e.field.includes(`mag`) || e.field.includes(`wave`)) &&
          (t = Math.max(1, t - 1)),
        isWaveCard(e) && this.t.waveDisc && (t -= this.t.waveDisc),
        groupsOf(e.id) && (this.t?.grpDisc ?? 0) > 0
          ? Math.max(0, (this.grpBuyLeft() > 0 ? Math.max(0, Math.max(1, t) - 1) : Math.max(1, t)) - this.t.grpDisc)
          : groupsOf(e.id) && this.grpBuyLeft() > 0
          ? Math.max(0, Math.max(1, t) - 1)
          : isMonomer(e) && this.polyBuyLeft() > 0
            ? Math.max(1, t - 1)
            : e.fx?.ion && this.inBuyLeft() > 0
              ? Math.max(1, t - 1)
              : e.fx?.metal && this.ecBuyLeft() > 0
              ? Math.max(1, t - 1)
              : e.fx?.kin && this.knBuyLeft() > 0
              ? Math.max(1, t - 1)
              : e.fx?.sugar && this.sgCentriLeft() > 0
              ? Math.max(1, t - 1)
              : e.type === `device` && (this.t?.inDevDisc ?? 0) > 0 && this.inOn()
                ? Math.max(1, t - this.t.inDevDisc)
                : Math.max(1, t)
      );
    }
    // 棚の材料の値段（2026-12-18：最初に買った人の−1Jをなくした）
    shelfPrice(e) {
      return Math.max(1, this.price(getCard(e)) - (this.s.params.shelfDiscount ?? 0));
    }
    // 棚に材料が並んだ周だけ、1人1種類1枚まで（2026-12-18）。p：買う人、e：カードID
    shelfLimitHit(p, e) {
      return (
        this.s.shelfOpenAt !== void 0 &&
        this.s.round === this.s.shelfOpenAt &&
        (this.s.shelfOpenBuys ?? []).includes(`${p.idx}:${e}`)
      );
    }
    blackPrice(e) {
      let t = this.price(e);
      // 闇市だけで売るカード（100J）は、割増しなし
      if (Object.values(this.s.params.fieldBlack ?? {}).includes(e.id)) return t;
      // 糖質化学：闇市の糖は+3J（分解して得るJより必ず高い。lab-sugar2【2】）
      if (e.fx?.sugar) return t + 3;
      return t + Math.max(2, Math.ceil(t / 2));
    }
    papersLeft() {
      return Math.max(0, this.s.players.length - (this.s.papersSold ?? 0));
    }
    // ---- 有機：官能基 ----
    // 物質に付けられる数（物質でなければ 0）
    grpSlots(e) {
      return getCard(e.card).fx?.slots ?? 0;
    }
    // はたらいている官能基（希塩酸の間は空）。合成した官能基は中身の2種類を数える
    grpOn(e) {
      return e.grps?.length && e.grpOff === void 0 ? e.grps.flatMap((e) => e.g) : [];
    }
    grpHas(e, t) {
      return this.grpOn(e).includes(t);
    }
    // 大合成の★（付いている官能基カードの grpExtra）
    grpExtra(e, t) {
      return e.grps?.length && e.grpOff === void 0
        ? e.grps.reduce((e, n) => e + (getCard(n.id).fx?.grpExtra?.[t] ?? 0), 0)
        : 0;
    }
    grpPow(e) {
      let t = this.grpOn(e);
      if (!t.length) return 0;
      let n = t.reduce((e, t) => e + (GRP[t]?.pow ?? 0), 0) + this.grpExtra(e, `pow`),
        r = this.lawKey();
      return n + +(r === `induct` && t.includes(`COOH`)) + +(r === `orient` && t.length >= 2);
    }
    grpHp(e) {
      let t = this.grpOn(e);
      return t.length ? t.reduce((e, t) => e + (GRP[t]?.hp ?? 0), 0) + +(this.lawKey() === `hbond` && t.includes(`OH`)) : 0;
    }
    // 受けるダメージを減らす数。n：攻撃した粒子（null なら実験・器具などのダメージ）
    grpRed(e, t) {
      let n = this.grpOn(e);
      return (n.includes(`NH2`) ? 1 : 0) + +(!t && n.length > 0 && this.lawKey() === `steric`);
    }
    // 物質 e に、官能基の一覧 g を足したとき、同じ官能基が2つにならないか（skip：入れかえで外れるもの）
    grpFits(e, t, n = null) {
      let r = (e.grps ?? []).filter((e) => e !== n).flatMap((e) => e.g);
      return !t.some((e) => r.includes(e)) && new Set(t).size === t.length;
    }
    // 外したり変えたりできない（保護基・アミド結合）
    grpLocked(e, t) {
      return e.grpProt !== void 0 || !!getCard(t.id).fx?.grpExtra?.lock;
    }
    grpName(e) {
      return e.g.map((e) => GRP[e]?.name ?? e).join(`・`);
    }
    // 実験台のカードの名前（有機：官能基が付いていれば、付いた名前。エタン＋ヒドロキシ基→エタノール）
    // 高分子の鎖は、中身で決まる名前（ポリエチレンなど）
    uName(e) {
      if (e.ec && !e.ec.one) return this.ecName(e);
      return getCard(e.chain ? polyChainId(e.chain) : withGroups(e.card, e.grps)).name;
    }
    // ---- 高分子の鎖 ----
    // 実験台から捨て札・手札へ行くときのカード（変身した物は元のカード、長さ2以上の鎖はつながったまま1枚）
    leaveId(e) {
      if (e.bk) return (this.inDrain(e), `B:P`);
      if (e.ec) return this.ecLeave(e);
      return e.orig ?? ((e.chain?.length ?? 0) > 1 ? polyChainId(e.chain, `${e.block ? `b` : ``}${e.xl === `T` ? `T` : ``}`) : e.card);
    }
    polyIds(e) {
      return e.chain ?? (getCard(e.card).fx?.poly ? [e.card] : null);
    }
    polyLen(e) {
      let t = this.polyIds(e);
      return t ? polyLenOf(t) : 0;
    }
    polyHas(e, t) {
      return !!this.polyIds(e)?.some((e) => hasFlag(getCard(e), t));
    }
    // このターンに、あといくつつなげるか（付加と縮合を合わせて。新しく出す1枚は数えない）
    // k：add か cond。付加だけ・縮合だけ多くつなげる分（開始剤・チーグラー触媒・法則）も足す。k がなければ、ふつうの残りだけ
    polyLinksLeft(e, k) {
      if (this.t.polyNoLimit?.[e.idx]) return 99;
      let t = (this.s.params.polyLinks ?? 2) - (this.t.links?.[e.idx] ?? 0);
      return k ? t + this.polyLinkExtraLeft(e, k) : t;
    }
    polyLinkExtraLeft(e, k) {
      let t = this.lawKey(),
        n = k === `add` ? (this.t.polyAddX?.[e.idx] ?? 0) + e.field.filter((e) => hasFlag(getCard(e.card), `poly_add_link`)).length + +(t === `chaingrow`) : +(t === `carothers`);
      return n - (this.t.linksX?.[`${e.idx}${k}`] ?? 0);
    }
    // 法則・器具で変わる鎖の力・耐久（架橋+1、ゴム弾性・結晶化・ガラス転移、立体規則性の発見）
    polyExtra(e, k) {
      let t = this.polyIds(e);
      if (!t) return 0;
      let n = polyLenOf(t),
        r = this.lawKey(),
        i = 0;
      k === `hp`
        ? (e.xl && (i += 1 + +(r === `rubber`)), r === `crystal` && n >= 4 && (i += 2), r === `glass` && !e.xl && n >= 2 && (i -= 1))
        : r === `glass` && !e.xl && n >= 2 && (i += 1);
      this.polyTactic(e) && (i += k === `hp` ? 2 : 1);
      return i;
    }
    // 計測で+1点多くなる長さ（合成繊維の工業化があれば、縮合の鎖は4から）
    polyLongLen(e) {
      let t = this.polyIds(e);
      return t && this.hasFlagP(this.p(e.owner), `poly_fiber`) && polyKinds(t).acid + polyKinds(t).base > 0 ? 4 : (this.s.params.polyLongLen ?? 5);
    }
    polyMatchedNow(e) {
      let t = this.polyIds(e);
      return !!t && (polyMatched(t) || this.polyTactic(e));
    }
    // 画面の「つなぐ 残り」：ふつうの残り（付加だけ・縮合だけの追加分）
    polyLinksLeftText(e) {
      if (this.t.polyNoLimit?.[e.idx]) return `制限なし`;
      let t = Math.max(0, this.polyLinksLeft(e)),
        n = Math.max(0, this.polyLinkExtraLeft(e, `add`)),
        r = Math.max(0, this.polyLinkExtraLeft(e, `cond`));
      return `${t}${n ? `（付加+${n}）` : ``}${r ? `（縮合+${r}）` : ``}`;
    }
    // 立体規則性の発見で付く「そろい」（ちがう単量体が1枚だけ混ざった付加の鎖）
    polyTactic(e) {
      let t = this.polyIds(e);
      if (!t || polyLenOf(t) < 3 || polyMatched(t) || !this.hasFlagP(this.p(e.owner), `poly_tactic`) || !t.every((e) => getCard(e).fx?.poly === `add` && !getCard(e).parents)) return !1;
      let n = {};
      for (let e of t) n[e] = (n[e] ?? 0) + 1;
      return Object.values(n).some((e) => e === t.length - 1);
    }
    // 単量体 c（カードID）を、自分の鎖（1枚だけの単量体も）u につなげるか
    canPolyLink(e, u, c) {
      let t = getCard(c).fx?.poly,
        n = this.polyIds(u);
      if (!t || !n || u.owner !== e.idx || u.block || u.noLink || (u.xl && !this.polyHas(u, `poly_xl_link`)) || this.polyLinksLeft(e, t === `add` ? `add` : `cond`) <= 0) return !1;
      if (n.some((e) => getCard(e).fx?.polyMix)) return !1;
      if (polyLenOf(n) + 1 > (this.s.params.polyMaxLen ?? 6)) return !1;
      let r = polyKinds(n);
      if (t === `add`) return r.acid + r.base === 0;
      if (r.add) return !1;
      let i = r.acid + (t === `acid`),
        a = r.base + (t === `base`);
      return Math.abs(i - a) <= 1;
    }
    polyLinkTargets(e, c) {
      return e.field.filter((t) => this.canPolyLink(e, t, c));
    }
    // 手札の単量体 i を出すとき：つなげる鎖があれば、新しく出すか、どれにつなぐかを選ぶ。つないだら true
    async polyTryLink(e, i) {
      let t = this.polyLinkTargets(e, i.id);
      if (!t.length) return !1;
      let n = e.field.length >= this.fieldCap() ? t : [null, ...t],
        r = (e) => {
          let t = this.polyIds(e),
            n = [...t, i.id],
            // 縮合なら、出る水の枚数（長さ−1。ディーン・スターク装置が使えれば1枚へらす）
            w = polyKinds([i.id]).add ? -1 : Math.max(0, polyLenOf(n) - 1 - +(this.hasFlagP(e.owner === void 0 ? this.cur : this.p(e.owner), `poly_dry`) && !this.t.polyHook?.[`${e.owner}:dry`]));
          return `${this.uName(e)}につなぐ（長さ${polyLenOf(t)}→${polyLenOf(n)}${w >= 0 ? `、水${w}枚` : ``}、${this.power(e)}/${this.hp(e)}→${this.power(e) + polyStatOf(n, `power`) - polyStatOf(t, `power`)}/${this.hp(e) + polyStatOf(n, `hp`) - polyStatOf(t, `hp`)}）`;
        },
        a = this.deciders[e.idx];
      this.polyCard = i.id;
      let o = n.length === 1 || !a.chooseOption ? 0 : await a.chooseOption(this, e.idx, n.map((e) => (e ? r(e) : `新しく出す`)), `poly_link`, n.map((e) => e?.uid ?? null)),
        c = n[Math.max(0, Math.min(n.length - 1, o ?? 0))];
      if (!c) return !1;
      await this.polyLink(e, c, i);
      return !0;
    }
    async polyLink(e, u, i) {
      let t = this.polyIds(u),
        n = polyLenOf(t),
        r = i.fx.poly,
        l = getCard(t[t.length - 1]).fx?.poly;
      // 縮合は、種類が交互になる端につなぐ（どちらの端でもよい）
      let nm0 = this.uName(u),
        pre = r !== `add` && l === r;
      ((u.chain = pre ? [i.id, ...t] : [...t, i.id]), pre && (u.hd = (u.hd ?? 0) + 1));
      let k = r === `add` ? `add` : `cond`;
      this.t.polyNoLimit?.[e.idx] || (this.polyLinkExtraLeft(e, k) > 0 ? ((this.t.linksX ??= {})[`${e.idx}${k}`] = (this.t.linksX[`${e.idx}${k}`] ?? 0) + 1) : ((this.t.links ??= {})[e.idx] = (this.t.links?.[e.idx] ?? 0) + 1));
      (this.t.linked ??= {})[e.idx] = !0;
      let nm1 = this.uName(u);
      this.log(e.idx, `${i.name}を${nm0}につないだ（長さ${n}→${polyLenOf(u.chain)}${nm1 !== nm0 ? `、${nm1}になった` : ``}）`, `play`);
      hasFlag(i, `poly_haste`) && (u.hasteR = this.s.round);
      let h = (this.t.polyHook ??= {}),
        once = (t) => (h[`${e.idx}:${t}`] ? !1 : ((h[`${e.idx}:${t}`] = 1), !0));
      // 縮合の水：つないだあとの長さ−1枚（2026-12-25）。ディーン・スターク装置は1枚へらす（1ターンに1回）
      if (r !== `add`) {
        let w = polyLenOf(u.chain) - 1,
          dry = w > 0 && this.hasFlagP(e, `poly_dry`) && once(`dry`);
        dry && (w -= 1);
        w > 0 && this.gainJunk(e, `JP`, w);
        this.log(e.idx, `縮合重合で、水が${w}枚できた${dry ? `（ディーン・スターク装置で1枚へらした）` : ``}`, `info`);
      }
      // 切れた端の印：つないだ側の端は消える
      u.cutE && (pre ? (u.cutE.l = !1) : (u.cutE.r = !1));
      this.hasFlagP(e, `poly_link_draw`) && once(`draw`) && (this.draw(e, 1), this.log(e.idx, `重合容器：1枚引いた`, `info`));
      await this.runFx(e, [...(i.fx.play ?? []), ...(i.fx.link ?? [])], i, `つないだとき`, u.uid);
    }
    polyMix(e) {
      return !!this.polyIds(e)?.some((e) => getCard(e).fx?.polyMix);
    }
    // 切れるつなぎ目の数（合成・大合成のカードの中は切れない。架橋・炭素繊維の鎖は切れない）
    polyJoints(e) {
      let t = this.polyIds(e);
      return !t || t.length < 2 || e.xl || e.noCut || this.polyMix(e) ? 0 : t.length - 1;
    }
    // 相手の実験や器具で、自分の鎖が切られる・架橋を外される・つなげなくされるのを、窒素ボンベで防ぐ（1ターンに1回、ボンベ1つにつき）
    polyGuard(e, t) {
      let n = this.p(e.owner);
      if (n === t) return !1;
      let r = n.field.filter((e) => hasFlag(getCard(e.card), `poly_guard`)).length,
        i = (this.t.polyGuard ??= {});
      return (i[n.idx] ?? 0) >= r ? !1 : ((i[n.idx] = (i[n.idx] ?? 0) + 1), this.log(n.idx, `窒素ボンベ：${this.uName(e)}を守った`, `info`), !0);
    }
    async pickAmong(e, t, n) {
      return n.length <= 1 ? (n[0] ?? null) : ((await this.deciders[e.idx].chooseTarget(this, e.idx, n, t, 0)) ?? n[0]);
    }
    // 鎖 u を1か所切る（e：切る人。切る所は e が選ぶ）。分かれた2本を返す。最初に出した1枚があるほうが、ダメージや上がった数字を持つ
    async polyCutOne(e, u) {
      let t = this.polyIds(u),
        n = this.p(u.owner);
      if (this.polyJoints(u) < 1) return [u];
      if (this.polyGuard(u, e)) return [u];
      let r = t.map((e) => getCard(e).name),
        i = Array.from({ length: t.length - 1 }, (e, t) => t + 1),
        a = this.deciders[e.idx],
        pc = (ids) => `${polyStatOf(ids, `power`)}/${polyStatOf(ids, `hp`)}・次のターンの攻撃${Math.floor(polyStatOf(ids, `power`) / 2)}`,
        o = i.length === 1 || !a.chooseOption ? 0 : await a.chooseOption(this, e.idx, i.map((e) => `${r.slice(0, e).join(`－`)}（${pc(t.slice(0, e))}） ｜ ${r.slice(e).join(`－`)}（${pc(t.slice(e))}）`), `poly_cut`, i.map((e) => [u.uid, e])),
        c = i[Math.max(0, Math.min(i.length - 1, o ?? 0))],
        l = u.hd ?? 0,
        s = l < c,
        d = s ? t.slice(0, c) : t.slice(c),
        f = s ? t.slice(c) : t.slice(0, c),
        p = this.uName(u),
        m = (e) => polyKinds(e).add > 0 && polyKinds(e).acid + polyKinds(e).base > 0,
        h = (e) => e.length > 1 || (getCard(e[0]).parents && getCard(e[0]).field === `poly`),
        g = u.block;
      (h(d) ? ((u.chain = d), (u.hd = s ? l : l - c), (u.card = d[u.hd])) : (delete u.chain, delete u.hd, (u.card = d[0])), (u.block = !!g && m(d)) || delete u.block);
      let v = { uid: this.s.uidNext++, card: f[0], owner: u.owner, dmg: 0, accel: 0, temp: 0, debuff: 0, born: u.born, zeno: !1 };
      (h(f) && ((v.chain = f), (v.hd = 0)), g && m(f) && (v.block = !0), u.hasteR !== void 0 && (v.hasteR = u.hasteR), this.t.acted.includes(u.uid) && this.t.acted.push(v.uid));
      n.field.splice(n.field.indexOf(u) + 1, 0, v);
      // 分かれた鎖（単量体1枚も）は、次の持ち主のターンだけ攻撃のダメージが半分（2026-12-25）。切れた端にギザギザの印
      u.polyHalf = v.polyHalf = n.turns + 1;
      u.cutE = { l: !!u.cutE?.l, r: !!u.cutE?.r, ...(s ? { r: !0 } : { l: !0 }) };
      v.cutE = s ? { l: !0, r: !1 } : { l: !1, r: !0 };
      this.log(e.idx, `${p}を切った（長さ${polyLenOf(d)}と${polyLenOf(f)}に分かれた。次の持ち主のターンは、どちらも攻撃が半分）`, `attack`);
      t.some((e) => hasFlag(getCard(e), `poly_cut_draw2`)) && (this.draw(n, 2), this.log(n.idx, `ナイロンの発明：切られたので2枚引いた`, `info`));
      u.dmg > 0 && u.dmg >= this.hp(u) && (await this.destroy(u));
      await this.polyOverflow(n);
      return [u, v].filter((e) => n.field.includes(e));
    }
    // 切られて実験台が上限を超えたら、持ち主が捨て札に送るものを選ぶ（点は入らない）
    async polyOverflow(e) {
      for (; e.field.length > this.fieldCap(); ) {
        let t = await this.pickAmong(e, `poly_over`, [...e.field]);
        (e.field.splice(e.field.indexOf(t), 1), this.toDiscard(e, this.leaveId(t)), this.log(e.idx, `実験台がいっぱいなので、${this.uName(t)}を捨て札にした`, `info`));
      }
    }
    // 切る実験：any 1か所／heat 付加なら2か所・縮合なら1か所、そのあと1つに1ダメージ／hydro 縮合なら2か所・付加なら1か所、水を廃棄したらもう1か所
    async polyCutFx(e, t) {
      let n = await this.pick(e, `poly_cut`, 0, (e) => this.polyJoints(e) > 0);
      if (!n) return this.log(e.idx, `切れる鎖がない`, `miss`);
      let r = polyKinds(this.polyIds(n)),
        i = t === `heat` ? (r.add ? 2 : 1) : 1,
        a = [n];
      for (let o = 0; o < i; o++) {
        let c0 = o,
          o2 = a.filter((e) => this.polyJoints(e) > 0 && this.p(e.owner).field.includes(e));
        if (!o2.length) break;
        // 2か所目からは、切るかやめるかを選べる（2か所「まで」）
        if (c0 > 0) {
          let t = this.deciders[e.idx];
          if (t.chooseOption && (await t.chooseOption(this, e.idx, [`もう1か所切る`, `やめる`], `poly_cut_more`, [1, 0]))) break;
        }
        let c = await this.pickAmong(e, `poly_cut`, o2),
          l = await this.polyCutOne(e, c);
        a = [...a.filter((e) => e !== c), ...l];
      }
      // 加水分解（2026-12-25）：縮合の鎖（切る前の鎖で決める）なら、手札の水を1枚廃棄して、もう1か所切れる
      if (t === `hydro` && r.acid + r.base > 0 && e.hand.includes(`JP`)) {
        let t = this.deciders[e.idx],
          n = t.chooseOption ? await t.chooseOption(this, e.idx, [`手札の水を1枚廃棄して、もう1か所切る`, `廃棄しない`], `trash_water`, [`JP`, null]) : 0;
        if (!n) {
          (e.hand.splice(e.hand.indexOf(`JP`), 1), this.log(e.idx, `手札の水を1枚廃棄した`, `info`));
          let t = a.filter((e) => this.polyJoints(e) > 0 && this.p(e.owner).field.includes(e));
          if (t.length) {
            let n = await this.pickAmong(e, `poly_cut`, t);
            a = [...a.filter((e) => e !== n), ...(await this.polyCutOne(e, n))];
          }
        }
      }
      if (t === `heat`) {
        let t = a.filter((e) => this.p(e.owner).field.includes(e));
        if (t.length) {
          let n = await this.pickAmong(e, `poly_heat`, t);
          await this.damage(n, 1, !0);
        }
      }
    }
    // 合成の材料の官能基 t を、できたカード e に引きつぐ（2026-12-24）。同じ官能基は1つにまとめる。
    // 付けられる数を超える・同じ種類が重なるときは、持ち主が残すものを選ぶ（残らなかったものは消える。「外れた」扱いにしない）
    async grpInherit(p, e, t) {
      let n = getCard(e).fx?.slots ?? 0;
      if (!n) return [];
      let r = [];
      for (let e of t) r.some((t) => t.g.length === e.g.length && t.g.every((t) => e.g.includes(t))) || r.push(e);
      let i = [[]];
      for (let e of r) i = i.flatMap((t) => [t, [...t, e]]);
      i = i.filter((e) => {
        let t = e.flatMap((e) => e.g);
        return e.length <= n && new Set(t).size === t.length;
      });
      let a = Math.max(...i.map((e) => e.length));
      if (((i = i.filter((e) => e.length === a)), i.length === 1 || !a)) return i[0] ?? [];
      p.lastResearched = e;
      let o = this.deciders[p.idx],
        c = o.chooseOption
          ? await o.chooseOption(this, p.idx, i.map((e) => `${e.map((e) => this.grpName(e)).join(`・`)}を残す`), `grp_keep`, i.map((e) => e.map((e) => e.id)))
          : 0;
      return i[Math.max(0, Math.min(i.length - 1, c ?? 0))];
    }
    // 相手の実験や器具で、自分の官能基が外れる・変わるのを丸底フラスコで防ぐ（1ターンに1回、フラスコ1つにつき）
    grpGuard(e, t) {
      let n = this.p(e.owner);
      if (n === t) return !1;
      let r = n.field.filter((e) => hasFlag(getCard(e.card), `grp_guard`)).length,
        i = (this.t.grpGuard ??= {});
      return (i[n.idx] ?? 0) >= r
        ? !1
        : ((i[n.idx] = (i[n.idx] ?? 0) + 1), this.log(n.idx, `丸底フラスコ：${this.uName(e)}の官能基を守った`, `info`), !0);
    }
    // 官能基を外す（入れかえ・脱離反応）。クロロ基は持ち主が2枚引く
    grpDrop(e, t, n) {
      let nm = this.uName(e);
      e.grps = e.grps.filter((e) => e !== t);
      let r = this.p(e.owner);
      this.log(r.idx, `${nm}から${this.grpName(t)}が外れた（${n}）`, `info`);
      e.grpOff === void 0 && t.g.includes(`Cl`) && (this.draw(r, GRP.Cl.offDraw), this.log(r.idx, `クロロ基が外れたので、${GRP.Cl.offDraw}枚引いた`, `info`));
    }
    // 官能基を付ける（n：使った官能基カード）
    async grpAttach(e, t) {
      let n = groupsOf(t.id) ?? [],
        r = e.field.filter(
          (e) => this.grpSlots(e) > 0 && ((e.grps?.length ?? 0) < this.grpSlots(e) ? this.grpFits(e, n) : (e.grps ?? []).some((t) => !this.grpLocked(e, t) && this.grpFits(e, n, t))),
        );
      if (!r.length) return this.log(e.idx, `${t.name}を付けられる物質がない`, `miss`);
      let i = await this.pickMine(e, `grp_attach`, t, r);
      i.grps ??= [];
      if (i.grps.length >= this.grpSlots(i)) {
        let r = i.grps.filter((e) => !this.grpLocked(i, e) && this.grpFits(i, n, e)),
          a = r.length === 1 || !this.deciders[e.idx].chooseOption ? 0 : await this.deciders[e.idx].chooseOption(this, e.idx, r.map((e) => this.grpName(e)), `grp_replace`, r.map((e) => e.id));
        this.grpDrop(i, r[Math.max(0, Math.min(r.length - 1, a ?? 0))], `入れかえ`);
      }
      let nm = this.uName(i);
      i.grps.push({ id: t.id, g: [...n] });
      this.t.lastAttach = i;
      this.log(e.idx, `${nm}に${n.map((e) => GRP[e].name).join(`・`)}を付けた`, `play`);
      let a = (this.t.grpHook ??= {}),
        o = (t, n) => (a[`${e.idx}:${t}`] ? !1 : ((a[`${e.idx}:${t}`] = 1), !0));
      this.hasFlagP(e, `grp_j`) && o(`j`) && ((e.J += 1), this.log(e.idx, `マグネチックスターラー：+1J`, `info`));
      this.hasFlagP(e, `grp_draw`) && o(`d`) && (this.draw(e, 1), this.log(e.idx, `還流冷却器：1枚引いた`, `info`));
      this.lawKey() === `atomeff` && o(`law`) && ((e.J += 1), this.log(e.idx, `原子効率：+1J`, `law`));
      await this.phaseCheck?.();
    }
    // 選べる「物質・官能基」の組から1つ選ぶ（label：画面の文）
    async grpPick(e, t, n) {
      if (!n.length) return null;
      let r =
        n.length === 1 || !this.deciders[e.idx].chooseOption
          ? 0
          : await this.deciders[e.idx].chooseOption(
              this,
              e.idx,
              n.map(({ u: e, x: t }) => `${this.p(e.owner).name}の${this.uName(e)}：${this.grpName(t)}`),
              t,
              n.map(({ u: e, x: t }) => ({ uid: e.uid, id: t.id })),
            );
      return n[Math.max(0, Math.min(n.length - 1, r ?? 0))];
    }
    // 酸化・還元：1つだけの官能基を、別の官能基に変える（合成した官能基は変わらない）
    async grpChange(e, t, n, r) {
      let i = [];
      for (let e of this.s.players)
        for (let r of e.field)
          for (let e of r.grps ?? [])
            e.g.length === 1 && t[e.g[0]] && !this.grpLocked(r, e) && this.grpFits(r, [t[e.g[0]]], e) && i.push({ u: r, x: e });
      let a = this.t.lastAttach;
      groupsOf(n.id) && i.some((e) => e.u === a) && (i = i.filter((e) => e.u === a));
      let o = await this.grpPick(e, r, i);
      if (!o) return this.log(e.idx, `変えられる官能基がない`, `miss`);
      if (this.grpGuard(o.u, e)) return;
      let c = this.grpName(o.x),
        nm = this.uName(o.u);
      ((o.x.g = [t[o.x.g[0]]]), (o.x.id = { OH: `O09`, NH2: `O10`, CHO: `O11`, Cl: `O12`, COOH: `O13`, SO3H: `O14`, NO2: `O15` }[o.x.g[0]]));
      this.log(e.idx, `${nm}の${c}を${this.grpName(o.x)}に変えた`, `play`);
    }
    // 官能基の【毎ターン】：ニトロ基のタール、大合成（サルファ剤）の効果
    async grpTurn(e, t) {
      if (t.grpOff !== void 0) return;
      for (let n of [...t.grps]) {
        n.g.includes(`NO2`) && (this.gainJunk(e, `JO`, GRP.NO2.tar), this.log(e.idx, `ニトロ基：タール1`, `info`));
        let r = getCard(n.id).fx?.grpExtra?.turn;
        r?.length && e.field.includes(t) && (await this.runFx(e, r, getCard(n.id), `【毎ターン】`, t.uid));
      }
    }
    // 滴下ろうとで、このターンにあと何回、官能基を1J安く買えるか
    // 精留塔で、このターンにあと何回、単量体を1J安く買えるか
    polyBuyLeft() {
      let e = this.cur;
      return e ? e.field.filter((e) => hasFlag(getCard(e.card), `poly_buy`)).length - (this.t?.polyBuy ?? 0) : 0;
    }
    // 試薬だなで、このターンにあと何回、イオンを1J安く買えるか
    inBuyLeft() {
      let e = this.cur;
      return e ? e.field.filter((e) => !e.inOffT && hasFlag(getCard(e.card), `in_shelf_buy`)).length - (this.t?.inShelfBuy ?? 0) : 0;
    }
    // 電気化学：金属の標本箱で、このターンにあと何回、金属を1J安く買えるか
    ecBuyLeft() {
      let e = this.cur;
      return e ? e.field.filter((e) => hasFlag(getCard(e.card), `ec_metal_buy`)).length - (this.t?.ecShelfBuy ?? 0) : 0;
    }
    grpBuyLeft() {
      let e = this.cur;
      return e ? e.field.filter((e) => hasFlag(getCard(e.card), `grp_buy`)).length - (this.t?.grpBuy ?? 0) : 0;
    }
    // ノートの枚数制限（全分野共通）：デッキ（山札・手札・捨て札・このターンに使ったカード。いらないカードは数えない）の枚数÷5（切り捨て）まで。
    // 持っている数が上限以上なら買えない。減って上限を超えても、持っているノートはそのまま
    deckCount(e) {
      // 高分子：鎖のカードは、中のカードの枚数で数える
      return [...e.deck, ...e.hand, ...e.discard, ...e.played].filter((e) => ![`junk`, `entropy`].includes(getCard(e).type)).reduce((e, t) => e + (getCard(t).polyIds?.length ?? 1), 0);
    }
    noteInfo(e = this.cur) {
      let t = [...e.deck, ...e.hand, ...e.discard, ...e.played].filter((e) => e === `N03`).length,
        n = this.deckCount(e),
        r = Math.floor(n / 5);
      return { have: t, max: r, deck: n, ok: this.s.params.noteLimit === !1 || t < r };
    }
    buyOptions() {
      let e = this.s.market.map((e, t) => ({ from: `market`, index: t, id: e, price: this.price(getCard(e)) })),
        n = (this.s.shelf ?? [])
          .map((e, t) => ({
            from: `shelf`,
            index: t,
            id: e,
            price: this.shelfPrice(e),
          }))
          .filter((e) => !this.shelfLimitHit(this.cur, e.id)),
        r = (this.s.base ?? []).map((e, t) => ({ from: `base`, index: t, id: e, price: this.price(getCard(e)) })),
        i = (this.s.black ?? []).map((e, t) => ({
          from: `black`,
          index: t,
          id: e,
          price: this.blackPrice(getCard(e)),
        }));
      let a = (e) =>
        this.cur.bought.filter((t) => t === e).length < (BUY_LIMITS[e] ?? 99) &&
        !(getCard(e).type === `paper` && this.papersLeft() <= 0) &&
        !(e === `N10` && this.s.params.confTheme && !this.nextConfTheme(this.cur));
      return e
        .concat(
          SUPPLY_IDS
            .map((e, t) => ({ from: `supply`, index: t, id: e, price: this.price(getCard(e)) }))
            .filter((e) => a(e.id)),
          n,
          r,
          i,
        )
        .filter((e) => !(e.id === `N10` && this.s.round + 1 < 4))
        .filter((e) => e.id !== `N03` || this.noteInfo().ok);
    }
    async buy(e, n) {
      let i = this.cur;
      let a =
        e === `market`
          ? this.s.market[n]
          : e === `shelf`
            ? this.s.shelf?.[n]
            : e === `base`
              ? this.s.base?.[n]
              : e === `black`
                ? this.s.black?.[n]
                : SUPPLY_IDS[n];
      if (a === void 0) throw Error(`no such card`);
      if (e === `supply` && i.bought.filter((e) => e === a).length >= (BUY_LIMITS[a] ?? 99))
        throw Error(`${getCard(a).name}は1人${BUY_LIMITS[a]}枚までしか買えない`);
      let o = getCard(a);
      if (a === `N03` && !this.noteInfo(i).ok) {
        let e = this.noteInfo(i);
        throw Error(`ノートは${e.have}枚持っていて、上限の${e.max}枚（デッキ${e.deck}枚÷5）に届いているので買えない`);
      }
      if (o.type === `paper` && this.papersLeft() <= 0) throw Error(`論文はこの試合ではもう売り切れ`);
      if (a === `N10` && this.s.round + 1 < 4) throw Error(`学会発表は4周目から買える`);
      if (a === `N10` && this.s.params.confTheme && !this.nextConfTheme(i))
        throw Error(`学会発表で足せる研究テーマが、もうない`);
      if (e === `shelf` && this.shelfLimitHit(i, a))
        throw Error(`棚に材料が並んだ周は、同じ材料を1人1枚までしか買えない`);
      let d = e === `shelf` ? this.shelfPrice(a) : e === `black` ? this.blackPrice(o) : this.price(o);
      if (d > i.J) throw Error(`エネルギーが足りない`);
      groupsOf(a) && this.grpBuyLeft() > 0 && (this.t.grpBuy = (this.t.grpBuy ?? 0) + 1);
      groupsOf(a) && (this.t.grpDisc = 0);
      isMonomer(getCard(a)) && this.polyBuyLeft() > 0 && (this.t.polyBuy = (this.t.polyBuy ?? 0) + 1);
      getCard(a).fx?.ion && this.inBuyLeft() > 0 && (this.t.inShelfBuy = (this.t.inShelfBuy ?? 0) + 1);
      getCard(a).fx?.metal && this.ecBuyLeft() > 0 && (this.t.ecShelfBuy = (this.t.ecShelfBuy ?? 0) + 1);
      getCard(a).fx?.kin && this.knBuyLeft() > 0 && (this.t.knShelfBuy = (this.t.knShelfBuy ?? 0) + 1);
      getCard(a).fx?.sugar && this.sgCentriLeft() > 0 && (this.t.sgCentri = 1);
      getCard(a).type === `device` && this.inOn() && (this.t.inDevDisc = 0);
      if (
        ((i.J -= d),
        i.bought.push(a),
        e === `shelf` &&
          this.s.round === this.s.shelfOpenAt &&
          (this.s.shelfOpenBuys ??= []).push(`${i.idx}:${a}`),
        (this.t.buys += 1),
        e === `shelf` && this.s.shelf.splice(n, 1),
        e === `base` && !this.s.baseUnlimited && this.s.base.splice(n, 1),
        e === `market` &&
          (this.s.market.splice(n, 1), this.s.mdeck.length && this.s.market.push(r.drawMarket(this.s)), (this.s.market = this.s.market.filter(Boolean))),
        o.type === `paper`)
      ) {
        this.s.papersSold = (this.s.papersSold ?? 0) + 1;
        let e = o.fx.paper ?? 0,
          t = o.fx.paperIf;
        if (t) {
          let [n, r] = t,
            a =
              n === `mech`
                ? i.field.filter((e) => getCard(e.card).field.includes(`mech`)).length >= 2
                : n === `lowent`
                  ? i.discard.filter((e) => e === `ENT`).length <= 3
                  : n === `devices`
                    ? i.field.filter((e) => getCard(e.card).type === `device`).length >= 2
                    : n === `waves`
                      ? this.t.waves >= 2
                      : n === `flag`
                        ? i.field.some((e) => hasFlag(getCard(e.card), t[2]))
                        : n === `has`
                          ? i.field.some((e) => getCard(e.card).base.some((e) => t[2].includes(e)))
                          : n === `hasall`
                            ? t[2].every((e) => i.field.some((t) => getCard(t.card).base.includes(e)))
                            : n === `entlead`
                              ? this.opponents(i).some(
                                  (e) =>
                                    e.discard.filter((e) => e === `ENT`).length >
                                    i.discard.filter((e) => e === `ENT`).length,
                                )
                              : n === `res`
                                ? this.t.resHappened
                                : n === `decayunit`
                                  ? i.field.some((e) => isDecayCard(getCard(e.card)))
                                  : n === `superpos`
                                    ? i.field.some((e) => e.sp)
                                    : n === `pending`
                                      ? !!i.pend?.length
                                      : n === `charge5`
                                        ? (i.charge ?? 0) >= 5
                                        : n === `circuits2`
                                          ? this.circuits(i) >= 2
                                          : n === `induce2`
                                            ? i.field.filter((e) => !!getCard(e.card).fx.induce?.length).length >= 2
                                            : n === `attract`
                                              ? i.field.some((e) => this.attracted(e))
                                              : n === `power5`
                                                ? i.field.some((e) => this.power(e) >= 5)
                                                : n === `coin` && this.coin();
          (this.chk(i, o, a, `追加点の条件を満たした`, `追加点の条件を満たしていない`),
            this.st(`try:paper_${n}`),
            a && ((e += n === `mech` ? 2 : r), this.st(`hit:paper_${n}`)));
        }
        (this.s.params.paperDisc && (e = Math.max(0, e - 1) + Math.min(i.discovered.length, 2)),
          this.s.params.paperEscalate && (this.s.paperCount = (this.s.paperCount ?? 0) + 1));
        let n = this.s.params.paperCap;
        if (n !== void 0) {
          let t = i.paperDp ?? 0;
          ((e = Math.max(0, Math.min(e, n - t))), (i.paperDp = t + e));
        }
        ((i.dp += e), this.log(i.idx, `${o.name}を買った（+${e}点）`, `dp`));
      } else this.log(i.idx, `${o.name}を買った`, `buy`);
      a === `N10` && this.s.params.confTheme
        ? (this.confTheme(i), await this.step([a]), await this.induce(`buy`, { card: a }))
        : (i.discard.push(a), await this.step([a]), await this.induce(`buy`, { card: a }));
    }
    researchCandidates(t) {
      let n = (t) => {
          let n = getCard(t);
          // 糖質化学：ブドウ糖と果糖だけは、常設でも研究に使える（lab-sugar2 の追加の指示）
          return n.type in TYPE_RANK && !n.gen && !NOT_RESEARCHABLE_IDS.includes(t) && n.field !== `neutral` && (!t.startsWith(`S`) || SG_RES_IDS.has(t));
        },
        r = [];
      return (
        t.hand.forEach((e, t) => {
          n(e) && r.push({ zone: `hand`, index: t, id: e });
        }),
        t.field.forEach((e, t) => {
          n(e.card) && (e.chain?.length ?? 0) <= 1 && r.push({ zone: `field`, index: t, id: e.card });
        }),
        t.discard.forEach((e, t) => {
          n(e) && r.push({ zone: `discard`, index: t, id: e });
        }),
        r
      );
    }
    async research(e, t) {
      let n = this.cur;
      if (!this.researchAvailable()) throw Error(`研究は1ターンに1回まで（共同研究を使うともう1回）`);
      this.t.researched && (this.t.extraRes = (this.t.extraRes ?? 1) - 1);
      for (let n of [e, t]) this.st(`research_from_${n.zone}`);
      let r = (e) =>
          e.zone === `hand`
            ? n.hand[e.index]
            : e.zone === `field`
              ? n.field[e.index]?.card
              : n.discard[e.index],
        i = r(e),
        a = r(t);
      if (!i || !a) throw Error(`no such card`);
      if ([e, t].some((e) => e.zone === `field` && (n.field[e.index]?.chain?.length ?? 0) > 1)) throw Error(`鎖は研究に使えない`);
      let c = this.researchCostFor(i, a);
      if (n.J < c) throw Error(`エネルギーが足りない`);
      if (getCard(i).name === getCard(a).name) throw Error(`同じ名前のカードは組み合わせられない`);
      if (getCard(i).sgForm || getCard(a).sgForm) throw Error(`切ってできた糖（買えない糖）は研究に使えない`);
      if (getCard(i).gen || getCard(a).gen) throw Error(`研究で生まれたカードは研究に使えない`);
      if (NOT_RESEARCHABLE_IDS.includes(i) || NOT_RESEARCHABLE_IDS.includes(a)) throw Error(getCard(i).fx.ion || getCard(a).fx.ion ? `イオンは研究に使えない（ビーカーで混ぜる）` : `電池と観察は研究に使えない`);
      if (getCard(i).type !== getCard(a).type) throw Error(`研究は同じ種類のカードどうしでしかできない`);
      if (getCard(i).field === `neutral` || getCard(a).field === `neutral` || (i.startsWith(`S`) && !SG_RES_IDS.has(i)) || (a.startsWith(`S`) && !SG_RES_IDS.has(a)))
        throw Error(`常設のカードは研究に使えない`);
      n.J -= c;
      // 有機：実験台の材料に付いていた官能基（できたカードに引きつぐ。希塩酸・保護基の状態は引きつがない）
      let inh = [e, t].filter((e) => e.zone === `field`).flatMap((e) => (n.field[e.index]?.grps ?? []).map((e) => ({ id: e.id, g: [...e.g] })));
      let l = [e, t].sort((e, t) => (e.zone === t.zone ? t.index - e.index : 0));
      for (let e of l)
        e.zone === `hand`
          ? n.hand.splice(e.index, 1)
          : e.zone === `field`
            ? n.field.splice(e.index, 1)
            : n.discard.splice(e.index, 1);
      let u = (e) => !e.owners || e.owners.includes(n.idx),
        d = this.themesOpen() ? this.s.themes?.find((e) => pairKey(e.a, e.b) === pairKey(i, a) && u(e)) : void 0;
      this.s.themes?.some((e) => pairKey(e.a, e.b) === pairKey(i, a) && !u(e)) &&
        !d &&
        this.log(n.idx, `ほかの人が学会発表で足した研究テーマなので、「試作」の発見になった`, `info`);
      let p = d && !(d.all ?? []).includes(n.idx) ? d : void 0;
      (d &&
        !p &&
        this.log(
          n.idx,
          `この研究テーマの大発見は、もう作った（1人1回まで）。今回は「試作」の発見になった`,
          `info`,
        ),
        !p &&
          !this.themesOpen() &&
          this.s.themes?.some((e) => pairKey(e.a, e.b) === pairKey(i, a) && u(e)) &&
          this.log(
            n.idx,
            `研究テーマは${(this.s.params.themeFrom ?? 0) + 1}周目から。今は「試作」の発見になった`,
            `info`,
          ));
      let m = !!p && n.discovered.length >= (this.s.params.discCap ?? 99),
        h = (this.s.params.discMode === `themes` && !p && discoveryOf(i, a) !== void 0) || m;
      m && this.log(n.idx, `大発見は1人${this.s.params.discCap}つまで。この研究は発見になった`, `info`);
      let g = h ? `G:${i}+${a}` : mergedIdOf(i, a),
        kept = inh.length ? await this.grpInherit(n, g, inh) : [],
        gid = withGroups(g, kept);
      kept.length && this.log(n.idx, `材料の${kept.map((e) => this.grpName(e)).join(`・`)}を引きついだ`, `info`);
      (n.deck.unshift(gid),
        (n.lastResearched = g),
        this.log(n.idx, `${getCard(gid).name}を山札に入れた`, `info`),
        (n.researchCount += 1),
        (this.t.researched = !0));
      // 電気化学：参照電極（研究したとき、2枚引く）
      for (let e of n.field.filter((e) => hasFlag(getCard(e.card), `ec_res2`) || hasFlag(getCard(e.card), `kn_res2`))) (this.draw(n, 2), this.log(n.idx, `${this.uName(e)}：研究したので2枚引いた`, `info`));
      for (let e of n.field.filter((e) => hasFlag(getCard(e.card), `col_res`)))
        ((n.J += 1), this.draw(n, 1), this.log(n.idx, `${this.uName(e)}：研究したので+1J、1枚引いた`, `info`));
      let _ = pairKey(i, a),
        v = !h && discoveryOf(i, a) !== void 0,
        y = 0,
        b = this.s.params.themeClaimMax ?? 1,
        x = v && p && b > 1 ? `${n.idx}:${_}` : _,
        C = !p || b <= 1 || (p.all ?? []).length < b;
      (h &&
        this.log(
          n.idx,
          `（大発見になる組み合わせだが、この対戦の研究テーマではないので発見になった）`,
          `info`,
        ),
        !this.s.seen.includes(x) &&
          C &&
          (this.s.seen.push(x),
          (y = v ? this.s.params.discoveryDp : this.s.params.researchDp),
          (n.dp += y),
          (n.researchDp += y)),
        v && n.discovered.push(g),
        p &&
          v &&
          b > 1 &&
          C &&
          !(p.all ?? []).includes(n.idx) &&
          ((p.all = [...(p.all ?? []), n.idx]), p.by === null && ((p.by = n.idx), this.addTheme())));
      let ee = b > 1 ? void 0 : this.s.themes?.find((e) => e.d === g && e.by === null);
      if (ee) {
        ee.by = n.idx;
        let e = this.s.params.themeBonus ?? 3;
        ((n.dp += e),
          (n.themeDp = (n.themeDp ?? 0) + e),
          (y += e),
          this.log(n.idx, `研究テーマ「${getCard(g).name}」を最初に作った（+${e}点）`, `dp`));
      }
      return (
        this.log(
          n.idx,
          `研究：${getCard(g).name}が生まれた${y ? `（+${y}点）` : ``}`,
          v ? `discovery` : `research`,
        ),
        // 実験台の冷凍機・電気炉などを材料に使うと、自分の温度調整が変わる
        this.s.temp !== void 0 && (await this.phaseCheck()),
        await this.step([g]),
        await this.induce(`research`, { card: g }),
        g
      );
    }
    nextConfTheme(e) {
      return this.s.themeOrder?.[e.confN ?? 0] ?? null;
    }
    confTheme(e) {
      let t = this.s,
        n = t.params,
        r = this.nextConfTheme(e);
      if (!r) return;
      e.confN = (e.confN ?? 0) + 1;
      let [i, a] = getCard(r).parents;
      t.themes ??= [];
      let o = t.themes.find((e) => e.d === r && e.owners);
      if (o) {
        (o.owners.includes(e.idx) || o.owners.push(e.idx),
          this.log(
            e.idx,
            `学会発表：研究テーマ「${getCard(r).name}」（${getCard(i).name}＋${getCard(a).name}）が自分のテーマに加わった（材料はもう棚にある）`,
            `newtheme`,
          ));
        return;
      }
      t.themes.push({ d: r, a: i, b: a, by: null, owners: [e.idx] });
      let c = new Set(t.themePool ?? []),
        l = new Set(t.themeField ?? []);
      for (let e of [i, a])
        if (!c.has(e) && l.has(e)) {
          for (let n = 0; n < 2; n++) t.mdeck.splice(randomInt(t.rng, t.mdeck.length + 1), 0, e);
          (t.themePool ??= []).push(e);
        }
      for (let e of [i, a])
        if (e !== `N01` && e !== `N02`)
          for (let r = 0; r < (n.shelfCopies || t.players.length); r++) (t.shelf ??= []).push(e);
      this.log(
        e.idx,
        `学会発表：自分だけの研究テーマ「${getCard(r).name}」が加わった（${getCard(i).name}＋${getCard(a).name}）`,
        `newtheme`,
      );
    }
    addTheme() {
      let e = this.s,
        t = e.params,
        n = e.themeMax ?? t.themeAdd ?? 0;
      if (!e.themes || e.themes.length >= n || !e.themeRest?.length) return;
      let r = new Set(e.themes.flatMap((e) => [e.a, e.b])),
        i = new Set(e.themePool ?? []),
        a = (e) => getCard(e).parents.every((e) => i.has(e)),
        o = (e) => getCard(e).parents.every((e) => !r.has(e)),
        c = e.themeRest.findIndex((e) => a(e) && o(e));
      (c < 0 && (c = e.themeRest.findIndex(a)), c < 0 && (c = e.themeRest.findIndex(o)), c < 0 && (c = 0));
      let l = e.themeRest.splice(c, 1)[0],
        [u, d] = getCard(l).parents;
      e.themes.push({ d: l, a: u, b: d, by: null });
      let f = new Set(e.themePool ?? []),
        p = new Set(e.themeField ?? []);
      for (let t of [u, d])
        if (!f.has(t) && p.has(t)) {
          for (let n = 0; n < 2; n++) e.mdeck.splice(randomInt(e.rng, e.mdeck.length + 1), 0, t);
          (e.themePool ??= []).push(t);
        }
      let m = t.shelfMode ?? `all`;
      if (m === `all` || m === `late`) {
        for (let n of [u, d])
          if (n !== `N01` && n !== `N02`)
            for (let r = 0; r < (t.shelfCopies || this.s.players.length); r++)
              m === `late` && e.round + 1 < (t.shelfRound ?? 4)
                ? (e.shelfLater ??= []).push(n)
                : (e.shelf ??= []).push(n);
      }
      this.log(
        this.cur.idx,
        `新しい研究テーマ「${getCard(l).name}」が加わった（${getCard(u).name}＋${getCard(d).name}）`,
        `newtheme`,
      );
    }
    canAct(e) {
      let t = getCard(e.card);
      return e.owner !== this.cur.idx ||
        t.power === null ||
        (t.type === `device` && !hasFlag(t, `attacker`)) ||
        this.t.acted.filter((t) => t === e.uid).length >= (hasFlag(t, `double_attack`) ? 2 : 1) ||
        (e.born === this.s.round && !hasFlag(t, `haste`) && !(e.cond && t.fx.hot?.haste) && !this.grpHas(e, `CHO`) && e.hasteR !== this.s.round)
        ? !1
        : this.power(e) > 0 || this.chargeBoostMax(e) > 0;
    }
    chargeToJLeft(e) {
      let t = this.s.params.elecConvert ?? 0;
      return !t || this.fieldRule() !== `elec` || e !== this.cur || this.t.conv
        ? 0
        : Math.floor((e.charge ?? 0) / t);
    }
    chargeToJ(e) {
      let t = this.cur,
        n = this.s.params.elecConvert ?? 0;
      return (
        (e = Math.floor(e)),
        !n || e <= 0 || e > this.chargeToJLeft(t)
          ? !1
          : ((t.charge = (t.charge ?? 0) - n * e),
            (t.J += e),
            (this.t.conv = !0),
            this.log(t.idx, `電荷${n * e}を払って+${e}J（電気のルール）`, `info`),
            !0)
      );
    }
    chargeBoostMax(e) {
      let t = (getCard(e.card).fx.chargeAtk ?? 0) - (e.cboost ?? 0);
      return t > 0 ? Math.min(t, this.p(e.owner).charge ?? 0) : 0;
    }
    chargeUnit(e, t) {
      let n = this.findUnit(e);
      if (!n || n.owner !== this.cur.idx || t < 1 || t > this.chargeBoostMax(n))
        throw Error(`電荷をためられない`);
      ((this.cur.charge = (this.cur.charge ?? 0) - t),
        (n.cboost = (n.cboost ?? 0) + t),
        this.log(this.cur.idx, `電荷を${t}使って、${this.uName(n)}の力+${t}（1回攻撃するまで）`, `info`));
    }
    exciteBy(e, t) {
      if (e.lv === void 0) return 0;
      let n = e.lv;
      return ((e.lv = Math.min(getCard(e.card).fx.lvMax ?? 0, n + t)), e.lv - n);
    }
    exciteLeft(e) {
      if (!this.s.params.qLevels || e !== this.cur || e.J < 1) return 0;
      let t = (this.s.params.qExciteCap ?? 2) + +(this.lawKey() === `planck_ex`);
      return Math.max(0, Math.min(e.J, t - (this.t.excites ?? 0)));
    }
    exciteJ(e) {
      let t = this.cur,
        n = this.findUnit(e);
      if (
        !n ||
        n.owner !== t.idx ||
        n.lv === void 0 ||
        this.exciteLeft(t) <= 0 ||
        n.lv >= (getCard(n.card).fx.lvMax ?? 0)
      )
        throw Error(`励起できない`);
      (--t.J,
        (this.t.excites = (this.t.excites ?? 0) + 1),
        (n.lv += 1),
        this.log(t.idx, `1Jで${this.uName(n)}を励起した（準位${n.lv}）`, `info`));
    }
    canEmit(e) {
      return (
        !!this.s.params.qLevels &&
        e.owner === this.cur.idx &&
        (e.lv ?? 0) > 0 &&
        !!getCard(e.card).fx.emit &&
        (this.t.emitted ?? []).filter((t) => t === e.uid).length < (hasFlag(getCard(e.card), `emit2`) ? 2 : 1)
      );
    }
    async emit(e, t) {
      let n = this.findUnit(e);
      if (!n || !this.canEmit(n) || t < 1 || t > (n.lv ?? 0) || (this.lawKey() === `selection` && t > 1))
        throw Error(`放出できない`);
      ((this.t.emitted ??= []).push(n.uid), await this.emitRun(n, t, !1));
    }
    async emitRun(e, t, n) {
      let r = this.p(e.owner),
        i = getCard(e.card);
      ((e.lv = (e.lv ?? 0) - t), (this.t.emitSum = (this.t.emitSum ?? 0) + t));
      let a = t;
      (!this.t.grating && this.hasFlagP(r, `grating`) && ((this.t.grating = !0), (a += 1)),
        this.log(r.idx, `${i.name}が${t}段【放出】した${n ? `（連鎖）` : ``}（準位${e.lv}）`, `info`));
      for (let t = 0; t < a; t++) await this.runFx(r, i.fx.emit ?? [], i, `【放出】`, e.uid);
      (this.lawKey() === `bohr` && (r.J += t),
        hasFlag(i, `rydberg`) &&
          t >= 4 &&
          ((r.dp += 1), this.log(r.idx, `${i.name}：一度に${t}段【放出】したのでDP+1`, `dp`)));
    }
    turbAt(e) {
      return this.lawKey() === `continuity`
        ? 1 / 0
        : this.p(e.owner).field.some((e) => hasFlag(getCard(e.card), `tank`))
          ? 7
          : this.lawKey() === `navier`
            ? 4
            : 5;
    }
    async addPr(e, t, n) {
      t <= 0 ||
        (n && this.lawKey() === `pascal` && (t += 1),
        (e.pr = (e.pr ?? 0) + t),
        await this.checkTurb(this.p(e.owner)));
    }
    async checkTurb(e) {
      let t = e.field.filter((e) => (e.pr ?? 0) >= this.turbAt(e));
      if (t.length) {
        for (let e of t) e.pr = 0;
        (this.gainJunk(e, `JF`, 1),
          this.st(`hit:turbulence`),
          this.log(
            e.idx,
            `乱流：${t.map((e) => this.uName(e)).join(`・`)}の圧力が0になり、実験台のカードすべての耐久−1（ごみ詰まり1）`,
            `info`,
          ));
        for (let t of [...e.field])
          e.field.includes(t) && ((t.dmg += 1), t.dmg >= this.hp(t) && (await this.destroy(t)));
      }
    }
    flowMul(e) {
      return hasFlag(getCard(e.card), `nozzle`) ? (this.lawKey() === `bernoulli` ? 3 : 2) : 1;
    }
    async fluidFlow(e, t, n) {
      for (let r = 0; r < t; r++) {
        let t = [...e.field];
        if (!t.some((e) => (e.pr ?? 0) > 0)) break;
        let r = this.onFx ? this.fxSnap() : null,
          i = new Set();
        for (let n of t)
          if (!((n.pr ?? 0) <= 0)) {
            if (n.dam)
              (i.add(n.uid), this.log(e.idx, `${this.uName(n)}はせき止められていて流れない`, `info`));
            else if (hasFlag(getCard(n.card), `valve`)) {
              let t = this.deciders[e.idx];
              (t.chooseOption
                ? await t.chooseOption(
                    this,
                    e.idx,
                    [`流す（圧力${n.pr}）`, `止める（ためておく）`],
                    `valve`,
                    [n.card, n.card],
                  )
                : 0) === 1 && (i.add(n.uid), this.log(e.idx, `${this.uName(n)}：弁を閉じた`, `info`));
            }
          }
        let a = new Map(),
          o = 0;
        t.forEach((e, n) => {
          let r = e.pr ?? 0;
          if (r <= 0 || i.has(e.uid)) return;
          e.pr = 0;
          let s = r * this.flowMul(e);
          n < t.length - 1 ? a.set(t[n + 1].uid, (a.get(t[n + 1].uid) ?? 0) + s) : (o += s);
        });
        for (let e of t) {
          let t = a.get(e.uid) ?? 0;
          t && (e.pr = (e.pr ?? 0) + t + +!!hasFlag(getCard(e.card), `leaf`));
        }
        (await this.checkTurb(e),
          this.log(e.idx, `流体のルール：圧力が1つ右へ流れた`, `info`),
          r && this.fxEmit(r, e.idx, t[0].card, `流れ`, t[0].uid),
          o > 0 && (await this.fluidExit(e, t[t.length - 1], o, n)));
      }
    }
    // 放水：右端のカードの圧力をすべて、すぐ出口へ出す（右端がノズルなら2倍）
    async flushRight(e) {
      let t = e.field[e.field.length - 1],
        n = t?.pr ?? 0;
      if (n <= 0) {
        this.log(e.idx, `右端のカードに圧力がない`, `info`);
        return;
      }
      if (t.dam) {
        this.log(e.idx, `${this.uName(t)}はせき止められていて流れない`, `info`);
        return;
      }
      ((t.pr = 0), await this.fluidExit(e, t, n * this.flowMul(t), !1));
    }
    async fluidExit(e, t, n, r) {
      let i = getCard(t.card),
        a = e.hand.filter((e) => e === `JF`).length,
        o = Math.max(0, n + +(this.lawKey() === `torricelli`) - a);
      if (!i.fx.exit?.length) {
        this.log(e.idx, `出口へ圧力${n}が出たが、${i.name}に【出口】の効果がない`, `info`);
        return;
      }
      if (
        (this.log(e.idx, `出口：${i.name}から圧力${o}が出た${a ? `（ごみ詰まりで−${a}）` : ``}`, `info`),
        o <= 0)
      )
        return;
      this.st(`hit:exit`);
      let c = this.onFx ? this.fxSnap() : null;
      for (let t of i.fx.exit) {
        let n = t[0],
          a = t[1] ?? 1;
        if (n === `dp_per_pr`) {
          let t = Math.floor(o / a);
          t && ((e.dp += t), this.log(e.idx, `${i.name}：DP+${t}`, `dp`));
        } else if (n === `J_per_pr`) r ? (e.nextJ += o * a) : (e.J += o * a);
        else if (n === `dmg_per_pr`)
          for (let t = 0; t < o; t++) {
            let t = await this.pick(e, `damage`, a, () => !0);
            if (!t) break;
            await this.damage(t, a);
          }
        else await this.act(e, t, i);
      }
      c && this.fxEmit(c, e.idx, t.card, `出口`, t.uid);
    }
    resSpendLeft(e) {
      return this.fieldRule() !== `wave` || e !== this.cur
        ? 0
        : Math.max(
            0,
            Math.min(e.resCounter ?? 0, (this.s.params.resSpendCap ?? 99) - (this.t.resSpent ?? 0)),
          );
    }
    resUnitLeft(e, t) {
      return Math.max(0, (this.s.params.resUnitCap ?? 99) - ((t === `pow` ? e.resPow : e.resHp) ?? 0));
    }
    resBoost(e, t, n) {
      let r = this.cur,
        i = this.findUnit(e);
      if (!i || i.owner !== r.idx || n < 1 || n > this.resSpendLeft(r) || n > this.resUnitLeft(i, t))
        throw Error(`共鳴カウンターを使えない`);
      let a = getCard(i.card);
      if (t === `pow` && a.power === null) throw Error(`力のないカード`);
      ((r.resCounter = (r.resCounter ?? 0) - n),
        (this.t.resSpent = (this.t.resSpent ?? 0) + n),
        t === `pow`
          ? ((i.temp += n),
            (i.resPow = (i.resPow ?? 0) + n),
            (i.tempSrc ??= []).push(`共鳴 +${n}`),
            this.log(r.idx, `共鳴カウンターを${n}使って、${a.name}の力+${n}（このターン）`, `info`))
          : ((i.shield = (i.shield ?? 0) + n),
            (i.resHp = (i.resHp ?? 0) + n),
            this.log(
              r.idx,
              `共鳴カウンターを${n}使って、${a.name}の耐久+${n}（次の相手のターンの終わりまで）`,
              `info`,
            )));
    }
    maxAttackPower(e) {
      return this.power(e) + this.chargeBoostMax(e);
    }
    chargeNeed = 0;
    chargeOpts = [];
    // 切られて分かれた鎖：次の持ち主のターンだけ、攻撃のダメージが半分（切り捨て）
    polyHalfOn(u) {
      return u.polyHalf !== void 0 && this.cur?.idx === u.owner && this.p(u.owner).turns === u.polyHalf;
    }
    attackTargets(e) {
      if ((e.noAtkT ?? 0) > 0) return [];
      if (this.polyHalfOn(e) && Math.floor(this.power(e) / 2) <= 0) return [];
      let t = this.cur,
        n = this.lawKey(),
        r = this.opponents(t);
      if (this.s.params.adjacentAttack && this.s.players.length >= 3) {
        let e = this.leftOf(t),
          n = this.rightOf(t);
        r = r.filter((t) => t === e || t === n);
      }
      n === `lorentz` && hasFlag(getCard(e.card), `charged`) && (r = [this.leftOf(t)]);
      let i = r
        .flatMap((e) => e.field)
        .filter((e) => !hasFlag(getCard(e.card), `untargetable`) && !e.ec?.one && !(e.sp && n === `complement`))
        .filter((e) => !(hasFlag(getCard(e.card), `lift3`) && (e.pr ?? 0) >= 3));
      if (n === `fermat` && i.length) {
        let e = Math.min(...i.map((e) => this.hp(e)));
        i = i.filter((t) => this.hp(t) === e);
      }
      return i;
    }
    measurable(e) {
      return this.measurePlan(e).map((e) => e.u);
    }
    measurePlan(e) {
      e.charge;
      let t = [];
      for (let n of e.field) {
        let e = getCard(n.card);
        if (e.power === null || !(e.type === `particle` || e.base.includes(`M14`))) continue;
        if (n.ec && this.ecNoMeasure(n)) continue;
        let r = n.pole && this.attracted(n);
        this.power(n) -
          (r && this.inPoleChain(n) ? 1 : 0) -
          (r && this.s.params.magAttNoMeasure && this.fieldRule() === `mag`
            ? (this.lawKey() === `biot` ? 2 : 1) + +!!hasFlag(e, `neodymium`)
            : 0) -
          (this.s.params.resPowMeasure === !1 ? (n.resPow ?? 0) : 0) >=
          3 || (n.ord && e.type === `particle`)
          ? t.push({ u: n, spend: 0 })
          : 0;
      }
      return t;
    }
    canMeasure(e) {
      return (
        !this.s.params.autoMeasure &&
        this.canAct(e) &&
        this.power(e) >= 3 &&
        (!!this.s.params.measurePerUnit || !this.t.measured)
      );
    }
    async measure(e) {
      let t = this.findUnit(e);
      if (!t || !this.canMeasure(t)) throw Error(`計測できない`);
      (this.t.acted.push(t.uid),
        this.st(`try:measure`),
        this.power(t) > (getCard(t.card).power ?? 0) && this.st(`hit:measure_boosted`),
        (this.t.measured = !0));
      let n = this.onFx ? this.fxSnap() : null;
      ((this.cur.dp += 1),
        (this.cur.measureDp = (this.cur.measureDp ?? 0) + 1),
        this.log(this.cur.idx, `${this.uName(t)}で計測した（+1点）`, `dp`),
        n && this.fxEmit(n, this.cur.idx, t.card, `計測`, t.uid),
        await this.step([t.card]));
    }
    async attack(e, t) {
      let n = this.onFx ? this.fxSnap() : null,
        r = this.findUnit(e)?.card ?? ``,
        i = this.s.log.length,
        a = this.findUnit(e),
        o = a?.lv ?? 0;
      try {
        await this.attackInner(e, t);
      } finally {
        (a && (a.cboost = 0),
          a &&
            o > 0 &&
            a.lv !== void 0 &&
            ((a.lv = 0),
            this.log(this.cur.idx, `${this.uName(a)}：準位を${o}段使って攻撃した（準位0）`, `info`)));
      }
      if (n) {
        let t = this.s.log
          .slice(i)
          .filter((e) => e.kind === `coin` || e.kind === `cancel`)
          .map((e) => ({ player: e.player, text: e.text, good: !1 }));
        this.fxEmit(n, this.cur.idx, r, `攻撃`, e, t);
      }
    }
    async attackInner(e, t) {
      let n = this.findUnit(e),
        r = this.findUnit(t);
      if (!n || !r || !this.canAct(n)) throw Error(`攻撃できない`);
      if (!this.attackTargets(n).includes(r)) throw Error(`その相手は攻撃できない`);
      (this.t.acted.push(n.uid),
        (this.t.atks = (this.t.atks ?? 0) + 1),
        this.st(`try:attack`),
        this.power(n) > (getCard(n.card).power ?? 0) && this.st(`hit:attack_boosted`));
      let i = this.lawKey(),
        a = getCard(n.card),
        o = this.power(n);
      (i === `coulomb` && hasFlag(a, `charged`) && (o += 1),
        hasFlag(a, `spin_atk`) && (n.lv ?? 0) > 0 && (o += 1),
        i === `gravity` && this.hp(n) >= 4 && (o += 1),
        i === `diffraction` && isWaveCard(a) && getCard(r.card).type === `device` && (o += 1),
        (o += this.phaseDevAtk(n, r)));
      let c = this.chargeBoostMax(n),
        u = 0;
      if (c > 0) {
        let e = Array.from({ length: c }, (e, t) => c - t);
        (o > 0 && e.push(0),
          (this.chargeOpts = e),
          (this.chargeNeed = this.hp(r) - r.dmg - o - (this.lawMod()?.dmg ?? 0)));
        let t = this.deciders[this.cur.idx],
          i =
            e.length === 1 || !t.chooseOption
              ? 0
              : await t.chooseOption(
                  this,
                  this.cur.idx,
                  e.map((e) => (e ? `電荷を${e}使う（攻撃+${e}）` : `電荷を使わない`)),
                  `chargeatk`,
                  e.map(() => n.card),
                ),
          a = e[Math.max(0, Math.min(e.length - 1, i))];
        a > 0 &&
          ((this.cur.charge = (this.cur.charge ?? 0) - a),
          (o += a),
          (u = a),
          this.log(this.cur.idx, `電荷を${a}使って攻撃+${a}`, `info`));
      }
      let d = o - this.power(n) + (this.lawMod()?.dmg ?? 0);
      if (
        (this.log(
          this.cur.idx,
          `${a.name}で${this.uName(r)}を攻撃（${o + (this.lawMod()?.dmg ?? 0)}${d > 0 && this.s.law ? `、法則「${getCard(this.s.law).name}」で+${d}` : ``}）`,
          `attack`,
        ),
        await this.step([n.card, r.card]),
        await this.induce(`attack`, { unit: n, target: r }),
        !this.cur.field.includes(n) || !this.p(r.owner).field.includes(r))
      )
        return;
      if (
        ((o =
          this.power(n) +
          u +
          (i === `coulomb` && hasFlag(a, `charged`) ? 1 : 0) +
          +(i === `gravity` && this.hp(n) >= 4) +
          (i === `diffraction` && isWaveCard(a) && getCard(r.card).type === `device` ? 1 : 0) +
          (i === `lorentz2` && this.attracted(n) ? 1 : 0) +
          this.phaseDevAtk(n, r) +
          (this.inOn() ? this.inAtkBonus(n, r) : 0) +
          (n.ec ? this.ecAtkBonus(n) : 0) +
          (n.kn ? this.knAtkBonus(n) : 0)),
        i === `uncertainty`)
      ) {
        let e = this.coin();
        if (
          ((this.curSrc = this.s.law),
          this.log(this.cur.idx, `不確定性原理：${this.coinText(e)} → ${e ? `命中` : `外れた`}`, `coin`),
          !e)
        )
          return;
      }
      if (n.sp) {
        let e = this.coin();
        if (
          ((this.curSrc = n.card),
          this.log(
            this.cur.idx,
            `未確定の${a.name}の攻撃：${this.coinText(e)} → ${e ? `当たり` : `外れ`}`,
            `coin`,
          ),
          !e)
        )
          return;
      }
      if (r.sp && !this.t.tunnel) {
        let e = this.coin();
        if (
          ((this.curSrc = r.card),
          this.log(
            this.cur.idx,
            `未確定の${this.uName(r)}への攻撃：${this.coinText(e)} → ${e ? `当たり` : `外れ`}`,
            `coin`,
          ),
          !e)
        )
          return;
      }
      this.polyHalfOn(n) && ((o = Math.floor(o / 2)), this.log(this.cur.idx, `${this.uName(n)}は切られたので、攻撃が半分（${o}）`, `info`));
      let f = this.p(r.owner),
        p = r.dmg + o >= this.hp(r),
        m = (f.ambush ?? []).findIndex((e) => getCard(e).fx.react === `cage`);
      if (
        p &&
        m >= 0 &&
        !hasFlag(a, `pierce`) &&
        !this.t.tunnel &&
        !(isWaveCard(a) && i === `diffraction`) &&
        (await this.deciders[f.idx].wantsCage(this, f.idx, r, n))
      ) {
        let [e] = f.ambush.splice(m, 1);
        this.log(f.idx, `${getCard(e).name}（待ちぶせ）で攻撃を防いだ`, `cancel`);
      } else
        hasFlag(a, `annihilate`) && getCard(r.card).base.includes(`E05`)
          ? (await this.destroy(r), await this.destroy(n), this.log(this.cur.idx, `対消滅！`, `attack`))
          : (await this.damage(r, o, !1, n),
            isWaveCard(a) &&
              hasFlag(getCard(r.card), `reflect_wave`) &&
              this.cur.field.includes(n) &&
              (this.log(f.idx, `反射鏡で波をはね返した`, `attack`), await this.damage(n, o)),
            i === `reaction` &&
              this.cur.field.includes(n) &&
              (this.log(this.cur.idx, `作用反作用の法則：${a.name}にも${o}ダメージが返った`, `law`),
              await this.damage(n, o)));
      // 無機：攻撃したときの効果（王水の★は、器具を壊したら1枚引く）
      n.bk && (await this.inAfterAtk(n, r, getCard(r.card).type === `device`, !f.field.includes(r)));
      // 電気化学：攻撃したとき（電池の2枚とも）
      n.ec && (await this.ecAfterAtk(n));
      n.kn && (await this.knAfterAtk(n));
    }
    // 物性の2人対戦：市場・闇市・研究テーマ・棚を、番の人の派のものに入れかえる
    swapFaction() {
      let e = this.s;
      if (!e.fsets) return;
      let t = this.cur.fac;
      if (t === e.curFac) return;
      for (let t of FACTION_KEYS) e.fsets[e.curFac][t] = e[t];
      for (let n of FACTION_KEYS) e[n] = e.fsets[t][n];
      e.curFac = t;
    }
    // 画面が見る市場など：見る人の派のもの（派がないときは、いつもの s）
    sv(e) {
      let t = this.s;
      if (!t.fsets || e == null) return t;
      let n = this.p(e)?.fac;
      return !n || n === t.curFac ? t : t.fsets[n];
    }
    async startTurn() {
      this.swapFaction();
      this.onTurnStart?.(this);
      let e = this.cur;
      for (let t of e.field) t.shield &&= 0;
      // 物性の罰（耐久−2・力−1）は、決めた人のターンが来たら消える
      for (let n of this.s.players)
        for (let t of n.field)
          (t.penHpTill === e.idx && (delete t.penHp, delete t.penHpTill),
            t.penPowTill === e.idx && (delete t.penPow, delete t.penPowTill));
      if (
        ((this.s.turn = newTurnState()),
        this.s.params.qLevels && this.s.params.qSpont !== !1 && !this.hasFlagP(e, `cooler`))
      ) {
        let t = this.onFx ? this.fxSnap() : null,
          n = [],
          r = null;
        for (let t of e.field)
          if ((t.lv ?? 0) > 0 && !hasFlag(getCard(t.card), `metastable`)) {
            let i = Math.min(t.lv, this.lawKey() === `spont2` ? 2 : 1),
              a = t.lv;
            ((t.lv -= i),
              (r ??= t),
              n.push({ uid: t.uid, card: t.card, player: e.idx, text: `✨準位${a}→${t.lv}`, good: !1 }),
              this.log(e.idx, `自然放出：${this.uName(t)}の準位が${i}段下がった（準位${t.lv}）`, `info`));
          }
        t && r && this.fxEmit(t, e.idx, r.card, `自然放出`, r.uid, n);
      }
      if (
        this.fieldRule() === `wave` &&
        (e.resCounter ?? 0) > 0 &&
        (this.s.params.resDecay || this.s.params.resHalf)
      ) {
        let t = e.resCounter ?? 0;
        ((e.resCounter = this.s.params.resHalf
          ? Math.floor(t / 2)
          : Math.max(0, t - (this.s.params.resDecay ?? 0))),
          e.resCounter !== t && this.log(e.idx, `共鳴の減衰：共鳴カウンター ${t}→${e.resCounter}`, `info`));
      }
      if (
        (e.noResNext &&
          ((this.s.turn.noRes = !0),
          (e.noResNext = !1),
          this.log(e.idx, `逆位相：このターンは【共鳴】が起きない`, `info`)),
        this.fieldRule() === `fluid`)
      ) {
        let t = e.field[e.field.length - 1];
        t &&
          (t.pr ?? 0) > 0 &&
          !getCard(t.card).fx.exit?.length &&
          (this.log(e.idx, `右端の${this.uName(t)}には【出口】がないので、圧力${t.pr}が消えた`, `info`),
          (t.pr = 0));
      }
      this.ecOn() && this.ecTurnStart(e);
      ((e.turns += 1),
        (e.ncUsed = !1),
        e.ambush?.length && (e.ambush = []),
        (e.J = e.nextJ),
        (e.nextJ = 0),
        e.coinPNext !== void 0 &&
          ((this.s.turn.coinP = e.coinPNext),
          this.log(
            e.idx,
            `デコヒーレンス：このターン、コインの表の確率が${e.coinPNext === 0.4 ? `2/5` : e.coinPNext}`,
            `info`,
          ),
          (e.coinPNext = void 0)),
        (e.nextWaveDisc &&=
          ((this.s.turn.waveDisc += e.nextWaveDisc),
          this.log(e.idx, `定常波：このターン、波カードを買うときのコスト−${e.nextWaveDisc}`, `info`),
          0)));
      let t = this.s.params.catchUp;
      if (
        (t &&
          Math.max(...this.s.players.map((e) => e.dp)) - e.dp >= t[0] &&
          ((e.J += t[1]), this.log(e.idx, `トップと${t[0]}点以上離れているので+${t[1]}J`, `info`)),
        this.log(e.idx, `${e.name}のターン`, `turn`),
        e.pend?.length)
      ) {
        let t = e.pend;
        e.pend = [];
        for (let n of t)
          (--n.left,
            n.left > 0
              ? e.pend.push(n)
              : (this.log(e.idx, `${getCard(n.src).name}の【予約】が起きた`, `info`),
                await this.runFx(e, n.acts, getCard(n.src), `【予約】`, null),
                this.pendFired(e)));
      }
      this.lawKey() === `darkE` && ((e.J += 1), this.log(e.idx, `ダークエネルギー：+1J`, `law`));
      this.lawKey() === `in_faraday` && this.inSols(e).length >= 2 && ((e.J += 1), this.log(e.idx, `質量作用の法則：水溶液が2つ以上あるので+1J`, `law`));
      // 反応速度論：自動で進む → 生成物の【毎ターン】（器具などの【毎ターン】より先）
      this.knOn() && (await this.knTurnStart(e));
      this.sgOn() && (await this.sgTurnStart(e));
      let n = this.lawMod()?.turnAll;
      n?.length && this.s.law && (await this.runFx(e, n, getCard(this.s.law), `法則`, null));
      for (let t of [...e.field]) {
        if (!e.field.includes(t)) continue;
        let n = getCard(t.card);
        (hasFlag(n, `accel`) && t.accel < 3 && (t.accel += 1),
          t.inOffT || (await this.runFx(e, n.fx.turn, n, `【毎ターン】`, t.uid)),
          t.ord && n.fx.crit?.turn && (await this.runFx(e, n.fx.crit.turn, n, `秩序相`, t.uid)),
          t.cond && n.fx.hot?.turn && (await this.runFx(e, n.fx.hot.turn, n, `導通`, t.uid)));
        e.field.includes(t) && t.grps?.length && (await this.grpTurn(e, t));
      }
      this.lawKey() === `aromatic` &&
        e.field.some((t) => this.grpOn(t).length >= 2) &&
        ((e.J += 1), this.log(e.idx, `芳香族性：+1J`, `law`));
      for (let t of [...e.field])
        t.sp &&
          e.field.includes(t) &&
          ((t.qage = (t.qage ?? 0) + 1), t.qage >= 1 && (await this.collapse(t, e.idx)));
      for (let t of [...e.field]) {
        let n = getCard(t.card);
        n.fx.fuel &&
          e.field.includes(t) &&
          ((t.age = (t.age ?? 0) + 1),
          t.age >= n.fx.fuel &&
            (this.log(e.idx, `${n.name}の燃料が切れた`, `info`),
            e.field.splice(e.field.indexOf(t), 1),
            this.toDiscard(e, this.leaveId(t))));
      }
      for (let t of [...e.field]) {
        let n = getCard(t.card);
        isDecayCard(n) &&
          e.field.includes(t) &&
          (t.zeno
            ? (t.zeno = !1)
            : ((t.age = (t.age ?? 0) + 1),
              t.age >= Math.max(1, (n.fx.life ?? 2) - +(this.lawKey() === `weak`)) &&
                (await this.decayUnit(e, t, `timer`))));
      }
      for (let t of [...e.field]) {
        let n = getCard(t.card),
          r = (n.fx.rad ?? 0) ? (n.fx.rad ?? 0) + +!!this.hasFlagP(e, `rad_plus`) : 0;
        if (r && e.field.includes(t)) {
          for (let t of this.opponents(e)) {
            let i = this.hasFlagP(t, `shielding`) && !hasFlag(n, `pierce_rad`) ? 1 : 0,
              a = Math.max(0, r - i - +(this.lawKey() === `invsq`)),
              o = t.field.filter((e) => getCard(e.card).type === `particle` || getCard(e.card).type === `device`);
            if (
              o.length &&
              ((this.curSrc = n.id),
              this.log(
                e.idx,
                `【放射線】${n.name}が${t.name}の粒子・装置すべてに${a}ダメージ${i ? `（遮へいで−1）` : ``}`,
                `attack`,
              ),
              a > 0)
            )
              for (let e of o) t.field.includes(e) && (await this.damage(e, a));
          }
          e.field.includes(t);
        }
      }
    }
    async runFxOwner(e, t, n, r, i) {
      if (!t?.length) return;
      if (e === this.cur) {
        await this.runFx(e, t, n, r, i);
        return;
      }
      let a = e.J;
      await this.runFx(e, t, n, r, i);
      let o = e.J - a;
      ((e.J = a), o > 0 && (e.nextJ += o));
    }
    async decayUnit(e, t, n) {
      let r = getCard(t.card);
      if (
        (this.log(
          e.idx,
          `${r.name}が崩壊した${n === `destroyed` ? `（壊されたときにも崩壊が起こる）` : ``}`,
          `decay`,
        ),
        this.fieldRule() === `atom` &&
          n !== `destroyed` &&
          ((e.dp += 1),
          (e.decayDp = (e.decayDp ?? 0) + 1),
          this.log(e.idx, `崩壊で+1点（原子のルール）`, `dp`)),
        n !== `destroyed` &&
          hasFlag(r, `decay_dp2`) &&
          ((e.dp += 2), (e.decayDp = (e.decayDp ?? 0) + 2), this.log(e.idx, `${r.name}：崩壊で+2点`, `dp`)),
        this.opponents(e).some((e) => this.hasFlagP(e, `rods`)) ||
          (await this.runFxOwner(e, r.fx.decay, r, `【崩壊】`, t.uid)),
        this.hasFlagP(e, `geiger`) && this.draw(e, 1),
        this.hasFlagP(e, `plate`) && (e === this.cur ? (e.J += 1) : (e.nextJ += 1)),
        this.lawKey() === `decaylaw` &&
          (this.draw(e, 1), this.log(e.idx, `放射性崩壊の法則：カードを1枚引いた`, `law`)),
        this.lawKey() === `massdefect` &&
          (e === this.cur ? (e.J += 1) : (e.nextJ += 1), this.log(e.idx, `質量欠損：+1J`, `law`)),
        n !== `destroyed`)
      ) {
        let n = e.field.indexOf(t);
        (n >= 0 && (e.field.splice(n, 1), this.toDiscard(e, this.leaveId(t))), await this.chainReact(e));
      }
    }
    chainDepth = 0;
    async chainReact(e) {
      if (!(this.chainDepth >= 3)) {
        this.chainDepth += 1;
        try {
          for (let t of [...e.field]) {
            let n = getCard(t.card);
            n.fx.chain?.length &&
              e.field.includes(t) &&
              ((this.curSrc = n.id),
              this.log(e.idx, `【連鎖】${n.name}`, `chain`),
              await this.runFxOwner(e, n.fx.chain, n, `【連鎖】`, t.uid));
          }
        } finally {
          --this.chainDepth;
        }
      }
    }
    resign(e, t = `quit`) {
      if (this.s.finished) return;
      let n = this.p(e);
      ((n.resigned = !0),
        this.log(
          e,
          t === `drop`
            ? `${n.name}の通信が切れたまま戻らなかったので、${n.name}の負け`
            : `${n.name}がぬけたので、${n.name}の負け`,
          `end`,
        ));
      let r = this.s.players.filter((e) => !e.resigned);
      if (!r.length) return;
      let i = Math.max(...r.map((e) => e.dp)),
        a = [...this.s.order]
          .reverse()
          .map((e) => this.p(e))
          .find((e) => !e.resigned && e.dp === i);
      ((this.s.finished = !0),
        (this.s.winner = a.idx),
        this.log(a.idx, `${a.name}の勝ち！（${i}点・相手がぬけた）`, `end`));
    }
    async endTurn() {
      let e = this.cur;
      // 電気化学：電気量計（計測の前）。計測した電池は覚えておく（塩橋は計測しなかった電池だけ）
      let ecMeas = new Set();
      this.ecOn() && (this.ecBeforeMeasure(e), this.measurePlan(e).forEach((x) => ecMeas.add(x.u.uid)));
      if (this.s.params.autoMeasure)
        for (let { u: t, spend: n } of this.measurePlan(e).slice(
          0,
          (this.fieldRule() === `mag` ? this.s.params.magMeasureCap : void 0) ??
            this.s.params.measureCap ??
            99,
        )) {
          let r = this.onFx ? this.fxSnap() : null;
          n && ((e.charge = (e.charge ?? 0) - n), this.log(e.idx, `計測のために電荷を${n}使った`, `info`));
          let i =
            (this.fieldRule() === `mech` && this.power(t) >= 5 ? 2 : 1) +
            +!!((t.ord && hasFlag(getCard(t.card), `ord_measure_plus`)) || (t.cond && hasFlag(getCard(t.card), `cond_measure_plus`))) +
            this.grpExtra(t, `meas`) +
            +(this.polyLen(t) >= this.polyLongLen(t));
          ((e.dp += i),
            (e.measureDp = (e.measureDp ?? 0) + i),
            this.st(`hit:auto_measure`),
            this.log(e.idx, `${this.uName(t)}で計測した（+${i}点${i === 2 ? `：力学のルール` : ``}）`, `dp`),
            r && this.fxEmit(r, e.idx, t.card, `計測`, t.uid));
        }
      // 電気化学：計測のあと、つないだ電池の負極が1溶ける
      this.ecOn() && (await this.ecEndTurn(e, ecMeas));
      this.sgOn() && this.sgEndTurn(e);
      this.fieldRule() === `fluid` &&
        e.field.some((e) => (e.pr ?? 0) > 0) &&
        (await this.fluidFlow(e, 1, !0));
      for (let t of e.field) ((t.dam = !1), delete t.noLink);
      // 有機：希塩酸（その人のターンの終わりまで）・保護基（次の相手のターンの終わりまで）
      for (let t of this.s.players)
        for (let n of t.field)
          (n.grpOffTill === e.idx && (delete n.grpOff, delete n.grpOffTill),
            n.grpProt !== void 0 && n.grpProt !== e.idx && delete n.grpProt);
      if (this.fieldRule() === `heat` && this.s.params.heatEntDiff !== !1) {
        let t = this.entCount(e),
          n = Math.max(0, ...this.opponents(e).map((e) => this.entCount(e))) - t,
          r = n >= 10 ? 2 : +(n >= 5);
        r &&
          ((e.dp += r),
          (e.entDp = (e.entDp ?? 0) + r),
          this.log(e.idx, `熱のルール：相手のエントロピーが${n}枚多い（+${r}点）`, `dp`));
      }
      let t = e.carryCap > 0 || this.lawKey() === `carry3`,
        n = this.s.params.carryCeil ? Math.ceil(e.J / 2) : Math.floor(e.J / 2),
        i = t ? e.J : this.s.params.carryHalf ? n : 0;
      for (let t of [...e.field]) {
        if (!hasFlag(getCard(t.card), `fridge_end`)) continue;
        let n = e.hand.filter((e) => e === `ENT`).length,
          r = e.discard.filter((e) => e === `ENT`).length;
        if (e.J < 1 || n + r === 0)
          this.log(
            e.idx,
            `冷蔵庫：${e.J < 1 ? `Jが残っていないので` : `エントロピーがないので`}使えなかった`,
            `info`,
          );
        else {
          --e.J;
          for (let t = 0; t < Math.min(2, n); t++)
            (e.hand.splice(e.hand.indexOf(`ENT`), 1), e.discard.push(`ENT`));
          (this.log(e.idx, `冷蔵庫：1J払ってエントロピーを移す`, `info`),
            await this.act(e, [`move_ent`, 2], getCard(t.card)));
        }
      }
      let a = !1;
      if (this.fieldRule() === `elec` && e.J > 0 && (e.charge ?? 0) < this.chargeCap(e)) {
        let t = this.deciders[e.idx];
        if (t.chooseStore && (await t.chooseStore(this, e.idx, e.J, i))) {
          let t = e.J + +(this.lawKey() === `kirchhoff`);
          (this.log(e.idx, `余った${e.J}Jを電荷にためた（電気のルール）`, `info`),
            this.addCharge(e, t),
            (i = 0),
            (a = !0));
        }
      }
      let o = (e) =>
        getCard(e.card).type === `particle` || (!!this.s.params.shieldDevice && getCard(e.card).type === `device`);
      if (!a && this.s.params.shield && this.fieldRule() !== `mag` && e.J > 0 && e.field.some(o)) {
        let t = this.deciders[e.idx],
          n = Math.min(2, e.J),
          r = t.chooseShield ? await t.chooseShield(this, e.idx, n, i) : null,
          a = r ? e.field.find((e) => e.uid === r.uid && o(e)) : null;
        if (a && r) {
          let t = Math.max(1, Math.min(n, r.n));
          ((a.shield = (a.shield ?? 0) + t),
            (i = 0),
            this.log(e.idx, `${this.uName(a)}にシールド（耐久+${t}）。Jは持ち越さない`, `info`));
        }
      }
      ((e.nextJ += i),
        (e.carryCap = 0),
        this.lawKey() === `ent_each_turn` &&
          (this.gainEnt(e, 1), this.log(e.idx, `熱力学第2法則：エントロピー1`, `law`)),
        (e.resLast = this.t.resHappened),
        (e.playsLast = this.t.plays ?? 0),
        (e.atkLast = !!this.t.atks),
        (e.wavesLast = this.t.waves),
        (e.resGainedLast = this.t.resGained ?? 0),
        (e.emitLast = this.t.emitSum ?? 0));
      let c = [];
      if (this.s.params.keepOne) {
        let t = e.hand.map((e, t) => (e === `ENT` || getCard(e).type === `junk` ? -1 : t)).filter((e) => e >= 0),
          n = this.deciders[e.idx];
        // 糖質化学：シクロデキストリン1つにつき、もう1枚残せる
        let km = this.sgOn() ? this.sgKeepMax(e) : 1;
        for (let k = 0; k < km && t.length && n.chooseKeep; k++) {
          let r = await n.chooseKeep(this, e.idx, t, k);
          if (r === null || !t.includes(r)) break;
          (c.push(...e.hand.splice(r, 1)), this.log(e.idx, `手札を1枚、次のターンに残した`, `info`));
          t = e.hand.map((e, t) => (e === `ENT` || getCard(e).type === `junk` ? -1 : t)).filter((e) => e >= 0);
        }
      }
      (this.toDiscard(e, ...e.hand, ...e.played), (e.hand = c), (e.played = []));
      for (let t of this.s.players)
        for (let n of t.field)
          ((n.dmg = 0),
            t === e &&
              ((n.temp = 0),
              (n.resPow = 0),
              (n.resHp = 0),
              (n.debuff = 0),
              (n.tempSrc = []),
              (n.debuffSrc = void 0)));
      for (let t of this.s.players) {
        (t.shieldT ?? 0) > 0 && --t.shieldT;
        for (let e of t.field) ((e.noAtkT ?? 0) > 0 && --e.noAtkT, (e.shieldT ?? 0) > 0 && --e.shieldT, (e.polyRedT ?? 0) > 0 && --e.polyRedT, (e.ecPlateT ?? 0) > 0 && --e.ecPlateT, (e.knRedT ?? 0) > 0 && --e.knRedT);
      }
      // 一時的な耐久+（無機・沸騰石・アニール）は分野によらず、次の相手のターンの終わりで消す
      this.inEndTurn();
      let keep = e.tmodKeep ?? [];
      e.tmodKeep = [];
      e.tmods?.length &&
        ((e.tmods = keep),
        this.log(e.idx, `急な温度調整が終わった（実験台の温度${this.benchTemp(e)}）`, `info`),
        await this.phaseCheck());
      !e.tmods?.length && keep.length && (e.tmods = keep);
      this.draw(e, Math.max(0, this.s.params.handSize - e.hand.length));
      for (let e = 0; e < (this.lawKey() === `hubble` ? 2 : 1); e++)
        this.s.market.length &&
          this.s.mdeck.length &&
          (this.s.mdeck.unshift(this.s.market.shift()), this.s.market.push(r.drawMarket(this.s)), (this.s.market = this.s.market.filter(Boolean)));
      // 物性：ターンの終わりごとに室温へ戻る（solidReturnEach）。どちらの番も、戻ったあとの温度から始まる
      this.s.params.solidReturnEach && (await this.roomReturn());
      return this.advanceTurn();
    }
    async advanceTurn() {
      for (;;) {
        if (((this.s.curPos += 1), this.s.curPos >= this.s.order.length)) {
          ((this.s.curPos = 0),
            (this.s.round += 1),
            this.s.params.solidReturnEach || (await this.roomReturn()),
            this.eraLaw(),
            this.s.temp !== void 0 && (await this.phaseCheck()),
            [this.s, ...Object.entries(this.s.fsets ?? {}).filter(([e]) => e !== this.s.curFac).map(([, e]) => e)].forEach(
              (e, t) =>
                e.shelfLater?.length &&
                this.s.round + 1 >= (this.s.params.shelfRound ?? 4) &&
                ((e.shelf = [...(e.shelf ?? []), ...e.shelfLater]),
                (e.shelfLater = []),
                (e.shelfOpenAt = this.s.round),
                (e.shelfOpenBuys = []),
                t || this.log(this.cur.idx, `研究テーマの材料が棚に並んだ`, `shelf`)),
            ));
          let e = this.s.players.filter((e) => !e.surrendered),
            t = Math.max(...e.map((e) => e.dp));
          if (t >= this.s.params.target || this.s.round >= this.s.params.maxRounds) {
            let e = [...this.s.order]
              .reverse()
              .map((e) => this.p(e))
              .find((e) => !e.surrendered && e.dp === t);
            return (
              (this.s.finished = !0),
              (this.s.winner = e.idx),
              this.log(e.idx, `${e.name}の勝ち！（${t}点）`, `end`),
              !0
            );
          }
        }
        if (!this.cur.surrendered) break;
      }
      return (await this.startTurn(), !1);
    }
    async surrender(e) {
      if (this.s.finished) return !0;
      let t = this.p(e);
      if (t.surrendered) return !1;
      ((t.surrendered = !0), this.log(e, `${t.name}が降参した`, `end`));
      let n = this.s.players.filter((e) => !e.surrendered);
      if (n.length <= 1) {
        let e = n[0] ?? t;
        return (
          (this.s.finished = !0),
          (this.s.winner = e.idx),
          this.log(e.idx, `${e.name}の勝ち！（相手が降参した）`, `end`),
          !0
        );
      }
      return (
        this.cur === t &&
        (this.toDiscard(t, ...t.hand, ...t.played), (t.hand = []), (t.played = []), this.advanceTurn())
      );
    }
    ranked() {
      return [...this.s.players].sort(
        (e, t) =>
          Number(!!e.surrendered) - Number(!!t.surrendered) ||
          t.dp - e.dp ||
          +(t.idx === this.s.winner) - (e.idx === this.s.winner),
      );
    }
    async begin() {
      await this.startTurn();
    }
  };
installInorg(Game);
installEchem(Game);
installKinetics(Game);
installSugar(Game);
export {
  BUY_LIMITS,
  FIELD_WIN_DATA,
  Game,
  RULES_VERSION,
  recommendedDeck,
  seatStartJ,
  starterCardLimits,
  deckComboProblem,
  starterDeck,
};
