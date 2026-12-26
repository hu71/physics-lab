// 糖質化学（lab-sugar2）の実験・器具・法則・常設・大合成の絵（200×140）。糖（物質）の絵は sugar-core.js の sgArtSVG。
// ほかの分野の絵と同じ描き方：黒い線（#1f2937）、平らな色、下に影。ブドウ糖は六角形、果糖は五角形。
const K = `#1f2937`;
const sh = (cx = 100, rx = 58) => `<ellipse cx="${cx}" cy="124" rx="${rx}" ry="8" fill="#000" opacity="0.18"/>`;
const pts = (cx, cy, r, n, rot) =>
  Array.from({ length: n }, (_, i) => {
    let a = rot + (i * 2 * Math.PI) / n;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(` `);
// ブドウ糖（六角形）・果糖（五角形）
const glu = (x, y, r = 11, o = {}) =>
  `<polygon points="${pts(x, y, r, 6, Math.PI / 6)}" fill="${o.fill ?? `#fef3c7`}" stroke="${o.st ?? `#b45309`}" stroke-width="${o.w ?? 2.4}"${o.op ? ` opacity="${o.op}"` : ``}/><circle cx="${x}" cy="${y}" r="${r * 0.22}" fill="none" stroke="${o.st ?? `#b45309`}" stroke-width="1.4"${o.op ? ` opacity="${o.op}"` : ``}/>`;
const fru = (x, y, r = 11, o = {}) =>
  `<polygon points="${pts(x, y, r * 1.02, 5, -Math.PI / 2)}" fill="${o.fill ?? `#fbcfe8`}" stroke="${o.st ?? `#be185d`}" stroke-width="${o.w ?? 2.4}"${o.op ? ` opacity="${o.op}"` : ``}/>`;
const bond = (x1, y1, x2, y2, c = `#92400e`) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
// 鎖（まっすぐ）：n 個のブドウ糖
const chain = (x, y, n, r = 10, gap = 24, o = {}) => {
  let s = ``;
  for (let i = 0; i < n - 1; i++) s += bond(x + i * gap + r, y, x + (i + 1) * gap - r, y);
  for (let i = 0; i < n; i++) s += glu(x + i * gap, y, r, o);
  return s;
};
// 三角フラスコ（液の色）
const flask = (x, y, liq, s = 1) => {
  let w = 34 * s,
    h = 56 * s,
    n = 9 * s;
  return `<path d="M${x - n} ${y - h} V${y - h * 0.55} L${x - w} ${y - 4} Q${x - w} ${y} ${x - w + 5} ${y} H${x + w - 5} Q${x + w} ${y} ${x + w} ${y - 4} L${x + n} ${y - h * 0.55} V${y - h}" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - w * 0.72} ${y - h * 0.3} H${x + w * 0.72} L${x + w - 3} ${y - 3} H${x - w + 3} Z" fill="${liq}" opacity="0.9"/><rect x="${x - n - 3}" y="${y - h - 6}" width="${2 * n + 6}" height="7" rx="2" fill="#fff" stroke="${K}" stroke-width="2.5"/>`;
};
// ビーカー
const beaker = (x, y, w, h, liq, lv = 0.55) =>
  `<path d="M${x - w / 2} ${y - h} V${y - 4} Q${x - w / 2} ${y} ${x - w / 2 + 4} ${y} H${x + w / 2 - 4} Q${x + w / 2} ${y} ${x + w / 2} ${y - 4} V${y - h}" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - w / 2 + 2} ${y - h * lv} H${x + w / 2 - 2} V${y - 3} H${x - w / 2 + 2} Z" fill="${liq}" opacity="0.85"/><path d="M${x - w / 2 - 4} ${y - h} H${x - w / 2 + 6}" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
// 試験管
const tube = (x, y, h, liq, lv = 0.5, rot = 0) =>
  `<g transform="rotate(${rot} ${x} ${y})"><path d="M${x - 8} ${y - h} V${y - 8} A8 8 0 0 0 ${x + 8} ${y - 8} V${y - h}" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M${x - 6} ${y - h * lv} H${x + 6} V${y - 8} A6 6 0 0 1 ${x - 6} ${y - 8} Z" fill="${liq}"/><path d="M${x - 11} ${y - h} H${x + 11}" stroke="${K}" stroke-width="3" stroke-linecap="round"/></g>`;
const bub = (x, y, r = 3, c = `#fff`) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${K}" stroke-width="1.4" opacity="0.9"/>`;
const arrow = (x1, y1, x2, y2, c = K) => {
  let a = Math.atan2(y2 - y1, x2 - x1),
    h = 8;
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/><path d="M${x2} ${y2} L${(x2 - h * Math.cos(a - 0.5)).toFixed(1)} ${(y2 - h * Math.sin(a - 0.5)).toFixed(1)} M${x2} ${y2} L${(x2 - h * Math.cos(a + 0.5)).toFixed(1)} ${(y2 - h * Math.sin(a + 0.5)).toFixed(1)}" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`;
};
const spark = (x, y, r = 7, c = `#fde047`) =>
  `<path d="M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28} Z" fill="${c}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/>`;
const scissors = (x, y, s = 1, c = `#dc2626`) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-7" cy="9" r="5" fill="none" stroke="${c}" stroke-width="2.6"/><circle cx="7" cy="9" r="5" fill="none" stroke="${c}" stroke-width="2.6"/><path d="M-4 5 L7 -12 M4 5 L-7 -12" stroke="${c}" stroke-width="2.8" stroke-linecap="round"/></g>`;
const lock = (x, y, s = 1, c = `#78350f`) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -2 V-9 A8 8 0 0 1 8 -9 V-2" fill="none" stroke="${K}" stroke-width="3.2"/><rect x="-12" y="-3" width="24" height="18" rx="3" fill="${c}" stroke="${K}" stroke-width="2.6"/><circle cx="0" cy="5" r="2.6" fill="#fde68a"/></g>`;
const gear = (x, y, r, c = `#94a3b8`) => {
  let p = ``;
  for (let i = 0; i < 16; i++) {
    let a = (i * Math.PI) / 8,
      rr = i % 2 ? r : r * 1.22;
    p += `${i ? `L` : `M`}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)} `;
  }
  return `<path d="${p}Z" fill="${c}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="${r * 0.38}" fill="#fff" stroke="${K}" stroke-width="2.2"/>`;
};
const leaf = (x, y, s = 1, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0 Q18 -22 40 -6 Q20 14 0 0 Z" fill="#4ade80" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M3 -1 Q20 -6 36 -6" stroke="#15803d" stroke-width="1.8" fill="none"/></g>`;
const sun = (x, y, r = 13) => {
  let s = ``;
  for (let i = 0; i < 8; i++) {
    let a = (i * Math.PI) / 4;
    s += `<path d="M${(x + (r + 4) * Math.cos(a)).toFixed(1)} ${(y + (r + 4) * Math.sin(a)).toFixed(1)} L${(x + (r + 10) * Math.cos(a)).toFixed(1)} ${(y + (r + 10) * Math.sin(a)).toFixed(1)}" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>`;
  }
  return s + `<circle cx="${x}" cy="${y}" r="${r}" fill="#fde047" stroke="${K}" stroke-width="2.4"/>`;
};
const box = (x, y, w, h, c = `#e2e8f0`, rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${K}" stroke-width="3"/>`;
const txt = (x, y, t, sz = 14, c = K, w = 700) => `<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${c}" text-anchor="middle" font-family="sans-serif">${t}</text>`;
const flame = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q-12 -10 -4 -24 Q-2 -14 4 -18 Q2 -30 10 -36 Q8 -22 14 -14 Q18 -6 10 0 Z" fill="#f97316" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><path d="M3 -2 Q-3 -8 2 -15 Q4 -9 8 -10 Q10 -4 7 -2 Z" fill="#fde047"/></g>`;
const enzyme = (x, y, s = 1, c = `#38bdf8`) =>
  // 酵素（パックマンのような、くぼみのある形）
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M18 -10 A22 22 0 1 0 18 10 L4 6 L8 0 L4 -6 Z" fill="${c}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="-6" cy="-9" r="2.6" fill="${K}"/></g>`;

export const SUGAR_ART = {
  // ---- 実験 ----
  // 抽出：ビートの切れはしとお湯から、糖が出てくる
  U12:
    sh() +
    beaker(84, 118, 70, 70, `#fde68a`, 0.6) +
    `<path d="M66 92 Q76 76 92 84 Q104 92 96 104 Q84 112 72 106 Q60 100 66 92 Z" fill="#c026d3" stroke="${K}" stroke-width="2.4"/><path d="M96 84 Q104 70 112 68" stroke="#15803d" stroke-width="3" fill="none"/>` +
    glu(130, 56, 9) +
    glu(148, 40, 8) +
    fru(126, 32, 8) +
    arrow(108, 74, 122, 62, `#b45309`),
  // 結晶化：きらきらした結晶が、皿の上に
  U13:
    sh() +
    `<path d="M40 110 Q100 128 160 110 L152 100 H48 Z" fill="#e0f2fe" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>` +
    [
      [74, 98, 14],
      [100, 94, 20],
      [128, 98, 15],
    ]
      .map(([x, y, s]) => `<path d="M${x} ${y} L${x - s * 0.6} ${y - s} L${x} ${y - s * 2.1} L${x + s * 0.6} ${y - s} Z" fill="#f8fafc" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${x} ${y} L${x} ${y - s * 2.1}" stroke="#94a3b8" stroke-width="1.4"/>`)
      .join(``) +
    spark(150, 44, 7) +
    spark(52, 52, 5),
  // 凍結乾燥：雪の結晶と、乾いた粉のびん
  U14:
    sh() +
    `<rect x="62" y="48" width="56" height="70" rx="8" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="58" y="38" width="64" height="14" rx="4" fill="#93c5fd" stroke="${K}" stroke-width="2.6"/><path d="M65 92 H115 V112 Q115 115 112 115 H68 Q65 115 65 112 Z" fill="#fef9c3"/>` +
    `<g stroke="#0ea5e9" stroke-width="3" stroke-linecap="round"><path d="M150 32 V72 M133 42 L167 62 M133 62 L167 42"/><path d="M150 32 l-5 5 M150 32 l5 5 M150 72 l-5 -5 M150 72 l5 -5"/></g>`,
  // ヨウ素デンプン反応：らせんのデンプンにヨウ素が入って、青むらさき
  U15:
    sh() +
    tube(70, 118, 84, `#3730a3`, 0.62) +
    `<path d="M112 98 q10 -8 20 0 t20 0 t20 0" fill="none" stroke="#b45309" stroke-width="4"/><path d="M112 82 q10 -8 20 0 t20 0 t20 0" fill="none" stroke="#b45309" stroke-width="4"/><path d="M112 66 q10 -8 20 0 t20 0 t20 0" fill="none" stroke="#b45309" stroke-width="4"/>` +
    [124, 144, 164].map((x, i) => `<circle cx="${x}" cy="${74 + (i % 2) * 16}" r="5" fill="#4338ca" stroke="${K}" stroke-width="1.6"/>`).join(``) +
    txt(142, 44, `I₂`, 16, `#4338ca`),
  // アルコール発酵：フラスコで泡が出る。酵母のつぶ
  U16:
    sh() +
    flask(86, 118, `#fde68a`) +
    [bub(80, 82, 3.5), bub(92, 74, 3), bub(86, 64, 2.6), bub(84, 50, 2.2)].join(``) +
    `<ellipse cx="138" cy="70" rx="14" ry="11" fill="#fef3c7" stroke="${K}" stroke-width="2.6"/><ellipse cx="156" cy="62" rx="8" ry="6.5" fill="#fef3c7" stroke="${K}" stroke-width="2.4"/>` +
    txt(146, 104, `CO₂`, 13, `#475569`),
  // 糖転移：ブドウ糖が1つ、鎖の先へつながる
  U17: sh() + chain(54, 76, 3, 11, 26) + glu(150, 52, 11) + `<path d="M140 60 Q124 68 118 74" stroke="#7c3aed" stroke-width="3" fill="none" stroke-dasharray="4 4"/>` + arrow(146, 66, 124, 76, `#7c3aed`),
  // 銀鏡反応：試験管の内側が鏡のように光る
  U18:
    sh() +
    tube(78, 118, 88, `#cbd5e1`, 0.8, -12) +
    `<path d="M68 40 L66 108" stroke="#f8fafc" stroke-width="3" opacity="0.9" transform="rotate(-12 78 118)"/>` +
    spark(116, 48, 9, `#e5e7eb`) +
    spark(136, 72, 6, `#e5e7eb`) +
    txt(146, 110, `Ag`, 18, `#64748b`),
  // 呼吸：細胞の中のミトコンドリア。ブドウ糖がエネルギーに
  U19:
    sh() +
    `<ellipse cx="96" cy="78" rx="56" ry="32" fill="#fecaca" stroke="${K}" stroke-width="3"/><path d="M52 78 q8 -18 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#b91c1c" stroke-width="3"/>` +
    glu(40, 40, 10) +
    arrow(52, 46, 66, 56, `#b45309`) +
    `<path d="M150 46 L140 66 H152 L142 88" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`,
  // 酵素の阻害：酵素のくぼみに、ちがう物がはまってふさぐ
  U20: sh() + enzyme(86, 74, 1.9) + `<rect x="112" y="64" width="18" height="18" rx="3" fill="#f87171" stroke="${K}" stroke-width="2.4"/>` + glu(160, 50, 10) + `<path d="M150 64 L170 84 M170 64 L150 84" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>`,
  // カラメル化：なべで砂糖がこげ茶色に
  U21:
    sh() +
    flame(80, 122, 0.9) +
    flame(104, 122, 1.1) +
    flame(126, 122, 0.9) +
    `<path d="M50 70 H150 L144 96 Q100 106 56 96 Z" fill="#6b7280" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M58 76 H142 L138 90 Q100 98 62 90 Z" fill="#92400e"/><path d="M150 72 H178" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M80 60 q-6 -10 0 -18 M100 58 q-6 -10 0 -18 M120 60 q-6 -10 0 -18" stroke="#9ca3af" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  // アミラーゼ：酵素が鎖をはさみのように切る
  U22: sh() + chain(42, 84, 4, 10, 24, {}) + enzyme(146, 76, 1.5, `#38bdf8`) + scissors(102, 58, 1.1) + glu(118, 84, 10, { op: 0.4 }),
  // セルラーゼ：かたいセルロース（上下が交互）をほどく
  U23:
    sh() +
    [0, 1, 2, 3].map((i) => glu(44 + i * 24, 70 + (i % 2 ? -6 : 6), 10)).join(``) +
    `<path d="M54 70 L58 66 M78 64 L82 70 M102 70 L106 66" stroke="#92400e" stroke-width="3"/>` +
    enzyme(152, 70, 1.4, `#34d399`) +
    leaf(30, 112, 0.7, -20),
  // 酸による加水分解：酸のしずくで、鎖がばらばらに
  U24:
    sh() +
    `<path d="M100 14 Q112 32 112 40 A12 12 0 0 1 88 40 Q88 32 100 14 Z" fill="#a3e635" stroke="${K}" stroke-width="2.6"/>` +
    txt(100, 44, `H⁺`, 11, K) +
    glu(56, 86, 10) +
    glu(82, 96, 10) +
    glu(108, 86, 10) +
    glu(134, 98, 10) +
    glu(152, 76, 10) +
    `<path d="M66 80 l6 -6 M96 90 l6 -6 M120 90 l6 -6" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>`,
  // メイラード反応：パンの茶色いこげ目と、かぎ
  U25:
    sh() +
    `<path d="M44 96 Q40 62 76 58 Q100 44 124 58 Q160 62 156 96 Q154 110 140 110 H60 Q46 110 44 96 Z" fill="#d97706" stroke="${K}" stroke-width="3"/><path d="M56 96 Q56 72 80 70 Q100 60 120 70 Q144 72 144 96 Z" fill="#fde68a"/>` +
    `<path d="M70 88 q8 -6 14 0 M100 82 q8 -6 14 0" stroke="#92400e" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    lock(160, 44, 1.1),
  // ---- 器具 ----
  // 遠心分離機：回る台と、試験管
  U26:
    sh() +
    box(46, 78, 108, 40, `#cbd5e1`, 10) +
    `<ellipse cx="100" cy="74" rx="46" ry="14" fill="#e2e8f0" stroke="${K}" stroke-width="3"/>` +
    [-1, 1].map((d) => tube(100 + d * 26, 74, 30, `#fde68a`, 0.5, d * 40)).join(``) +
    `<path d="M48 44 A56 30 0 0 1 152 44" fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="5 5"/>` +
    arrow(140, 36, 152, 44, `#7c3aed`) +
    `<circle cx="134" cy="98" r="5" fill="#22c55e" stroke="${K}" stroke-width="2"/>`,
  // 固定化酵素カラム：酵素のつぶが詰まった筒を、糖の液が流れる
  U27:
    sh() +
    `<rect x="84" y="18" width="32" height="88" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/>` +
    [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${92 + (i % 2) * 16}" cy="${34 + i * 12}" r="5.5" fill="#38bdf8" stroke="${K}" stroke-width="1.6"/>`).join(``) +
    `<path d="M100 106 V116" stroke="${K}" stroke-width="3"/><path d="M100 116 q-3 5 0 7 q3 -2 0 -7" fill="#fde68a" stroke="${K}" stroke-width="1.4"/>` +
    chain(132, 44, 2, 8, 20) +
    arrow(134, 62, 134, 90, `#b45309`) +
    glu(150, 102, 8) +
    glu(132, 106, 8),
  // 発酵槽：大きなタンクと、泡と、メーター
  U28:
    sh() +
    `<path d="M56 30 Q56 20 66 20 H134 Q144 20 144 30 V108 Q144 118 134 118 H66 Q56 118 56 108 Z" fill="#e2e8f0" stroke="${K}" stroke-width="3"/><rect x="64" y="52" width="72" height="58" rx="6" fill="#fde68a" opacity="0.9"/>` +
    [bub(80, 96, 4), bub(96, 84, 3.4), bub(112, 98, 4), bub(122, 76, 3), bub(88, 66, 2.6)].join(``) +
    `<circle cx="160" cy="44" r="14" fill="#fff" stroke="${K}" stroke-width="2.6"/><path d="M160 44 L168 36" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/><path d="M144 44 H146" stroke="${K}" stroke-width="3"/>`,
  // 旋光計：光が糖の液を通ると、向きが回る
  U29:
    sh() +
    box(38, 66, 124, 26, `#cbd5e1`, 8) +
    `<rect x="78" y="62" width="44" height="34" rx="4" fill="#fef3c7" stroke="${K}" stroke-width="2.6"/>` +
    `<path d="M20 79 H40" stroke="#facc15" stroke-width="4" stroke-linecap="round"/><path d="M28 64 V94" stroke="#facc15" stroke-width="3"/>` +
    `<path d="M164 79 H184" stroke="#facc15" stroke-width="4" stroke-linecap="round"/><path d="M164 92 L184 66" stroke="#facc15" stroke-width="3"/>` +
    `<path d="M152 40 A20 20 0 0 1 176 52" fill="none" stroke="#7c3aed" stroke-width="2.6"/>` +
    arrow(170, 46, 176, 52, `#7c3aed`) +
    glu(100, 79, 8),
  // 冷暗室：とびらと、温度計の低い目もり
  U30:
    sh() +
    `<rect x="52" y="18" width="80" height="102" rx="6" fill="#1e3a8a" stroke="${K}" stroke-width="3"/><rect x="60" y="26" width="64" height="86" rx="4" fill="#1e40af"/><path d="M114 64 V78" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>` +
    `<g stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round"><path d="M88 44 V64 M79 49 L97 59 M79 59 L97 49"/></g>` +
    `<rect x="148" y="30" width="12" height="70" rx="6" fill="#fff" stroke="${K}" stroke-width="2.6"/><circle cx="154" cy="104" r="9" fill="#38bdf8" stroke="${K}" stroke-width="2.6"/><rect x="151" y="78" width="6" height="22" fill="#38bdf8"/>`,
  // ミキサー：刃が回って、細かくする
  U31:
    sh() +
    `<path d="M66 26 H134 L124 92 H76 Z" fill="#f1f5f9" stroke="${K}" stroke-width="3" stroke-linejoin="round" opacity="0.95"/><path d="M70 52 H130 L124 92 H76 Z" fill="#fde68a" opacity="0.85"/>` +
    `<path d="M86 80 L114 72 M86 72 L114 80" stroke="#64748b" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="76" r="4" fill="${K}"/>` +
    box(62, 92, 76, 26, `#7c3aed`, 6) +
    `<circle cx="100" cy="105" r="6" fill="#fff" stroke="${K}" stroke-width="2"/>` +
    glu(88, 60, 6) +
    glu(112, 58, 6) +
    `<rect x="62" y="18" width="76" height="10" rx="4" fill="#94a3b8" stroke="${K}" stroke-width="2.6"/>`,
  // 糖鎖合成機：機械が鎖を1つずつのばす
  U32:
    sh() +
    box(28, 62, 70, 54, `#94a3b8`, 8) +
    gear(52, 88, 13, `#e2e8f0`) +
    `<rect x="72" y="74" width="16" height="10" rx="2" fill="#22c55e" stroke="${K}" stroke-width="2"/>` +
    `<path d="M98 80 H110" stroke="${K}" stroke-width="3"/>` +
    chain(122, 80, 3, 9, 22) +
    glu(70, 40, 9) +
    arrow(70, 50, 70, 62, `#b45309`),
  // 植物工場：ライトの下で、葉が育つ
  U33:
    sh() +
    `<rect x="36" y="20" width="128" height="10" rx="4" fill="#e9d5ff" stroke="${K}" stroke-width="2.6"/>` +
    [60, 100, 140].map((x) => `<path d="M${x - 10} 32 L${x - 18} 52 M${x + 10} 32 L${x + 18} 52" stroke="#d8b4fe" stroke-width="3" opacity="0.8"/>`).join(``) +
    box(40, 98, 120, 20, `#a16207`, 4) +
    [60, 100, 140].map((x) => `<path d="M${x} 98 V78" stroke="#15803d" stroke-width="3"/>` + leaf(x, 80, 0.55, -150) + leaf(x, 82, 0.55, -30)).join(``) +
    glu(170, 64, 8),
  // 液体クロマトグラフ：筒と、山がいくつか並ぶ記録
  U34:
    sh() +
    `<rect x="30" y="22" width="18" height="84" rx="5" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="33" y="40" width="12" height="20" fill="#fde68a"/><rect x="33" y="64" width="12" height="16" fill="#fbcfe8"/><rect x="33" y="84" width="12" height="16" fill="#c4b5fd"/>` +
    box(66, 32, 112, 76, `#f8fafc`, 6) +
    `<path d="M72 98 H94 Q100 98 102 58 Q104 98 112 98 H124 Q128 98 130 72 Q132 98 138 98 H148 Q152 98 154 82 Q156 98 162 98 H172" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linejoin="round"/>`,
  // ---- 法則 ----
  // 光合成：太陽と葉、ブドウ糖ができる
  UL1: sh() + sun(52, 42, 14) + `<path d="M104 118 V74" stroke="#15803d" stroke-width="4"/>` + leaf(104, 92, 1.1, -150) + leaf(104, 80, 1.1, -30) + arrow(132, 62, 152, 50, `#b45309`) + glu(166, 40, 11),
  // 浸透圧：半透膜をはさんで、水が濃いほうへ
  UL2:
    sh() +
    `<path d="M40 30 V112 H160 V30" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M42 64 H98 V110 H42 Z" fill="#bae6fd"/><path d="M102 50 H158 V110 H102 Z" fill="#bae6fd"/><path d="M100 30 V112" stroke="#7c3aed" stroke-width="3" stroke-dasharray="5 4"/>` +
    glu(118, 74, 7) +
    glu(140, 90, 7) +
    glu(128, 100, 7) +
    glu(62, 92, 7) +
    arrow(72, 76, 112, 60, `#0284c7`),
  // フィードバック阻害：できた物が、もとの酵素を止める（もどる矢印）
  UL3:
    sh() +
    enzyme(56, 84, 1.3) +
    arrow(84, 84, 120, 84) +
    glu(140, 84, 11) +
    glu(164, 84, 11) +
    `<path d="M152 66 Q120 26 70 56" fill="none" stroke="#dc2626" stroke-width="3.2"/><path d="M70 50 V64" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>`,
  // パスツール効果：空気（O₂）があると、発酵より呼吸
  UL4:
    sh() +
    flask(70, 118, `#fde68a`, 0.9) +
    `<ellipse cx="70" cy="96" rx="7" ry="5.5" fill="#fef3c7" stroke="${K}" stroke-width="2"/>` +
    txt(70, 32, `O₂`, 16, `#0284c7`) +
    arrow(70, 38, 70, 52, `#0284c7`) +
    `<path d="M138 46 L128 68 H142 L132 92" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>` +
    txt(150, 112, `ATP`, 14, `#b45309`),
  // デンプンの老化：時計と、かたまったデンプン
  UL5:
    sh() +
    `<circle cx="62" cy="58" r="30" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M62 58 V38 M62 58 L76 66" stroke="${K}" stroke-width="3" stroke-linecap="round"/>` +
    `<rect x="108" y="64" width="64" height="48" rx="8" fill="#e7e5e4" stroke="${K}" stroke-width="3"/>` +
    chain(118, 80, 3, 7, 20, { fill: `#e7e5e4`, st: `#78716c` }) +
    chain(118, 98, 3, 7, 20, { fill: `#e7e5e4`, st: `#78716c` }),
  // 水素結合の束：セルロースの鎖が、点線で結ばれて束になる
  UL6:
    sh() +
    [44, 76, 108].map((y) => [0, 1, 2, 3, 4].map((i) => glu(44 + i * 28, y, 9, { fill: `#d9f99d`, st: `#4d7c0f` })).join(``)).join(``) +
    [0, 1, 2, 3, 4].map((i) => `<path d="M${44 + i * 28} 54 V66 M${44 + i * 28} 86 V98" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="3 3"/>`).join(``),
  // ---- 常設・闇市・いらない ----
  // 発酵しすぎ：ふくらみすぎてふたが飛ぶ
  S80:
    sh() +
    `<path d="M62 50 H138 V110 Q138 118 130 118 H70 Q62 118 62 110 Z" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M64 60 H136 V110 Q136 116 130 116 H70 Q64 116 64 110 Z" fill="#fde68a"/>` +
    `<path d="M62 50 Q70 26 100 30 Q130 26 138 50" fill="#fef3c7" stroke="${K}" stroke-width="3"/>` +
    `<rect x="112" y="6" width="44" height="10" rx="3" fill="#94a3b8" stroke="${K}" stroke-width="2.6" transform="rotate(24 134 11)"/>` +
    [bub(84, 40, 4), bub(110, 36, 5), bub(96, 22, 3)].join(``) +
    spark(46, 36, 8, `#fca5a5`),
  // 粉の飛び火：舞った粉に火花（粉じん爆発）
  S81:
    sh() +
    Array.from({ length: 22 }, (_, i) => `<circle cx="${50 + ((i * 37) % 100)}" cy="${30 + ((i * 53) % 76)}" r="${1.8 + (i % 3)}" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>`).join(``) +
    spark(120, 66, 18, `#fb923c`) +
    spark(120, 66, 9, `#fde047`),
  // 糖から何でも作る工場の完成（100J）：大きな工場と、そこから出る物
  S82:
    sh(100, 72) +
    `<path d="M24 116 V70 L54 54 V70 L84 54 V70 L114 54 V116 Z" fill="#a78bfa" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><rect x="122" y="30" width="16" height="86" fill="#94a3b8" stroke="${K}" stroke-width="3"/><rect x="146" y="46" width="14" height="70" fill="#94a3b8" stroke="${K}" stroke-width="3"/><path d="M114 116 H176" stroke="${K}" stroke-width="3"/>` +
    `<rect x="36" y="84" width="14" height="14" fill="#fde047" stroke="${K}" stroke-width="2"/><rect x="66" y="84" width="14" height="14" fill="#fde047" stroke="${K}" stroke-width="2"/><rect x="96" y="84" width="14" height="14" fill="#fde047" stroke="${K}" stroke-width="2"/>` +
    glu(130, 16, 9) +
    glu(170, 26, 9) +
    spark(186, 60, 8),
  // 焦げ：まっ黒なかたまり
  JU:
    sh() +
    `<path d="M52 108 Q40 84 62 72 Q64 50 92 54 Q110 36 132 54 Q160 56 156 84 Q166 104 142 112 Q100 122 52 108 Z" fill="#292524" stroke="${K}" stroke-width="3"/>` +
    `<path d="M76 74 q6 6 14 2 M110 66 q8 6 16 0 M96 92 q8 6 16 0" stroke="#57534e" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    `<path d="M84 44 q-6 -10 0 -18 M116 40 q-6 -10 0 -18" stroke="#9ca3af" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  // ---- 大合成（実験・器具） ----
  // 木からエタノール：木の幹からブドウ糖、そしてエタノールのびん
  D236:
    sh() +
    `<rect x="30" y="52" width="24" height="66" rx="4" fill="#a16207" stroke="${K}" stroke-width="3"/><circle cx="42" cy="40" r="24" fill="#4ade80" stroke="${K}" stroke-width="3"/>` +
    arrow(62, 84, 82, 84) +
    glu(96, 84, 10) +
    arrow(110, 84, 128, 84) +
    `<path d="M144 40 H160 V56 L168 70 V112 Q168 118 162 118 H142 Q136 118 136 112 V70 L144 56 Z" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M138 84 H166 V112 Q166 116 162 116 H142 Q138 116 138 112 Z" fill="#bae6fd"/>` +
    txt(152, 104, `C₂H₅OH`, 8, K),
  // タカジアスターゼ：こうじ菌の粉薬
  D237:
    sh() +
    `<path d="M60 116 Q52 70 92 60 Q92 40 104 36 Q118 40 116 60 Q152 70 144 116 Z" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="72" y="76" width="60" height="26" rx="4" fill="#fde68a" stroke="${K}" stroke-width="2"/>` +
    txt(102, 95, `酵素`, 13, `#92400e`) +
    enzyme(160, 48, 0.8, `#38bdf8`) +
    `<path d="M34 40 q8 -16 16 0 q8 16 16 0" stroke="#84cc16" stroke-width="3" fill="none"/><circle cx="34" cy="40" r="4" fill="#84cc16" stroke="${K}" stroke-width="1.6"/>`,
  // 糖の立体構造の決定：フィッシャー投影式の十字
  D238:
    sh() +
    `<path d="M100 20 V118" stroke="${K}" stroke-width="3.4"/>` +
    [40, 62, 84, 106].map((y, i) => `<path d="M76 ${y} H124" stroke="${K}" stroke-width="3"/>` + txt(i % 2 ? 62 : 138, y + 5, `OH`, 12, `#b91c1c`) + txt(i % 2 ? 138 : 62, y + 5, `H`, 12, `#475569`)).join(``) +
    txt(100, 16, `CHO`, 12, K),
  // クエン酸回路の発見：輪をまわる矢印
  D239:
    sh() +
    `<circle cx="100" cy="70" r="40" fill="none" stroke="#f59e0b" stroke-width="6"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${(100 + 40 * Math.cos((i * Math.PI) / 4)).toFixed(1)}" cy="${(70 + 40 * Math.sin((i * Math.PI) / 4)).toFixed(1)}" r="7" fill="#fef3c7" stroke="${K}" stroke-width="2.2"/>`).join(``) +
    arrow(136, 50, 140, 62, `#b45309`) +
    arrow(64, 90, 60, 78, `#b45309`) +
    glu(100, 70, 12),
  // デンプンの人工合成：フラスコから長い鎖
  D240: sh() + flask(56, 118, `#a7f3d0`, 0.9) + `<path d="M56 56 Q60 40 74 36" stroke="#15803d" stroke-width="3" fill="none"/>` + chain(86, 34, 4, 8, 20) + chain(86, 60, 4, 8, 20) + chain(86, 86, 4, 8, 20) + txt(150, 116, `CO₂`, 13, `#475569`),
  // 異性化糖の工業生産：ブドウ糖が果糖に変わる
  D241: sh() + glu(52, 66, 20) + arrow(80, 58, 120, 58, `#7c3aed`) + arrow(120, 76, 80, 76, `#7c3aed`) + fru(148, 66, 20) + box(64, 98, 72, 20, `#e9d5ff`, 4) + enzyme(100, 108, 0.45),
  // 日本酒の並行複発酵：酒だると、こうじと酵母が同時にはたらく
  D242:
    sh() +
    `<path d="M48 40 Q44 80 48 116 H132 Q136 80 132 40 Z" fill="#d97706" stroke="${K}" stroke-width="3"/><path d="M46 56 H134 M46 100 H134" stroke="#1f2937" stroke-width="4"/><ellipse cx="90" cy="40" rx="42" ry="8" fill="#fef9c3" stroke="${K}" stroke-width="3"/>` +
    enzyme(160, 48, 0.7, `#38bdf8`) +
    `<ellipse cx="160" cy="88" rx="12" ry="9" fill="#fef3c7" stroke="${K}" stroke-width="2.4"/>` +
    txt(90, 84, `酒`, 22, `#fff`),
  // 糖鎖の解析：枝分かれの鎖と虫めがね
  D243:
    sh() +
    chain(40, 92, 4, 9, 22) +
    `<path d="M84 84 L96 66" stroke="#92400e" stroke-width="3"/>` +
    glu(100, 60, 9) +
    fru(122, 50, 9) +
    `<path d="M108 58 L114 54" stroke="#92400e" stroke-width="3"/>` +
    `<circle cx="140" cy="76" r="24" fill="#e0f2fe" fill-opacity="0.5" stroke="${K}" stroke-width="4"/><path d="M157 93 L178 114" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`,
};
