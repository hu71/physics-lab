// 分野の表（ここだけで決める）。分野を足すときは、この表に1行足す。
// id：保存データにも使う名前（変えない）／name：表示名／short：記録などに使う短い名前／icon・color：勝利画面などの印と色
// winTitle：その分野で勝ったときの称号／junk：いらないカード／starter：最初の手札に入るカード（starterByField）
// basics：常設の山にあるその分野のカード／black：闇市だけで売るカード／seatJ：2人対戦の、先手・後手のはじめのJ／inWinGuide：遊び方「分野ごとの勝ち筋」にのせるか
const ALL_FIELDS = [
  { id: `mech`, name: `力学`, short: `力学`, icon: `⚙`, color: `#c2412d`, winTitle: `力学の使い手`, junk: `JM`, starter: `M05`, basics: [`S01`, `S02`, `S16`, `S17`], black: `S41`, seatJ: [0, 1], inWinGuide: !0 },
  { id: `heat`, name: `熱`, short: `熱`, icon: `🔥`, color: `#d97314`, winTitle: `熱の使い手`, starter: `H05`, basics: [`S03`, `S18`, `S19`, `S32`], black: `S42`, seatJ: [0, 2], inWinGuide: !0 },
  { id: `elec`, name: `電気`, short: `電気`, icon: `⚡`, color: `#2f6fd0`, winTitle: `電気の使い手`, junk: `JE`, starter: `E46`, basics: [`S04`, `S05`, `S20`, `S21`], black: `S43`, seatJ: [0, 1], inWinGuide: !0 },
  { id: `mag`, name: `磁気`, short: `磁気`, icon: `🧲`, color: `#c0267a`, winTitle: `磁気の使い手`, starter: `E08`, basics: [`S06`, `S07`, `S22`, `S23`], black: `S44`, seatJ: [0, 4], inWinGuide: !0 },
  { id: `wave`, name: `波`, short: `波`, icon: `〰`, color: `#1f9a63`, winTitle: `波の使い手`, starter: `W05`, basics: [`S08`, `S09`, `S24`, `S25`], black: `S45`, seatJ: [0, 2], inWinGuide: !0 },
  { id: `atom`, name: `原子`, short: `原子`, icon: `⚛`, color: `#8a4fd0`, winTitle: `原子の使い手`, junk: `JA`, starter: `E05`, basics: [`S10`, `S11`, `S26`, `S27`], black: `S46`, seatJ: [0, 3], inWinGuide: !0 },
  { id: `rel`, name: `相対論・宇宙`, short: `相対論`, icon: `🌌`, color: `#4338ca`, winTitle: `宇宙の使い手`, junk: `JR`, starter: `R05`, basics: [`S12`, `S13`, `S28`, `S29`], black: `S47`, seatJ: [0, 2], inWinGuide: !0 },
  { id: `qnt`, name: `量子`, short: `量子`, icon: `ψ`, color: `#0f9488`, winTitle: `量子の使い手`, starter: `Q12`, basics: [`S14`, `S15`, `S30`, `S31`], black: `S48`, seatJ: [0, 1], inWinGuide: !0 },
  { id: `fluid`, name: `流体`, short: `流体`, icon: `💧`, color: `#0284c7`, winTitle: `流体の使い手`, junk: `JF`, starter: `F02`, basics: [`S33`, `S34`, `S35`, `S36`], black: `S49`, seatJ: [0, 1], inWinGuide: !1 },
  { id: `solid`, name: `物性`, short: `物性`, icon: `🧊`, color: `#6b7f12`, winTitle: `物性の使い手`, junk: `JC`, starter: `C01`, basics: [`S37`, `S38`, `S56`, `S57`], black: `S50`, seatJ: [0, 3], inWinGuide: !1, players: 2, discs: 24 },
  // 化学の分野。chem：化学の呼び名（物質・器具・合成・大合成）を使う。off：完成するまで選べない
  { id: `org`, name: `有機`, short: `有機`, icon: `⌬`, color: `#e11d48`, winTitle: `有機の使い手`, junk: `JO`, starter: `O01`, basics: [`S51`, `S52`, `S53`, `S54`], black: `S55`, seatJ: [0, 0], inWinGuide: !1, chem: !0 },
  { id: `poly`, name: `高分子`, short: `高分子`, icon: `⛓`, color: `#a16207`, winTitle: `高分子の使い手`, junk: `JP`, starter: `P01`, basics: [`S58`, `S59`, `S60`, `S61`], black: `S62`, seatJ: [0, 2], inWinGuide: !1, chem: !0 },
  { id: `inorg`, name: `無機`, short: `無機`, icon: `⚗`, color: `#64748b`, winTitle: `無機の使い手`, junk: `JI`, starter: `I01`, deck: [`I01`, `I07`], basics: [`S63`, `S64`, `S65`, `S66`], black: `S67`, seatJ: [0, 0], inWinGuide: !1, chem: !0, players: 2, discs: 16 },
  // 電気化学（lab-next/1-electrochem。2026-12-25 から作っている。できるまで off）
  { id: `echem`, name: `電気化学`, short: `電気化学`, icon: `🔋`, color: `#0e7490`, winTitle: `電気化学の使い手`, junk: `JV`, starter: `S68`, deck: [`S68`, `S69`], basics: [`S68`, `S69`, `S70`, `S71`], black: `S72`, seatJ: [0, 0], inWinGuide: !1, chem: !0 },
  { id: `kin`, name: `反応速度論`, short: `反応速度論`, icon: `⏱`, color: `#c2410c`, winTitle: `反応速度論の使い手`, junk: `JK`, starter: `S73`, deck: [`S73`, `S74`], basics: [`S73`, `S74`, `S75`, `S76`], black: `S77`, seatJ: [0, 0], inWinGuide: !1, chem: !0 },
  // 糖質化学（lab-sugar2。2026-12-26）：エネルギー源は電池だけ。糖を切って、分解してJにする。決まりの中心は sugar-core.js・sugar.js
  { id: `sugar`, name: `糖質化学`, short: `糖質化学`, icon: `⬡`, color: `#7c3aed`, winTitle: `糖質化学の使い手`, junk: `JU`, starter: `S78`, basics: [`S78`, `S79`, `S80`, `S81`], black: `S82`, seatJ: [0, 0], inWinGuide: !1, chem: !0 },
];
// off：お休み中の分野（作り直すまで遊べない）。印を外すと、対戦・図鑑・遊び方・実績などのすべてに戻る
// 試験の道具だけが使う：アドレスに ?allfields を付けると、お休みの分野も入れる（tools/sim・tools/test）
const DEV_ALL = typeof location < `u` && /[?&]allfields\b/.test(location.search ?? ``);
export const FIELDS = ALL_FIELDS.filter((f) => !f.off || DEV_ALL);
export const OFF_FIELD_IDS = ALL_FIELDS.filter((f) => f.off && !DEV_ALL).map((f) => f.id);
// 「分野の id → その項目」の表を作る（項目がない分野は入れない）
export const fieldTable = (key) =>
  Object.fromEntries(FIELDS.filter((f) => f[key] !== void 0).map((f) => [f.id, f[key]]));
export const FIELD_IDS = FIELDS.map((f) => f.id);
// 化学の分野（物質・器具・合成・大合成と呼ぶ）。お休み中でも含める（カードの呼び名に使う）
export const CHEM_FIELD_IDS = ALL_FIELDS.filter((f) => f.chem).map((f) => f.id);
// 化学の分野が選べるとき（有機の off を外したとき）だけ：ゲームの名前は「ラボ」、分野は「物理」「化学」のタブに分ける。
// お休み中は今までどおり（Physics Lab）。index.html・cards.html・manifest の名前は tools/organic_dist.py が dist の中だけで変える
export const CHEM_ON = FIELDS.some((f) => f.chem);
export const APP_NAME = CHEM_ON ? `ラボ` : `Physics Lab`;
export const APP_TAG = CHEM_ON ? `物理と化学の法則で競う、研究者たちのカードゲーム` : `物理の法則で競う、研究者たちのカードゲーム`;
// n人の対戦で出せる分野（players が決まっている分野は、その人数のときだけ）
export const fieldsForPlayers = (n, ids = FIELD_IDS) => ids.filter((id) => { const f = ALL_FIELDS.find((f) => f.id === id); return !f?.players || f.players === n; });
export const FIELD_NAMES = fieldTable(`name`);
export const FIELD_COUNT = FIELDS.length;
// 「9つ」「10」のように、数え方の言葉をつけた分野の数
export const FIELD_COUNT_WORD = FIELD_COUNT < 10 ? `${FIELD_COUNT}つ` : `${FIELD_COUNT}`;
export const DISCOVERIES_PER_FIELD = 12;
export const DISCOVERY_TOTAL = FIELDS.reduce((n, f) => n + (f.discs ?? DISCOVERIES_PER_FIELD), 0);
// 大発見の数が12でない分野（物性は2つの派で各12、全部で24）の説明。なければ空
export const DISCOVERY_NOTE = FIELDS.filter((f) => f.discs).map((f) => `${f.name}は2つの派で各${DISCOVERIES_PER_FIELD}種、全部で${f.discs}種`).join(`、`);
