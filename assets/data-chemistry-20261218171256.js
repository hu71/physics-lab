// chemistry.js から分けたデータ（1件1行）
export default {
 "theo": {
  "name": "理論",
  "theme": "物理化学。平衡（ルシャトリエの原理）、酸と塩基（緩衝液）、電気化学（電池・電気分解）、反応速度（振動反応）、コロイド、抽出",
  "shelf": [
   "T001",
   "T008",
   "T009",
   "T055",
   "T056",
   "T072",
   "T073",
   "T074"
  ],
  "start": [
   "T001",
   "T001",
   "T001",
   "T001",
   "T001",
   "T074",
   "T073",
   "T072",
   "T055",
   "T009"
  ],
  "cards": [
   {
    "id": "T001",
    "name": "学内予算",
    "kind": "money",
    "role": "shelf",
    "cost": 1,
    "val": 1,
    "ops": [],
    "text": "研究費+1。"
   },
   {
    "id": "T002",
    "name": "クラウドファンディング",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 1,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "研究費+1。カードを1枚引く。"
   },
   {
    "id": "T003",
    "name": "企業との共同研究",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "sellprod",
      2
     ]
    ],
    "text": "研究費+2。自分の実験台の合成物（研究目標の成果物をのぞく）1枚を捨て札にしてよい。そうしたら研究費+2。"
   },
   {
    "id": "T004",
    "name": "学振特別研究員",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "研究費+2。カードを1枚引く。"
   },
   {
    "id": "T005",
    "name": "特許収入",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 1,
    "ops": [
     [
      "perpub",
      1
     ]
    ],
    "text": "研究費+1。自分が作った研究目標の物質1種類につき、研究費+1。"
   },
   {
    "id": "T006",
    "name": "研究助成財団",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "ifgoal",
      1
     ]
    ],
    "text": "研究費+2。自分の実験台に研究目標の成果物があれば、研究費+1。"
   },
   {
    "id": "T007",
    "name": "科研費",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 3,
    "ops": [],
    "text": "研究費+3。"
   },
   {
    "id": "T008",
    "name": "二酸化炭素",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T009",
    "name": "水",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T010",
    "name": "塩化アンモニウム",
    "kind": "mat",
    "role": "buy",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [
     [
      "temp",
      -1
     ]
    ],
    "turn": [],
    "stage": 0,
    "text": "【出したとき】自分の温度を1段下げる。"
   },
   {
    "id": "T011",
    "name": "コーヒー豆",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T012",
    "name": "ジクロロメタン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】"
   },
   {
    "id": "T013",
    "name": "デンプン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T014",
    "name": "マロン酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T015",
    "name": "ヨウ化カリウム",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T016",
    "name": "亜鉛",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T017",
    "name": "塩素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】"
   },
   {
    "id": "T018",
    "name": "水酸化カルシウム",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T019",
    "name": "水酸化ナトリウム",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [
     [
      "temp",
      1
     ]
    ],
    "turn": [],
    "stage": 0,
    "text": "【腐食】【出したとき】自分の温度を1段上げる。"
   },
   {
    "id": "T020",
    "name": "油脂",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T021",
    "name": "硝酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【腐食】"
   },
   {
    "id": "T022",
    "name": "硫酸銅(II)",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】"
   },
   {
    "id": "T023",
    "name": "窒素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T024",
    "name": "臭素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:1",
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】【腐食】"
   },
   {
    "id": "T025",
    "name": "酢酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T026",
    "name": "酸素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T027",
    "name": "鉄",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T028",
    "name": "銅",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "T029",
    "name": "過酸化水素",
    "kind": "mat",
    "role": "buy",
    "cost": 3,
    "R": 2,
    "S": 1,
    "flags": [
     "explode:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【爆発1】"
   },
   {
    "id": "T030",
    "name": "アンモニア",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【毒1】（初めて作ると1点）"
   },
   {
    "id": "T031",
    "name": "ヨウ素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【毒1】（初めて作ると1点）"
   },
   {
    "id": "T032",
    "name": "一酸化窒素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "T033",
    "name": "塩化鉄(III)",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【腐食】（初めて作ると1点）"
   },
   {
    "id": "T034",
    "name": "水素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 2,
    "flags": [
     "burn"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【可燃】（初めて作ると1点）"
   },
   {
    "id": "T035",
    "name": "炭酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "T036",
    "name": "炭酸カルシウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "T037",
    "name": "酢酸ナトリウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "T038",
    "name": "アンモニア緩衝液",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "goal": true,
    "text": "【安定】（初めて作ると2点）"
   },
   {
    "id": "T039",
    "name": "コーヒー抽出液",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 7,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "T040",
    "name": "セッケン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "T041",
    "name": "ヨウ素デンプン複合体",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [
     "hotweak"
    ],
    "enter": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "stage": 2,
    "pts": 2,
    "goal": true,
    "text": "【熱に弱い】【毎ターン】カードを1枚引く。（初めて作ると2点）"
   },
   {
    "id": "T042",
    "name": "ヨウ素酸カリウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "T043",
    "name": "二酸化窒素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 2,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "goal": true,
    "text": "【毒1】（初めて作ると2点）"
   },
   {
    "id": "T044",
    "name": "水酸化鉄(III)コロイド",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "goal": true,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "T045",
    "name": "炭酸水素カルシウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "goal": true,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "T046",
    "name": "臭素酸ナトリウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "T047",
    "name": "超臨界二酸化炭素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "T048",
    "name": "酢酸緩衝液",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "goal": true,
    "text": "【安定】（初めて作ると2点）"
   },
   {
    "id": "T049",
    "name": "カフェイン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [],
    "enter": [
     [
      "draw",
      1
     ]
    ],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "【出したとき】カードを1枚引く。（初めて作ると3点）"
   },
   {
    "id": "T050",
    "name": "セッケンのミセル（コロイド）",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "T051",
    "name": "四酸化二窒素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "T052",
    "name": "塩化水素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【腐食】（初めて作ると3点）"
   },
   {
    "id": "T053",
    "name": "BZ反応（振動反応）",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "（初めて作ると4点）"
   },
   {
    "id": "T054",
    "name": "ブリッグス・ラウシャー反応（振動反応）",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "（初めて作ると4点）"
   },
   {
    "id": "T055",
    "name": "ガスバーナー",
    "kind": "tool",
    "role": "shelf",
    "cost": 1,
    "S": 4,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段上げてよい（1ターンに1回）。"
   },
   {
    "id": "T056",
    "name": "氷浴",
    "kind": "tool",
    "role": "shelf",
    "cost": 1,
    "S": 4,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      -1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段下げてよい（1ターンに1回）。"
   },
   {
    "id": "T057",
    "name": "光源ランプ",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 4,
    "tags": [
     "【光】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【光】"
   },
   {
    "id": "T058",
    "name": "冷凍機",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 6,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      -1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段下げてよい（1ターンに1回）。"
   },
   {
    "id": "T059",
    "name": "恒温槽",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 5,
    "tags": [],
    "turn": [],
    "flags": [
     "keeptemp"
    ],
    "stage": 0,
    "text": "自分の温度は相手の効果で変わらない。"
   },
   {
    "id": "T060",
    "name": "高圧反応器（オートクレーブ）",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 6,
    "tags": [
     "【圧】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【圧】"
   },
   {
    "id": "T061",
    "name": "ドラフトチャンバー",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 6,
    "tags": [],
    "turn": [],
    "flags": [
     "guard"
    ],
    "stage": 0,
    "text": "自分の物質が受ける攻撃のダメージ−1。"
   },
   {
    "id": "T062",
    "name": "還流冷却器",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 5,
    "tags": [
     "【還】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【還】"
   },
   {
    "id": "T063",
    "name": "電気化学測定装置",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 5,
    "tags": [
     "【電】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【電】"
   },
   {
    "id": "T064",
    "name": "ダニエル電池",
    "kind": "tool",
    "role": "made",
    "cost": null,
    "S": 2,
    "tags": [
     "【電】"
    ],
    "turn": [],
    "flags": [],
    "stage": 1,
    "pts": 1,
    "text": "【電】（初めて作ると1点）"
   },
   {
    "id": "T065",
    "name": "ボルタ電池",
    "kind": "tool",
    "role": "made",
    "cost": null,
    "S": 2,
    "tags": [
     "【電】"
    ],
    "turn": [],
    "flags": [],
    "stage": 1,
    "pts": 1,
    "text": "【電】（初めて作ると1点）"
   },
   {
    "id": "T066",
    "name": "亜鉛空気電池",
    "kind": "tool",
    "role": "made",
    "cost": null,
    "S": 2,
    "tags": [
     "【電】"
    ],
    "turn": [],
    "flags": [],
    "stage": 1,
    "pts": 1,
    "text": "【電】（初めて作ると1点）"
   },
   {
    "id": "T067",
    "name": "燃料電池",
    "kind": "tool",
    "role": "made",
    "cost": null,
    "S": 3,
    "tags": [
     "【電】"
    ],
    "turn": [
     [
      "money",
      1
     ]
    ],
    "flags": [],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "【電】【毎ターン】研究費+1。（初めて作ると3点）"
   },
   {
    "id": "T068",
    "name": "鉄触媒",
    "kind": "cat",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "money",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】研究費+2。"
   },
   {
    "id": "T069",
    "name": "マンガン(II)塩",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "tempself",
      0
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】自分の温度を1段上げるか下げる。カードを1枚引く。"
   },
   {
    "id": "T070",
    "name": "白金",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "draw",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを2枚引く。"
   },
   {
    "id": "T071",
    "name": "セリウム(IV)塩",
    "kind": "cat",
    "role": "buy",
    "cost": 3,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】相手の物質か器具1枚に2ダメージ。"
   },
   {
    "id": "T072",
    "name": "共同研究",
    "kind": "exp",
    "role": "shelf",
    "cost": 1,
    "ops": [
     [
      "draw",
      1
     ],
     [
      "money",
      1
     ]
    ],
    "text": "カードを1枚引く。研究費+1。"
   },
   {
    "id": "T073",
    "name": "実験ノート",
    "kind": "exp",
    "role": "shelf",
    "cost": 2,
    "ops": [
     [
      "trash",
      1
     ],
     [
      "draw",
      2
     ]
    ],
    "text": "手札のカード1枚を廃棄してよい。カードを2枚引く。"
   },
   {
    "id": "T074",
    "name": "文献調査",
    "kind": "exp",
    "role": "shelf",
    "cost": 5,
    "ops": [
     [
      "search",
      1
     ]
    ],
    "text": "手札を1枚捨て札にする。そのかわり、自分の山札か捨て札から好きなカードを1枚選んで、手札に加える（捨てる手札がなければ使えない）。"
   },
   {
    "id": "T075",
    "name": "中和",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "heal",
      1
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "自分の物質1枚の受けたダメージをなくす。カードを1枚引く。"
   },
   {
    "id": "T076",
    "name": "凝析",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "dmg",
      3
     ]
    ],
    "text": "相手の物質か器具1枚に3ダメージ。"
   },
   {
    "id": "T077",
    "name": "加圧",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "cond",
      "【圧】"
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "このターンだけ、【圧】の条件がそろっている。カードを1枚引く。"
   },
   {
    "id": "T078",
    "name": "実験事故",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "accident",
      2
     ]
    ],
    "text": "相手の実験台の物質が自分より2枚以上多ければ、相手の物質すべてに2ダメージ。"
   },
   {
    "id": "T079",
    "name": "急冷",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tempopp",
      -1
     ]
    ],
    "text": "相手の温度を1段下げる（相手の物質が熱分解することもある）。"
   },
   {
    "id": "T080",
    "name": "減圧",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "cond",
      "【減】"
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "このターンだけ、【減】の条件がそろっている。カードを1枚引く。"
   },
   {
    "id": "T081",
    "name": "濃度を上げる",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "buff",
      2
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "このターン、自分の物質1枚の反応性+2。カードを1枚引く。"
   },
   {
    "id": "T082",
    "name": "触媒毒",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "catpoison",
      1
     ]
    ],
    "text": "相手の次のターン、相手は触媒が必要な合成ができない。"
   },
   {
    "id": "T083",
    "name": "過熱",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tempopp",
      1
     ]
    ],
    "text": "相手の温度を1段上げる（相手の物質が熱分解することもある）。"
   },
   {
    "id": "T084",
    "name": "塩析",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "相手の物質か器具1枚に2ダメージ。"
   },
   {
    "id": "T085",
    "name": "希釈",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      1
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "相手の物質か器具1枚に1ダメージ。カードを1枚引く。"
   },
   {
    "id": "T086",
    "name": "電解質を加える",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "相手の物質か器具1枚に2ダメージ。"
   }
  ],
  "rx": [
   {
    "a": "T009",
    "b": "T009",
    "p": "T034",
    "bp": "T026",
    "heat": -1,
    "temp": [
     0,
     2
    ],
    "tags": [
     "【電】"
    ],
    "cat": null,
    "note": "水の電気分解"
   },
   {
    "a": "T016",
    "b": "T025",
    "p": "T034",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "金属と酸（酢酸亜鉛もできる：簡略化）"
   },
   {
    "a": "T023",
    "b": "T034",
    "p": "T030",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【圧】"
    ],
    "cat": "T068",
    "note": "ハーバー・ボッシュ法（ルシャトリエの原理の代表例）"
   },
   {
    "a": "T010",
    "b": "T018",
    "p": "T030",
    "bp": "T009",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "実験室での作り方"
   },
   {
    "a": "T034",
    "b": "T017",
    "p": "T052",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [
     "【光】"
    ],
    "cat": null,
    "note": ""
   },
   {
    "a": "T052",
    "b": "T030",
    "p": "T010",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "白煙ができる"
   },
   {
    "a": "T025",
    "b": "T019",
    "p": "T037",
    "bp": "T009",
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "中和"
   },
   {
    "a": "T025",
    "b": "T037",
    "p": "T048",
    "bp": null,
    "heat": 0,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "T030",
    "b": "T010",
    "p": "T038",
    "bp": null,
    "heat": 0,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "T023",
    "b": "T026",
    "p": "T032",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【電】"
    ],
    "cat": null,
    "note": "放電で作る"
   },
   {
    "a": "T028",
    "b": "T021",
    "p": "T032",
    "bp": "T009",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "銅と希硝酸（硝酸銅(II)もできる：簡略化）"
   },
   {
    "a": "T030",
    "b": "T026",
    "p": "T032",
    "bp": "T009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "T070",
    "note": ""
   },
   {
    "a": "T032",
    "b": "T026",
    "p": "T043",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "赤褐色の気体"
   },
   {
    "a": "T043",
    "b": "T043",
    "p": "T051",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "低温ほど右へ進む（ルシャトリエの原理）"
   },
   {
    "a": "T051",
    "b": null,
    "p": "T043",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解：高温だと二酸化窒素に戻る"
   },
   {
    "a": "T016",
    "b": "T022",
    "p": "T064",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "できるのは器具（【電】の条件になる）"
   },
   {
    "a": "T027",
    "b": "T022",
    "p": "T028",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "イオン化傾向（鉄のほうが陽イオンになりやすい。硫酸鉄(II)もできる：簡略化）"
   },
   {
    "a": "T016",
    "b": "T026",
    "p": "T066",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "できるのは器具（【電】の条件になる）"
   },
   {
    "a": "T016",
    "b": "T028",
    "p": "T065",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "希硫酸にひたす（簡略化）。できるのは器具（【電】の条件になる）"
   },
   {
    "a": "T034",
    "b": "T026",
    "p": "T067",
    "bp": "T009",
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": "T070",
    "note": "できるのは器具（【電】の条件にもなる）"
   },
   {
    "a": "T029",
    "b": "T015",
    "p": "T031",
    "bp": "T009",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "酸性で（簡略化）"
   },
   {
    "a": "T029",
    "b": null,
    "p": "T026",
    "bp": "T009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解（高温で自動に起きる）"
   },
   {
    "a": "T017",
    "b": "T015",
    "p": "T031",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "ハロゲンの酸化力：塩素＞ヨウ素"
   },
   {
    "a": "T024",
    "b": "T015",
    "p": "T031",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "ハロゲンの酸化力：臭素＞ヨウ素"
   },
   {
    "a": "T021",
    "b": "T015",
    "p": "T031",
    "bp": "T032",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "硝酸の酸化力（一酸化窒素も出る）"
   },
   {
    "a": "T033",
    "b": "T015",
    "p": "T031",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "鉄(III)イオンが酸化する"
   },
   {
    "a": "T031",
    "b": "T013",
    "p": "T041",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "温めると青色が消える"
   },
   {
    "a": "T024",
    "b": "T019",
    "p": "T046",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": null,
    "note": "熱い水酸化ナトリウム水溶液で不均化（臭化ナトリウムもできる：簡略化）"
   },
   {
    "a": "T015",
    "b": "T009",
    "p": "T042",
    "bp": "T034",
    "heat": -1,
    "temp": [
     0,
     2
    ],
    "tags": [
     "【電】"
    ],
    "cat": null,
    "note": "ヨウ化物イオンを電気分解で酸化"
   },
   {
    "a": "T046",
    "b": "T014",
    "p": "T053",
    "bp": "T008",
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": "T071",
    "note": "ベロウソフ・ジャボチンスキー反応"
   },
   {
    "a": "T042",
    "b": "T014",
    "p": "T054",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": "T069",
    "note": "過酸化水素も使う：簡略化"
   },
   {
    "a": "T027",
    "b": "T017",
    "p": "T033",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "T033",
    "b": "T009",
    "p": "T044",
    "bp": "T052",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "沸騰水に加える"
   },
   {
    "a": "T020",
    "b": "T019",
    "p": "T040",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": null,
    "note": "けん化（グリセリンもできる：簡略化）"
   },
   {
    "a": "T040",
    "b": "T009",
    "p": "T050",
    "bp": null,
    "heat": 0,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "会合コロイド"
   },
   {
    "a": "T008",
    "b": "T008",
    "p": "T047",
    "bp": null,
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【圧】"
    ],
    "cat": null,
    "note": "31℃・7.4MPa以上"
   },
   {
    "a": "T047",
    "b": "T011",
    "p": "T049",
    "bp": "T008",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "超臨界抽出（二酸化炭素は回収して使える）"
   },
   {
    "a": "T009",
    "b": "T011",
    "p": "T039",
    "bp": null,
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": null,
    "note": "熱水で抽出"
   },
   {
    "a": "T039",
    "b": "T012",
    "p": "T049",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "液液抽出（分液ろうと）"
   },
   {
    "a": "T008",
    "b": "T009",
    "p": "T035",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "低温ほどよくとける"
   },
   {
    "a": "T008",
    "b": "T018",
    "p": "T036",
    "bp": "T009",
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "石灰水が白くにごる"
   },
   {
    "a": "T036",
    "b": "T035",
    "p": "T045",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "鍾乳洞ができるしくみ"
   },
   {
    "a": "T036",
    "b": "T008",
    "p": "T045",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [
     "【圧】"
    ],
    "cat": null,
    "note": "二酸化炭素を加圧してとかす"
   },
   {
    "a": "T045",
    "b": null,
    "p": "T036",
    "bp": "T008",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解：鍾乳石ができるしくみ"
   }
  ],
  "goals": [
   {
    "name": "緩衝液（どちらでもよい）",
    "members": [
     "T048",
     "T038"
    ],
    "routes": [
     "酢酸緩衝液（酢酸ナトリウムを中和で作る）",
     "アンモニア緩衝液（アンモニアを作る）"
    ]
   },
   {
    "name": "燃料電池",
    "members": [
     "T067"
    ],
    "routes": [
     "水素を水の電気分解で作る",
     "水素を亜鉛と酢酸で作る"
    ]
   },
   {
    "name": "ヨウ素デンプン複合体",
    "members": [
     "T041"
    ],
    "routes": [
     "ヨウ素を過酸化水素／塩素で作る",
     "ヨウ素を臭素／塩化鉄(III)で作る"
    ]
   },
   {
    "name": "振動反応（どちらでもよい）",
    "members": [
     "T053",
     "T054"
    ],
    "routes": [
     "BZ反応（臭素酸ナトリウムを作る）",
     "ブリッグス・ラウシャー反応（ヨウ素酸カリウムを作る）"
    ]
   },
   {
    "name": "コロイド（どちらでもよい）",
    "members": [
     "T044",
     "T050"
    ],
    "routes": [
     "水酸化鉄(III)コロイド（塩化鉄(III)を作る）",
     "セッケンのミセル（セッケンを作る）"
    ]
   },
   {
    "name": "カフェイン",
    "members": [
     "T049"
    ],
    "routes": [
     "超臨界二酸化炭素で抽出",
     "熱水で抽出してジクロロメタンで取り出す"
    ]
   },
   {
    "name": "二酸化窒素",
    "members": [
     "T043"
    ],
    "routes": [
     "一酸化窒素を放電で作る",
     "一酸化窒素を銅と硝酸で作る"
    ]
   },
   {
    "name": "炭酸水素カルシウム（鍾乳洞）",
    "members": [
     "T045"
    ],
    "routes": [
     "炭酸カルシウム＋炭酸",
     "炭酸カルシウム＋加圧した二酸化炭素"
    ]
   }
  ]
 },
 "inorg": {
  "name": "無機",
  "theme": "周期表・錯体・酸化還元。工業化学（ハーバー・ボッシュ法、接触法、オストワルト法、ソルベー法、製鉄、アルミニウムの製錬、半導体のケイ素）と錯体",
  "shelf": [
   "I001",
   "I008",
   "I009",
   "I010",
   "I059",
   "I060",
   "I072",
   "I073",
   "I074"
  ],
  "start": [
   "I001",
   "I001",
   "I001",
   "I001",
   "I001",
   "I074",
   "I073",
   "I072",
   "I059",
   "I010"
  ],
  "cards": [
   {
    "id": "I001",
    "name": "学内予算",
    "kind": "money",
    "role": "shelf",
    "cost": 1,
    "val": 1,
    "ops": [],
    "text": "研究費+1。"
   },
   {
    "id": "I002",
    "name": "クラウドファンディング",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 1,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "研究費+1。カードを1枚引く。"
   },
   {
    "id": "I003",
    "name": "企業との共同研究",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "sellprod",
      2
     ]
    ],
    "text": "研究費+2。自分の実験台の合成物（研究目標の成果物をのぞく）1枚を捨て札にしてよい。そうしたら研究費+2。"
   },
   {
    "id": "I004",
    "name": "学振特別研究員",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "研究費+2。カードを1枚引く。"
   },
   {
    "id": "I005",
    "name": "特許収入",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 1,
    "ops": [
     [
      "perpub",
      1
     ]
    ],
    "text": "研究費+1。自分が作った研究目標の物質1種類につき、研究費+1。"
   },
   {
    "id": "I006",
    "name": "研究助成財団",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "ifgoal",
      1
     ]
    ],
    "text": "研究費+2。自分の実験台に研究目標の成果物があれば、研究費+1。"
   },
   {
    "id": "I007",
    "name": "科研費",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 3,
    "ops": [],
    "text": "研究費+3。"
   },
   {
    "id": "I008",
    "name": "二酸化炭素",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I009",
    "name": "水",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I010",
    "name": "酸素",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I011",
    "name": "ボーキサイト",
    "kind": "mat",
    "role": "buy",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I012",
    "name": "アルミ缶",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I013",
    "name": "アンモニア",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】"
   },
   {
    "id": "I014",
    "name": "ケイ砂",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I015",
    "name": "コークス",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I016",
    "name": "二酸化マンガン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I017",
    "name": "亜鉛",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I018",
    "name": "塩化ナトリウム",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I019",
    "name": "塩素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】"
   },
   {
    "id": "I020",
    "name": "水素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "burn"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【可燃】"
   },
   {
    "id": "I021",
    "name": "石灰石",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I022",
    "name": "硫黄",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I023",
    "name": "窒素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I024",
    "name": "鉄",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I025",
    "name": "鉄鉱石",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I026",
    "name": "黄血塩",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I027",
    "name": "黄鉄鉱",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "I028",
    "name": "アルミニウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "I029",
    "name": "一酸化炭素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:2"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【毒2】（初めて作ると1点）"
   },
   {
    "id": "I030",
    "name": "二酸化硫黄",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【毒1】（初めて作ると1点）"
   },
   {
    "id": "I031",
    "name": "炭酸水素ナトリウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "I032",
    "name": "硫化水素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:2"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【毒2】（初めて作ると1点）"
   },
   {
    "id": "I033",
    "name": "硫化鉄(II)",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "I034",
    "name": "赤血塩",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "I035",
    "name": "還元鉄",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "I036",
    "name": "酸化アルミニウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 4,
    "flags": [
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【安定】（初めて作ると1点）"
   },
   {
    "id": "I037",
    "name": "ケイ素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "I038",
    "name": "一酸化窒素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "I039",
    "name": "塩化水素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【腐食】（初めて作ると2点）"
   },
   {
    "id": "I040",
    "name": "水酸化ナトリウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [
     [
      "temp",
      1
     ]
    ],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【腐食】【出したとき】自分の温度を1段上げる。（初めて作ると2点）"
   },
   {
    "id": "I041",
    "name": "炭酸ナトリウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【安定】（初めて作ると2点）"
   },
   {
    "id": "I042",
    "name": "酸化カルシウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 3,
    "flags": [],
    "enter": [
     [
      "temp",
      1
     ]
    ],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【出したとき】自分の温度を1段上げる。（初めて作ると2点）"
   },
   {
    "id": "I043",
    "name": "三酸化硫黄",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【腐食】（初めて作ると3点）"
   },
   {
    "id": "I044",
    "name": "二酸化窒素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 2,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【毒1】（初めて作ると3点）"
   },
   {
    "id": "I045",
    "name": "四塩化ケイ素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 2,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【腐食】（初めて作ると3点）"
   },
   {
    "id": "I046",
    "name": "塩化鉄(II)",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "I047",
    "name": "塩化鉄(III)",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 2,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【腐食】（初めて作ると3点）"
   },
   {
    "id": "I048",
    "name": "水酸化カルシウム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "I049",
    "name": "銑鉄",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 7,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【低温でもろい】（初めて作ると3点）"
   },
   {
    "id": "I050",
    "name": "鋼",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "【低温でもろい】【安定】（初めて作ると3点）"
   },
   {
    "id": "I051",
    "name": "さらし粉",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 3,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【腐食】（初めて作ると4点）"
   },
   {
    "id": "I052",
    "name": "ソーダ石灰ガラス",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 6,
    "flags": [
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【安定】（初めて作ると4点）"
   },
   {
    "id": "I053",
    "name": "トリクロロシラン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 2,
    "flags": [
     "burn"
    ],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "text": "【可燃】（初めて作ると4点）"
   },
   {
    "id": "I054",
    "name": "プルシアンブルー",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【毎ターン】カードを1枚引く。（初めて作ると4点）"
   },
   {
    "id": "I055",
    "name": "硝酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 3,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【腐食】（初めて作ると4点）"
   },
   {
    "id": "I056",
    "name": "硫酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 3,
    "flags": [
     "corrode"
    ],
    "enter": [
     [
      "temp",
      1
     ]
    ],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【腐食】【出したとき】自分の温度を1段上げる。（初めて作ると4点）"
   },
   {
    "id": "I057",
    "name": "高純度ケイ素",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 8,
    "flags": [],
    "enter": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【毎ターン】カードを1枚引く。（初めて作ると4点）"
   },
   {
    "id": "I058",
    "name": "塩化アンモニウム",
    "kind": "mat",
    "role": "byp",
    "cost": null,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [
     [
      "temp",
      -1
     ]
    ],
    "turn": [],
    "stage": 0,
    "text": "【出したとき】自分の温度を1段下げる。"
   },
   {
    "id": "I059",
    "name": "ガスバーナー",
    "kind": "tool",
    "role": "shelf",
    "cost": 1,
    "S": 4,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段上げてよい（1ターンに1回）。"
   },
   {
    "id": "I060",
    "name": "氷浴",
    "kind": "tool",
    "role": "shelf",
    "cost": 1,
    "S": 4,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      -1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段下げてよい（1ターンに1回）。"
   },
   {
    "id": "I061",
    "name": "デシケーター",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 5,
    "tags": [],
    "turn": [
     [
      "heal",
      1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の物質1枚の受けたダメージをなくす。"
   },
   {
    "id": "I062",
    "name": "光源ランプ",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 4,
    "tags": [
     "【光】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【光】"
   },
   {
    "id": "I063",
    "name": "溶鉱炉",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 7,
    "tags": [
     "【炉】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【炉】"
   },
   {
    "id": "I064",
    "name": "ドラフトチャンバー",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 6,
    "tags": [],
    "turn": [],
    "flags": [
     "guard"
    ],
    "stage": 0,
    "text": "自分の物質が受ける攻撃のダメージ−1。"
   },
   {
    "id": "I065",
    "name": "溶融塩電解槽（氷晶石）",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 6,
    "tags": [
     "【電】"
    ],
    "turn": [],
    "flags": [
     "hotonly"
    ],
    "stage": 0,
    "text": "【電】（自分が高温のときだけ）"
   },
   {
    "id": "I066",
    "name": "電気分解装置",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 5,
    "tags": [
     "【電】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【電】"
   },
   {
    "id": "I067",
    "name": "高圧反応器（オートクレーブ）",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 6,
    "tags": [
     "【圧】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【圧】"
   },
   {
    "id": "I068",
    "name": "マンガン乾電池",
    "kind": "tool",
    "role": "made",
    "cost": null,
    "S": 2,
    "tags": [
     "【電】"
    ],
    "turn": [],
    "flags": [],
    "stage": 1,
    "pts": 1,
    "text": "【電】（初めて作ると1点）"
   },
   {
    "id": "I069",
    "name": "酸化バナジウム(V)",
    "kind": "cat",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "money",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】研究費+2。"
   },
   {
    "id": "I070",
    "name": "塩化銅(II)",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "draw",
      1
     ],
     [
      "money",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを1枚引く。研究費+1。"
   },
   {
    "id": "I071",
    "name": "白金・ロジウム網",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "draw",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを2枚引く。"
   },
   {
    "id": "I072",
    "name": "共同研究",
    "kind": "exp",
    "role": "shelf",
    "cost": 1,
    "ops": [
     [
      "draw",
      1
     ],
     [
      "money",
      1
     ]
    ],
    "text": "カードを1枚引く。研究費+1。"
   },
   {
    "id": "I073",
    "name": "実験ノート",
    "kind": "exp",
    "role": "shelf",
    "cost": 2,
    "ops": [
     [
      "trash",
      1
     ],
     [
      "draw",
      2
     ]
    ],
    "text": "手札のカード1枚を廃棄してよい。カードを2枚引く。"
   },
   {
    "id": "I074",
    "name": "文献調査",
    "kind": "exp",
    "role": "shelf",
    "cost": 5,
    "ops": [
     [
      "search",
      1
     ]
    ],
    "text": "手札を1枚捨て札にする。そのかわり、自分の山札か捨て札から好きなカードを1枚選んで、手札に加える（捨てる手札がなければ使えない）。"
   },
   {
    "id": "I075",
    "name": "不動態化",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "shield",
      3
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "自分の物質1枚の安定性+3（相手の次のターンの終わりまで）。カードを1枚引く。"
   },
   {
    "id": "I076",
    "name": "再結晶",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "trash",
      1
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "手札のカード1枚を廃棄してよい。カードを1枚引く。"
   },
   {
    "id": "I077",
    "name": "実験事故",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "accident",
      2
     ]
    ],
    "text": "相手の実験台の物質が自分より2枚以上多ければ、相手の物質すべてに2ダメージ。"
   },
   {
    "id": "I078",
    "name": "急冷",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tempopp",
      -1
     ]
    ],
    "text": "相手の温度を1段下げる（相手の物質が熱分解することもある）。"
   },
   {
    "id": "I079",
    "name": "沈殿の生成",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "draw",
      2
     ]
    ],
    "text": "カードを2枚引く。"
   },
   {
    "id": "I080",
    "name": "炎色反応",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "カードを1枚引く。"
   },
   {
    "id": "I081",
    "name": "触媒毒",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "catpoison",
      1
     ]
    ],
    "text": "相手の次のターン、相手は触媒が必要な合成ができない。"
   },
   {
    "id": "I082",
    "name": "過熱",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tempopp",
      1
     ]
    ],
    "text": "相手の温度を1段上げる（相手の物質が熱分解することもある）。"
   },
   {
    "id": "I083",
    "name": "還元",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "heal",
      1
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "自分の物質1枚の受けたダメージをなくす。カードを1枚引く。"
   },
   {
    "id": "I084",
    "name": "配位子の交換",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "loot",
      1
     ]
    ],
    "text": "手札を1枚捨て札にして、カードを2枚引く。"
   },
   {
    "id": "I085",
    "name": "王水で溶かす",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "destroy",
      4
     ]
    ],
    "text": "相手の物質か器具で、残りの安定性が4以下のもの1枚を分解する。"
   },
   {
    "id": "I086",
    "name": "酸化",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "相手の物質か器具1枚に2ダメージ。"
   }
  ],
  "rx": [
   {
    "a": "I013",
    "b": "I010",
    "p": "I038",
    "bp": "I009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "I071",
    "note": "オストワルト法①"
   },
   {
    "a": "I023",
    "b": "I010",
    "p": "I038",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【電】"
    ],
    "cat": null,
    "note": "放電で作る（ビルケランド・アイデ法）"
   },
   {
    "a": "I038",
    "b": "I010",
    "p": "I044",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I044",
    "b": "I009",
    "p": "I055",
    "bp": "I038",
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "水に吸収させる"
   },
   {
    "a": "I022",
    "b": "I010",
    "p": "I030",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I027",
    "b": "I010",
    "p": "I030",
    "bp": "I025",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "焼いた残りは酸化鉄＝鉄鉱石"
   },
   {
    "a": "I032",
    "b": "I010",
    "p": "I030",
    "bp": "I009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I030",
    "b": "I010",
    "p": "I043",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "I069",
    "note": "接触法"
   },
   {
    "a": "I043",
    "b": "I009",
    "p": "I056",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "接触法（濃硫酸に吸収：簡略化）"
   },
   {
    "a": "I022",
    "b": "I024",
    "p": "I033",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I033",
    "b": "I039",
    "p": "I032",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "キップの装置"
   },
   {
    "a": "I027",
    "b": "I039",
    "p": "I032",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "硫黄も出る：簡略化"
   },
   {
    "a": "I022",
    "b": "I020",
    "p": "I032",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I018",
    "b": "I009",
    "p": "I040",
    "bp": "I019",
    "heat": -1,
    "temp": [
     0,
     2
    ],
    "tags": [
     "【電】"
    ],
    "cat": null,
    "note": "食塩水の電気分解（水素も出る）"
   },
   {
    "a": "I020",
    "b": "I019",
    "p": "I039",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [
     "【光】"
    ],
    "cat": null,
    "note": ""
   },
   {
    "a": "I039",
    "b": "I016",
    "p": "I019",
    "bp": "I009",
    "heat": -1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "実験室での作り方"
   },
   {
    "a": "I039",
    "b": "I010",
    "p": "I019",
    "bp": "I009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "I070",
    "note": "ディーコン法（副生成物の再利用）"
   },
   {
    "a": "I021",
    "b": null,
    "p": "I042",
    "bp": "I008",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【炉】"
    ],
    "cat": null,
    "note": "熱分解"
   },
   {
    "a": "I042",
    "b": "I009",
    "p": "I048",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I048",
    "b": "I019",
    "p": "I051",
    "bp": "I009",
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I018",
    "b": "I013",
    "p": "I031",
    "bp": "I058",
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "ソルベー法①（二酸化炭素も吹きこむ：簡略化）"
   },
   {
    "a": "I031",
    "b": null,
    "p": "I041",
    "bp": "I008",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解（ソルベー法②）"
   },
   {
    "a": "I040",
    "b": "I008",
    "p": "I041",
    "bp": "I009",
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "二酸化炭素を吸収させる"
   },
   {
    "a": "I041",
    "b": "I014",
    "p": "I052",
    "bp": "I008",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【炉】"
    ],
    "cat": null,
    "note": "石灰石も使う：簡略化"
   },
   {
    "a": "I058",
    "b": "I048",
    "p": "I013",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "ソルベー法でアンモニアを回収する（塩化カルシウムもできる：簡略化）"
   },
   {
    "a": "I015",
    "b": "I010",
    "p": "I029",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I029",
    "b": "I025",
    "p": "I049",
    "bp": "I008",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【炉】"
    ],
    "cat": null,
    "note": "溶鉱炉の中で起きる還元"
   },
   {
    "a": "I049",
    "b": "I010",
    "p": "I050",
    "bp": "I008",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【炉】"
    ],
    "cat": null,
    "note": "転炉"
   },
   {
    "a": "I025",
    "b": "I020",
    "p": "I035",
    "bp": "I009",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "水素で直接還元（二酸化炭素を出さない製鉄）"
   },
   {
    "a": "I035",
    "b": "I035",
    "p": "I050",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【電】"
    ],
    "cat": null,
    "note": "電気炉"
   },
   {
    "a": "I015",
    "b": "I009",
    "p": "I020",
    "bp": "I029",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "水性ガス"
   },
   {
    "a": "I011",
    "b": "I040",
    "p": "I036",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【圧】"
    ],
    "cat": null,
    "note": "バイヤー法"
   },
   {
    "a": "I011",
    "b": null,
    "p": "I036",
    "bp": "I009",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "焼いて水を飛ばす（不純物は残る：簡略化。高温で自動に起きる）"
   },
   {
    "a": "I036",
    "b": "I015",
    "p": "I028",
    "bp": "I008",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【電】"
    ],
    "cat": null,
    "note": "ホール・エルー法（コークスは炭素電極。氷晶石は溶融塩電解槽の中）"
   },
   {
    "a": "I012",
    "b": "I012",
    "p": "I028",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "再生地金（リサイクル）"
   },
   {
    "a": "I012",
    "b": "I040",
    "p": "I020",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I028",
    "b": "I025",
    "p": "I024",
    "bp": "I036",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "テルミット反応"
   },
   {
    "a": "I014",
    "b": "I015",
    "p": "I037",
    "bp": "I029",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【電】"
    ],
    "cat": null,
    "note": "電気炉"
   },
   {
    "a": "I037",
    "b": "I039",
    "p": "I053",
    "bp": "I020",
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I053",
    "b": null,
    "p": "I057",
    "bp": "I039",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "シーメンス法（高温で自動に起きる。水素も使う：簡略化）"
   },
   {
    "a": "I037",
    "b": "I019",
    "p": "I045",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I045",
    "b": "I017",
    "p": "I057",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "亜鉛で還元する方法"
   },
   {
    "a": "I017",
    "b": "I039",
    "p": "I020",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I017",
    "b": "I016",
    "p": "I068",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "できるのは器具（【電】の条件になる）"
   },
   {
    "a": "I025",
    "b": "I039",
    "p": "I047",
    "bp": "I009",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I024",
    "b": "I039",
    "p": "I046",
    "bp": "I020",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "I047",
    "b": "I026",
    "p": "I054",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "顔料（錯体）"
   },
   {
    "a": "I026",
    "b": "I019",
    "p": "I034",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "酸化"
   },
   {
    "a": "I034",
    "b": "I046",
    "p": "I054",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "ターンブルブルー（同じ物質）"
   }
  ],
  "goals": [
   {
    "name": "硝酸",
    "members": [
     "I055"
    ],
    "routes": [
     "アンモニアから（オストワルト法）",
     "窒素と酸素の放電から（ビルケランド・アイデ法）"
    ]
   },
   {
    "name": "硫酸",
    "members": [
     "I056"
    ],
    "routes": [
     "硫黄→二酸化硫黄→三酸化硫黄→硫酸",
     "黄鉄鉱・硫化水素→二酸化硫黄→（同じ）"
    ]
   },
   {
    "name": "鋼",
    "members": [
     "I050"
    ],
    "routes": [
     "一酸化炭素→銑鉄→鋼（溶鉱炉と転炉）",
     "水素で還元鉄→鋼（電気炉）"
    ]
   },
   {
    "name": "ソーダ石灰ガラス",
    "members": [
     "I052"
    ],
    "routes": [
     "炭酸ナトリウムをソルベー法で作る",
     "炭酸ナトリウムを水酸化ナトリウムと二酸化炭素で作る"
    ]
   },
   {
    "name": "さらし粉",
    "members": [
     "I051"
    ],
    "routes": [
     "食塩水の電気分解で出る塩素を使う",
     "塩化水素から塩素（二酸化マンガン／ディーコン法）"
    ]
   },
   {
    "name": "プルシアンブルー",
    "members": [
     "I054"
    ],
    "routes": [
     "鉄鉱石＋塩化水素→塩化鉄(III)→＋黄血塩",
     "赤血塩＋塩化鉄(II)（ターンブルブルー）"
    ]
   },
   {
    "name": "高純度ケイ素",
    "members": [
     "I057"
    ],
    "routes": [
     "シーメンス法（トリクロロシラン）",
     "四塩化ケイ素を亜鉛で還元"
    ]
   }
  ]
 },
 "poly": {
  "name": "高分子",
  "theme": "単量体を作り、つないで高分子にする。付加重合・縮合重合・開環重合、合成繊維・プラスチック・ゴム、日本発の高分子（ビニロン）、生分解性プラスチック、ケミカルリサイクル",
  "shelf": [
   "P001",
   "P008",
   "P009",
   "P075",
   "P076",
   "P095",
   "P096",
   "P097"
  ],
  "start": [
   "P001",
   "P001",
   "P001",
   "P001",
   "P001",
   "P097",
   "P096",
   "P095",
   "P075",
   "P008"
  ],
  "cards": [
   {
    "id": "P001",
    "name": "学内予算",
    "kind": "money",
    "role": "shelf",
    "cost": 1,
    "val": 1,
    "ops": [],
    "text": "研究費+1。"
   },
   {
    "id": "P002",
    "name": "クラウドファンディング",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 1,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "研究費+1。カードを1枚引く。"
   },
   {
    "id": "P003",
    "name": "企業との共同研究",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "sellprod",
      2
     ]
    ],
    "text": "研究費+2。自分の実験台の合成物（研究目標の成果物をのぞく）1枚を捨て札にしてよい。そうしたら研究費+2。"
   },
   {
    "id": "P004",
    "name": "学振特別研究員",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "研究費+2。カードを1枚引く。"
   },
   {
    "id": "P005",
    "name": "特許収入",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 1,
    "ops": [
     [
      "perpub",
      1
     ]
    ],
    "text": "研究費+1。自分が作った研究目標の物質1種類につき、研究費+1。"
   },
   {
    "id": "P006",
    "name": "研究助成財団",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "ifgoal",
      1
     ]
    ],
    "text": "研究費+2。自分の実験台に研究目標の成果物があれば、研究費+1。"
   },
   {
    "id": "P007",
    "name": "科研費",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 3,
    "ops": [],
    "text": "研究費+3。"
   },
   {
    "id": "P008",
    "name": "エチレン",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 2,
    "S": 1,
    "flags": [
     "burn"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【可燃】"
   },
   {
    "id": "P009",
    "name": "水",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P010",
    "name": "p-キシレン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P011",
    "name": "アクリロニトリル",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "poison:2"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒2】"
   },
   {
    "id": "P012",
    "name": "アセトン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P013",
    "name": "イソプレン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P014",
    "name": "カーバイド",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P015",
    "name": "カーボンブラック",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P016",
    "name": "シクロヘキサノール",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P017",
    "name": "スチレン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P018",
    "name": "フェノール",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "poison:1",
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】【腐食】"
   },
   {
    "id": "P019",
    "name": "ブタジエン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P020",
    "name": "プロペン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P021",
    "name": "ヘキサメチレンジアミン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【腐食】"
   },
   {
    "id": "P022",
    "name": "ヘキサメチレンテトラミン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P023",
    "name": "メタノール",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "burn",
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【可燃】【毒1】"
   },
   {
    "id": "P024",
    "name": "ラテックス",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P025",
    "name": "一酸化炭素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:2"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒2】"
   },
   {
    "id": "P026",
    "name": "乳酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P027",
    "name": "塩化チオニル",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode",
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【腐食】【毒1】"
   },
   {
    "id": "P028",
    "name": "塩化水素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【腐食】"
   },
   {
    "id": "P029",
    "name": "塩素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】"
   },
   {
    "id": "P030",
    "name": "水酸化ナトリウム",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [
     [
      "temp",
      1
     ]
    ],
    "turn": [],
    "stage": 0,
    "text": "【腐食】【出したとき】自分の温度を1段上げる。"
   },
   {
    "id": "P031",
    "name": "炭酸ジメチル",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P032",
    "name": "硝酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【腐食】"
   },
   {
    "id": "P033",
    "name": "硫黄",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P034",
    "name": "酢酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P035",
    "name": "酢酸ビニル",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P036",
    "name": "酸素",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "P037",
    "name": "1,2-ジクロロエタン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【毒1】（初めて作ると1点）"
   },
   {
    "id": "P038",
    "name": "アセチレン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "burn",
     "explode:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【可燃】【爆発1】（初めて作ると1点）"
   },
   {
    "id": "P039",
    "name": "スチレン・ブタジエンゴム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【低温でもろい】（初めて作ると1点）"
   },
   {
    "id": "P040",
    "name": "ニトリルゴム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 3,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【低温でもろい】【安定】（初めて作ると1点）"
   },
   {
    "id": "P041",
    "name": "ポリスチレン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 6,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【低温でもろい】（初めて作ると1点）"
   },
   {
    "id": "P042",
    "name": "ポリ酢酸ビニル",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 6,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【低温でもろい】（初めて作ると1点）"
   },
   {
    "id": "P043",
    "name": "天然ゴム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【低温でもろい】（初めて作ると1点）"
   },
   {
    "id": "P044",
    "name": "アジピン酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "P045",
    "name": "エチレンオキシド",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [
     "explode:1",
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【爆発1】【毒1】（初めて作ると2点）"
   },
   {
    "id": "P046",
    "name": "テレフタル酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "P047",
    "name": "テレフタル酸ジメチル",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "P048",
    "name": "ビスフェノールA",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【毒1】（初めて作ると2点）"
   },
   {
    "id": "P049",
    "name": "ホスゲン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [
     "poison:3"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【毒3】（初めて作ると2点）"
   },
   {
    "id": "P050",
    "name": "ホルムアルデヒド",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【毒1】（初めて作ると2点）"
   },
   {
    "id": "P051",
    "name": "ポリビニルアルコール",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 7,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【低温でもろい】（初めて作ると2点）"
   },
   {
    "id": "P052",
    "name": "ラクチド",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "P053",
    "name": "乳酸オリゴマー",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "P054",
    "name": "低密度ポリエチレン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 7,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【低温でもろい】（初めて作ると2点）"
   },
   {
    "id": "P055",
    "name": "塩化ビニル",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 3,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【毒1】（初めて作ると2点）"
   },
   {
    "id": "P056",
    "name": "炭酸ジフェニル",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "P057",
    "name": "配合ゴム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 5,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【低温でもろい】（初めて作ると2点）"
   },
   {
    "id": "P058",
    "name": "アジピン酸ジクロリド",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 2,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【腐食】（初めて作ると3点）"
   },
   {
    "id": "P059",
    "name": "エチレングリコール",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "P060",
    "name": "ナイロン66塩",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 9,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "P061",
    "name": "ポリイソプレン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 7,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【低温でもろい】（初めて作ると3点）"
   },
   {
    "id": "P062",
    "name": "ポリブタジエン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 7,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【低温でもろい】（初めて作ると3点）"
   },
   {
    "id": "P063",
    "name": "ポリプロピレン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 9,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【低温でもろい】（初めて作ると3点）"
   },
   {
    "id": "P064",
    "name": "ポリ乳酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 8,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [
     [
      "money",
      1
     ]
    ],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "【低温でもろい】【毎ターン】研究費+1。（初めて作ると3点）"
   },
   {
    "id": "P065",
    "name": "ポリ塩化ビニル",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 7,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "【低温でもろい】【安定】（初めて作ると3点）"
   },
   {
    "id": "P066",
    "name": "加硫ゴム",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "【低温でもろい】【安定】（初めて作ると3点）"
   },
   {
    "id": "P067",
    "name": "高密度ポリエチレン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 0,
    "S": 9,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "【低温でもろい】（初めて作ると3点）"
   },
   {
    "id": "P068",
    "name": "ナイロン66",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 6,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【低温でもろい】【安定】（初めて作ると4点）"
   },
   {
    "id": "P069",
    "name": "ノボラック",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "text": "（初めて作ると4点）"
   },
   {
    "id": "P070",
    "name": "ポリカーボネート",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 8,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【低温でもろい】【安定】（初めて作ると4点）"
   },
   {
    "id": "P071",
    "name": "レゾール",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "text": "（初めて作ると4点）"
   },
   {
    "id": "P072",
    "name": "ビニロン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 8,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 5,
    "pts": 5,
    "goal": true,
    "text": "【低温でもろい】【安定】（初めて作ると5点）"
   },
   {
    "id": "P073",
    "name": "ベークライト（フェノール樹脂）",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 8,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 5,
    "pts": 5,
    "goal": true,
    "text": "【低温でもろい】【安定】（初めて作ると5点）"
   },
   {
    "id": "P074",
    "name": "PET（ポリエチレンテレフタラート）",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 9,
    "flags": [
     "coldbrittle",
     "armor"
    ],
    "enter": [],
    "turn": [],
    "stage": 6,
    "pts": 6,
    "goal": true,
    "text": "【低温でもろい】【安定】（初めて作ると6点）"
   },
   {
    "id": "P075",
    "name": "ガスバーナー",
    "kind": "tool",
    "role": "shelf",
    "cost": 1,
    "S": 4,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段上げてよい（1ターンに1回）。"
   },
   {
    "id": "P076",
    "name": "氷浴",
    "kind": "tool",
    "role": "shelf",
    "cost": 1,
    "S": 4,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      -1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段下げてよい（1ターンに1回）。"
   },
   {
    "id": "P077",
    "name": "押出成形機",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 5,
    "tags": [],
    "turn": [
     [
      "shield",
      2
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の物質1枚の安定性+2（相手の次のターンの終わりまで）。"
   },
   {
    "id": "P078",
    "name": "還流冷却器",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 5,
    "tags": [
     "【還】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【還】"
   },
   {
    "id": "P079",
    "name": "ドラフトチャンバー",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 6,
    "tags": [],
    "turn": [],
    "flags": [
     "guard"
    ],
    "stage": 0,
    "text": "自分の物質が受ける攻撃のダメージ−1。"
   },
   {
    "id": "P080",
    "name": "減圧装置",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 5,
    "tags": [
     "【減】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【減】"
   },
   {
    "id": "P081",
    "name": "窒素置換装置",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 5,
    "tags": [
     "【不】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【不】"
   },
   {
    "id": "P082",
    "name": "紡糸装置",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 5,
    "tags": [],
    "turn": [],
    "flags": [
     "synth_draw"
    ],
    "stage": 0,
    "text": "合成したとき、カードを1枚引く（1ターンに1回）。"
   },
   {
    "id": "P083",
    "name": "重合反応器（オートクレーブ）",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 6,
    "tags": [
     "【圧】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【圧】"
   },
   {
    "id": "P084",
    "name": "スズ触媒",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "draw",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを2枚引く。"
   },
   {
    "id": "P085",
    "name": "塩基触媒",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "money",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】研究費+1。"
   },
   {
    "id": "P086",
    "name": "活性炭",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "heal",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】自分の物質1枚の受けたダメージをなくす。"
   },
   {
    "id": "P087",
    "name": "銀触媒",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "money",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】研究費+2。"
   },
   {
    "id": "P088",
    "name": "コバルト・マンガン触媒",
    "kind": "cat",
    "role": "buy",
    "cost": 3,
    "ops": [
     [
      "draw",
      1
     ],
     [
      "money",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを1枚引く。研究費+1。"
   },
   {
    "id": "P089",
    "name": "チーグラー・ナッタ触媒",
    "kind": "cat",
    "role": "buy",
    "cost": 3,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを1枚引く。"
   },
   {
    "id": "P090",
    "name": "三酸化アンチモン",
    "kind": "cat",
    "role": "buy",
    "cost": 3,
    "ops": [
     [
      "dmg",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】相手の物質か器具1枚に1ダメージ。"
   },
   {
    "id": "P091",
    "name": "塩化水銀(II)",
    "kind": "cat",
    "role": "buy",
    "cost": 3,
    "ops": [
     [
      "dmg",
      2
     ],
     [
      "selfdata",
      -1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】相手の物質か器具1枚に2ダメージ。自分の点-1（0より下にはならない）。"
   },
   {
    "id": "P092",
    "name": "塩化銅(II)",
    "kind": "cat",
    "role": "buy",
    "cost": 3,
    "ops": [
     [
      "draw",
      1
     ],
     [
      "money",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを1枚引く。研究費+1。"
   },
   {
    "id": "P093",
    "name": "塩化鉄(III)",
    "kind": "cat",
    "role": "buy",
    "cost": 4,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】相手の物質か器具1枚に2ダメージ。"
   },
   {
    "id": "P094",
    "name": "濃硫酸（酸触媒）",
    "kind": "cat",
    "role": "buy",
    "cost": 4,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】相手の物質か器具1枚に2ダメージ。"
   },
   {
    "id": "P095",
    "name": "共同研究",
    "kind": "exp",
    "role": "shelf",
    "cost": 1,
    "ops": [
     [
      "draw",
      1
     ],
     [
      "money",
      1
     ]
    ],
    "text": "カードを1枚引く。研究費+1。"
   },
   {
    "id": "P096",
    "name": "実験ノート",
    "kind": "exp",
    "role": "shelf",
    "cost": 2,
    "ops": [
     [
      "trash",
      1
     ],
     [
      "draw",
      2
     ]
    ],
    "text": "手札のカード1枚を廃棄してよい。カードを2枚引く。"
   },
   {
    "id": "P097",
    "name": "文献調査",
    "kind": "exp",
    "role": "shelf",
    "cost": 5,
    "ops": [
     [
      "search",
      1
     ]
    ],
    "text": "手札を1枚捨て札にする。そのかわり、自分の山札か捨て札から好きなカードを1枚選んで、手札に加える（捨てる手札がなければ使えない）。"
   },
   {
    "id": "P098",
    "name": "ケミカルリサイクル",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "recur",
      1
     ]
    ],
    "text": "捨て札の物質1枚を手札に戻す。"
   },
   {
    "id": "P099",
    "name": "ラジカル開始剤",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "draw",
      1
     ],
     [
      "money",
      1
     ]
    ],
    "text": "カードを1枚引く。研究費+1。"
   },
   {
    "id": "P100",
    "name": "実験事故",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "accident",
      2
     ]
    ],
    "text": "相手の実験台の物質が自分より2枚以上多ければ、相手の物質すべてに2ダメージ。"
   },
   {
    "id": "P101",
    "name": "延伸",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "buff",
      2
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "このターン、自分の物質1枚の反応性+2。カードを1枚引く。"
   },
   {
    "id": "P102",
    "name": "急冷",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tempopp",
      -1
     ]
    ],
    "text": "相手の温度を1段下げる（相手の物質が熱分解することもある）。"
   },
   {
    "id": "P103",
    "name": "架橋",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "shield",
      3
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "自分の物質1枚の安定性+3（相手の次のターンの終わりまで）。カードを1枚引く。"
   },
   {
    "id": "P104",
    "name": "紫外線劣化",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "dmgall",
      1
     ]
    ],
    "text": "相手の物質すべてに1ダメージ。"
   },
   {
    "id": "P105",
    "name": "触媒毒",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "catpoison",
      1
     ]
    ],
    "text": "相手の次のターン、相手は触媒が必要な合成ができない。"
   },
   {
    "id": "P106",
    "name": "過熱",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tempopp",
      1
     ]
    ],
    "text": "相手の温度を1段上げる（相手の物質が熱分解することもある）。"
   },
   {
    "id": "P107",
    "name": "加水分解",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "相手の物質か器具1枚に2ダメージ。"
   },
   {
    "id": "P108",
    "name": "可塑剤",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "相手の物質か器具1枚に2ダメージ。"
   },
   {
    "id": "P109",
    "name": "解重合",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      3
     ]
    ],
    "text": "相手の物質か器具1枚に3ダメージ。"
   }
  ],
  "rx": [
   {
    "a": "P008",
    "b": "P008",
    "p": "P054",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【圧】"
    ],
    "cat": null,
    "note": "高圧法（ラジカル重合）"
   },
   {
    "a": "P008",
    "b": "P008",
    "p": "P067",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [
     "【不】"
    ],
    "cat": "P089",
    "note": "同じ材料でも触媒で別のものになる"
   },
   {
    "a": "P054",
    "b": null,
    "p": "P008",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解（ケミカルリサイクル：簡略化）"
   },
   {
    "a": "P067",
    "b": null,
    "p": "P008",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解（ケミカルリサイクル：簡略化）"
   },
   {
    "a": "P020",
    "b": "P020",
    "p": "P063",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [
     "【不】"
    ],
    "cat": "P089",
    "note": ""
   },
   {
    "a": "P063",
    "b": null,
    "p": "P020",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解（ケミカルリサイクル：簡略化）"
   },
   {
    "a": "P017",
    "b": "P017",
    "p": "P041",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "P041",
    "b": null,
    "p": "P017",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解（単量体に戻りやすい）"
   },
   {
    "a": "P008",
    "b": "P029",
    "p": "P037",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "P008",
    "b": "P028",
    "p": "P037",
    "bp": "P009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "P092",
    "note": "オキシ塩素化（副生成物の塩化水素を使う。酸素も使う：簡略化）"
   },
   {
    "a": "P037",
    "b": null,
    "p": "P055",
    "bp": "P028",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "熱分解"
   },
   {
    "a": "P014",
    "b": "P009",
    "p": "P038",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "カーバイド法（日本の化学工業を支えた）（水酸化カルシウムもできる：簡略化）"
   },
   {
    "a": "P038",
    "b": "P028",
    "p": "P055",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": "P091",
    "note": "昔の作り方"
   },
   {
    "a": "P055",
    "b": "P055",
    "p": "P065",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "P024",
    "b": "P034",
    "p": "P043",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "酸で固める"
   },
   {
    "a": "P017",
    "b": "P019",
    "p": "P039",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "低温の乳化重合"
   },
   {
    "a": "P019",
    "b": "P019",
    "p": "P062",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [
     "【不】"
    ],
    "cat": "P089",
    "note": ""
   },
   {
    "a": "P019",
    "b": "P011",
    "p": "P040",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "油に強いゴム"
   },
   {
    "a": "P013",
    "b": "P013",
    "p": "P061",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [
     "【不】"
    ],
    "cat": "P089",
    "note": "合成天然ゴム"
   },
   {
    "a": "P043",
    "b": "P015",
    "p": "P057",
    "bp": null,
    "heat": 0,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "補強剤を練りこむ"
   },
   {
    "a": "P039",
    "b": "P015",
    "p": "P057",
    "bp": null,
    "heat": 0,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "タイヤのゴム"
   },
   {
    "a": "P062",
    "b": "P015",
    "p": "P057",
    "bp": null,
    "heat": 0,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "P061",
    "b": "P015",
    "p": "P057",
    "bp": null,
    "heat": 0,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "P040",
    "b": "P015",
    "p": "P057",
    "bp": null,
    "heat": 0,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "P057",
    "b": "P033",
    "p": "P066",
    "bp": null,
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "加硫（硫黄で橋をかける）"
   },
   {
    "a": "P008",
    "b": "P036",
    "p": "P045",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "P087",
    "note": ""
   },
   {
    "a": "P045",
    "b": "P009",
    "p": "P059",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "P010",
    "b": "P036",
    "p": "P046",
    "bp": "P009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "P088",
    "note": "空気で酸化"
   },
   {
    "a": "P010",
    "b": "P023",
    "p": "P047",
    "bp": "P009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "P088",
    "note": "酸化とエステル化を合わせた方法（酸素も使う：簡略化）"
   },
   {
    "a": "P046",
    "b": "P059",
    "p": "P074",
    "bp": "P009",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【減】"
    ],
    "cat": null,
    "note": "縮合重合"
   },
   {
    "a": "P047",
    "b": "P059",
    "p": "P074",
    "bp": "P023",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【減】"
    ],
    "cat": null,
    "note": "エステル交換"
   },
   {
    "a": "P074",
    "b": "P009",
    "p": "P046",
    "bp": "P059",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【圧】"
    ],
    "cat": null,
    "note": "ケミカルリサイクル（加水分解）"
   },
   {
    "a": "P074",
    "b": "P030",
    "p": "P046",
    "bp": "P059",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "ケミカルリサイクル（アルカリで加水分解：簡略化）"
   },
   {
    "a": "P074",
    "b": "P023",
    "p": "P047",
    "bp": "P059",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【圧】"
    ],
    "cat": null,
    "note": "ケミカルリサイクル（メタノール分解）"
   },
   {
    "a": "P016",
    "b": "P032",
    "p": "P044",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": null,
    "note": "硝酸で酸化"
   },
   {
    "a": "P044",
    "b": "P021",
    "p": "P060",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "中和でできる塩"
   },
   {
    "a": "P060",
    "b": null,
    "p": "P068",
    "bp": "P009",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【減】"
    ],
    "cat": null,
    "note": "加熱で縮合重合（高温で自動に起きる）"
   },
   {
    "a": "P044",
    "b": "P027",
    "p": "P058",
    "bp": "P028",
    "heat": 0,
    "temp": [
     1,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": null,
    "note": ""
   },
   {
    "a": "P058",
    "b": "P021",
    "p": "P068",
    "bp": "P028",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "界面重合"
   },
   {
    "a": "P035",
    "b": "P035",
    "p": "P042",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "P042",
    "b": "P030",
    "p": "P051",
    "bp": "P034",
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "けん化"
   },
   {
    "a": "P042",
    "b": "P023",
    "p": "P051",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": "P085",
    "note": "メタノリシス（工業の作り方）（酢酸メチルもできる：簡略化）"
   },
   {
    "a": "P023",
    "b": "P036",
    "p": "P050",
    "bp": "P009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "P087",
    "note": ""
   },
   {
    "a": "P051",
    "b": "P050",
    "p": "P072",
    "bp": "P009",
    "heat": 0,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": "P094",
    "note": "アセタール化（桜田一郎）"
   },
   {
    "a": "P018",
    "b": "P050",
    "p": "P069",
    "bp": "P009",
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": "P094",
    "note": ""
   },
   {
    "a": "P018",
    "b": "P050",
    "p": "P071",
    "bp": "P009",
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": "P085",
    "note": "同じ材料でも触媒で別のものになる"
   },
   {
    "a": "P069",
    "b": "P022",
    "p": "P073",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "硬化剤で硬化（アンモニアもできる：簡略化）"
   },
   {
    "a": "P071",
    "b": null,
    "p": "P073",
    "bp": "P009",
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "高温で自動的に硬化"
   },
   {
    "a": "P026",
    "b": "P026",
    "p": "P053",
    "bp": "P009",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【減】"
    ],
    "cat": null,
    "note": ""
   },
   {
    "a": "P053",
    "b": "P053",
    "p": "P064",
    "bp": "P009",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【減】"
    ],
    "cat": null,
    "note": "直接重合（日本で開発された方法）"
   },
   {
    "a": "P026",
    "b": "P026",
    "p": "P052",
    "bp": "P009",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【減】"
    ],
    "cat": null,
    "note": "環状の二量体"
   },
   {
    "a": "P052",
    "b": "P052",
    "p": "P064",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": "P084",
    "note": "開環重合"
   },
   {
    "a": "P018",
    "b": "P012",
    "p": "P048",
    "bp": "P009",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": "P094",
    "note": ""
   },
   {
    "a": "P025",
    "b": "P029",
    "p": "P049",
    "bp": null,
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": "P086",
    "note": "毒性が強い"
   },
   {
    "a": "P048",
    "b": "P049",
    "p": "P070",
    "bp": "P028",
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "界面法"
   },
   {
    "a": "P031",
    "b": "P018",
    "p": "P056",
    "bp": "P023",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": "P085",
    "note": "ホスゲンを使わない方法"
   },
   {
    "a": "P048",
    "b": "P056",
    "p": "P070",
    "bp": "P018",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【減】"
    ],
    "cat": null,
    "note": "溶融法"
   }
  ],
  "goals": [
   {
    "name": "PET（ポリエチレンテレフタラート）",
    "members": [
     "P074"
    ],
    "routes": [
     "テレフタル酸＋エチレングリコール",
     "テレフタル酸ジメチル＋エチレングリコール"
    ]
   },
   {
    "name": "ナイロン66",
    "members": [
     "P068"
    ],
    "routes": [
     "ナイロン66塩を作って加熱",
     "アジピン酸ジクロリドで界面重合"
    ]
   },
   {
    "name": "ビニロン",
    "members": [
     "P072"
    ],
    "routes": [
     "ポリ酢酸ビニルをけん化",
     "ポリ酢酸ビニルをメタノリシス"
    ]
   },
   {
    "name": "加硫ゴム",
    "members": [
     "P066"
    ],
    "routes": [
     "天然ゴム（ラテックスを固める）",
     "合成ゴム（SBR・ポリブタジエン・ポリイソプレン・ニトリルゴム）"
    ]
   },
   {
    "name": "ベークライト（フェノール樹脂）",
    "members": [
     "P073"
    ],
    "routes": [
     "ノボラック（酸触媒）から",
     "レゾール（塩基触媒）から"
    ]
   },
   {
    "name": "ポリ乳酸",
    "members": [
     "P064"
    ],
    "routes": [
     "乳酸オリゴマーを経由（直接重合）",
     "ラクチドの開環重合"
    ]
   },
   {
    "name": "ポリカーボネート",
    "members": [
     "P070"
    ],
    "routes": [
     "ホスゲン法",
     "炭酸ジフェニル法"
    ]
   },
   {
    "name": "ポリ塩化ビニル",
    "members": [
     "P065"
    ],
    "routes": [
     "塩化ビニルをエチレンから作る",
     "塩化ビニルをカーバイドから作る"
    ]
   }
  ]
 },
 "org": {
  "name": "有機",
  "theme": "官能基の付けかえ。工業原料（フェノール・アニリン・ニトロトルエン）から3段で、医薬品（アスピリン・アセトアミノフェン・ベンゾカイン）、染料（アゾ染料・インジゴ）、香料（サリチル酸メチル）を作る",
  "shelf": [
   "O001",
   "O008",
   "O009",
   "O010",
   "O011",
   "O050",
   "O051",
   "O061",
   "O062",
   "O063"
  ],
  "start": [
   "O001",
   "O001",
   "O001",
   "O001",
   "O001",
   "O063",
   "O062",
   "O061",
   "O050",
   "O010"
  ],
  "cards": [
   {
    "id": "O001",
    "name": "学内予算",
    "kind": "money",
    "role": "shelf",
    "cost": 1,
    "val": 1,
    "ops": [],
    "text": "研究費+1。"
   },
   {
    "id": "O002",
    "name": "クラウドファンディング",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 1,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "研究費+1。カードを1枚引く。"
   },
   {
    "id": "O003",
    "name": "企業との共同研究",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "sellprod",
      2
     ]
    ],
    "text": "研究費+2。自分の実験台の合成物（研究目標の成果物をのぞく）1枚を捨て札にしてよい。そうしたら研究費+2。"
   },
   {
    "id": "O004",
    "name": "学振特別研究員",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "draw",
      1
     ]
    ],
    "text": "研究費+2。カードを1枚引く。"
   },
   {
    "id": "O005",
    "name": "特許収入",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 1,
    "ops": [
     [
      "perpub",
      1
     ]
    ],
    "text": "研究費+1。自分が作った研究目標の物質1種類につき、研究費+1。"
   },
   {
    "id": "O006",
    "name": "研究助成財団",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 2,
    "ops": [
     [
      "ifgoal",
      1
     ]
    ],
    "text": "研究費+2。自分の実験台に研究目標の成果物があれば、研究費+1。"
   },
   {
    "id": "O007",
    "name": "科研費",
    "kind": "money",
    "role": "buy",
    "cost": 3,
    "val": 3,
    "ops": [],
    "text": "研究費+3。"
   },
   {
    "id": "O008",
    "name": "水",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "O009",
    "name": "水素",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 2,
    "S": 1,
    "flags": [
     "burn"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【可燃】"
   },
   {
    "id": "O010",
    "name": "酢酸",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "O011",
    "name": "酸素",
    "kind": "mat",
    "role": "shelf",
    "cost": 1,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "O012",
    "name": "ドライアイス（二酸化炭素）",
    "kind": "mat",
    "role": "buy",
    "cost": 1,
    "R": 0,
    "S": 4,
    "flags": [],
    "enter": [
     [
      "temp",
      -1
     ]
    ],
    "turn": [],
    "stage": 0,
    "text": "【出したとき】自分の温度を1段下げる。"
   },
   {
    "id": "O013",
    "name": "2-ナフトール",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "O014",
    "name": "N,N-ジメチルアニリン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "O015",
    "name": "p-ニトロトルエン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【低温でもろい】"
   },
   {
    "id": "O016",
    "name": "アニリン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】"
   },
   {
    "id": "O017",
    "name": "エチレン",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "burn"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【可燃】"
   },
   {
    "id": "O018",
    "name": "クロロ酢酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【腐食】"
   },
   {
    "id": "O019",
    "name": "フェノール",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "poison:1",
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】【腐食】"
   },
   {
    "id": "O020",
    "name": "メタノール",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "burn",
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【可燃】【毒1】"
   },
   {
    "id": "O021",
    "name": "亜硝酸ナトリウム",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【毒1】"
   },
   {
    "id": "O022",
    "name": "塩化チオニル",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode",
     "poison:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【腐食】【毒1】"
   },
   {
    "id": "O023",
    "name": "水酸化ナトリウム",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [
     [
      "temp",
      1
     ]
    ],
    "turn": [],
    "stage": 0,
    "text": "【腐食】【出したとき】自分の温度を1段上げる。"
   },
   {
    "id": "O024",
    "name": "炭酸ジメチル",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 1,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "O025",
    "name": "硝酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【腐食】"
   },
   {
    "id": "O026",
    "name": "硫酸",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [
     [
      "temp",
      1
     ]
    ],
    "turn": [],
    "stage": 0,
    "text": "【腐食】【出したとき】自分の温度を1段上げる。"
   },
   {
    "id": "O027",
    "name": "過マンガン酸カリウム",
    "kind": "mat",
    "role": "buy",
    "cost": 2,
    "R": 2,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": ""
   },
   {
    "id": "O028",
    "name": "ナトリウムアミド",
    "kind": "mat",
    "role": "buy",
    "cost": 3,
    "R": 2,
    "S": 1,
    "flags": [
     "explode:1"
    ],
    "enter": [],
    "turn": [],
    "stage": 0,
    "text": "【爆発1】"
   },
   {
    "id": "O029",
    "name": "N-フェニルグリシン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "O030",
    "name": "p-ニトロフェノール",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 2,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【低温でもろい】（初めて作ると1点）"
   },
   {
    "id": "O031",
    "name": "スルファニル酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 1,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "O032",
    "name": "ナトリウムフェノキシド",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 2,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "（初めて作ると1点）"
   },
   {
    "id": "O033",
    "name": "無水酢酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 1,
    "pts": 1,
    "text": "【腐食】（初めて作ると1点）"
   },
   {
    "id": "O034",
    "name": "p-ニトロ安息香酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 3,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【低温でもろい】（初めて作ると2点）"
   },
   {
    "id": "O035",
    "name": "インドキシル",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "（初めて作ると2点）"
   },
   {
    "id": "O036",
    "name": "スルファニル酸のジアゾニウム塩",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 1,
    "flags": [
     "explode:2",
     "hotweak"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【爆発2】【熱に弱い】（初めて作ると2点）"
   },
   {
    "id": "O037",
    "name": "塩化アセチル",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 1,
    "flags": [
     "corrode"
    ],
    "enter": [],
    "turn": [],
    "stage": 2,
    "pts": 2,
    "text": "【腐食】（初めて作ると2点）"
   },
   {
    "id": "O038",
    "name": "インジゴ",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "O039",
    "name": "エタノール",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 3,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "O040",
    "name": "オレンジII",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "O041",
    "name": "サリチル酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 3,
    "pts": 3,
    "text": "（初めて作ると3点）"
   },
   {
    "id": "O042",
    "name": "メチルオレンジ",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 5,
    "flags": [],
    "enter": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "stage": 3,
    "pts": 3,
    "goal": true,
    "text": "【毎ターン】カードを1枚引く。（初めて作ると3点）"
   },
   {
    "id": "O043",
    "name": "p-アミノフェノール",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 4,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 4,
    "pts": 4,
    "text": "（初めて作ると4点）"
   },
   {
    "id": "O044",
    "name": "アスピリン（アセチルサリチル酸）",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "stage": 4,
    "pts": 4,
    "goal": true,
    "text": "【毎ターン】カードを1枚引く。（初めて作ると4点）"
   },
   {
    "id": "O045",
    "name": "p-アミノ安息香酸",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 2,
    "S": 8,
    "flags": [],
    "enter": [],
    "turn": [],
    "stage": 5,
    "pts": 5,
    "text": "（初めて作ると5点）"
   },
   {
    "id": "O046",
    "name": "アセトアミノフェン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "stage": 5,
    "pts": 5,
    "goal": true,
    "text": "【毎ターン】カードを1枚引く。（初めて作ると5点）"
   },
   {
    "id": "O047",
    "name": "サリチル酸メチル（冬緑油）",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 3,
    "S": 6,
    "flags": [],
    "enter": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "stage": 5,
    "pts": 5,
    "goal": true,
    "text": "【毎ターン】カードを1枚引く。（初めて作ると5点）"
   },
   {
    "id": "O048",
    "name": "p-ニトロ安息香酸エチル",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 5,
    "flags": [
     "coldbrittle"
    ],
    "enter": [],
    "turn": [],
    "stage": 6,
    "pts": 6,
    "text": "【低温でもろい】（初めて作ると6点）"
   },
   {
    "id": "O049",
    "name": "ベンゾカイン",
    "kind": "mat",
    "role": "made",
    "cost": null,
    "R": 4,
    "S": 8,
    "flags": [],
    "enter": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "stage": 8,
    "pts": 8,
    "goal": true,
    "text": "【毎ターン】カードを1枚引く。（初めて作ると8点）"
   },
   {
    "id": "O050",
    "name": "ガスバーナー",
    "kind": "tool",
    "role": "shelf",
    "cost": 1,
    "S": 4,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段上げてよい（1ターンに1回）。"
   },
   {
    "id": "O051",
    "name": "氷浴",
    "kind": "tool",
    "role": "shelf",
    "cost": 1,
    "S": 4,
    "tags": [],
    "turn": [
     [
      "temp_opt",
      -1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】自分の温度を1段下げてよい（1ターンに1回）。"
   },
   {
    "id": "O052",
    "name": "ロータリーエバポレーター",
    "kind": "tool",
    "role": "buy",
    "cost": 2,
    "S": 5,
    "tags": [],
    "turn": [
     [
      "draw",
      1
     ]
    ],
    "flags": [],
    "stage": 0,
    "text": "【毎ターン】カードを1枚引く。"
   },
   {
    "id": "O053",
    "name": "ドラフトチャンバー",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 6,
    "tags": [],
    "turn": [],
    "flags": [
     "guard"
    ],
    "stage": 0,
    "text": "自分の物質が受ける攻撃のダメージ−1。"
   },
   {
    "id": "O054",
    "name": "分液ろうと",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 4,
    "tags": [],
    "turn": [],
    "flags": [
     "byp_hand"
    ],
    "stage": 0,
    "text": "合成で出た副生成物は、捨て札ではなく手札に入る。"
   },
   {
    "id": "O055",
    "name": "還流冷却器",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 5,
    "tags": [
     "【還】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【還】"
   },
   {
    "id": "O056",
    "name": "高圧反応器（オートクレーブ）",
    "kind": "tool",
    "role": "buy",
    "cost": 3,
    "S": 6,
    "tags": [
     "【圧】"
    ],
    "turn": [],
    "flags": [],
    "stage": 0,
    "text": "【圧】"
   },
   {
    "id": "O057",
    "name": "ニッケル（ラネーニッケル）",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "draw",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを2枚引く。"
   },
   {
    "id": "O058",
    "name": "パラジウム触媒",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "draw",
      2
     ],
     [
      "money",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】カードを2枚引く。研究費+1。"
   },
   {
    "id": "O059",
    "name": "リン酸",
    "kind": "cat",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "money",
      1
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】研究費+1。"
   },
   {
    "id": "O060",
    "name": "濃硫酸（酸触媒）",
    "kind": "cat",
    "role": "buy",
    "cost": 4,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "合成の条件になる（手札から見せる。見せたら捨て札へ）。または【使う】相手の物質か器具1枚に2ダメージ。"
   },
   {
    "id": "O061",
    "name": "共同研究",
    "kind": "exp",
    "role": "shelf",
    "cost": 1,
    "ops": [
     [
      "draw",
      1
     ],
     [
      "money",
      1
     ]
    ],
    "text": "カードを1枚引く。研究費+1。"
   },
   {
    "id": "O062",
    "name": "実験ノート",
    "kind": "exp",
    "role": "shelf",
    "cost": 2,
    "ops": [
     [
      "trash",
      1
     ],
     [
      "draw",
      2
     ]
    ],
    "text": "手札のカード1枚を廃棄してよい。カードを2枚引く。"
   },
   {
    "id": "O063",
    "name": "文献調査",
    "kind": "exp",
    "role": "shelf",
    "cost": 5,
    "ops": [
     [
      "search",
      1
     ]
    ],
    "text": "手札を1枚捨て札にする。そのかわり、自分の山札か捨て札から好きなカードを1枚選んで、手札に加える（捨てる手札がなければ使えない）。"
   },
   {
    "id": "O064",
    "name": "カラムクロマトグラフィー",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tutor",
      1
     ]
    ],
    "text": "山札か捨て札から物質1枚を選んで手札に加える。"
   },
   {
    "id": "O065",
    "name": "ラジカル反応",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "dmgall",
      1
     ]
    ],
    "text": "相手の物質すべてに1ダメージ。"
   },
   {
    "id": "O066",
    "name": "保護基をつける",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "shield",
      3
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "自分の物質1枚の安定性+3（相手の次のターンの終わりまで）。カードを1枚引く。"
   },
   {
    "id": "O067",
    "name": "再結晶",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "trash",
      1
     ],
     [
      "draw",
      1
     ]
    ],
    "text": "手札のカード1枚を廃棄してよい。カードを1枚引く。"
   },
   {
    "id": "O068",
    "name": "実験事故",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "accident",
      2
     ]
    ],
    "text": "相手の実験台の物質が自分より2枚以上多ければ、相手の物質すべてに2ダメージ。"
   },
   {
    "id": "O069",
    "name": "急冷",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tempopp",
      -1
     ]
    ],
    "text": "相手の温度を1段下げる（相手の物質が熱分解することもある）。"
   },
   {
    "id": "O070",
    "name": "脱水",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "money",
      2
     ]
    ],
    "text": "研究費+2。"
   },
   {
    "id": "O071",
    "name": "蒸留",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "draw",
      2
     ]
    ],
    "text": "カードを2枚引く。"
   },
   {
    "id": "O072",
    "name": "触媒毒",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "catpoison",
      1
     ]
    ],
    "text": "相手の次のターン、相手は触媒が必要な合成ができない。"
   },
   {
    "id": "O073",
    "name": "過熱",
    "kind": "exp",
    "role": "buy",
    "cost": 1,
    "ops": [
     [
      "tempopp",
      1
     ]
    ],
    "text": "相手の温度を1段上げる（相手の物質が熱分解することもある）。"
   },
   {
    "id": "O074",
    "name": "加水分解",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      2
     ]
    ],
    "text": "相手の物質か器具1枚に2ダメージ。"
   },
   {
    "id": "O075",
    "name": "求核置換",
    "kind": "exp",
    "role": "buy",
    "cost": 2,
    "ops": [
     [
      "dmg",
      3
     ]
    ],
    "text": "相手の物質か器具1枚に3ダメージ。"
   }
  ],
  "rx": [
   {
    "a": "O017",
    "b": "O008",
    "p": "O039",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【圧】"
    ],
    "cat": "O059",
    "note": ""
   },
   {
    "a": "O010",
    "b": "O010",
    "p": "O033",
    "bp": "O008",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "脱水（簡略化）"
   },
   {
    "a": "O010",
    "b": "O022",
    "p": "O037",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": null,
    "note": "酸塩化物（塩化水素・二酸化硫黄も出る：簡略化）"
   },
   {
    "a": "O019",
    "b": "O023",
    "p": "O032",
    "bp": "O008",
    "heat": 1,
    "temp": [
     0,
     2
    ],
    "tags": [],
    "cat": null,
    "note": ""
   },
   {
    "a": "O032",
    "b": "O012",
    "p": "O041",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【圧】"
    ],
    "cat": null,
    "note": "コルベ・シュミット反応"
   },
   {
    "a": "O041",
    "b": "O033",
    "p": "O044",
    "bp": "O010",
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "解熱鎮痛薬"
   },
   {
    "a": "O041",
    "b": "O037",
    "p": "O044",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "塩化水素も出る：簡略化"
   },
   {
    "a": "O041",
    "b": "O020",
    "p": "O047",
    "bp": "O008",
    "heat": 0,
    "temp": [
     1,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": "O060",
    "note": "フィッシャーのエステル化"
   },
   {
    "a": "O041",
    "b": "O024",
    "p": "O047",
    "bp": "O020",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": null,
    "note": "炭酸ジメチルでメチル化（二酸化炭素も出る：簡略化）"
   },
   {
    "a": "O019",
    "b": "O025",
    "p": "O030",
    "bp": "O008",
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "o-体もできる：簡略化"
   },
   {
    "a": "O030",
    "b": "O009",
    "p": "O043",
    "bp": "O008",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [
     "【圧】"
    ],
    "cat": "O057",
    "note": ""
   },
   {
    "a": "O043",
    "b": "O033",
    "p": "O046",
    "bp": "O010",
    "heat": 1,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "解熱鎮痛薬"
   },
   {
    "a": "O043",
    "b": "O037",
    "p": "O046",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "塩化水素も出る：簡略化"
   },
   {
    "a": "O016",
    "b": "O026",
    "p": "O031",
    "bp": "O008",
    "heat": 0,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "スルホン化"
   },
   {
    "a": "O031",
    "b": "O021",
    "p": "O036",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     0
    ],
    "tags": [],
    "cat": null,
    "note": "ジアゾ化（5℃以下）"
   },
   {
    "a": "O036",
    "b": "O014",
    "p": "O042",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "ジアゾカップリング（pH指示薬）"
   },
   {
    "a": "O036",
    "b": "O013",
    "p": "O040",
    "bp": null,
    "heat": 1,
    "temp": [
     0,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "ジアゾカップリング（羊毛を染める染料）"
   },
   {
    "a": "O016",
    "b": "O018",
    "p": "O029",
    "bp": null,
    "heat": 0,
    "temp": [
     1,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "塩化水素も出る：簡略化"
   },
   {
    "a": "O029",
    "b": "O023",
    "p": "O035",
    "bp": "O008",
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "アルカリ融解（ホイマンの合成）"
   },
   {
    "a": "O029",
    "b": "O028",
    "p": "O035",
    "bp": null,
    "heat": -1,
    "temp": [
     2,
     2
    ],
    "tags": [],
    "cat": null,
    "note": "ナトリウムアミドで融解（工業の改良法）"
   },
   {
    "a": "O035",
    "b": "O011",
    "p": "O038",
    "bp": "O008",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [],
    "cat": null,
    "note": "空気で酸化（青い染料）"
   },
   {
    "a": "O015",
    "b": "O027",
    "p": "O034",
    "bp": null,
    "heat": 1,
    "temp": [
     2,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": null,
    "note": "側鎖の酸化"
   },
   {
    "a": "O034",
    "b": "O009",
    "p": "O045",
    "bp": "O008",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [
     "【圧】"
    ],
    "cat": "O058",
    "note": ""
   },
   {
    "a": "O045",
    "b": "O039",
    "p": "O049",
    "bp": "O008",
    "heat": 0,
    "temp": [
     1,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": "O060",
    "note": "局所麻酔薬"
   },
   {
    "a": "O034",
    "b": "O039",
    "p": "O048",
    "bp": "O008",
    "heat": 0,
    "temp": [
     1,
     2
    ],
    "tags": [
     "【還】"
    ],
    "cat": "O060",
    "note": ""
   },
   {
    "a": "O048",
    "b": "O009",
    "p": "O049",
    "bp": "O008",
    "heat": 1,
    "temp": [
     1,
     1
    ],
    "tags": [
     "【圧】"
    ],
    "cat": "O058",
    "note": ""
   }
  ],
  "goals": [
   {
    "name": "アスピリン（アセチルサリチル酸）",
    "members": [
     "O044"
    ],
    "routes": [
     "無水酢酸でアセチル化",
     "塩化アセチルでアセチル化"
    ]
   },
   {
    "name": "サリチル酸メチル（冬緑油）",
    "members": [
     "O047"
    ],
    "routes": [
     "メタノールでエステル化（酸触媒）",
     "炭酸ジメチルでメチル化"
    ]
   },
   {
    "name": "アセトアミノフェン",
    "members": [
     "O046"
    ],
    "routes": [
     "無水酢酸でアセチル化",
     "塩化アセチルでアセチル化"
    ]
   },
   {
    "name": "アゾ染料（どちらでもよい）",
    "members": [
     "O042",
     "O040"
    ],
    "routes": [
     "メチルオレンジ（N,N-ジメチルアニリンとつなぐ）",
     "オレンジII（2-ナフトールとつなぐ）"
    ]
   },
   {
    "name": "インジゴ",
    "members": [
     "O038"
    ],
    "routes": [
     "水酸化ナトリウムで融解",
     "ナトリウムアミドで融解"
    ]
   },
   {
    "name": "ベンゾカイン",
    "members": [
     "O049"
    ],
    "routes": [
     "還元してからエステル化",
     "エステル化してから還元"
    ]
   }
  ]
 }
};
