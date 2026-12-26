// 糖質化学（lab-sugar2。2026-12-26）の決まりの中心。ほかのファイルを読みこまない（view.js が読みこむときに使うため）。
// 糖は「粒」の集まり：ブドウ糖の粒 g・果糖の粒 f。長さ＝g＋f（1〜8）。力と耐久は長さで決まる（合成した物は、材料の耐久が大きければその数字）。
// 切ると、はしのブドウ糖が1粒外れて、1つ短い糖が残る（果糖は最後まで残り、ショ糖になってから外れる）。
// 名前・★・材料の効果は、最初に切ったときに無くなる。1ターンに切れる回数（k）だけは残る（アミロペクチン入り2、グリコーゲン入り3）。
// くわしくは lab-sugar2 の README と synth-override-20261226.md（合成と切り方は、この追加の指示が優先）。

// 長さ → 力・耐久（二糖2/3、三糖3/4、四糖4/6、五糖4/7、六糖4/8、七糖4/9、八糖4/10）
export const SG_POW = [0, 1, 2, 3, 4, 4, 4, 4, 4];
export const SG_HP = [0, 1, 3, 4, 6, 7, 8, 9, 10];
export const SG_MAX = 8;
// よく使うカード
export const SG_GLU = `S78`, // ブドウ糖（常設）
  SG_FRU = `S79`, // 果糖（常設）
  SG_MALT = `U01`, // 麦芽糖
  SG_SUC = `U02`, // ショ糖
  SG_TRI = `U05`, // マルトトリオース
  SG_CEL = `U11`, // セルロース
  SG_JUNK = `JU`; // 焦げ（いらないカード）
// 段階の名前（長さ）
export const SG_STAGE = [``, `単糖`, `二糖`, `三糖`, `四糖`, `五糖`, `六糖`, `七糖`, `八糖`];
const LINE = [``, `ブドウ糖`, `麦芽糖`, `マルトトリオース`, `マルトテトラオース`, `マルトペンタオース`, `マルトヘキサオース`, `マルトヘプタオース`];
const FRU = { 2: `ショ糖`, 3: `エルロース`, 4: `マルトシルスクロース`, 5: `マルトトリオシルスクロース` };

// カードの糖の中身。fx.sugar：{ g, f, k（1ターンに切れる回数）, br（枝つき）, sh（絵の形）, x（効果の印） }
//   x の印：amy（最初に切って出たブドウ糖は、そのターン攻撃できない）、iso（最初に切って出たブドウ糖は、次の自分のターンまで分解できない）、
//   dex（最初に切るとき、ブドウ糖を一度に2つ外してもよい）、cyc（相手のカードでは切られない。残せる手札+1）、treh（ほかの物質のダメージ−1、1ターン1回）、
//   nored（メイラード反応が効かない：ショ糖・トレハロース）、cel（セルロース：自分では切れない。セルラーゼか酸でブドウ糖2つ）
export function sgOfCard(c) {
  if (!c) return null;
  let s = c.fx?.sugar;
  if (s) return norm({ ...s, x: [...(s.x ?? [])] });
  if (typeof c.id === `string` && c.id.startsWith(`SG:`)) return sgParseForm(c.id);
  return null;
}
function norm(s) {
  let g = s.g ?? 0,
    f = s.f ?? 0,
    x = [...new Set(s.x ?? [])];
  return { g, f, len: s.cel ? 2 : g + f, k: s.k ?? 1, br: !!s.br, sh: s.sh ?? (s.br ? `b` : `l`), x, cel: !!s.cel || x.includes(`cel`), form: !!s.form, hp: s.hp, pow: s.pow };
}
// 合成した糖（材料2つ）。セルロース入りは長さを足さず、力と耐久は大きいほう。ほかは粒をつなぐ（最長は八糖）
export function sgMerge(a, b, ca, cb) {
  if (!a || !b) return null;
  let x = [...new Set([...a.x, ...b.x])];
  if (a.cel || b.cel) {
    let o = a.cel ? b : a;
    return { g: 2, f: 0, len: 2, k: 1, br: !1, sh: `c`, x: [...new Set([...x, `cel`])], cel: !0, form: !1, merged: !0, pow: Math.max(ca?.power ?? a.pow ?? 0, cb?.power ?? b.pow ?? 0), hp: Math.max(ca?.hp ?? 0, cb?.hp ?? 0), other: o };
  }
  let g = a.g + b.g,
    f = a.f + b.f,
    len = g + f;
  return {
    g,
    f,
    len,
    k: Math.max(a.k, b.k),
    br: a.br || b.br,
    // 絵の形：同じ長さなら値段の高いほう（材料の絵の形を引きつぐのは、枝・輪・つながり方の印だけ）
    sh: a.br || b.br ? `b` : f ? `l` : a.sh === `r` || b.sh === `r` ? `r` : `l`,
    x,
    cel: !1,
    form: !1,
    merged: !0,
    pow: SG_POW[Math.min(SG_MAX, len)],
    hp: Math.max(SG_HP[Math.min(SG_MAX, len)], ca?.hp ?? 0, cb?.hp ?? 0),
  };
}
// 切ったあとの形のカード（買えない形は SG:g.f.k.br）。買えるカードと同じ形なら、そのカード
export function sgFormId(g, f, k, br) {
  let len = g + f;
  if (len <= 0) return null;
  if (len === 1) return f ? SG_FRU : SG_GLU;
  if (len === 2) return f ? SG_SUC : SG_MALT;
  if (len === 3 && !f && !br) return SG_TRI;
  return `SG:${g}.${f}.${br ? k : 1}.${br ? 1 : 0}`;
}
export function sgParseForm(id) {
  let m = /^SG:(\d+)\.(\d+)\.(\d+)\.([01])$/.exec(id);
  if (!m) return null;
  let g = +m[1],
    f = +m[2],
    k = +m[3],
    br = m[4] === `1`;
  return { g, f, len: g + f, k, br, sh: br ? `b` : `l`, x: [], cel: !1, form: !0 };
}
// 形の名前（果糖入り → 果糖の名前、枝つき → 限界デキストリン、まっすぐ → マルト〜オース）
export function sgFormName(g, f, br) {
  let len = g + f;
  if (f) return FRU[len] ?? `果糖入りの${SG_STAGE[len]}`;
  if (br && len >= 3) return `限界デキストリン`;
  return LINE[len] ?? `${SG_STAGE[len]}`;
}
// 1回切る。opt：two（デキストリン入りの最初：ブドウ糖を2つ外す）・malt（糖鎖の解析★：麦芽糖を1つ外す）
// 返り値：{ rest:{g,f,k,br}, out:[外れたカード] }。切れないときは null
export function sgCutOnce(s, opt) {
  if (!s || s.cel || s.len < 2) return null;
  let { g, f, k, br } = s;
  // 果糖2つ（果糖＋ショ糖）だけは、果糖が1つ先に外れる
  if (f >= 2) return { rest: { g, f: f - 1, k, br }, out: [SG_FRU] };
  if (opt === `malt` && s.len >= 4 && g >= 2) return { rest: { g: g - 2, f, k, br }, out: [SG_MALT] };
  if (opt === `two` && s.len >= 3 && g >= 2) {
    // ブドウ糖を2つ外す（残りが1粒なら、それもブドウ糖のカードになる）
    return { rest: { g: g - 2, f, k, br }, out: [SG_GLU, SG_GLU] };
  }
  // ふつう：はしのブドウ糖が1つ外れる。ショ糖（ブドウ糖1＋果糖1）は、ブドウ糖と果糖になる
  return { rest: { g: g - 1, f, k, br }, out: [SG_GLU] };
}
// 最後まで全部切ったときの粒：ブドウ糖の数と果糖の数（セルロース入りはブドウ糖2）
export function sgGrains(s) {
  return s.cel ? { g: 2, f: 0 } : { g: s.g, f: s.f };
}
// 全部分解したときのJと引く枚数（★の分は入れない）。ブドウ糖+1J、果糖+1Jと1枚（2026-12-26 値段の見直し）
export function sgFullValue(s) {
  let r = sgGrains(s);
  return { J: r.g + r.f, draw: r.f };
}
// 「切ると」の欄：1回切ったときにできる物のリスト（[残る形のカード, 外れるカード...]）
export function sgCutView(s, opt) {
  let r = sgCutOnce(s, opt);
  if (!r) return null;
  return { rest: sgFormId(r.rest.g, r.rest.f, r.rest.k, r.rest.br), out: r.out };
}

// ---- 絵（lab-sugar2【3】：粒の数＝糖の数。六角形がブドウ糖、色のちがう五角形が果糖。次に切れる所に点線とはさみ、外れる粒はうすい色）----
// 形：l まっすぐ・b 枝つき（アミロペクチン）・g 枝の多い（グリコーゲン）・r 輪・i つながり方がちがう（イソマルトース）・t 向かい合わせ（トレハロース）・
//     c 1つおきに裏返し＋鍵（セルロース）。o：{ cut:false（はさみを出さない）, brown（メイラード：茶色＋鍵） }
const GC = { fill: `#fef3c7`, stroke: `#b45309` },
  FC = { fill: `#fbcfe8`, stroke: `#be185d` };
function poly(cx, cy, r, n, rot) {
  let p = [];
  for (let i = 0; i < n; i++) {
    let a = rot + (2 * Math.PI * i) / n;
    p.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return p.join(` `);
}
// 粒の並び：[{x,y,k:'g'|'f'}] と、つなぎ [[i,j]]、次に外れる粒の番号
function sgLayout(s) {
  let n = Math.max(1, Math.min(SG_MAX, s.len)),
    g = s.cel ? 2 : s.g,
    f = s.cel ? 0 : s.f,
    kinds = [...Array(f).fill(`f`), ...Array(g).fill(`g`)],
    sh = s.cel ? `c` : s.sh ?? `l`,
    P = [],
    B = [];
  // 果糖2つ（果糖＋ショ糖）は、果糖が1つ右のはしに来る（先に外れる）
  f >= 2 && ((kinds = [`f`, ...Array(g).fill(`g`), `f`]));
  if (sh === `r` && n >= 3) {
    let R = n <= 4 ? 30 : 38;
    for (let i = 0; i < n; i++) {
      let a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      P.push({ x: 100 + R * Math.cos(a), y: 66 + R * Math.sin(a), k: kinds[i] });
      B.push([i, (i + 1) % n]);
    }
    return { P, B, out: n - 1, R: n <= 4 ? 15 : 13 };
  }
  if ((sh === `b` || sh === `g`) && n >= 3) {
    // 枝つき：下の段がまっすぐの鎖、上の段が枝（グリコーゲンは枝が多い）
    let nb = sh === `g` ? Math.max(1, Math.floor(n / 2)) : Math.max(1, Math.floor(n / 3)),
      m = n - nb,
      d = Math.min(40, 168 / Math.max(m, 2)),
      x0 = 100 - (d * (m - 1)) / 2;
    for (let i = 0; i < m; i++) P.push({ x: x0 + d * i, y: 88, k: kinds[i] });
    for (let i = 0; i < m - 1; i++) B.push([i, i + 1]);
    for (let j = 0; j < nb; j++) {
      let at = Math.min(m - 1, Math.round(((j + 0.5) * m) / nb - 0.5));
      P.push({ x: P[at].x + d * 0.5, y: 46, k: kinds[m + j] ?? `g` });
      B.push([at, m + j]);
    }
    return { P, B, out: m - 1, R: Math.min(16, d * 0.46) };
  }
  let d = Math.min(42, 176 / n),
    x0 = 100 - (d * (n - 1)) / 2,
    zig = n >= 6 ? 9 : 0;
  for (let i = 0; i < n; i++) P.push({ x: x0 + d * i, y: 68 + (i % 2 ? zig : -zig) * (zig ? 1 : 0), k: kinds[i] });
  for (let i = 0; i < n - 1; i++) B.push([i, i + 1]);
  if (sh === `i` && n === 2) ((P[0].y = 52), (P[1].y = 86), (P[1].x -= 6));
  if (sh === `t` && n === 2) ((P[0].x += 4), (P[1].x -= 4));
  return { P, B, out: n - 1, R: Math.min(17, d * 0.44), flip: sh === `c` };
}
export function sgArtSVG(s, o = {}) {
  if (!s) return ``;
  let { P, B, out, R, flip } = sgLayout(s),
    n = P.length,
    canCut = o.cut !== !1 && !s.cel && n >= 2 && !o.brown,
    brown = !!o.brown,
    h = (p, i) => {
      let c = p.k === `f` ? FC : GC,
        fill = brown ? (p.k === `f` ? `#b45309` : `#a16207`) : c.fill,
        st = brown ? `#713f12` : c.stroke,
        fade = canCut && i === out ? ` opacity=".38"` : ``,
        shape = p.k === `f` ? `<polygon points="${poly(p.x, p.y, R * 1.02, 5, -Math.PI / 2)}" fill="${fill}" stroke="${st}" stroke-width="2.4"/>` : `<polygon points="${poly(p.x, p.y, R, 6, flip && i % 2 ? Math.PI / 6 + Math.PI : Math.PI / 6)}" fill="${fill}" stroke="${st}" stroke-width="2.4"/>`,
        // 粒の中の小さな印（ブドウ糖は O、果糖は少し小さい O。セルロースは1つおきに上下の向き）
        dot = `<circle cx="${p.x.toFixed(1)}" cy="${(p.y + (flip ? (i % 2 ? R * 0.35 : -R * 0.35) : 0)).toFixed(1)}" r="${(R * 0.22).toFixed(1)}" fill="${st}" opacity=".55"/>`;
      return `<g${fade}>${shape}${dot}</g>`;
    },
    bond = ([a, b]) => {
      let A = P[a],
        Bp = P[b],
        cut = canCut && (a === out || b === out) && (b === out ? a === out - 1 || P.length - 1 === b : !0);
      return `<line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${Bp.x.toFixed(1)}" y2="${Bp.y.toFixed(1)}" stroke="${brown ? `#713f12` : `#78716c`}" stroke-width="3.2"${cut ? ` stroke-dasharray="3 3"` : ``}/>`;
    };
  let cutB = canCut ? B.find(([a, b]) => b === out || a === out) : null,
    scis = ``;
  if (cutB) {
    let A = P[cutB[0]],
      Bp = P[cutB[1]],
      mx = (A.x + Bp.x) / 2,
      my = (A.y + Bp.y) / 2;
    scis = `<line x1="${mx.toFixed(1)}" y1="${(my - R - 6).toFixed(1)}" x2="${mx.toFixed(1)}" y2="${(my + R + 6).toFixed(1)}" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/><text x="${mx.toFixed(1)}" y="${(my - R - 9).toFixed(1)}" font-size="17" text-anchor="middle" fill="#dc2626">✂</text>`;
  }
  let lock = s.cel || brown ? `<g transform="translate(166 18)"><rect x="-10" y="-2" width="20" height="16" rx="3" fill="${brown ? `#78350f` : `#475569`}"/><path d="M-6 -2 V-7 A6 6 0 0 1 6 -7 V-2" fill="none" stroke="${brown ? `#78350f` : `#475569`}" stroke-width="3"/><circle cy="6" r="2.4" fill="#fff"/></g>` : ``;
  return `<ellipse cx="100" cy="126" rx="${Math.min(90, 26 + n * 10)}" ry="7" fill="#000" opacity="0.16"/>${brown ? `<rect x="0" y="0" width="200" height="140" fill="#92400e" opacity=".12"/>` : ``}${B.map(bond).join(``)}${P.map(h).join(``)}${scis}${lock}`;
}
