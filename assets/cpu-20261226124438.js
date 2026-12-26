import {
  CHEM_FIELD_IDS,
  FIELD_IDS,
} from "./fields-20261226124438.js";
import {
  FIELD_WIN_DATA,
  Game,
} from "./rules-20261226124438.js";
import {
  TYPE_RANK,
  activeCardIds,
  discoveryOf,
  getCard,
  polyKinds,
  polyLenOf,
  polyStatOf,
  hasFlag,
  isDecayCard,
  isUnitCard,
  isWaveCard,
  mergedIdOf,
  pairKey,
  IN_LIQ,
  IN_SOL,
  IN_ION,
} from "./view-20261226124438.js";
import { inMixPure, inIdOf, inIsSolCard } from "./inorg-20261226124438.js";
import { ecIsMetal, ecPair, ecOrder } from "./echem-20261226124438.js";
import { knSpec, knStageAt } from "./kinetics-20261226124438.js";
import { sgFullValue } from "./sugar-core-20261226124438.js";
var COMMON_FEATURE_NAMES = [
    `点差`,
    `自分の点`,
    `勝利点までの残り`,
    `J`,
    `デッキの平均の値段`,
    `デッキの枚数`,
    `実験台の数`,
    `実験台の力の合計`,
    `計測できる粒子`,
    `エントロピー`,
    `大発見`,
    `研究テーマの残り`,
    `周回`,
    `相手の実験台の力`,
    `相手の計測できる粒子`,
    `相手の最高点の残り`,
    `定数`,
    `点差×周回`,
    `実験台の耐久の合計`,
    `装置の数`,
    `論文の数`,
    `相手の大発見`,
    `相手の実験台の数`,
  ],
  featureCardCache = new Map();
function featureCardIds(e) {
  let t = featureCardCache.get(e);
  return (
    t ||
      ((t = activeCardIds()
        .filter((t) => {
          let n = getCard(t);
          // 100Jのカードは学習のあとで足したので、入れない（入れると、学習ずみの重みとカードの並びがずれる）
          return (n.field === e || t.startsWith(`N`)) && n.type !== `law` && n.type !== `paper` && (n.cost ?? 0) < 100;
        })
        .sort()),
      featureCardCache.set(e, t)),
    t
  );
}
var POLY_ACTS = new Set([`poly_cut`, `poly_xl`, `poly_dexl`, `poly_block`, `poly_stop`, `poly_addlink`, `poly_nolimit`, `poly_sift`, `poly_reclaim`, `poly_plast`, `poly_stretch`, `poly_cf`, `poly_mw`, `poly_xl3_dp`, `J_if_polylen`, `poly_longJ`, `poly_water_j`, `junk_trash_j`, `trash_water`]);
function featureNames(e) {
  let t = featureCardIds(e);
  return [
    ...COMMON_FEATURE_NAMES,
    ...t.flatMap((e) => [
      `持っている:${getCard(e).name}`,
      `自分の実験台:${getCard(e).name}`,
      `相手の実験台:${getCard(e).name}`,
    ]),
    ...[1, 2, 3].flatMap((e) => [`テーマ${e}の材料`, `テーマ${e}を作った`]),
    ...(e === `poly` ? POLY_FEATURE_NAMES : []),
  ];
}
// 高分子だけの特徴（学習用）：鎖の数・いちばん長い鎖・長い鎖・架橋・計測できる鎖（自分と相手）
var POLY_FEATURE_NAMES = [`自分の鎖の数`, `自分のいちばん長い鎖`, `自分の長い鎖`, `自分の架橋`, `相手の鎖の数`, `相手のいちばん長い鎖`, `相手の長い鎖`, `相手の架橋`, `自分の手札の単量体`];
function polyFeatures(e, t, n) {
  let r = (t) => t.field.filter((e) => e.chain),
    i = (t) => Math.max(0, ...t.field.map((t) => e.polyLen(t))),
    a = (t) => t.field.filter((t) => e.polyIds(t) && e.polyLen(t) >= e.polyLongLen(t)).length;
  return [r(t).length / 3, i(t) / 6, a(t) / 2, t.field.filter((e) => e.xl).length / 2, r(n).length / 3, i(n) / 6, a(n) / 2, n.field.filter((e) => e.xl).length / 2, t.hand.filter((e) => getCard(e).fx?.poly).length / 3];
}
function featureVector(e, t) {
  let n = commonFeatures(e, t),
    r = e.s.fields?.length === 1 ? e.s.fields[0] : null;
  if (!r) return n;
  let i = featureCardIds(r),
    a = e.p(t),
    o = e.s.players.filter((e) => e.idx !== t),
    s = o.reduce((e, t) => (t.dp > e.dp ? t : e), o[0]),
    c = new Map(),
    l = new Map(),
    u = new Map();
  for (let e of [...a.deck, ...a.hand, ...a.discard, ...a.played, ...a.field.map((e) => e.orig ?? e.card)])
    c.set(e, (c.get(e) ?? 0) + 1);
  for (let e of a.field) l.set(e.orig ?? e.card, (l.get(e.orig ?? e.card) ?? 0) + 1);
  for (let e of s.field) u.set(e.orig ?? e.card, (u.get(e.orig ?? e.card) ?? 0) + 1);
  let d = [...n];
  for (let e of i) d.push((c.get(e) ?? 0) / 3, (l.get(e) ?? 0) / 2, (u.get(e) ?? 0) / 2);
  let f = e.s.themes ?? [];
  for (let e = 0; e < 3; e++) {
    let n = f[e];
    d.push(n ? (+!!c.get(n.a) + +!!c.get(n.b)) / 2 : 0, n && (n.all ?? []).includes(t) ? 1 : 0);
  }
  r === `poly` && d.push(...polyFeatures(e, a, s));
  return d;
}
function commonFeatures(e, t) {
  let n = e.p(t),
    r = e.s.params.target,
    i = e.s.players.filter((e) => e.idx !== t),
    a = i.reduce((e, t) => (t.dp > e.dp ? t : e), i[0]),
    o = ((e) => [...e.deck, ...e.hand, ...e.discard, ...e.played])(n),
    c = o.reduce((e, t) => e + (getCard(t).cost ?? 0), 0) / Math.max(1, o.length),
    l = (t) => t.field.reduce((t, n) => t + Math.max(0, e.power(n)), 0),
    u = (t) => t.field.reduce((t, n) => t + Math.max(0, e.hp(n) - n.dmg), 0),
    d = (e.s.themes ?? [])
      .filter((e) => !e.owners || e.owners.includes(t))
      .filter((n) =>
        (e.s.params.themeClaimMax ?? 1) > 1 ? !(n.all ?? []).includes(t) : n.by === null,
      ).length;
  return [
    (n.dp - a.dp) / r,
    n.dp / r,
    (r - n.dp) / r,
    Math.min(n.J, 12) / 10,
    c / 5,
    o.length / 20,
    n.field.length / 5,
    l(n) / 15,
    e.measurable(n).length / 3,
    o.filter((e) => e === `ENT`).length / 5,
    n.discovered.length / 2,
    d / 3,
    e.s.round / 15,
    l(a) / 15,
    e.measurable(a).length / 3,
    (r - a.dp) / r,
    1,
    ((n.dp - a.dp) / r) * (e.s.round / 15),
    u(n) / 15,
    n.field.filter((e) => getCard(e.card).type === `device`).length / 3,
    o.filter((e) => getCard(e).type === `paper`).length / 3,
    a.discovered.length / 2,
    a.field.length / 5,
  ];
}
function predictWinChance(e, t) {
  let n = 0;
  for (let r = 0; r < t.length && r < e.w.length; r++) n += e.w[r] * t[r];
  if (e.h) {
    let { W: r, b: i, v: a } = e.h;
    for (let e = 0; e < a.length; e++) {
      let o = i[e],
        s = r[e];
      for (let e = 0; e < t.length && e < s.length; e++) o += s[e] * t[e];
      n += a[e] * Math.tanh(o);
    }
  }
  return 1 / (1 + Math.exp(-n));
}
var GENERAL_LEARNED_LEVELS = [
    {
      rollouts: 4,
      horizon: 3,
      model: {
        w: [
          1.3747607463241143, 0.7538985938513768, -0.9455804063818667, 0.1699798264439374, 3.2767427716887823,
          -0.44017076908047104, -0.5013695437643856, 0.1670686799843462, 1.416567493864203,
          0.7294867100278549, 0.7608231212903084, -0.331716836196093, -0.5369866362335612,
          -2.2307365404367165, -1.4929737172457664, 1.1635129485446531, -0.19331228672798284,
          4.572070956955157, 1.0290891691792736, -0.7021303609530488, -2.0966173587451866,
          -0.6607193231554482, 0.009242503912808326,
        ],
        trainedOn: 2508,
        note: `2026-12-02T16:38`,
      },
      name: `学習した研究者2`,
      budgetMs: 1e3,
      attackSearch: !0,
    },
  ],
  STYLE_STRENGTH = { newton: 1, boltzmann: 0.5, faraday: 0.25, young: 0.75, curie: 1, einstein: 1, schrodinger: 1, org_rush: 1, org_guard: 1, org_double: 1, org_research: 1 },
  GENERAL_LEVEL_KEEP = { keep: [1, 11], note: `sim-pipeline.ts が書く：はっきり差のある段階だけ（1つ下に60%以上勝つ）` },
  FIELD_LEVELS = {
    mech: {
      keep: [1, 2, 3, 4, 7, 9, 11],
      extra: [
        {
          rollouts: 5,
          horizon: 5,
          model: {
            w: [
              5.325649774482753, 0.29309624521904676, -1.4778591779163566, -0.37501378902916904,
              1.3983250667695937, 0.08443728488972523, -0.0058552721012403155, 0.3892111241144548,
              0.19227154266542315, -1.0975424258531138e-7, 0.5079025890379992, -0.946240144971479,
              0.32941855154869515, -1.6555952477257152, -0.7431989248614352, 1.3413332168697445,
              -0.7384125092268214, 0.7990320999172278, 0.9360587346009943, -0.2110935078079915,
              -2.2145548969313564, -1.5939240831226988, -2.348730926719199, -0.9771929248292957, 0, 0,
              0.45883364144183836, 0, 0, -0.3234569538441822, 0, 0, -0.3483526414727697, 0, 0,
              -0.3179961371201808, 0, 0, -0.6753024680124223, 0.06784109247740563, 1.2162297437502076,
              1.3442050618616206, 0.3526261813005072, -0.8802759133653084, -0.8127918775857315,
              -0.5854332953803333, 0.571324390657543, 1.2702036645418688, -0.6439062012609456,
              0.5884319010424613, 0.7672595180572167, -0.2734817526697019, -0.21152055101838393,
              -0.612493584035119, -0.5930156108765489, 0.8837685274455532, -0.5557962491619447,
              -0.47377118269996954, 0.6284391256546316, 1.2292421290675222, 0.6096708397061171,
              -1.5961022584104816, -0.8904869978559672, -1.1029529510828044, 0.1133445814321117,
              0.9170742921868655, 0.9598199838503233, -0.44129874657158746, 2.6456279698905423,
              1.4665527697468348, -2.619777772376349, -1.220424542658822, 0, 0, -0.4924635147596587, 0, 0,
              -2.248722569343344, 0, 0, 1.5859444003842262, 0, 0, -1.6529348524212566, 1.226043520196735,
              -1.403220087559713, 1.2902876224144026, 0, 0, -4.191421023893138, 0, 0, 0.033274388223561414,
              -0.6429769107206728, -0.16261880615422242, 0.7071325873551119, 0, 0, -0.8186083086482351,
              0.42523769443449744, 1.0740455117094687, -0.4878057479432201, 0.10280485068701008,
              -1.11350005358845, -0.3235313615080747, 0.28449639868417026, 0.4562006818469638,
              -1.66985532627105, 0, 0, 0.8715346680673663, 0, 0, -1.6067617056292383, 0, 0,
              1.0934583274162442, 0, 0, 0.9453552025243024, 0, 0, 1.952662358790321, 0, 0,
              -0.8326432513431901, 0, 0, -0.11825493995438219, 0, 0, 0.7869173115698895, 0.17220052995028795,
              -0.26760920525732973, 0.2798971322220417, 0.19420936546280038, -0.4922236264609317,
            ],
            trainedOn: 4103,
            note: `2026-12-07T14:39`,
          },
          name: `力学の学習した研究者7`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
    heat: {
      keep: [1, 2, 3, 4, 6, 7, 10, 11],
      extra: [
        {
          rollouts: 10,
          horizon: 4,
          model: {
            w: [
              0.5467787091103714, 1.059240329399807, -1.2325045294383687, 0.5954653257086587,
              4.545837051511907, -0.35675220060120433, 0.3558156706840708, 1.6019032060560812,
              0.44618211741890074, 0.015397085182656235, 0.28807709122319336, -0.2758159540373636,
              -0.8188523832493448, -2.6415479266542667, -0.3266516416704044, 0.7260542695417528,
              -0.2872052450799142, 6.519151426804316, 0.773802158176866, -0.08244330966877528,
              -2.096522257065199, 0.09980964613490592, -1.3578687700603076, 1.2798695680590604, 0, 0,
              1.4757947989378852, 0, 0, 0.9676594112087396, 0, 0, -2.3548674273740446, 0, 0,
              0.44768979429547956, 0.14437798043751407, -0.45376309433703593, -0.3862967109634592,
              -0.5660253458494862, 1.1076850241902065, 1.1954168951708617, 0.8205302798929974,
              -1.3768816490968516, 1.692532251251061, 0.22085862282744692, -0.5002161685820969,
              0.21757104188972373, -0.16811749344778146, -0.2800538939493287, -2.374176829510444,
              0.11881261859113883, 1.0080702175917844, -0.7543590567826562, -0.564522941895254,
              -0.012365592725574038, 0.8644815084754224, 0, 0, -0.047626219889882096, 0.98749004970067,
              0.6271228075977202, 2.615385885575021, -2.825742918475506, 1.4229222359330427,
              -2.252556611024711, 0.8780912133609405, 0.4106399929568414, -0.5398851226651424, 0, 0,
              -0.8959144937662552, 0, 0, 0.6325284003349932, 0, 0, -0.06304973696371323, 0, 0,
              -1.1956060639235786, -0.6688008341560843, 1.7066550011385273, -1.801681488998275,
              -0.11739467266949583, 0.14771406003029927, -0.7193842388658868, 0, 0, 0.8214085367026813, 0, 0,
              0.3104269850835399, -0.5900960086899363, 0.532000728286851, 1.4564427248060463, 0, 0,
              0.6262559622185341, 0.45616940412494167, -0.9106686482901521, -0.1619387300304218,
              0.0352051554108193, -0.06725553944702373, 0.9967520874515077, 0, 0, 1.58891523490099,
              0.9719492335175475, -0.8001950265876788, -0.2466592790880774, 0, 0, 1.3652392163158276, 0, 0,
              -0.7782144727344759, 0, 0, -1.396505793213982, 0, 0, 1.4856122412149082, 0, 0,
              0.49359078372935905, 0, 0, -0.07766364201915302, 0, 0, 0.3298208930534498, 0, 0,
              -0.37122019898614617, -0.3254912078510847, 0.32666583714225395, -0.5590603844956378,
              0.9199796733207044, -0.21238909782582657,
            ],
            trainedOn: 4804,
            note: `2026-12-08T04:48`,
          },
          name: `熱の学習した研究者8`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
    elec: {
      keep: [1, 3, 5, 7, 8, 9, 10, 11],
      extra: [
        {
          rollouts: 10,
          horizon: 4,
          model: {
            w: [
              4.799971218827972, 1.221595848141708, -1.2223796631390915, 0.39527545979077744,
              2.5976984444031053, -0.26553189966803686, -0.7853001442346331, 0.11234226718494807,
              1.9603388295782176, -1.0975424258531138e-7, -0.05725910117294472, -0.41518038357017994,
              -0.833635359591045, -0.3052850707371136, -1.4248503677107707, 1.4437073035991714,
              -0.21631971209316148, 4.392834411213287, 0.6564100706742448, -0.5720158246258538,
              1.2990751681804222, -0.345660582869105, -0.259014269303635, 3.894751625158169, 0, 0,
              -5.85331980569645, 0, 0, 0.5078989776725888, 0, 0, -3.0928026916830382, -0.5382199836638173,
              -0.08509393505942497, 0.6606774849076444, 0.019587048929094828, 0.672124446444161,
              -1.0048375890577808, 0, 0, -0.8557355488900157, 0, 0, -2.6697828804996906, 0, 0,
              -0.9614346042281704, 1.251544638922448, -0.26019982413686943, -1.735478053221648,
              0.8200611482938904, -1.5755235691556897, -1.6059001611910089, 0, 0, 0.3924448479069401,
              -0.9000331900326264, 1.6369207237346526, 0.41223734159931186, 0, 0, 0.7003520404572285,
              0.7213040140331666, -0.08392466407051966, 0.8356370411435319, 0, 0, 0.362397133690128, 0, 0,
              0.49517662443638516, 0, 0, 1.5241984414566863, -0.3758936380615733, -0.17970930383426043,
              2.2846186787602942, -0.10064202712582887, -1.8240616202951858, -2.1827603301624032,
              -0.1723269646394755, 0.7127653018957555, 0.2037517089301587, -0.3346468012809228,
              0.3369486465633285, -0.9378129286446495, -0.5457670565350644, 0.9065169678673224,
              1.175503360407958, 0.047382382876210646, -0.9807585320496177, -2.4291077177191016,
              -0.49180611037655825, 0.3111237943496129, 2.2624312715234494, 0.13646224728567896,
              0.800808725971447, -0.2904758232069723, -0.08100925567344429, 0.5519443857540491,
              -1.9527047483988138, 0, 0, -1.6956384031600795, 0, 0, 1.0211101253343582, 0, 0,
              -0.4319242157991425, 0, 0, 0.2771865847690629, 0, 0, 1.344919519249263, 0, 0,
              -0.5302133288397145, 0, 0, -2.2324088461109004, 0, 0, 2.100893117927986, 0, 0,
              -0.669235803703019, 0, 0, -0.11942858776363588, 0, 0, 1.1785404160553001, 0, 0,
              1.0348614999439267, 0, 0, 0.4929618335429133, 0.38218181894321485, 0.9312029072459392,
              0.14147636672316294, -0.2522033542125644, -0.48152928647743015,
            ],
            trainedOn: 3908,
            note: `2026-12-09T13:53`,
          },
          name: `電気の学習した研究者8`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
    mag: { keep: [1, 3, 4, 5, 6, 7, 8, 10], extra: [] },
    wave: {
      keep: [1, 2, 6, 7, 8, 9, 11],
      extra: [
        {
          rollouts: 7,
          horizon: 4,
          model: {
            w: [
              6.781253056896637, 0.9359369327019444, -1.4756854430502018, -0.18544524561844308,
              2.3095007512547774, -0.5956470884091986, -0.25145908297117603, -0.9664640416141951,
              0.3680501287563203, -1.0975424258531138e-7, -0.26290504012537547, -0.4266355687707956,
              0.6876153282163707, -2.2928765065575, -1.8259303381625354, 2.5884409799775803,
              -0.5360445506406902, 3.8121273528064887, 1.2884654923768004, -1.6176569583373566,
              -0.7830490960969244, 1.0361838089149524, 1.6416039617914042, 0.18788958641837042, 0, 0,
              0.3704008693817366, 0, 0, 0.20451853588587868, 0, 0, 0.1361391299703153, 0, 0,
              0.8519320002202727, 0, 0, -0.498359127695752, 0, 0, -2.267685738640388, 0, 0,
              2.0010026858135657, 0, 0, 0.319072008530482, 0, 0, 0.6715455733772133, 0, 0, 2.0992691830693175,
              0, 0, -1.0770942765173217, 0.522069597903707, 0.6890787966799872, -1.3894850003501793,
              0.4405921290884426, 0.6400708144819518, 2.10129891922714, 0.43153123376765834,
              -0.2532646099493395, -0.18408930998035644, 0.7686398927173449, -0.9693327436270687,
              0.7236577349083981, 1.1984712679815863, -1.4521076426189405, 0.12175954988632284,
              0.19939160689327964, -0.21471968486734197, 0.7755996231132761, 0, 0, -0.628390582999449,
              -0.8653622994910659, -0.70679794669637, -2.677133455868524, 0.48536328953996044,
              1.9488782079709992, 0, 0, 0, 0.3599968044313172, 0, 0, -0.5114704651281256, 0, 0,
              -0.8262176268496979, 0, 0, -0.7936056904327401, 0, 0, 2.0629600985656404, 0, 0,
              -0.4394749604079546, 0, 0, -0.995917353896454, -0.12972641782072053, 0.4109772177164527,
              0.528921407695348, 0.19253069566828485, 0, -0.17477932954293518, -1.6953028113202149,
              2.1809296191897674, 0.5273153328938376, 0.35619709825161, 2.1787305551735523,
              1.3139021398861837, 0.9403718240131342, 0.26577427044750224, -0.29648383758936003,
              -1.3567834665293041, -0.21163587478316356, 2.0066890763108534, 1.0133357834745684,
              -1.087886740861846, 1.278684456274854, 0.3839656053670742, -2.061631247571851,
              -0.2863068714109857, 0, 0, 2.6823641137507503, 0, 0, -0.9364990503838342, -1.3507377863583088,
              -0.4211464291001168, -0.5439955005127823, -0.21849069023281223, 0.646339250408512,
            ],
            trainedOn: 2462,
            note: `2026-12-06T08:57`,
          },
          name: `波の学習した研究者7`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
    atom: {
      keep: [1, 2, 4, 5, 7, 9, 11],
      extra: [
        {
          rollouts: 5,
          horizon: 4,
          model: {
            w: [
              6.959847828211857, 2.3214590260490233, -2.1496349458814805, 0.9071352939630412,
              2.4530845323171673, -0.2875603297673675, -0.06259568265415803, 1.5032651727070616,
              0.48142872904186773, -1.0975424258531138e-7, 0.12009416193308514, -0.36413584069267796,
              -4.292357332983881, -1.2404597651346618, 2.423101187350526, 2.582785976701763,
              -0.31674545832425455, 6.1975355719902465, 1.833811355051341, 1.0277061680175323,
              -4.439521722009016, 1.913854931903558, -0.5322962805246734, -0.06253733832830784, 0, 0,
              -0.4677305032772673, 0, 0, -0.09656798591931758, 0, 0, 1.9809743257784536, 1.577719607023515,
              -3.004545604680287, -2.8313002439976103, -2.555044177618977, 3.0679165083479236,
              3.3165116569604107, 1.9276596359591074, -4.147841941057753, 1.8096010668679459,
              0.08561273614980831, 0.589606008065543, 0, 0, 0, 0.9544470450427519, -0.6544282297263101,
              -4.624399716657055, 3.9658362773629174, 1.9010305974419652, -5.04204741266285,
              -2.005182437359045, 0, 0, 4.6764020516762805, 0, 0, -2.9584928400418575, 0, 0,
              3.2984173140581317, 1.5194978402774766, -3.4335851999181712, -3.3285820339445595,
              0.1708888101218296, 2.56940640138924, -1.383611105099112, -2.9710547350758656,
              0.3804505428247773, 1.249176444376302, 1.3376905488651583, -0.8434769062155978, 0, 0, 0,
              -1.2679981301277405, -1.3406636346134047, 0.3507931451317972, 2.64187819298022,
              0.26928163134101196, 0.8048014624020613, 0, 0, 0, 0.380516747717293, 0, 0, -6.887548230605062,
              0, 0, -2.123570426126732, 0, 0, -2.43186991559441, -3.564338835742171, 0.973024092706695,
              -2.2666253440402553, 0, 0, 0.9241945117955165, 0, 0, -0.885339120107629, 0, 0,
              -1.4704638102434904, 1.232020458581945, 1.8812037182305017, -0.5953021407437714,
              -0.08565902588266061, 1.2262607976168025, 0.8308094374097053, 0, 0, -0.6470647235651902, 0, 0,
              -2.369907642943953, 0, 0, 3.6518209701624826, 0, 0, -1.1424233050399557, 0, 0,
              4.455236861375352, 0, 0, -0.7236655961553357, 0.22753387104441122, -0.5426428871534791,
              -1.7695555890320083, 0, 0, -0.530998806722731, -0.6528937837394643, -0.6502148476479978,
              -0.19986960054501982, 1.1673762468524123, 0.05599913679767294,
            ],
            trainedOn: 908,
            note: `2026-12-03T21:39`,
          },
          name: `原子の学習した研究者7`,
          budgetMs: 1e3,
          attackSearch: !0,
        },
      ],
    },
    rel: {
      keep: [1, 2, 3, 5, 7, 10, 11],
      extra: [
        {
          rollouts: 10,
          horizon: 4,
          model: {
            w: [
              5.671710719326162, 0.10240465192899882, -1.2050800487759012, -0.6631734150215096,
              3.070484833025914, 0.39591595660626766, 0.6210375943811375, -1.183123160647955,
              1.4709370515709166, -1.0975424258531138e-7, -0.01769540365221638, -0.619019256745055,
              -1.0978157318739463, 0.384470647353059, -1.2718633466697764, 1.7869110160906911,
              -0.5828121867654845, 3.6922047002259735, 1.7402913674741292, -1.3315484236688733,
              -0.7409431564866784, -0.677512839877752, -1.078556796767778, -2.343208752255188, 0, 0,
              0.05412924141897803, 0, 0, 2.5623294815199307, 0, 0, -0.5112511208656331, 0, 0,
              -0.34122052383387247, 0, 0, -0.2267675248850914, 0, 0, -1.6833451141302176, 0, 0,
              -0.8281408755835041, 0, 0, -2.060663924071763, -0.04048026894242278, 0.08205825708484858, 0, 0,
              0, -0.6429373102180829, 0, 0, -0.893461243286606, 0, 0, -1.2321741019543853,
              -1.1272341752076702, -0.11523365386057348, 0.9968240264870885, -1.1917530333669073,
              -0.5115341688361621, 1.8828361222229297, -1.558192542790506, -0.21816435035645115,
              -1.2911390671868905, 0, 0, 1.206120054417333, 0.4771170725841033, -1.4928612516235797,
              0.3745775824732957, 1.2890876120989347, -1.1954830751296872, 0.0850112762750254,
              0.0012576215264561528, -0.0027317603817354446, -1.5308498452528896, 0, 0, -0.5399070280719755,
              0.19817714487748936, -0.07310397581110743, 1.3249913807780878, 0, 0, 0.19503664682353516, 0, 0,
              0.3275497100943175, 0, 0, 0.9590384048832047, 0, 0, -3.3745788419949356, 0.8924853020777938,
              1.411920920705523, 1.9695112343302807, -1.4824308419460315, 1.7341133707394822,
              -1.1465000914385897, -0.7981273175448722, 0.5903587935483088, -1.8178891742017036, 0, 0,
              0.6941498557236556, 0.1623440627431735, -1.9966680036683362, 1.1293010130081205, 0, 0,
              0.3451235360317582, -1.7985952348396808, 0.6712879589671006, 0.4414402311086624,
              1.0368671793685935, -0.34693145082477994, 0.5272322745814793, 0, 0, -0.3636039668576175, 0, 0,
              -0.5983871140353832, 0, 0, -1.3458002609594022, 0, 0, -0.12889258015413996, -0.6066905270932076,
              0.41207369003835054, -0.37984241721895223, 1.4281446307588788, -0.16685498415013492,
            ],
            trainedOn: 2282,
            note: `2026-12-06T09:49`,
          },
          name: `相対論・宇宙の学習した研究者7`,
          budgetMs: 0,
          budgetN: 75,
          attackSearch: !0,
        },
      ],
    },
  },
  trialCount = (e) => e.budgetN ?? (e.budgetMs ? Math.round(e.budgetMs * 0.075) : 0),
  BASE_LEVELS = [
    { level: `normal`, noise: 0.3, rollouts: 0, horizon: 0, blunder: 0.6 },
    { level: `normal`, noise: 0.3, rollouts: 0, horizon: 0, blunder: 0.45 },
    { level: `normal`, noise: 0.3, rollouts: 0, horizon: 0, blunder: 0.32 },
    { level: `normal`, noise: 0.2, rollouts: 0, horizon: 0, blunder: 0.22 },
    { level: `normal`, noise: 0.1, rollouts: 0, horizon: 0, blunder: 0.12 },
    { level: `normal`, noise: 0.05, rollouts: 0, horizon: 0, blunder: 0.05 },
    { level: `hard`, noise: 0, rollouts: 2, horizon: 3, blunder: 0 },
    { level: `hard`, noise: 0, rollouts: 3, horizon: 4, blunder: 0 },
    { level: `hard`, noise: 0, rollouts: 5, horizon: 4, blunder: 0 },
    { level: `hard`, noise: 0, rollouts: 8, horizon: 4, blunder: 0 },
  ],
  learnedLevelList = GENERAL_LEARNED_LEVELS;
for (let e of learnedLevelList)
  BASE_LEVELS.push({
    level: `hard`,
    noise: 0,
    rollouts: e.rollouts,
    horizon: e.horizon,
    blunder: 0,
    model: e.model,
    budgetMs: e.budgetMs,
    budgetN: e.budgetN,
    attackSearch: e.attackSearch,
    name: e.name,
  });
var generalKeep = GENERAL_LEVEL_KEEP.keep ?? [],
  GENERAL_LEVELS = generalKeep.length ? generalKeep.map((e) => BASE_LEVELS[e - 1]).filter(Boolean) : [...BASE_LEVELS],
  LEVEL_TITLES = [
    `見習い`,
    `学生`,
    `大学院生`,
    `助手`,
    `研究員`,
    `主任研究員`,
    `講師`,
    `准教授`,
    `教授`,
    `名誉教授`,
    `学会の重鎮`,
    `ノーベル賞級`,
    `伝説の物理学者`,
  ];
// f：分野。化学の分野では、いちばん上の名前を「伝説の化学者」にする
function levelTitles(e, f) {
  if (f && CHEM_FIELD_IDS.includes(f)) return levelTitles(e).map((e) => e.replace(`物理学者`, `化学者`));
  if (e <= 1) return [LEVEL_TITLES.at(-1)];
  let t = [];
  for (let n = 0; n < e; n++) {
    let r = e <= LEVEL_TITLES.length ? Math.round((n * (LEVEL_TITLES.length - 1)) / (e - 1)) : Math.min(LEVEL_TITLES.length - 1, n);
    t.push(e > LEVEL_TITLES.length && n >= LEVEL_TITLES.length - 1 ? `${LEVEL_TITLES.at(-1)}${n - LEVEL_TITLES.length + 2}` : LEVEL_TITLES[r]);
  }
  return t;
}
// 物性のカードの派（カードのデータの archetype と同じ。読み込んだカードは archetype をもたないので、ここで表にする）
var SOLID_FACTION = Object.fromEntries([
  ...`C01 C02 C03 C04 C09 C10 C11 C12 C13 C19 C20 C21 C22 C23 C24 C31 C32 S37 S39 C36 C38 C40 C42 C44 C46 C49 C50 C52 C54 C56 C58 C60 C62 C64 C66 C68 C69`.split(` `).map((e) => [e, -1]),
  ...`C05 C06 C07 C08 C14 C15 C16 C17 C18 C25 C26 C27 C28 C29 C30 C33 C34 C35 S38 S40 C37 C39 C41 C43 C45 C47 C48 C51 C53 C55 C57 C59 C61 C63 C65 C67 C70`.split(` `).map((e) => [e, 1]),
]);
// 物性：冷やす派だけのカードは−1、温める派だけのカードは+1、どちらでもないカードは0
var SOLID_ACTS = new Set([
    `temp`, `temp_set`, `tmod_opp`, `crit_up`, `hot_down`, `bounce_if_ord`, `dmg_device_if_cond`,
    `J_if_tge`, `dp_if_tle`, `dp_if_ord`, `draw_if_cooling`, `retrigger_dev`,
    `stun_opp`, `dmg_any_n`, `dmg_any_if_cond`, `dmg_all_units`, `shield_one`, `shield_all`, `tmod_self`,
    `measure_ord`, `measure_cond`, `bounce_opp`, `J_if_tle`,
  ]),
  factionCache = new WeakMap();
function cardFaction(card) {
  let hit = factionCache.get(card);
  if (hit !== void 0) return hit;
  let n = 0;
  for (let id of card.base ?? [card.id]) {
    n += SOLID_FACTION[id] ?? 0;
  }
  return (factionCache.set(card, (n = Math.sign(n))), n);
}
// カードの効果に、ある言葉が入っているか（1枚につき1度だけ調べて覚える）
function fxMatcher(pattern) {
  let cache = new WeakMap();
  return (id) => {
    let card = getCard(id),
      hit = cache.get(card);
    return (hit === void 0 && cache.set(card, (hit = pattern.test(JSON.stringify(card.fx)))), hit);
  };
}
// 「〜があれば」の条件（if_field など）が、出したとき・毎ターンの効果に入っているか
var partnerFxCache = new WeakMap();
function hasPartnerFx(card) {
  let hit = partnerFxCache.get(card);
  return (
    hit === void 0 &&
      partnerFxCache.set(
        card,
        (hit = [card.fx.play, card.fx.turn].some((e) => e?.some((e) => e[0] === `if_field` || CONDITION_PARTNERS[e[0]]))),
      ),
    hit
  );
}
var usesCharge = fxMatcher(/spend|discharge|if_charge|charge5/),
  makesCharge = fxMatcher(/"charge"|charge_per_circuit|series_charge/);
var GENERAL_LEVEL_TITLES = levelTitles(GENERAL_LEVELS.length),
  DIFFICULTY_TO_LEVEL = { easy: 2, normal: 4, hard: 7 },
  DEFAULT_WEIGHTS = {
    econ: 0.77,
    dp: 1.78,
    aggro: 0.98,
    research: 0.74,
    unit: 1.71,
    synergy: 1.37,
    buff: 1,
    paperLate: 1.09,
  },
  CONDITION_PARTNERS = { J_if_magnet: [`E08`, `E09`], J_if_photon: [`W05`], J_if_steam: [`H06`, `H05`] },
  RESEARCHER_STYLES = {
    newton: {
      name: `力で押す`,
      act: { buff_all: 2, buff_one: 2, double_one: 1.8, buff_pick: 1.8, buff_accel: 1.8 },
      type: { particle: 1.3, experiment: 0.85 },
      power: 0.6,
      research: 0.7,
    },
    boltzmann: {
      name: `エントロピー戦術`,
      act: {
        move_ent: 3,
        move_ent_left: 3,
        purge_ent: 2.2,
        purge_ent_any: 2.2,
        fridge: 2,
        noent: 2,
        trash: 1.6,
      },
      research: 0.9,
      attack: 1.1,
    },
    faraday: {
      name: `装置で稼ぐ`,
      act: { J: 1.4, next_J: 1.5, J_if_magnet: 2.2, carry: 1.6, series: 1.6, retrigger: 1.6 },
      turnMul: 1.8,
      type: { device: 1.6 },
    },
    young: {
      name: `波の連鎖`,
      act: { draw: 1.5, resonate_all: 2, wave_disc: 2, interfero: 2, draw_if_waves_last: 2 },
      waveMul: 1.6,
      research: 0.8,
      attack: 0.9,
    },
    curie: {
      name: `放射線で攻める`,
      act: {
        dmg_unit: 1.8,
        dmg_any: 1.8,
        dmg_all: 1.8,
        destroy_unit: 1.5,
        dmg_device: 1.8,
        coin_destroy_device: 1.6,
        destroy_any: 1.5,
        destroy_device: 1.5,
        nova: 1.5,
      },
      attack: 1.6,
      research: 0.8,
    },
    einstein: {
      name: `研究と大発見`,
      act: { draw: 1.4, gain_card: 1.4 },
      type: { paper: 1.5 },
      research: 2.2,
    },
    bernoulli: {
      name: `流れを作る`,
      act: { pr_self: 2, pr_all_pos: 2, pr_leftmost: 1.6, flush: 1.6, dp_per_pr: 1.8, J_if_prsum: 1.4 },
      turnMul: 1.3,
    },
    // 有機の4つの作戦（card：カードごとの好み）
    org_rush: {
      name: `速攻`,
      card: { O11: 1.6, O15: 1.6, O13: 1.4, O21: 1.6, O16: 1.4, O22: 1.3, O01: 1.3, O02: 1.3, O34: 1.3 },
      attack: 1.4,
      research: 0.7,
    },
    org_guard: {
      name: `守り`,
      card: { O10: 1.7, O09: 1.5, O14: 1.4, O20: 1.6, O23: 1.8, O04: 1.4, O05: 1.4 },
      attack: 0.8,
    },
    org_double: {
      name: `2つ付け`,
      card: { O06: 1.8, O07: 1.7, O08: 1.7, O24: 1.5, O26: 1.4, O31: 1.7, O29: 1.4, O17: 1.4 },
    },
    org_research: {
      name: `研究`,
      card: { O28: 1.8, O25: 1.6, O27: 1.3, O35: 1.3 },
      act: { draw: 1.4 },
      research: 2,
    },
    schrodinger: {
      name: `準位と光`,
      act: { lv_up: 2, lv_up_all: 2, emit_chain: 2, J_per_excited: 1.8, dp_if_lvsum: 2, J_if_lvsum: 1.5 },
      research: 1.1,
    },
  },
  // 有機：官能基1つのおおよその値うち（買うとき）
  ORG_GROUP_VALUE = { OH: 1, NH2: 1.3, CHO: 1, Cl: 1.1, COOH: 1.8, SO3H: 1.6, NO2: 1.6 },
  CpuPlayer = class t {
    level;
    w;
    field;
    ver;
    known = null;
    rollouts = 0;
    noise = null;
    blunder = 0;
    budgetMs = 0;
    budgetN = 0;
    lastUsed = 0;
    trashThr = 0.6;
    trashMinJ = 4;
    shieldK = 1.5;
    useTrash = !0;
    useShield = !0;
    attackSearch = !1;
    choiceDepth = 0;
    researchBonus = 0;
    discBonus = 3;
    offFaction = 0.3; // 物性：自分の派ではないカードの値うちにかける数
    evalModel = null;
    fav = null;
    plan = null;
    setPlan(e, t, n) {
      let r = e ? RESEARCHER_STYLES[e] : void 0;
      if (!r || (n === void 0 && !(e in STYLE_STRENGTH))) return;
      let i = n ?? STYLE_STRENGTH[e],
        a = (e) => 1 + i * (e - 1),
        o = (e) => e && Object.fromEntries(Object.entries(e).map(([e, t]) => [e, a(t)]));
      ((this.plan = {
        ...r,
        act: o(r.act),
        type: o(r.type),
        card: o(r.card),
        turnMul: r.turnMul && a(r.turnMul),
        waveMul: r.waveMul && a(r.waveMul),
        power: r.power && i * r.power,
        superpos: r.superpos && i * r.superpos,
        research: r.research && a(r.research),
        attack: r.attack && a(r.attack),
      }),
        t && (this.w = { ...DEFAULT_WEIGHTS }),
        this.plan.attack && (this.w = { ...this.w, aggro: this.w.aggro * this.plan.attack }),
        this.applyFieldMul());
    }
    fieldMul = {};
    useFieldMul(e) {
      ((this.fieldMul = { ...(e ?? {}) }), this.applyFieldMul());
    }
    baseBeforeMul = null;
    lastMul = null;
    applyFieldMul() {
      let e =
        this.lastMul && Object.keys(this.w).every((e) => this.w[e] === this.lastMul[e]) && this.baseBeforeMul
          ? this.baseBeforeMul
          : { ...this.w };
      this.baseBeforeMul = e;
      let t = { ...e };
      for (let n of Object.keys(this.fieldMul)) t[n] = e[n] * (this.fieldMul[n] ?? 1);
      ((this.w = t), (this.lastMul = { ...t }));
    }
    horizon = 3;
    constructor(e = `normal`, t = null, n = {}, r = 2) {
      ((this.level = e), (this.field = t), (this.ver = r));
      let i =
        r === 2 ? DEFAULT_WEIGHTS : { econ: 1, dp: 1, aggro: 1, research: 1, unit: 1, synergy: 1, buff: 1, paperLate: 1 };
      this.w = { ...i };
      for (let e of Object.keys(n)) this.w[e] = i[e] * (n[e] ?? 1);
    }
    synergyValue(e, t, r, i) {
      if (this.ver === 1) return 0;
      // 相性の条件（〜があれば）をもつカードだけ調べる。ほかのカードは足す値が0なので飛ばす
      let a = this.owned(t),
        own = hasPartnerFx(r),
        partners = isUnitCard(r) ? [...new Set(a)].filter((e) => hasPartnerFx(getCard(e))) : [];
      if (!own && !partners.length) return 0;
      let o = new Set(own ? a.flatMap((e) => getCard(e).base) : []),
        c = new Set(own ? t.field.flatMap((e) => getCard(e.card).base) : []),
        l = new Set([...e.s.market]),
        u = 0,
        d = (e, t, n) => {
          for (let t of e ?? [])
            t[0] === `if_field`
              ? n(t[1], t[2] ?? [])
              : CONDITION_PARTNERS[t[0]] && n(CONDITION_PARTNERS[t[0]], [[`J`, typeof t[1] == `number` ? t[1] : 1]]);
        },
        f = (t) => t.reduce((t, n) => t + this.actValue(e, n), 0),
        p = (e, t) =>
          d(e, t, (e, n) => {
            let r = e.some((e) => c.has(e))
              ? 1
              : e.some((e) => o.has(e))
                ? 0.7
                : e.some((e) => l.has(e))
                  ? 0.25
                  : 0;
            u += r * f(n) * t;
          }),
        m = Math.max(0.4, (i * 5) / Math.max(10, a.length));
      if ((p(r.fx.play, isUnitCard(r) ? 1 : m), p(r.fx.turn, Math.min(i, 12) * 0.7), isUnitCard(r)))
        for (let e of partners) {
          let t = getCard(e),
            n = t.fx.turn?.length ? Math.min(i, 12) * 0.7 : Math.max(0.4, (i * 5) / Math.max(10, a.length));
          for (let e of [t.fx.play, t.fx.turn])
            d(e, n, (e, t) => {
              r.base.some((t) => e.includes(t)) && (u += 0.8 * f(t) * n);
            });
        }
      return u * this.w.synergy;
    }
    buffValue(e, t, n) {
      if (this.ver === 1) return 0;
      let r = t.field.filter((e) => getCard(e.card).type === `particle`);
      return (
        (r.some((t) => e.power(t) < 3 && e.power(t) + n >= 3)
          ? this.actValue(e, [`dp`, 1]) * 0.8
          : r.length
            ? 0.3
            : 0) * this.w.buff
      );
    }
    discFor(e, t, n) {
      // テーマの大発見だけが対象の対戦では、テーマの2枚でなければすぐ終わる
      if (
        e.s.params.discMode === `themes` &&
        !e.s.themes?.some((e) => (e.a === t && e.b === n) || (e.a === n && e.b === t))
      )
        return;
      let r = discoveryOf(t, n);
      if (!r) return;
      if (this.known === null) return r;
      let i = pairKey(t, n);
      if (this.known.has(i) || e.s.seen.includes(i) || e.s.themes?.some((e) => e.d === r)) return r;
    }
    progress(e) {
      return Math.min(1, Math.max(...e.s.players.map((e) => e.dp)) / e.s.params.target);
    }
    actValue(e, t) {
      let n = t[0];
      if (e.s.polySlot && POLY_ACTS.has(n)) return this.polyActValue(e, t);
      if (e.s.temp !== void 0 && SOLID_ACTS.has(n)) return this.solidActValue(e, t);
      // 予約は、起きるのが遅いほど値うちが下がる
      if (n === `delay`) return 0.85 ** Math.max(1, t[1]) * (t[2] ?? []).reduce((t, n) => t + this.actValue(e, n), 0);
      if (n === `if_field`)
        return (
          0.45 * (t[2] ?? []).reduce((t, n) => t + this.actValue(e, n), 0) +
          0.55 * (t[3] ?? []).reduce((t, n) => t + this.actValue(e, n), 0)
        );
      if (n === `dmg_device`) return 0.9 * this.w.aggro * (typeof t[1] == `number` ? t[1] : 1);
      if (n === `coin`) return 0.5 * t[1].reduce((t, n) => t + this.actValue(e, n), 0);
      if (n === `coin_else`) return 0.5 * [...t[1], ...t[2]].reduce((t, n) => t + this.actValue(e, n), 0);
      if (n === `gain_card`) return (t[1].startsWith(`T:`) ? 0.8 : 1.2) * t[2];
      if (n === `pay`)
        return Math.max(
          0,
          (t[2] ?? []).reduce((t, n) => t + this.actValue(e, n), 0) -
            t[1] * this.w.econ * (1 - 0.6 * this.progress(e)),
        );
      if (n === `ent_opp` || n === `junk_opp`) return 0.9 * (typeof t[1] == `number` ? t[1] : 1);
      if (n === `coin_p_up`)
        return 0.35 * e.cur.hand.filter((e) => /"coin/.test(JSON.stringify(getCard(e).fx))).length;
      if (n === `coin_p_down_opp`) return 0.45;
      {
        let r = e.cur,
          i = this.w.econ * (1 - 0.6 * this.progress(e)),
          a = this.chargeValue(e, r),
          o = (t) => (t ?? []).reduce((t, n) => t + this.actValue(e, n), 0),
          l = typeof t[1] == `number` ? t[1] : 1,
          u = r.charge ?? 0;
        switch (n) {
          case `charge`:
            return a * Math.min(l, Math.max(0, e.chargeCap(r) - u) + 1);
          case `charge_cap`:
            return 0.25 * l * (a > 0.4 ? 1 : 0.3);
          case `charge_per_circuit`:
            return a * l * e.circuits(r);
          case `J_per_circuit`:
            return i * l * e.circuits(r);
          case `if_charge`:
            return (u >= l ? 1 : (0.6 * u) / l) * o(t[2]);
          case `if_circuits`:
            return (e.circuits(r) >= l ? 1 : 0.35) * o(t[2]);
          case `spend`:
          case `spend_opt`:
            return Math.max(0, o(t[2]) - l * a) * (u >= l ? 1 : 0.4);
          case `discharge`:
            return (
              +this.w.aggro *
              this.expectedCharge(e, r) *
              (e.opponents(r).some((e) => e.field.length) ? 1 : 0.3)
            );
          case `discharge_plus`:
            return (
              +this.w.aggro *
              (this.expectedCharge(e, r) + l) *
              (e.opponents(r).some((e) => e.field.length) ? 1 : 0.3)
            );
          case `discharge_split`:
            return (
              1.05 *
              this.w.aggro *
              this.expectedCharge(e, r) *
              (e.opponents(r).some((e) => e.field.length) ? 1 : 0.3)
            );
          case `charge_opp`:
            return 0.45 * Math.min(l, Math.max(0, ...e.opponents(r).map((e) => e.charge ?? 0)));
          case `short`:
            return e.opponents(r).some((e) => (e.charge ?? 0) >= 5)
              ? 0.5 * Math.max(...e.opponents(r).map((e) => e.charge ?? 0))
              : 0.15;
          case `series_charge`:
            return ((2.5 * i + 1.5 * a) * (1 + l)) / 2;
          case `junk`:
            return -0.8 * l;
          case `dmg_all_if`:
          case `dmg_one_if`: {
            let i = t[2] ?? 1,
              a = Math.max(
                0,
                ...e
                  .opponents(r)
                  .map(
                    (e) =>
                      e.field.filter((e) => getCard(e.card).type === `particle` || getCard(e.card).type === `device`)
                        .length,
                  ),
              );
            return a < l
              ? 0.12 * i * (n === `dmg_all_if` ? l : 1)
              : (n === `dmg_all_if` ? 0.8 * a : 1) * this.w.aggro * i;
          }
          case `J_if_entlead`:
            return 0.5 * i * l;
          case `dmg_by_opp_ent`:
            return (
              0.7 *
              this.w.aggro *
              Math.min(
                l,
                Math.max(1, ...e.opponents(r).map((e) => e.discard.filter((e) => e === `ENT`).length)),
              )
            );
          case `move_ent_hand`:
            return 1.2 * Math.max(0.5, r.hand.filter((e) => e === `ENT`).length + 0.5);
          case `cancel_res_opp`:
            return e.opponents(r).some((e) => e.field.length + e.deck.length + e.discard.length > 0)
              ? 1.2
              : 0.3;
          case `tunnel`:
            return r.field.some((t) => e.canAct(t) && e.power(t) > 0) &&
              e.opponents(r).some((e) => e.field.some((e) => e.sp))
              ? 1.4 * this.w.aggro
              : 0.3;
          case `if_superpos`:
            return (r.field.some((e) => e.sp) ? 1 : 0.5) * o(t[2]);
          case `entangle_own`:
            return r.field.some((e) => e.sp) ? 0.8 : 0.2;
          case `decay_now`:
            return r.field.some((e) => isDecayCard(getCard(e.card)))
              ? 1.6 + 0.5 * r.field.filter((e) => getCard(e.card).fx.chain?.length).length
              : 0.1;
          case `chain_all`:
            return (
              r.field.reduce(
                (t, n) => t + (getCard(n.card).fx.chain ?? []).reduce((t, n) => t + this.actValue(e, n), 0),
                0,
              ) + 0.2
            );
          case `dmg_by_rad`:
            return 0.8 * this.w.aggro * (l + r.field.reduce((e, t) => e + (getCard(t.card).fx.rad ?? 0), 0));
          case `J_per_magnet`:
            return (
              i *
              Math.min(typeof t[2] == `number` ? t[2] : 99, l * r.field.filter((e) => !!e.pole).length + 0.5)
            );
          case `if_attracted`:
            return (r.field.some((t) => e.attracted(t)) ? 1 : 0.4) * o(t[2]);
          case `buff_one_att`:
            return 0.45 * this.w.aggro * (t[2] ?? l);
          case `debuff_ctx`:
            return 0.5 * this.w.aggro * l;
          case `shield_ctx`:
            return 0.5 * l;
          case `dmg_ctx`:
            return 0.8 * this.w.aggro * l;
          case `J_if_opp_active`:
            return 0.5 * i * l;
          case `J_per_induce`:
            return i * l * r.field.filter((e) => !!getCard(e.card).fx.induce?.length).length;
          case `J_per_opp_units`:
            return (
              i *
              Math.min(
                typeof t[2] == `number` ? t[2] : 99,
                l * e.opponents(r).reduce((e, t) => e + t.field.length, 0),
              )
            );
          case `flip_opp`:
            return e.opponents(r).some((t) => t.field.some((t) => e.attracted(t))) ? +this.w.aggro : 0.2;
          case `flip_self_opt`:
            return 0.4;
          case `flip_own`:
            return this.bestFlipOwn(e, r.idx) ? 1 : 0.3;
          case `swap_own`:
          case `swap_own_opt`:
            return this.bestSwap(e, r.idx, !0) ? 1 : 0.45;
          case `swap_opp`:
            return this.bestSwap(e, r.idx, !1) ? +this.w.aggro : 0.45;
          case `lv_up`:
            return (r.field.some((e) => e.lv !== void 0) ? 0.9 : 0.35) * l;
          case `lv_up_all`:
            return 0.75 * l * Math.max(0.4, r.field.filter((e) => e.lv !== void 0).length);
          case `lv_up_opp`:
            return -0.3 * l;
          case `lv_down_opp`:
            return (
              0.55 *
              this.w.aggro *
              Math.min(l, Math.max(0.4, ...e.opponents(r).flatMap((e) => e.field.map((e) => e.lv ?? 0))))
            );
          case `lv_zero_opp`:
            return (
              0.6 *
              this.w.aggro *
              Math.max(0.4, ...e.opponents(r).flatMap((e) => e.field.map((e) => e.lv ?? 0)))
            );
          case `lv_steal`:
            return e.opponents(r).some((e) => e.field.some((e) => (e.lv ?? 0) > 0)) ? 1.3 : 0.3;
          case `lv_move`:
            return r.field.filter((e) => e.lv !== void 0).length >= 2 ? 0.7 : 0.1;
          case `emit_chain`:
            return (
              0.2 +
              r.field
                .filter((e) => (e.lv ?? 0) > 0 && getCard(e.card).fx.emit)
                .reduce(
                  (t, n) => t + (getCard(n.card).fx.emit ?? []).reduce((t, n) => t + this.actValue(e, n), 0.3),
                  0,
                )
            );
          case `J_per_excited`:
            return (
              i *
              l *
              Math.min(
                typeof t[2] == `number` ? t[2] : 99,
                Math.max(0.5, r.field.filter((e) => (e.lv ?? 0) > 0).length),
              )
            );
          case `J_if_lvsum`:
            return (r.field.reduce((e, t) => e + (t.lv ?? 0), 0) >= l ? 1 : 0.4) * i * (t[2] ?? 1);
          case `dp_if_lvsum`:
            return (
              (r.field.reduce((e, t) => e + (t.lv ?? 0), 0) >= l ? 1 : 0.4) *
              this.actValue(e, [`dp`, t[2] ?? 1])
            );
          case `pr_self`: {
            let e = r.field.filter((e) => (getCard(e.card).fx.turn ?? []).some((e) => e[0] === `pr_self`)).length;
            return (0.55 * l) / (1 + 0.8 * e);
          }
          case `pr_leftmost`: {
            let t = r.field[0];
            return t ? ((t.pr ?? 0) + l >= e.turbAt(t) ? -1.2 : 0.55 * l) : 0.1;
          }
          case `pr_own`:
            return r.field.some((t) => (t.pr ?? 0) + l < e.turbAt(t)) ? 0.55 * l : -0.5;
          case `pr_left`:
            return 0.4 * l;
          case `pr_all_pos`: {
            let t = r.field.filter((e) => (e.pr ?? 0) > 0);
            return (
              0.45 * l * Math.max(0.5, t.length) -
              1.5 * t.filter((t) => (t.pr ?? 0) + l >= e.turbAt(t)).length
            );
          }
          case `pr_opp`:
            return (
              0.25 * this.w.aggro * l +
              (e.opponents(r).some((t) => t.field.some((t) => (t.pr ?? 0) + l >= e.turbAt(t))) ? 1.2 : 0)
            );
          case `dam_opp`:
            return e.opponents(r).some((e) => e.field.some((e) => (e.pr ?? 0) > 0)) ? +this.w.aggro : 0.2;
          case `siphon`:
            return (
              0.55 *
              Math.min(l, Math.max(0.3, ...e.opponents(r).flatMap((e) => e.field.map((e) => e.pr ?? 0))))
            );
          case `rev_opp_field`:
            return (
              0.25 *
              e
                .opponents(r)
                .reduce(
                  (e, t) =>
                    e + (t.field.length > 1 ? 1 + t.field.reduce((e, t) => e + (t.pr ?? 0), 0) * 0.3 : 0),
                  0,
                )
            );
          case `pr_zero_opp_all`:
            return (
              0.3 * e.opponents(r).reduce((e, t) => e + t.field.reduce((e, t) => e + (t.pr ?? 0), 0), 0) + 0.3
            );
          case `depress`:
            return i * Math.max(0.3, ...r.field.map((e) => e.pr ?? 0)) * 0.8;
          case `flush`:
            return (
              0.3 +
              0.6 *
                (r.field[r.field.length - 1]?.pr ?? 0) *
                (r.field.length ? e.flowMul(r.field[r.field.length - 1]) : 1) *
                (r.field.length && getCard(r.field[r.field.length - 1].card).fx.exit ? 1 : 0.1)
            );
          case `straw`:
            return r.field.length &&
              getCard(r.field[r.field.length - 1].card).fx.exit &&
              (r.field[r.field.length - 1].pr ?? 0) > 0
              ? 1
              : 0.25;
          case `J_if_prsum`:
            return (r.field.reduce((e, t) => e + (t.pr ?? 0), 0) >= l ? 0.9 : 0.45) * i * (t[2] ?? 1);
          case `J_if_prcount`:
            return (r.field.filter((e) => (e.pr ?? 0) > 0).length >= l ? 0.9 : 0.35) * i * (t[2] ?? 1);
          case `dp_per_pr`:
            return (this.actValue(e, [`dp`, 1]) * 0.9) / Math.max(1, l);
          case `J_per_pr`:
            return i * l * 0.8;
          case `dmg_per_pr`:
            return 0.8 * this.w.aggro * l;
          case `J_if_ground`:
            return (r.field.some((e) => e.lv === 0) ? 1 : 0.4) * i * l;
          case `draw_if_emit3`:
            return 0.5 * i;
          case `draw_per_emit`:
            return 1.1 * i * l * Math.max(1, Math.min(3, r.emitLast ?? 1));
          case `shield_own`:
            return 0.4 * l;
        }
      }
      let r = typeof t[1] == `number` ? t[1] : 1,
        i = this.progress(e),
        a = this.w,
        o = a.econ * (1 - 0.6 * i),
        l = a.dp * (1.6 + 2.4 * i);
      return (
        {
          J: o * r,
          draw: 1.1 * o * r,
          dp: l * r,
          ent: -0.8 * r,
          buff_all: 0.5 * a.aggro,
          buff_one: 0.4 * a.aggro * r,
          next_J: 0.9 * o * r,
          carry: 0.5 * o,
          dmg_unit: 0.7 * a.aggro * r,
          dmg_any: 0.8 * a.aggro * r,
          dmg_all: 1.4 * a.aggro * r,
          // テーマを助ける常設カード（2026-12-25）
          tmp_hp_grp: 0.5,
          tmp_hp_chain: 0.6,
          grp_disc: 0.6 * o,
          destroy_unit: 3 * a.aggro + 0.5 * l,
          dmg_by_power: 1.8 * a.aggro,
          trash: 0.6,
          J_if_magnet: 0.6 * o * r,
          J_if_photon: 0.4 * o,
          J_if_steam: 0.4 * o,
          J_if_res_last: 0.5 * o,
          move_ent: 0.9,
          move_ent_left: 0.9,
          fridge: 1,
          discard: 0,
          double_one: 1.2 * a.aggro,
          debuff_charged: 0.4 * a.aggro,
          debuff: 0.6 * a.aggro,
          wave_disc: 0.6,
          resonate_all: 1,
          repeat_last: 1.6 * o,
          noent: 0.4,
          coin_destroy_device: 1.6 * a.aggro,
          zeno: 0.2,
          interfero: 0.5 * l,
          J_by_power: 1.5 * o,
          destroy_any: 3.3 * a.aggro + 0.5 * l,
          destroy_device: 3.3 * a.aggro + 0.5 * l,
          halve: a.aggro,
          buff_accel: 0.4 * a.aggro * r,
          buff_pick: 0.4 * a.aggro * r,
          buff_pick_hp: 0.4 * a.aggro * r,
          retrigger: 2 * o,
          purge_ent: +r,
          purge_ent_any: 1.3 * r,
          transform: 0.8,
          series: (2.5 * o * (1 + r)) / 2,
          J_if_atk_last: 0.5 * o * r,
          dp_if_res2: 0.4 * l * r,
          draw_if_waves_last: 0.6 * o * r,
          J_if_decayunit: 0.6 * o * r,
          dmg_by_count: 1.2 * a.aggro,
          dmg_device_pierce: 0.9 * a.aggro * r,
          observe_own: 1,
          observe_opp: +a.aggro,
          bounce: 0.8,
          J_if_dupe: 0.5 * o * r,
          dp_if_superpos: 0.6 * l * r,
          J_if_superpos: 0.6 * o * r,
          tick: 0.8,
          J_if_pending: 0.5 * o * r,
          pending_now: 1,
          pend_hasten: 1,
          mass_to_J: 2.5 * o * r,
          nova: 2.5 * a.aggro,
          grp_off: 1 * a.aggro,
          grp_remove: 1.3 * a.aggro,
          grp_swap: 0.4,
          grp_ox: 0.7,
          grp_red: 0.8,
          grp_prot: 0.6,
          sep5: 1.3,
          dp_if_grp: 0.5 * l * (t[2] ?? 1),
          J_if_bare: 0.6 * o * r,
          J_if_dev: 0.5 * o * (t[2] ?? 2),
          dp_if_heavy: 0.6 * l * r,
        }[n] ?? 0
      );
    }
    owned(e) {
      return [...e.deck, ...e.discard, ...e.hand, ...e.played, ...e.field.map((e) => e.card)];
    }
    biasOverride = null;
    buyBias(e, t) {
      let n = e.s.fields?.length === 1 ? e.s.fields[0] : null;
      return n ? ((this.biasOverride ?? FIELD_WIN_DATA[n]?.bias)?.[t.id] ?? 0) : 0;
    }
    cardValue(e, t, n, r = !0) {
      if (n.fx?.ion && e.inOn?.()) return this.inBuyVal(e, t, n.fx.ion) + this.buyBias(e, n);
      if (e.ecOn?.() && ecIsMetal(n.id)) return this.ecBuyVal(e, t, n.id) + this.buyBias(e, n);
      let v = this.cardValueBase(e, t, n, r) + this.buyBias(e, n);
      // 電気化学：電池を2〜3個作れるだけの金属がそろうまでは、器具を後にする（lab-echem-fix2【5】）
      e.ecOn?.() && n.type === `device` && n.field === `echem` && this.ecMetalCount(e, t) < 4 && v > 0 && (v *= 0.45);
      // ポテンショスタット：力2の電池が毎ターン計測できるようになる。1台目は高く見る
      e.ecOn?.() && hasFlag(n, `ec_pstat`) && this.ecMetalCount(e, t) >= 4 && ![...t.hand, ...t.deck, ...t.discard, ...t.field.map((u) => u.card)].some((c) => hasFlag(getCard(c), `ec_pstat`)) && (v = Math.max(v, 6 * (1 - 0.6 * this.progress(e))));
      return v;
    }
    // 電気化学：持っている金属の数（手札・山札・捨て札・使ったカード・実験台。電池は2枚）
    ecMetalCount(e, p) {
      return [...p.hand, ...p.deck, ...p.discard, ...p.played].filter(ecIsMetal).length + p.field.reduce((a, u) => a + (u.ec?.pos ? 2 : u.ec?.one ? 1 : 0), 0);
    }
    // 電気化学：金属（合金も）の値うち（2026-12-25 lab-echem-fix2【5】）。
    //   手札・山札・捨て札・実験台の1枚の金属と組んだときの電池を見る。力3以上になる組はもっと高い。
    //   組む相手がまだなくても、ほかの金属と組んだときの見こみで少し見る。金属が少ないうちは高く、多くなったら下げる。同じ金属は2枚目から下げる
    ecBuyVal(e, p, id) {
      let mine = [...p.hand, ...p.deck, ...p.discard, ...p.played, ...p.field.filter((u) => e.ecOne(u)).map((u) => u.card)].filter(ecIsMetal),
        k = mine.indexOf(id);
      k >= 0 && mine.splice(k, 1);
      let sc = (x) => {
          let r = ecPair(id, x);
          if (!r.pow) return 0;
          let [a, b] = ecOrder(id, x);
          return 1.2 * r.pow + (r.pow >= 3 ? 2.5 : 0) + 0.15 * ((getCard(a).hp ?? 1) + (getCard(b).hp ?? 1));
        },
        best = Math.max(0, ...mine.map(sc)),
        pot = Math.max(0, ...[`V01`, `V02`, `V03`, `V04`, `V05`, `V06`, `V07`, `V08`].map(sc)),
        p3 = new Set(mine.filter((x) => ecPair(id, x).pow >= 3)).size,
        cnt = mine.filter((x) => x === id).length,
        n = this.ecMetalCount(e, p) - (k >= 0 ? 1 : 0),
        need = n < 2 ? 2.4 : n < 4 ? 1.8 : n < 6 ? 1.5 : n < 8 ? 1 : 0.5,
        v = (0.9 * best + 0.4 * pot + 1.2 * Math.min(2, p3) + 1.2) * need * [1, 0.7, 0.5, 0.35][Math.min(3, cnt)];
      return v * (1 - 0.4 * this.progress(e));
    }
    // 無機：イオンを買う値うち（2026-12-25 lab-inorg-fix【3】）。
    //   持っているイオン（手札・山札・捨て札・出したもの・自分のビーカー）と組んで水溶液になれば高く、力3の水溶液・有名な液（テーマはもっと）はもっと高く。
    //   同じイオンばかり買わないように、2枚目からは下げる。水溶液を作れる組が新しく増えるなら上げる
    inBuyVal(e, p, k) {
      let mine = [...p.hand, ...p.deck, ...p.discard, ...p.played].map((c) => getCard(c).fx?.ion).filter(Boolean);
      for (let u of p.field) if (u.bk) for (let x of u.bk.i) x.o === p.idx && mine.push(x.k);
      let have = new Set(mine),
        cnt = mine.filter((x) => x === k).length,
        sg = IN_ION[k].sign,
        stars = e.inStars(),
        solOf = (a, b) => IN_SOL[IN_ION[a].sign > 0 ? `${a}+${b}` : `${b}+${a}`],
        sv = (s) => 2 * s.p + s.h + (Object.keys(s.fx ?? {}).length ? 1.5 : 0) + (s.p >= 3 ? 2.5 : 0),
        best = 0,
        fresh = 0;
      for (let j of have) {
        if (IN_ION[j].sign === sg) continue;
        let s = solOf(k, j);
        s && ((best = Math.max(best, sv(s))), cnt || fresh++);
      }
      let liq = 0;
      for (let l of IN_LIQ) {
        if (!l.ions.includes(k) || (p.inLiq ?? []).includes(l.id)) continue;
        let h = l.ions.filter((x) => x !== k && have.has(x)).length;
        liq = Math.max(liq, (stars.has(l.id) ? 2.5 : 1) * (h === 2 ? 1 : h === 1 ? 0.35 : 0) * (l.p >= 3 ? 1.3 : 1));
      }
      let v = 0.3 * best + 1.6 * liq + 0.7 * Math.min(2, fresh) + (best ? 0.6 : 0.2);
      return v * (cnt >= 3 ? 0.25 : cnt === 2 ? 0.45 : cnt === 1 ? 0.75 : 1) * (1 - 0.5 * this.progress(e));
    }
    cardValueBase(t, r, i, a = !0) {
      let o = Math.max(1, 14 * (1 - this.progress(t))),
        l = Math.max(10, r.deck.length + r.discard.length + r.hand.length + r.played.length + r.field.length),
        u = Math.max(0.4, (o * 5) / l),
        d = i.fx,
        f = -0.9 * this.w.econ * (1 - 0.6 * this.progress(t)) * u;
      if (i.id === `N10` && t.s.params.confTheme) {
        let e = t.nextConfTheme(r);
        if (!e || r.discovered.length >= (t.s.params.discCap ?? 99)) return 0;
        let n = getCard(e).parents.filter((e) => this.owned(r).includes(e)).length,
          i = Math.min(1, Math.max(0, (o - 2) / 6));
        return (
          this.actValue(t, [`dp`, t.s.params.discoveryDp]) *
          i *
          (0.55 + 0.2 * n) *
          (this.level === `easy` ? 0.6 : 1)
        );
      }
      if (i.type === `paper`) {
        let e = (d.paper ?? 0) + (d.paperIf ? d.paperIf[1] * 0.5 : 0);
        t.s.params.paperDisc && (e = Math.max(0, e - 1) + Math.min(r.discovered.length, 2));
        let n = t.s.params.paperCap;
        n !== void 0 && (e = Math.max(0, Math.min(e, n - (r.paperDp ?? 0))));
        let i = this.ver === 2 ? (0.6 + 0.8 * this.progress(t)) ** this.w.paperLate : 1;
        return (this.actValue(t, [`dp`, e]) * i + f) * (this.plan?.type?.paper ?? 1);
      }
      if (i.type === `law`)
        return (
          1.2 +
          (this.field ===
          {
            inertia: `mech`,
            reaction: `mech`,
            carry3: `heat`,
            ent_each_turn: `heat`,
            coulomb: `elec`,
            maxwell: `mag`,
            lorentz: `mag`,
            huygens: `wave`,
            diffraction: `wave`,
            fermat: `wave`,
            uncertainty: `atom`,
            pauli: `atom`,
          }[d.law ?? ``]
            ? 1.5
            : 0)
        );
      let p = isUnitCard(i) ? 1 : u,
        m = this.plan?.act,
        h = (e) => (e ?? []).reduce((e, n) => e + this.actValue(t, n) * (m?.[n[0]] ?? 1), 0),
        g = p * h(d.play) + p * 0.6 * h(d.res);
      ((g += h(d.turn) * Math.min(o, 12) * 0.7 * (this.plan?.turnMul ?? 1)),
        d.flags?.includes(`fridge_end`) &&
          (g += h([[`fridge`]]) * Math.min(o, 12) * 0.7 * (this.plan?.turnMul ?? 1)),
        (g += 0.4 * h(d.decay)),
        d.chain?.length &&
          (g +=
            h(d.chain) *
            Math.min(o, 12) *
            0.35 *
            (1 + (0.5 * this.owned(r).filter((e) => isDecayCard(getCard(e))).length) / 3)),
        d.rad &&
          (g +=
            0.8 *
            this.w.aggro *
            d.rad *
            Math.min(o, 12) *
            0.6 *
            Math.max(
              1,
              Math.min(
                2.5,
                t
                  .opponents(r)
                  .reduce(
                    (e, t) =>
                      e +
                      t.field.filter((e) => getCard(e.card).type === `particle` || getCard(e.card).type === `device`)
                        .length,
                    0,
                  ),
              ),
            )));
      for (let e of d.induce ?? [])
        g +=
          h(e.acts) *
          Math.min(o, 12) *
          ({ play: 0.75, unit: 0.55, experiment: 0.45, buy: 0.6, attack: 0.4, research: 0.55 }[e.on] ?? 0.5);
      if (isUnitCard(i)) {
        let e =
            (i.power ?? 0) +
            Math.min(d.chargeAtk ?? 0, Math.max(2, r.charge ?? 0)) +
            (d.lvMax === void 0 ? 0 : Math.min(d.lvMax, 3) * 0.8),
          n = i.hp ?? 0;
        if ((d.emit?.length && (g += h(d.emit) * Math.min(o, 12) * 0.35), d.exit?.length)) {
          let e = this.owned(r).filter((e) =>
            (getCard(e).fx.turn ?? []).some((e) => String(e[0]).startsWith(`pr_`)),
          ).length;
          g += h(d.exit) * 2 * Math.min(o, 12) * 0.5 * Math.min(1, 0.35 + 0.35 * e);
        }
        let a = t.s.params.autoMeasure
          ? i.type === `particle`
            ? (e >= 3 ? 1 : e >= 1 ? 0.35 : 0) * this.actValue(t, [`dp`, 1]) * Math.min(o, 12) * 0.7
            : 0
          : (e >= 3 ? 0.9 * this.w.dp : 0) * Math.min(o, 5) * 0.4;
        g += this.w.unit * (0.5 * e + 0.3 * n) + a;
        let c = new Set(d.flags ?? []);
        ((g += 0.4 * c.has(`haste`) + 0.8 * c.has(`accel`)),
          [
            `protect_exp`,
            `antenna`,
            `speaker`,
            `nc`,
            `cloud`,
            `geiger`,
            `no_ent_from_opp`,
            `ground`,
            `plate`,
            `rods`,
            `qec`,
            `entangle`,
            `lightclock`,
            `untargetable`,
            `lift3`,
            `reflect_wave`,
            `qcrypt`,
          ].some((e) => c.has(e)) && (g += 0.6),
          [`gyro`, `antenna_all`, `cloud_all`, `double_attack`, `pierce`, `inertia`, `team_hp2`, `team_pow1`, `team_crit1`, `team_hot1`, `ord_measure_plus`, `cond_measure_plus`, `atk_plus`].some((e) => c.has(e)) &&
            (g += 1.5));
      }
      t.s.temp !== void 0 && (g += this.solidCardValue(t, r, i, o));
      this.isOrg(t) && i.field.split(`+`)[0] === `org` && (g += this.orgCardValue(t, r, i, o));
      t.s.polySlot && i.field === `poly` && (g += this.polyCardValue(t, r, i, o));
      (d.fuel && (g *= Math.min(1, (d.fuel + 0.5) / Math.max(1, Math.min(o, 12)))),
        d.react && (g += 1.3 + (d.react === `cancel_draw2` ? 1.5 : 0)),
        (g += d.aiv ?? 0));
      let _ = this.plan;
      if (
        (_ &&
          ((g *= _.type?.[i.type] ?? 1),
          _.card && (g *= _.card[i.id] ?? Math.max(1, ...(i.parents ?? []).map((e) => _.card[e] ?? 1))),
          _.waveMul && isWaveCard(i) && (g *= _.waveMul),
          _.power && i.type === `particle` && (g += _.power * (i.power ?? 0)),
          _.superpos && (d.flags ?? []).includes(`superpos`) && (g += _.superpos)),
        this.level !== `easy` && t.s.themes && r.discovered.length < (t.s.params.discCap ?? 99))
      )
        for (let e of t.s.themes) {
          if (e.owners && !e.owners.includes(r.idx)) continue;
          let n = t.s.params.themeClaimMax ?? 1;
          if (
            (n <= 1 ? e.by !== null : (e.all ?? []).includes(r.idx) || (e.all ?? []).length >= n) ||
            (e.a !== i.id && e.b !== i.id)
          )
            continue;
          let a = e.a === i.id ? e.b : e.a,
            o = this.owned(r).includes(a) ? 1 : 0.35;
          ((g +=
            this.actValue(t, [`dp`, (t.s.params.themeBonus ?? 3) + t.s.params.discoveryDp]) *
            o *
            (this.level === `hard` ? 0.75 : 0.45)),
            this.level === `hard` && t.opponents(r).some((e) => this.owned(e).includes(a)) && (g += 1.2));
        }
      if (((g += this.synergyValue(t, r, i, o)), this.ver === 2)) {
        let e = (e) =>
          (e ?? []).reduce(
            (e, n) =>
              e +
              (n[0] === `buff_one` || n[0] === `buff_all`
                ? this.buffValue(t, r, typeof n[1] == `number` ? n[1] : 1)
                : n[0] === `double_one`
                  ? this.buffValue(t, r, 2)
                  : 0),
            0,
          );
        g += p * e(d.play) + e(d.turn) * Math.min(o, 12) * 0.7;
      }
      if (
        (this.field && i.field.includes(this.field) && (g *= 1.35),
        a && this.level !== `easy` && !i.gen && i.type in TYPE_RANK)
      ) {
        let e = 0;
        for (let n of new Set(this.owned(r))) {
          let a = this.discFor(t, i.id, n);
          a &&
            !t.s.seen.includes(pairKey(i.id, n)) &&
            (e = Math.max(
              e,
              0.5 * this.cardValue(t, r, getCard(a), !1) + this.actValue(t, [`dp`, t.s.params.discoveryDp]),
            ));
        }
        g += e * this.w.research;
      }
      return t.s.temp !== void 0 ? g * this.factionFit(t, r, i) : g;
    }
    // ---- 有機 ----
    // 有機の対戦か（研究市場に官能基の枠がある）
    isOrg(e) {
      return !!e.s.grpSlot;
    }
    // 有機の物質1体の値うち（力・耐久・計測・官能基の性質）
    grpUnitScore(e, u) {
      let t = e.power(u),
        n = e.hp(u),
        r = e.grpOn(u),
        i = e.p(u.owner).field.some((e) => (getCard(e.card).fx.turn ?? []).some((e) => e[0] === `dp_if_grp`));
      return (
        this.w.unit * (0.5 * t + 0.3 * n) +
        (t >= 3 ? 1.6 * this.w.dp : 0) +
        1.5 * e.grpExtra(u, `meas`) +
        0.8 * r.includes(`NH2`) +
        0.3 * r.includes(`CHO`) -
        0.9 * r.includes(`NO2`) +
        (i ? 0.3 * new Set(r).size : 0)
      );
    }
    // 官能基の並びを、試しに list に変えたときの値うち
    grpTry(e, u, t) {
      let n = u.grps;
      u.grps = t;
      try {
        return this.grpUnitScore(e, u);
      } finally {
        u.grps = n;
      }
    }
    // 付いている官能基が、今どれだけの値うちを生んでいるか（希塩酸・保護基の対象選び）
    grpOnVal(e, u) {
      return this.grpTry(e, u, u.grps ?? []) - this.grpTry(e, u, []);
    }
    // 官能基カード c を、自分の物質に付けるときのいちばんよい付け先（u）・増える値うち（gain）・外すもの（drop）
    attachPlan(e, t, c) {
      let n = getCard(c).fx?.groups ?? [],
        r = null,
        i = (e, t, n) => (!r || t > r.gain) && (r = { u: e, gain: t, drop: n });
      for (let a of e.p(t).field) {
        let t = e.grpSlots(a);
        if (!t || !n.length) continue;
        let o = a.grps ?? [],
          s = this.grpTry(e, a, o),
          l = { id: c, g: [...n] };
        if (o.length < t) e.grpFits(a, n) && i(a, this.grpTry(e, a, [...o, l]) - s, null);
        else
          for (let t of o)
            !e.grpLocked(a, t) &&
              e.grpFits(a, n, t) &&
              i(a, this.grpTry(e, a, [...o.filter((e) => e !== t), l]) - s + (t.g.includes(`Cl`) && a.grpOff === void 0 ? 0.6 : 0), t);
      }
      return r;
    }
    // 官能基を1つ変えたときの、自分にとっての得（相手の物質なら、弱くなるほど得）
    grpChangeVal(e, t, u, x, g) {
      let n = u.grps ?? [],
        r = { OH: `O09`, NH2: `O10`, CHO: `O11`, Cl: `O12`, COOH: `O13`, SO3H: `O14`, NO2: `O15` },
        i = n.map((e) => (e === x ? (g ? { id: r[g], g: [g] } : null) : e)).filter(Boolean),
        a = this.grpTry(e, u, i) - this.grpTry(e, u, n);
      return u.owner === t ? a : -a + (!g && x.g.includes(`Cl`) && u.grpOff === void 0 ? -0.8 : 0);
    }
    orgOption(e, t, r, n) {
      let i = (e) => n.reduce((t, r, i) => (e(r) > e(n[t]) ? i : t), 0),
        a = (t) => e.findUnit(t);
      if (r === `sep5`) return i((n) => this.cardValue(e, e.p(t), getCard(n)));
      if (r === `grp_replace`) {
        let r = e.p(t).field.find((u) => n.every((t) => (u.grps ?? []).some((x) => x.id === t)) && (u.grps?.length ?? 0) >= e.grpSlots(u)),
          o = e.actCard?.id;
        if (!r || !o) return 0;
        let s = getCard(o).fx?.groups ?? [];
        return i((t) => {
          let n = r.grps.find((e) => e.id === t);
          return this.grpTry(e, r, [...r.grps.filter((e) => e !== n), { id: o, g: [...s] }]) + (n.g.includes(`Cl`) && r.grpOff === void 0 ? 0.6 : 0);
        });
      }
      if (r === `grp_ox` || r === `grp_red`) {
        let o = r === `grp_ox` ? { CHO: `COOH` } : { NO2: `NH2`, COOH: `CHO` };
        return i((n) => {
          let r = a(n.uid),
            i = r?.grps?.find((e) => e.id === n.id);
          return r && i ? this.grpChangeVal(e, t, r, i, o[i.g[0]]) : -99;
        });
      }
      if (r === `grp_remove`)
        return i((n) => {
          let r = a(n.uid),
            i = r?.grps?.find((e) => e.id === n.id);
          return r && i ? this.grpChangeVal(e, t, r, i, null) : -99;
        });
      if (r === `grp_swap`)
        return i((t) => {
          let n = a(t.a),
            r = a(t.b),
            i = n?.grps?.find((e) => e.id === t.x),
            o = r?.grps?.find((e) => e.id === t.y);
          if (!i || !o) return -99;
          let s = this.grpTry(e, n, n.grps.map((e) => (e === i ? o : e))) - this.grpTry(e, n, n.grps),
            l = this.grpTry(e, r, r.grps.map((e) => (e === o ? i : e))) - this.grpTry(e, r, r.grps);
          return s + l;
        });
      return 0;
    }
    // 有機の実験を出す順（null：ふつうの決め方）。99 は出さない
    orgPlayPri(e, t, a) {
      let n = a.fx.play ?? [],
        r = new Set(n.map((e) => e[0])),
        i = r.has(`draw`);
      if (r.has(`attach`)) {
        let n = this.attachPlan(e, t.idx, a.id);
        return !n || n.gain <= 0.1 ? (i ? 1 : 99) : this.orgThemeKeep(e, t, a.id) && n.gain < 2.5 ? 99 : 3.5;
      }
      let o = [`grp_off`, `grp_remove`, `grp_prot`, `grp_ox`, `grp_red`, `grp_swap`].filter((e) => r.has(e));
      if (!o.length) return null;
      let s = o.some((n) => this.orgActUseful(e, t, n));
      return s ? (i ? 1 : 3.8) : i ? 1 : 99;
    }
    // 研究テーマの材料なら、研究に使うために取っておく
    orgThemeKeep(e, t, n) {
      return (e.s.themes ?? []).some(
        (r) =>
          (r.a === n || r.b === n) &&
          r.by == null &&
          (!r.owners || r.owners.includes(t.idx)) &&
          this.owned(t).includes(r.a === n ? r.b : r.a),
      );
    }
    // 相手や自分に、その実験を使う意味のある対象があるか
    orgActUseful(e, t, n) {
      let r = e.opponents(t).flatMap((e) => e.field),
        i = (e) => e.grps?.length;
      if (n === `grp_off`) return r.some((t) => i(t) && t.grpOff === void 0 && this.grpOnVal(e, t) > 0.5);
      if (n === `grp_prot`) return t.field.some((t) => i(t) && this.grpOnVal(e, t) > 0.5) && r.length > 0;
      if (n === `grp_remove`)
        return r.some((n) => (n.grps ?? []).some((r) => !e.grpLocked(n, r) && this.grpChangeVal(e, t.idx, n, r, null) > 0.3));
      if (n === `grp_ox` || n === `grp_red`) {
        let r = n === `grp_ox` ? { CHO: `COOH` } : { NO2: `NH2`, COOH: `CHO` };
        return e.s.players.some((n) =>
          n.field.some((n) =>
            (n.grps ?? []).some(
              (i) => i.g.length === 1 && r[i.g[0]] && !e.grpLocked(n, i) && e.grpFits(n, [r[i.g[0]]], i) && this.grpChangeVal(e, t.idx, n, i, r[i.g[0]]) > 0.2,
            ),
          ),
        );
      }
      return n === `grp_swap` ? t.field.filter(i).length >= 2 : !1;
    }
    // 有機のカードの値うち（官能基・付けられる数・器具の性質）
    orgCardValue(e, t, c, o) {
      let n = c.fx ?? {},
        r = this.owned(t),
        i = 0;
      if (n.groups?.length) {
        let a = r.reduce((e, t) => e + (getCard(t).fx?.slots ?? 0), 0),
          s = r.filter((e) => getCard(e).fx?.groups?.length).length,
          l = Math.min(1, a / (1 + s)),
          u = n.groups.reduce((e, t) => e + (ORG_GROUP_VALUE[t] ?? 1), 0) + (n.grpExtra ? 1.2 : 0),
          d = this.attachPlan(e, t.idx, c.id);
        i += this.w.unit * u * (0.3 + 0.7 * l) * 0.8 + 0.4 * Math.max(0, d?.gain ?? 0);
      }
      n.slots && (i += 0.7 * n.slots * Math.min(1.5, r.filter((e) => getCard(e).fx?.groups?.length).length / 2 + 0.5));
      let a = new Set(n.flags ?? []);
      return (
        i +
        0.9 * a.has(`grp_guard`) +
        1.1 * a.has(`grp_j`) +
        1.1 * a.has(`grp_draw`) +
        1.2 * this.w.research * a.has(`col_res`) +
        0.6 * a.has(`grp_buy`)
      );
    }
    // ---- 高分子 ----
    // 高分子の効果の値うち（今の盤面で）。切る・架橋などは、相手や自分の鎖がないときは小さい
    polyActValue(e, t) {
      let n = t[0],
        r = e.cur,
        i = this.w.econ * (1 - 0.6 * this.progress(e)),
        a = this.actValue(e, [`dp`, 1]),
        o = this.w.aggro,
        l = typeof t[1] == `number` ? t[1] : 1,
        u = e.opponents(r).flatMap((e) => e.field),
        c = (t) => e.polyIds(t) ?? [],
        d = (t) => e.polyLen(t),
        f = (t) => (e.power(t) >= 3 ? a : 0) + (d(t) >= e.polyLongLen(t) ? a : 0) + 0.15 * e.unitValue(t),
        h = u.filter((t) => e.polyJoints(t) > 0),
        g = r.field.filter((e) => d(e) >= 2),
        m = (t) => polyKinds(c(t));
      switch (n) {
        case `poly_cut`: {
          let n = t[2] ?? `any`,
            r = h.length ? Math.max(...h.map(f)) : 0;
          return o * (0.5 + 0.9 * r) * (h.length ? 1 : 0.35) + (n === `heat` ? 0.5 * o : 0);
        }
        case `poly_xl`:
          return g.some((e) => !e.xl && (t[2] !== `S` || m(e).add > 0) && (t[2] !== `C` || m(e).acid + m(e).base > 0)) ? 0.5 * this.w.unit + 0.3 * r.field.filter((e) => e.xl).length : 0.25;
        case `poly_dexl`:
          return u.some((e) => e.xl && e.xl !== `T`) ? 1.1 * o : h.length ? 0.6 * o : 0.2;
        case `poly_block`: {
          let t = r.field.filter((t) => e.polyIds(t) && !t.xl && !t.noLink),
            n = 0;
          for (let r of t) for (let i of t) r !== i && d(r) < e.polyLongLen(r) && d(r) + d(i) >= e.polyLongLen(r) && d(r) + d(i) <= (e.s.params.polyMaxLen ?? 6) && (n = 1);
          return t.length >= 2 ? 0.4 + n * a : 0.1;
        }
        case `poly_stop`:
          return u.some((t) => e.polyIds(t)) ? 0.6 * o : 0.15;
        case `poly_addlink`:
          return r.hand.some((t) => getCard(t).fx?.poly === `add`) ? 0.6 * l : 0.2;
        case `poly_nolimit`:
          return 0.35 * r.hand.filter((e) => getCard(e).fx?.poly && !getCard(e).parents).length;
        case `poly_sift`:
          return 1;
        case `poly_reclaim`:
          return r.discard.some((e) => getCard(e).fx?.poly && !getCard(e).parents) ? 0.9 * l : 0.15;
        case `poly_plast`:
          return g.length ? 0.5 : 0.1;
        case `poly_stretch`:
          return g.some((t) => e.power(t) < 3 && e.power(t) + l >= 3) ? 0.9 * a : g.length ? 0.35 * o : 0.05;
        case `poly_cf`:
          return g.length ? 0.9 : 0.15;
        case `poly_mw`: {
          let e = g.length;
          return (e >= l ? 1 : 0.3 * (e / l)) * a * (t[2] ?? 1);
        }
        case `poly_xl3_dp`: {
          let e = r.field.filter((e) => e.xl).length;
          return (e >= l ? 1 : 0.2 * (e / l)) * a * (t[2] ?? 1);
        }
        case `J_if_polylen`:
          return r.field.some((e) => d(e) >= (t[2] ?? 3)) ? i * l : 0.15 * i * l;
        case `poly_longJ`:
          return i * Math.max(0.5, Math.floor(Math.max(0, ...r.field.map(d)) / 2));
        case `poly_water_j`:
          return i * Math.min(l, Math.max(0.5, r.hand.filter((e) => e === `JP`).length));
        case `junk_trash_j`:
          return (i + 0.3) * Math.min(l, [...r.hand, ...r.discard].filter((e) => [`junk`, `entropy`].includes(getCard(e).type)).length);
        case `trash_water`:
          return 0.4 * Math.min(l, [...r.hand, ...r.deck, ...r.discard].filter((e) => e === `JP`).length);
      }
      return 0;
    }
    // 高分子のカードの値うち（買うとき）。単量体は、つなげる相手をどれだけ持っているか、そろいになるか
    polyCardValue(e, t, n, r) {
      let i = n.fx ?? {},
        a = this.owned(t).map(getCard),
        o = 0;
      if (i.poly && !n.parents) {
        let e = i.poly === `add` ? a.filter((e) => e.fx?.poly === `add`).length : a.filter((e) => e.fx?.poly && e.fx.poly !== `add` && e.fx.poly !== i.poly).length,
          t = a.filter((e) => e.id === n.id).length;
        o += this.w.unit * (0.35 + 0.22 * Math.min(4, e)) + (t >= 2 ? 0.4 : 0);
      }
      let l = new Set(i.flags ?? []),
        u = a.filter((e) => e.fx?.poly === `add`).length,
        c = a.filter((e) => e.fx?.poly && e.fx.poly !== `add`).length;
      return (
        o +
        0.4 * l.has(`poly_pvc`) +
        0.3 * l.has(`poly_haste`) +
        0.6 * l.has(`poly_buy`) +
        1 * l.has(`poly_link_draw`) +
        0.7 * l.has(`poly_guard`) +
        (u >= 2 ? 0.8 : 0.2) * l.has(`poly_add_link`) +
        (c >= 2 ? 0.6 : 0.1) * l.has(`poly_dry`) +
        (u >= 3 ? 0.9 : 0.2) * l.has(`poly_tactic`) +
        (c >= 3 ? 1 : 0.2) * l.has(`poly_fiber`) +
        0.9 * l.has(`poly_imide`) +
        0.5 * (l.has(`poly_xl_link`) + l.has(`poly_cut_draw2`) + l.has(`poly_redeploy_draw2`))
      );
    }
    // 高分子の実験を出す順番（使い道がなければ出さない。引く効果があれば早め）
    polyPlayPri(e, t, a) {
      let n = a.fx.play ?? [],
        r = n.some((e) => e[0] === `draw`),
        i = n.filter((e) => POLY_ACTS.has(e[0]));
      if (!i.length) return null;
      let o = i.reduce((t, n) => t + this.polyActValue(e, n), 0);
      return o < 0.4 ? (r ? 1 : 99) : r ? 1 : 3.6;
    }
    // ---- 物性 ----
    // その人が冷やす派（-1）か温める派（1）か。対戦の設定（シミュレーション用）→ もっているカード → 決まった乱数、の順に決める
    factionOf(e, t) {
      if (t.fac) return t.fac === `cold` ? -1 : 1;
      let n = e.s.params.factions?.[t.idx];
      if (n) return n === `cold` ? -1 : 1;
      let r = 0;
      for (let e of this.owned(t)) r += cardFaction(getCard(e));
      if (r) return r < 0 ? -1 : 1;
      let i = 7 * t.idx + 3;
      for (let t of e.s.seed) i = (i * 31 + t.charCodeAt(0)) >>> 0;
      return (i >>> 5) % 2 ? 1 : -1;
    }
    factionFit(e, t, n) {
      let r = cardFaction(n);
      return r === 0 ? 1 : Math.sign(r) === this.factionOf(e, t) ? 1.15 : this.offFaction;
    }
    // この人の実験台の温度の見通し（場の温度・もっている温度調整と温度のカードから）
    tempOutlook(e, t) {
      let n = t.deck.length + t.hand.length + t.discard.length + t.played.length + t.field.length,
        r = 0,
        i = 0;
      for (let e of [...t.deck, ...t.hand, ...t.discard, ...t.played]) {
        let t = getCard(e).fx;
        t.tadj && (r += 0.5 * t.tadj);
        for (let e of t.play ?? [])
          e[0] === `temp` ? (i += e[1]) : e[0] === `temp_set` && (i += e[1] === 0 ? -5 : 5);
      }
      for (let e of t.field) r += getCard(e.card).fx.tadj ?? 0;
      let a = this.factionOf(e, t) * 1.6 * (1 - this.progress(e));
      return 5 + 0.4 * (e.s.temp - 5) + Math.max(-4, Math.min(4, r)) + (i * 5) / Math.max(8, n) + a;
    }
    phaseChance(e, t, n, r) {
      let i = 0;
      return (
        n.crit && (i = Math.max(i, 1 / (1 + Math.exp(-1.2 * (n.crit.n + 0.4 - r))))),
        n.hot && (i = Math.max(i, 1 / (1 + Math.exp(-1.2 * (r + 0.4 - n.hot.n))))),
        i
      );
    }
    // 秩序相・導通になっているあいだの値うち（残り o ターン）
    phaseGain(e, t, n, r) {
      let i = n.fx,
        a = Math.min(r, 12) * 0.7,
        o = n.type === `particle`,
        s = (n.power ?? 0) + 0,
        c = 0,
        l = this.actValue(e, [`dp`, 1]),
        u = (t) => (t ?? []).reduce((t, n) => t + this.actValue(e, n), 0) * a;
      return (
        i.crit &&
          ((c += this.w.unit * 0.3 * (i.crit.hp ?? 0) + u(i.crit.turn)),
          o && s < 3 && (c += 0.75 * l * a),
          i.crit.first && !t.firstOrder && (c += this.actValue(e, [`dp`, i.crit.first])),
          i.crit.guard && (c += 2.5),
          i.crit.red && (c += 1.5 * i.crit.red),
          i.crit.hide ? (c += 1) : i.crit.noexp && (c += 0.6)),
        i.hot &&
          ((c += this.w.unit * 0.5 * (i.hot.pow ?? 0) + u(i.hot.turn)),
          o && s < 3 && s + (i.hot.pow ?? 0) >= 3 && (c += 0.75 * l * a),
          i.hot.haste && (c += 0.8),
          i.hot.atk && (c += 1.2 * i.hot.atk),
          i.hot.teamAtk && (c += 2.5),
          i.hot.first && !t.firstCond && (c += this.actValue(e, [`dp`, i.hot.first])),
          i.hot.devAtk && (c += 0.6)),
        c
      );
    }
    solidCardValue(e, t, n, r) {
      let i = n.fx,
        a = this.tempOutlook(e, t),
        o = 0;
      (i.crit || i.hot) && (o += this.phaseGain(e, t, n, r) * this.phaseChance(e, t, i, a));
      let s = 0;
      i.tadj && (s += 0.7 * i.tadj);
      let c = t.deck.length + t.hand.length + t.discard.length + t.played.length + t.field.length;
      for (let t of i.play ?? [])
        t[0] === `temp`
          ? (s += (t[1] * 4) / Math.max(8, c))
          : t[0] === `temp_set` && (s += ((t[1] === 0 ? -4 : 4) * 4) / Math.max(8, c));
      if (s) {
        // 温度を動かすカード：もっている【臨界】【高温】のカードが、どれだけ働きやすくなるか
        for (let n of this.owned(t)) {
          let i = getCard(n);
          (i.fx.crit || i.fx.hot) &&
            (o +=
              0.8 *
              Math.min(8, this.phaseGain(e, t, i, r)) *
              (this.phaseChance(e, t, i.fx, a + s) - this.phaseChance(e, t, i.fx, a)));
        }
        let n = s * this.factionOf(e, t);
        // まだカードが少ないうちも、準備として少し買う
        o += Math.max(0, n) * 1.4 * (1 - this.progress(e));
      }
      return o;
    }
    solidActValue(e, t) {
      let n = e.cur,
        r = t[0],
        i = this.w.econ * (1 - 0.6 * this.progress(e)),
        a = this.owned(n).filter((e) => (r === `crit_up` ? getCard(e).fx.crit : getCard(e).fx.hot)).length;
      switch (r) {
        case `tmod_opp`:
          return 1.1 * this.w.aggro;
        case `crit_up`:
        case `hot_down`:
          return 0.6 * Math.min(3, a);
        case `bounce_if_ord`:
          return 2.2 * this.w.aggro * (n.field.some((e) => e.ord) ? 1 : 0.5);
        case `dmg_device_if_cond`:
          return 0.9 * t[1] * this.w.aggro * (n.field.some((e) => e.cond) ? 1 : 0.5);
        case `J_if_tge`:
          return i * t[2] * (e.benchTemp(n) >= t[1] ? 0.9 : 0.5);
        case `dp_if_tle`:
          return this.actValue(e, [`dp`, t[2]]) * (e.benchTemp(n) <= t[1] ? 0.9 : 0.4);
        case `dp_if_ord`:
          return this.actValue(e, [`dp`, t[2]]) * (n.field.filter((e) => e.ord).length >= t[1] ? 0.9 : 0.4);
        case `draw_if_cooling`:
          return 1.1 * i * (e.benchAdj(n) < 0 ? 0.95 : 0.4);
        case `retrigger_dev`:
          return 0.9 * i * Math.min(2, n.field.filter((e) => getCard(e.card).type === `device`).length * 0.7);
        case `stun_opp`:
          return (0.5 + 0.5 * this.solidThreat(e, n)) * Math.min(t[1] ?? 1, 1 + 0.5 * ((t[1] ?? 1) - 1));
        case `shield_one`:
          return 0.4 + 0.45 * this.solidThreat(e, n);
        case `shield_all`:
          return 0.8 + 0.6 * this.solidThreat(e, n);
        case `dmg_any_n`:
          return 0.8 * this.w.aggro * t[1] * t[2];
        case `dmg_any_if_cond`:
          return 0.9 * t[1] * this.w.aggro * (n.field.some((e) => e.cond) ? 1 : 0.5);
        case `dmg_all_units`:
          return 1.6 * this.w.aggro * (t[1] ?? 1);
        case `tmod_self`:
          return 0.8;
        case `measure_ord`:
        case `measure_cond`:
          return this.actValue(e, [`dp`, 1]) * (n.field.some((e) => e[r === `measure_ord` ? `ord` : `cond`]) ? 0.9 : 0.3);
        case `bounce_opp`:
          return 2.2 * this.w.aggro;
        case `J_if_tle`:
          return i * t[2] * (e.benchTemp(n) <= t[1] ? 0.9 : 0.5);
      }
      return 0;
    }
    // 温度が変わったときの損得：自分に良い変化は足し、相手に良い変化は引く
    phaseSwing(e, t, n) {
      let r = 0;
      for (let { u: i, p: a, kind: o } of n) {
        let n = getCard(i.card),
          s = Math.min(6, this.phaseGain(e, a, n, 4)),
          c = o === `order` || o === `conduct` ? s : -s - (e.hp(i) - (n.fx.crit?.hp ?? 0) - i.dmg <= 2 ? 3 : 0.8);
        r += a === t ? c : -0.8 * c;
      }
      return r;
    }
    // 物性：相手の粒子の攻撃の強さの見こみ（導通したときの力も入れる。止める・守るカードの値うちに使う）
    solidThreat(e, t) {
      let n = 1;
      for (let r of e.opponents(t)) {
        for (let t of r.field) getCard(t.card).type === `particle` && (n = Math.max(n, e.power(t) + e.phaseDevAtk(t, t)));
        for (let t of this.owned(r)) {
          let r = getCard(t);
          r.type === `particle` && (n = Math.max(n, (r.power ?? 0) + (r.fx.hot?.pow ?? 0) + (r.fx.hot?.atk ?? 0)));
        }
      }
      return n;
    }
    tmodGain(e, t, n) {
      return this.phaseSwing(e, e.cur, e.phasePreview(e.s.temp, t, n));
    }
    solidPlayable(e, t, n) {
      for (let r of n.fx.play ?? []) {
        if (r[0] === `temp` || r[0] === `temp_set`) {
          let i = r[0] === `temp` ? e.s.temp + r[1] : r[1],
            a = this.phaseSwing(e, t, e.phasePreview(i)),
            o = (n.fx.play.length > 1 ? 1.2 : 0) + (n.fx.tadj ? 3 : 0);
          if (a < -o) return !1;
        }
        if (r[0] === `tmod_opp` && !e.opponents(t).some((t) => this.tmodGain(e, t, r[1]) > 0)) return !1;
        if (r[0] === `bounce_if_ord` && !(t.field.some((e) => e.ord) && e.opponents(t).some((e) => e.field.length)))
          return !1;
        if ((r[0] === `dmg_device_if_cond` || r[0] === `dmg_any_if_cond` || r[0] === `measure_cond`) && !t.field.some((e) => e.cond)) return !1;
        if (r[0] === `measure_ord` && !t.field.some((e) => e.ord)) return !1;
        if (r[0] === `tmod_self` && this.tmodGain(e, t, r[1]) < 0) return !1;
        if (r[0] === `crit_up` && !t.field.some((t) => e.critNum(t) !== null && e.critNum(t) < 4)) return !1;
        if (r[0] === `hot_down` && !t.field.some((t) => e.hotNum(t) !== null && e.hotNum(t) > 6)) return !1;
      }
      return !0;
    }
    phaseTarget(e, t, n, r) {
      let i = (t) => {
        let i = e.p(t.owner),
          a = e.benchTemp(i),
          o = n === `crit_up` ? e.critNum(t) : e.hotNum(t),
          s = n === `crit_up` ? Math.min(4, o + r) : Math.max(6, o - r),
          c = n === `crit_up` ? a <= s : a >= s;
        return Math.abs(s - o) + (c && !(n === `crit_up` ? t.ord : t.cond) ? 5 : 0) + 0.2 * this.phaseGain(e, i, getCard(t.card), 6);
      };
      return t.reduce((e, t) => (i(t) > i(e) ? t : e));
    }
    bestFlipOwn(e, t) {
      let n = e.p(typeof t == `number` ? t : t.idx),
        r = () => n.field.reduce((t, n) => t + e.magPow(n) * 1.2 + e.magHp(n), 0),
        i = r(),
        a = null,
        o = i;
      for (let e of n.field) {
        if (!e.pole) continue;
        e.pole = e.pole === `N` ? `S` : `N`;
        let t = r();
        ((e.pole = e.pole === `N` ? `S` : `N`), t > o && ((o = t), (a = e)));
      }
      return a;
    }
    async chooseTarget(e, t, n, r, i) {
      // 反応速度論（2026-12-25）
      if (typeof r == `string` && r.startsWith(`kn_`)) return this.knTarget(e, t, n, r, i);
      // 糖質化学（2026-12-26【7】）：酸はセルロース→残さない糖（長いほど得）、メイラードは相手が切ってJにする糖（Jの多いほう）
      if (r === `sg_acid`) {
        let ok = this.sgAcidTargets(e, e.p(t)),
          c = n.filter((u) => ok.includes(u));
        return (c.find((u) => e.sgSpec(u).cel) ?? c.sort((a, b) => e.sgSpec(b).len - e.sgSpec(a).len)[0]) ?? n.reduce((a, b) => (e.power(b) < e.power(a) ? b : a));
      }
      if (r === `sg_lock`) {
        let ok = this.sgLockTargets(e, e.p(t)),
          c = n.filter((u) => ok.includes(u));
        return c.sort((a, b) => sgFullValue(e.sgSpec(b)).J - sgFullValue(e.sgSpec(a)).J || e.sgSpec(b).len - e.sgSpec(a).len)[0] ?? n[0];
      }
      // 高分子：自分の鎖（架橋・ブロック共重合）は値うちの高いもの、捨てるのは低いもの、相手の鎖は値うちの高いもの、熱分解の1ダメージは壊れやすいもの
      if ([`poly_xl`, `poly_block`, `poly_block2`, `poly_cut`, `poly_stop`, `poly_dexl`, `poly_plast`, `poly_stretch`, `poly_cf`].includes(r))
        return n.reduce((t, n) => (e.unitValue(n) > e.unitValue(t) ? n : t));
      if (r === `poly_over`) return n.reduce((t, n) => (e.unitValue(n) < e.unitValue(t) ? n : t));
      if (r === `poly_heat`) return n.reduce((t, n) => (e.hp(n) - n.dmg < e.hp(t) - t.dmg ? n : t));
      if (r === `grp_attach`) {
        let r = this.attachPlan(e, t, i.id);
        return n.find((e) => e === r?.u) ?? n[0];
      }
      if (r === `grp_off` || r === `grp_prot`) return n.reduce((t, n) => (this.grpOnVal(e, n) > this.grpOnVal(e, t) ? n : t));
      if (r === `swap` || r === `swap2`) {
        let i = n.every((e) => e.owner === t);
        r === `swap` && (this.swapPlan = this.bestSwap(e, t, i));
        let a = this.swapPlan?.[r === `swap` ? 0 : 1];
        return n.find((e) => e.uid === a) ?? n[0] ?? null;
      }
      if (r === `flipown`) return this.bestFlipOwn(e, t) ?? n[0] ?? null;
      if (r === `flip`)
        return n.filter((t) => e.attracted(t)).sort((t, n) => e.power(n) - e.power(t))[0] ?? n[0] ?? null;
      if (this.blunder && n.length > 1 && Math.random() < this.blunder * 0.5)
        return n[Math.floor(Math.random() * n.length)];
      if (this.choiceDepth > 0 && n.length > 1) {
        let a = this.choiceApply(r, i);
        if (a) return this.scoreChoices(e, t, n, a);
      }
      if (r === `crit_up` || r === `hot_down`) return this.phaseTarget(e, n, r, i);
      return [`pr_own`, `pr_opp`, `siphon`, `dam`, `depress`].includes(r)
        ? this.fluidTarget(e, t, n, r, i)
        : this.ruleTarget(e, t, n, r, i);
    }
    choiceApply(e, t) {
      switch (e) {
        case `damage`:
          return async (e, n) => {
            await e.damage(n, t, !0);
          };
        case `discharge`:
          return async (e, n) => {
            await e.dischargeHit(n, t);
          };
        case `radiation`:
          return async (e, n) => {
            await e.damage(n, t);
          };
        case `destroy`:
          return async (e, t) => {
            await e.destroy(t);
          };
        case `weaken`:
          return async (e, n) => {
            n.debuff += Math.max(1, t);
          };
        case `buff`:
          return async (e, n) => {
            n.temp += t;
          };
        case `lvup`:
          return async (e, n) => {
            e.exciteBy(n, Math.max(1, t));
          };
        case `lvdown`:
          return async (e, n) => {
            n.lv = Math.max(0, (n.lv ?? 0) - Math.max(1, t));
          };
        case `lvzero`:
          return async (e, t) => {
            t.lv = 0;
          };
        case `double`:
          return async (e, t) => {
            t.temp += e.power(t);
          };
        case `mass`:
          return async (e, t) => {
            let n = e.p(t.owner);
            (n.field.splice(n.field.indexOf(t), 1), (n.J += e.power(t) + e.hp(t)));
          };
        case `bounce`:
          return async (e, t) => {
            let n = e.p(t.owner);
            (n.field.splice(n.field.indexOf(t), 1), n.hand.push(t.orig ?? t.card));
          };
        default:
          return null;
      }
    }
    quietGame(e) {
      let n = e.s.players.map(() => {
        let e = new t(`hard`, null, {}, 2);
        return ((e.rollouts = 0), (e.known = this.known), e);
      });
      return new Game(structuredClone(e.s), n);
    }
    evalState(e, t) {
      if (e.s.finished) return e.s.winner === t ? 10 : -10;
      if (this.evalModel) return predictWinChance(this.evalModel, featureVector(e, t));
      let n = e.p(t),
        r = e.s.players.filter((e) => e.idx !== t),
        i = (t) => t.field.reduce((t, n) => t + e.unitValue(n), 0);
      return n.dp - Math.max(...r.map((e) => e.dp)) + 0.35 * (i(n) - Math.max(...r.map(i))) + 0.1 * n.J;
    }
    async scoreChoices(e, t, n, r) {
      let i = n[0],
        a = -1 / 0;
      for (let o of n) {
        let n = this.quietGame(e),
          s = n.findUnit(o.uid);
        if (!s) continue;
        try {
          await r(n, s);
        } catch {}
        let c = this.evalState(n, t);
        if (this.choiceDepth >= 2 && this.rollouts > 0 && n.cur.idx === t) {
          let e = Array.from({ length: Math.min(3, this.rollouts) }, () => this.imagineState(n));
          c = 0.5 * c + 0.5 * (await this.rollout(n, e, async () => {}, !0));
        }
        c > a && ((a = c), (i = o));
      }
      return i;
    }
    async ruleTarget(e, t, n, r, i) {
      if (r === `buff` || r === `double` || r === `source` || r === `sourceJ` || r === `nova`)
        return n.reduce((t, n) => (e.power(n) > e.power(t) ? n : t));
      if (r === `mass`) {
        let t = (t) => e.power(t) + e.hp(t) - 2 * (getCard(t.card).fx.turn?.length ?? 0);
        return n.reduce((e, n) => (t(n) > t(e) ? n : e));
      }
      if (r === `retrigger`)
        return n.reduce((e, t) =>
          (getCard(t.card).fx.turn?.length ?? 0) > (getCard(e.card).fx.turn?.length ?? 0) ? t : e,
        );
      if (r === `bounce`) return n.reduce((e, t) => (t.dmg > e.dmg ? t : e));
      if (r === `zeno` || r === `transform` || r === `observe`) return n[0];
      if (this.level === `easy`) return n[Math.floor(Math.random() * n.length)];
      let a = null,
        o = -1;
      for (let r of n) {
        let n =
          e.unitValue(r) + (r.dmg + i >= e.hp(r) ? 5 : 0) + e.p(r.owner).dp * 0.05 - (r.owner === t ? 99 : 0);
        n > o && ((a = r), (o = n));
      }
      return a;
    }
    chargeValue(e, t) {
      let n = this.w.econ * (1 - 0.6 * this.progress(e)),
        r = this.owned(t).filter(usesCharge).length,
        i = e.fieldRule() === `elec` ? 0.45 : 0.15;
      return n * (r >= 3 ? 0.95 : r >= 1 ? 0.75 : i);
    }
    expectedCharge(e, t) {
      let n = this.owned(t).filter(makesCharge).length;
      return Math.min(e.chargeCap(t), Math.max(t.charge ?? 0, 2 + 1.2 * n));
    }
    async chooseStore(e, t, n, r) {
      let i = e.p(t),
        a = e.chargeCap(i) - (i.charge ?? 0),
        o = this.w.econ * (1 - 0.6 * this.progress(e));
      return this.chargeValue(e, i) * Math.min(a, n) > o * r * 1.05;
    }
    async choosePlacement(e, t, n) {
      let r = e.p(t);
      if (e.fieldRule() === `fluid`) {
        let e = getCard(n),
          t = r.field,
          i = t.length && getCard(t[t.length - 1].card).fx.exit?.length ? t.length - 1 : t.length;
        return e.fx.exit?.length
          ? { pole: `N`, pos: t.length }
          : (e.fx.turn ?? []).some((e) => e[0] === `pr_self`)
            ? { pole: `N`, pos: 0 }
            : { pole: `N`, pos: i };
      }
      let i = { pole: `N`, pos: r.field.length },
        a = -1;
      for (let e = r.field.length; e >= 0; e--)
        for (let t of [`N`, `S`]) {
          let n = [...r.field.map((e) => e.pole ?? null)];
          n.splice(e, 0, t);
          let o = 0;
          for (let e = 0; e < n.length; e++) {
            if (!n[e]) continue;
            let t = (!!n[e - 1] && n[e - 1] !== n[e]) || (!!n[e + 1] && n[e + 1] !== n[e]),
              r = (!!n[e - 1] && n[e - 1] === n[e]) || (!!n[e + 1] && n[e + 1] === n[e]),
              i = e,
              a = e;
            for (; i > 0 && n[i - 1];) i--;
            for (; a < n.length - 1 && n[a + 1];) a++;
            let s = +(a - i + 1 >= 3);
            o += (t ? 1 + s : 0) + (r ? 0.6 * (1 + s) : 0);
          }
          o > a && ((a = o), (i = { pole: t, pos: e }));
        }
      return i;
    }
    fluidTarget(e, t, n, r, i) {
      let a = (t) => e.turbAt(t) - (t.pr ?? 0),
        o = (e) => [...n].sort((t, n) => e(n) - e(t))[0] ?? null,
        c = e.p(t).field;
      switch (r) {
        case `pr_own`:
          return o((e) => (a(e) > i ? 10 : 0) + c.indexOf(e) + (getCard(e.card).type === `particle` ? 2 : 0));
        case `pr_opp`:
          return o((e) => (a(e) <= i ? 20 : 0) + (e.pr ?? 0));
        case `siphon`:
        case `dam`:
          return o((t) => (t.pr ?? 0) * 2 + e.p(t.owner).field.indexOf(t));
        case `depress`:
          return o((e) => (e.pr ?? 0) + (a(e) <= 2 ? 5 : 0));
      }
      return n[0] ?? null;
    }
    swapPlan = null;
    bestSwap(e, t, n) {
      if (n && e.fieldRule() === `fluid`) {
        let n = e.p(t).field,
          r = n[n.length - 1],
          i = n.filter((e) => getCard(e.card).fx.exit?.length).pop();
        return i && r && i !== r && !getCard(r.card).fx.exit?.length ? [i.uid, r.uid] : null;
      }
      let r = n ? [e.p(t)] : e.opponents(e.p(t)),
        i = (e) =>
          e.filter(
            (t, n) =>
              t?.pole &&
              ((e[n - 1]?.pole && e[n - 1].pole !== t.pole) || (e[n + 1]?.pole && e[n + 1].pole !== t.pole)),
          ).length,
        a = null,
        o = 0;
      for (let e of r) {
        let t = i(e.field);
        for (let r = 0; r < e.field.length; r++)
          for (let s = r + 1; s < e.field.length; s++) {
            let c = [...e.field];
            [c[r], c[s]] = [c[s], c[r]];
            let l = (i(c) - t) * (n ? 1 : -1);
            l > o && ((o = l), (a = [e.field[r].uid, e.field[s].uid]));
          }
      }
      return a;
    }
    async chooseOption(e, t, n, r, i) {
      // 無機：イオンの入れ先・3つ混ぜ・気体の材料（2026-12-25。入れたあとのビーカーの値うちで選ぶ）
      if (r === `in_ion` || r === `in_mix` || r === `in_gas` || r === `in_jar`) return this.inOption(e, t, r, i ?? []);
      // 電気化学（2026-12-25）
      if (typeof r == `string` && r.startsWith(`ec_`)) return this.ecOption(e, t, r, n, i ?? []);
      if (typeof r == `string` && r.startsWith(`kn_`)) return this.knOption(e, t, r, n, i ?? []);
      // 高分子：新しく出す（null）か、どの鎖につなぐか（段階6でくわしくする）。力3以上・長さ5以上になる所を選ぶ
      if (r === `poly_link`) {
        let m = e.polyCard,
          sc = (ids) => {
            let p = polyStatOf(ids, `power`),
              h = polyStatOf(ids, `hp`);
            return 0.5 * p + 0.3 * h + (p >= 3 ? 1.6 : 0) + (p >= 3 && polyLenOf(ids) >= 5 ? 1.6 : 0);
          },
          f = (u) => {
            let x = u === null ? null : e.findUnit(u);
            if (!m) return 0;
            if (!x) return sc([m]) - (e.p(t).field.length >= e.fieldCap() - 1 ? 0.4 : 0);
            let ids = e.polyIds(x);
            // つなげるときは、つなぐほうを選びやすく（シミュレーションで、つないだほうが強かった：2026-12-25）。
            // シミュレーション用の作戦：long はもっと長い鎖1本に、short は短い鎖をたくさん（ふだんは使わない）
            return sc([...ids, m]) - sc(ids) + (this.polyPref === `long` ? 2.4 : this.polyPref === `short` ? (polyLenOf(ids) >= 3 ? -1.5 : 0) : 1.2);
          };
        return (i ?? []).reduce((a, u, k, all) => (f(u) > f(all[a]) ? k : a), 0);
      }
      if (r === `trash_water` || r === `poly_cut_more`) return 0;
      // 高分子：水はできるだけ廃棄。単量体は値段の高いもの（強いもの）を手札へ
      if (r === `poly_water_j`) return n.length - 1;
      if (r === `poly_sift` || r === `poly_reclaim`) return i.reduce((t, n, r) => ((getCard(n).cost ?? 0) > (getCard(i[t]).cost ?? 0) ? r : t), 0);
      // 高分子：切る所。分かれたあと、計測できる（力3以上）・長さ5以上の鎖がいちばん少なくなる所
      if (r === `poly_cut`) {
        let u = e.findUnit(i?.[0]?.[0]);
        if (!u) return 0;
        let ids = e.polyIds(u),
          v = (x) => (polyStatOf(x, `power`) >= 3 ? 1 + (polyLenOf(x) >= 5 ? 1 : 0) : 0) + 0.1 * polyStatOf(x, `power`);
        return i.reduce((a, [, k], j) => (v(ids.slice(0, k)) + v(ids.slice(k)) < v(ids.slice(0, i[a][1])) + v(ids.slice(i[a][1])) ? j : a), 0);
      }
      // 有機：合成で引きつぐ官能基の組（i：組ごとの官能基カードIDの一覧）。付いた物質の値うちがいちばん高い組
      if (r === `grp_keep`) {
        let u = { uid: -1, card: e.p(t).lastResearched, owner: t, dmg: 0, accel: 0, temp: 0, debuff: 0, born: e.s.round };
        if (!u.card || !getCard(u.card).fx?.slots) return 0;
        let s = (n) => this.grpTry(e, u, n.map((e) => ({ id: e, g: [...(getCard(e).fx?.groups ?? [])] })));
        return (i ?? []).reduce((t, n, r, a) => (s(n) > s(a[t]) ? r : t), 0);
      }
      if ([`grp_replace`, `grp_ox`, `grp_red`, `grp_swap`, `grp_remove`, `sep5`].includes(r)) return this.orgOption(e, t, r, i ?? []);
      if (r === `valve`) {
        let n = e.p(t).field,
          r = n.findIndex((e) => e.card === i?.[0] && (e.pr ?? 0) > 0 && !e.dam);
        if (r < 0) return 0;
        let a = n[r],
          o = n[r + 1],
          c = (a.pr ?? 0) * e.flowMul(a);
        return o ? +((o.pr ?? 0) + c >= e.turbAt(o)) : +!getCard(a.card).fx.exit?.length;
      }
      if (r === `hasten`) {
        let n = e.p(t).pend ?? [],
          r = 0;
        return (
          n.forEach((e, t) => {
            e.left < n[r].left && (r = t);
          }),
          r
        );
      }
      if (r === `repel`) return +!!e.repelKill;
      if (r === `flip`) {
        let n = e.p(t).field.find((t) => t.uid === e.curUnitUid);
        if (!n?.pole) return 1;
        let r = +!!e.attracted(n);
        n.pole = n.pole === `N` ? `S` : `N`;
        let i = +!!e.attracted(n);
        return ((n.pole = n.pole === `N` ? `S` : `N`), i > r ? 0 : 1);
      }
      if (r === `tutor`) {
        let n = i ?? [],
          r = 0,
          a = -1 / 0;
        return (
          n.forEach((n, i) => {
            let o = this.cardValue(e, e.p(t), getCard(n));
            o > a && ((a = o), (r = i));
          }),
          r
        );
      }
      if (r === `chargeatk`) {
        let t = e.chargeOpts,
          n = e.chargeNeed,
          r = -1;
        if (
          (t.forEach((e, i) => {
            e >= n && (r < 0 || e < t[r]) && (r = i);
          }),
          r >= 0)
        )
          return r;
        let i = t.indexOf(0);
        return i >= 0 ? i : t.length - 1;
      }
      if (r === `swap`) return ((this.swapPlan = this.bestSwap(e, t, !0)), +!this.swapPlan);
      if (r === `rearrange`) return this.bestSwap(e, t, !0) ? 0 : this.bestSwap(e, t, !1) ? 1 : 2;
      if (r === `rearrange2`) return 1;
      if (r === `spend`) {
        let n = e.p(t);
        return n.hand.some((e) => /discharge/.test(JSON.stringify(getCard(e).fx))) && (n.charge ?? 0) <= 4 ? 1 : 0;
      }
      if (r === `pending`) {
        let n = e.p(t).pend ?? [],
          r = 0,
          i = -1 / 0;
        return (
          n.forEach((t, n) => {
            let a = t.acts.reduce((t, n) => t + this.actValue(e, n), 0);
            a > i && ((i = a), (r = n));
          }),
          r
        );
      }
      return 0;
    }
    async scryDiscard(e, t, n) {
      return n === `ENT` || getCard(n).type === `junk`
        ? !0
        : n === `N01` || n === `N02`
          ? !1
          : this.cardValue(e, e.p(t), getCard(n)) <= 0;
    }
    async chooseKeep(e, t, n) {
      let r = e.p(t),
        i = (t) => (t === `ENT` || getCard(t).type === `junk` ? -1 : this.cardValue(e, r, getCard(t))),
        a = [...r.deck, ...r.discard, ...r.hand, ...r.played],
        o = a.length ? a.reduce((e, t) => e + i(t), 0) / a.length : 0,
        c = null,
        l = -1 / 0;
      for (let e of n) {
        let t = i(r.hand[e]);
        t > l && ((l = t), (c = e));
      }
      return c !== null && l > o ? c : null;
    }
    async chooseHand(e, t, n, r) {
      let i = e.p(t);
      if (r === `trash_opt`) return n[0] ?? null;
      if (this.choiceDepth > 0 && n.length) {
        let t = n.find((e) => i.hand[e] === `ENT` || getCard(i.hand[e]).type === `junk`);
        if (t !== void 0) return t;
        let a = (t) => this.cardValue(e, i, getCard(i.hand[t])),
          o = n.reduce((e, t) => (a(t) < a(e) ? t : e));
        return r === `discard` || a(o) < 0.8 ? o : null;
      }
      {
        let e = n.find((e) => (r === `discard` && i.hand[e] === `ENT`) || getCard(i.hand[e]).type === `junk`);
        if (e !== void 0) return e;
      }
      for (let e of [`N01`]) {
        let t = n.find((t) => i.hand[t] === e);
        if (t !== void 0 && this.owned(i).filter((e) => getCard(e).type === `energy`).length > 9) return t;
      }
      return r === `discard` ? n[0] : null;
    }
    async chooseOpponent(e, t, n, r) {
      if (r === `cool` || r === `heat`) {
        let i = r === `cool` ? -3 : 3;
        return [...n].sort((t, n) => this.tmodGain(e, e.p(n), i) - this.tmodGain(e, e.p(t), i))[0];
      }
      return [...n].sort((t, n) => e.p(n).dp - e.p(t).dp || t - n)[0] ?? n[0] ?? t;
    }
    async wantsCancel(e, t, n, r) {
      let i = getCard(r);
      return !(i.fx.play ?? []).some((e) =>
        [
          `dmg_unit`,
          `dmg_any`,
          `dmg_all`,
          `destroy_unit`,
          `destroy_any`,
          `destroy_device`,
          `coin_destroy_device`,
          `dmg_by_power`,
        ].includes(e[0]),
      ) && i.cost < 4
        ? !1
        : i.cost >= 3 || e.leaderFirst(e.p(n))[0]?.idx === t;
    }
    async wantsCage() {
      return !0;
    }
    async chooseState(e, t, n, r, i) {
      let a = [...r].sort((t, n) => e.stateScore(n) - e.stateScore(t));
      return i ? a[0] : a[a.length - 1];
    }
    // 無機：ビーカーの値うち（力・耐久・効果、計測できる力3以上）
    inVal(c) {
      return inIsSolCard(c) ? 2 * c.power + c.hp + (Object.keys(c.fx ?? {}).length ? 1.5 : 0) + (c.power >= 3 ? 2 : 0) : 0;
    }
    inOption(e, t, r, i) {
      let p = e.p(t);
      if (r === `in_mix`) return i.reduce((a, k, j) => (this.inVal(getCard(`B:X:${k}`)) > this.inVal(getCard(`B:X:${i[a]}`)) ? j : a), 0);
      if (r === `in_jar`) return 0;
      if (r === `in_gas`) {
        let j = i.findIndex((u) => u === null || e.findUnit(u)?.owner === t);
        return j >= 0 ? j : 0;
      }
      let k = e.inIonCard,
        sc = (uid) => this.inScore(e, t, k, uid);
      return i.reduce((a, u, j) => (sc(u) > sc(i[a]) ? j : a), 0);
    }
    // 無機：イオン k をビーカー uid（null は新しいビーカー）に入れたときの点数（2026-12-25 D）
    //   力3以上の水溶液・有名な液（テーマはもっと）をねらう。気体の実験の材料を自分のビーカーにそろえる
    inScore(e, t, k, uid) {
      let p = e.p(t),
        cap = e.fieldCap(),
        hand = p.hand.map((c) => getCard(c).fx?.ion).filter(Boolean),
        stars = e.inStars(),
        gasNeed = [...new Set(p.hand.flatMap((c) => (getCard(c).fx?.play ?? []).filter((a) => a[0] === `in_gas`).map((a) => a[1])))].map((m) => ({ zn: [[`H`]], cu: [[`H`, `NO3`], [`H`, `SO4`]], el: [[`H`, `Cl`]] })[m] ?? []).flat(),
        aim = (ks) => {
          // できあがりのイオン ks から、手札のイオンで行ける有名な液・力3以上の水溶液
          let v = 0,
            rest = [...hand];
          rest.splice(rest.indexOf(k), 1);
          for (let l of IN_LIQ) {
            if ((p.inLiq ?? []).includes(l.id) || !ks.every((x) => l.ions.includes(x))) continue;
            let miss = l.ions.filter((x) => !ks.includes(x));
            miss.length && miss.length <= 2 && miss.every((x) => rest.includes(x)) && (v = Math.max(v, (stars.has(l.id) ? 2.5 : 1.5) + (l.p >= 3 ? 1 : 0) - 0.4 * (miss.length - 1)));
          }
          if (ks.length === 1)
            for (let [key, s] of Object.entries(IN_SOL)) s.p >= 3 && key.split(`+`).includes(ks[0]) && rest.includes(key.split(`+`).find((x) => x !== ks[0])) && (v = Math.max(v, 2));
          return v;
        },
        stage = (ks) => (gasNeed.some((m) => m.every((x) => ks.includes(x)) && m.includes(k)) ? 1.5 : 0);
      if (uid === null) return p.field.length >= cap - 1 ? -1 : 0.6 + aim([k]) + stage([k]);
      let u = e.findUnit(uid),
        own = u.owner === t,
        x = inMixPure(u.bk, { k, o: t, n: 1e9 }),
        id = e.inNextId ? e.inNextId(u, x.bk) : inIdOf(x.bk, stars, u.bk.pick),
        before = this.inVal(getCard(u.card)),
        after = id ? this.inVal(getCard(id)) : 0,
        // 自分のビーカーでの中和・沈殿は、むだになりやすいので低く（2026-12-25 lab-inorg-fix【3】。気体はその効果があるので今のまま）
        ev = x.ev.reduce((a, v) => a + (v.t === `n` ? (own ? -0.5 : 1) : v.t === `g` ? (own ? 2.5 : 1) : v.t === `p` ? (own ? -2 : 1.5) : 0.5), 0),
        liq = id && getCard(id).liq && !(p.inLiq ?? []).includes(getCard(id).liq) ? (getCard(id).star ? 6 : 3) : 0;
      // 相手のビーカー：反応しないイオンで水溶液にするのは、このターンの攻撃で壊せるときだけ（壊すと+1点）
      if (!own && !x.ev.length) return e.inKillNote && /攻撃で壊せる/.test(e.inKillNote(p, u, id)) ? 3 : -5;
      if (!own) return before - after + ev;
      let ks = x.bk.i.map((y) => y.k);
      return after - before + ev + liq + (x.ev.length || liq ? 0 : aim(ks) + stage(ks));
    }
    // 無機：イオンを出すときの、いちばんよい入れ先の点数（入れられないなら null）
    inBestIon(e, t, k) {
      let c = e.inIonTargets(e.p(t), k).map((u) => u?.uid ?? null);
      return c.length ? Math.max(...c.map((u) => this.inScore(e, t, k, u))) : null;
    }
    // ---- 電気化学（2026-12-25。強さはあとで育てる） ----
    // 電池の値うち：力（3以上は計測できる）と耐久
    ecBatScore(e, pow, hp) {
      return pow <= 0 ? -3 : 1.2 * pow + (pow >= 3 ? 2.5 : 0) + 0.15 * hp;
    }
    ecOption(e, t, r, n, i) {
      let p = e.p(t);
      if (r === `ec_metal`) {
        // 力1・2の電池は作らず、1枚だけで置いて待つ：山札・捨て札・手札に、力3以上で組める金属があり、実験台に空きが2つ以上あるとき（lab-echem-fix2【5】）
        let id = e.ecPlayCard ?? null,
          own = [...p.hand, ...p.deck, ...p.discard].filter(ecIsMetal),
          hope = id && own.some((x) => ecPair(id, x).pow >= 3) && p.field.length <= e.fieldCap() - 2,
          sc = n.map((l, k) => {
            if (/^1枚だけで置く/.test(l)) return hope ? 3.6 : 0.3;
            let m = l.match(/電池 (\d+)\/(\d+)/);
            return m ? this.ecBatScore(e, +m[1], +m[2]) - (/^手札の/.test(l) ? 0.6 : 0) : -9;
          });
        return sc.reduce((a, v, k) => (v > sc[a] ? k : a), 0);
      }
      if (r === `ec_lead`) return 0;
      if (r === `ec_bridge`) {
        let best = 0,
          lo = 99;
        i.forEach((u, k) => {
          let x = u === null ? null : e.findUnit(u);
          x && e.ecNegLeft(x) < lo && ((lo = e.ecNegLeft(x)), (best = k));
        });
        return best;
      }
      if (r === `ec_reclaim` || r === `ec_sift`) return i.reduce((a, x, k) => ((getCard(x).cost ?? 0) > (getCard(i[a]).cost ?? 0) ? k : a), 0);
      if (r === `ec_swap_hand`) {
        let pw = n.map((l) => +(l.match(/→(\d+)/)?.[1] ?? 0));
        return pw.reduce((a, v, k) => (v > pw[a] ? k : a), 0);
      }
      if (r === `ec_series_use`) {
        // 攻撃できる（この周に作っていない）ほうで使う
        let k = i.findIndex((u) => u.born < e.s.round);
        return Math.max(0, k);
      }
      return 0;
    }
    // ---- 反応速度論：進み p の値うち（持ち主から見て）。爆発は、相手の物をどれだけ壊せるか ----
    knVal(e, u, p) {
      let sp = knSpec(u.card),
        g = knStageAt(sp, p);
      if (g.s === `boom`) {
        let o = e.p(u.owner),
          v = -0.5;
        for (let q of e.opponents(o)) for (let x of q.field) [`particle`, `device`].includes(getCard(x.card).type) && !x.ec?.one && (v += e.hp(x) - x.dmg <= sp.boom ? 1.6 : 0.4);
        return v;
      }
      // 原料の間は、生成物に近いほど少し高い
      return g.st[0] + 0.25 * g.st[1] + (g.prod ? 0.8 + 0.6 * sp.turn.length : g.s === `raw` || g.s === `red` ? 0.3 * (p % 4) : 0) - (u.dmg >= g.st[1] ? 4 : 0);
    }
    // k 進めたときの、持ち主にとっての増え方
    knGain(e, u, k) {
      return this.knVal(e, u, u.kn.p + k) - this.knVal(e, u, u.kn.p);
    }
    knTarget(e, t, n, r, i) {
      let best = (f, min = 0.05) => {
        let b = null,
          bv = min;
        for (let u of n) {
          let v = f(u);
          v > bv && ((bv = v), (b = u));
        }
        return (this.knLast = b), b;
      };
      let mine = (u) => u.owner === t;
      if (r === `kn_heat` || r === `kn_adv` || r === `kn_chain`) return best((u) => this.knGain(e, u, r === `kn_heat` ? (i ?? 1) : r === `kn_adv` ? Math.max(1, ...Array.from({ length: i ?? 1 }, (_, k) => k + 1).filter((k) => this.knGain(e, u, k) > 0)) : 1));
      // 止める：次の自動の進みで悪くなる物
      if (r === `kn_cool` || r === `kn_stop`) return best((u) => -this.knGain(e, u, 1));
      if (r === `kn_kmno4`) return best((u) => Math.max(this.knGain(e, u, 1), -this.knGain(e, u, 1)));
      if (r === `kn_diff`) return best((u) => this.knGain(e, u, 1) + 0.01, -99);
      // 相手の反応：進めると悪くなる物、止めると良くならない物
      if (r === `kn_lock` || r === `kn_heatx`) return best((u) => Math.max(-this.knGain(e, u, 1), this.knGain(e, u, 1) * (r === `kn_lock` ? 1 : 0.8), knStageAt(knSpec(u.card), u.kn.p + 1).s === `boom` && r === `kn_heatx` ? 3 : 0), -0.5);
      if (r === `kn_det`) return best(() => 1, 0);
      if (r === `kn_boost`) return best((u) => (mine(u) && u.born < e.s.round ? 1 + e.power(u) : 0.1), 0);
      if (r === `kn_dilute`) return best((u) => e.unitValue(u), -99);
      return n[0] ?? null;
    }
    knOption(e, t, r, n, i) {
      let u = this.knLast;
      if (r === `kn_reclaim` || r === `kn_sift`) return i.reduce((a, x, k) => ((getCard(x).cost ?? 0) > (getCard(i[a]).cost ?? 0) ? k : a), 0);
      if (r === `kn_amt` && u) {
        let g = n.map((_, k) => this.knGain(e, u, k + 1));
        return g.reduce((a, v, k) => (v > g[a] ? k : a), 0);
      }
      if (r === `kn_kmno4` && u) return this.knGain(e, u, 1) > 0 ? 0 : -this.knGain(e, u, 1) > 0 ? 1 : 2;
      if (r === `kn_heatx` && u) {
        let adv = knStageAt(knSpec(u.card), u.kn.p + 1).s === `boom` ? 9 : -this.knGain(e, u, 1),
          stop = this.knGain(e, u, 1);
        return adv >= stop ? 0 : 1;
      }
      if (r === `kn_runaway`) return 0;
      return 0;
    }
    knPlayPri(e, t, a) {
      if (!e.knOn?.()) return null;
      let acts = (a.fx?.play ?? []).map((x) => x[0]),
        mine = e.knSubs(t),
        opp = e.opponents(t).flatMap((q) => e.knSubs(q)),
        up = (k = 1) => mine.some((u) => this.knGain(e, u, k) > 0.05);
      if (a.type === `device` && a.field === `kin`) return t.field.some((u) => u.card === a.id) || e.fieldCap() - t.field.length - 1 < 2 ? 99 : 5;
      if (acts.includes(`kn_heat`) || acts.includes(`kn_chain`)) return up() ? 1.1 : 99;
      if (acts.includes(`kn_adv`)) return up() || up(2) ? 1.1 : 99;
      if (acts.includes(`kn_cool`) || acts.includes(`kn_stop`)) return mine.some((u) => !u.kn.stop && this.knGain(e, u, 1) < -0.05) ? 1.2 : 99;
      if (acts.includes(`kn_lock`) || acts.includes(`kn_heatx`)) return opp.length ? 2 : 99;
      if (acts.includes(`kn_det`)) return mine.some((u) => knSpec(u.card).k === `ex` && this.knVal(e, u, 99) > 1) ? 2 : 99;
      if (acts.includes(`kn_boost`)) return e.knProds(t).some((u) => u.born < e.s.round) ? 4 : 99;
      return null;
    }
    // 出す順番（小さいほど先。99 は出さない）
    ecPlayPri(e, t, a) {
      if (!e.ecOn?.()) return null;
      if (ecIsMetal(a.id)) {
        let o = e.ecPlayOpts(t, a.id, t.hand.indexOf(a.id));
        if (!o.length) return 99;
        let best = Math.max(...o.map((x) => (x.k === `one` ? 0.3 : this.ecBatScore(e, x.pow, (getCard(a.id).hp ?? 1) + (getCard(x.id).hp ?? 1)))));
        // 組む相手がいないときは、1枚だけで置いて次を待つ（実験台が混んでいれば待つ）
        return best >= 1 ? 0.6 : t.field.length < e.fieldCap() - 2 ? 1.6 : 99;
      }
      // 同じ器具で実験台をうめない
      if (a.type === `device` && a.field === `echem`) return t.field.some((u) => u.card === a.id) || e.fieldCap() - t.field.length - 1 < 2 ? 99 : 5;
      let acts = (a.fx?.play ?? []).map((x) => x[0]),
        mine = t.field.filter((u) => e.ecBat(u)),
        on = mine.filter((u) => u.ec.on),
        opp = e.opponents(t).flatMap((q) => q.field).filter((u) => e.ecBat(u));
      if (acts.includes(`ec_boost`)) return on.some((u) => e.power(u) === 2) ? 1.2 : 99;
      if (acts.includes(`ec_series`)) return on.length >= 2 && on.some((u) => e.power(u) < 3) ? 1.1 : 99;
      if (acts.includes(`ec_qcharge`) || acts.includes(`ec_refill`)) return mine.some((u) => e.ecNegLeft(u) <= 1 && !u.ec.on) ? 0.9 : 99;
      if (acts.includes(`ec_melt`) || acts.includes(`ec_cut`)) return opp.length ? 2 : 99;
      if (acts.includes(`ec_swap_pos`)) return mine.some((u) => t.hand.some((h) => ecIsMetal(h) && ecPair(u.card, h).aNeg && ecPair(u.card, h).pow > e.ecBase(u))) ? 1.3 : 99;
      return null;
    }
    // つなぐ・充電する・実験台の1枚どうしを組む（出す前と、出したあとに2回）
    async ecPhase(e, t) {
      if (!e.ecOn?.()) return;
      // 実験台の1枚の金属どうしで、力1以上になる組
      for (;;) {
        let ones = t.field.filter((u) => e.ecOne(u)),
          best = null;
        // 力1の組は、実験台がこみあっているときだけ組む。力2の組は、どちらかに力3以上で組める金属（山札・捨て札・手札）があれば待つ（lab-echem-fix2【5】）
        let full = t.field.length >= e.fieldCap() - 1,
          own = [...t.hand, ...t.deck, ...t.discard].filter(ecIsMetal),
          hope = (c) => own.some((x) => ecPair(c, x).pow >= 3),
          lo = (a, b) => (full ? 1 : hope(a.card) || hope(b.card) ? 3 : 2);
        for (let a of ones) for (let b of ones) a !== b && ecPair(a.card, b.card).pow >= lo(a, b) && (!best || ecPair(a.card, b.card).pow > best[2]) && (best = [a, b, ecPair(a.card, b.card).pow]);
        if (!best) break;
        await e.ecJoin(best[0].uid, best[1].uid);
      }
      // ポテンショスタット：そのターンに最初につないだ電池の力+（台数）。力が足りなくて計測できない電池を先につなぐ（lab-echem-fix2【5】）
      let pst = e.t.ecPst ? 0 : t.field.filter((x) => hasFlag(getCard(x.card), `ec_pstat`)).length,
        order = [...t.field];
      if (pst) {
        let k = order.findIndex((u) => e.ecBat(u) && !u.ec.on && !u.ec.chg && e.ecGray(u) < 3 && e.ecGray(u) + pst >= 3 && !e.ecConnectWhy(u));
        k > 0 && order.unshift(...order.splice(k, 1));
      }
      for (let u of order) {
        if (!t.field.includes(u) || !e.ecBat(u) || u.ec.on) continue;
        let g = e.ecGray(u) + (pst && !e.t.ecPst && !u.ec.chg ? pst : 0),
          left = e.ecNegLeft(u),
          canAtk = u.born < e.s.round && e.attackTargets({ ...u, ec: { ...u.ec, on: !0 } }).length > 0,
          worth = g >= 3 || (canAtk && g >= 1 && left >= 2) || (canAtk && g >= 2),
          // 充電は1つの電池に1回だけ（lab-echem-fix2【3】）：残り1の、力2以上の電池に使う。
          //   計測できる電池で、手札に負極の代わりの金属があれば、充電せずにつないで使いきる。鉛（+2）は使う
          spare = t.hand.some((h) => ecIsMetal(h) && ecPair(h, u.ec.pos).pow >= e.ecBase(u)),
          chg = !e.ecChargeWhy(u) && left <= 1 && e.ecBase(u) >= 2 && t.J >= e.ecChargeCost(u, 1) + 1 && (g < 3 || !spare || e.ecChargeGain(u) >= 2);
        if (!e.ecConnectWhy(u) && worth && !chg) {
          await e.ecConnect(u.uid);
          continue;
        }
        chg && (await e.ecCharge(u.uid));
      }
    }
    // 無機：出す順番（小さいほど先。99 は出さない）
    inPlayPri(e, t, a) {
      if (!e.inOn?.()) return null;
      if (a.fx?.ion) {
        let s = this.inBestIon(e, t.idx, a.fx.ion);
        return s === null || s < 0 ? 99 : 1 + Math.max(0, 4 - s) * 0.2;
      }
      let modes = (a.fx?.play ?? []).filter((x) => x[0] === `in_gas`).map((x) => x[1]);
      if (modes.length && a.type === `experiment`) {
        let opts = modes.flatMap((m) => e.inGasOpts(t, m));
        if (opts.some((o) => o.src === `own` || o.src === `none`)) return 2.2;
        // 材料のイオンが手札にあるなら、先にビーカーに入れる（それまでこの実験は出さない）
        let need = { zn: [`H`], cu: [`H`, `NO3`, `SO4`], el: [`H`, `Cl`] };
        if (modes.some((m) => (need[m] ?? []).some((k) => t.hand.some((c) => getCard(c).fx?.ion === k)))) return 99;
        return opts.some((o) => o.src === `opp`) ? 3.5 : 4.5;
      }
      if (a.fx?.need === `ppt`) return 1.5;
      if (a.type === `device` && a.field === `inorg`) return t.field.some((u) => u.card === a.id) || e.fieldCap() - t.field.length - 1 < 2 ? 99 : 5;
      return null;
    }
    // 無機：ろ過（2J。沈殿が2つ以上か、水溶液が作れなくなったビーカー）、集気びんの気体はすぐ放つ
    async inPhase(e, t) {
      if (!e.inOn?.()) return;
      for (let u of [...t.field]) u.inJar && t.field.includes(u) && (await e.inJarRelease(u.uid));
      for (let u of [...t.field]) t.field.includes(u) && u.bk && (u.bk.p.length >= 2 || (u.bk.p.length && !inIsSolCard(getCard(u.card)))) && t.J >= 2 && e.inCanFilter(u) && (await e.inFilter(u.uid));
    }
    // 糖質化学（lab-sugar2【6】）：切って分解してJにする。
    //   序盤（5周目まで）は全部切ってJに。そのあとは力3以上の糖を1〜3つ残して計測し、ほかを切る（液体クロマトグラフがあれば段階のちがう糖を3つ残す）。
    //   切って出たブドウ糖は、相手の物を壊せるなら攻撃に残し、そうでなければ分解する。after：攻撃のあと（残りを分解して次のターンのJに）
    // 計測・攻撃に残す糖（uid の集まり）。序盤（5周目まで）は残さない
    sgKeepSet(e, t) {
      let sp = (u) => e.sgSpec(u),
        keepN = e.s.round <= 5 ? 0 : t.field.some((u) => hasFlag(getCard(u.card), `sg_lc`)) ? 3 : 2,
        keep = new Set();
      if (keepN) {
        let lc = keepN === 3,
          seen = new Set();
        for (let u of t.field
          .filter((u) => sp(u) && sp(u).len >= 2 && e.power(u) >= 3)
          .sort((a, b) => e.power(b) - e.power(a) || e.hp(b) - e.hp(a))) {
          if (keep.size >= keepN) break;
          let st = sp(u).cel ? `c` : sp(u).len;
          (lc && seen.has(st)) || (keep.add(u.uid), seen.add(st));
        }
      }
      return keep;
    }
    // 酸による加水分解で切ってよい自分の糖：セルロース入り（自分では切れない）か、残さない糖。外したブドウ糖を置く空きがいる
    sgAcidTargets(e, t) {
      if (e.sgFree(t) <= 0) return [];
      let keep = this.sgKeepSet(e, t);
      return t.field.filter((u) => e.sgSpec(u) && e.sgSpec(u).len >= 2 && !u.sg?.lock && (e.sgSpec(u).cel || !keep.has(u.uid)));
    }
    // メイラード反応で止めると得な相手の糖：これから切ってJにする糖（全部分解したときのJが3以上。セルロース入りは除く）
    sgLockTargets(e, t) {
      return e
        .opponents(t)
        .flatMap((q) => q.field)
        .filter((u) => e.sgSpec(u) && !u.sg?.lock && !e.sgSpec(u).x.includes(`nored`) && !e.sgSpec(u).cel && e.sgSpec(u).len >= 2 && sgFullValue(e.sgSpec(u)).J >= 3);
    }
    // 糖質化学の実験カードを出す順番（99：今は出さない。null：ほかと同じ）。2026-12-26【7】
    sgPlayPri(e, t, a) {
      if (!e.sgOn?.() || a.type !== `experiment`) return null;
      let acts = (a.fx?.play ?? []).map((x) => x[0]);
      if (acts.includes(`sg_acid`)) return this.sgAcidTargets(e, t).length ? 5.5 : 99;
      if (acts.includes(`sg_maillard`)) return this.sgLockTargets(e, t).length ? 4 : 99;
      return null;
    }
    async sgPhase(e, t, after = !1) {
      if (!e.sgOn?.()) return;
      let sp = (u) => e.sgSpec(u),
        sugars = () => t.field.filter((u) => sp(u)),
        keep = this.sgKeepSet(e, t);
      // 切る（攻撃の前だけ）。小さい糖から（実験台がいっぱいになる前に、出たブドウ糖を分解できるように）
      if (!after)
        for (let n = 0; n < 30; n++) {
          let c = sugars()
            .filter((u) => sp(u).len >= 2 && !keep.has(u.uid) && !e.sgCutWhy(u))
            .sort((a, b) => sp(a).len - sp(b).len);
          if (!c.length) break;
          let u = c[0],
            o = sp(u).x?.includes(`dex`) && !e.sgCutWhy(u, `two`) ? `two` : void 0;
          await e.sgCut(u.uid, o);
          await this.sgDecPhase(e, t, after);
        }
      await this.sgDecPhase(e, t, after);
    }
    async sgDecPhase(e, t, after) {
      for (let n = 0; n < 10; n++) {
        let mono = t.field.filter((u) => e.sgMono(u) && !e.sgDecWhy(u)),
          // 攻撃の前：相手の物を壊せるブドウ糖・果糖は、攻撃に残す
          atk = (u) => !after && e.canAct(u) && e.attackTargets(u).some((v) => e.hp(v) - v.dmg <= e.power(u)),
          c = mono.filter((u) => !atk(u)).sort((a, b) => (a.card === `S79`) - (b.card === `S79`));
        if (!c.length) break;
        await e.sgDecompose(c[0].uid);
      }
    }
    async takeTurn(e) {
      let t = e.cur;
      if (
        ((this.gRef = e),
        await this.ecPhase(e, t),
        await this.sgPhase(e, t),
        await this.playPhase(e, t),
        e.canHasten?.() && (t.pend.some((e) => e.left === 1) || this.avail(t) >= 4))
      ) {
        let n = t.hand.length;
        (await e.hasten()) && t.hand.length > n && (await this.playPhase(e, t));
      }
      (await this.exciteForMeasure(e, t),
        await this.inPhase(e, t),
        await this.ecPhase(e, t),
        await this.sgPhase(e, t),
        await this.spendPhase(e, t),
        await this.attackPhase(e, t),
        await this.sgPhase(e, t, !0),
        await this.chargeForMeasure(e, t),
        await this.resForEnd(e, t),
        await this.emitPhase(e, t));
    }
    async exciteForMeasure(e, t) {
      if (e.s.params.qLevels)
        for (let n of [...t.field].filter((e) => e.lv !== void 0).sort((t, n) => e.power(n) - e.power(t))) {
          let r = getCard(n.card).fx.lvMax ?? 0,
            i = 3 - e.power(n);
          if (!(i <= 0 || (n.lv ?? 0) + i > r || i > e.exciteLeft(t) || t.J - i < 1))
            for (let t = 0; t < i; t++) await e.exciteJ(n.uid);
        }
    }
    async emitPhase(e, t) {
      if (e.s.params.qLevels)
        for (let n of [...t.field]) {
          if (!t.field.includes(n) || !e.canEmit(n)) continue;
          let r = n.lv ?? 0,
            i = getCard(n.card).fx.lvMax ?? 0,
            a = e.power(n);
          if (a >= 3) {
            hasFlag(getCard(n.card), `rydberg`) &&
              r >= 4 &&
              a - 4 < 3 &&
              e.lawKey() !== `selection` &&
              (await e.emit(n.uid, r));
            continue;
          }
          let o =
            r -
            +(e.s.params.qSpont !== !1 && !hasFlag(getCard(n.card), `metastable`) && !e.hasFlagP(t, `cooler`)) +
            Math.min(e.s.params.qExciteCap ?? 2, 2);
          (i >= 3 && o >= 3 && !hasFlag(getCard(n.card), `rydberg`)) ||
            (hasFlag(getCard(n.card), `rydberg`) && r < 4) ||
            (await e.emit(n.uid, e.lawKey() === `selection` ? 1 : r));
        }
    }
    resKeep = 2;
    async resForEnd(e, t) {
      if (!e.resBoost || e.resSpendLeft(t) <= 0) return;
      let n = () => e.resSpendLeft(t) - this.resKeep;
      if (e.s.params.resPowMeasure !== !1)
        for (let r of [...t.field].sort((t, n) => e.power(n) - e.power(t))) {
          let t = getCard(r.card);
          if (t.type !== `particle` || t.power === null) continue;
          let i = 3 - e.power(r);
          i > 0 && i <= Math.min(n(), e.resUnitLeft(r, `pow`)) && (await e.resBoost(r.uid, `pow`, i));
        }
      let r = Math.max(0, ...e.opponents(t).flatMap((t) => t.field.map((t) => e.maxAttackPower(t)))),
        i = t.field.filter((t) => e.hp(t) - t.dmg <= r).sort((t, n) => e.unitValue(n) - e.unitValue(t));
      for (let t of i) {
        let i = r - (e.hp(t) - t.dmg) + 1;
        i > 0 && i <= Math.min(n(), e.resUnitLeft(t, `hp`)) && (await e.resBoost(t.uid, `hp`, i));
      }
    }
    async chargeForMeasure(e, t) {
      if (e.chargeUnit)
        for (let n of [...t.field].sort((t, n) => e.power(n) - e.power(t))) {
          if (getCard(n.card).type !== `particle` || !getCard(n.card).fx.chargeAtk) continue;
          let t = 3 - e.power(n);
          t > 0 && t <= e.chargeBoostMax(n) && (await e.chargeUnit(n.uid, t));
        }
    }
    async playPhase(e, t) {
      let r = new Set();
      for (let i = 0; i < 40; i++) {
        let i = (i) => {
            let a = getCard(i);
            if (
              r.has(i) ||
              a.type === `entropy` ||
              a.type === `junk` ||
              a.type === `paper` ||
              (a.fx.play?.[0]?.[0] === `discard` && t.hand.length <= 1) ||
              e.usedOnceAlready(t, i) ||
              e.playBlock(t, i)
            )
              return 99;
            if (e.s.temp !== void 0 && !this.solidPlayable(e, t, a)) return 99;
            if (e.s.temp !== void 0 && a.fx.tadj) return t.field.length < e.fieldCap() ? 0.8 : 5;
            // 高分子：つなげる単量体は先に出す。鎖のカードは空きがあれば出す。高分子の実験は、使い道があるときだけ
            if (e.s.polySlot && a.fx?.poly && !a.polyIds) return e.polyLinkTargets(t, a.id).length ? 1.2 : t.field.length < e.fieldCap() ? 1.5 : 99;
            if (e.s.polySlot && a.polyIds) return t.field.length < e.fieldCap() ? 1.4 : 99;
            if (e.s.polySlot && a.type === `experiment` && a.field === `poly`) {
              let n = this.polyPlayPri(e, t, a);
              if (n !== null) return n;
            }
            if (this.isOrg(e) && a.type === `experiment` && a.field.split(`+`)[0] === `org`) {
              let n = this.orgPlayPri(e, t, a);
              if (n !== null) return n;
            }
            if (a.type === `law`) return e.s.lawOwner !== t.idx && this.cardValue(e, t, a) > 1.5 ? 0 : 99;
            {
              let n = this.inPlayPri(e, t, a);
              if (n !== null) return n;
            }
            {
              let n = this.ecPlayPri(e, t, a);
              if (n !== null) return n;
            }
            {
              let n = this.knPlayPri(e, t, a);
              if (n !== null) return n;
            }
            {
              let n = this.sgPlayPri(e, t, a);
              if (n !== null) return n;
            }
            if (this.ver === 2) {
              let r = [...(a.fx.play ?? [])].some((e) =>
                [`buff_one`, `buff_all`, `double_one`].includes(e[0]),
              );
              if ((a.fx.play ?? []).some((e) => e[0] === `draw`)) return 1;
              if (isUnitCard(a)) return t.field.length < e.fieldCap() ? 1.5 : 5;
              if (r) return 4.5;
            }
            if ((a.fx.play ?? []).some((e) => e[0] === `draw`)) return 1;
            if ((a.fx.play ?? []).some((e) => e[0] === `series_charge`))
              return t.hand.filter((e) => e === `N01`).length >= 2 ? 0.5 : 99;
            let o = t.field.some((e) => isDecayCard(getCard(e.card)));
            return ((a.fx.play ?? []).some((e) =>
              [`decay_now`, `hasten_decay`, `decay_all_own`].includes(String(e[0])),
            ) &&
              !o) ||
              ((a.fx.play ?? []).some((e) => e[0] === `transform`) &&
                !t.field.some((e) => getCard(e.card).base.includes(`H09`)))
              ? 99
              : a.type === `energy`
                ? isWaveCard(a) && a.fx.res
                  ? 3
                  : 2
                : a.id === `W17`
                  ? 2.5
                  : a.type === `experiment`
                    ? 4
                    : isUnitCard(a)
                      ? 5
                      : 6;
          },
          a = -1,
          o = 99;
        if (
          (t.hand.forEach((e, t) => {
            let n = i(e);
            n < o && ((o = n), (a = t));
          }),
          a < 0 || o >= 99)
        )
          return;
        let l = getCard(t.hand[a]);
        if (isUnitCard(l) && t.field.length >= e.fieldCap()) {
          let n = t.field.filter((t) => e.canScrap(t));
          if (!n.length) {
            r.add(l.id);
            continue;
          }
          let i = n.reduce((t, n) => (e.unitValue(n) < e.unitValue(t) ? n : t));
          if (e.unitValue(i) > this.cardValue(e, t, l)) {
            r.add(l.id);
            continue;
          }
          await e.scrapUnit(i.uid);
        }
        if ((await e.play(a), e.s.finished)) return;
      }
    }
    priceTerm(e, t) {
      if (t.from !== `black`) return 0.15 * t.price;
      let n = e.price(getCard(t.id));
      return 0.15 * n - (this.blackPenalty ?? 0.45) * (t.price - n);
    }
    blackPenalty;
    bestBuy(e, t) {
      if (this.blunder && Math.random() < this.blunder) {
        let n = e.buyOptions().filter((e) => e.price <= this.avail(t) && e.from !== `black`);
        return n.length && Math.random() < 0.6
          ? { opt: n[Math.floor(Math.random() * n.length)], score: 1 }
          : { opt: null, score: 0 };
      }
      let n = null,
        r = 0;
      for (let i of e.buyOptions()) {
        if (i.price > this.avail(t)) continue;
        let a = this.cardValue(e, t, getCard(i.id)),
          o = this.noise ?? (this.level === `easy` ? 0.4 : this.level === `normal` ? 0.3 : 0);
        if ((o > 0 && (a *= 1 - o + Math.random() * 2 * o), this.fav?.has(i.id) && (a += 1.1), a < 1))
          continue;
        let c = a + this.priceTerm(e, i);
        c > r && ((n = i), (r = c));
      }
      return { opt: n, score: r };
    }
    bestResearch(e, t) {
      if (
        this.level === `easy` ||
        this.avail(t) < e.minResearchCost() ||
        !e.researchAvailable() ||
        (this.blunder && Math.random() < this.blunder)
      )
        return { pair: null, score: 0 };
      let n = e.researchCandidates(t),
        r = n.filter((e, t) => n.findIndex((t) => t.id === e.id && t.zone === e.zone) === t),
        i = null,
        a = 0;
      for (let n = 0; n < r.length; n++)
        for (let c = 0; c < r.length; c++) {
          if (n === c) continue;
          let l = r[n],
            u = r[c];
          if (
            getCard(l.id).name === getCard(u.id).name ||
            getCard(l.id).type !== getCard(u.id).type ||
            e.researchCostFor(l.id, u.id) > this.avail(t)
          )
            continue;
          let d = t.discovered.length >= (e.s.params.discCap ?? 99),
            f = mergedIdOf(l.id, u.id),
            p = d && f.startsWith(`D`) ? `G:${l.id}+${u.id}` : f,
            m =
              this.cardValue(e, t, getCard(p), !1) -
              0.8 * (this.cardValue(e, t, getCard(l.id), !1) + this.cardValue(e, t, getCard(u.id), !1)),
            h =
              !d &&
              e.s.themes?.some(
                (e) => pairKey(e.a, e.b) === pairKey(l.id, u.id) && (!e.owners || e.owners.includes(t.idx)),
              ) &&
              (e.s.params.themeClaimMax ?? 1) > 1
                ? `${t.idx}:${pairKey(l.id, u.id)}`
                : pairKey(l.id, u.id);
          e.s.seen.includes(h) ||
            (m += this.actValue(e, [
              `dp`,
              !d && this.discFor(e, l.id, u.id) ? e.s.params.discoveryDp : e.s.params.researchDp,
            ]));
          let g = e.s.params.themeClaimMax ?? 1,
            _ = d
              ? void 0
              : e.s.themes?.find(
                  (e) =>
                    pairKey(e.a, e.b) === pairKey(l.id, u.id) &&
                    (!e.owners || e.owners.includes(t.idx)) &&
                    (g <= 1 ? e.by === null : !(e.all ?? []).includes(t.idx) && (e.all ?? []).length < g),
                );
          (_ &&
            (m += this.actValue(e, [`dp`, e.s.params.themeBonus ?? 3]) * (this.level === `hard` ? 1.2 : 0.8)),
            _ &&
              e.s.params.paperDisc &&
              this.discBonus &&
              t.discovered.length < 2 &&
              (m += this.actValue(e, [`dp`, this.discBonus * (1 - 0.5 * this.progress(e))])),
            (m *= this.w.research),
            m > a && ((i = [l, u]), (a = m)));
        }
      return { pair: i, score: a };
    }
    imagineState(e) {
      // 記録（log）は先読みに使わないので、写さない（長い試合で遅くなるため）
      let { log: i, ...a } = e.s,
        t = structuredClone(a);
      t.log = [];
      let n = (e) => {
          for (let t = e.length - 1; t > 0; t--) {
            let n = Math.floor(Math.random() * (t + 1));
            [e[t], e[n]] = [e[n], e[t]];
          }
        },
        r = e.cur.idx;
      for (let e of t.players) {
        if (e.idx === r) {
          n(e.deck);
          continue;
        }
        let t = [...e.hand, ...e.deck];
        (n(t), (e.hand = t.slice(0, e.hand.length)), (e.deck = t.slice(e.hand.length)));
      }
      return (
        n(t.mdeck),
        (t.rng = t.rng.map((e) => (e ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0 || 1)),
        t
      );
    }
    fromState(e) {
      let n = e.players.map(() => {
        let e = new t(`hard`, null, {}, 2);
        return ((e.rollouts = 0), (e.known = this.known), e);
      });
      return { g2: new Game(structuredClone(e), n), ais: n };
    }
    posW = 0.5;
    posValue(e, t) {
      let n = e.p(t),
        r = 0;
      for (let t of n.field) {
        let n = getCard(t.card),
          i = e.power(t);
        (n.type === `particle` &&
          (r +=
            (i >= 3 || t.ord ? 0.8 : 0.2) +
            (e.fieldRule() === `mech` && i >= 5 ? 0.6 : 0) +
            0.05 * Math.max(0, e.hp(t) - t.dmg)),
          n.fx.turn?.length && (r += 0.5),
          (n.fx.induce?.length || n.fx.chain?.length) && (r += 0.3),
          t.pole && e.attracted(t) && (r += 0.3),
          (t.ord || t.cond) && (r += 0.25 + 0.5 * +!!(t.ord ? n.fx.crit?.turn : n.fx.hot?.turn)));
      }
      r += 0.12 * (n.charge ?? 0) + 0.5 * (n.pend?.length ?? 0);
      let i = [...n.hand, ...n.deck, ...n.discard].filter((e) => e === `ENT` || getCard(e).type === `junk`).length;
      return r - 0.25 * i;
    }
    async rollout(e, t, n, r = !1, i = !1) {
      let a = e.cur.idx,
        o = 0;
      for (let e of t) {
        let { g2: t, ais: s } = this.fromState(e);
        try {
          await n(t);
          let e = s[a];
          t.s.finished ||
            (r || (await e.spendPhase(t, t.cur)), i || (await e.attackPhase(t, t.cur)), await t.endTurn());
          let o = t.s.round + this.horizon,
            c = 0;
          for (; !t.s.finished && t.s.round < o && c++ < 40;)
            (await s[t.cur.idx].takeTurn(t), await t.endTurn());
        } catch (e) {
          globalThis.__roErr?.push(e);
        }
        let c = t.p(a),
          l = Math.max(...t.s.players.filter((e) => e.idx !== a).map((e) => e.dp));
        if (this.evalModel) o += t.s.finished ? +(t.s.winner === a) : predictWinChance(this.evalModel, featureVector(t, a));
        else {
          let e = t.s.finished
            ? 0
            : this.posValue(t, a) -
              Math.max(...t.s.players.filter((e) => e.idx !== a).map((e) => this.posValue(t, e.idx)));
          o += c.dp - l + (t.s.finished ? (t.s.winner === a ? 6 : -6) : 0) + 0.15 * c.J + this.posW * e;
        }
      }
      return o / t.length;
    }
    async spendLookahead(e, t) {
      let n = [{ key: `stop`, run: async () => {} }],
        r = e
          .buyOptions()
          .filter((e) => e.price <= this.avail(t))
          .map((n) => ({ o: n, v: this.cardValue(e, t, getCard(n.id)) + this.priceTerm(e, n) }))
          .filter((e, t, n) => n.findIndex((t) => t.o.id === e.o.id) === t)
          .sort((e, t) => t.v - e.v)
          .slice(0, this.budgetMs || this.budgetN ? 5 : 3);
      for (let { o: e } of r)
        n.push({
          key: `b:${e.from}:${e.index}`,
          run: async (t) => {
            (await this.topUp(t, t.cur, e.price), await t.buy(e.from, e.index));
          },
        });
      let i = this.bestResearch(e, t);
      if (i.pair) {
        let [e, t] = i.pair;
        n.push({
          key: `r`,
          run: async (n) => {
            (await this.topUp(n, n.cur, n.researchCostFor(e.id, t.id)),
              await n.research({ zone: e.zone, index: e.index }, { zone: t.zone, index: t.index }));
          },
        });
      }
      let a = i.pair && this.researchBonus ? (this.researchBonus * i.score) / (this.evalModel ? 25 : 1) : 0;
      if (n.length === 1) return !1;
      let o = n[0],
        c = -1 / 0;
      if (this.budgetMs > 0 || this.budgetN > 0)
        o = await this.halving(
          e,
          n.map((e) => ({ ...e, noSpend: e.key === `stop`, noAttack: !1, bonus: e.key === `r` ? a : 0 })),
        );
      else {
        let t = Array.from({ length: this.rollouts }, () => this.imagineState(e));
        for (let r of n) {
          let n = (await this.rollout(e, t, r.run, r.key === `stop`)) + (r.key === `r` ? a : 0);
          n > c && ((c = n), (o = r));
        }
      }
      return o.key !== `stop` && (await o.run(e), !0);
    }
    async halving(e, t) {
      let n = Date.now(),
        r = 0,
        i = (e) => (this.budgetN > 0 ? r > this.budgetN * e : Date.now() - n > this.budgetMs * e),
        a = t.map((e) => ({ c: e, sum: 0, n: 0 })),
        o = [],
        s = Math.max(2, this.rollouts);
      for (; a.length > 1;) {
        let t = Array.from({ length: s }, () => this.imagineState(e));
        o.push(...t);
        for (let n of a)
          ((n.sum +=
            ((await this.rollout(e, t, n.c.run, n.c.noSpend, n.c.noAttack)) + (n.c.bonus ?? 0)) * t.length),
            (n.n += t.length),
            (r += t.length));
        if ((a.sort((e, t) => t.sum / t.n - e.sum / e.n), i(1))) break;
        if (a.length > 2) a = a.slice(0, Math.ceil(a.length / 2));
        else if (i(0.6)) break;
        s *= 2;
      }
      return ((this.lastUsed = r), a[0].c);
    }
    reserve = 0;
    avail(e) {
      return e.J - this.reserve + (this.gRef && this.gRef.cur === e ? this.gRef.chargeToJLeft(e) : 0);
    }
    gRef = null;
    async topUp(e, t, n) {
      let r = n - (t.J - this.reserve);
      r > 0 && e.chargeToJLeft(t) >= r && (await e.chargeToJ(r));
    }
    async maybeTrash(e, t) {
      if (!e.s.params.trashBuy || !this.useTrash || this.avail(t) < 2) return;
      let n = (n) => (n === `ENT` ? 1 / 0 : getCard(n).type === `junk` ? -3 : this.cardValue(e, t, getCard(n))),
        r = -1,
        i = 1 / 0;
      (t.hand.forEach((e, t) => {
        let a = n(e);
        a < i && ((i = a), (r = t));
      }),
        r >= 0 &&
          i < this.trashThr * (1 - this.progress(e)) &&
          (this.avail(t) >= this.trashMinJ || getCard(t.hand[r]).type === `junk`) &&
          (await e.trashFromHand(r)));
    }
    async chooseShield(e, t, n, r) {
      if (!this.useShield) return null;
      let i = e.p(t),
        a = Math.max(0, ...e.opponents(i).flatMap((t) => t.field.map((t) => e.power(t)))),
        o = null,
        c = 0;
      for (let t of i.field) {
        let n = getCard(t.card).type;
        if (n !== `particle` && !(n === `device` && e.s.params.shieldDevice)) continue;
        let r = e.hp(t) - t.dmg;
        if (r > a || r + 2 <= a) continue;
        let i = e.unitValue(t);
        i > c && ((c = i), (o = t));
      }
      return o && c >= this.shieldK * r ? { uid: o.uid, n } : null;
    }
    async spendPhase(e, t) {
      let n =
        t.J >= 2 &&
        t.field.some((e) => getCard(e.card).fx.flags?.includes(`fridge_end`)) &&
        (t.hand.includes(`ENT`) || t.discard.includes(`ENT`))
          ? 1
          : 0;
      this.reserve = n;
      try {
        await this.spendPhaseInner(e, t);
      } finally {
        this.reserve = 0;
      }
    }
    async spendPhaseInner(e, t) {
      if ((await this.maybeTrash(e, t), this.rollouts > 0)) {
        for (let n = 0; n < 8; n++) if (e.s.finished || !(await this.spendLookahead(e, t))) return;
      } else
        for (let n = 0; n < 8; n++) {
          let n = this.bestBuy(e, t),
            r = this.bestResearch(e, t),
            i = n.opt ? n.score * Math.min(1, e.s.params.researchCost / Math.max(1, n.opt.price)) : 0;
          if (r.pair && (!n.opt || r.score * (this.plan?.research ?? 1) > i))
            (await this.topUp(e, t, e.researchCostFor(r.pair[0].id, r.pair[1].id)),
              await e.research(r.pair[0], r.pair[1]));
          else {
            if (!n.opt || n.score < 0.5) {
              if (this.avail(t) >= 3 && e.refreshMarket()) continue;
              if (!n.opt) return;
            }
            (await this.topUp(e, t, n.opt.price), await e.buy(n.opt.from, n.opt.index));
          }
        }
    }
    async attackPhase(e, n) {
      if (
        this.attackSearch &&
        this.rollouts > 0 &&
        !e.s.finished &&
        n.field.some((t) => e.canAct(t) && e.attackTargets(t).length)
      ) {
        let r = this.w.aggro,
          i = (e) => ({
            key: `a${e}`,
            noSpend: !0,
            noAttack: !0,
            run: async (n) => {
              if (!e) return;
              let i = new t(`hard`, null, { ...this.w, aggro: r * e }, this.ver);
              ((i.rollouts = 0), (i.known = this.known), await i.attackPhase(n, n.cur));
            },
          }),
          a = await this.halving(e, [i(1), i(0), i(0.5), i(2.5)]),
          o = Number(a.key.slice(1));
        if (!o) return;
        ((this.attackSearch = !1), (this.w = { ...this.w, aggro: r * o }));
        try {
          await this.attackPhase(e, n);
        } finally {
          ((this.attackSearch = !0), (this.w = { ...this.w, aggro: r }));
        }
      } else
        for (let t = 0; t < 12; t++) {
          let t = n.field.filter((t) => e.canAct(t));
          if (!t.length) return;
          let r = !1;
          for (let i of t) {
            if (!n.field.includes(i) || !e.canAct(i)) continue;
            let t = e.attackTargets(i),
              a = e.maxAttackPower(i),
              o = null,
              s = -1;
            for (let n of t) {
              let t = e.unitValue(n) + (n.dmg + a >= e.hp(n) ? 5 : 0) + e.p(n.owner).dp * 0.05;
              t > s && ((o = n), (s = t));
            }
            this.choiceDepth > 0 &&
              t.length > 1 &&
              (o = await this.scoreChoices(e, n.idx, t, async (e, t) => {
                await e.attack(i.uid, t.uid);
              }));
            let c = a;
            if (o && e.resBoost) {
              let t = e.hp(o) - o.dmg - a,
                r = Math.min(e.resSpendLeft(n) - this.resKeep, e.resUnitLeft(i, `pow`));
              t > 0 && t <= r && e.unitValue(o) >= 2 && (await e.resBoost(i.uid, `pow`, t), (c = a + t));
            }
            let l = !!o && o.dmg + c >= e.hp(o),
              u = e.canMeasure(i);
            this.blunder && Math.random() < this.blunder
              ? e.t.acted.push(i.uid)
              : o && l && e.unitValue(o) >= 2.5 / this.w.aggro
                ? (await e.attack(i.uid, o.uid), (r = !0))
                : u
                  ? (await e.measure(i.uid), (r = !0))
                  : o && this.level !== `easy` && e.power(i) > 0
                    ? (await e.attack(i.uid, o.uid), (r = !0))
                    : e.t.acted.push(i.uid);
          }
          if (!r) return;
        }
    }
  },
  levelTable = FIELD_LEVELS,
  DEFAULT_LEVEL_KEEP = [1, 4, 7];
// 学習した重み（tools/sim/learn_apply.py が書く。2026-12-24 から）。ここにある分野は、学習した段階の重みをこれに替える（なければ足す）
// 学習した重みここから
var LEARNED_MODELS = {};
// 学習した重みここまで
function learnedTable(e) {
  let n = levelTable[e],
    L = LEARNED_MODELS[e];
  if (!L) return n;
  let x = n?.extra?.[0] ?? { rollouts: L.rollouts, horizon: L.horizon, budgetMs: 0, budgetN: 75, attackSearch: !0, name: `学習した研究者` },
    k = n?.keep?.length ? n.keep : DEFAULT_LEVEL_KEEP;
  return { ...n, keep: k.includes(11) ? k : [...k, 11], extra: [{ ...x, model: L.model, ...(L.budgetN ? { budgetN: L.budgetN } : {}) }] };
}
function levelsForField(e) {
  let t = BASE_LEVELS.slice(0, 10),
    n = e ? learnedTable(e) : void 0,
    r = [
      ...t,
      ...(n?.extra ?? []).map((e) => ({
        level: `hard`,
        noise: 0,
        rollouts: e.rollouts,
        horizon: e.horizon,
        blunder: 0,
        model: e.model,
        budgetMs: e.budgetMs,
        budgetN: e.budgetN,
        attackSearch: e.attackSearch,
        name: e.name,
      })),
    ];
  return (n?.keep?.length ? n.keep : DEFAULT_LEVEL_KEEP).map((e) => r[e - 1]).filter(Boolean);
}
function levelCount(e) {
  return Math.min(
    ...(e && e !== `random`
      ? [e]
      : FIELD_IDS
    ).map((e) => levelsForField(e).length),
  );
}
function createCpu(e, t = {}, n) {
  let r = n ? levelsForField(n) : GENERAL_LEVELS,
    i = r[Math.max(1, Math.min(r.length, Math.round(e))) - 1],
    a = new CpuPlayer(i.level, null, t);
  return (
    (a.noise = i.noise),
    (a.rollouts = i.rollouts),
    (a.horizon = i.horizon || 3),
    (a.blunder = i.blunder),
    (a.known = new Set()),
    i.model && (a.evalModel = i.model),
    (a.budgetMs = i.budgetMs ?? 0),
    (a.budgetN = trialCount(i)),
    (a.attackSearch = !!i.attackSearch),
    (a.choiceDepth = i.blunder > 0 ? 0 : i.rollouts > 0 || i.model ? 1 : 0),
    (a.researchBonus = i.rollouts > 0 ? 2 : 0),
    n && a.useFieldMul(FIELD_WIN_DATA[n]?.mul),
    a
  );
}
export {
  CpuPlayer,
  levelsForField,
  DIFFICULTY_TO_LEVEL,
  GENERAL_LEVELS,
  GENERAL_LEVEL_TITLES,
  createCpu,
  featureNames,
  featureVector,
  levelCount,
  levelTitles,
  predictWinChance,
};
