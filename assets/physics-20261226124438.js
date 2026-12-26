import {
  CHEM_ON,
  CHEM_FIELD_IDS,
  DISCOVERIES_PER_FIELD,
  FIELD_NAMES,
  fieldTable,
  fieldsForPlayers as fieldsForPlayersAll,
  OFF_FIELD_IDS,
} from "./fields-20261226124438.js";
import * as LB from "./lab-20261226124438.js";
import {
  CpuPlayer,
  DIFFICULTY_TO_LEVEL,
  GENERAL_LEVELS,
  GENERAL_LEVEL_TITLES,
  createCpu,
  featureNames,
  featureVector,
  levelCount,
  levelTitles,
  predictWinChance,
} from "./cpu-20261226124438.js";
import {
  c as ee,
  currentUserId,
  i as w,
  n as te,
  o as ne,
  r as re,
  supabase,
  t as ie,
} from "./main-20261226124438.js";
import {
  clientId,
  createRoom,
  fetchActions,
  fetchActionsAfter,
  fetchMyRooms,
  fetchRoom,
  insertAction,
  joinRoom,
  startRoom,
  subscribeRoom,
  voidRoom,
} from "./net-20261226124438.js";
import {
  BUY_LIMITS,
  FIELD_WIN_DATA,
  Game,
  RULES_VERSION,
  recommendedDeck,
  seatStartJ,
  starterCardLimits,
  starterDeck,
  deckComboProblem,
} from "./rules-20261226124438.js";
import { renderSong } from "./music-20261226124438.js";
import { DEFAULT_SOUND_STYLE, SOUND_STYLES, renderSound, soundNames } from "./sounds-20261226124438.js";
import {
  CARD_FIELD_IDS,
  DISCOVERY_IDS as ALL_DISCOVERY_IDS,
  SUPPLY_IDS,
  activeCardIds,
  TYPE_NAMES,
  cardMap,
  cardHTML,
  CARD_DESIGNS,
  applyCardLook,
  ensureArtDefs,
  escapeHTML,
  getCard,
  hasFlag,
  hiddenCardIds,
  isDecayCard,
  isUnitCard,
  mergedIdOf,
  orgUnitName,
  withGroups,
  polyDotsHTML,
  IN_ION,
  IN_PPT,
  IN_GAS,
  polyChainId,
  discWord,
  typeName,
  miniCardHTML,
  namedFindPairs,
  pairKey,
  pileHTML,
} from "./view-20261226124438.js";
import * as IU from "./inorg-ui-20261226124438.js";
import * as EU from "./echem-ui-20261226124438.js";
import { ecIsMetal } from "./echem-20261226124438.js";
import * as KU from "./kinetics-ui-20261226124438.js";
import * as SU from "./sugar-ui-20261226124438.js";
import { knIsSub } from "./kinetics-20261226124438.js";
import { inCands, inIdOf } from "./inorg-20261226124438.js";
// 2つのラボ（lab-split2【2】【3】）：画面に出す分野・大発見・アプリの名前は、今いるラボの物だけ（fields.js の一覧は全分野のまま。試験と CPU が使う）
var FIELDS = LB.LAB_FIELDS,
  FIELD_IDS = LB.LAB_FIELD_IDS,
  FIELD_COUNT = FIELDS.length,
  FIELD_COUNT_WORD = FIELD_COUNT < 10 ? `${FIELD_COUNT}つ` : `${FIELD_COUNT}`,
  fieldsForPlayers = (n, ids = FIELD_IDS) => fieldsForPlayersAll(n, ids.filter(LB.inLab)),
  DISCOVERY_IDS = ALL_DISCOVERY_IDS.filter((id) => LB.inLab(getCard(id).field.split(`+`)[0])),
  DISCOVERY_TOTAL = LB.labDiscoveryTotal(),
  DISCOVERY_NOTE = FIELDS.filter((f) => f.discs).map((f) => `${f.name}は2つの派で各${DISCOVERIES_PER_FIELD}種、全部で${f.discs}種`).join(`、`),
  APP_NAME = LB.THIS_LAB.name,
  APP_TAG = LB.THIS_LAB.tag;
// 電気化学：選ぶときの案内（% は数）
var EC_PROMPT = {
  ec_metal: `<b>組む</b>実験台の金属をタップ（上に、できる電池の力/耐久）。手札の金属と組むときは下のボタン。`,
  ec_swap_pos: `<b>正極を入れかえる</b>自分の電池をタップしてください。`,
  ec_plate: `<b>受けるダメージを−1する</b>自分の電池か器具をタップしてください（次の相手のターンの終わりまで）。`,
  ec_melt: `<b>負極を%溶かす</b>相手の電池をタップしてください（上に結果）。`,
  ec_boost: `<b>力を+%する</b>つないだ自分の電池をタップしてください（このターン）。`,
  ec_selfmelt: `<b>負極を%溶かす</b>自分の電池をタップしてください（このターンは充電できない）。`,
  ec_qcharge: `<b>急速充電する</b>自分の電池をタップしてください（上に結果）。`,
  ec_refill: `<b>負極を+1する</b>自分の電池をタップしてください（充電と同じで、このターンは休み）。`,
  ec_cut: `<b>次のターンつなげなくする</b>相手の電池をタップしてください。`,
  ec_series1: `<b>直列にする</b>つないだ自分の電池の1つ目をタップしてください。`,
  ec_series2: `<b>直列にする</b>2つ目の電池をタップしてください。`,
  // 反応速度論（上に、進めたときの結果）
  kn_heat: `<b>反応を進める</b>自分の物質をタップしてください（上に結果）。`,
  kn_adv: `<b>反応を進める</b>自分の物質をタップしてください（上に結果）。`,
  kn_chain: `<b>1進める</b>反応をタップしてください。終わるときは「選ばない」。`,
  kn_cool: `<b>止める</b>自分の物質をタップしてください（次の自分のターンのはじめに進まない）。`,
  kn_stop: `<b>止める</b>自分の物質をタップしてください（あと%つまで）。`,
  kn_kmno4: `<b>進めるか止める</b>自分のほかの物質をタップしてください（しなくてもよい）。`,
  kn_lock: `<b>失活させる</b>相手の物質をタップしてください。`,
  kn_heatx: `<b>進めるか止める</b>相手の物質をタップしてください。`,
  kn_det: `<b>今すぐ爆発させる</b>自分の爆発する物質をタップしてください。`,
  kn_boost: `<b>力を+%する</b>自分の生成物をタップしてください（このターン）。`,
  kn_dilute: `<b>受けるダメージを−1する</b>自分の物質か器具をタップしてください（次の相手のターンの終わりまで）。`,
  kn_diff: `<b>拡散律速：進む反応を選ぶ</b>あと%つまで。選ばなかった反応は進みません。`,
};
var NETWORK_ERROR_TEXT = `通信できませんでした。電波のよいところで、もう一度ためしてください`,
  isMissingServerFeature = (e) =>
    !!e &&
    (e.code === `PGRST202` ||
      e.code === `42P01` ||
      e.code === `42883` ||
      /does not exist|Could not find/i.test(e.message ?? ``));
// 世界ランキング。ラボごとに、サーバーで1日1回集計（docs/ranking-labs.sql。lab-split2【10】）。同じ日は、一度読んだものを使う。
// サーバーにまだ関数がなければ「ランキングは準備中です」
var tokyoDay = () => new Date(Date.now() + 324e5).toISOString().slice(0, 10);
// 人が入れた名前（ユーザー名・相手の名前）は、ケミストリー・ラボの呼び名に言いかえない（lab-sugar2【0】）。
// 名前を読みこんだ所で、言いかえない言葉の表に足す（物理のラボでは何もしない）
function keepNames(list) {
  let l = (list ?? []).filter((s) => typeof s === `string` && s.length > 1 && /[発粒装物]/.test(s));
  LB.IS_CHEM && l.length && LB.addChemKeep(l);
}
async function fetchRanking() {
  if (!(await currentUserId())) return { error: `ログインすると見られます` };
  let { data, error } = await supabase.rpc(`player_ranking_lab_get`, { p_lab: LB.LAB });
  if (error) return { error: isMissingServerFeature(error) ? `ランキングは準備中です` : NETWORK_ERROR_TEXT };
  keepNames([data?.me?.name, ...(data?.top100 ?? []).map((r) => r?.name)]);
  return data;
}
async function fetchFriends() {
  if (!(await currentUserId())) return [];
  let { data: e, error: t } = await supabase.rpc(`friend_list`);
  if (t) {
    if (isMissingServerFeature(t)) return [];
    throw Error(NETWORK_ERROR_TEXT);
  }
  keepNames((e ?? []).map((x) => x.name));
  return (e ?? []).map((e) => ({
    uid: e.uid,
    name: e.name,
    status: e.status === `accepted` ? `accepted` : `pending`,
    incoming: !!e.incoming,
  }));
}
async function requestFriend(e) {
  if (!e.trim()) throw Error(`ユーザー名を入れてください`);
  if (!(await currentUserId())) throw Error(`ログインしてください`);
  let { data: t, error: n } = await supabase.rpc(`friend_request`, { p_name: e.trim() });
  if (n)
    throw /no such user/.test(n.message)
      ? Error(`そのユーザー名の人は見つかりませんでした`)
      : /self/.test(n.message)
        ? Error(`自分には申請できません`)
        : isMissingServerFeature(n)
          ? Error(`友達のしくみの準備中です。しばらくお待ちください`)
          : Error(NETWORK_ERROR_TEXT);
  return t ?? `sent`;
}
async function respondToFriend(e, t) {
  let { error: n } = await supabase.rpc(`friend_respond`, { p_other: e, p_accept: t });
  if (n) throw Error(NETWORK_ERROR_TEXT);
}
async function removeFriend(e) {
  let { error: t } = await supabase.rpc(`friend_remove`, { p_other: e });
  if (t) throw Error(NETWORK_ERROR_TEXT);
}
async function inviteFriends(e, t) {
  if (!t.length) return 0;
  let { data: n, error: r } = await supabase.rpc(`invite_friends`, { p_code: e, p_uids: t });
  if (r) throw Error(NETWORK_ERROR_TEXT);
  return Number(n ?? 0);
}
async function fetchInvites() {
  let e = await currentUserId();
  if (!e) return [];
  let t = new Date(Date.now() - 72e5).toISOString(),
    { data: n, error: r } = await supabase.from(`room_invites`)
      .select(`code,from_uid,from_name,created_at`)
      .eq(`to_uid`, e)
      .gte(`created_at`, t)
      .order(`created_at`, { ascending: !1 })
      .limit(10);
  keepNames((n ?? []).map((x) => x.from_name));
  return r
    ? []
    : (n ?? []).map((e) => ({ code: e.code, fromUid: e.from_uid, fromName: e.from_name, at: e.created_at }));
}
async function deleteInvite(e) {
  let t = await currentUserId();
  t && (await supabase.from(`room_invites`).delete().eq(`code`, e).eq(`to_uid`, t));
}
var audioContext = null,
  masterGain = null,
  bgmGain = null,
  seGain = null,
  seLimit = null, // 効果音が重なっても音が割れないようにする
  audioNodeA = null,
  noiseSource = null,
  soundOn = !0,
  bgmVolume = 0.5,
  seVolume = 0.8;
function ensureAudio() {
  try {
    if (!audioContext) {
      ((audioContext = new AudioContext()),
        (masterGain = audioContext.createGain()),
        masterGain.connect(audioContext.destination),
        (audioNodeA = audioContext.createConvolver()));
      let e = Math.floor(audioContext.sampleRate * 1.6),
        t = audioContext.createBuffer(2, e, audioContext.sampleRate);
      for (let n = 0; n < 2; n++) {
        let r = t.getChannelData(n);
        for (let t = 0; t < e; t++) r[t] = (Math.random() * 2 - 1) * (1 - t / e) ** 2.6;
      }
      ((audioNodeA.buffer = t),
        (noiseSource = audioContext.createGain()),
        (noiseSource.gain.value = 0.28),
        noiseSource.connect(audioNodeA),
        audioNodeA.connect(masterGain),
        (bgmGain = audioContext.createGain()),
        bgmGain.connect(masterGain),
        bgmGain.connect(noiseSource),
        (seGain = audioContext.createGain()),
        (seLimit = audioContext.createDynamicsCompressor()),
        seGain.connect(seLimit),
        seLimit.connect(masterGain),
        seGain.connect(noiseSource),
        applyVolumes());
    }
    return (audioContext.state === `suspended` && audioContext.resume(), audioContext);
  } catch {
    return null;
  }
}
function applyVolumes() {
  if (!audioContext || !masterGain || !bgmGain || !seGain) return;
  let e = audioContext.currentTime;
  (masterGain.gain.setTargetAtTime(soundOn ? 0.9 : 0, e, 0.05),
    bgmGain.gain.setTargetAtTime(bgmVolume * 0.5, e, 0.1),
    seGain.gain.setTargetAtTime(seVolume, e, 0.05));
  syncHomeMusic();
  syncBattleMusic();
}
function setSoundOn(e) {
  ((soundOn = e), applyVolumes());
}
function setVolumes(e, t) {
  ((bgmVolume = e), (seVolume = t), applyVolumes());
}
function unlockAudioOnTouch() {
  let e = () => {
    (ensureAudio(),
      wantedBgm && playBgm(wantedBgm),
      soundOn && prepareSounds(),
      window.removeEventListener(`pointerdown`, e),
      window.removeEventListener(`keydown`, e));
  };
  (window.addEventListener(`pointerdown`, e), window.addEventListener(`keydown`, e));
}
var gainFor = (e) => (e === `bgm` ? bgmGain : seGain),
  midiToHz = (e) => 440 * 2 ** ((e - 69) / 12),
  pluckCache = new Map();
function pluckBuffer(e, t, n, r) {
  let i = `${Math.round(t)}-${n}-${r}`,
    a = pluckCache.get(i);
  if (a) return a;
  let o = e.sampleRate,
    s = Math.floor(o * r),
    c = Math.max(2, Math.round(o / t)),
    l = e.createBuffer(1, s, o),
    u = l.getChannelData(0),
    d = new Float32Array(c);
  for (let e = 0; e < c; e++) d[e] = Math.random() * 2 - 1;
  let f = 0,
    p = 0;
  for (let e = 0; e < s; e++) {
    let t = d[f],
      r = (t * n + p * (1 - n)) * 0.996;
    ((d[f] = r), (p = t), (u[e] = t), (f = (f + 1) % c));
  }
  return (pluckCache.set(i, l), l);
}
function playPluck(e, t = {}) {
  let n = ensureAudio();
  if (!n || !seGain) return;
  let r = n.createBufferSource();
  r.buffer = pluckBuffer(n, e, t.bright ?? 0.5, t.dur ?? 1.2);
  let i = n.createGain(),
    a = n.currentTime + (t.delay ?? 0);
  (i.gain.setValueAtTime(t.vol ?? 0.25, a), r.connect(i), i.connect(gainFor(t.bus ?? `sfx`)), r.start(a));
}
function playBgmNote(e, t, n = {}) {
  let r = ensureAudio();
  if (!r || !bgmGain) return;
  let i = r.currentTime + (n.delay ?? 0),
    a = r.createBiquadFilter();
  ((a.type = `lowpass`), (a.frequency.value = 1400));
  let o = r.createGain();
  (o.gain.setValueAtTime(0, i),
    o.gain.linearRampToValueAtTime(n.vol ?? 0.04, i + t * 0.3),
    o.gain.linearRampToValueAtTime(0, i + t));
  for (let n of [-6, 6]) {
    let o = r.createOscillator();
    ((o.type = `triangle`),
      (o.frequency.value = e),
      (o.detune.value = n),
      o.connect(a),
      o.start(i),
      o.stop(i + t + 0.05));
  }
  (a.connect(o), o.connect(bgmGain));
}
// ---- 効果音 ----（音の作り方は sounds.js）
var soundStyle = DEFAULT_SOUND_STYLE,
  soundLast = new Map();
// 一度に5点以上入ったら、大当たりの音と演出にする。点を返す（5点未満なら0）
function bigPoints(text) {
  let n = Number(/DP\+(\d+)|\+(\d+)点/.exec(text ?? ``)?.slice(1).find(Boolean) ?? 0);
  return n >= 5 ? n : 0;
}
var motionOn = () => document.documentElement.dataset.motion !== `off`;
// 一度に5点以上入ったときの、大きな点の表示
function showJackpot(n, who) {
  if (!motionOn()) return;
  let e = addFxLayer(`jackpot`, `<b>+${n}点</b><small>${escapeHTML(who)}</small>`);
  (fxRing({ left: innerWidth / 2, top: innerHeight * 0.4, width: 0, height: 0 }, `#ffd66b`, 2),
    (e.animate(
      [
        { transform: `translate(-50%,-50%) scale(.2)`, opacity: 0 },
        { transform: `translate(-50%,-50%) scale(1.35)`, opacity: 1, offset: 0.2 },
        { transform: `translate(-50%,-50%) scale(.94)`, offset: 0.3 },
        { transform: `translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.38 },
        { transform: `translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.82 },
        { transform: `translate(-50%,-80%) scale(1)`, opacity: 0 },
      ],
      { duration: 1700, easing: `ease-out` },
    ).onfinish = () => e.remove()));
}
// 対戦の記録の文の先頭にあるカードの名前から、そのカードの分野を調べる
function soundFieldOf(text) {
  let best = null;
  for (let e of cardMap.values()) text?.startsWith(e.name) && e.name.length > (best?.name.length ?? 0) && (best = e);
  return [best?.field].flat()[0];
}
// 効果音を鳴らす。field：分野（出す音・攻撃の音が変わる）。同じ音が重なりすぎないように、短い間の2回目は鳴らさない
function playSound(name, field) {
  if (!soundOn) return;
  let now = performance.now(),
    ctx = ensureAudio();
  if (!ctx || !seGain || now - (soundLast.get(name) ?? -1e3) < 60) return;
  let rate = /^(tap|play|buy|attack|coin)$/.test(name) ? 0.99 + Math.random() * 0.02 : 1;
  (soundLast.set(name, now),
    renderSound(soundStyle, name, field)
      .then((b) => {
        if (!soundOn || performance.now() - now > 400) return;
        let s = ctx.createBufferSource();
        ((s.buffer = b), (s.playbackRate.value = rate));
        (s.connect(seGain), s.start());
      })
      .catch(() => {}));
}
// 効果音の種類を変える（設定の st.soundStyle）
function setSoundStyle(e) {
  soundStyle = SOUND_STYLES[e] ? e : DEFAULT_SOUND_STYLE;
}
// よく使う音を、すいているときに1つずつ先に作っておく
async function prepareSounds(field) {
  for (let e of soundNames(field)) {
    await new Promise((t) => setTimeout(t, 60));
    try {
      await renderSound(soundStyle, e, field);
    } catch {}
  }
}
var BGM_TRACKS = {
    home: {
      bpm: 72,
      chords: [
        [60, 64, 67, 71],
        [57, 60, 64, 67],
        [53, 57, 60, 64],
        [55, 59, 62, 65],
      ],
      arp: 2,
      pad: 0.035,
      bright: 0.35,
    },
    win: {
      bpm: 120,
      chords: [
        [60, 64, 67, 72],
        [65, 69, 72, 77],
        [67, 71, 74, 79],
        [72, 76, 79, 84],
      ],
      arp: 4,
      pad: 0.04,
      bright: 0.45,
      once: !0,
    },
    lose: {
      bpm: 70,
      chords: [
        [57, 60, 64],
        [53, 57, 60],
        [52, 55, 59],
        [57, 60, 64],
      ],
      arp: 1,
      pad: 0.04,
      bright: 0.25,
      once: !0,
    },
  },
  wantedBgm = null,
  currentBgm = null,
  bgmTimer = null,
  bgmStep = 0,
  bgmNextTime = 0;
// ホーム画面の曲（mp3）。読みこめないとき（電波がないときなど）は、計算で作る曲（BGM_TRACKS.home）を鳴らす
var HOME_MUSIC = new URL(`./bgm-home-idol.mp3`, import.meta.url).href,
  HOME_MUSIC_LEVEL = 0.4, // 曲の大きさ（設定の音量にかける）
  homeMusic = null, // { audio, gain, failed }
  homeMusicWanted = () => currentBgm === `home` && soundOn && bgmVolume > 0 && !document.hidden;
function syncHomeMusic() {
  if (!audioContext) return;
  if (!homeMusicWanted()) {
    // 少しずつ小さくしてから止める
    if (homeMusic && !homeMusic.audio.paused && !homeMusic.stopping) {
      homeMusic.gain.gain.setTargetAtTime(0, audioContext.currentTime, 0.25);
      homeMusic.stopping = setTimeout(() => (homeMusic.audio.pause(), (homeMusic.stopping = 0)), 1000);
    }
    return;
  }
  if (!homeMusic) {
    let audio = new Audio(HOME_MUSIC),
      gain = audioContext.createGain();
    ((homeMusic = { audio, gain, failed: !1, stopping: 0 }),
      (audio.loop = !0),
      audio.addEventListener(`error`, () => (homeMusic.failed = !0)),
      audioContext.createMediaElementSource(audio).connect(gain),
      gain.connect(masterGain));
  }
  clearTimeout(homeMusic.stopping);
  // 鳴りはじめは、すばやくなめらかに大きくする
  let fade = homeMusic.audio.paused || homeMusic.stopping ? 0.15 : 0.1;
  ((homeMusic.stopping = 0), homeMusic.audio.paused && homeMusic.gain.gain.setValueAtTime(0, audioContext.currentTime));
  homeMusic.gain.gain.setTargetAtTime(bgmVolume * HOME_MUSIC_LEVEL, audioContext.currentTime, fade);
  homeMusic.audio.paused && !homeMusic.failed && homeMusic.audio.play().catch(() => {});
}
// 対戦中の曲（作り方は music.js）。battle：ふつう／late：勝ちが近いとき。作った曲を覚えておくのは、対戦の間だけ
var BATTLE_SONG = `city`,
  battleSongs = new Map(),
  battleMusic = null; // { name, source, gain }
function syncBattleMusic() {
  if (!audioContext) return;
  let inBattle = currentBgm === `battle` || currentBgm === `late`,
    name = inBattle && soundOn && bgmVolume > 0 ? currentBgm : null,
    now = audioContext.currentTime;
  if ((battleMusic?.name ?? null) === name) return;
  if (battleMusic?.source) {
    (battleMusic.gain.gain.setTargetAtTime(0, now, 0.15), battleMusic.source.stop(now + 1));
  }
  battleMusic = name ? { name } : null;
  inBattle || battleSongs.clear();
  if (!name) return;
  let mine = battleMusic;
  battleSongs.has(name) || battleSongs.set(name, renderSong(BATTLE_SONG, name === `late`));
  battleSongs
    .get(name)
    .then((buffer) => {
      if (battleMusic !== mine) return;
      let source = audioContext.createBufferSource(),
        gain = audioContext.createGain();
      ((source.buffer = buffer), (source.loop = !0), source.connect(gain), gain.connect(bgmGain));
      (gain.gain.setValueAtTime(0, audioContext.currentTime), gain.gain.setTargetAtTime(1, audioContext.currentTime, 0.2), source.start());
      Object.assign(mine, { source, gain });
    })
    .catch(() => {});
}
function playBgm(e) {
  if (((wantedBgm = e), (currentBgm === e && bgmTimer !== null) || (currentBgm === e && BGM_TRACKS[e]?.once))) return;
  let t = ensureAudio();
  t &&
    t.state === `running` &&
    ((currentBgm = e),
    (bgmStep = 0),
    (bgmNextTime = t.currentTime + 0.1),
    bgmTimer !== null && clearInterval(bgmTimer),
    (bgmTimer = window.setInterval(scheduleBgm, 100)),
    syncHomeMusic(),
    syncBattleMusic());
}
function scheduleBgm() {
  let e = audioContext;
  if (!e || !currentBgm) return;
  if (currentBgm === `home` && !homeMusic?.failed) {
    bgmNextTime = e.currentTime + 0.1; // mp3 が鳴っている間は、計算で作る曲を止めておく
    return;
  }
  if (!BGM_TRACKS[currentBgm]) return; // 対戦中の曲は syncBattleMusic が鳴らす
  let t = BGM_TRACKS[currentBgm],
    n = 60 / t.bpm;
  for (; bgmNextTime < e.currentTime + 0.4;) {
    let r = Math.floor(bgmStep / 4),
      i = bgmStep % 4;
    if (t.once && r >= t.chords.length) {
      (bgmTimer !== null && clearInterval(bgmTimer), (bgmTimer = null));
      return;
    }
    let a = t.chords[r % t.chords.length],
      o = bgmNextTime - e.currentTime;
    (i === 0 &&
      (a.forEach((e) => playBgmNote(midiToHz(e), n * 4, { vol: t.pad, delay: o })),
      playPluck(midiToHz(a[0] - 24), { vol: 0.22, dur: n * 2, bright: 0.2, bus: `bgm`, delay: o })),
      i === 2 && playPluck(midiToHz(a[0] - 17), { vol: 0.16, dur: n * 1.5, bright: 0.2, bus: `bgm`, delay: o }));
    for (let e = 0; e < t.arp; e++)
      playPluck(midiToHz(a[(i * t.arp + e) % a.length] + 12), {
        vol: 0.09,
        dur: Math.max(0.5, n),
        bright: t.bright,
        bus: `bgm`,
        delay: o + (e * n) / t.arp,
      });
    (bgmStep++, (bgmNextTime += n));
  }
}
typeof document < `u` &&
  document.addEventListener(`visibilitychange`, () => {
    audioContext &&
      (document.hidden
        ? (homeMusic?.audio.pause(), bgmTimer !== null && (clearInterval(bgmTimer), (bgmTimer = null)), audioContext.suspend().catch(() => {}))
        : audioContext.resume()
            .then(() => {
              let e = wantedBgm;
              e && !BGM_TRACKS[e]?.once && bgmTimer === null && ((currentBgm = null), playBgm(e));
            })
            .catch(() => {}));
  });
var WHEEL_COLORS = [`#dc2626`, `#2563eb`, `#059669`, `#d97706`, `#7c3aed`, `#db2777`, `#0891b2`, `#65a30d`];
function spinWheel(e, t, n, r = {}) {
  let i = t.length,
    a = r.size ?? Math.min(300, innerWidth - 60),
    o = a / 2,
    s = r.ms ?? 4200,
    c = r.colors ?? WHEEL_COLORS,
    l = 360 / i,
    u = (e, t) => {
      let n = ((e - 90) * Math.PI) / 180;
      return [o + t * Math.cos(n), o + t * Math.sin(n)];
    },
    d = ``,
    f = ``,
    p = ``;
  for (let e = 0; e < i; e++) {
    let n = e * l,
      r = (e + 1) * l,
      [a, s] = u(n, o - 6),
      [m, h] = u(r, o - 6);
    d +=
      i === 1
        ? `<circle cx="${o}" cy="${o}" r="${o - 6}" fill="${c[e % c.length]}"/>`
        : `<path d="M${o},${o} L${a},${s} A${o - 6},${o - 6} 0 ${+(l > 180)} 1 ${m},${h} Z" fill="${c[e % c.length]}" stroke="#fff6" stroke-width="2"/>`;
    let _ = n + l / 2,
      [v, y] = u(_, o * 0.6),
      b = t[e].length > 7 ? t[e].slice(0, 7) + `…` : t[e];
    f += `<text x="${v}" y="${y}" transform="rotate(${_} ${v} ${y})" text-anchor="middle" dominant-baseline="middle" font-size="${Math.max(11, Math.min(18, (o * 1.1) / Math.max(4, b.length)))}" font-weight="800" fill="#fff" stroke="#0006" stroke-width="3" paint-order="stroke">${escapeHTML(b)}</text>`;
    let [x, S] = u(n, o - 10);
    p += `<circle cx="${x}" cy="${S}" r="4" fill="#ffe9a8" stroke="#7a5212" stroke-width="1.5"/>`;
  }
  e.innerHTML = `<div class="wh-wrap" style="width:${a}px;height:${a + 18}px">
    <div class="wh-pointer"></div>
    <div class="wh-rim" style="width:${a}px;height:${a}px">
      <svg class="wh-disc" width="${a}" height="${a}" viewBox="0 0 ${a} ${a}">${d}${p}${f}<circle cx="${o}" cy="${o}" r="${o * 0.14}" fill="#2a1b0e" stroke="#d9a441" stroke-width="4"/></svg>
    </div></div>`;
  let m = e.querySelector(`.wh-disc`),
    h = e.querySelector(`.wh-pointer`),
    _ = (Math.random() - 0.5) * l * 0.6,
    v = 360 * (5 + Math.floor(Math.random() * 2)) + (360 - (n * l + l / 2)) + _;
  return new Promise((t) => {
    let n = performance.now(),
      r = -1,
      i = (e) => 1 - (1 - e) ** 4,
      a = (o) => {
        let c = Math.min(1, (o - n) / s),
          u = v * i(c);
        m.style.transform = `rotate(${u}deg)`;
        let d = Math.floor((u + l / 2) / l);
        if (d !== r) {
          r = d;
          try {
            playSound(`tick`);
          } catch {}
          h.animate(
            [{ transform: `translateX(-50%) rotate(-18deg)` }, { transform: `translateX(-50%) rotate(0)` }],
            { duration: 120 },
          );
        }
        if (c < 1) requestAnimationFrame(a);
        else {
          e.querySelector(`.wh-wrap`)?.classList.add(`stop`);
          try {
            playSound(`buy`);
          } catch {}
          setTimeout(t, 700);
        }
      };
    requestAnimationFrame(a);
  });
}
function resolveTurnOrder(e, t) {
  let n = e.length,
    r = Array(n).fill(-1),
    i = new Set(),
    a = [],
    o = (e) => e[Math.min(e.length - 1, Math.floor(t() * e.length))];
  for (let t = 0; t < n; t++) {
    let n = e.map((e, n) => (e === t && !i.has(n) ? n : -1)).filter((e) => e >= 0);
    if (!n.length) continue;
    let s = n.length === 1 ? n[0] : o(n);
    ((r[t] = s), i.add(s), a.push({ pos: t, cands: n, winner: s }));
  }
  for (let t = 0; t < n; t++) {
    if (r[t] >= 0) continue;
    let n = e.map((e, t) => t).filter((e) => !i.has(e)),
      s = n.length === 1 ? n[0] : o(n);
    ((r[t] = s), i.add(s), a.push({ pos: t, cands: n, winner: s }));
  }
  return { order: r, steps: a };
}
function randomPreference(e, t = Math.random) {
  return t() < 0.4 ? -1 : Math.floor(t() * e);
}
var orderLabel = (e, t) => (t === 2 ? (e === 0 ? `先手` : `後手`) : `${e + 1}番目`);
function openOrderOverlay(e, t) {
  let n = document.createElement(`div`);
  return ((n.className = `to-ov ${e}`), (n.innerHTML = t), document.body.appendChild(n), n);
}
function askTurnPreference(e, t, n = 0) {
  return new Promise((r) => {
    let i = openOrderOverlay(
        `to-ask`,
        `<div class="to-box"><div class="to-title">順番の希望</div>
      <p class="to-sub">何番目の順番がいいですか？ 同じ番を希望した人がいたら<b>ルーレット</b>で決めます。</p>
      <div class="to-opts">${Array.from({ length: e }, (n, r) => `<button class="to-opt" data-p="${r}"><b>${orderLabel(r, e)}</b>${t[r] ? `<small>最初に+${t[r]}J</small>` : ``}</button>`).join(``)}<button class="to-opt any" data-p="-1"><b>どこでもいい</b></button></div>
      ${n ? `<div class="to-timer"><i style="animation-duration:${n}s"></i></div>` : ``}</div>`,
      ),
      a = !1,
      o = (e) => {
        a || ((a = !0), i.classList.add(`out`), setTimeout(() => i.remove(), 250), r(e));
      };
    (i.querySelectorAll(`.to-opt`).forEach((e) =>
      e.addEventListener(`click`, () => {
        try {
          playSound(`coin`);
        } catch {}
        o(Number(e.dataset.p));
      }),
    ),
      n && setTimeout(() => o(-1), n * 1e3));
  });
}
var waitMsOrder = (e) => new Promise((t) => setTimeout(t, e));
// 物性（2人対戦）：派の名前と色
var FACTION_INFO = {
  cold: { name: `冷やす派`, mark: `❄`, color: `#4fb3ff`, sub: `温度を下げて【臨界】の秩序相に。耐久を上げて守る` },
  hot: { name: `温める派`, mark: `🔥`, color: `#ff7a45`, sub: `温度を上げて【高温】で導通。力を上げて攻める` },
};
// 図鑑：物性のカードの派（大発見は材料から）。派のないカードは null
var dexFaction = (e) => {
  let t = getCard(e)?.archetype;
  if (t === `冷やす派`) return `cold`;
  if (t === `温める派`) return `hot`;
  let n = getCard(e)?.parents;
  return n ? (n.map(dexFaction).find((e) => e) ?? null) : null;
};
// 図鑑：物性なら、冷やす派・温める派・両派共通に分けて見出しを付ける
var dexByFaction = (e, t, n) =>
  e !== `solid`
    ? `<div class="listgrid">${t.map(n).join(``)}</div>`
    : [[`cold`], [`hot`], [null, `両派共通`]]
        .map(([e, r]) => {
          let i = t.filter((t) => dexFaction(t.includes?.(`|`) ? t.split(`|`)[0] : t) === e);
          return i.length
            ? `<h3 class="dexsub" style="--fc:${e ? FACTION_INFO[e].color : `var(--f-solid)`}">${r ?? factionLabel(e)}（${i.length}）</h3><div class="listgrid">${i.map(n).join(``)}</div>`
            : ``;
        })
        .join(``);
var factionLabel = (e) => (FACTION_INFO[e] ? `${FACTION_INFO[e].mark}${FACTION_INFO[e].name}` : ``);
// 物性：派の希望を聞く（-1 はどちらでもいい）。n 秒たったら「どちらでも」
function askFactionPreference(e = 0) {
  return new Promise((t) => {
    let n = openOrderOverlay(
        `to-ask`,
        `<div class="to-box"><div class="to-title">派の希望</div>
      <p class="to-sub">物性は<b>冷やす派</b>と<b>温める派</b>に分かれて戦います。希望がかぶったら<b>ルーレット</b>で決めます。</p>
      <div class="to-opts">${[`cold`, `hot`].map((e) => `<button class="to-opt" data-p="${e}" style="border-color:${FACTION_INFO[e].color}"><b style="color:${FACTION_INFO[e].color}">${factionLabel(e)}</b><small>${FACTION_INFO[e].sub}</small></button>`).join(``)}<button class="to-opt" data-p=""><b>どちらでもいい</b></button>
      ${e ? `<div class="to-timer"><i style="animation-duration:${e}s"></i></div>` : ``}</div>`,
      ),
      r = !1,
      i = (e) => {
        r || ((r = !0), n.classList.add(`out`), setTimeout(() => n.remove(), 250), t(e || null));
      };
    (n.querySelectorAll(`.to-opt`).forEach((e) =>
      e.addEventListener(`click`, () => {
        try {
          playSound(`coin`);
        } catch {}
        i(e.dataset.p);
      }),
    ),
      e && setTimeout(() => i(null), e * 1e3));
  });
}
// 物性：希望から派を決める。かぶった・どちらも希望なしならランダム。[席0の派, 席1の派] と、ルーレットをしたか
function resolveFactions(e, t = Math.random) {
  let [n, r] = e;
  if (n && r && n !== r) return { fac: [n, r], spin: !1 };
  if (n && !r) return { fac: [n, n === `cold` ? `hot` : `cold`], spin: !1 };
  if (r && !n) return { fac: [r === `cold` ? `hot` : `cold`, r], spin: !1 };
  let i = t() < 0.5 ? `cold` : `hot`;
  return { fac: [i, i === `cold` ? `hot` : `cold`], spin: !0 };
}
// 物性：派を決める演出。e は名前2つ、t は希望2つ、n は resolveFactions の結果
async function showFactionRoulette(e, t, n) {
  let r = (e) => (e ? factionLabel(e) : `どちらでも`),
    i = openOrderOverlay(
      `to-roul`,
      `<div class="to-box wide"><div class="to-title">派を決める</div>
    <div class="to-prefs">${e.map((e, n) => `<div class="to-chip" data-i="${n}"><span>${escapeHTML(e)}</span><small>希望：${r(t[n])}</small></div>`).join(``)}</div>
    <div class="to-slots">${[`cold`, `hot`].map((e) => `<div class="to-slot" data-k="${e}" style="border-color:${FACTION_INFO[e].color}"><em style="color:${FACTION_INFO[e].color}">${factionLabel(e)}</em><span>？</span></div>`).join(``)}</div>
    <div class="to-wheel"></div><div class="to-msg"></div></div>`,
    ),
    a = i.querySelector(`.to-msg`),
    o = i.querySelector(`.to-wheel`),
    s = n.fac.indexOf(`cold`);
  (await waitMsOrder(700),
    n.spin
      ? ((a.textContent = t[0] && t[0] === t[1] ? `希望がかぶった → ルーレット！` : `どちらも希望なし → ルーレット！`),
        await spinWheel(
          o,
          e.map((e) => e.replace(/（Lv\.\d+）/, ``)),
          s,
          { size: Math.min(240, innerWidth - 80) },
        ),
        (o.innerHTML = ``))
      : await waitMsOrder(350));
  for (let t of [`cold`, `hot`]) {
    let r = i.querySelector(`.to-slot[data-k="${t}"]`);
    ((r.querySelector(`span`).textContent = e[n.fac.indexOf(t)]), r.classList.add(`won`, `pop`));
    try {
      playSound(`buy`);
    } catch {}
    await waitMsOrder(450);
  }
  ((a.innerHTML = `<b>${escapeHTML(e[s])}</b> が${factionLabel(`cold`)}、<b>${escapeHTML(e[1 - s])}</b> が${factionLabel(`hot`)}！`),
    i.classList.add(`finish`),
    await waitMsOrder(1800),
    i.classList.add(`out`),
    await waitMsOrder(300),
    i.remove());
}
async function showOrderRoulette(e, t, n) {
  let r = e.length,
    i = (e) => (e < 0 ? `どこでも` : orderLabel(e, r)),
    a = openOrderOverlay(
      `to-roul`,
      `<div class="to-box wide"><div class="to-title">順番を決める</div>
    <div class="to-prefs">${e.map((e, n) => `<div class="to-chip" data-i="${n}"><span>${escapeHTML(e)}</span><small>希望：${i(t[n])}</small></div>`).join(``)}</div>
    <div class="to-slots">${Array.from({ length: r }, (e, t) => `<div class="to-slot" data-k="${t}"><em>${orderLabel(t, r)}</em><span>？</span></div>`).join(``)}</div>
    <div class="to-wheel"></div><div class="to-msg"></div></div>`,
    ),
    o = (e) => a.querySelector(`.to-chip[data-i="${e}"]`),
    s = (e) => a.querySelector(`.to-slot[data-k="${e}"]`),
    c = a.querySelector(`.to-msg`),
    l = a.querySelector(`.to-wheel`);
  await waitMsOrder(700);
  for (let t of n.steps) {
    let n = s(t.pos);
    (n.classList.add(`focus`),
      t.cands.length > 1
        ? ((c.textContent = `${orderLabel(t.pos, r)}は${t.cands.length}人 → ルーレット！`),
          t.cands.forEach((e) => o(e).classList.add(`lit`)),
          await spinWheel(
            l,
            t.cands.map((t) => e[t].replace(/（Lv\.\d+）/, ``)),
            t.cands.indexOf(t.winner),
            { size: Math.min(240, innerWidth - 80) },
          ),
          t.cands.forEach((e) => o(e).classList.remove(`lit`)),
          (l.innerHTML = ``))
        : ((c.textContent = ``), o(t.winner).classList.add(`lit`), await waitMsOrder(350)),
      (n.querySelector(`span`).textContent = e[t.winner]),
      n.classList.remove(`focus`),
      n.classList.add(`won`, `pop`),
      o(t.winner).classList.remove(`lit`),
      o(t.winner).classList.add(`done`));
    try {
      playSound(`buy`);
    } catch {}
    await waitMsOrder(t.cands.length > 1 ? 900 : 450);
  }
  ((c.innerHTML = `<b>${escapeHTML(e[n.order[0]])}</b> から始めます！`),
    a.classList.add(`finish`),
    await waitMsOrder(1600),
    a.classList.add(`out`),
    await waitMsOrder(300),
    a.remove());
}
var addFxLayer = (e, t = ``) => {
    let n = document.createElement(`div`);
    return ((n.className = e), (n.innerHTML = t), document.body.appendChild(n), n);
  },
  waitMsFx = (e) => new Promise((t) => setTimeout(t, e));
function shakeScreen(e = 8, t = 380) {
  let n = document.getElementById(`app`);
  if (!n) return;
  let r = [];
  for (let t = 0; t < 7; t++) {
    let n = e * (1 - t / 7);
    r.push({ transform: `translate(${(Math.random() - 0.5) * 2 * n}px,${(Math.random() - 0.5) * 2 * n}px)` });
  }
  (r.push({ transform: `translate(0,0)` }), n.animate(r, { duration: t, easing: `linear` }));
}
function fxRing(e, t = `#ffd66b`, n = 1) {
  let r = e.left + e.width / 2,
    i = e.top + e.height / 2,
    a = addFxLayer(`fxp-ring`);
  ((a.style.left = `${r}px`),
    (a.style.top = `${i}px`),
    (a.style.borderColor = t),
    (a.animate(
      [
        { transform: `translate(-50%,-50%) scale(.2)`, opacity: 1 },
        { transform: `translate(-50%,-50%) scale(${2.6 * n})`, opacity: 0 },
      ],
      { duration: 520, easing: `cubic-bezier(.2,.8,.3,1)` },
    ).onfinish = () => a.remove()));
  let o = addFxLayer(`fxp-flash`);
  ((o.style.left = `${r}px`),
    (o.style.top = `${i}px`),
    (o.style.background = `radial-gradient(circle, #fff 0%, ${t} 35%, transparent 70%)`),
    (o.animate(
      [
        { transform: `translate(-50%,-50%) scale(.3)`, opacity: 1 },
        { transform: `translate(-50%,-50%) scale(${1.6 * n})`, opacity: 0 },
      ],
      { duration: 300, easing: `ease-out` },
    ).onfinish = () => o.remove()));
}
// 糖質化学：切ったときの、はさみの線
function fxSugarCut(e) {
  let t = addFxLayer(`fxp-sgcut`, `<i></i><b>✂</b>`);
  ((t.style.left = `${e.left}px`), (t.style.top = `${e.top}px`), (t.style.width = `${e.width}px`), (t.style.height = `${e.height}px`));
  let n = t.querySelector(`i`),
    r = t.querySelector(`b`);
  (n.animate([{ clipPath: `inset(0 100% 0 0)` }, { clipPath: `inset(0 0 0 0)`, offset: 0.55 }, { clipPath: `inset(0 0 0 0)`, opacity: 0 }], { duration: 620, easing: `ease-out` }),
    (r.animate(
      [
        { left: `-10%`, top: `10%`, opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { left: `90%`, top: `80%`, opacity: 1, offset: 0.55 },
        { left: `100%`, top: `90%`, opacity: 0 },
      ],
      { duration: 620, easing: `ease-in-out` },
    ).onfinish = () => t.remove()));
}
// 糖質化学：分解したときの、上へ消える光
function fxSugarMelt(e) {
  for (let t = 0; t < 6; t++) {
    let n = addFxLayer(`fxp-sgmelt`);
    ((n.style.left = `${e.left + e.width * (0.2 + 0.12 * t)}px`), (n.style.top = `${e.top + e.height * 0.6}px`));
    n.animate(
      [
        { transform: `translate(-50%,0) scale(1)`, opacity: 0.95 },
        { transform: `translate(-50%,${-40 - 12 * (t % 3)}px) scale(.4)`, opacity: 0 },
      ],
      { duration: 700 + 60 * t, easing: `ease-out` },
    ).onfinish = () => n.remove();
  }
}
function fxNumber(e, t, n = `#ff4d4d`) {
  let r = addFxLayer(`fxp-num`, escapeHTML(t));
  ((r.style.left = `${e.left + e.width / 2}px`),
    (r.style.top = `${e.top + e.height * 0.35}px`),
    (r.style.color = n),
    (r.animate(
      [
        { transform: `translate(-50%,-50%) scale(.3)`, opacity: 0 },
        { transform: `translate(-50%,-80%) scale(1.5)`, opacity: 1, offset: 0.25 },
        { transform: `translate(-50%,-110%) scale(1.15)`, opacity: 1, offset: 0.7 },
        { transform: `translate(-50%,-150%) scale(1)`, opacity: 0 },
      ],
      { duration: 1e3, easing: `ease-out` },
    ).onfinish = () => r.remove()));
}
function fxStamp(e, t = `破壊！`) {
  let n = addFxLayer(`fxp-stamp`, escapeHTML(t));
  ((n.style.left = `${e.left + e.width / 2}px`),
    (n.style.top = `${e.top + e.height / 2}px`),
    (n.animate(
      [
        { transform: `translate(-50%,-50%) rotate(-18deg) scale(3)`, opacity: 0 },
        { transform: `translate(-50%,-50%) rotate(-12deg) scale(1)`, opacity: 1, offset: 0.25 },
        { transform: `translate(-50%,-50%) rotate(-12deg) scale(1)`, opacity: 1, offset: 0.75 },
        { transform: `translate(-50%,-50%) rotate(-12deg) scale(1.1)`, opacity: 0 },
      ],
      { duration: 1100, easing: `cubic-bezier(.2,1.4,.4,1)` },
    ).onfinish = () => n.remove()));
}
function fxBurst(e, t = 18, n = [`#ffd66b`, `#fff4c2`, `#7dd3fc`, `#f0abfc`]) {
  let r = e.left + e.width / 2,
    i = e.top + e.height / 2;
  for (let e = 0; e < t; e++) {
    let t = addFxLayer(`fxp-spark`);
    ((t.style.left = `${r}px`), (t.style.top = `${i}px`), (t.style.background = n[e % n.length]));
    let a = Math.random() * Math.PI * 2,
      o = 60 + Math.random() * 110;
    t.animate(
      [
        { transform: `translate(-50%,-50%) scale(1)`, opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(a) * o}px), calc(-50% + ${Math.sin(a) * o}px)) scale(.2)`,
          opacity: 0,
        },
      ],
      { duration: 600 + Math.random() * 500, easing: `cubic-bezier(.2,.8,.3,1)` },
    ).onfinish = () => t.remove();
  }
}
function fxFlash(e = 450, t = `#fff`) {
  let n = addFxLayer(`fxp-white`);
  ((n.style.background = t),
    (n.animate([{ opacity: 0.95 }, { opacity: 0 }], { duration: e, easing: `ease-out` }).onfinish = () =>
      n.remove()));
}
function fxWaves(e = `#ffd66b`) {
  for (let t = 0; t < 3; t++) {
    let n = addFxLayer(`fxp-wave`);
    ((n.style.borderColor = e),
      (n.animate(
        [
          { transform: `translate(-50%,-50%) scale(.1)`, opacity: 0.9 },
          { transform: `translate(-50%,-50%) scale(6)`, opacity: 0 },
        ],
        { duration: 1200, delay: t * 220, easing: `cubic-bezier(.2,.7,.3,1)` },
      ).onfinish = () => n.remove()));
  }
}
async function fxFireworks(e = 7) {
  let t = [
    [`#ffd66b`, `#fff4c2`],
    [`#f87171`, `#fecaca`],
    [`#60a5fa`, `#bfdbfe`],
    [`#34d399`, `#bbf7d0`],
    [`#c084fc`, `#f5d0fe`],
  ];
  for (let n = 0; n < e; n++) {
    let e = innerWidth * (0.15 + Math.random() * 0.7),
      r = innerHeight * (0.12 + Math.random() * 0.4),
      i = t[n % t.length],
      a = addFxLayer(`fxp-spark`);
    ((a.style.left = `${e}px`),
      (a.style.top = `${innerHeight}px`),
      (a.style.background = i[1]),
      (a.animate(
        [
          { transform: `translate(-50%,0)`, opacity: 1 },
          { transform: `translate(-50%,${r - innerHeight}px)`, opacity: 1 },
        ],
        { duration: 450, easing: `cubic-bezier(.2,.7,.4,1)` },
      ).onfinish = () => a.remove()),
      setTimeout(() => {
        for (let t = 0; t < 36; t++) {
          let n = addFxLayer(`fxp-spark big`);
          ((n.style.left = `${e}px`), (n.style.top = `${r}px`), (n.style.background = i[t % 2]));
          let a = (Math.PI * 2 * t) / 36,
            o = 90 + Math.random() * 60;
          n.animate(
            [
              { transform: `translate(-50%,-50%) scale(1)`, opacity: 1 },
              {
                transform: `translate(calc(-50% + ${Math.cos(a) * o}px), calc(-50% + ${Math.sin(a) * o + 40}px)) scale(.3)`,
                opacity: 0,
              },
            ],
            { duration: 1100 + Math.random() * 400, easing: `cubic-bezier(.1,.7,.3,1)` },
          ).onfinish = () => n.remove();
        }
      }, 450),
      await waitMsFx(380 + Math.random() * 250));
  }
}
function countUp(e, t, n = 1200, r = `点`) {
  let i = performance.now(),
    a = (o) => {
      let s = Math.min(1, (o - i) / n);
      ((e.textContent = `${Math.round(t * (1 - (1 - s) ** 3))}${r}`), s < 1 && requestAnimationFrame(a));
    };
  requestAnimationFrame(a);
}
async function showVersus(e, t, n) {
  let r = addFxLayer(
    `fxp-vs`,
    `<div class="fxp-vs-bands">${e.map((e, t) => `<div class="fxp-band b${t % 4}" style="--i:${t}"><span>${escapeHTML(e)}</span></div>`).join(`<div class="fxp-vsword">VS</div>`)}</div>
    <div class="fxp-vs-field">分野：${escapeHTML(t)}</div><div class="fxp-vs-go">対戦開始！<small>${escapeHTML(n)} のターンから</small></div>`,
  );
  (r.addEventListener(`click`, () => r.classList.add(`out`)),
    await waitMsFx(2300),
    r.classList.add(`out`),
    await waitMsFx(320),
    r.remove());
}
async function showMyTurn(e, t = `カードを使って、研究を進めよう`, n = !1) {
  document.querySelector(`.fxp-myturn`)?.remove();
  let r = addFxLayer(
    `fxp-myturn${e ? `` : ` still`}`,
    `<div class="fxp-mt-band"></div><div class="fxp-mt-text">あなたのターン！</div><div class="fxp-mt-sub">${escapeHTML(t)}</div>`,
  );
  (document.body.classList.add(`myturn-glow`),
    setTimeout(() => document.body.classList.remove(`myturn-glow`), 3200),
    e &&
      (fxWaves(`#ffd66b`),
      setTimeout(() => fxBurst(new DOMRect(innerWidth / 2 - 10, innerHeight * 0.42 - 10, 20, 20), 28), 180),
      shakeScreen(6, 300)));
  let i = !1,
    a = () => {
      i || ((i = !0), r.classList.add(`out`), setTimeout(() => r.remove(), 300));
    };
  (r.addEventListener(`click`, a),
    n
      ? (r.classList.add(`stay`),
        r.insertAdjacentHTML(`beforeend`, `<div class="fxp-mt-tap">タップしてはじめる</div>`),
        await new Promise((e) => r.addEventListener(`click`, () => e())))
      : (await waitMsFx(1900), a()));
}
var FIELD_COLORS = fieldTable(`color`),
  FIELD_ICONS = fieldTable(`icon`),
  seriesMaxGames = (e) => Math.min(fieldsForPlayers(e.n).length, 2 * e.need - 1),
  seriesPoints = (e) => (e >= 4 ? [3, 2, 1, 0] : e === 3 ? [2, 1, 0] : [1, 0]);
function seriesStandings(e) {
  let t = seriesPoints(e.n),
    n = e.names.map((e, t) => ({ idx: t, wins: 0, pts: 0, firsts: 0, dp: 0 }));
  for (let r of e.games)
    r.ranking.forEach((e, i) => {
      ((n[e].pts += t[i] ?? 0), (n[e].dp += r.dp[e] ?? 0), i === 0 && (n[e].wins++, n[e].firsts++));
    });
  let r = [...n].sort(
    (t, n) => (e.n === 2 ? n.wins - t.wins : n.pts - t.pts) || n.firsts - t.firsts || n.dp - t.dp,
  );
  if (e.forfeit) {
    let t = e.forfeit;
    return [
      ...r.filter((e) => e.idx === t.winner),
      ...r.filter((e) => e.idx !== t.winner && e.idx !== t.loser),
      ...r.filter((e) => e.idx === t.loser),
    ];
  }
  return r;
}
function isSeriesOver(e) {
  return (e.n === 2 && seriesStandings(e).some((t) => t.wins >= e.need)) || e.games.length >= seriesMaxGames(e);
}
function seriesMatchPoint(e) {
  return e.n === 2
    ? seriesStandings(e)
        .filter((t) => t.wins === e.need - 1)
        .map((e) => e.idx)
    : e.games.length === seriesMaxGames(e) - 1
      ? [-1]
      : [];
}
var unusedSeriesFields = (e) => fieldsForPlayers(e.n).filter((t) => !e.games.some((e) => e.field === t)),
  lastPlaceOf = (e) => e.games[e.games.length - 1].ranking[e.n - 1];
function pickSeriesField(e, t) {
  let n = unusedSeriesFields(e);
  return t && n.includes(t) ? t : n[Math.floor(Math.random() * n.length)];
}
var openSeriesOverlay = (e, t) => {
    let n = document.createElement(`div`);
    return ((n.className = `to-ov ${e}`), (n.innerHTML = t), document.body.appendChild(n), n);
  },
  waitMsSeries = (e) => new Promise((t) => setTimeout(t, e)),
  closeOverlay = async (e) => {
    (e.classList.add(`out`), await waitMsSeries(260), e.remove());
  };
async function showFieldRoulette(e, t, i = FIELD_IDS) {
  let n = openSeriesOverlay(
    `se-ov`,
    `<div class="to-box wide"><div class="to-title">${escapeHTML(t)}</div><p class="to-sub">第1戦の分野を、ルーレットで決めます！</p><div class="se-wheel"></div><div class="to-msg"></div></div>`,
  );
  (await waitMsSeries(500),
    await spinWheel(
      n.querySelector(`.se-wheel`),
      i.map((e) => `${FIELD_ICONS[e]} ${e === `rel` ? `相対論` : FIELD_NAMES[e]}`),
      i.indexOf(e),
      { colors: i.map((e) => FIELD_COLORS[e]), size: Math.min(300, innerWidth - 70), ms: 5200 },
    ));
  let r = n.querySelector(`.to-msg`);
  ((r.innerHTML = `<span class="se-fieldbig" style="--fc:${FIELD_COLORS[e]}">${FIELD_ICONS[e]} ${FIELD_NAMES[e]}</span>`),
    await waitMsSeries(1500),
    await closeOverlay(n));
}
async function askSeriesField(e, t, n, r) {
  let i = unusedSeriesFields(e),
    a = fieldsForPlayers(e.n).map(
      (e) =>
        `<button class="se-tile${i.includes(e) ? `` : ` used`}" data-f="${e}" style="--fc:${FIELD_COLORS[e]}" ${i.includes(e) ? `` : `disabled`}><b>${FIELD_ICONS[e]}</b><span>${FIELD_NAMES[e]}</span>${i.includes(e) ? `` : `<small>使用済み</small>`}</button>`,
    ).join(``),
    o = openSeriesOverlay(
      `se-ov`,
      `<div class="to-box wide"><div class="to-title">第${e.games.length + 1}戦の分野</div>
    <p class="to-sub">${n ? `前の対戦で下位だった<b>あなた</b>が選びます。得意な分野で取り返そう！` : `前の対戦で下位だった<b>${escapeHTML(t)}</b>が選んでいます…`}</p>
    <div class="se-tiles">${a}</div><div class="to-msg"></div></div>`,
    ),
    s;
  if (n)
    s = await new Promise((e) =>
      o
        .querySelectorAll(`.se-tile:not(.used)`)
        .forEach((t) => t.addEventListener(`click`, () => e(t.dataset.f))),
    );
  else {
    s = r ?? i[0];
    let e = (e) => o.querySelector(`.se-tile[data-f="${e}"]`);
    for (let t = 0; t < 7; t++) {
      let t = i[Math.floor(Math.random() * i.length)];
      e(t).classList.add(`hover`);
      try {
        playSound(`tick`);
      } catch {}
      (await waitMsSeries(260), e(t).classList.remove(`hover`));
    }
  }
  o.querySelector(`.se-tile[data-f="${s}"]`).classList.add(`picked`);
  try {
    playSound(`buy`);
  } catch {}
  return (
    (o.querySelector(`.to-msg`).innerHTML =
      `<span class="se-fieldbig" style="--fc:${FIELD_COLORS[s]}">${FIELD_ICONS[s]} ${FIELD_NAMES[s]}</span>`),
    await waitMsSeries(1500),
    await closeOverlay(o),
    s
  );
}
async function showSeriesScore(e, t) {
  let n = e.games.length + 1,
    r = seriesStandings(e),
    i = seriesMatchPoint(e),
    a =
      e.n === 2
        ? `${e.names.map((e, t) => `${escapeHTML(e)} <b>${r.find((e) => e.idx === t).wins}</b>`).join(` − `)}`
        : r.map((t) => `${escapeHTML(e.names[t.idx])} ${t.pts}点`).join(`　`),
    o = n === seriesMaxGames(e),
    s =
      e.n === 2
        ? i.length === 2
          ? `最終戦！ 勝ったほうが優勝`
          : i.length === 1
            ? `${escapeHTML(e.names[i[0]])} マッチポイント！`
            : ``
        : o
          ? `最終戦！`
          : ``,
    c = openSeriesOverlay(
      `se-ov se-title`,
      `<div class="se-tt"><div class="se-k">第${n}戦</div><div class="se-of">${e.n === 2 ? `${e.need}勝先取` : `全${seriesMaxGames(e)}戦`}</div>
    <div class="se-score">${a}</div><div class="se-field" style="--fc:${FIELD_COLORS[t]}">${FIELD_ICONS[t]} ${FIELD_NAMES[t]}</div>
    ${s ? `<div class="se-mp">${s}</div>` : ``}</div>`,
    );
  try {
    playSound(`start`);
  } catch {}
  (s &&
    setTimeout(() => {
      fxFlash(300, `#fee2e2`);
      try {
        playSound(`attack`);
      } catch {}
    }, 900),
    c.addEventListener(`click`, () => c.classList.add(`out`)),
    await waitMsSeries(s ? 2800 : 2100),
    await closeOverlay(c));
}
function seriesBoardHTML(e, t) {
  let n = seriesStandings(e)
      .map((n, r) => {
        let i =
          e.n === 2
            ? Array.from(
                { length: e.need },
                (t, r) =>
                  `<i class="se-star${r < n.wins ? ` on` : ``}${r === n.wins - 1 && e.games[e.games.length - 1]?.ranking[0] === n.idx ? ` new` : ``}">★</i>`,
              ).join(``)
            : `<b class="se-pts">${n.pts}点</b>`;
        return `<div class="se-row${n.idx === t ? ` me` : ``}"><span class="se-rk">${r + 1}</span><span class="se-nm">${escapeHTML(e.names[n.idx])}</span><span class="se-marks">${i}</span></div>`;
      })
      .join(``),
    r = Array.from({ length: seriesMaxGames(e) }, (t, n) => {
      let r = e.games[n];
      return r
        ? `<div class="se-h" style="--fc:${FIELD_COLORS[r.field]}"><small>第${n + 1}戦</small><b>${FIELD_ICONS[r.field]}</b><span>${escapeHTML(e.names[r.ranking[0]].replace(/（Lv\.\d+）/, ``))}</span></div>`
        : `<div class="se-h empty"><small>第${n + 1}戦</small><b>？</b></div>`;
    }).join(``);
  return `<div class="box se-board"><h2>🏆 ${e.n === 2 ? `${e.need}勝先取` : `全${seriesMaxGames(e)}戦（順位点 ${seriesPoints(e.n).join(`・`)}）`}</h2>${n}<div class="se-hist">${r}</div></div>`;
}
async function showSeriesChampion(e, t) {
  let n = seriesStandings(e),
    r = n[0].idx,
    i = r === t,
    a = openSeriesOverlay(
      `se-ov se-champ`,
      `<div class="se-cbox"><div class="se-trophy">🏆</div><div class="se-ck">${i ? `優勝！` : `優勝`}</div>
    <div class="se-cname">${escapeHTML(e.names[r])}</div>
    <div class="se-csum">${e.n === 2 ? `${n[0].wins} − ${n[1].wins}` : `${n[0].pts}点`}・${e.games.length}戦</div>
    <div class="se-chist">${e.games.map((t, n) => `<span style="--fc:${FIELD_COLORS[t.field]}">第${n + 1}戦 ${FIELD_ICONS[t.field]} ${escapeHTML(e.names[t.ranking[0]].replace(/（Lv\.\d+）/, ``))}</span>`).join(``)}</div>
    <div class="small">タップで閉じる</div></div>`,
    );
  (fxFlash(700), fxWaves(`#ffd66b`));
  try {
    playSound(`discovery`);
  } catch {}
  (i && fxFireworks(10),
    await new Promise((e) => {
      (a.addEventListener(`click`, () => e()), setTimeout(e, 9e3));
    }),
    await closeOverlay(a));
}
function recordSeriesGame(e, t, n, r, i = []) {
  if (e.done || e.games.length >= seriesMaxGames(e)) return;
  let a = r
    .map((e, t) => t)
    .filter((e) => e !== n)
    .sort((e, t) => Number(i.includes(e)) - Number(i.includes(t)) || r[t] - r[e]);
  (e.games.push({ field: t, ranking: [n, ...a], dp: [...r] }), (e.nextField = null), (e.done = isSeriesOver(e)));
}
function hashText(e, n) {
  let t = 0x811c9dc5,
    i = n ? fieldsForPlayers(n) : FIELD_IDS;
  for (let n = 0; n < e.length; n++) ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619) >>> 0));
  return i[t % i.length];
}
var SKIN_COLOR = `#f2c9a0`,
  SKIN_SHADOW = `#e8b48a`,
  INK_COLOR = `#1f2937`,
  faceEyes = (e = 30, t = !1) =>
    (t
      ? `<circle cx="25" cy="${e}" r="5.5" fill="none" stroke="${INK_COLOR}" stroke-width="1.6"/><circle cx="39" cy="${e}" r="5.5" fill="none" stroke="${INK_COLOR}" stroke-width="1.6"/><path d="M30.5 ${e} h3" stroke="${INK_COLOR}" stroke-width="1.6"/>`
      : ``) +
    `<circle cx="25" cy="${e}" r="1.8" fill="${INK_COLOR}"/><circle cx="39" cy="${e}" r="1.8" fill="${INK_COLOR}"/>`,
  faceShape = (e = 14, t = 17, n = 32) =>
    `<ellipse cx="32" cy="${n}" rx="${e}" ry="${t}" fill="${SKIN_COLOR}" stroke="${INK_COLOR}" stroke-width="1.5"/>`,
  faceBody = (e, t = `#fff`) =>
    `<path d="M10 64 Q12 48 32 47 Q52 48 54 64Z" fill="${e}" stroke="${INK_COLOR}" stroke-width="1.5"/><path d="M26 48 L32 56 L38 48" fill="${t}" stroke="${INK_COLOR}" stroke-width="1"/>`,
  faceSVG = (e, t) =>
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="12" fill="${e}"/>${t}</svg>`,
  RESEARCHERS = [
    {
      id: `newton`,
      name: `ニュートン`,
      full: `アイザック・ニュートン`,
      field: `mech`,
      years: `1643–1727`,
      bio: `運動の3法則と万有引力の法則をまとめ、力学をつくった。光の研究や微積分でも知られる。`,
      style: { dp: 1.5, unit: 1.4, buff: 1.4 },
      face: faceSVG(
        `#fde2e2`,
        faceBody(`#7f1d1d`, `#f8fafc`) +
          `<path d="M14 30 Q12 10 32 9 Q52 10 50 30 Q56 44 50 52 Q46 40 46 32 L18 32 Q18 40 14 52 Q8 44 14 30Z" fill="#d6d3d1" stroke="${INK_COLOR}" stroke-width="1.5"/>` +
          faceShape(12, 15, 32) +
          faceEyes(30) +
          `<path d="M29 40 q3 2 6 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/><path d="M32 31 v5" stroke="${SKIN_SHADOW}" stroke-width="1.5"/>` +
          [16, 20, 44, 48]
            .map((e) => `<circle cx="${e}" cy="42" r="4" fill="#e7e5e4" stroke="${INK_COLOR}" stroke-width="1"/>`)
            .join(``),
      ),
    },
    {
      id: `boltzmann`,
      name: `ボルツマン`,
      full: `ルートヴィヒ・ボルツマン`,
      field: `heat`,
      years: `1844–1906`,
      bio: `エントロピーを分子の並び方の数で表した（S = k log W）。統計力学の生みの親。`,
      style: { econ: 1.2, aggro: 1.5 },
      face: faceSVG(
        `#ffedd5`,
        faceBody(`#292524`) +
          faceShape(14, 16, 31) +
          `<path d="M19 22 Q22 12 32 12 Q42 12 45 22 Q40 17 32 17 Q24 17 19 22Z" fill="#57534e" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
          faceEyes(30, !0) +
          `<path d="M17 36 Q18 58 32 58 Q46 58 47 36 Q42 44 32 44 Q22 44 17 36Z" fill="#57534e" stroke="${INK_COLOR}" stroke-width="1.5"/><path d="M28 41 q4 -2 8 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `franklin`,
      name: `フランクリン`,
      full: `ベンジャミン・フランクリン`,
      field: `elec`,
      years: `1706–1790`,
      bio: `雷が電気であることを確かめ、避雷針を考えた。電気の「プラス」と「マイナス」を名づけた。`,
      style: { aggro: 1.3, econ: 1.2 },
      face: faceSVG(
        `#fef3c7`,
        faceBody(`#78350f`, `#fde68a`) +
          faceShape(14, 16, 32) +
          `<path d="M18 30 Q16 44 22 52 L24 40 Q22 34 22 28Z M46 30 Q48 44 42 52 L40 40 Q42 34 42 28Z" fill="#a8a29e" stroke="${INK_COLOR}" stroke-width="1.2"/><path d="M20 24 Q24 18 32 18 Q40 18 44 24" fill="none" stroke="#a8a29e" stroke-width="3"/>` +
          faceEyes(32, !0) +
          `<path d="M28 41 q4 2 8 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `faraday`,
      name: `ファラデー`,
      full: `マイケル・ファラデー`,
      field: `mag`,
      years: `1791–1867`,
      bio: `電磁誘導を発見し、「場」の考え方を生んだ。製本職人の見習いから科学者になった。`,
      style: { econ: 1.6, unit: 1.3 },
      face: faceSVG(
        `#dbeafe`,
        faceBody(`#1e3a8a`) +
          faceShape(13, 16, 33) +
          `<path d="M17 30 Q14 12 32 11 Q50 11 48 30 Q46 20 36 18 Q26 18 22 22 Q19 26 19 34Z" fill="#78716c" stroke="${INK_COLOR}" stroke-width="1.5"/><path d="M19 32 Q18 42 21 46 L22 36Z M45 32 Q46 42 43 46 L42 36Z" fill="#78716c" stroke="${INK_COLOR}" stroke-width="1"/>` +
          faceEyes(32) +
          `<path d="M28 42 q4 3 8 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `young`,
      name: `ヤング`,
      full: `トマス・ヤング`,
      field: `wave`,
      years: `1773–1829`,
      bio: `二重スリットの干渉の実験で、光が波であることを示した。医者で、エジプトの文字の解読にも取り組んだ。`,
      style: { synergy: 1.8, research: 1.2 },
      face: faceSVG(
        `#d1fae5`,
        faceBody(`#14532d`, `#f8fafc`) +
          `<rect x="24" y="44" width="16" height="7" rx="2" fill="#f8fafc" stroke="${INK_COLOR}" stroke-width="1"/>` +
          faceShape(13, 16, 31) +
          [20, 26, 32, 38, 44]
            .map(
              (e, t) =>
                `<circle cx="${e}" cy="${17 + (t % 2) * 2}" r="5" fill="#a16207" stroke="${INK_COLOR}" stroke-width="1"/>`,
            )
            .join(``) +
          faceEyes(31) +
          `<path d="M28 40 q4 2 8 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `curie`,
      name: `キュリー`,
      full: `マリ・キュリー`,
      field: `atom`,
      years: `1867–1934`,
      bio: `放射能を研究し、ポロニウムとラジウムを発見した。物理学と化学の2つでノーベル賞を受けた。`,
      style: { research: 1.7, aggro: 1.3 },
      face: faceSVG(
        `#ede9fe`,
        faceBody(`#1f2937`, `#1f2937`) +
          `<circle cx="32" cy="14" r="7" fill="#57534e" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
          faceShape(12, 15, 33) +
          `<path d="M20 32 Q20 16 32 16 Q44 16 44 32 Q42 22 33 21 L32 24 L31 21 Q22 22 20 32Z" fill="#57534e" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
          faceEyes(32) +
          `<path d="M29 41 q3 1.5 6 0" stroke="${INK_COLOR}" stroke-width="1.4" fill="none"/>`,
      ),
    },
    {
      id: `einstein`,
      name: `アインシュタイン`,
      full: `アルベルト・アインシュタイン`,
      field: `rel`,
      years: `1879–1955`,
      bio: `特殊相対性理論と一般相対性理論をつくった。光電効果の説明でノーベル物理学賞を受けた。`,
      style: { econ: 1.4, research: 1.3, paperLate: 1.4 },
      face: faceSVG(
        `#e0e7ff`,
        faceBody(`#57534e`) +
          `<path d="M10 30 L14 18 L18 24 L20 10 L26 18 L32 6 L38 18 L44 10 L46 24 L50 18 L54 30 Q50 26 46 28 L18 28 Q14 26 10 30Z" fill="#f5f5f4" stroke="${INK_COLOR}" stroke-width="1.3"/>` +
          faceShape(13, 16, 34) +
          `<path d="M19 30 Q22 24 32 24 Q42 24 45 30" fill="#f5f5f4" stroke="${INK_COLOR}" stroke-width="1"/>` +
          faceEyes(33) +
          `<path d="M24 41 Q32 37 40 41 Q36 45 32 43 Q28 45 24 41Z" fill="#e7e5e4" stroke="${INK_COLOR}" stroke-width="1.2"/>`,
      ),
    },
    {
      id: `schrodinger`,
      name: `シュレーディンガー`,
      full: `エルヴィン・シュレーディンガー`,
      field: `qnt`,
      years: `1887–1961`,
      bio: `粒子の波の性質を表す「シュレーディンガー方程式」をつくった。箱の中の猫の思考実験でも知られる。`,
      style: { synergy: 1.5, research: 1.5 },
      face: faceSVG(
        `#ccfbf1`,
        faceBody(`#334155`) +
          `<path d="M26 50 L32 53 L26 56Z M38 50 L32 53 L38 56Z" fill="#b91c1c" stroke="${INK_COLOR}" stroke-width="1"/>` +
          faceShape(13, 16, 32) +
          `<path d="M19 28 Q18 14 32 13 Q46 14 45 28 Q40 19 30 20 Q23 21 19 28Z" fill="#44403c" stroke="${INK_COLOR}" stroke-width="1.3"/>` +
          faceEyes(31, !0) +
          `<path d="M28 40 q4 2 8 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `bernoulli`,
      name: `ベルヌーイ`,
      full: `ダニエル・ベルヌーイ`,
      field: `fluid`,
      years: `1700–1782`,
      bio: `流れの速いところほど圧力が低くなる「ベルヌーイの定理」を見つけた。気体の圧力を分子の運動で説明した先がけでもある。`,
      style: { econ: 1.3, dp: 1.3 },
      face: faceSVG(
        `#e0f2fe`,
        faceBody(`#1e3a8a`, `#f8fafc`) +
          `<path d="M15 30 Q13 11 32 10 Q51 11 49 30 Q52 40 48 46 Q46 38 46 31 L18 31 Q18 38 16 46 Q12 40 15 30Z" fill="#f1f5f9" stroke="${INK_COLOR}" stroke-width="1.5"/>` +
          faceShape(12, 15, 32) +
          faceEyes(30) +
          `<path d="M28 40 q4 2 8 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/>` +
          [17, 47]
            .map(
              (e) =>
                `<circle cx="${e}" cy="36" r="3.5" fill="#f8fafc" stroke="${INK_COLOR}" stroke-width="1"/><circle cx="${e}" cy="43" r="3.5" fill="#f8fafc" stroke="${INK_COLOR}" stroke-width="1"/>`,
            )
            .join(``),
      ),
    },
    {
      id: `onnes`,
      name: `オネス`,
      full: `ヘイケ・カマリング・オネス`,
      field: `solid`,
      years: `1853–1926`,
      bio: `ヘリウムをはじめて液体にし、水銀を冷やして、電気抵抗が急にゼロになる「超伝導」を見つけた。`,
      style: { econ: 1.1, unit: 1.3 },
      face: faceSVG(
        `#e4edc0`,
        faceBody(`#3f3f46`, `#f8fafc`) +
          faceShape(13, 16, 31) +
          `<path d="M19 22 Q22 13 32 13 Q42 13 45 22 Q38 18 32 18 Q26 18 19 22Z" fill="#d4d4d8" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
          faceEyes(30, !0) +
          `<path d="M23 38 Q28 35 32 38 Q36 35 41 38 Q38 42 32 40 Q26 42 23 38Z" fill="#d4d4d8" stroke="${INK_COLOR}" stroke-width="1.2"/>`,
      ),
    },
    {
      id: `kekule`,
      name: `ケクレ`,
      full: `アウグスト・ケクレ`,
      field: `org`,
      years: `1829–1896`,
      bio: `炭素の手は4本で、炭素どうしが鎖のようにつながると考えた。ベンゼンが6つの炭素の輪の形だと示した。`,
      style: { unit: 1.3, synergy: 1.2 },
      face: faceSVG(
        `#ffe4e6`,
        faceBody(`#1f2937`, `#f8fafc`) +
          faceShape(13, 16, 31) +
          `<path d="M18 26 Q19 12 32 12 Q45 12 46 26 Q41 17 32 17 Q23 17 18 26Z" fill="#57534e" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
          faceEyes(30, !0) +
          `<path d="M21 37 Q26 47 32 47 Q38 47 43 37 Q38 41 32 40 Q26 41 21 37Z" fill="#57534e" stroke="${INK_COLOR}" stroke-width="1.2"/>`,
      ),
    },
    {
      id: `davy`,
      name: `デービー`,
      full: `ハンフリー・デービー`,
      field: `inorg`,
      years: `1778–1829`,
      bio: `電池の電気で物を分ける（電気分解）方法で、ナトリウム・カリウム・バリウムなどを初めて取り出した。笑気ガスや、炭鉱の安全灯でも知られる。`,
      style: { unit: 1.2, econ: 1.1 },
      face: faceSVG(
        `#e0f2fe`,
        faceBody(`#1e3a8a`, `#f8fafc`) +
          faceShape(13, 16, 31) +
          `<path d="M17 28 Q16 12 32 11 Q48 12 47 28 Q44 18 38 17 Q34 21 26 18 Q20 20 17 28Z" fill="#78350f" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
          faceEyes(30) +
          `<path d="M27 41 q5 3 10 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    {
      id: `nernst`,
      name: `ネルンスト`,
      full: `ヴァルター・ネルンスト`,
      field: `echem`,
      years: `1864–1941`,
      bio: `電池の電圧が、液のイオンの濃さでどう変わるかを表す式（ネルンストの式）を導いた。熱力学の第三法則でも知られ、1920年にノーベル化学賞。`,
      style: { unit: 1.2, econ: 1.1 },
      face: faceSVG(
        `#cffafe`,
        faceBody(`#334155`, `#f8fafc`) +
          faceShape(13, 16, 31) +
          `<path d="M18 25 Q19 14 26 13 Q24 17 23 22 Z M46 25 Q45 14 38 13 Q40 17 41 22 Z" fill="#9ca3af" stroke="${INK_COLOR}" stroke-width="1.1"/>` +
          faceEyes(30) +
          `<circle cx="26" cy="30" r="4.2" fill="none" stroke="${INK_COLOR}" stroke-width="1.1"/><circle cx="38" cy="30" r="4.2" fill="none" stroke="${INK_COLOR}" stroke-width="1.1"/><path d="M30.2 30 h3.6" stroke="${INK_COLOR}" stroke-width="1.1"/>` +
          `<path d="M24 39 Q28 36 32 38 Q36 36 40 39 Q36 41 32 40 Q28 41 24 39Z" fill="#6b7280" stroke="${INK_COLOR}" stroke-width="1.1"/>`,
      ),
    },
    {
      id: `arrhenius`,
      name: `アレニウス`,
      full: `スヴァンテ・アレニウス`,
      field: `kin`,
      years: `1859–1927`,
      bio: `温度が上がると反応がどれだけ速くなるかを表す式（アレニウスの式）を示した。水に溶けると物がイオンに分かれるという考え（電離説）で、1903年にノーベル化学賞。`,
      style: { unit: 1.2, econ: 1.1 },
      face: faceSVG(
        `#ffedd5`,
        faceBody(`#44403c`, `#f8fafc`) +
          faceShape(14, 16, 31) +
          `<path d="M18 26 Q17 13 32 12 Q47 13 46 26 Q43 19 37 18 Q31 16 25 19 Q20 21 18 26Z" fill="#d6d3d1" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
          faceEyes(30) +
          `<path d="M22 37 Q27 34 32 36 Q37 34 42 37 Q39 40 32 39 Q25 40 22 37Z" fill="#a8a29e" stroke="${INK_COLOR}" stroke-width="1.1"/>` +
          `<path d="M27 43 q5 2 10 0" stroke="${INK_COLOR}" stroke-width="1.3" fill="none"/>`,
      ),
    },
    {
      id: `staudinger`,
      name: `シュタウディンガー`,
      full: `ヘルマン・シュタウディンガー`,
      field: `poly`,
      years: `1881–1965`,
      bio: `高分子が、小さな分子の集まりではなく、長い鎖のような大きな分子だと主張した。1953年にノーベル化学賞。`,
      style: { unit: 1.4, econ: 1.1 },
      face: faceSVG(
        `#fef3c7`,
        faceBody(`#44403c`, `#f8fafc`) +
          faceShape(13, 16, 31) +
          `<path d="M17 30 Q16 20 21 17 Q19 24 20 31Z M47 30 Q48 20 43 17 Q45 24 44 31Z" fill="#a8a29e" stroke="${INK_COLOR}" stroke-width="1.1"/>` +
          faceEyes(30) +
          `<circle cx="26" cy="30" r="5" fill="none" stroke="${INK_COLOR}" stroke-width="1.3"/><circle cx="38" cy="30" r="5" fill="none" stroke="${INK_COLOR}" stroke-width="1.3"/><path d="M31 30 h2" stroke="${INK_COLOR}" stroke-width="1.3"/>` +
          `<path d="M28 41 q4 2 8 0" stroke="${INK_COLOR}" stroke-width="1.5" fill="none"/>`,
      ),
    },
    // 糖質化学（lab-sugar2【1】）
    {
      id: `fischer`,
      name: `フィッシャー`,
      full: `エミール・フィッシャー`,
      field: `sugar`,
      years: `1852–1919`,
      bio: `ブドウ糖など糖の立体的な形を決め、それを紙の上に書き表す方法（フィッシャー投影式）を作った。酵素と相手の物は「鍵と鍵穴」のように合うと考えた。1902年にノーベル化学賞。`,
      style: { unit: 1.2, econ: 1.2 },
      face: faceSVG(
        `#ede9fe`,
        faceBody(`#1f2937`, `#f8fafc`) +
          faceShape(14, 16, 31) +
          `<path d="M19 24 Q20 14 32 13 Q44 14 45 24 Q41 18 32 18 Q23 18 19 24Z" fill="#78716c" stroke="${INK_COLOR}" stroke-width="1.1"/>` +
          faceEyes(29) +
          `<path d="M20 36 Q22 50 32 52 Q42 50 44 36 Q40 42 32 41 Q24 42 20 36Z" fill="#57534e" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
          `<path d="M23 37 Q28 33 32 36 Q36 33 41 37 Q37 40 32 38 Q27 40 23 37Z" fill="#44403c" stroke="${INK_COLOR}" stroke-width="1.1"/>`,
      ),
    },
  ].filter((e) => !OFF_FIELD_IDS.includes(e.field));
// 今いるラボの研究者（「おまかせ」もラボの中から選ぶ。lab-split2【3】）
function labResearchers() {
  let r = RESEARCHERS.filter((t) => LB.inLab(t.field));
  return r.length ? r : RESEARCHERS;
}
function researcherById(e) {
  return RESEARCHERS.find((t) => t.id === e);
}
function researcherOfField(e) {
  return RESEARCHERS.find((t) => t.field === e) ?? RESEARCHERS[0];
}
var WIN_MODELS = {
  mech: {
    w: [
      1.45856, 0.5917, -0.57423, 0.02093, 0.1384, -0.10774, 0.24527, 0.2968, 0.27622, 0, 0.1592, -0.08862,
      0.09571, -0.44445, -0.41755, 0.88431, 0.01747, 0.79537, 0.51256, 0.05931, -0.03079, -0.43442, -0.45379,
      -0.35021, 0, 0, 0.20295, 0, 0, 0.06095, 0, 0, -0.12212, 0, 0, 0.06867, 0, 0, -0.47779, -0.19201,
      0.32083, 0.12472, -0.02289, -0.08707, 0.01492, 0.03497, -0.04827, 0.0986, 0.10224, -0.22719, 0.17247,
      0.09012, -0.10764, -0.05214, 0.00801, -0.06619, 0.04589, 0.14901, -0.15355, 0.16352, 0.0929, -0.17431,
      -0.04273, -0.04089, 0.04778, -0.02761, -0.04413, 0.03225, 0.05002, -0.03706, 0.00886, -0.13153, 0, 0,
      -0.17544, 0, 0, -0.06344, 0, 0, 0.28943, 0, 0, -0.08961, -0.04855, 0.02222, 0.15138, 0, 0, -0.29239, 0,
      0, 0.26993, 0.12548, -0.17515, -0.19389, 0, 0, -0.20994, -0.09902, 0.14436, -0.04864, -0.05606, 0.03879,
      -0.0871, -0.08601, 0.12897, 0.07768, 0, 0, 0.02912, 0, 0, -0.0652, 0, 0, -0.0667, 0, 0, 0.05368, 0, 0,
      0.43997, 0, 0, -0.62657, 0, 0, -0.0576, 0, 0, -0.08217, 0.14432, 0.20535, -0.04296, 0.09004, 0.21704,
    ],
    trainedOn: 7492,
    note: `winprob 2026-12-04T09:48`,
  },
  heat: {
    w: [
      1.58284, 0.59585, -0.68165, 0.15267, 0.12258, -0.01849, 0.2537, 0.50501, 0.41923, -0.05935, -0.02199,
      -0.07115, -0.01296, -0.56108, -0.3913, 0.90119, -0.0858, 1.04087, 0.52122, -0.21095, 0.17774, -0.16977,
      -0.343, 0.00376, 0, 0, 0.05944, 0, 0, 0.28175, 0, 0, -0.22046, 0, 0, -0.34616, -0.12689, 0.23535,
      -0.07267, 0.13126, -0.01426, 0.13373, 0.26033, -0.38273, 0.34252, 0.13608, -0.14717, -0.17422, -0.00521,
      0.02886, 0.02052, 0.04298, -0.04097, -0.28144, -0.11804, 0.21628, -0.01758, -0.01642, 0.02128, 0.06167,
      0.05222, -0.01457, -0.00358, 0.02106, -0.00172, -0.05936, 0.01776, 0.02037, 0.02525, 0, 0, 0.08633, 0,
      0, -0.11744, 0, 0, 0.0395, 0, 0, -0.25806, -0.12135, 0.22044, -0.00947, -0.03709, 0.04713, -0.126, 0, 0,
      0.0392, 0, 0, -0.08515, 0.01758, -0.05841, 0.1269, 0, 0, -0.04349, -0.02759, 0.01553, -0.02204,
      -0.05336, 0.04582, -0.03511, 0, 0, 21e-5, 99e-5, -0.00261, -0.01759, 0, 0, 0.06102, 0, 0, -0.143, 0, 0,
      0.04183, 0, 0, 0.20566, 0, 0, -0.24977, 0, 0, 0.40627, 0, 0, 0.1017, 0, 0, -0.09741, -0.06139, 0.06008,
      0.0627, -0.40314, -0.0453,
    ],
    trainedOn: 9020,
    note: `winprob 2026-12-04T10:08`,
  },
  elec: {
    w: [
      4.42518, 1.55197, -1.85657, 0.26079, -1.42411, 0.22546, -0.00372, 0.04458, -0.5143, 0, 0.06314,
      -0.34795, 1.54456, -0.63781, -0.27182, 4.90812, -0.25161, 4.0206, 1.03885, -0.33428, -1.95474, -0.06494,
      -0.65244, -0.48991, 0, 0, -0.05881, 0, 0, -2.59505, 0, 0, -0.04619, -0.53868, 0.19877, -0.70217,
      -0.18836, 1.15468, -0.57733, 0, 0, 0.07057, 0, 0, 2.9279, 0, 0, 2.7708, -0.34246, -0.3596, 1.5637,
      -0.84962, -0.95993, -0.36023, 0, 0, -0.6653, -0.21603, 0.65893, -1.00745, 0, 0, 1.27149, 1.05985,
      -2.11731, 2.72475, 0, 0, -1.60917, 0, 0, 0.90901, 0, 0, 0.37041, -0.56123, 0.52479, 1.12881, -1.30818,
      0.02412, -1.46556, -0.08968, 0.8445, 2.02433, -0.80689, -1.20306, 0.83019, 0.26796, -0.17227, -0.21797,
      -0.46893, 0.61564, 0.55241, -0.67218, 1.3997, -1.16962, -0.22984, 0.79635, -0.73681, -2.13888, 1.76469,
      -1.86802, 0, 0, -0.01925, 0, 0, 1.15179, 0, 0, -0.38683, 0, 0, -0.28008, 0, 0, -5.5963, 0, 0, 1.39581,
      0, 0, 0.26855, 0, 0, 2.09439, 0, 0, -1.33321, 0, 0, -1.39934, 0, 0, -0.23762, -0.18331, -0.09577,
      0.35082, -0.22051, -0.10274,
    ],
    trainedOn: 8748,
    note: `winprob 2026-12-04T10:36`,
  },
  mag: {
    w: [
      1.27421, 0.54531, -0.48053, 0.03537, -0.04691, -0.25174, 0.47307, 0.56466, 0.27542, 0, 0.18882,
      -0.06104, 0.0169, -0.7368, -0.36091, 0.79372, 0.06478, 0.79612, 0.65958, 0.09689, -0.22587, -0.39647,
      -0.74597, -0.19073, 0, 0, -0.06897, -0.01783, 0.0113, 0.24314, 0.08541, -0.1344, -0.05684, -0.09525,
      0.10824, 0.02373, 0.0241, -0.00254, 0.06789, 0.08365, -0.09426, -0.05105, -0.01964, 0.02083, -0.03812,
      0, 0, 0.09186, 0.04329, -0.06072, -0.01779, 0, 0, 0.39376, 0.22617, -0.50954, -0.08961, 0, 0, -0.30023,
      0, 0, -0.02199, 0, 0, 0.14271, 0, 0, -0.10831, 0, 0, -0.1179, 0.09606, -0.02192, 0.07381, 0.02333,
      0.00642, 0.15601, -0.01236, -0.07117, -0.1884, -0.10799, 0.14231, 0.16284, 0.11529, -0.21727, -0.08577,
      -0.05563, 0.05131, -0.01681, -0.05233, 0.06315, -0.17247, -0.08952, 0.11264, 0.07775, 0, 0, -0.08975, 0,
      0, -0.21739, 0, 0, -0.14804, 0, 0, 0.10798, 0, 0, -0.13365, 0, 0, -0.00985, 0, 0, -0.20166, 0, 0,
      -0.09398, 0, 0, -0.19805, 0, 0, -0.42023, 0, 0, -0.05441, 0.11943, -0.32129, 0.14222, -0.32856, 0.11599,
    ],
    trainedOn: 7124,
    note: `winprob 2026-12-04T10:51`,
  },
  wave: {
    w: [
      1.54062, 0.59071, -0.61927, 0.04579, 0.1551, -0.14635, -38e-5, 0.12583, 0.20192, 0, 0.29719, -0.2267,
      -0.00723, -0.21395, -0.31559, 0.92134, -0.02856, 0.88021, 0.10764, -0.03397, -0.17849, -0.74288,
      0.13348, -0.0476, 0, 0, 0.02813, 0, 0, 0.12961, 0, 0, -0.25387, 0, 0, 0.5729, 0, 0, 0.04807, 0, 0,
      -0.07271, 0, 0, 0.39087, 0, 0, 0.16497, 0, 0, 0.17889, 0, 0, 0.05949, 0, 0, -0.34243, -0.21881, 0.34189,
      0.01793, 0.20546, -0.2473, 0.23819, 0.09951, -0.15614, -0.24392, -0.01603, 0.09448, 0.08395, -0.01177,
      -0.03034, -0.06584, -0.00669, 0.00915, 0.0043, 0.00622, -0.0043, 0.053, 0.08357, -0.14068, -0.27228,
      -0.22105, 0.37488, 0.11428, 0.14787, -0.14584, 0.01814, 0, 0, -0.29713, 0, 0, -0.19836, 0, 0, -0.17153,
      0, 0, 0.08648, 0, 0, -0.17877, 0, 0, -0.07871, 0.07264, -0.08706, -0.01856, -0.01994, 0.01536, -0.19597,
      -0.09598, 0.10643, -0.00613, 0.09133, -0.10026, -0.29356, -0.1531, 0.18239, 13e-5, 0.04651, -0.01464,
      -0.00663, 84e-5, 0.01736, -0.25415, -0.09384, 0.18184, -0.04743, 0, 0, -0.14588, 0, 0, -0.287, 0.04176,
      0.15574, 0.20243, 0.21108, 0.3502,
    ],
    trainedOn: 7448,
    note: `winprob 2026-12-04T11:01`,
  },
  atom: {
    w: [
      3.41506, 1.0721, -1.36274, -0.29426, 18e-5, -0.34999, 0.5257, 0.29499, -0.34139, 0, -0.02304, -0.26983,
      0.03278, -0.59381, 0.51987, 2.24869, -0.28753, 2.31913, 0.21692, 0.11504, -0.25446, -0.32085, -0.38525,
      0.10487, 0, 0, -1.06316, 0, 0, -1.42058, 0, 0, -0.89573, -0.41311, 0.6901, -1.18387, 0.09059, 0.30892,
      0.41842, -0.26024, -0.4362, 0.19684, 0.01724, 0.08081, -0.14047, -0.23558, 0.24658, 0.28885, 0.12463,
      0.01889, -0.03676, 0.20324, -0.29471, -0.34802, 0, 0, -1.03092, 0, 0, 0.79212, 0, 0, 0.23747, 0.0898,
      -0.43435, 0.05958, 0.25917, -0.04802, 0.33015, 0.34962, 0.02208, -0.47219, 0.62471, -0.38336, -0.20562,
      -0.17244, 0.15379, -1.59381, -0.97799, 1.99649, 0.70894, 0.05726, -0.22601, -1.18468, -1.20788, 1.40219,
      0.94511, 0, 0, -0.33999, 0, 0, 0.39752, 0, 0, 0.22489, 0.07494, 0.0342, 0.3891, 0, 0, 0.08058, 0, 0,
      -0.83623, 0, 0, 0.37553, -0.0562, 0.00849, -0.1794, -0.06693, 0.16537, -0.53861, 0, 0, -0.47231, 0, 0,
      0.69049, 0, 0, 0.92214, 0, 0, 0.30762, 0, 0, 2.42348, 0, 0, -0.46167, -0.45603, 0.27202, -0.01956, 0, 0,
      -0.24418, 0.13182, -0.158, 0.18191, -0.05848, -0.35972,
    ],
    trainedOn: 6516,
    note: `winprob 2026-12-04T10:39`,
  },
  rel: {
    w: [
      3.43791, 0.67527, -0.85007, 0.24515, 0.77866, 0.0457, 0.06417, 0.1192, 0.32211, 0, 0.20483, -0.31088,
      -0.19873, -0.0543, -0.65884, 2.80616, -0.17421, 2.28671, 0.25361, 0.83279, -0.08569, -0.31549, -0.84387,
      -0.02528, 0, 0, -0.292, 0, 0, -1.07569, 0, 0, 0.00671, 0, 0, -1.209, 0, 0, 1.28032, 0, 0, 0.1345, 0, 0,
      1.03976, 0, 0, 0.17928, 0.11221, -0.24111, 0.65696, 0.51541, -0.5603, 1.07658, 0, 0, -2.06674, 0, 0,
      0.25977, 0.07154, -0.32269, 1.02688, -0.18572, -0.42857, -0.28162, -0.48838, 0.93783, -1.01993, 0, 0,
      0.86076, 0.24589, -0.23368, 0.12037, -0.04693, -0.2594, 0.14632, 0.26536, -0.42266, 0.71615, 0, 0,
      -0.62229, -0.16881, 0.09009, 0.5144, 0, 0, -1.70653, 0, 0, 0.49316, 0, 0, 0.45348, 0, 0, 0.57387,
      0.13242, -0.46623, -0.31594, -0.59113, 0.72745, 0.11654, -0.3123, 0.40215, 0.14496, 0, 0, 1.06091,
      91e-5, -0.54349, 0.45184, 0, 0, 0.25407, 0.09541, -0.38157, -0.56407, -0.07088, 0.16982, 0.31938, 0, 0,
      -0.23998, 0.0031, 0.1806, 0.69384, 0, 0, -1.67657, 0, 0, 0.17495, 0.06753, -0.45109, 0.08355, 0.73055,
      0.25865,
    ],
    trainedOn: 7212,
    note: `winprob 2026-12-04T10:45`,
  },
  qnt: {
    w: [
      2.52161, 0.91851, -0.7526, -0.39966, -0.24196, 0.17747, 0.56053, 0.53031, 0.82393, 0, 0.05915, 0.12676,
      1.05025, -0.8144, -1.03887, 1.88523, 0.16631, 1.46788, -0.29235, 0.20944, -0.79786, 0.09989, -0.38002,
      2.15517, 0, 0, -0.00683, 0.05792, -0.00698, -0.72889, 0, 0, 0.27355, 0, 0, -0.54697, 0, 0, -0.65175, 0,
      0, -1.65565, 0, 0, -0.28008, 0, 0, 0.82087, -0.00145, -0.71664, 0.71457, 0.14916, -0.50134, 0.02113,
      0.06091, 0.0791, 0.58903, 0.17021, -0.61261, 0.7093, 0, 0, -0.08196, 0, 0, -0.06756, -0.226, 0.28742,
      -1.39231, 0, 0, -0.55595, 0.00204, 0.24552, -0.27832, -0.11001, 0.48468, -0.17344, 0.36996, -0.06332,
      0.63638, 0, 0, -0.21325, 0, 0, -1.29827, 0, 0, -0.52365, 0, 0, 0.58018, 0.46965, -0.42257, -0.17564,
      -0.39208, 0.56357, 0.73691, -0.18945, 0.00722, -0.0142, 0, 0, -0.38143, 0, 0, 0.13823, 0.29153,
      -0.05391, 0.19695, 0, 0, 0.53259, 0.46286, -0.1613, 0.00156, 0, 0, 1.58622, 0.82416, -1.37967, -1.86186,
      0, 0, -0.80498, 0, 0, 0.25622, 0.28314, -0.28781, -0.23283, -0.13358, 0.06803,
    ],
    trainedOn: 6364,
    note: `winprob 2026-12-04T10:54`,
  },
};
function estimateWinChances(e) {
  let t = e.s.fields?.length === 1 ? e.s.fields[0] : null,
    n = t ? WIN_MODELS[t] : void 0;
  if (!n?.w?.length || e.s.finished) return null;
  let r = e.s.players.map((t) => predictWinChance(n, featureVector(e, t.idx))),
    i = r.reduce((e, t) => e + t, 0);
  return i > 0 ? r.map((e) => e / i) : r.map(() => 1 / r.length);
}
function winModelWeights(e) {
  let t = e ? WIN_MODELS[e] : void 0;
  return t?.w?.length ? t.w : null;
}
var SNAPSHOT_LOG_TAIL = 20;
function takeSnapshot(e, t, n = []) {
  let { log: r, ...i } = e.s,
    a = { s: JSON.stringify(i), n: e.s.log.length };
  return (t && (a.t = !0), n.length && (a.c = n.slice(0, 3)), a);
}
function restoreSnapshot(e, t, n) {
  let r = JSON.parse(e[n].s);
  r.log = t.slice(0, e[n].n);
  let i = {};
  return new Game(
    r,
    r.players.map(() => i),
  );
}
var REPLAY_DB_NAME = `pl-replays`,
  STORE_META = `meta`,
  STORE_BODY = `body`;
function openReplayDB() {
  return new Promise((e, t) => {
    let n = indexedDB.open(REPLAY_DB_NAME, 1);
    ((n.onupgradeneeded = () => {
      (n.result.createObjectStore(STORE_META, { keyPath: `id` }), n.result.createObjectStore(STORE_BODY));
    }),
      (n.onsuccess = () => e(n.result)),
      (n.onerror = () => t(n.error)));
  });
}
function idbResult(e) {
  return new Promise((t, n) => {
    ((e.onsuccess = () => t(e.result)), (e.onerror = () => n(e.error)));
  });
}
async function packJSON(e) {
  let t = JSON.stringify(e);
  if (typeof CompressionStream > `u`) return t;
  let n = new Blob([t]).stream().pipeThrough(new CompressionStream(`gzip`));
  return await new Response(n).blob();
}
async function unpackJSON(e) {
  if (typeof e == `string`) return JSON.parse(e);
  let t = e.stream().pipeThrough(new DecompressionStream(`gzip`));
  return JSON.parse(await new Response(t).text());
}
async function listLocalReplays() {
  try {
    return (await idbResult((await openReplayDB()).transaction(STORE_META).objectStore(STORE_META).getAll())).sort((e, t) =>
      e.date < t.date ? 1 : -1,
    );
  } catch {
    return [];
  }
}
var replaySignature = (e) => [e.mode, e.fields.join(`,`), e.names.join(`,`), e.dp.join(`,`), e.rounds, e.winner].join(`|`);
async function packedToBase64(e) {
  if (typeof e == `string`) {
    if (typeof CompressionStream > `u`) return null;
    e = await new Response(new Blob([e]).stream().pipeThrough(new CompressionStream(`gzip`))).blob();
  }
  let t = new Uint8Array(await e.arrayBuffer()),
    n = ``;
  for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
  return btoa(n);
}
var base64ToBlob = (e) => new Blob([Uint8Array.from(atob(e), (e) => e.charCodeAt(0))]);
async function uploadReplay(e, t) {
  let n = await packedToBase64(t);
  if (!n) return;
  let { cloud: r, ...i } = e;
  await supabase.rpc(`put_replay`, {
    p_id: e.id,
    p_sig: replaySignature(e),
    p_meta: i,
    p_body: n,
    p_fav: e.fav,
    p_played: e.date,
  });
}
async function fetchCloudReplays() {
  let { data: e, error: t } = await supabase.from(`user_replays`)
    .select(`id,meta,fav`)
    .order(`played_at`, { ascending: !1 })
    .limit(200);
  return t || !e ? null : e.map((e) => ({ ...e.meta, id: e.id, fav: !!e.fav }));
}
// リプレイは、今いるラボの分野の物だけ（lab-split2【3】【9-5】）。「新しい20試合だけ残す」もラボごと
var replayInLab = (m) => (LB.labOfFields(m?.fields) ?? `physics`) === LB.LAB;
async function listReplays() {
  let e = (await listLocalReplays()).filter(replayInLab),
    t = null;
  try {
    t = await currentUserId();
  } catch {
    t = null;
  }
  if (!t) return e;
  let n = null;
  try {
    n = await fetchCloudReplays();
  } catch {
    n = null;
  }
  if (!n) return e;
  n = n.filter(replayInLab);
  let r = new Set(n.map(replaySignature)),
    i = new Set(e.map(replaySignature)),
    a = new Map(n.map((e) => [replaySignature(e), e.fav]));
  for (let t of e) {
    let e = a.get(replaySignature(t));
    e !== void 0 && e !== t.fav && ((t.fav = e), setReplayFavLocal(t.id, e));
  }
  let o =
      n
        .filter((e) => !e.fav)
        .map((e) => e.date)
        .sort()[0] ?? ``,
    s = n.filter((e) => !e.fav).length >= SNAPSHOT_LOG_TAIL,
    c = e.filter((e) => !r.has(replaySignature(e)) && (e.owner === t || !e.owner) && (e.fav || !s || e.date > o));
  (async () => {
    for (let e of c)
      try {
        let n = await loadReplayBody(e.id);
        n !== void 0 && (await uploadReplay({ ...e, owner: t }, n));
      } catch {}
  })();
  let l = n.filter((e) => !i.has(replaySignature(e))).map((e) => ({ ...e, cloud: !0 })),
    u = [...e, ...l].sort((e, t) => (e.date < t.date ? 1 : -1)),
    d = u.filter((e) => !e.fav),
    f = new Set(d.slice(SNAPSHOT_LOG_TAIL).map((e) => e.id));
  return u.filter((e) => !f.has(e.id));
}
async function loadReplayBody(e) {
  return await idbResult((await openReplayDB()).transaction(STORE_BODY).objectStore(STORE_BODY).get(e));
}
async function setReplayFavLocal(e, t) {
  let n = await openReplayDB(),
    r = await idbResult(n.transaction(STORE_META).objectStore(STORE_META).get(e));
  r && ((r.fav = t), await idbResult(n.transaction(STORE_META, `readwrite`).objectStore(STORE_META).put(r)));
}
async function saveReplay(e, t) {
  let n = await openReplayDB(),
    r = await packJSON(t);
  try {
    e.owner = await currentUserId();
  } catch {
    e.owner = null;
  }
  e.owner && uploadReplay(e, r).catch(() => {});
  let i = n.transaction([STORE_META, STORE_BODY], `readwrite`);
  (i.objectStore(STORE_META).put(e),
    i.objectStore(STORE_BODY).put(r, e.id),
    await new Promise((e, t) => {
      ((i.oncomplete = () => e()), (i.onerror = () => t(i.error)));
    }));
  // 消すのは、このリプレイと同じラボの、お気に入りでない21試合目から（もう片方のラボのリプレイは数えない）
  let lab = LB.labOfFields(e.fields) ?? `physics`,
    a = (await listLocalReplays()).filter((t) => !t.fav && (LB.labOfFields(t.fields) ?? `physics`) === lab).slice(SNAPSHOT_LOG_TAIL);
  if (a.length) {
    let e = n.transaction([STORE_META, STORE_BODY], `readwrite`);
    for (let t of a) (e.objectStore(STORE_META).delete(t.id), e.objectStore(STORE_BODY).delete(t.id));
  }
}
async function loadReplay(e) {
  try {
    let t = await openReplayDB(),
      n = await idbResult(t.transaction(STORE_META).objectStore(STORE_META).get(e)),
      r = await idbResult(t.transaction(STORE_BODY).objectStore(STORE_BODY).get(e));
    if (n && r !== void 0) return { meta: n, data: await unpackJSON(r) };
    let { data: i } = await supabase.from(`user_replays`).select(`id,meta,fav,body`).eq(`id`, e).limit(1),
      a = i?.[0];
    if (!a) return null;
    let o = { ...a.meta, id: e, fav: !!a.fav, cloud: !1 },
      s = base64ToBlob(a.body),
      c = t.transaction([STORE_META, STORE_BODY], `readwrite`);
    return (c.objectStore(STORE_META).put(o), c.objectStore(STORE_BODY).put(s, e), { meta: o, data: await unpackJSON(s) });
  } catch {
    return null;
  }
}
async function deleteReplay(e) {
  try {
    let t = (await openReplayDB()).transaction([STORE_META, STORE_BODY], `readwrite`);
    (t.objectStore(STORE_META).delete(e.id),
      t.objectStore(STORE_BODY).delete(e.id),
      await new Promise((e, n) => {
        ((t.oncomplete = () => e()), (t.onerror = () => n(t.error)));
      }));
  } catch {}
  try {
    (await currentUserId()) && (await supabase.from(`user_replays`).delete().eq(`sig`, replaySignature(e)));
  } catch {}
}
async function setReplayFav(e, t) {
  e.cloud || (await setReplayFavLocal(e.id, t));
  try {
    (await currentUserId()) && (await supabase.rpc(`fav_replay_sig`, { p_sig: replaySignature(e), p_fav: t }));
  } catch {}
}
function featureGroup(e) {
  return [`点差`, `自分の点`, `勝利点までの残り`, `点差×周回`].includes(e)
    ? `点`
    : e === `J`
      ? `J`
      : [`デッキの平均の値段`, `デッキの枚数`, `エントロピー`, `論文の数`].includes(e) ||
          e.startsWith(`持っている:`)
        ? `デッキ`
        : [`実験台の数`, `実験台の力の合計`, `計測できる粒子`, `実験台の耐久の合計`, `装置の数`].includes(
              e,
            ) || e.startsWith(`自分の実験台:`)
          ? `実験台`
          : [`相手の実験台の力`, `相手の計測できる粒子`, `相手の実験台の数`].includes(e) ||
              e.startsWith(`相手の実験台:`)
            ? `相手`
            : [`大発見`, `研究テーマの残り`].includes(e) || e.startsWith(`テーマ`)
              ? `研究`
              : null;
}
function boughtCardNames(e, t, n) {
  return e
    .slice(t)
    .filter((e) => e.player === n && /を買った/.test(e.text))
    .map((e) => e.text.replace(/を買った.*$/, ``));
}
function explainWinChange(e, t, n, r, i) {
  let a = e.s.fields?.length === 1 ? e.s.fields[0] : null,
    o = winModelWeights(a);
  if (!o || !a) return [];
  let s = featureNames(a),
    c = featureVector(e, n),
    l = featureVector(t, n),
    u = new Map();
  for (let e = 0; e < Math.min(o.length, c.length, s.length); e++) {
    let t = featureGroup(s[e]);
    t && u.set(t, (u.get(t) ?? 0) + o[e] * (l[e] - c[e]));
  }
  let d = i === `cpu` ? 1 : -1,
    f = [...u.entries()]
      .map(([e, t]) => [e, t * d])
      .filter(([, e]) => e > 0.04)
      .sort((e, t) => t[1] - e[1])
      .slice(0, 3),
    [p, m] = i === `cpu` ? [t, e] : [e, t],
    h = p.p(n),
    g = m.p(n),
    _ = (e) => e.s.players.filter((e) => e.idx !== n),
    v = (e) => _(e).reduce((e, t) => e + t.field.length, 0),
    y = (e) => _(e).reduce((t, n) => t + n.field.reduce((t, n) => t + Math.max(0, e.power(n)), 0), 0),
    b = (e) => e.p(n).field.reduce((t, n) => t + Math.max(0, e.power(n)), 0),
    x = [];
  for (let [e] of f)
    if (e === `点`) {
      let e = h.dp - g.dp;
      x.push(e > 0 ? `この番で取れる点が${e}点多い` : `点差の形が良い（相手との差を広げる・縮める）`);
    } else if (e === `J`) {
      let e = h.J - g.J;
      x.push(e > 0 ? `次の番に使えるJが${e}多く残る` : `Jの使い方が良い（ためすぎない）`);
    } else if (e === `デッキ`) {
      let e = boughtCardNames(p.s.log, r, n),
        t = boughtCardNames(m.s.log, r, n),
        i = e.filter((e) => !t.includes(e)),
        a = (e) => [...e.deck, ...e.hand, ...e.discard, ...e.played].filter((e) => e === `ENT`).length;
      i.length
        ? x.push(`「${[...new Set(i)].slice(0, 2).join(`」「`)}」を買って、デッキを強くしている`)
        : a(h) < a(g)
          ? x.push(`いらないカード（エントロピー）がデッキに入らない`)
          : x.push(`デッキの中身が良い（あとで使えるカードがそろう）`);
    } else if (e === `実験台`) {
      let e = h.field.length - g.field.length,
        t = b(p) - b(m);
      x.push(
        e > 0
          ? `実験台の粒子・装置が${e}体多い（力の合計 ${t >= 0 ? `+` : ``}${t}）→ 次の番から計測で点を取りやすい`
          : t > 0
            ? `実験台の力の合計が${t}多い → 攻撃・計測で有利`
            : `実験台にどのカードを置くかが良い`,
      );
    } else if (e === `相手`) {
      let e = v(m) - v(p),
        t = y(m) - y(p);
      x.push(
        e > 0
          ? `相手の実験台を${e}体多く減らしている → 相手が点を取りにくい`
          : t > 0
            ? `相手の実験台の力を${t}多く削っている`
            : `相手の実験台への対応が良い`,
      );
    } else
      e === `研究` &&
        x.push(
          h.discovered.length > g.discovered.length
            ? `大発見を作っている`
            : `研究テーマ・大発見に近づいている（材料がそろう）`,
        );
  return x;
}
var NOTABLE_LOG_KINDS = new Set([`buy`, `play`, `research`, `discovery`, `attack`, `destroy`, `dp`, `res`, `chain`]);
function summarizeActions(e, t, n, r) {
  let i = new Map();
  for (let a of e.slice(t, n)) {
    if (a.player !== r || !NOTABLE_LOG_KINDS.has(a.kind ?? ``)) continue;
    let e = a.text.replace(/（共鳴カウンターを\d+使った）/, ``);
    i.set(e, (i.get(e) ?? 0) + 1);
  }
  let a = [...i.entries()].map(([e, t]) => (t > 1 ? `${e}×${t}` : e));
  return (
    a.length > 9 &&
      (a = [...a.filter((e) => !/を出した/.test(e)), ...a.filter((e) => /を出した/.test(e))].slice(0, 9)),
    a
  );
}
async function reviewTurn(e, t, n) {
  let r = e[n];
  if (!r.t) return null;
  let i = restoreSnapshot(e, t, n);
  if (i.s.finished) return null;
  let a = i.cur.idx,
    o = estimateWinChances(i);
  if (!o) return null;
  let s = n + 1;
  for (; s < e.length && !e[s].t;) s++;
  let c = Math.min(s, e.length - 1),
    l = restoreSnapshot(e, t, c),
    u = l.s.finished ? l.s.players.map((e) => +(e.idx === l.s.winner)) : estimateWinChances(l);
  if (!u) return null;
  let d = JSON.parse(e[n].s);
  d.log = t.slice(0, r.n);
  let f = d.fields?.length === 1 ? d.fields[0] : null,
    p = createCpu(f ? levelCount(f) : 99, {}, f),
    m = new Game(
      d,
      d.players.map(() => p),
    ),
    h = m.s.log.length;
  try {
    (await p.takeTurn(m), await m.endTurn());
  } catch {
    return null;
  }
  let g = m.s.finished ? m.s.players.map((e) => +(e.idx === m.s.winner)) : estimateWinChances(m);
  if (!g) return null;
  let _ = g[a] - u[a],
    v = [];
  try {
    v = _ >= 0.05 ? explainWinChange(l, m, a, h, `cpu`) : _ <= -0.02 ? explainWinChange(l, m, a, h, `you`) : [];
  } catch {
    v = [];
  }
  return {
    reasons: v,
    frame: n,
    actor: a,
    round: i.s.round,
    before: o[a],
    actual: u[a],
    best: g[a],
    bestActs: summarizeActions(m.s.log, h, m.s.log.length, a),
    actualActs: summarizeActions(t, r.n, e[c].n, a),
  };
}
var toPercent = (e) => Math.round(e * 100),
  reasonLines = (e, t) =>
    e.reasons.length
      ? `\n${t}：\n${e.reasons.map((e, t) => `${`①②③`[t]} ${e}`).join(`
`)}`
      : ``;
function reviewComment(e) {
  let t = e.best - e.actual,
    n = (e) => (e.length ? e.join(`／`) : `（とくに動きなし）`);
  return t >= 0.05
    ? {
        cls: `miss`,
        head: `⚠ もっと良い手があったかも（勝率 ${toPercent(e.before)}% → 実際 ${toPercent(e.actual)}%、CPUなら ${toPercent(e.best)}%）`,
        body:
          `いちばん強いCPUなら：${n(e.bestActs)}\n実際の手：${n(e.actualActs)}` +
          reasonLines(e, `CPUの手のほうが良い理由`),
      }
    : {
        cls: `good`,
        head:
          t <= -0.02
            ? `👍 CPUの見立てより良い手でした（勝率 ${toPercent(e.before)}% → ${toPercent(e.actual)}%、CPUなら ${toPercent(e.best)}%）`
            : `👍 CPUの見立てとほぼ同じ、良い手でした（勝率 ${toPercent(e.before)}% → ${toPercent(e.actual)}%）`,
        body:
          `実際の手：${n(e.actualActs)}\nいちばん強いCPUなら：${n(e.bestActs)}` +
          reasonLines(e, `実際の手のほうが良い理由`),
      };
}
function replayTitle(e) {
  let t = fieldTable(`short`),
    n = e.winner === null ? `` : e.winner === e.me ? `勝ち` : `負け`;
  return `${e.date.slice(0, 16).replace(`T`, ` `)}　${e.mode === `online` ? `オンライン` : `CPU戦`}・${e.fields.map((e) => t[e] ?? e).join(`・`)}　${n}`;
}
async function shareReplay(e) {
  let t = await loadReplay(e);
  if (!t) return null;
  let n = await packedToBase64((await loadReplayBody(t.meta.id)) ?? (await packJSON(t.data)));
  if (!n) return null;
  let { cloud: r, owner: i, fav: a, ...o } = t.meta,
    { data: s, error: c } = await supabase.rpc(`share_replay`, { p_meta: { ...o, fav: !1 }, p_body: n });
  return c || typeof s != `string` ? null : s;
}
async function openSharedReplay(e) {
  let t = e
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, ``);
  if (t.length !== 6) return null;
  let { data: n, error: r } = await supabase.rpc(`get_shared_replay`, { p_code: t }),
    i = Array.isArray(n) ? n[0] : null;
  return r || !i ? null : { meta: { ...i.meta, id: `shared-${t}`, fav: !1 }, data: await unpackJSON(base64ToBlob(i.body)) };
}
async function fetchMyPurchases(e) {
  try {
    if (!(await currentUserId())) return [];
    let { data: t, error: n } = await supabase.rpc(`my_game_buys`, { p_field: e, p_limit: 50 });
    return n || !Array.isArray(t)
      ? []
      : t.map((e) => (Array.isArray(e.bought) ? e.bought : [])).filter((e) => e.length);
  } catch {
    return [];
  }
}
function makeRivalPlan(e, t, n, r) {
  let i = e.s.fields?.length === 1 ? e.s.fields[0] : null;
  if (!i || e.s.winner !== t) return null;
  let a = e.s.players.map((e) => Number(/（Lv\.(\d+)）$/.exec(e.name)?.[1] ?? 0));
  return e.s.players.every((e) => e.idx === t || a[e.idx] >= r(i))
    ? {
        seed: e.s.seed,
        params: structuredClone(e.s.params),
        names: e.s.players.map((e) => e.name),
        rids: n,
        tiers: a,
        field: i,
        me: t,
      }
    : null;
}
var cardIdByName = null;
function cardIdFromName(e) {
  if (!cardIdByName) {
    cardIdByName = new Map();
    for (let e of activeCardIds())
      try {
        cardIdByName.set(getCard(e).name, e);
      } catch {}
  }
  return cardIdByName.get(e) ?? null;
}
var BOUGHT_LOG_PATTERN = /^(.+?)を買った/;
function purchasesFromLog(e, t, n = 0, r = e.length) {
  let i = [];
  for (let a of e.slice(n, r)) {
    if (a.player !== t) continue;
    let e = BOUGHT_LOG_PATTERN.exec(a.text),
      n = e && cardIdFromName(e[1]);
    n && i.push(n);
  }
  return i;
}
function purchaseBias(e, t = []) {
  let n = new Map(),
    r = 0;
  for (let t of e) for (let e of purchasesFromLog(t.log, t.who)) (n.set(e, (n.get(e) ?? 0) + t.weight), (r += t.weight));
  for (let e of t)
    for (let t of e.bought) typeof t == `string` && (n.set(t, (n.get(t) ?? 0) + e.weight), (r += e.weight));
  let i = {};
  if (r > 0) for (let [e, t] of n) i[e] = Math.min(2.5, (8 * t) / r);
  return {
    bias: i,
    fav: new Set(
      [...n.entries()]
        .sort((e, t) => t[1] - e[1])
        .slice(0, 3)
        .map(([e]) => e),
    ),
    buys: r,
  };
}
function stateFingerprint(e) {
  return JSON.stringify([
    e.round,
    e.curPos,
    e.market,
    e.players.map((e) => [e.hand, e.deck, e.discard, e.field.map((e) => [e.card, e.dmg]), e.dp, e.J]),
  ]);
}
function buildReviewList(e, t) {
  let n = e.frames,
    r = n.map((e, t) => (e.t ? t : -1)).filter((e) => e >= 0),
    i = [];
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = r[a + 1] ?? n.length - 1,
      c = restoreSnapshot(n, e.log, o),
      l = c.cur.idx;
    if (!t.includes(l) || c.s.finished) continue;
    let u = restoreSnapshot(n, e.log, s),
      d = estimateWinChances(c),
      f = u.s.finished ? u.s.players.map((e) => +(e.idx === u.s.winner)) : estimateWinChances(u);
    if (!d || !f) continue;
    let p = d[l] - f[l];
    p < 0.03 ||
      i.push({ actor: l, round: c.s.round, key: stateFingerprint(c.s), prevBuys: purchasesFromLog(e.log, l, n[o].n, n[s].n), drop: p });
  }
  return i.sort((e, t) => t.drop - e.drop).slice(0, 3);
}
function evaluateOptions(e, t, n, r) {
  let i = FIELD_WIN_DATA[t]?.bias ?? {},
    a = e,
    o = a.fromState.bind(e);
  a.fromState = (e) => {
    let t = o(e);
    for (let e of n) {
      let n = t.ais[e];
      if (!n) continue;
      let a = { ...i };
      for (let [e, t] of Object.entries(r.profile.bias)) a[e] = (a[e] ?? 0) + t;
      ((n.biasOverride = a), (n.fav = r.profile.fav));
    }
    return t;
  };
  let s = e.takeTurn.bind(e);
  e.takeTurn = async (t) => {
    let n = r.focus.filter((e) => e.actor === t.cur.idx && e.round === t.s.round);
    if (!n.length) return s(t);
    let a = { budgetMs: e.budgetMs, rollouts: e.rollouts, horizon: e.horizon, bias: e.biasOverride };
    ((e.budgetMs = Math.max(a.budgetMs * 2, a.budgetMs + 800)),
      (e.rollouts = Math.max(a.rollouts * 2, a.rollouts + 2)),
      (e.horizon = a.horizon + 1));
    let o = n.find((e) => e.key === stateFingerprint(t.s));
    if (o) {
      let t = { ...(a.bias ?? i) };
      for (let e of o.prevBuys) t[e] = (t[e] ?? 0) - 2;
      e.biasOverride = t;
    }
    try {
      await s(t);
    } finally {
      ((e.budgetMs = a.budgetMs),
        (e.rollouts = a.rollouts),
        (e.horizon = a.horizon),
        (e.biasOverride = a.bias));
    }
  };
}
var escapeText = (e) => e.replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
  REFORM_FIELDS = [
    {
      f: `elec`,
      ja: `電気`,
      icon: `⚡`,
      theme: `電荷をためて、一気に使う`,
      rule: `電気の粒子は<b>力0</b>。<b>電荷1につき力+1</b>（カードごとの上限まで。放電だけ上限なし）。ためた力は1回攻撃するまで残り、力3以上なら計測。ターンの終わりに、余ったJを<b>電荷</b>にためられる。自分のターンに1回、電荷2ごとに+1Jにもできる。`,
      points: [
        `電荷を使う攻撃・放電で相手をこわす`,
        `【回路】の装置をつなぐほど強くなる`,
        `ファラデーケージは<b>【待ちぶせ】</b>：自分のターンに使うと、相手の次のターンの間に1回だけ守る`,
      ],
      cards: [`E42`, `E50`, `E46`],
    },
    {
      f: `mag`,
      ja: `磁気`,
      icon: `🧲`,
      theme: `N極・S極の並べ方と、相手の動きへの反応`,
      rule: `極は置いたら変わらない（電磁石だけ変えられる）。となりが<b>引き合えば力+1</b>、<b>反発すれば耐久+1</b>。3枚以上つながった列はさらに+1。引き合い・列で上がった力は<b>計測には数えない</b>。シールドはない。`,
      points: [
        `<b>【誘導】</b>：相手がカードを出す・攻撃する・研究するなどしたときに起こる効果`,
        `実験台のカードの<b>並びを入れかえる</b>・相手の極を変えるカード`,
        `磁石・電磁石は安くなり、常設の山でいつでも買える`,
      ],
      cards: [`E08`, `E09`, `E68`],
    },
    {
      f: `atom`,
      ja: `原子`,
      icon: `☢`,
      theme: `半減期：崩壊させるか、先に壊すか`,
      rule: `【半減期】の粒子が<b>崩壊すると持ち主に+1点</b>。壊して得る点に<b>上限がない</b>。`,
      points: [
        `<b>【半減期n】</b>は、カードごとにn回目の自分のターンに崩壊する`,
        `観測は崩壊を1ターン早め、連鎖反応はまとめて崩壊させる`,
        `<b>【放射線】</b>で毎ターン相手の粒子・装置すべてにダメージ。鉛の遮へい板で守る`,
      ],
      cards: [`A24`, `A19`, `A45`],
    },
    {
      f: `qnt`,
      ja: `量子論`,
      icon: `✨`,
      theme: `準位と光`,
      rule: `粒子のもとの力は0で、<b>力＝今の準位</b>。<b>1Jで1段励起</b>（1ターンに何回でも）。攻撃を受けて生き残ると1段上がる。自分のターンのはじめに<b>自然放出</b>で1段下がる（【準安定】は下がらない）。攻撃すると準位をすべて使う。`,
      points: [
        `準位を上げて<b>力3以上</b>にすると計測（+1点）`,
        `<b>【放出】</b>で準位を下げると、下げた段数だけ効果（J・ダメージ・カードを引くなど）`,
        `<b>誘導放出</b>で励起した粒子がいっせいに【放出】（連鎖）。消光・光の横取りで相手の準位を下げる`,
      ],
      cards: [`Q12`, `QX3`, `QN04`],
    },
    {
      f: `fluid`,
      ja: `流体`,
      icon: `💧`,
      theme: `流れを作って、出口で使う`,
      rule: `実験台は<b>左（上流）→右（下流）のパイプ</b>。出すときに置く場所を選ぶ。<b>圧力💧</b>はターンの終わりに1つ右へ流れ、右端から<b>出口</b>へ出て、右端のカードの【出口】の効果になる。右端のカードに【出口】がなければ、そこにたまった圧力は次の自分のターンのはじめに消える。1枚の圧力が<b>5以上で乱流</b>（半分（切り捨て）になり、ごみ詰まり1）。粒子の力＝もとの力＋圧力。`,
      points: [
        `<b>長いパイプ型</b>：ポンプ・水圧機でためて、水車で大きく点に`,
        `<b>噴射型</b>：ノズル・放水・ジェット噴射口ですぐ攻撃`,
        `<b>妨害型</b>：せき止め・渦・サイフォン・竜巻で相手の流れを止める`,
      ],
      cards: [`F01`, `F07`, `F08`],
    },
    {
      f: `wave`,
      ja: `波`,
      icon: `〰`,
      theme: `共鳴カウンターと打ち消し`,
      rule: `共鳴カウンターの上限は10で、自分のターンのはじめに1減る（減衰）。1ターンに4つまで（1枚につき力・耐久それぞれ2まで）、カウンター1つで自分のカードの<b>力+1（このターン）</b>か<b>耐久+1（次の相手のターンの終わりまで）</b>にできる。`,
      points: [
        `波カードを出すと<b>共鳴カウンター</b>が増える（次のターンにも残る・上限10・毎ターン1減る）`,
        `<b>【共鳴N】</b>はカウンターをN個使っておまけ`,
        `干渉・逆位相・ノイズキャンセラーで相手のカウンターを減らす`,
      ],
      cards: [`W06`, `W03`, `W15`],
    },
    {
      f: `mech`,
      ja: `力学`,
      icon: `⚙`,
      theme: `力を高めて、計測と破壊で点にする`,
      rule: `力5以上の粒子の計測は、1点ではなく<b>2点</b>。`,
      points: [
        `てこ・ばね・投石機で力を上げる`,
        `摩擦・ダンパーで相手の力を下げる。<b>【慣性】</b>の粒子は下がらない`,
        `非弾性衝突は確実に壊せるが<b>摩擦損失</b>（いらないカード）がたまる`,
      ],
      cards: [`M08`, `M03`, `M34`],
    },
    {
      f: `heat`,
      ja: `熱`,
      icon: `🔥`,
      theme: `エントロピーの押し付け合い`,
      rule: `エントロピーは<b>「削る」で外せない</b>（カードの効果でだけ消せる）。`,
      points: [
        `強いカードほどエントロピーがたまる`,
        `冷蔵庫・熱伝導・拡散で相手に押し付ける`,
        `相手のエントロピーが多いほど強くなる熱的死`,
      ],
      cards: [`H12`, `H37`, `H38`],
    },
    {
      f: `rel`,
      ja: `相対論・宇宙`,
      icon: `🌌`,
      theme: `予約：未来のターンに大きな効果`,
      rule: `1ターンに1回、<b>1J</b>で自分の予約を1ターン早められる（時計のボタン）。`,
      points: [
        `<b>【予約N】</b>の効果は、Nターンあとに起きる（そのぶん大きい）`,
        `ワームホールで今すぐ、パルサーは予約が起きるたび+1J`,
        `重い天体（ブラックホール・中性子星）で戦う。等価原理なら予約を0Jで早められる`,
      ],
      cards: [`R01`, `R38`, `R12`],
    },
  ],
  REFORM_CHANGES = [
    [
      `🗺`,
      `8つの分野`,
      `電磁気が<b>電気</b>と<b>磁気</b>に分かれ、8分野に。分野ごとに<b>テーマ</b>と<b>特別ルール</b>がちがいます。`,
    ],
    [
      `★`,
      `大発見は96種`,
      `各分野12種。<b>同じ分野・同じ種類の2枚</b>から生まれます。キラキラのカードに、材料も書いてあります。`,
    ],
    [
      `◆`,
      `「発見」が生まれる`,
      `テーマでない組み合わせからも、名前と絵のついた<b>発見</b>（銀の枠）が生まれます。`,
    ],
    [
      `🎓`,
      `分野ごとのチュートリアル`,
      `はじめて選んだ分野では、その分野の遊び方を<b>実際に操作しながら</b>学べます。`,
    ],
    [
      `🧑‍🔬`,
      `分野の研究者`,
      `一人で練習するときの相手は、その分野の研究者。<b>その分野らしい戦い方</b>をします。`,
    ],
    [`🃏`, `デッキを見る`, `自分のデッキ全体・残りの山札・相手のデッキを、いつでも確かめられます。`],
    [`🏅`, `実績`, `実績が63個に。いろいろな遊び方で取れます。`],
    [`🎯`, `勝つための点を選べる`, `練習でもオンラインでも、勝つための点（ふつうは24点）を変えられます。`],
    [
      `🛒`,
      `研究市場と闇市`,
      `研究市場は<b>7枚</b>に。分野のカードは全部使います。<b>闇市</b>では、分野のカードが<b>2倍の値段</b>でいつでも何枚でも買えます（値段は紫）。`,
    ],
    [
      `📦`,
      `常設の山と最初のデッキ`,
      `分野ごとの<b>常設カード</b>が常設の山に並び、いつでも買えます。最初のデッキ（10枚）は、設定の「デッキ」で<b>自分で作ります</b>。`,
    ],
    [
      `🔬`,
      `研究のカードは山札へ`,
      `研究で作った発見・大発見は、手札ではなく<b>山札</b>のどこかに入ります。力・耐久は材料2枚の<b>大きいほう</b>。`,
    ],
    [
      `🗑`,
      `捨てる効果は必ず捨てる`,
      `「手札を1枚捨てる」効果は、必ず捨てます（捨てる手札がなければ、その効果は起こりません）。`,
    ],
  ];
// 物性の紹介のページ（お知らせから開く）
var PHASE_FX_SVG = {
    order: `<svg viewBox="0 0 100 130" preserveAspectRatio="none"><g fill="none" stroke="#e0f7ff" stroke-width="3" stroke-linecap="round"><path d="M0 0 L38 46 M14 17 L30 14 M14 17 L12 34 M100 0 L62 46 M86 17 L70 14 M86 17 L88 34 M0 130 L38 84 M14 113 L30 116 M14 113 L12 96 M100 130 L62 84 M86 113 L70 116 M86 113 L88 96"/></g></svg>`,
    conduct: `<svg viewBox="0 0 100 130" preserveAspectRatio="none"><g fill="none" stroke="#fde68a" stroke-width="3"><path class="flow" d="M0 30 H30 L44 44 H100"/><path class="flow" d="M0 66 H56 L70 80 H100"/><path class="flow" d="M0 104 H24 L38 90 H62 L76 104 H100"/></g></svg>`,
    quench: `<svg viewBox="0 0 100 130" preserveAspectRatio="none"><path d="M52 0 L44 30 L60 48 L38 76 L56 96 L46 130 M44 30 L18 42 M60 48 L88 58 M38 76 L10 90 M56 96 L84 108" fill="none" stroke="#fff" stroke-width="4"/><g fill="#fff" opacity=".85"><circle class="puff" cx="30" cy="50" r="14"/><circle class="puff p2" cx="64" cy="66" r="18"/><circle class="puff p3" cx="46" cy="92" r="15"/></g></svg>`,
    freeze: `<svg viewBox="0 0 100 130" preserveAspectRatio="none"><g stroke="#dbeafe" stroke-width="3" stroke-linecap="round"><path d="M50 40 V90 M28 52 L72 78 M72 52 L28 78"/><path d="M50 40 l-6 6 M50 40 l6 6 M50 90 l-6 -6 M50 90 l6 -6"/></g></svg>`,
  };
function solidGaugeSVG() {
  let e = (e) => 30 + e * 54,
    t = Array.from({ length: 11 }, (t, n) => {
      let r = n < 5 ? `hsl(205 85% ${40 + n * 9}%)` : n === 5 ? `#e5e7eb` : `hsl(8 80% ${88 - (n - 5) * 8}%)`;
      return `<rect x="${e(n)}" y="74" width="50" height="34" rx="6" fill="${r}" stroke="#1f2937" stroke-width="1.5"/><text x="${e(n) + 25}" y="97" text-anchor="middle" font-size="18" font-weight="800" fill="${n < 3 || n > 8 ? `#fff` : `#1f2937`}">${n}</text>`;
    }).join(``);
  return `<svg class="solid-fig" viewBox="0 0 660 190" role="img" aria-label="温度の目盛り。0から10まで。5が室温"><text x="${e(0)}" y="22" font-size="17" font-weight="800" fill="var(--ink)">❄ 【臨界4】のカード：4以下で秩序相</text><path d="M${e(0)} 60 V44 H${e(4) + 50} V60" fill="none" stroke="#0284c7" stroke-width="5"/><text x="${e(6)}" y="22" font-size="17" font-weight="800" fill="var(--ink)">♨ 【高温6】：6以上で導通</text><path d="M${e(6)} 60 V44 H${e(10) + 50} V60" fill="none" stroke="#dc2626" stroke-width="5" stroke-dasharray="12 5"/>${t}<path d="M${e(5) + 25} 70 l-9 -14 h18z" fill="var(--ink)"/><text x="${e(5) + 25}" y="134" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">場5（室温）</text><path d="M${e(5) + 40} 146 H${e(7) + 16}" stroke="#dc2626" stroke-width="4" fill="none"/><path d="M${e(7) + 28} 146 l-14 -8 v16z" fill="#dc2626"/><text x="${e(7) + 25}" y="176" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">電気炉で+2 → 実験台の温度7</text></svg>`;
}
// 有機の説明のページ（お知らせの「有機の説明を見る」から開く）。「物理と化学」の節は、ケミストリー・ラボでは出さない（古い分野選びのタブと、呼び名の言いかえの説明。lab-sugar2【0】）
function orgPageHTML() {
  let e = researcherOfField(`org`),
    t = (e, t, n) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`;
  return `<div class="page reform org" style="--fc:var(--f-org)">
    <header class="rf-hero"><div class="rf-kicker">はじめての化学の分野</div><h1>⌬ 有機</h1>
      <p class="rf-lead">物質に官能基を付けて、性質を変える。<br>名前も、エタンからエタノールへ。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button></div>
      <div class="rf-herocards">${[`O06`, `O13`, `D176`].map((e) => miniCardHTML(e, {})).join(``)}</div></header>
    ${LB.IS_CHEM ? `` : `<section class="rf-sec"><h2>物理と化学</h2>
      <p>ゲームの名前が<b>「ラボ」</b>になりました。対戦の分野を選ぶ画面は<b>⚛物理</b>と<b>⚗化学</b>のタブに分かれます。有機は、化学の最初の分野です。おまかせでは、有機も選ばれることがあります。</p>
      <p>${LB.keepWords(`化学のカードは、呼び名がちがいます：粒子→<b>物質</b>、装置→<b>器具</b>、発見→<b>合成</b>、大発見→<b>大合成</b>。`)}</p></section>`}
    <section class="rf-sec"><h2>官能基を付ける</h2>
      <p>物質のカードには「官能基を1つまで（または2つまで）付けられる」と書いてあります。官能基のカードを使うと、自分の物質1つに付きます（官能基のカードは廃棄されます）。</p>
      <p class="rf-rule">同じ物質に、同じ官能基は2つ付けられない。いっぱいのときは、どれか1つと入れかえる。</p>
      <div class="rf-tiles">
      ${t(`OH`, `ヒドロキシ基`, `耐久+2`)}${t(`NH₂`, `アミノ基`, `受けるダメージ−1`)}${t(`CHO`, `ホルミル基`, `【速攻】`)}${t(`Cl`, `クロロ基`, `力+1。外れるとき、持ち主が2枚引く`)}
      ${t(`COOH`, `カルボキシ基`, `力+2、耐久+1`)}${t(`SO₃H`, `スルホ基`, `力+1、耐久+2`)}${t(`NO₂`, `ニトロ基`, `力+4、耐久−1。毎ターン、自分にタール1`)}</div>
      <p>官能基が付くと、物質の名前が変わります（エタン＋ヒドロキシ基→エタノール、ベンゼン＋カルボキシ基→安息香酸）。</p></section>
    <section class="rf-sec"><h2>特別ルール</h2><ul class="rf-list">
      <li>研究市場の1枚は、いつも<b>官能基</b>です（ほかの4枚には出ません）。</li>
      <li>相手は<b>脱離反応</b>で外したり、<b>希塩酸</b>ではたらかなくしたり、<b>酸化・還元</b>で別の官能基に変えたりできます。<b>丸底フラスコ</b>と<b>保護基</b>で守れます。</li>
      <li>2つの官能基を合成すると、1つの場所に2種類の性質をもつ官能基になります（エステル結合など）。これは酸化・還元では変わりません。</li></ul></section>
    <section class="rf-sec"><h2>大合成の例</h2><p>有機の大合成は12種。実際の反応や、歴史に残る合成から生まれます。</p>${reformCardsHTML([`D168`, `D171`, `D176`, `D177`])}
      <div class="rf-res"><span class="rface sm">${e.face}</span><span>この分野の研究者：<b>${escapeText(e.name)}</b>（${escapeText(e.years)}）</span></div></section>
  </div>`;
}
// 高分子の説明のページ（お知らせの「高分子の説明を見る」から開く。2026-12-25）
function polyPageHTML() {
  let e = researcherOfField(`poly`),
    d = discoveriesOfField(`poly`),
    t = (e, t, n) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`;
  return `<div class="page reform poly" style="--fc:var(--f-poly)">
    <header class="rf-hero"><div class="rf-kicker">化学の2つ目の分野</div><h1>⛓ 高分子</h1>
      <p class="rf-lead">単量体をつないで、長い鎖にする。<br>エチレンが、ポリエチレンになる。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button></div>
      <div class="rf-herocards">${[`P01`, `P08`, d[0]].filter(Boolean).map((e) => miniCardHTML(e, {})).join(``)}</div></header>
    <section class="rf-sec"><h2>つなぐ</h2>
      <p>物質のカードは<b>単量体</b>です。手札の単量体は、<b>新しく出す</b>か、自分の<b>鎖につなぐ</b>かを選べます。選ぶと、つなげる鎖が光り、つないだあとの長さと力・耐久が先に出ます。</p>
      <p class="rf-rule">つなげるのは1ターンに2つまで（新しく出すのは数えない）。つなぐのにJはかからない。</p>
      <p>鎖の力と耐久は、つないだカードの合計です。鎖は何枚つながっていても、実験台では1枚と数えます。長さは6まで、<b>長さ5以上の鎖は計測で+2点</b>（力3以上は必要）。</p>
      <p>鎖の名前は、つないだ単量体で変わります（エチレン＋エチレン→ポリエチレン、アジピン酸＋ヘキサメチレンジアミン→ナイロン66）。</p></section>
    <section class="rf-sec"><h2>付加と縮合</h2><div class="rf-tiles">
      ${t(`付加`, `付加重合`, `エチレン・塩化ビニル・イソプレン・スチレン。付加どうしなら何でもつながる。同じ単量体だけで長さ3以上なら「そろい」で力+1・耐久+2。`)}
      ${t(`縮合`, `縮合重合`, `酸（テレフタル酸・アジピン酸）と相手（エチレングリコール・ヘキサメチレンジアミン）を交互につなぐ。単量体は強いが、つなぐたびに捨て札に「水」（いらないカード）が入る。枚数は、つないだあとの長さ−1枚（長さ3にしたら2枚）。`)}</div>
      <p>付加と縮合は、ふつうはつながりません。<b>ブロック共重合</b>を使ったときだけ1本にできます（その鎖は、もう伸ばせません）。</p></section>
    <section class="rf-sec"><h2>切る・固める</h2><ul class="rf-list">
      <li><b>切る</b>：紫外線劣化・熱分解・加水分解などで、相手の鎖のつなぎ目を切れます。鎖は2本に分かれ、どちらも持ち主の実験台に残ります。どこを切るかは、切る人が選びます（分かれたあとの力・耐久が先に出ます）。</li>
      <li><b>切られた鎖</b>：分かれた鎖（1枚になった単量体も）は、次の持ち主のターンだけ、攻撃のダメージが半分（切り捨て）。力の丸の上に「攻撃2」のような赤い札が出ます。力の数字は変わらないので、計測はそのままの力で入ります。切れた端にはギザギザの印が付きます。</li>
      <li><b>架橋</b>：加硫（付加の鎖）・熱硬化（縮合の鎖）で、鎖全体を固めます。耐久+1になり、切られなくなります。そのかわり、もうつなげません。脱硫で外されることがあります。</li>
      <li>壊れた鎖は、つながったまま捨て札へ行きます。山札から引いたら、1枚の鎖としてそのまま出せます。</li>
      <li>研究市場には、いつも単量体が2枚並びます。高分子は、ほかの分野とは混ざりません。</li></ul></section>
    <section class="rf-sec"><h2>大合成の例</h2><p>高分子の大合成は12種。ナイロンやPETボトルなど、実際に作られた高分子から生まれます。</p>${reformCardsHTML(d.slice(0, 4))}
      <div class="rf-res"><span class="rface sm">${e.face}</span><span>この分野の研究者：<b>${escapeText(e.name)}</b>（${escapeText(e.years)}）</span></div></section>
  </div>`;
}
// 無機の説明のページ（お知らせの「無機の説明を見る」から。2026-12-25）
function inorgPageHTML() {
  let e = researcherOfField(`inorg`),
    d = discoveriesOfField(`inorg`),
    t = (e, t, n) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`;
  return `<div class="page reform inorg" style="--fc:var(--f-inorg)">
    <header class="rf-hero"><div class="rf-kicker">化学の3つ目の分野</div><h1>⚗ 無機</h1>
      <p class="rf-lead">イオンを、ビーカーで混ぜる。<br>沈殿・中和・気体で、相手のビーカーをくずす。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button></div>
      <div class="rf-herocards">${[`I01`, `I07`, d[0]].filter(Boolean).map((e) => miniCardHTML(e, {})).join(``)}</div></header>
    <section class="rf-sec"><h2>イオンとビーカー</h2>
      <p>物質のカードは<b>イオン</b>です（陽イオン：H⁺・Na⁺・NH₄⁺・Ag⁺・Cu²⁺・Ba²⁺、陰イオン：Cl⁻・NO₃⁻・OH⁻・CO₃²⁻・SO₄²⁻・S²⁻ の12種類）。陽イオンは赤、陰イオンは青の絵です。</p>
      <p>手札のイオンを出すと、<b>どのビーカーに入れるか</b>を選びます。空いている所に出すと、新しい<b>ビーカー</b>になります（実験台の1枚と数える）。1つのビーカーには、イオンが<b>3つまで</b>入ります。</p>
      <p class="rf-rule">陽イオンと陰イオンが溶けていると「水溶液」（塩酸・硫酸銅(II)など23種類）。片方だけ（水溶液になっていないビーカー）は、攻撃もダメージも受けない。</p>
      <p>水溶液になると、その水溶液の力・耐久・効果になります。イオンは研究には使えません。このターンにできたビーカーは、まだ攻撃できません。</p>
      <p>イオンのカードを長押し（パソコンではマウスを乗せる）すると、カードの下に「水溶液にすると」と「反応」の一覧が出ます。行を押すと、そのカードが見られます。</p></section>
    <section class="rf-sec"><h2>混ぜると反応する</h2><div class="rf-tiles">
      ${t(`沈殿`, `沈殿`, `Ag⁺とCl⁻などは、溶けにくい沈殿になって底にたまります。沈殿は場所を1つ取ります。沈殿だけのビーカーは攻撃されません。`)}
      ${t(`中和`, `中和`, `H⁺とOH⁻は水になり、2枚とも消えます。自分のビーカーなら+2J、相手のビーカーなら+1J。`)}
      ${t(`気体`, `気体`, `H⁺とCO₃²⁻（二酸化炭素）などは気体になって出ていき、その効果が起きます。相手のビーカーでは、逃げて1枚引くだけです。`)}</div>
      <p>反応する相手が2つ以上あるときは、<b>中和が先、より溶けにくい沈殿が先</b>です。入れる先を選んでいる間は、反応するイオンに「反応」、次の候補に「2番目」の札が付き、手札のカードから線が引かれます。上には、入れたあとの結果が出ます。</p>
      <p>沈殿の片づけ方：<b>ろ過</b>（2J。沈殿を全部取りのぞく）・<b>アンモニア水</b>（銀の沈殿だけ）・<b>H⁺</b>（溶ける沈殿は、H⁺を入れると溶ける）・<b>ろ紙</b>（常設。沈殿を1つ）。取りのぞいたイオンは、持ち主の捨て札へ戻ります。</p></section>
    <section class="rf-sec"><h2>相手のビーカー</h2><ul class="rf-list">
      <li>相手のビーカーにも、イオンを1ターンに1回入れられます（ビュレットがあれば2回）。入れられるのは、<b>反応するイオン</b>と、<b>入れると水溶液ができる・別の水溶液に変わるイオン</b>です。同じ符号だけになるなど、場所をふさぐだけのものは入れられません。</li>
      <li>沈殿や中和で、相手の水溶液をくずせます。水溶液になっていないビーカーは攻撃もダメージも受けないので、相手のイオンだけのビーカーを<b>水溶液にして、自分の攻撃で壊す</b>こともできます。入れる前に、相手のビーカーの上に「硝酸ナトリウム 2/1 にする　攻撃で壊せる」（足りなければ「あと1足りない」）のように出ます。</li>
      <li>相手に入れられてできた液は、力・名前・効果はふつうにつきますが、「できたとき」の効果と有名な液の点は、だれにも起きません。ゴム栓と青い複塩の★は、これも防ぎます。</li>
      <li>気体を作る実験も、相手のビーカーに1ターンに1回使えます。材料のイオンが1枚消え、1枚引きます。</li>
      <li>水溶液のビーカーを壊すと+1点。中のイオンは、持ち主の捨て札へ戻ります。</li></ul></section>
    <section class="rf-sec"><h2>気体を作る実験</h2>
      <p>材料は、<b>自分のビーカーに溶けているイオン</b>だけです（手札のイオンは使えません）。2枚いるものは、同じビーカーに2枚ともそろえます。</p><div class="rf-tiles">
      ${t(`H₂`, `亜鉛粒`, `H⁺で水素（相手の物質・器具1つに3ダメージ）。NO₃⁻と同じビーカーのH⁺は使えない。`)}
      ${t(`NO₂ SO₂`, `銅片`, `H⁺とNO₃⁻で二酸化窒素（相手の器具1つに4ダメージ）、H⁺とSO₄²⁻で二酸化硫黄（2ダメージと、効果を消す）。`)}
      ${t(`Cl₂`, `酸化マンガン(IV)`, `H⁺とCl⁻で塩素（相手の物質すべてに1ダメージ）。相手のビーカーに使うと、消えるのはCl⁻。`)}
      ${t(`O₂ N₂`, `材料のいらない実験`, `過酸化水素の分解（酸素）と亜硝酸アンモニウムの加熱（窒素）は、材料なしで作れます。`)}</div></section>
    <section class="rf-sec"><h2>有名な液と3つ混ぜ</h2>
      <p>決まったイオン3つがそろうと<b>有名な液</b>（王水・海水など12種類）になり、<b>+1点</b>（同じ液は1人1回）。研究テーマの液なら<b>+2点</b>で、★の効果も付きます。</p>
      <p>有名でない3つ混ぜは、どの水溶液として使うかを選びます（耐久+1。おすすめが出ます）。</p></section>
    <section class="rf-sec"><h2>はじめのデッキと常設</h2><ul class="rf-list">
      <li>最初のデッキには、H⁺とCl⁻が1枚ずつ入ります。研究市場の5枚のうち2枚は、いつもイオンです。4周目からは、液の材料のイオンが棚に並びます。</li>
      <li>常設の山：ガラス棒（このターンに自分の水溶液ができていれば1枚引く）・ろ紙（沈殿を1つ取りのぞく）・割れたビーカー・ふきこぼれ。</li>
      <li>「反応表」のボタンで、どのイオンとどのイオンが何になるかと、今できることが見られます。</li></ul></section>
    <section class="rf-sec"><h2>大合成の例</h2><p>無機の大合成は、ハーバー・ボッシュ法やオストワルト法など、実際の化学工業から生まれます。</p>${reformCardsHTML(d.slice(0, 4))}
      <div class="rf-res"><span class="rface sm">${e.face}</span><span>この分野の研究者：<b>${escapeText(e.name)}</b>（${escapeText(e.years)}）</span></div></section>
  </div>`;
}
// 電気化学の説明のページ（2026-12-25。お知らせの「電気化学の説明を見る」から）
function echemPageHTML() {
  let e = researcherOfField(`echem`),
    d = discoveriesOfField(`echem`),
    t = (e, t, n) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`;
  return `<div class="page reform echem" style="--fc:var(--f-echem)">
    <header class="rf-hero"><div class="rf-kicker">化学の4つ目の分野</div><h1>🔋 電気化学</h1>
      <p class="rf-lead">金属の板を2枚組んで、電池にする。<br>つなぐと力が出て、負極が少しずつ溶ける。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button></div>
      <div class="rf-herocards">${[`V01`, `V07`, d[0]].filter(Boolean).map((e) => miniCardHTML(e, {})).join(``)}</div></header>
    <section class="rf-sec"><h2>金属の板と電池</h2>
      <p>物質のカードは<b>金属の板</b>です（マグネシウム・アルミニウム・亜鉛・鉄・鉛・銅・銀・金の8種類）。金属の板は力0です。</p>
      <p>手札の金属を出すと、<b>組む相手</b>を選びます。実験台の1枚だけの金属に付ける・手札のもう1枚と組む・<b>1枚だけで置く</b>のどれかです。実験台の1枚だけの金属どうしも、押すと組めます。</p>
      <p class="rf-rule">2枚の金属で<b>電池</b>になる。力は、2つの金属の電位の差（起電力）の<b>小数を切り上げた数</b>（亜鉛＋銅は1.10V → 切り上げて力2。アルミニウム＋銅はちょうど2.00Vで力2。マグネシウム＋銀は3.17Vで力4）。ちがう金属なら、どの組もつなげます（同じ金属2枚は力0）。</p>
      <p>イオンになりやすい（電位の低い）ほうが<b>負極</b>、もう一方が<b>正極</b>です。耐久は2枚の耐久の合計。電池は2枚の効果をどちらももちます。1枚だけの金属は力0・<b>耐久∞</b>で、攻撃やダメージの対象にならず、「3つ以上」の数にも入りません。</p>
      <p>金属のカードを開くと、下に「組むと」の欄（相手の金属・このカードの極・力）が出ます。「電池の表」のボタンで、今できる電池（手札と実験台の合金も）、全部の組の表（自分のデッキの合金の行も）、2つの金属を選んで調べる画面が見られます。</p></section>
    <section class="rf-sec"><h2>つなぐ・溶ける・充電</h2><div class="rf-tiles">
      ${t(`🔌`, `つなぐ`, `電池は、つなぐまで力0（灰色の数字が、つなぐと出る力）。「つなぐ」を押すと、そのターンだけ力が出て、攻撃も計測もできます。ターンのはじめに全部切れます。`)}
      ${t(`●○`, `溶ける`, `つないだ電池は、ターンの終わり（計測のあと）に負極が1溶けます。負極の残りは●○で出ます。溶けきると負極は捨て札へ行き、正極だけが1枚の金属として残ります（点は入りません）。`)}
      ${t(`⚡`, `充電`, `<b>1つの電池につき1回だけ</b>。1Jで負極+1（鉛板があれば+2。最初の数まで）。充電した電池は、そのターンは休み（つなげない）。負極が溶けきって新しい金属を付けたら、新しい電池なので、また1回できます（正極を入れかえただけなら同じ電池）。電解液の補充と急速充電は、この1回に数えません。`)}</div>
      <p>溶けて減った耐久は、ターンの終わりに戻りません。攻撃のダメージは今まで通りターンの終わりに消えます。攻撃やダメージで電池が壊れたら+1点、正極も捨て札へ行きます。</p>
      <p>溶けきって残った正極に、それより電位の高い金属を付けると、極が入れかわった新しい電池になります。</p></section>
    <section class="rf-sec"><h2>実験と器具</h2><ul class="rf-list">
      <li><b>直列接続</b>：つないだ自分の電池を2つ選び、2つのもとの力を合わせます（「2＋1＝3」）。合わせた力は、選んだ1つがこのターンだけ使えます。使ったら廃棄。</li>
      <li><b>急速充電</b>：負極+1。充電した扱いですが、つないで攻撃できます（計測はできない）。「1回だけ」の充電には数えないので、充電ずみの電池にも使えます。<b>短絡</b>・<b>接触腐食</b>は、相手の電池の負極を溶かします（金があると溶かされない）。</li>
      <li><b>電気分解</b>の実験（希硫酸・塩化銅水溶液・食塩水の電気分解）は、電解槽・ファラデーの電気分解の法則と組み合わせると得です。</li>
      <li>器具は耐久6。ポテンショスタット（最初につないだ電池の力+1）、電気量計（つないだ電池が3つ以上で+1点）、塩橋（ターンの終わりに1つ溶かさない）などがあります。</li></ul></section>
    <section class="rf-sec"><h2>合金</h2>
      <p>金属2枚を研究すると、<b>合金</b>（1枚の金属の板）になります。合金の電池の力は、組む相手ごとに、材料2つのうち力が大きくなるほうの金属として数えます。黄銅・ジュラルミン・エレクトラムは★の効果をもつ大合成です。</p></section>
    <section class="rf-sec"><h2>はじめのデッキと常設</h2><ul class="rf-list">
      <li>最初のデッキには、電解液の補充と紙やすりが1枚ずつ入ります。研究市場の5枚のうち2枚は、いつもちがう種類の金属です。</li>
      <li>常設の山：電解液の補充・紙やすり・液もれ・水素への引火。</li></ul></section>
    <section class="rf-sec"><h2>大合成の例</h2><p>電気化学の大合成は、ダニエル電池や鉛蓄電池、イオン交換膜法など、実際の電池と工業から生まれます。</p>${reformCardsHTML(d.slice(0, 4))}
      <div class="rf-res"><span class="rface sm">${e.face}</span><span>この分野の研究者：<b>${escapeText(e.name)}</b>（${escapeText(e.years)}）</span></div></section>
  </div>`;
}
// 糖質化学の説明のページ（lab-sugar2【1】。お知らせの「説明を見る」から開く）
function sugarPageHTML() {
  let e = researcherOfField(`sugar`),
    t = (e, t, n) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`;
  return `<div class="page reform sugar" style="--fc:var(--f-sugar)">
    <header class="rf-hero"><div class="rf-kicker">化学の6つ目の分野</div><h1>⬡ 糖質化学</h1>
      <p class="rf-lead">糖を切って、分解して、エネルギーにする。<br>大きな糖は、計測で点にする。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button></div>
      <div class="rf-herocards">${[`U10`, `S78`, `D239`].map((e) => miniCardHTML(e, {})).join(``)}</div></header>
    <section class="rf-sec"><h2>糖のカード</h2>
      <p>糖は、<b>ブドウ糖（六角形）</b>と<b>果糖（五角形）</b>の粒がつながったカードです。粒1つが単糖、2つが二糖…8つが八糖。力と耐久は粒の数で決まります（二糖2/3・三糖3/4・四糖4/6・五糖4/7・六糖4/8・七糖4/9・八糖4/10）。五糖〜八糖は、研究（合成）でだけできます。</p>
      <p class="rf-rule">エネルギー源のカードは電池だけ。Jは、糖を切って分解して作ります。市場には、物質2（ちがう種類）・実験2・器具1が並びます。</p></section>
    <section class="rf-sec"><h2>切る・分解する</h2>
      <div class="rf-tiles">
      ${t(`✂`, `切る`, `自分のターンに、自分の糖の端からブドウ糖を1つ外します（ショ糖は果糖）。外れた糖は別の物質として実験台に出ます。1枚につき1ターンに1回（アミロペクチン入り2回、グリコーゲン入り3回）。最初に切ると、名前・★・効果は無くなります。`)}
      ${t(`⚡`, `分解する`, `ブドウ糖は+1J、果糖は+1Jと1枚引く。分解したカードは無くなります（捨て札にも行かない）。1ターンに全部で3つまで（実験カードで分解した分も数える）。攻撃した糖は、そのターン分解できません。`)}
      ${t(`▦`, `実験台がいっぱい`, `切って出たブドウ糖が入らないときは、その場で分解します。分解ももうできないときは、切れません。`)}
      ${t(`✖`, `壊されたら`, `その時の形のまま、持ち主の捨て札へ（Jにはならない）。ブドウ糖と果糖は、壊されても点が入りません。`)}</div>
      <p>カードを押すと「切ると」が出て、次にできる糖をたどれます。「全部分解すると：4J」のように、全部Jにしたときの数も出ます。</p></section>
    <section class="rf-sec"><h2>研究（合成）</h2>
      <p>糖どうしを研究すると、粒がつながった大きな糖ができます（8つまで）。効果は両方の材料のもの。<b>ブドウ糖と果糖は、常設でも研究に使えます</b>（切ってできた糖は使えません）。研究の前に、できる糖の粒と力・耐久が出ます。闇市の糖は+3J高くなります。</p></section>
    <section class="rf-sec"><h2>大合成の例</h2><p>糖質化学の大合成は、デンプン・はちみつ・血糖の調節・クエン酸回路の発見など、生き物と工業の糖から生まれます。</p>${reformCardsHTML(discoveriesOfField(`sugar`).slice(0, 6))}
      <div class="rf-res"><span class="rface sm">${e.face}</span><span>この分野の研究者：<b>${escapeText(e.name)}</b>（${escapeText(e.years)}）</span></div></section>
  </div>`;
}
function kinPageHTML() {
  let e = researcherOfField(`kin`),
    d = discoveriesOfField(`kin`),
    t = (e, t, n) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`;
  return `<div class="page reform kin" style="--fc:var(--f-kin)">
    <header class="rf-hero"><div class="rf-kicker">化学の5つ目の分野</div><h1>⏱ 反応速度論</h1>
      <p class="rf-lead">反応の速さをあやつって、早く生成物にする。<br>強い物は、過剰酸化する前に使う。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button></div>
      <div class="rf-herocards">${[`K01`, `K04`, d[0]].filter(Boolean).map((e) => miniCardHTML(e, {})).join(``)}</div></header>
    <section class="rf-sec"><h2>反応の進み</h2>
      <p>物質を出すと<b>反応</b>が始まります。出したターンは<b>進み0の原料</b>（力0）。次からの<b>自分のターンのはじめ</b>に、自動で1ずつ進みます（相手のターンには進みません）。</p>
      <p class="rf-rule">決まった進みで<b>生成物</b>になり、力と耐久が変わる。生成物は攻撃（出した次のターンから）も計測（力3以上）もできる。</p>
      <p>小さいカードの下の<b>マス</b>が進みです（1マス＝1ターン。黒いわくが今。金色が生成物）。その下の「次：…」が、次のターンのはじめに起こることです。大きいカードには6ターン分の予定が出ます。</p>
      <div class="rf-tiles">
      ${t(`酸`, `過剰酸化`, `2〜3ターン目が生成物（力3か4）。4ターン目から、弱い別の物質（1/2）に変わります。エタノール・エチレンと酸素。`)}
      ${t(`爆`, `爆発`, `3〜4ターン目が生成物（力2）。5ターン目のはじめに爆発し、相手の物質・器具すべてにダメージ。爆発したカードは捨て札へ。`)}
      ${t(`安`, `安定`, `3ターン目から、ずっと生成物（力2）。生成物の間、【毎ターン】の効果が使えます。`)}
      ${t(`振`, `振動`, `BZ反応。赤→赤→紫（2/5）→青（3/5）をくり返します。赤にもどったとき1枚引きます。`)}</div></section>
    <section class="rf-sec"><h2>早める・止める</h2><ul class="rf-list">
      <li><b>加熱</b>（常設）：自分の反応1つを今すぐ1進めます。それで生成物になれば、そのターンに計測できます。</li>
      <li><b>冷却</b>（常設）：自分の反応1つを止めます。次の自分のターンのはじめに1回だけ進みません（⏸の印）。止めても、カードで進めることはできます。</li>
      <li>進める・止める効果は、どれも<b>選ばなくてよい</b>。カードのほかの効果（1枚引くなど）は起きます。</li>
      <li>相手の反応にも使えるカードがあります（熱の出入り・失活・暴走）。相手の強い物を過剰酸化させたり、爆発させたりできます。</li></ul></section>
    <section class="rf-sec"><h2>爆発</h2>
      <p>自動で進んで爆発したときは、その物質を<b>出した人の相手側</b>に、カードや効果で爆発させたときは、<b>そのカードを使った人の相手側</b>の、物質・器具すべてにダメージ。爆発で壊した物は、ふつうの破壊と同じく1つ+1点。爆発した物質の分は、だれの点にもなりません。<b>起爆</b>で爆発させたときだけ、そのカードは廃棄されます。</p>
      <p>上の「⏱ 予定表」（反応の予定表）で、自分と相手の反応を5ターン先まで見られます（計測できるターンは金色）。</p></section>
    <section class="rf-sec"><h2>合成と、はじめのデッキ</h2><ul class="rf-list">
      <li>物質2枚を研究すると、1枚の<b>物質</b>になります（進みは1本。名前は組ごとにちがい、反応しない組は「〇〇と〇〇の混合試料」）。種類は 爆発＞過剰酸化＞振動＞安定 の順で決まり、力と耐久は原料どうし・生成物どうしの大きいほう。効果は両方使えます。</li>
      <li>最初のデッキには、加熱と冷却が1枚ずつ入ります。研究市場の5枚のうち2枚は、いつもちがう種類の物質です。</li>
      <li>常設の山：加熱・冷却・吹きだし・燃え広がり。</li></ul></section>
    <section class="rf-sec"><h2>化学で簡単にした所</h2><ul class="rf-list">
      <li>反応の速さのちがいは、「何ターン目に生成物になるか」だけで表しました。0次・1次・2次・自触媒・連鎖の、速さの変わり方は写していません。</li>
      <li>ヨウ化水素の分解は、実際には平衡になり、全部は分解しません。ゲームでは「安定」にまとめました。</li>
      <li>塩素と水素は、光を当てると爆発することがあります。できた塩化水素が爆発するのではなく、反応が一気に進む勢いを表しました。実際のBZ反応は、閉じた容器ではいつか止まります。</li></ul></section>
    <section class="rf-sec"><h2>大合成の例</h2><p>反応速度論の大合成は、ブリッグス・ラウシャー反応やボーデンシュタインの実験、三元触媒など、反応の速さの研究と技術から生まれます。</p>${reformCardsHTML(d.slice(0, 4))}
      <div class="rf-res"><span class="rface sm">${e.face}</span><span>この分野の研究者：<b>${escapeText(e.name)}</b>（${escapeText(e.years)}）</span></div></section>
  </div>`;
}
function solidPageHTML() {
  let e = researcherOfField(`solid`),
    t = (e, t, n) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`;
  return `<div class="page reform solid" style="--fc:var(--f-solid)">
    <header class="rf-hero"><div class="rf-kicker">10番目の分野</div><h1>🧊 物性</h1>
      <p class="rf-lead">温度で、物の性質を変える。<br>冷やす派と温める派の、2人対戦。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button></div>
      <div class="rf-herocards">${[`C01`, `D140`, `C05`].map((e) => miniCardHTML(e, {})).join(``)}</div></header>
    <section class="rf-sec"><h2>2つの派に分かれる</h2>
      <p>物性は<b>2人対戦だけ</b>の分野です。対戦の前に、<b>❄冷やす派</b>と<b>🔥温める派</b>のどちらがいいか、希望を選びます。希望がかぶったとき（どちらも「どちらでもいい」のときも）は、<b>ルーレット</b>で決めます。</p>
      <p>研究市場・闇市・研究テーマ・材料の棚は、<b>自分の派のカード</b>で、2人が別々に持ちます。2つの派のカードは<b>1枚ずつ対</b>になっていて、対の2枚は値段が同じです（強さは、2つの派の勝ち負けがつり合うように、少し変えてあります）。研究市場では、対のカードが同じときに同じ場所に並びます。</p>
      <p>対戦中は、温度の目盛りの上に、どちらがどの派かが出ます。</p></section>
    <section class="rf-sec"><h2>2つの温度</h2>
      <p><b>場の温度</b>は2人に共通で、0〜10。はじめは室温の5です。<b>自分の温度調整</b>は、冷凍機や電気炉などで、自分の実験台だけを冷やしたり温めたりした分です。</p>
      <p class="rf-rule">自分の実験台の温度 ＝ 場の温度 ＋ 自分の温度調整</p>${solidGaugeSVG()}
      <p>温度を動かすカードは、使う前に「だれのカードがどう変わるか」の予告が出ます。</p></section>
    <section class="rf-sec"><h2>状態が変わる</h2><div class="rf-tiles">
      ${t(`❄`, `秩序相`, `実験台の温度が【臨界】の数字以下のとき。耐久が上がります。冷やす派の粒子は、秩序相なら力が3より小さくても計測（+1点）できます。`)}
      ${t(`♨`, `導通`, `実験台の温度が【高温】の数字以上のとき。力が上がったり、攻撃のダメージが増えたり、出してすぐ動けたりします。`)}
      ${t(`💥`, `クエンチ`, `温度が上がって秩序相がこわれること。ダメージはないが、そのカードは次の自分のターンまで耐久−2。`)}
      ${t(`🥶`, `キャリア凍結`, `温度が下がって導通が止まること。ダメージはないが、そのカードは次の相手のターンまで力−1。`)}</div></section>
    <section class="rf-sec"><h2>特別ルール</h2><ul class="rf-list">
      <li><b>ターンの終わりごと</b>に、場の温度が<b>室温（5）へ3まで戻る</b>。この戻りで状態を失ったときは、耐久や力は下がりません。</li>
      <li>どちらの番も、室温に近い温度から始まります。相手の番に温度を大きく動かすには、温度を動かすカードを使います。</li><li><b>後手</b>は、最初のターンに<b>+3J</b>もらえます。</li></ul></section>
    <section class="rf-field" style="--fc:#0284c7"><div class="rf-fhead"><span class="rf-ficon">❄</span><div><h3>冷やす派</h3><p class="rf-theme">かたく守って、計測で点を重ねる</p></div></div>
      <ul><li>冷凍機などで自分の実験台を冷やし、超伝導体を秩序相にする</li><li>相手の粒子を<b>止める</b>（攻撃できなくする）・<b>手札に戻す</b>・ダメージを防ぐ。冷やす派のカードは、直接ダメージを与えない（常設の山の両派共通のカードは使える）</li><li>弱点：温度を上げられるとクエンチ</li></ul>${reformCardsHTML([`C01`, `C09`, `S39`])}</section>
    <section class="rf-field" style="--fc:#dc2626"><div class="rf-fhead"><span class="rf-ficon">♨</span><div><h3>温める派</h3><p class="rf-theme">力と速さで攻める</p></div></div>
      <ul><li>電気炉やヒーターで温めて、半導体を導通させる</li><li>上がった力で計測し、相手の粒子や装置にダメージを与える</li><li>弱点：温度を下げられるとキャリア凍結</li></ul>${reformCardsHTML([`C05`, `C14`, `S40`])}</section>
    <section class="rf-sec"><h2>大発見の例</h2><p>物性の大発見は、各派12種（全部で24種）。実際の発見にゆかりのある材料から生まれます。対の大発見は同じ強さです。</p>${reformCardsHTML([`D140`, `D152`, `D156`])}
      <div class="rf-res"><span class="rface sm">${e.face}</span><span>この分野の研究者：<b>${escapeText(e.name)}</b>（${escapeText(e.years)}）</span></div></section>
  </div>`;
}
function reformCardsHTML(e) {
  return `<div class="rf-cards">${e.map((e) => miniCardHTML(e, {})).join(``)}</div>`;
}
function reformPageHTML() {
  let e = REFORM_FIELDS.map(
      (e) =>
        `<button class="rf-chip" style="--fc:var(--f-${e.f})" data-a="rjump" data-v="rf-${e.f}">${e.icon} ${escapeText(e.ja)}</button>`,
    ).join(``),
    t = REFORM_CHANGES.map(
      ([e, t, n]) => `<div class="rf-tile"><div class="rf-ti">${e}</div><b>${t}</b><p>${n}</p></div>`,
    ).join(``),
    n = REFORM_FIELDS.map((e) => {
      let t = researcherOfField(e.f);
      return `<section class="rf-field" id="rf-${e.f}" style="--fc:var(--f-${e.f})">
      <div class="rf-fhead"><span class="rf-ficon">${e.icon}</span><div><h3>${escapeText(e.ja)}</h3><p class="rf-theme">${escapeText(e.theme)}</p></div></div>
      ${e.rule ? `<div class="rf-rule"><b>特別ルール</b>　${e.rule}</div>` : `<div class="rf-rule soft">特別ルールはなし。カードのしくみで勝負します。</div>`}
      <ul>${e.points.map((e) => `<li>${e}</li>`).join(``)}</ul>
      ${reformCardsHTML(e.cards)}
      <div class="rf-res"><span class="rface sm">${t.face}</span><span>この分野の研究者：<b>${escapeText(t.name)}</b>（${escapeText(t.years)}）</span></div>
    </section>`;
    }).join(``),
    i = mergedIdOf(`M01`, `M03`);
  return `<div class="page reform">
    <header class="rf-hero"><div class="rf-kicker">フィジクス・ラボ　2026年12月</div><h1>大改革</h1>
      <p class="rf-lead">8つの分野・96の大発見・分野ごとの新しい戦い方。<br>遊び方が大きく変わりました。</p>
      <div class="rf-cta"><button class="btn gold" data-a="goto" data-v="home">さっそく遊ぶ</button><button class="btn sub" data-a="guide" data-v="0">📘 遊び方を読む</button></div>
      <div class="rf-herocards">${[`E50`, `D01`, `R12`].map((e) => miniCardHTML(e, {})).join(``)}</div></header>

    <section class="rf-sec"><h2>何が変わった？</h2><div class="rf-tiles">${t}</div></section>

    <section class="rf-sec"><h2>研究のしくみ</h2>
      <p>研究で組み合わせられるのは、<b>同じ分野・同じ種類の2枚</b>だけになりました（粒子＋粒子、装置＋装置、実験＋実験、エネルギー源＋エネルギー源）。電池・観察など共通のカードは使えません。</p>
      <div class="rf-eq">${miniCardHTML(`M01`, {})}<span>＋</span>${miniCardHTML(`M02`, {})}<span>→</span>${miniCardHTML(`D01`, {})}</div>
      <p class="small center">研究テーマの組み合わせなら<b>★大発見</b>（+2点）。発見と同じ効果に、大発見だけの<b>★特別な効果</b>が加わります。テーマの棚には材料が<b>2枚ずつ</b>並ぶので、片方を買い占められても作れます（じゃまするなら2枚とも買う必要があります）。</p>
      <div class="rf-eq">${miniCardHTML(`M01`, {})}<span>＋</span>${miniCardHTML(`M03`, {})}<span>→</span>${miniCardHTML(i, {})}</div>
      <p class="small center">それ以外は<b>◆発見</b>（+1点）。材料2枚の効果を<b>両方とも</b>もち、耐久は2枚の合計。2枚を別々にもつより強くなります。</p>
      <p class="small">「惜しい！」のヒントはなくなりました。研究テーマで作った大発見は図鑑にのり、作り方もわかります。</p></section>

    <section class="rf-sec"><h2>8つの分野</h2><div class="rf-nav">${e}</div>${n}</section>

    <section class="rf-sec"><h2>いらないカード</h2>
      <p>分野によって、使えない<b>いらないカード</b>がデッキに入ることがあります。2Jの「削る」でデッキから外せます。熱の<b>エントロピー</b>だけは削れません。</p>
      ${reformCardsHTML([`JM`, `JE`, `JA`, `JR`])}</section>

    <section class="rf-sec"><h2>そのほかの変更</h2><ul class="rf-list">
      <li><b>観察</b>（5J・1人1枚まで）：手札を1枚捨てて、山札か捨て札から好きなカードを1枚手札に加える。<b>共同研究</b>：1枚引き、このターンの研究が1J安くなる。最初のデッキは自分で作る（10枚）。</li>
      <li><b>論文</b>：点に足す「自分の大発見の数」は<b>2まで</b>、論文の点は<b>1人7点まで</b>。</li>
      <li><b>コイン</b>は量子の分野だけ。1回投げて表か裏か。</li>
      <li>効果でカードを選ぶ場面では、いつも<b>カードを見ながら</b>選べます。オンラインでは、相手が選んでいる間は自分の持ち時間が減りません。</li>
      <li>コンピューターはLv.1から鍛え直しです。新しいレベルができたら、アプリのお知らせで知らせます。</li></ul></section>

    <section class="rf-sec"><h2>なくなったもの</h2><ul class="rf-list">
      <li>ミックス（複数の分野をまぜる対戦）と、分野をまたぐ大発見</li><li>クイズ</li><li>「惜しい！」のヒント</li><li>「世界で初めての発見」の記録</li>
      <li>物理学の旅・詰めパズルは、メニューから外しました（新しいルールに合わせて作り直すまでお休み）</li></ul>
      <p class="small">新しいルールに合わせて、<b>図鑑の記録</b>と<b>途中の対戦</b>は消えています。オンライン対戦は、新しい版どうしでだけ遊べます。</p></section>

    <div class="rf-end"><button class="btn gold" data-a="goto" data-v="home">ホームへ</button></div>
  </div>`;
}
var DEX_KEY = `pl-dex2`;
try {
  localStorage.removeItem(`pl-dex`);
} catch {}
function loadDex() {
  try {
    let e = JSON.parse(localStorage.getItem(DEX_KEY) ?? `null`);
    if (e && e.disc && e.merge) return tidyDex({ games: 0, wins: 0, ...e });
  } catch {}
  return { disc: {}, merge: {}, games: 0, wins: 0 };
}
// お休みの分野の記録は、消さずに残す（見せないだけ）
var offFieldRecord = (n) => OFF_FIELD_IDS.includes(cardMap.get(n)?.field) || (/^D(19[2-9]|20[0-7])$/.test(n) && OFF_FIELD_IDS.includes(`inorg`)) || (/^D(20[89]|21\d)$/.test(n) && OFF_FIELD_IDS.includes(`echem`)) || (/^D(22\d|23[01])$/.test(n) && OFF_FIELD_IDS.includes(`kin`));
function tidyDex(e) {
  let t = new Set(DISCOVERY_IDS);
  // よけておいた記録（お休みの分野）を、分野が遊べるようになったら戻す
  for (let k of [`disc`, `hints`])
    for (let [n, v] of Object.entries(e[`off_` + k] ?? {})) t.has(n) && ((e[k] ??= {})[n] ??= v, delete e[`off_` + k][n]);
  for (let n of Object.keys(e.disc)) {
    if (!t.has(n)) {
      offFieldRecord(n) && ((e.off_disc ??= {})[n] = e.disc[n]);
      delete e.disc[n];
      continue;
    }
    let [r, i] = getCard(n).parents ?? [];
    r && i && ((e.disc[n].a = r), (e.disc[n].b = i));
  }
  if (e.hints)
    for (let n of Object.keys(e.hints)) {
      if (!t.has(n)) {
        offFieldRecord(n) && ((e.off_hints ??= {})[n] = e.hints[n]);
        delete e.hints[n];
        continue;
      }
      let r = getCard(n).parents ?? [];
      ((e.hints[n] = e.hints[n].filter((e) => r.includes(e))), e.hints[n].length || delete e.hints[n]);
    }
  return e;
}
// 図鑑の画面で使う記録。決まったユーザー名（登録制で重ならない）でログインしているときは、全部開いた形で見せる。
// 見せ方だけで、保存してある記録・実績は変えない
var FULL_DEX_USERS = [`ryota`];
// 図鑑はラボの分野と共通のカードだけを見せる（記録 pl-dex2 は1つのまま。lab-split2【6】）
function labOfCardId(id) {
  let c = getCard(id);
  if (!c) return null;
  if (/^S\d/.test(id) && c.cost !== 100 && (c.field === `neutral` || !c.field)) return `both`;
  let f = c.field === `hidden` ? `qnt` : c.field === `heat+` ? `heat` : String(c.field).split(`+`)[0];
  return f === `neutral` ? `both` : LB.labOfField(f);
}
var inThisLab = (id) => {
    let l = labOfCardId(id);
    return l === `both` || l === LB.LAB;
  },
  labFindPairs = () => namedFindPairs().filter((k) => LB.inLab(getCard(k.split(`|`)[0])?.field)),
  labMergeCount = (dex) => Object.keys(dex.merge).filter((k) => inThisLab(k.split(`|`)[0])).length;
// 図鑑の「切ってできる糖」（lab-sugar2【3】：限界デキストリンを図鑑から見られるように）。数には入れない
var SG_DEX_FORMS = [`SG:3.0.2.1`, `SG:4.0.1.0`, `SG:5.0.1.0`, `SG:6.0.1.0`, `SG:7.0.1.0`, `SG:2.1.1.0`, `SG:3.1.1.0`, `SG:4.1.1.0`];
function labDexCardCount() {
  let n = [...activeCardIds(), `ENT`].filter((id) => id === `ENT` ? !LB.IS_CHEM : /^S\d/.test(id) && getCard(id).cost !== 100 ? !getCard(id).field || getCard(id).field === `neutral` || LB.inLab(getCard(id).field) : inThisLab(id)).length;
  return n + (LB.IS_CHEM ? 0 : hiddenCardIds().length);
}
function dexForView() {
  let dex = loadDex();
  if (!FULL_DEX_USERS.includes((w()?.name ?? ``).trim().toLowerCase())) return dex;
  for (let id of DISCOVERY_IDS) {
    let [a, b] = getCard(id).parents;
    dex.disc[id] ??= { id, a, b, date: ``, count: 0 };
  }
  for (let key of namedFindPairs()) {
    let [a, b] = key.split(`|`);
    dex.merge[key] ??= { id: `G:${a}+${b}`, a, b, date: ``, count: 0 };
  }
  return dex;
}
function saveDex(e) {
  try {
    localStorage.setItem(DEX_KEY, JSON.stringify(e));
  } catch {}
}
var todayText = () => new Date().toISOString().slice(0, 10);
function recordFind(e, t, n) {
  let r = loadDex(),
    i = n.startsWith(`D`),
    a = i ? r.disc : r.merge,
    o = i ? n : pairKey(e, t),
    s = !a[o];
  return (
    (a[o] = s ? { id: n, a: e, b: t, date: todayText(), count: 1 } : { ...a[o], count: a[o].count + 1 }),
    saveDex(r),
    s
  );
}
// 対戦の数・勝ち数。フィジクス・ラボは今まで通り pl-dex2 の games・wins など。ケミストリー・ラボは pl-chem-stats に数える（lab-split2【6】の追加3）
var CHEM_STATS_KEY = `pl-chem-stats`;
function loadLabStats() {
  if (!LB.IS_CHEM) return loadDex();
  try {
    let t = JSON.parse(localStorage.getItem(CHEM_STATS_KEY) ?? `null`);
    if (t && typeof t == `object`) return { games: 0, wins: 0, ...t };
  } catch {}
  return { games: 0, wins: 0 };
}
function recordGame(e, t) {
  let n = loadLabStats();
  ((n.games += 1),
    e && (n.wins += 1),
    t === `cpu`
      ? ((n.cpuGames = (n.cpuGames ?? 0) + 1), e && (n.cpuWins = (n.cpuWins ?? 0) + 1))
      : ((n.onGames = (n.onGames ?? 0) + 1), e && (n.onWins = (n.onWins ?? 0) + 1)));
  if (!LB.IS_CHEM) return saveDex(n);
  try {
    localStorage.setItem(CHEM_STATS_KEY, JSON.stringify({ games: n.games, wins: n.wins, cpuGames: n.cpuGames ?? 0, cpuWins: n.cpuWins ?? 0, onGames: n.onGames ?? 0, onWins: n.onWins ?? 0 }));
  } catch {}
}
function themeRecipeText(e) {
  // 無機の有名な液は、イオン3つ
  if (e.ions) return e.ions.map((e) => getCard(e).name).join(` ＋ `);
  return `${getCard(e.a).name} ＋ ${getCard(e.b).name}`;
}
var FIELD_TITLES = FIELDS.map((e) => [e.id, e.name, e.winTitle]),
  FIELD_FEATS = {
    org: { re: /基を付けた$/, n: 5, name: `官能基の名手`, title: `合成の匠`, what: `官能基を付ける` },
    poly: { re: /につないだ（長さ/, n: 6, name: `鎖の名手`, title: `重合の匠`, what: `単量体をつなぐ` },
    inorg: { re: /有名な液「/, n: 2, name: `液の名人`, title: `無機の匠`, what: `有名な液を作る` },
    echem: { re: /で電池を作った（力3/, n: 3, name: `電池の名手`, title: `電池の匠`, what: `力3の電池を作る` },
    kin: { re: /が生成物になった（/, n: 5, name: `反応の名手`, title: `速度論の匠`, what: `物質を生成物にする` },
    sugar: { re: /を分解した（\+/, n: 8, name: `分解の名手`, title: `糖の匠`, what: `糖を分解する` },
    elec: { re: /放電！/, n: 3, name: `雷を落とす`, title: `雷使い`, what: `電荷を放電する` },
    mag: { re: /【誘導】/, n: 8, name: `誘導の名手`, title: `誘導の名手`, what: `【誘導】を起こす` },
    atom: { re: /【連鎖】/, n: 5, name: `連鎖反応`, title: `連鎖の支配者`, what: `【連鎖】を起こす` },
    qnt: { re: /段【放出】した/, n: 8, name: `光の達人`, title: `光の使い手`, what: `【放出】する` },
    wave: { re: /共鳴！/, n: 8, name: `大合奏`, title: `共鳴の指揮者`, what: `【共鳴】を起こす` },
    mech: {
      re: /力学のルール/,
      n: 3,
      name: `怪力の計測`,
      title: `力自慢`,
      what: `力5以上の粒子を計測する（+2点）`,
    },
    solid: {
      re: /が秩序相になった|が導通した/,
      n: 10,
      name: `相転移の達人`,
      title: `相転移の達人`,
      what: `カードを秩序相・導通にする`,
    },
    fluid: { re: /^出口：/, n: 5, name: `大放水`, title: `水の匠`, what: `出口から圧力を出す` },
    heat: {
      re: /移した/,
      n: 5,
      name: `熱の押し売り`,
      title: `熱の押し売り`,
      what: `エントロピーを相手に移す`,
    },
    rel: {
      re: /予約】が起きた|今すぐ起こした/,
      n: 4,
      name: `時の旅人`,
      title: `時の旅人`,
      what: `【予約】の効果を起こす`,
    },
  },
  RIVALS = [
    [`newton`, `ニュートン`],
    [`boltzmann`, `ボルツマン`],
    [`franklin`, `フランクリン`],
    [`faraday`, `ファラデー`],
    [`young`, `ヤング`],
    [`curie`, `キュリー`],
    [`einstein`, `アインシュタイン`],
    [`schrodinger`, `シュレーディンガー`],
    [`bernoulli`, `ベルヌーイ`],
    [`onnes`, `オネス`],
    [`kekule`, `ケクレ`],
    [`staudinger`, `シュタウディンガー`],
    [`davy`, `デービー`],
    [`nernst`, `ネルンスト`],
    [`arrhenius`, `アレニウス`],
    [`fischer`, `フィッシャー`],
  ].filter(([e]) => researcherById(e) && LB.inLab(researcherById(e).field));
// 試験の道具（tools/test/split_mix.py）が読む表。画面と動きは変えない
globalThis.__labDebug = () => ({ FIELD_TUTORIALS, RESEARCHERS, KEYWORD_HELP, TERM_HELP, cardGlossaryHTML });
// 試験の道具（tools/test/sugar_online.py）が、オンラインで送られた操作の処理（OnlineRoom の apply）を使う。画面と動きは変えない
Object.defineProperty(globalThis, `__OnlineRoomProto`, { get: () => OnlineRoom?.prototype, configurable: !0 });
function discoveriesOfField(e) {
  return DISCOVERY_IDS.filter((t) => getCard(t).field.split(`+`)[0] === e);
}
var ACHIEVEMENTS = [
    { id: `first_win`, name: `はじめての勝利`, title: `新人研究者`, how: `対戦で1回勝つ`, group: `勝利` },
    ...[
      [3, `助手を超えた`, `一人前の研究者`],
      [5, `主任に勝つ`, `主任研究員`],
      [7, `教授に勝つ`, `教授`],
      [9, `ノーベル賞級に勝つ`, `ノーベル賞候補`],
      [10, `伝説に勝つ`, `伝説の物理学者`],
    ].map(([e, t, n]) => ({
      id: `win_t${e}`,
      name: t,
      title: n,
      how: `Lv.${e}以上のコンピューターに勝つ（一人で練習）`,
      group: `勝利`,
    })),
    ...RIVALS.map(([e, t]) => ({
      id: `rival_${e}`,
      name: `${t}に勝つ`,
      title: `${t}のライバル`,
      how: `研究者「${t}」のコンピューターに勝つ`,
      group: `勝利`,
    })),
    {
      id: `rival_all`,
      // 人数は、そのラボの研究者の数（物理10人・化学6人。lab-split2【4】・lab-sugar2【1】。前に5人で取った人は、取ったまま）
      name: `${RIVALS.length}人の巨人`,
      title: `巨人の肩の上`,
      how: `${RIVALS.length}人の研究者すべてに勝つ`,
      group: `勝利`,
      reward: `カードの裏面「巨人の肩」`,
    },
    ...FIELD_TITLES.map(([e, t, n]) => ({
      id: `field_${e}`,
      name: `${t}で勝つ`,
      title: n,
      how: `「${t}」の対戦で勝つ`,
      group: `分野`,
      reward: `盤面の背景「${t}」`,
    })),
    {
      id: `all_fields`,
      name: `${FIELD_COUNT}分野制覇`,
      title: `万能の物理学者`,
      how: `${FIELD_COUNT}分野すべての対戦で1回ずつ勝つ`,
      group: `分野`,
      reward: `盤面の背景「宇宙の果て」`,
    },
    // 戦い方の実績がまだない分野（作っている途中の有機など）は飛ばす
    ...FIELD_TITLES.filter(([e]) => FIELD_FEATS[e]).map(([e, t]) => ({
      id: `feat_${e}`,
      name: FIELD_FEATS[e].name,
      title: FIELD_FEATS[e].title,
      how: `「${t}」の1回の対戦で、${FIELD_FEATS[e].what}ことを${FIELD_FEATS[e].n}回以上`,
      group: `戦い方`,
    })),
    {
      id: `ftut_all`,
      name: `${FIELD_COUNT}分野の入門`,
      title: `よく学ぶ研究者`,
      how: `${FIELD_COUNT}分野すべてのチュートリアルを最後までやる`,
      group: `戦い方`,
    },
    ...[
      [1, `はじめての大発見`, `発見者`],
      [10, `大発見10種`, `探究者`],
      [30, `大発見30種`, `博識`],
      // 化学の大合成は全部で76種（糖質化学を足した。lab-sugar2【1】）。段階は 1・10・30・45・全部（lab-split2【4】）
      LB.IS_CHEM ? [45, `大発見45種`, `大博士`] : [60, `大発見60種`, `大博士`],
      [DISCOVERY_IDS.length, `図鑑の完成`, `すべてを知る者`],
    ].map(([e, t, n]) => ({
      id: `disc_${e}`,
      name: t,
      title: n,
      how: `図鑑に大発見を${e}種のせる`,
      group: `図鑑`,
      reward: e === DISCOVERY_IDS.length ? `カードの縁を金色にできる` : e === 30 ? `カードの裏面「星空」` : void 0,
    })),
    ...FIELD_TITLES.map(([e, t]) => ({
      id: `fdisc_${e}`,
      name: `${t}の${CHEM_FIELD_IDS.includes(e) ? `大合成` : `大発見`}をすべて`,
      title: `${t}の大家`,
      how: `「${t}」の${CHEM_FIELD_IDS.includes(e) ? `大合成` : `大発見`}12種をすべて図鑑にのせる`,
      group: `図鑑`,
      reward: `カードの裏面「${t}」`,
    })),
    ...[
      [10, `発見10種`, `ひらめきの人`],
      [50, `発見50種`, `組み合わせマニア`],
      [150, `発見150種`, `発見の収集家`],
      [300, `発見300種`, `発見の博物館`],
    ].map(([e, t, n]) => ({
      id: `find_${e}`,
      name: t,
      title: n,
      how: `「発見」（大発見でない組み合わせ）を${e}種類作る`,
      group: `図鑑`,
    })),
    {
      id: `theme_1`,
      name: `テーマ一番乗り`,
      title: `一番乗り`,
      how: `研究テーマを最初に作る`,
      group: `研究`,
    },
    {
      id: `theme_2`,
      name: `先駆者`,
      title: `先駆者`,
      how: `1回の対戦で研究テーマを2つ最初に作る`,
      group: `研究`,
    },
    {
      id: `theme_3`,
      name: `研究室の星`,
      title: `研究室の星`,
      how: `1回の対戦で研究テーマを3つ最初に作る`,
      group: `研究`,
    },
    { id: `big_win`, name: `圧勝`, title: `圧倒的な研究者`, how: `30点以上で勝つ`, group: `記録` },
    { id: `fast_win`, name: `スピード研究`, title: `速攻の研究者`, how: `10周以内に勝つ`, group: `記録` },
    {
      id: `destroy_5`,
      name: `実験台クラッシャー`,
      title: `実験台クラッシャー`,
      how: `1回の対戦で相手のカードを5回破壊する`,
      group: `記録`,
    },
    { id: `four_win`, name: `4人の中の1番`, title: `研究室の主`, how: `4人の対戦で勝つ`, group: `記録` },
    {
      id: `online_win`,
      name: `世界の研究者`,
      title: `世界の研究者`,
      how: `オンライン対戦で勝つ`,
      group: `記録`,
      reward: `カードの裏面「世界」`,
    },
    { id: `streak_3`, name: `3連勝`, title: `波に乗る研究者`, how: `3回続けて勝つ`, group: `記録` },
    { id: `streak_5`, name: `5連勝`, title: `止まらない研究者`, how: `5回続けて勝つ`, group: `記録` },
    {
      id: `games_10`,
      name: `常連`,
      title: `常連の研究者`,
      how: `対戦を10回する`,
      group: `記録`,
      reward: `カードの裏面「銀」`,
    },
    { id: `games_50`, name: `ベテラン`, title: `ベテラン研究者`, how: `対戦を50回する`, group: `記録` },
    { id: `games_100`, name: `研究ひとすじ`, title: `研究ひとすじ`, how: `対戦を100回する`, group: `記録` },
  ],
  BOARD_SKINS = [
    { id: `std`, name: `ふつう`, need: null },
    ...FIELD_TITLES.map(([e, t]) => ({ id: e, name: t, need: `field_${e}` })),
    { id: `cosmos`, name: `宇宙の果て`, need: `all_fields` },
  ],
  CARD_BACKS = [
    { id: `std`, name: `ふつう`, need: null },
    { id: `silver`, name: `銀`, need: `games_10` },
    { id: `stars`, name: `星空`, need: `disc_30` },
    { id: `world`, name: `世界`, need: `online_win` },
    { id: `giants`, name: `巨人の肩`, need: `rival_all` },
    ...FIELD_TITLES.map(([e, t]) => ({ id: e, name: t, need: `fdisc_${e}` })),
  ],
  ACHIEVEMENT_KEY = LB.labKey(`pl-ach`);
function loadAchievements() {
  let e = { got: {}, title: null, gold: !1, fieldsWon: [], rivals: [], streak: 0, board: `std`, back: `std` };
  try {
    let t = JSON.parse(localStorage.getItem(ACHIEVEMENT_KEY) ?? `null`);
    if (t && t.got) return keepDexComplete({ ...e, ...t });
  } catch {}
  return e;
}
// 「図鑑の完成」の ID は大発見の数（disc_数）。分野が増えて数が変わっても、前の数で取った人は取ったままにする（2026-12-24）
// ケミストリー・ラボでは、分ける前の全分野（化学をふくむ）の完成だけを引きつぐ（物理だけのころの完成は化学の完成にしない。lab-split2【4】）
function keepDexComplete(e) {
  let t = `disc_${DISCOVERY_IDS.length}`,
    n = LB.IS_CHEM
      ? e.got[`disc_${ALL_DISCOVERY_IDS.length}`]
        ? `disc_${ALL_DISCOVERY_IDS.length}`
        : // 糖質化学を足す前の化学の完成（64種）も、取ったまま（lab-sugar2【1】）
          (Object.keys(e.got).find((e) => /^disc_\d+$/.test(e) && +e.slice(5) > 45 && e !== t && +e.slice(5) < ALL_DISCOVERY_IDS.length) ?? null)
      : Object.keys(e.got).find((e) => /^disc_\d+$/.test(e) && +e.slice(5) > 60 && e !== t);
  return (n && !e.got[t] && (e.got = { ...e.got, [t]: e.got[n] }), e);
}
function saveAchievements(e) {
  try {
    localStorage.setItem(ACHIEVEMENT_KEY, JSON.stringify(e));
  } catch {}
}
function setTitle(e) {
  let t = loadAchievements();
  ((t.title = e), saveAchievements(t));
}
function setGoldFrame(e) {
  let t = loadAchievements();
  ((t.gold = e), saveAchievements(t));
}
function currentTitle() {
  let e = loadAchievements(),
    t = ACHIEVEMENTS.find((t) => t.id === e.title);
  return t && e.got[t.id] ? t.title : null;
}
function isUnlocked(e, t = loadAchievements()) {
  return !e.need || !!t.got[e.need];
}
function setBoardSkin(e) {
  let t = loadAchievements(),
    n = BOARD_SKINS.find((t) => t.id === e);
  n && isUnlocked(n, t) && ((t.board = e), saveAchievements(t));
}
function setCardBack(e) {
  let t = loadAchievements(),
    n = CARD_BACKS.find((t) => t.id === e);
  n && isUnlocked(n, t) && ((t.back = e), saveAchievements(t));
}
function applyCosmetics() {
  let e = loadAchievements(),
    t = document.body.classList;
  for (let e of [...t])
    (e.startsWith(`board-`) || e.startsWith(`back-`) || e.startsWith(`cos-`)) && t.remove(e);
  let n = BOARD_SKINS.find((t) => t.id === e.board),
    r = CARD_BACKS.find((t) => t.id === e.back);
  (n && n.id !== `std` && isUnlocked(n, e) && t.add(`board-${n.id}`, `cos-board`),
    r && r.id !== `std` && isUnlocked(r, e) && t.add(`back-${r.id}`, `cos-back`));
}
function checkDexAchievements(e) {
  let t = loadDex(),
    n = DISCOVERY_IDS.filter((e) => t.disc[e]).length;
  for (let t of [1, 10, 30, LB.IS_CHEM ? 45 : 60, DISCOVERY_IDS.length]) n >= t && e(`disc_${t}`);
  for (let [n] of FIELD_TITLES) {
    let r = discoveriesOfField(n);
    r.length && r.every((e) => t.disc[e]) && e(`fdisc_${n}`);
  }
  let r = labMergeCount(t);
  for (let t of [10, 50, 150, 300]) r >= t && e(`find_${t}`);
  let st = loadLabStats();
  (st.games >= 10 && e(`games_10`), st.games >= 50 && e(`games_50`), st.games >= 100 && e(`games_100`));
  try {
    FIELD_TITLES.every(([e]) => localStorage.getItem(`pl-ftut-${e}`) === `1`) && e(`ftut_all`);
  } catch {}
}
function checkAchievements(e) {
  let t = loadAchievements(),
    n = [],
    r = new Date().toISOString().slice(0, 10),
    i = (e) => {
      if (!t.got[e]) {
        t.got[e] = r;
        let i = ACHIEVEMENTS.find((t) => t.id === e);
        i && n.push(i);
      }
    };
  if (e) {
    if (
      (e.themes >= 1 && i(`theme_1`),
      e.themes >= 2 && i(`theme_2`),
      e.themes >= 3 && i(`theme_3`),
      e.destroys >= 5 && i(`destroy_5`),
      e.fields.length === 1 && FIELD_FEATS[e.fields[0]] && e.myLog)
    ) {
      let t = FIELD_FEATS[e.fields[0]];
      e.myLog.filter((e) => t.re.test(e)).length >= t.n && i(`feat_${e.fields[0]}`);
    }
    if (((t.streak = e.win ? t.streak + 1 : 0), e.win)) {
      if ((i(`first_win`), t.streak >= 3 && i(`streak_3`), t.streak >= 5 && i(`streak_5`), e.tier !== null))
        for (let t of [3, 5, 7, 9, 10]) e.tier >= t && i(`win_t${t}`);
      (e.fields.length === 1 &&
        (i(`field_${e.fields[0]}`), t.fieldsWon.includes(e.fields[0]) || t.fieldsWon.push(e.fields[0])),
        FIELD_TITLES.every(([e]) => t.fieldsWon.includes(e)) && i(`all_fields`));
      for (let n of e.rivals ?? [])
        RIVALS.some(([e]) => e === n) && (i(`rival_${n}`), t.rivals.includes(n) || t.rivals.push(n));
      (RIVALS.every(([e]) => t.rivals.includes(e)) && i(`rival_all`),
        e.myDp >= 30 && i(`big_win`),
        e.rounds <= 10 && i(`fast_win`),
        e.players >= 4 && i(`four_win`),
        e.online && i(`online_win`));
    }
  }
  return (checkDexAchievements(i), saveAchievements(t), n);
}
var RESEARCHER_FAVORITES = {
    newton: {
      fav: [`M01`, `M03`, `M11`, `M06`, `M19`, `M23`, `M24`],
      sig: `M24`,
    },
    boltzmann: {
      fav: [`H15`, `H18`, `H21`, `H10`, `H23`, `H02`],
      sig: `H15`,
    },
    faraday: {
      fav: [`E26`, `E10`, `E16`, `E09`, `E02`, `E18`],
      sig: `E26`,
    },
    young: {
      fav: [`W01`, `W04`, `W15`, `W16`, `W17`, `W12`, `W14`],
      sig: `W01`,
    },
    curie: {
      fav: [`A01`, `A23`, `A24`, `A05`, `A17`, `A11`, `A33`],
      sig: `A23`,
    },
    einstein: {
      fav: [`R06`, `R01`, `R04`, `R05`, `R11`, `R28`, `R21`],
      sig: `R06`,
    },
    kekule: { fav: [`O06`, `O13`, `O10`, `O31`, `O01`, `O09`, `O23`], sig: `O06` },
    staudinger: { fav: [`P04`, `P28`, `P07`, `P08`, `P14`, `P25`, `P23`], sig: `P04` },
    davy: { fav: [`I11`, `I05`, `I01`, `I07`, `I15`, `I28`, `I30`], sig: `I15` },
    nernst: { fav: [`V01`, `V07`, `V08`, `V19`, `V30`, `V29`, `V22`], sig: `V22` },
    arrhenius: { fav: [`K04`, `K01`, `K05`, `K24`, `K29`, `K21`, `K28`], sig: `K28` },
    fischer: { fav: [`U09`, `U10`, `U08`, `U22`, `U16`, `U19`, `U28`], sig: `U10` },
    onnes: { fav: [`C04`, `C20`, `C02`, `C01`, `C09`, `C03`, `C19`], sig: `C04` },
    bernoulli: { fav: [`F01`, `F03`, `F07`, `F04`, `F08`, `F23`, `F19`], sig: `F07` },
    schrodinger: {
      fav: [`Q12`, `QN02`, `QN03`, `QN04`, `QX3`, `QX2`, `QD1`],
      sig: `QN04`,
    },
  },
  PROFILES = [
    ...RESEARCHERS.map((e) => ({
      id: e.id,
      name: e.name,
      full: `${e.full}（${e.years.replace(`–`, `–`)}）`,
      face: e.face,
      field: e.field,
      style: e.style,
      ...RESEARCHER_FAVORITES[e.id],
    })),
  ];
function profileById(e) {
  return PROFILES.find((t) => t.id === e);
}
var NEWS = [
    // 糖質化学（2026-12-26、lab-sugar2【8】）
    {
      id: `2026-12-26-sugar-j`,
      lab: `chem`,
      date: `2026-12-26`,
      page: `sugar`,
      title: `糖の値段と分解のJを見直しました`,
      items: [
        `ブドウ糖を分解すると+1J（果糖は+1Jと1枚引く のまま）。糖だけで分解して出るJは、その糖の値段をこえません。`,
        `値段：ブドウ糖1J・果糖2J、麦芽糖・ショ糖・イソマルトース3J、トレハロース4J、マルトトリオース・デキストリン・シクロデキストリン5J、アミロペクチン6J、アミロース・グリコーゲン7J、セルロース3J（闇市は+3J）。`,
        `呼吸は+3J、アルコール発酵は+2Jと2枚引く、パスツール効果は最初のブドウ糖が+2J。遠心分離機5J、発酵槽4J、セルラーゼ3J。`,
      ],
    },
    {
      id: `2026-12-26-sugar-fix`,
      lab: `chem`,
      date: `2026-12-26`,
      title: `糖質化学の不具合を直しました`,
      items: [
        `相手のカードで切られて、その場で分解したときのJが、自分のターンのはじめに消えていました。次の自分のターンに入ります（記録は「次のターン+1J」）。`,
        `イソマルトースを切ってできたブドウ糖は、2つとも次の自分のターンまで分解できません（前は1つだけでした）。`,
        `糖質化学の色、切る・分解するときの演出、最初のデッキの「ブドウ糖と果糖は合わせて1枚まで」の表示を足しました。CPU が酸による加水分解とメイラード反応を、うまく使うようにしました。`,
      ],
    },
    {
      id: `2026-12-26-sugar`,
      lab: `chem`,
      date: `2026-12-26`,
      title: `新しい分野「糖質化学」`,
      page: `sugar`,
      items: [
        `ケミストリー・ラボに6つ目の分野「糖質化学」ができました。研究者はフィッシャー。糖は、ブドウ糖（六角形）と果糖（五角形）の粒がつながったカードです。`,
        `切る：自分のターンに、自分の糖の端からブドウ糖を1つ外せます（1枚につき1ターンに1回。アミロペクチン入りは2回、グリコーゲン入りは3回）。`,
        `分解する：ブドウ糖は+2J、果糖は+1Jと1枚引く。分解したカードは無くなります。1ターンに全部で3つまで。`,
        `エネルギー源のカードは電池だけです。Jは糖を切って分解して作ります。ブドウ糖と果糖は、常設でも研究（合成）に使えます。`,
        `大合成は12種。ケミストリー・ラボの大合成は全部で76種になりました（「6人の巨人」も、前に5人で取った人は取ったままです）。`,
      ],
    },
    {
      id: `2026-12-26-chemfix`,
      lab: `chem`,
      date: `2026-12-26`,
      title: `ケミストリー・ラボの設定・遊び方・お知らせを化学用に直しました`,
      items: [
        `設定のカードの見本、遊び方の説明と例、チュートリアル、お知らせから、物理の分野の話を外しました。`,
        `図鑑とカード一覧の「常設」の数を、今のラボの分の数にしました。ロゴの色も、テーマを変えてもラボの色のままになります。`,
      ],
    },
    {
      id: `2026-12-26-loginbar`,
      lab: `both`,
      date: `2026-12-26`,
      title: `ログインが切れたときに知らせます`,
      items: [
        `ログインの期限が切れて、友達やランキングが読めなくなっているとき、画面の上に「ログインが切れました」と出ます。押すと、ログインし直せます。`,
      ],
    },
    // 2つのラボに分かれた（2026-12-25、lab-split2【8】）。lab：both は両方のラボ、physics・chem はそのラボだけ
    {
      id: `2026-12-25-labsplit`,
      lab: `both`,
      date: `2026-12-25`,
      title: `フィジクス・ラボとケミストリー・ラボに分かれました`,
      items: [
        `物理の10分野は⚛ フィジクス・ラボ、化学の5分野は⚗ ケミストリー・ラボになりました。分野・図鑑・実績・戦績・リプレイ・設定・お知らせ・遊び方・対戦相手の研究者は、ラボごとに分かれています。`,
        `行き来のしかた：メニューのいちばん下の「⚗ ケミストリー・ラボへ」「⚛ フィジクス・ラボへ」を押します。対戦の途中でも移れます。途中の練習やオンラインの部屋は、それぞれのラボに残ります。もう片方のラボの部屋であなたの番になると、ボタンに「あなたの番」と出ます。`,
        `ログインしたあと、どちらのラボで遊ぶかを選ぶ画面が出ます（次からは、最後に開いたラボが開きます。ログアウトすると、また選びます）。`,
        `記録の引っこし：今までの記録から、化学の分野の実績・倒した化学者・化学の分野で勝った記録・途中の化学の練習をケミストリー・ラボへ写しました。物理の記録はフィジクス・ラボにそのまま残ります。分野に関係しない実績・称号・設定は、両方のラボで同じところから始まります。図鑑で見つけたカードは、そのまま両方で見られます（常設のカードは、片方で見つけると両方で見つけたことになります）。`,
        `今までの「対戦の数・勝ち数」は、フィジクス・ラボの記録になります。ケミストリー・ラボの対戦の数は、これから数えます。`,
        `ユーザー名・ログイン・友達・アプリにする・版は、2つのラボで共通です。`,
      ],
    },
    {
      id: `2026-12-25-labrank`,
      lab: `both`,
      date: `2026-12-25`,
      title: `世界ランキングがラボごとになります`,
      items: [
        `世界ランキングは、フィジクス・ラボとケミストリー・ラボで別々の順位になります。それぞれのラボの分野の対戦だけで点数をつけます。`,
        `準備ができるまでは「ランキングは準備中です」と出ます。`,
      ],
    },
    {
      id: `2026-12-26-lawart`,
      lab: `both`,
      date: `2026-12-26`,
      title: `法則のカードの絵を変えました`,
      items: [
        `法則のカードのうち、名前が「〜の法則」「〜方程式」（と「〜の式」「〜の定理」）のカードは、今まで通り式の書かれた紙の絵です。`,
        // 物理と化学の例を1行ずつに分ける（lab-sugar2【0】。そのラボの行だけが出る）
        `それ以外の法則（ローレンツ力・回折・不確定性原理など）は、そのものを表す絵になりました。効果は変わりません。`,
        `それ以外の法則（水素結合・ゴム弾性・ルシャトリエの原理など）は、そのものを表す絵になりました。効果は変わりません。`,
      ],
    },
    {
      id: `2026-12-25-beat7`,
      lab: `physics`,
      date: `2026-12-25`,
      title: `波：うなりの値段が7Jになりました`,
      page: `wave`,
      items: [`うなり（波）の値段を 5J から 7J にしました。効果は変わりません。`],
    },
    {
      id: `2026-12-25-chemnames`,
      lab: `chem`,
      date: `2026-12-25`,
      title: `電気化学と反応速度論の合成に、すべて名前がつきました`,
      pages: [`echem`, `kin`],
      items: [
        `電気化学と反応速度論で、2枚を研究してできる合成のカードに、組ごとの名前と説明がつきました（両方の分野で264組）。`,
        `反応速度論で、反応しない2つの物質の組は「〇〇と〇〇の混合試料」になります。`,
        `図鑑の合成の一覧と、合成の実績に、電気化学と反応速度論が入りました。`,
      ],
    },
    // 電気化学の直し（2026-12-25 夜、lab-echem-fix2）
    {
      id: `2026-12-25-echem-fix`,
      date: `2026-12-25`,
      title: `電気化学：電池の表・力の決め方・充電を直しました`,
      page: `echem`,
      items: [
        `🔋電池の表を作り直しました。「今できる」は、手札と実験台の1枚だけの金属（合金も）で作れる電池を、力の大きい順に出します。押すと電池のカードが出て、自分のターンなら、そこから作れます。`,
        `「表」は、たても横も8つの金属です。持っている金属の見出しは青く、持っていない組は暗くなります。下に、自分のデッキ（手札・山札・捨て札・実験台）にある合金の行と、電位のものさしが出ます。見出しやマスを押すと、カードが出ます。`,
        `「調べる」は、左右に金属を選びます。1つなら金属の板、2つ押すと合金になり、持っていない金属も試せます。合金は、この対戦の研究テーマなら★の大合成、テーマでなければ「試作」と、理由といっしょに出ます。できる電池の大きいカード（2枚の効果・力の決まり方・力・耐久）も出ます。`,
        `力の決め方を、切り捨てから切り上げに変えました。力は、2つの金属の電位の差（起電力）の小数を切り上げた数です。例：亜鉛＋銅は1.10Vで力1→2、マグネシウム＋銀は3.17Vで力3→4。アルミニウム＋銅はちょうど2.00Vなので力2のままです。ちがう金属なら、力0の組はなくなりました（同じ金属2枚は力0）。合金も、直列接続も、切り上げたあとの力で数えます。`,
        `充電は、1つの電池につき1回だけになりました。1回で負極+1（鉛板・リチウムイオン電池の★があれば+2）です。負極が溶けきって新しい金属を付けたら、新しい電池なので、また1回できます。正極を入れかえただけなら同じ電池です。電解液の補充と急速充電は、この1回に数えません。充電した電池には「充電ずみ」の印が付きます。`,
        `CPU を直しました。持っている金属と組んで強い電池（力3以上）になる金属を先に集め、器具より先に電池を作るようになりました。`,
      ],
    },
    // 電気化学と反応速度論（2026-12-25。lab-next の指示で、お知らせは1つにまとめる）
    {
      id: `2026-12-25-echem-kin`,
      date: `2026-12-25`,
      title: `化学の分野「電気化学」と「反応速度論」ができました`,
      pages: [`echem`, `kin`],
      items: [
        `化学の分野が2つ増えました。🔋電気化学と⏱反応速度論です。`,
        `【電気化学】物質のカードは金属の板（マグネシウム・アルミニウム・亜鉛・鉄・鉛・銅・銀・金）です。手札の金属を出すと組む相手を選び、2枚で電池になります。1枚だけでも置けます（力0・耐久∞で、攻撃やダメージの対象になりません）。`,
        `電池の力は、2つの金属の電位がはなれているほど大きくなります（マグネシウム＋銀・金で力3）。電池はつなぐまで力0で、「つなぐ」とそのターンだけ力が出ます。つないだ電池は、ターンの終わりに負極が1溶けます。1Jで負極を戻す「充電」もできます（そのターンは休み）。`,
        `「🔋 電池の表」のボタンで、今できる電池と全部の組の表が見られます。金属2枚を研究すると合金になります。研究市場の5枚のうち2枚は、いつもちがう種類の金属です。`,
        `【反応速度論】物質を出すと反応が始まり、自分のターンのはじめに1ずつ進みます。決まった進みで生成物になって強くなります。小さいカードの下のマスが進みで、その下の「次：…」が次のターンに起こることです。`,
        `物質は4種類です。過剰酸化（生成物のあと弱い物になる）・爆発（進み4で爆発し、相手の物質・器具すべてにダメージ）・安定（ずっと生成物）・振動（赤→赤→紫→青）。加熱で今すぐ進め、冷却で止めます。進める・止める効果は、どれも選ばなくてかまいません。`,
        `物質の絵は、原料・生成物・そのあとで変わります。「⏱ 予定表」のボタンで、自分と相手の反応の5ターン先が見られます（金色が計測できるターン）。`,
        `カードの数字は、まだ仮です。みなさんの対戦とコンピューターの学習の結果を見て、これから直していきます。`,
        `練習対戦・図鑑・実績・研究者「ネルンスト」「アレニウス」も増えました。くわしくは、それぞれの説明のページへ。`,
      ],
    },
    // 無機の直し（2026-12-25 夜、lab-inorg-fix）。無機がお休みのときは出さない
    ...(OFF_FIELD_IDS.includes(`inorg`)
      ? []
      : [
          {
            id: `2026-12-25-inorganic-fix`,
            date: `2026-12-25`,
            title: `無機の試合が長くなりすぎないように直しました`,
            page: `inorg`,
            items: [
              `無機の試合が40周で終わらないことが多かったので、ルールと数字と CPU を直しました。`,
              `水溶液になっていないビーカーは、攻撃もダメージも受けません。イオンが1つだけ・同じ符号のイオンだけ・沈殿だけのビーカーです。攻撃にも、実験・気体・【毎ターン】・「すべてに」などのダメージにも当たりません。水溶液になったら、すぐにふつうに受けます（水溶液だったものが、イオンが減って水溶液でなくなったときは、また受けなくなります）。相手がイオンや実験を入れて反応させることは、今までどおりできます。`,
              `水溶液の力と耐久を見直しました。力と耐久の差を縮めて、1回の攻撃で壊せる組が増えました（例：塩化ナトリウム 1/3→2/2、塩酸 1/3→2/2、硫酸ナトリウム 2/4→3/2、硫酸銅(II) 2/4→3/3、銅めっき液 1/6→3/3）。値段と効果は変わりません。有名な液の★も同じです。2つの水溶液23種類と有名な液12種類の新しい数字は、図鑑と反応表で見られます。`,
              `CPU を直しました。持っているイオンと組んで水溶液になるイオン（力3の水溶液や、有名な液になるもの）を買うようになり、同じイオンばかり買わなくなりました。自分のビーカーで、むだな中和や沈殿を作りにくくなりました。`,
            ],
          },
        ]),
    // 無機（2026-12-25）。無機がお休みのときは出さない
    ...(OFF_FIELD_IDS.includes(`inorg`)
      ? []
      : [
          {
            id: `2026-12-25-inorganic`,
            date: `2026-12-25`,
            title: `化学の分野「無機」ができました`,
            page: `inorg`,
            items: [
              `化学の3つ目の分野「無機」が遊べるようになりました（2人対戦だけ）。物質のカードはイオン（H⁺・Cl⁻・Cu²⁺など12種類）で、ビーカーで混ぜて使います。陽イオンは赤、陰イオンは青の絵です。`,
              `手札のイオンを出すと、入れるビーカーを選びます。空いている所に出すと新しいビーカーになり、1つのビーカーにはイオンが3つまで入ります。陽イオンと陰イオンが溶けていると水溶液（塩酸・硫酸銅(II)など23種類）になって、その力・耐久・効果になります。片方だけのビーカーは力0・耐久1です。`,
              `混ぜて沈殿・中和・気体になる組は、その場で反応します。沈殿は底にたまって場所を1つ取り、中和（H⁺とOH⁻）は2枚とも消えて+2J（相手のビーカーなら+1J）、気体は出ていって効果が起きます。反応する相手が2つ以上なら、中和が先、溶けにくい沈殿が先です。`,
              `入れる先を選ぶ間は、反応するイオンに「反応」「2番目」の札が付き、手札から線が引かれ、入れたあとの結果が上に出ます。迷ったら「やめる」で出す前に戻せます（オフラインの対戦だけ。山札を引いたあとは戻せません）。`,
              `相手のビーカーにも、イオンを1ターンに1回、気体を作る実験を1回使えます。入れられるのは、反応するイオンと、入れると水溶液ができる・別の水溶液に変わるイオンです（場所をふさぐだけのものは入れられません）。沈殿や中和で相手の水溶液をくずしたり、イオンだけのビーカーを水溶液にして自分の攻撃で壊したりできます。水溶液のビーカーを壊すと+1点です。`,
              `相手のビーカーに入れる前に、上に「硝酸ナトリウム 1/2 にする　攻撃で壊せる」（足りなければ「あと1足りない」）のように出ます。相手に入れられてできた液は、力・名前・効果はふつうにつきますが、「できたとき」の効果と有名な液の点は、だれにも起きません。ゴム栓と青い複塩の★は、これも防ぎます。`,
              `気体を作る実験（亜鉛粒・銅片・酸化マンガン(IV)）の材料は、自分のビーカーに溶けているイオンだけです。手札のイオンは使えません。`,
              `決まったイオン3つで「有名な液」（王水・海水など12種類）ができると+1点、研究テーマの液なら+2点と★の効果がつきます。有名でない3つ混ぜは、どの水溶液にするかを選べます（耐久+1）。`,
              `沈殿は、ろ過（2J）・アンモニア水・H⁺・常設のろ紙で片づけられます。「反応表」のボタンで、混ぜた結果と今できることが見られます。`,
              `最初のデッキには、H⁺とCl⁻が1枚ずつ入ります。研究市場の5枚のうち2枚はイオンです。`,
              `カードの数字は、まだ仮です。みなさんの対戦とコンピューターの学習の結果を見て、これから直していきます。`,
              `練習対戦・図鑑・実績・研究者「デービー」も増えました。くわしくは「無機の説明を見る」へ。`,
            ],
          },
        ]),
    {
      id: `2026-12-25-polytune`,
      date: `2026-12-25`,
      title: `高分子の調整：切られた鎖・縮合の水・切る実験`,
      page: `poly`,
      items: [
        `切る効果で分かれた鎖（1枚になった単量体も）は、次の持ち主のターンだけ、攻撃のダメージが半分（切り捨て）になります。力の数字は変わらないので、計測はもとの力で入ります。力の丸の上に「攻撃2」のような赤い札が出て、切れた端にはギザギザの印が付きます。`,
        `切る所を選ぶときに、分かれたあとの力/耐久と「次のターンの攻撃」が先に出ます。`,
        `縮合でつなぐたびに出る水が、「つないだあとの長さ−1枚」になりました（長さ2で1枚、3で2枚…6で5枚）。つなぐ前の予告に、水の枚数が出ます。`,
        `ディーン・スターク装置：「縮合でつないだとき、水が出ない（1ターンに1回）」→「出る水を1枚へらす（1ターンに1回）」。`,
        `紫外線劣化 3J → 4J。熱分解 4J → 6J。加水分解 4J → 5J で「相手の鎖1つを1か所切る。縮合の鎖なら、手札の水を1枚廃棄して、もう1か所切れる」。`,
        `脱硫は、架橋された鎖がないと出せなくなりました（「かわりに1か所切る」はなくなりました）。`,
        `大合成のケミカルリサイクルと合成繊維の工業化は、材料から受けつぐ効果が新しい形になりました（★は同じ）。`,
      ],
    },
    {
      id: `2026-12-25-basics`,
      date: `2026-12-25`,
      title: `有機・高分子の常設カードが変わりました`,
      items: [
        `テーマを助ける常設カード（最初のデッキに1種類2枚まで入れられます）`,
        `有機：沸騰石 1J「カードを1枚引く」→ 2J「官能基の付いた自分の物質1つは、次の相手のターンの終わりまで耐久+1（官能基がいくつでも+1）」。`,
        `有機：ガスバーナー 1J「相手の物質・器具1つに1ダメージ」→「このターン、次に買う官能基の値段−1J（0Jより下にはならない）」。`,
        `高分子：撹拌棒 1J「カードを1枚引く」→「このターンに単量体をつないでいれば、カードを1枚引く」。`,
        `高分子：引っかき傷 →「アニール」2J「長さ2以上の自分の鎖1つは、次の相手のターンの終わりまで耐久+1。長さ4以上なら、かわりに+2」。`,
        `条件を満たしていないカードは出せず、理由が出ます。`,
        `条件つきダメージの常設カード（突沸・溶媒への引火・ひび割れ・溶融）は、最初のデッキに入れられなくなりました（買う枚数に上限はありません）。溶媒への引火と溶融は 2J → 3J。`,
        `保存したデッキにこの4枚（無機の割れたビーカー・ふきこぼれも）が入っていたときは、電池に置きかえて、開いたときにお知らせします。`,
      ],
    },
    {
      id: `2026-12-25-market`,
      date: `2026-12-25`,
      title: `研究市場とカードの調整`,
      items: [
        `どの分野でも、研究市場に毎回、粒子（化学では物質）・装置（器具）・実験・エネルギー源が1枚ずつは並ぶようになりました。有機は官能基が1枚、高分子は単量体が2枚並びます。`,
        `高分子：相手の鎖を切ったり架橋を外したりするカードを値上げしました。紫外線劣化 2J → 3J。脱硫 2J → 3J。熱分解 3J → 4J。加水分解 3J → 4J。`,
        `高分子：熱硬化を、加硫の縮合重合版にしました。「自分の鎖1つを架橋する。…この架橋は、脱硫でも、捨て札に行っても外れない」→「自分の縮合の鎖1つを架橋する。耐久+1。カードを1枚引く。」値段 3J → 2J。`,
        `有機：NMR装置の「官能基が3種類以上なら+1点」を「4種類以上なら+1点」にしました。`,
        `図鑑：有機と高分子の「発見」に、研究でできる組み合わせを全部のせました。値段100のカードは、図鑑のいちばん後ろに並びます。`,
      ],
    },
    {
      id: `2026-12-25-powerprice`,
      date: `2026-12-25`,
      title: `力を上げるカードの値段を上げました`,
      items: [
        `力を上げるカードが安すぎたので、値段だけを上げました。効果・力・耐久は変わりません。`,
        `磁気：フレミングの左手 2J → 4J。ソレノイド 3J → 4J。モーター 3J → 6J。`,
        `力学：ひと押し 1J → 2J。ばね 3J → 5J。滑車 4J → 5J。てこ 4J → 6J。投石機 3J → 6J。`,
        `相対論：時空のゆがみ 2J → 4J。`,
        `物性：アバランシェ降伏 3J → 5J。`,
        `最初のデッキに入っているひと押しは、今までどおり入っています（買い足すときの値段だけが変わります）。`,
      ],
    },
    // 高分子（2026-12-25）。高分子がお休みのときは出さない
    ...(OFF_FIELD_IDS.includes(`poly`)
      ? []
      : [
          {
            id: `2026-12-25-polymer`,
            date: `2026-12-25`,
            title: `化学の分野「高分子」ができました（試作版）`,
            page: `poly`,
            items: [
              `化学の2つ目の分野「高分子」が遊べるようになりました。単量体（エチレンやアジピン酸など）をつないで鎖にして強くします。`,
              `手札の単量体は、新しく出すか、自分の鎖につなぐかを選べます。つなげるのは1ターンに2つまでです。鎖の力と耐久は、つないだカードの合計で、長さ5以上の鎖は計測で+2点になります。`,
              `付加重合（エチレンなど）は、付加どうしなら何でもつながります。縮合重合（アジピン酸など）は、酸と相手を交互につなぎ、つなぐたびに捨て札に水（いらないカード）が1枚入ります。`,
              `鎖の名前は、つないだ単量体で変わります（エチレン＋エチレン→ポリエチレン）。`,
              `高分子は、ほかの分野とは混ざりません。`,
              `カードの数字は、まだ仮です。みなさんの対戦とコンピューターの学習の結果を見て、これから直していきます。`,
              `練習対戦・図鑑・実績・研究者「シュタウディンガー」も増えました。`,
            ],
          },
        ]),
    ...(CHEM_ON
      ? [
          {
            id: `2026-12-24-orginherit`,
            date: `2026-12-24`,
            title: `【有機】合成で官能基を引きつぐようになりました`,
            items: [
              `【有機】官能基が付いた物質を合成の材料にすると、付いていた官能基は、できたカードに付いたまま山札に入るようになりました（付けられる数を超えるときは、残すものを選びます）。官能基が付いた物質は、カードの名前が付いた名前（エタノールなど）だけで出るようになりました。`,
            ],
          },
          {
            id: `2026-12-24-organic`,
            date: `2026-12-24`,
            title: `化学の分野「有機」ができました。ゲームの名前は「ラボ」になります`,
            page: `org`,
            items: [
              `はじめての化学の分野「有機」が遊べるようになりました。物質（メタンやベンゼンなど）に官能基を付けて強くします。官能基が付くと、名前も変わります（エタン＋ヒドロキシ基→エタノール）。`,
              `ゲームの名前が「ラボ」になり、対戦の分野を選ぶ画面は「⚛物理」と「⚗化学」のタブに分かれました。おまかせでは、有機も選ばれることがあります。`,
              `化学のカードは、呼び名がちがいます：粒子→物質、装置→器具、発見→合成、大発見→大合成。大合成は12種です。`,
              `有機の練習対戦・図鑑・カード一覧・実績（「官能基の名手」など）も増えました。前に「図鑑の完成」を取った人は、大合成が増えても、取ったままです。`,
              `コンピューターどうしの2人対戦で、先手と後手の強さを測って合わせました。`,
            ],
          },
        ]
      : []),
    {
      id: `2026-12-23-notelimit`,
      date: `2026-12-23`,
      title: `ノートを持てる枚数に、上限ができました`,
      items: [
        `ノートを持てるのは「自分のデッキの枚数÷5（端数は切り捨て）」枚までになりました。たとえばデッキが12枚なら2枚までです。`,
        `デッキの枚数は、山札・手札・捨て札・そのターンに使ったカードで数えます。実験台のカードと、いらないカード（エントロピー・摩擦損失など）は数えません。`,
        `上限に届いていると、ノートは買えません。常設の山のノートの下に「ノート 2/2枚」のように、今の数と上限が出ます。`,
        `デッキが減って上限をこえても、持っているノートはそのままです。ノートの値段と効果は変わりません。最初のデッキにノートを2枚まで入れられるのも同じです。`,
      ],
    },
    {
      id: `2026-12-23-solidreform`,
      date: `2026-12-23`,
      title: `物性が、冷やす派と温める派の2人対戦になって帰ってきました`,
      page: `solid`,
      items: [
        `物性は2人対戦だけの分野になりました。対戦の前に「❄冷やす派」か「🔥温める派」かの希望を選びます。希望がかぶったら、ルーレットで決めます。`,
        `研究市場・闇市・研究テーマは、自分の派のカードで別々に持ちます。2つの派のカードは1枚ずつ対になっていて、値段が同じです（強さは、勝ち負けがつり合うように少し変えてあります）。`,
        `冷やす派は、超伝導体を冷やして秩序相にし、相手の粒子を止めたり手札に戻したりして守ります。温める派は、半導体を温めて導通させ、力とダメージで攻めます。`,
        `カードが新しく37枚増え、大発見は各派12種（全部で24種）になりました。協力現象はなくなりました。`,
        `常設の山は、両派とも同じ4枚です（保冷剤・使い捨てカイロ・熱衝撃・へき開）。冷却スプレーとはんだごては、それぞれの派の研究市場に並びます。法則の絵は、ほかの分野と同じ「式の紙」になりました。`,
        `場の温度は、はじめと室温が5になり、ターンの終わりごとに室温へ3まで戻ります。秩序相がこわれると次の自分のターンまで耐久−2、導通が止まると次の相手のターンまで力−1になります（ダメージは受けません）。後手は、最初のターンに+3Jもらえます。`,
        `コンピューターどうしの対戦で、どちらの派が先手でも、勝ち負けがほぼ半分ずつになるように合わせました。`,
      ],
    },
    {
      id: `2026-12-20-homebgm2`,
      date: `2026-12-20`,
      title: `ホーム画面のBGMと、対戦画面の表示を変えました`,
      items: [
        `ホーム画面のBGMが、明るくテンポの速いシンセポップになりました。`,
        `スマホ・iPadの対戦画面で、相手の実験台がはじめから見えるようになりました。相手の名前をタップすると、たたんだり開いたりできます。`,
      ],
    },
    {
      id: `2026-12-20-battlebgm`,
      date: `2026-12-20`,
      title: `対戦中のBGMを新しくしました`,
      items: [
        `対戦中のBGMが、おしゃれなシティポップになりました。だれかが勝ちに近づくと、テンポが上がります。`,
        `ホーム画面のBGMを、ゆったりなめらかに聞こえるようにしました。`,
        `音の大きさは、設定の「音」で変えられます。`,
      ],
    },
    {
      id: `2026-12-20-options`,
      date: `2026-12-20`,
      title: `対戦の設定をしぼりました`,
      items: [
        `勝つための点は、いつも24点になりました。`,
        `オンライン対戦のターンの制限時間は「なし・120秒・180秒」から選べます。`,
        `対戦の形式は「1回勝負・2勝先取・3勝先取」（3〜4人なら1回勝負・全3戦・全5戦）から選べます。`,
      ],
    },
    {
      id: `2026-12-20-soundstyle`,
      date: `2026-12-20`,
      title: `効果音を5種類から選べるようになりました`,
      items: [
        `効果音を作り直し、「クリスタル」「シンセウェーブ」「レトロゲーム」「ぷるんポップ」「近未来・重低音」の5種類から選べるようにしました。設定の「音」で変えられます。`,
        `ホーム画面のBGMを新しくしました。`,
        `対戦中に、カードの効果の表示が出なくなることがあったのを直しました。`,
      ],
    },
    {
      id: `2026-12-20-ui`,
      date: `2026-12-20`,
      title: `対戦画面を見やすくしました`,
      items: [
        `アプリの名前を「Physics Lab」に戻しました。`,
        `オンライン対戦のターンの制限時間に「5秒」を足しました。`,
        `電池など、特別な効果のない同じカードは、手札で「×3」のようにまとめて表示します。`,
        `手札の枚数が変わっても、画面の大きさやカードの間隔が変わらないようにしました。`,
        `一度に5点以上入ると、大きな点の表示が出ます。`,
        `広い画面では、カードが大きくなります。スマホでは、棚のタブが1行に収まるようになりました。`,
        `SF研究所のテーマで、カードの数字が欠けていたのを直しました。`,
      ],
    },
    {
      id: `2026-12-20-sound`,
      date: `2026-12-20`,
      title: `効果音を新しくし、手札を横一列にしました`,
      items: [
        `カードを出す・攻撃・破壊・大発見・法則・勝ち負けなどの音を、すべて作り直しました。`,
        `カードを出す音と攻撃の音は、分野ごとにちがいます。ボタンを押したときの音も足しました。`,
        `音の大きさは、設定の「音」で変えられます。`,
        `手札を傾けずに横一列に並べ、押しやすくしました。`,
        `対戦中の棚で、カードを種類（粒子・装置・実験など）でしぼりこめるようになりました。`,
      ],
    },
    {
      id: `2026-12-20-cardlook`,
      date: `2026-12-20`,
      title: `カードの色とデザインを選べるようになりました`,
      items: [
        `設定の「表示」に「カードの見た目」を足しました。枠の色・地の色・デザイン（方眼・水玉・しまなど）を選べます。好きな色も作れます。`,
        `変わるのは自分の画面のカードだけです。大発見（金）と発見（銀）は変わりません。`,
      ],
    },
    {
      id: `2026-12-20-light`,
      date: `2026-12-20`,
      title: `動作を軽くしました`,
      items: [
        `ホーム・図鑑・対戦の画面で、端末にかかる負荷を減らしました。`,
        `カードの絵は、動かない絵にしました。`,
        `設定の「動きを減らす」を選ぶと、光る飾りも止まります。`,
      ],
    },
    {
      id: `2026-12-19-solid-rest`,
      date: `2026-12-19`,
      title: `物性は改革のためお休み中`,
      items: [`「🧊物性」の分野は、改革のためお休み中です。`],
    },
    {
      id: `2026-12-19-cards`,
      date: `2026-12-19`,
      title: `相対論・流体のカードの調整と、大発見の★の見直し`,
      items: [
        `相対論の【予約】を、すべて2ターン長くしました。例：遠い星の光【予約2】→【予約4】／光時計【予約1】→【予約3】。大発見「ミュー粒子の寿命の延び」の★も同じです。`,
        `相対論のワームホール：「自分の【予約】を1つ、今すぐ起こす。カードを1枚引く」→「自分の【予約】を1つ、1ターン早める。カードを1枚引く」。`,
        `流体の放水：自分の圧力をすべて流す → 右端のカードの圧力だけを出す。値段6J → 4J。`,
        `流体のノズル：値段3J → 5J。ジェット噴射口：値段4J → 5J。水滴：値段2J → 1J。`,
        `大発見「飛行機の揚力」の★：圧力が3以上あるとき、相手の粒子から攻撃されなくなりました（実験のダメージは受けます）。`,
        `大発見の★を見直しました。材料と同じ効果をもう一度書いていたものは、重なった分をなくし、★には「大発見だけの効果」を書くようにしました。例：レーザーの★「+2J。カードを1枚引く」→「+2J」／動く音源の★「力−2、カードを1枚引く」→「カードを1枚引く」。`,
        `★がすべて材料と同じだった大発見には、新しい★をつけました。例：ニュートンのゆりかご「相手の粒子1体に2ダメージ」／恒星の進化「壊されたとき、相手の粒子すべてに1ダメージ」／ケプラーの法則の検証「出したとき、DP+1」。ほかの大発見の新しい★は、図鑑で見られます。`,
        `大発見「GPSの相対論補正」は、材料の種類がちがっていて作れませんでした。材料を「GPS衛星＋光速に近い宇宙船」にして、作れるようにしました。`,
        `大発見「ウラシマ効果」の★：「【予約1】+3J、カードを1枚引く」→「カードを1枚引く」。`,
        `【電荷攻撃】をもつ2枚を合わせたときの数字は、大きいほうになります。`,
        `発見・大発見のカードの説明のうち、実際の効果と合っていなかった文を直しました。`,
      ],
    },
    {
      id: `2026-12-18-shelf`,
      date: `2026-12-18`,
      title: `研究テーマの材料の棚：値引きをなくし、棚が並んだ周は1種類1枚までにしました`,
      items: [
        `棚の材料を最初に買った人の−1Jの値引きをなくしました。棚の材料は、ふつうの値段で買えます。`,
        `棚に材料が並んだ周（4周目）は、同じ材料を1人1枚までしか棚から買えません。だれか1人が買い占めることはできなくなりました。`,
        `次の周からは、棚に残った材料を何枚でも買えます。研究市場に出てくる材料には、この制限はありません。`,
      ],
    },
    {
      id: `2026-12-18-text-fix`,
      date: `2026-12-18`,
      title: `遊び方とカードの説明を、実際の動きに合わせました`,
      items: [
        `遊び方・練習対戦・実績の文を、今の9分野に合わせました（流体を足しました）。図鑑で流体の分野名が「fluid」と出ていたのも直しました。`,
        `原子核：【半減期】の粒子として、短命な原子核も数えるようになりました。`,
        `説明を実際の動きに合わせたカード：スネルの法則、中性子星、ロケット、スイングバイ、運動方程式、斜面、回折、α粒子、中性子線源。`,
        `遊び方の「削る」の説明を直しました（削れるのは、いらないカードだけです）。`,
      ],
    },
    {
      id: `2026-12-12-10550353`,
      date: `2026-12-12`,
      title: `電気のCPUに新しいレベル「Lv.8」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.7に、400試合で58.5%勝ちました。`,
        `電気の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-11-78499173`,
      date: `2026-12-11`,
      title: `熱のCPUに新しいレベル「Lv.8」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.7に、400試合で58.0%勝ちました。`,
        `熱の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-11-surrender-friends`,
      date: `2026-12-11`,
      title: `降参・友達・5勝先取などを追加しました`,
      items: [
        `【降参】対戦中、右上の×から「🏳 降参する」を選べます。降参するとその対戦はあなたの負け（最下位）になり、結果の画面に進みます。3〜4人の対戦では、ほかの人はあなたをぬいて続けます。先取戦では、その1戦だけ負けになります。`,
        `【友達】メニューの「友達」から、ユーザー名で友達申請ができます（相手が承認すると友達）。部屋を作るとき「友達を招待して作る」を選ぶと、選んだ友達のメニューに部屋が出て、合言葉を打たずに入れます。友達申請が届くと、メニューの「友達」に赤い印が付きます。`,
        `【5勝先取】一人で練習・オンライン対戦の両方に「5勝先取」（3〜4人なら全9戦）を足しました。`,
        `【手札】エントロピー・ごみ詰まりなどは、同じものを1枚にまとめて「×枚数」で表示します。`,
        `【図鑑】対戦の記録に、CPU戦とオンライン戦の内訳を出しました（これからの対戦から数えます）。`,
        `【リプレイ】見どころの番しか残らないことがあった不具合と、リプレイを見たあとに対戦を始めると画面が混ざる不具合を直しました。`,
        `【メニュー】タイトル画面のカードを、各分野の大発見1枚ずつ（9枚）にしました。`,
        `【カード】竜巻：値段5、効果は「相手の実験台の並びを左右逆にする」だけ。大発見「台風」：相手の圧力を失わせる効果をなくした。気体分子：破壊されたとき+2J。超流動ヘリウム：エントロピーを2枚廃棄。竜巻・貯水タンク・ジェット噴射口などを材料にした発見の文を、今のカードの効果に合わせて直しました。`,
      ],
    },
    {
      id: `2026-12-11-haste-scrap`,
      date: `2026-12-11`,
      title: `【速攻】のカードは、出したターンに片づけられなくなりました`,
      items: [
        `すべての分野で、【速攻】のカードは、実験台に出したそのターンには「片づける（捨て札へ）」ができません。次のターンからは、これまでどおり片づけられます。`,
      ],
    },
    {
      id: `2026-12-11-qnt-emit-fix`,
      date: `2026-12-11`,
      title: `量子論のCPUが止まってしまう不具合を直しました`,
      items: [
        `【不具合】法則「選択則」（1回の【放出】は1段まで）が出ているとき、CPUが準位4以上の粒子をまとめて【放出】しようとして、対戦が止まることがありました。`,
        `【直したこと】選択則のときは、CPUがまとめて【放出】しないようにしました。カードの強さ・ルールは変わりません。`,
      ],
    },
    {
      id: `2026-12-11-card-fix-fluid-heat`,
      date: `2026-12-11`,
      title: `流体と熱のカード・乱流のルールを変えました`,
      items: [
        `【乱流】実験台のどれか1枚の圧力が5以上（ナビエ＝ストークス方程式のときは4以上）になると乱流：そのカードの圧力は0になり、実験台のカードすべての耐久が1減り、ごみ詰まりが1枚入ります。`,
        `【貯水タンク】値段5。自分の実験台にあれば、自分の実験台のカードは圧力6まで乱流になりません。`,
        `【竜巻】相手の実験台のカードの並び順を左右逆にして、相手の粒子・装置すべてに2ダメージ（圧力を失わせる効果はなくなりました）。`,
        `【ジェット噴射口】出た圧力1につき1ダメージになりました。流体のカード（粒子・装置）の耐久はすべて1上がりました。`,
        `【太陽光】+4Jになりました。【エントロピーの廃棄】廃棄する効果はすべて、捨て札にないときは山札からも廃棄できます（捨て札が先）。`,
        `【対象を選ぶ画面】どの効果のためにカードを選ぶのか（圧力+3、2段励起、せき止めるなど）を、すべての場面で表示するようにしました。`,
      ],
    },
    {
      id: `2026-12-11-chem-closed2`,
      date: `2026-12-11`,
      title: `ケミストリー・ラボはまたお休みします`,
      items: [
        `ケミストリー・ラボは、もう少し作りこむため、しばらく入れなくしました。できあがったら、お知らせします。`,
        `フィジクス・ラボの遊び方・記録は変わりません。`,
      ],
    },
    {
      id: `2026-12-11-cpu-online-fix`,
      date: `2026-12-11`,
      title: `通信対戦のCPUが、Jが足りない操作をしてしまう不具合を直しました`,
      items: [
        `【不具合】通信対戦に入れたCPUが、量子論で粒子を励起したあと、使えるJをまちがえて数え、「エネルギーが足りない」「励起できない」となって買い物や励起ができないことがありました。`,
        `【直したこと】CPUが1つ操作するごとに、その結果が届くのを待ってから次を決めるようにしました（電気で電荷をJに変えるときも同じです）。カードの強さやルールは変わりません。`,
      ],
    },
    {
      id: `2026-12-11-chem-v2`,
      date: `2026-12-11`,
      title: `ケミストリー・ラボが新しいルールで再開しました（試作版）`,
      items: [
        `ケミストリー・ラボを、自分で組んだデッキで戦う1対1のカードゲームに作り直しました。まずは無機分野だけの試作版です。`,
        `メニューのいちばん下の「⚗ ケミストリー・ラボへ」から入れます。ケミストリー・ラボの「お知らせ」に、遊び方のまとめがあります。`,
        `フィジクス・ラボの遊び方・記録は変わりません。`,
      ],
    },
    {
      id: `2026-12-11-chem-closed`,
      date: `2026-12-11`,
      title: `ケミストリー・ラボはしばらくお休みです`,
      items: [
        `ケミストリー・ラボは、遊び方を根本から作り直すため、しばらく入れなくなりました。できあがったら、お知らせします。`,
      ],
    },
    {
      id: `2026-12-10-hand`,
      date: `2026-12-10`,
      title: `相手の手札は見えなくなりました`,
      items: [`【対戦】相手の手札の中身は見えないようにもどしました（枚数とJは今までどおり見えます）。`],
    },
    {
      id: `2026-12-10-lab`,
      date: `2026-12-10`,
      title: `アプリの名前が「ラボ」になりました`,
      items: [
        `アプリの名前が「ラボ」になり、<b>フィジクス・ラボ</b>と<b>ケミストリー・ラボ</b>の2つのゲームが入りました。2つは別々のゲームで、カード・記録・実績もそれぞれ別です。フィジクス・ラボの記録は今までどおりです。`,
        `メニューのいちばん下の「⚗ ケミストリー・ラボへ」で切りかえられます。ケミストリー・ラボは準備中で、できたものから順に使えるようにしていきます（くわしくはケミストリー・ラボのお知らせで）。`,
      ],
    },
    {
      id: `2026-12-10-cards4`,
      date: `2026-12-10`,
      title: `熱の粒子などの調整`,
      items: [
        `【熱】液体窒素は力2・耐久2、とけた鉄は耐久2、超流動ヘリウムは耐久4（力が低いわりに耐久が高かったため）。マグマの【毎ターン】は、自分の捨て札にエントロピーを2枚（出したときは5枚のまま）。`,
        `【原子】鉛の遮へい板は耐久3。`,
      ],
    },
    {
      id: `2026-12-10-cards3`,
      date: `2026-12-10`,
      title: `カードの調整（熱の粒子・原子・量子論ほか）`,
      items: [
        `【熱】粒子が少なく値段がかたよっていたので、魔法瓶・温度計をやめて、新しい粒子<b>とけた鉄</b>（6J・力3・耐久3：出したとき相手の粒子・装置1つに2ダメージ、エントロピー1）と<b>超流動ヘリウム</b>（8J・力2・耐久6：毎ターン、カード1枚と、自分の捨て札のエントロピー1枚を廃棄）を足しました。液体窒素は値段4・耐久5。水蒸気は力1・耐久2。`,
        `【熱】大発見「デュワー瓶」の材料は、魔法瓶のかわりに冷蔵庫になりました（断熱材＋冷蔵庫）。`,
        `【原子】制御棒：相手の【半減期】の粒子は【崩壊】の効果を起こさない（値段5・耐久3）。鉛の遮へい板は値段5・耐久4。中性子は力1・耐久2。`,
        `【量子論】リュードベリ原子は自然放出しなくなりました（準位4まで上げて、4段【放出】をねらえます）。`,
        `【電気】イオンは値段5。【磁気】砂鉄は値段3。【相対論・宇宙】流れ星は値段5。`,
      ],
    },
    {
      id: `2026-12-10-fluid2`,
      date: `2026-12-10`,
      title: `流体のルールとカードの調整・リプレイを消せるように`,
      items: [
        `【流体のルール】右端のカードに【出口】がなければ、そこにたまった圧力は次の自分のターンのはじめに消えます。乱流になると、圧力は半分（切り捨て）になります。`,
        `【流体のカード】粒子のもとの力はすべて0（大発見の粒子も。圧力で強くなる）。粒子・装置の耐久をすべて+1しました。発電タービンは出た圧力1につき+2J。`,
        `【波】津波の力を3にしました。`,
        `【共通】学会発表は4周目から買えます。`,
        `【最初のデッキ】手押しポンプ・量子ドットは最初のデッキに入れられなくなりました。決まったデッキは、ほかの分野と同じ形（電池5・観察・ノート・常設カード2種・共同研究）。CPUの学習が進むと、いちばん勝てるデッキに変わります。流体・量子論の最初のデッキが保存できなかったのも、これで直りました。`,
        `【リプレイ】対戦の記録の一覧に🗑を足しました。押すと、その記録を消せます（ログインしていれば、ほかの端末からも消えます）。`,
      ],
    },
    {
      id: `2026-12-10-mag`,
      date: `2026-12-10`,
      title: `磁気のカードの調整`,
      items: [
        `【磁気】粒子8枚の力と耐久、装置8枚の耐久を1ずつ下げました（力は0まで。耐久1のカード（方位磁針・粒子加速器）はそのまま）。となりと引き合うと力+1、反発すると耐久+1になるので、並べ方がいっそう大事になります。`,
      ],
    },
    {
      id: `2026-12-10-fluid`,
      date: `2026-12-10`,
      title: `新しい分野「流体」`,
      items: [
        `9つ目の分野「💧流体」ができました。テーマは「流れを作って、出口で使う」。実験台を左（上流）から右（下流）へのパイプとみなし、カードを出すときに置く場所を選びます。`,
        `カードは圧力💧をためられ、ターンの終わりに1つ右へ流れます。右端から出た圧力は出口へ行き、右端のカードの【出口】の効果（水車＝点、ジェット噴射口＝攻撃、発電タービン＝J）になります。1枚の圧力が5以上になると乱流：半分を失い、いらないカード「ごみ詰まり」が入ります。`,
        `カード30枚・常設4枚・法則6枚・大発見12種・発見92種。研究者はベルヌーイです。CPUは学習を始めたばかりなので、これから強くなります。`,
        `量子論の実績「観測の達人」は、今のルールに合わせて「光の達人」（1回の対戦で【放出】を8回）に変えました。`,
      ],
    },
    {
      id: `2026-12-10-fix`,
      date: `2026-12-10`,
      title: `カードの調整・なおしたところ`,
      items: [
        `【量子論】ド・ブロイ波3J／量子ドット：【放出】1段につき1枚引く／水素原子：4J・上限2・【放出】1段につき自分の粒子を2段上げる／ネオン原子：5J・1ターンに2回【放出】できる／ルビー結晶：7J・耐久4・【放出】なし／リュードベリ原子：8J・耐久3・上限4／スピン：6J・耐久3（攻撃の力+1はなし）／量子井戸：条件なしで1段上げる／光ポンピング3J／光子検出器：【放出】1段につき1枚引く／量子コンピューター：励起した粒子1体につき+2J／SQUID：準位の合計5以上。`,
        `【熱】熱気球の耐久を3に、マグマの毎ターンのエントロピーを5枚にもどしました。エントロピーの差で点が入るルールは、いったんやめました。`,
        `【常設】ドミノ倒し〜量子の不意打ちの16枚は1人2枚まで買えます。最初のデッキには入れられません。`,
        `【なおしたこと】オンラインの順番決めで、希望が正しく使われないことがあったのを直しました。相手が動いても、市場などのスクロールの位置がもどらないようにしました。図鑑から、前の量子のルールの「確定した状態」のカードを外しました。`,
        `【量子論】研究でできる「発見」（大発見でない組み合わせ）83種すべてに、名前と、今のカードに合った効果を用意しました。粒子どうしの発見は、【放出】の効果を両方もち、準位の上限は大きいほうになります。`,
        `【量子論】自分のターンのはじめに自然放出が起きると、粒子の上に「✨準位2→1」のように出るようにしました。`,
      ],
    },
    {
      id: `2026-12-09-qnt`,
      date: `2026-12-09`,
      title: `量子論が「準位と光」に生まれ変わりました`,
      items: [
        `【量子論】コインをやめて、準位（エネルギーの段）のしくみにしました。粒子のもとの力は0で、力＝今の準位✨です。力3以上なら計測（+1点）。`,
        `【量子論】準位の上げ方：1Jで1段（1ターンに何回でも。粒子をタップ）、カードの効果、攻撃を受けて生き残ると1段。自分のターンのはじめに自然放出で1段下がります（【準安定】は下がらない）。`,
        `【量子論】【放出】：粒子をタップして準位を下げると、下げた段数だけ効果（J・ダメージ・カードを引くなど）。攻撃すると準位をすべて使います（【放出】の効果は起きない）。`,
        `【量子論】カードを33枚に入れかえ、法則6枚・大発見12種も新しくしました。量子論のCPUは Lv.1 から学習をやり直します。`,
      ],
    },
    {
      id: `2026-12-09-wave2`,
      date: `2026-12-09`,
      title: `波：共鳴カウンターの上限と減衰`,
      items: [
        `【対戦】相手の名前の欄をタップすると、相手の手札の中身と、今のJが見られるようになりました。`,
        `【波】共鳴カウンターで上げられる力・耐久は、1枚につき1ターンにそれぞれ2までにしました。共鳴カウンターの表示も「/10」に直しました。`,
        `【波】共鳴カウンターの上限を10にしました。また、自分のターンのはじめに共鳴カウンターが1減ります（ゆれは時間とともに弱まる＝減衰）。波カードを続けて出して、共鳴を保ちましょう。`,
      ],
    },
    {
      id: `2026-12-09-23039678`,
      date: `2026-12-09`,
      title: `力学のCPUに新しいレベル「Lv.7」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.6に、400試合で68.0%勝ちました。`,
        `力学の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-09-heatwave`,
      date: `2026-12-09`,
      title: `熱と波に新しい特別ルール・常設カードの絵`,
      items: [
        `【熱】ターンの終わりに、エントロピー（山札・手札・捨て札のすべて）がいちばん多い相手との差が5枚以上なら+1点、10枚以上なら+2点。エントロピーを押しつけるほど点になります。`,
        `【熱】常設カード「熱を逃がす」（2J）が加わりました。自分の捨て札か山札のエントロピーを1枚消します（捨て札を先に）。`,
        `【熱】マグマ：毎ターン自分の捨て札に入れるエントロピーを5枚から2枚にしました（出したときの5枚はそのまま）。`,
        `【波】共鳴カウンターの上限（5）をなくしました。1ターンに4つまで、カウンター1つで自分のカードの力+1（このターン）か、耐久+1（次の相手のターンの終わりまで）にできます。自分のカードをタップして選びます。共鳴で上げた力も計測に数えます。`,
        `【絵】新しい常設カード（ドミノ倒し・ボウリングの一投・満員の熱気・局所加熱・一斉放電・先端放電・磁気嵐・電磁石クレーン・音の壁・共振破壊・放射線の嵐・中性子の狙い撃ち・重力波の通過・潮汐力・波束の収縮・量子の不意打ち・熱を逃がす）に、それぞれの絵がつきました。`,
      ],
    },
    {
      id: `2026-12-09-update`,
      date: `2026-12-09`,
      title: `大きなアップデート：学会発表・分野の新しい常設カード・電気と原子のルール・カードの調整`,
      items: [
        `【学会発表】5J・1人2枚まで。買った瞬間に自分だけの研究テーマが1つ増えます（カードはデッキに入りません）。ほかの人が同じ組み合わせで研究しても「試作」になります。増えるテーマの順番は試合ごとに決まっていて、全員同じです。材料は、そのテーマが最初に発表されたときにテーマの棚に人数分並び、それぞれ最初に買う1回は1J安くなります。`,
        `【論文】「1試合に人数−1枚まで」をやめ、だれでも1人1枚買えるようにしました（買えない人が出る不具合の修正）。`,
        `【分野の常設カード】各分野に2枚ずつ増えました（全16枚）。相手の粒子・装置が多いときに、すべてにダメージを与えるカードと、1つに大きなダメージを与えるカードです。図鑑の「常設」で見られます。例：力学「ドミノ倒し」（2J：相手の粒子・装置が3つ以上なら、すべてに1ダメージ）、「ボウリングの一投」（3J：2つ以上なら、1つに3ダメージ）。条件・ダメージ・値段は分野ごとにシミュレーションで決めました。`,
        `【電気】自分のターンに1回、電荷を2の倍数だけ払って、電荷2につき+1Jにできます（電荷の丸をタップ）。`,
        `【原子】【放射線】は、相手の粒子1体ではなく、相手の粒子と装置すべてにダメージを与えるようになりました（遮へい−1・写真乾板+1・ガンマ線のつきぬけはそのまま）。`,
        `【観察】捨てるカードを選ぶ画面に「← 戻る」をつけました。`,
        `【研究】研究できるとき（同じ種類で名前の違う2枚と、足りるJがあるとき）は、研究ボタンが光ります。`,
        `【カード】ボール・水蒸気・砂鉄に【速攻】。イオン：耐久2・【速攻】（出したときの電荷+3はなし）。光子：耐久2。マグマ：出したときと毎ターン、自分の捨て札にエントロピー5枚。重ね合わせ：もう一度起こすとき、点（DP）の部分は起きない。うなり5J。中性子：2J・【速攻】（半減期なし）。原子核5J。鉛の遮へい板4J。写真乾板5J。ラジウム：【半減期3】・耐久3。電子・陽子：となりの相手がいるときの上乗せが+2に。E=mc²：得るJが「力と耐久の合計」の1倍に。双子のパラドックス4J。光速に近い宇宙船4J。光時計2J。流れ星：4J・2/2・【速攻】。宇宙線：1/2。`,
        `【電池の節約】画面の中身が変わらないときは作り直さないようにし、アプリが裏に回っている間はBGMの処理を止めるようにしました（見た目は同じです）。`,
      ],
    },
    {
      id: `2026-12-07-53868443`,
      date: `2026-12-07`,
      title: `相対論・宇宙のCPUに新しいレベル「Lv.7」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.6に、400試合で58.3%勝ちました。`,
        `相対論・宇宙の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-07-52624514`,
      date: `2026-12-07`,
      title: `波のCPUに新しいレベル「Lv.7」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.6に、400試合で66.5%勝ちました。`,
        `波の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-05-rematch`,
      date: `2026-12-05`,
      title: `リプレイの同期・共有、リプレイの中のハイライト、最強CPUとの再戦`,
      items: [
        `ログインしていれば、リプレイ（新しい20試合＋お気に入り）をスマホ・iPad・PCであわせて見られます。`,
        `リプレイの🔗で、6文字のコードとリンクを作れます。受け取った人はログインなしで見返せます（30日で消えます）。`,
        `リプレイを見ている画面の「🎬 ハイライト」で、いつでもその試合のハイライトを開けます。`,
        `いちばん強いコンピューターに勝つと、まったく同じ条件（分野・順番・研究者・山札の並び）で再戦できます。コンピューターは負けた試合とあなたの今までの対戦を見直して挑んできます。勝っても負けても、「再戦をやめる」を押すまで続けられます（戦績には数えません）。`,
      ],
    },
    {
      id: `2026-12-05-reasons`,
      date: `2026-12-05`,
      title: `「CPUならこうした」に理由がつきました`,
      items: [
        `リプレイのあなたの番と、ハイライトの「大きく動いた場面」「勝敗の決め手」に、いちばん強いCPUならどうしたかと、どちらの手がなぜ良いのかの理由が出ます。`,
        `理由は、勝率AIが2つの手のあとの盤面をくらべて、差がついたところ（点・残ったJ・買ったカード・実験台・相手の実験台・研究テーマ）から選んでいます。`,
      ],
    },
    {
      id: `2026-12-05-multidevice`,
      date: `2026-12-05`,
      title: `オンライン対戦を、別の端末で続けられるようになりました`,
      items: [
        `スマホでオンライン対戦中に、同じアカウントでログインしたiPadやパソコンを開くと、「対戦中の試合があります」と出ます。「入り直す」で、自分の席にそのまま戻れます。`,
        `入り直したあとも、前の端末からも操作できます。前の端末を閉じても、別の端末でつながっていれば「ぬけた」ことにはなりません。`,
        `CPU戦の途中も、同じアカウントの別の端末で「続きから」遊べます。`,
      ],
    },
    {
      id: `2026-12-05-replay`,
      date: `2026-12-05`,
      title: `対戦のリプレイを追加しました`,
      items: [
        `CPU戦とオンライン対戦を、あとから1手ずつ見返せます。ホームの「対戦の記録（リプレイ）」か、結果画面の「📼 この試合を見返す」から開きます。`,
        `「◀ ▶」で1手ずつ進む・もどる、「▶ 自動」で自動再生、「場面へ飛ぶ」で見どころ（大きく動いた場面・決め手）や好きな周へ飛べます。`,
        `あなたの番には、いちばん強いCPUならどうしたかと、勝率の見立てをくらべた解説が出ます。差が大きい番は「⚠ 惜しい手」として飛べます。`,
        `新しい順に20試合と、☆を押した試合（お気に入り）が、この端末に残ります。`,
      ],
    },
    {
      id: `2026-12-05-highlight`,
      date: `2026-12-05`,
      title: `対戦のハイライトを追加しました`,
      items: [
        `対戦が終わったら、結果画面の「🎬 ハイライトを見る」から、試合をスライドでふり返れます（CPU戦・オンライン対戦・観戦のどれでも）。`,
        `1枚目は試合のまとめです。試合の流れと、それぞれがとった作戦（点の取り方・カードの買い方）が出ます。`,
        `そのあと、勝率が大きく動いた場面と「勝敗の決め手」が、そのとき買った・出したカードと説明つきで出ます。`,
      ],
    },
    {
      id: `2026-12-04-spectate`,
      date: `2026-12-04`,
      title: `CPU同士の観戦と、対戦中の勝率を追加しました`,
      items: [
        `ホームの「CPU同士の観戦」から、コンピューターどうしの対戦を見られます。分野と2人の強さを選べます。「次へ」を押すたびに1手ずつ進み、何をしたかが出ます。両方の手札も見えます。`,
        `対戦中、画面の上に「🔮 勝率」の帯が出ます。AIが今の盤面から見こんだ、それぞれが最後に勝つ確率です（タップすると説明）。`,
        `対戦が終わると、結果画面で勝率の動きをグラフで見られます。どこで流れが変わったかが分かります。`,
      ],
    },
    {
      id: `2026-12-04-finaldeck`,
      date: `2026-12-04`,
      title: `最終デッキを見られるようにしました・オフラインを強くしました`,
      items: [
        `対戦が終わったあと、結果画面の「🂠 最終デッキ」から、自分・相手・CPUの全員が最後に持っていたカードを見られます。`,
        `電波が弱いときや電波がないときでも、待たずにすぐ開くようにしました。`,
        `オフラインで遊ぶには、その端末で一度ネットにつないでアプリを開いておく必要があります（新しい版が出たときも、一度つないで開くと入れかわります）。`,
      ],
    },
    {
      id: `2026-12-04-offline`,
      date: `2026-12-04`,
      title: `電波がなくてもCPU対戦ができるようになりました`,
      items: [
        `一度ネットにつないでアプリを開いておけば、そのあと電波がないところでも、CPUとの対戦や図鑑・デッキづくりができます。`,
        `オンライン対戦とランキングは、ネットにつないでいるときだけ使えます。オフラインで遊んだ記録は、次につないだときにほかの端末と合わせます。`,
      ],
    },
    {
      id: `2026-12-04-cards3`,
      date: `2026-12-04`,
      title: `超新星爆発・三重水素・恒星を調整しました`,
      items: [
        `超新星爆発：ダメージを与える相手を「粒子すべて」から「粒子・装置すべて」にしました。`,
        `三重水素：崩壊したとき（破壊されたときはのぞく）、+2点が入るようにしました。原子のルールの+1点と合わせて3点です。`,
        `恒星：コストを4Jから5Jにしました。`,
        `スマホ・iPadでも相手のデッキを見られるようにしました。上の相手の名前をタップして実験台を開くと「🂠 デッキを見る」があります。`,
      ],
    },
    {
      id: `2026-12-04-paper`,
      date: `2026-12-04`,
      title: `論文と破壊のルールを変えました`,
      items: [
        `「小論文」の名前を「論文」にしました。5Jで、買ったとき自分が作った大発見の数（2まで）の点が入ります。`,
        `論文は1試合に（人数−1）枚しか売られません（2人なら1枚）。1人1枚までです。1枚買われるたびに、次の論文が1J高くなります。`,
        `もとの「論文」「大発見」のカードと、各分野の「〜の研究ノート」（16枚）はなくしました。図鑑からも消えています。`,
        `相手のカードを破壊したときの点に、1ターンの上限がなくなりました。何体壊しても、そのたびに+1点です。`,
      ],
    },
    {
      id: `2026-12-04-emc2`,
      date: `2026-12-04`,
      title: `E=mc²・超新星爆発を調整しました`,
      items: [
        `E=mc²：エネルギーに変えた粒子は、捨て札ではなく廃棄されるようにしました（もう山札に戻りません）。`,
        `超新星爆発：爆発させた粒子は、捨て札ではなく廃棄されるようにしました。また、1試合に1人1回までしか使えなくしました。`,
        `対戦中のオンライン対戦も、2人ともアプリを開き直すと新しいルールで続きます。`,
      ],
    },
    {
      id: `2026-12-04-44204851`,
      date: `2026-12-04`,
      title: `原子のCPUに新しいレベル「Lv.7」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.6に、180試合で67.8%勝ちました。`,
        `原子の対戦で選べます。`,
      ],
    },
    {
      id: `2026-12-04-fix2`,
      date: `2026-12-04`,
      title: `カードの調整がきちんと入るように直し、オンライン対戦を軽くしました`,
      items: [
        `前回お知らせした磁気・波のカードの調整が、実際のカードに入っていませんでした。今回からきちんと入ります（図鑑も新しくなります）。`,
        `流れ星：力を3から2にしました。`,
        `力を下げる効果（摩擦・ダンパーなど）を使ったとき、記録に「力−2（いま1）」のように出します。法則やカードの効果で下がらなかったときは、その理由を出します。`,
        `オンライン対戦：自分の操作がすぐ画面に出るようにし、相手の操作の取りこぼしも早く取りこむようにしました。`,
        `オンライン対戦：上の帯の「🚶」を押すと、相手の画面に「移動中です」と出ます。もう一度押すか、何か操作すると消えます。`,
        `ホーム画面のアイコンを、枠にぴったり合う形にしました（入れ直すと新しくなります）。`,
      ],
    },
    {
      id: `2026-12-04-cardfix`,
      date: `2026-12-04`,
      title: `磁気・波のカードを調整し、見やすくしました`,
      items: [
        `磁気かく乱：コストを2Jから1Jにしました。`,
        `地磁気：さらに+2Jになる条件を「相手が前のターンにカードを6枚以上出していれば」にしました（3枚から6枚へ）。`,
        `粒子加速器：耐久を4から1にしました。`,
        `磁気のゆさぶり：効果を「自分の実験台の磁石1枚の極（N極・S極）を入れかえる」に変えました。`,
        `磁性流体：耐久が上がるのは、磁性流体そのものが攻撃されたときだけにしました。`,
        `干渉計：DP+1の条件を「前の自分のターンに共鳴カウンターが2以上増えていれば」に変えました。`,
        `反射鏡：耐久を4から2にし、はね返すのは反射鏡そのものが攻撃されたときだけにしました。`,
        `どのカードも、値引きがあっても最低1Jにしました（0Jにはなりません）。`,
        `磁石の引き合いで上がった力、反発で上がった耐久は、数字を黄色にして「+1」などの札をつけました。`,
        `オンライン対戦でも、その分野のデッキがまだないときは、対戦の前にデッキを作れるようにしました。`,
      ],
    },
    {
      id: `2026-12-03-7650079`,
      date: `2026-12-03`,
      title: `量子のCPUの強さを、7段階に分けました`,
      items: [
        `量子の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-6091146`,
      date: `2026-12-03`,
      title: `相対論・宇宙のCPUの強さを、6段階に分けました`,
      items: [
        `相対論・宇宙の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-5279453`,
      date: `2026-12-03`,
      title: `原子のCPUの強さを、6段階に分けました`,
      items: [
        `原子の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-4634875`,
      date: `2026-12-03`,
      title: `波のCPUの強さを、6段階に分けました`,
      items: [
        `波の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-3017445`,
      date: `2026-12-03`,
      title: `磁気のCPUの強さを、8段階に分けました`,
      items: [
        `磁気の対戦で、はっきり強さのちがう8段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-1038807`,
      date: `2026-12-03`,
      title: `電気のCPUの強さを、7段階に分けました`,
      items: [
        `電気の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-99683695`,
      date: `2026-12-03`,
      title: `熱のCPUの強さを、7段階に分けました`,
      items: [
        `熱の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-98458433`,
      date: `2026-12-03`,
      title: `力学のCPUの強さを、6段階に分けました`,
      items: [
        `力学の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-94765721`,
      date: `2026-12-03`,
      title: `電気のCPUの強さを、7段階に分けました`,
      items: [
        `電気の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-93378432`,
      date: `2026-12-03`,
      title: `熱のCPUの強さを、6段階に分けました`,
      items: [
        `熱の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-login`,
      date: `2026-12-03`,
      title: `ログインと、端末どうしの記録の同期を始めました`,
      items: [
        `アプリを開くと、最初にログインします（はじめての人は「はじめての人」からアカウントを作ります）。一度ログインすれば、次からはログインしたままです。`,
        `ユーザー名（2〜12文字、日本語も使えます）が、オンライン対戦の名前になります。設定の「遊び」から変えられます。`,
        `ほかの端末でも同じユーザー名とパスワードでログインすると、デッキ・図鑑・旅・課題・戦績・実績・設定などの記録が同じになります。はじめてログインした端末の記録は、クラウドの記録と合わさります。`,
        `パスワードを忘れると、もとに戻せません。気をつけてください。`,
      ],
    },
    {
      id: `2026-12-03-91900894`,
      date: `2026-12-03`,
      title: `力学のCPUの強さを、7段階に分けました`,
      items: [
        `力学の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-qshelf`,
      date: `2026-12-03`,
      title: `量子の常設カードが新しくなりました`,
      items: [
        `振幅増幅（1J）：このターン、自分が投げるコインの表の確率が3/5になります。`,
        `デコヒーレンス（1J）：相手の次のターン、相手が投げるコインの表の確率が2/5になります。`,
        `表が出やすくなる法則（2/3）が場にあるときは、法則が優先です。両方かかったときは、あとに使ったほうが効きます。`,
        `電気うなぎは【電荷攻撃2】になりました。観察は、山札か捨て札から好きなカードを選べます。`,
      ],
    },
    {
      id: `2026-12-03-rules2`,
      date: `2026-12-03`,
      title: `ルールの見直し（第2弾）：配り方・山札・常設の山など`,
      items: [
        `1周目の手札5枚のうち4枚は、必ず電池になります（デッキの電池が4枚未満なら、あるだけ）。`,
        `山札が足りなくなったら、捨て札を混ぜて山札の下に入れます。1回目だけは山札全体を混ぜ、それ以外で山札は混ぜません。研究でできたカードは山札のいちばん下に入ります。`,
        `観察は5Jになり、常設の山で買えるのは1人1枚まで。学会発表は1人3枚まで。ノートは「いらないカード（エントロピー以外）を1枚破棄してもよい＋2枚引く」になりました。観察は、山札か捨て札から好きなカードを選べます。`,
        `最初のデッキに入れられる常設カードは各2枚まで。保存できるデッキは分野ごとに3つまでです。`,
        `研究テーマは何人でも3つで、材料6つはすべてちがうカードです。4周目からは、テーマの材料をその材料で最初に買う人だけ−1J（最低1J）。`,
        `うなり：このターン共鳴カウンターが増えた分の合計が2以上ならDP+1。定常波：波カードの値引きは次のターン。共鳴カウンターの動き（共鳴で−1、出したので+1 など）が見えるようになりました。`,
        `ターンを終えるとき、余ったJの使い道（持ち越す・シールド・電荷）をターン終了の前に選び、「戻る」でターンを続けられます。シールドのカード選びからも戻れます。`,
        `図鑑：各分野の常設カードは「常設」のページに、分野ごとにまとめました。アプリのアイコンは、前の絵（原子の絵）に戻しました。新しいアイコンが出ているときは、少し時間をおいて開き直してください（iPadはホーム画面から消して追加し直すと戻ります）。`,
      ],
    },
    {
      id: `2026-12-03-strategy`,
      date: `2026-12-03`,
      title: `分野ごとの「勝ち筋」の研究を始めました`,
      items: [
        `コンピューターどうしにたくさん対戦させて、分野ごとに、いちばん勝てる最初のデッキ・作戦（何を大事にするか）・よく勝つカードと買う時期を調べ続けます。`,
        `見つかった戦い方は、相手のコンピューターのデッキと作戦、デッキ作りの「おすすめにする」に使います。`,
        `結果は「遊び方」の最後のページ「分野ごとの勝ち筋」で見られます（研究が進むと自動で新しくなります）。`,
        `コンピューターの学習も、いろいろな最初のデッキで対戦しながら進めるようにしました。`,
      ],
    },
    {
      id: `2026-12-03-54648365`,
      date: `2026-12-03`,
      title: `量子のCPUの強さを、10段階に分けました`,
      items: [
        `量子の対戦で、はっきり強さのちがう10段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-52945137`,
      date: `2026-12-03`,
      title: `相対論・宇宙のCPUの強さを、8段階に分けました`,
      items: [
        `相対論・宇宙の対戦で、はっきり強さのちがう8段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-52146648`,
      date: `2026-12-03`,
      title: `原子のCPUの強さを、7段階に分けました`,
      items: [
        `原子の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-51444409`,
      date: `2026-12-03`,
      title: `波のCPUの強さを、7段階に分けました`,
      items: [
        `波の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-49700944`,
      date: `2026-12-03`,
      title: `磁気のCPUの強さを、9段階に分けました`,
      items: [
        `磁気の対戦で、はっきり強さのちがう9段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-47694226`,
      date: `2026-12-03`,
      title: `電気のCPUの強さを、9段階に分けました`,
      items: [
        `電気の対戦で、はっきり強さのちがう9段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-46619889`,
      date: `2026-12-03`,
      title: `熱のCPUの強さを、6段階に分けました`,
      items: [
        `熱の対戦で、はっきり強さのちがう6段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-45642052`,
      date: `2026-12-03`,
      title: `力学のCPUの強さを、7段階に分けました`,
      items: [
        `力学の対戦で、はっきり強さのちがう7段階にしました（1つ下の段階に60%以上勝つ）。`,
        `これからも学習を続け、強くなったら上の段階を足します。`,
      ],
    },
    {
      id: `2026-12-03-rules`,
      date: `2026-12-03`,
      title: `ルールの大きな見直し：最初のデッキを自分で作る・常設カード・研究テーマ`,
      items: [
        `最初のデッキを自分で作ります（10枚）。設定の「デッキ」で、分野ごとに名前をつけていくつでも保存できます。はじめて遊ぶ分野では、対戦の前に作ります。`,
        `デッキに入れられるのは、電池（6枚まで）・観察（1枚まで）・ノート（2枚まで）・共同研究（2枚まで）と、その分野の常設カード（各4枚まで）です。`,
        `分野ごとに、弱めの「常設カード」を新しく作りました。いつでも常設の山で買えます（研究には使えません）。`,
        `観察：手札を1枚捨てて、山札から好きなカードを1枚手札に加える（3J。常設の山で買えるのは1人2枚まで）。共同研究：1枚引き、そのターンの研究が1J安くなる（2J）。ノート：手札1枚を廃棄して2枚引く。`,
        `研究テーマはいつも3つ。易しいものから難しいものまでそろい、4周目から作れます（それより前は「試作」の発見）。材料は人数分、値引きなし。同じテーマの大発見は1人1回まで。`,
        `研究市場は5枚。値段と種類がばらけて並びます。闇市の値段は1.5倍（最低+2J）になりました。`,
        `法則ははじめから場にあり、3周ごとに入れかわります。2Jの「削る」は、エントロピー以外のいらないカードだけになりました。`,
        `原子：【崩壊】の効果はなくなり、半減期の粒子が崩壊すると持ち主に+1点です。`,
        `相手のコンピューターは、その分野の研究者になりました（選べなくなりました）。見た目のごほうびはなくなりました。`,
        `手札のカードを長押し（またはタップ）して「📌次のターンに残す」を付けた1枚だけが、次のターンに残ります（ターンの終わりに聞かなくなりました）。`,
        `対戦のはじめに「特別ルール」を大きく知らせます。オンラインの持ち時間が少なくなると、画面のふちが赤く光ります。`,
      ],
    },
    {
      id: `2026-12-03-cpu2`,
      date: `2026-12-03`,
      title: `CPUに新しいレベル「Lv.2」が加わりました`,
      items: [
        `学習で強くなったCPUです。それまでいちばん上だったLv.1に、180試合で87.2%勝ちました。`,
        `3周先まで、4通りの先読みをして、1回の判断に最大1秒考えます。`,
        `練習の相手を選ぶところで、Lv.2を選べます。`,
      ],
    },
    {
      id: `2026-12-02-reform`,
      date: `2026-12-02`,
      title: `大改革：8つの分野・96の大発見`,
      items: [
        `分野が8つになりました（電磁気が電気と磁気に分かれました）。分野ごとにテーマと特別ルールがあり、はじめて選んだ分野ではその分野のチュートリアルが始まります。`,
        `研究は同じ分野・同じ種類の2枚だけ。研究テーマなら★大発見（各分野12種・全96種）、それ以外は◆発見（材料2枚の効果を両方もつ）が生まれます。研究テーマの棚には材料が2枚ずつ並びます。`,
        `練習の相手は、その分野の研究者のコンピューターです。新しいルールに合わせてLv.1から鍛え直しています。新しいレベルができたら、このお知らせで知らせます。`,
        `図鑑・実績も新しくなりました。くわしくはホームの「大改革の説明」で。`,
        `新しいルールに合わせて、図鑑の記録と途中の対戦は消えています。オンライン対戦は、新しい版どうしでだけ遊べます。`,
      ],
    },
    {
      id: `2026-12-02h`,
      date: `2026-12-02`,
      title: `手札を1枚、次のターンに残せるようになりました`,
      items: [
        `ターン終了のとき、手札を1枚だけ次のターンに残せます。残したいカードをタップするか、「残さない」を選びます。`,
        `1枚残したときは、次のターンは4枚引いて、手札を5枚にします。エントロピーは残せません。`,
        `「次のターンにこのカードを使う」という計画が立てられます。チュートリアルと詰めパズルは、これまでどおりです。`,
      ],
    },
    {
      id: `2026-12-02g`,
      date: `2026-12-02`,
      title: `「手番」を「ターン」に`,
      items: [
        `カードの文・説明・ボタンなど、すべての「手番」を「ターン」に変えました（例：ターン終了、1ターンに1回、ターンの終わり）。`,
        `オンライン対戦の知らせも「あなたのターン！」になりました。先手・後手を決める画面は「順番の希望」です。`,
      ],
    },
    {
      id: `2026-12-02f`,
      date: `2026-12-02`,
      title: `大発見は1つの分野だけで作るものに（7分野×14種＝98種）`,
      items: [
        `分野をまたぐ大発見をなくし、すべての大発見を、同じ分野の2枚で作るものにしました。どの分野も14種ずつです。`,
        `分野をまたいでいた14種は、同じ分野の2枚で作れるように組み合わせを変えました（名前・効果・絵はそのまま。作り方は変わりました）。`,
        `4種（原子力発電・加速器による核融合・電気自動車・重水炉）はなくし、新しく「潮の満ち引き」（力学）と「ホログラフィー」（波）を加えました。`,
        `なくした大発見を図鑑に持っていた人も、図鑑の数（○／98）と実績は、今ある98種で数えます。`,
        `不確定性原理：攻撃のたびに、法則のカードと一緒にコインの演出が出るようにしました（前は外れたときしか出ず、表示もまちがっていました）。`,
      ],
    },
    {
      id: `2026-12-02e`,
      date: `2026-12-02`,
      title: `法則の点検・あなたのターンの演出・予約の選び方`,
      items: [
        `スネルの法則（研究のコスト−1）が出ているとき、1Jでは研究ボタンが使えず、CPUも研究しなかった不具合を直しました。研究の画面にも、本当のコストが出ます。`,
        `42枚の法則を1枚ずつ場面を作って確かめ、すべて効いていることを確認しました。`,
        `作用反作用の法則：返るダメージを、カードの文どおり「攻撃と同じだけ」にしました（前は、攻撃された粒子の力の分が返っていました）。`,
        `法則で攻撃が強くなっている粒子には「⚔+1」の印が出ます。対戦の記録にも「法則○○で+1」と残ります。不確定性原理のコイン、ダークエネルギー、熱力学第2法則、放射性崩壊の法則も、記録に出るようにしました。`,
        `用語の「コイン」の説明を、本当のルール（2回投げて、どちらかが表なら表。表になる確率は3/4）に直しました。`,
        `オンライン対戦で自分のターンが来たとき、画面いっぱいに「あなたのターン！」と出て、音と振動で知らせます。ほかのタブを見ているときは、タブの題名が点滅し、もどったときにもう一度知らせます。`,
        `ワームホールなどで予約を今すぐ起こすとき、それぞれの予約がどんな効果か（+3J、カードを3枚引く など）が分かるようにしました。`,
      ],
    },
    {
      id: `2026-12-02d`,
      date: `2026-12-02`,
      title: `研究テーマが対戦の途中で増えるようになりました`,
      items: [
        `だれかが研究テーマの大発見を最初に作るたびに、新しいテーマが1つ加わります。2人対戦なら2つまで（3→5つ）、3〜4人対戦なら1つまで増えます。`,
        `作られたテーマも残るので、ほかの人もあとから作れます（買った材料がむだになりません）。`,
        `新しいテーマは、その対戦の市場に出てくるカードで作れる大発見から選ばれ、材料はテーマの棚にも並びます。`,
        `テーマが増えると、大きな演出でお知らせします。チュートリアル・詰めパズル・物理学の旅は、これまでどおりです。`,
      ],
    },
    {
      id: `2026-12-02c`,
      date: `2026-12-02`,
      title: `オンライン対戦でも先取戦`,
      items: [
        `部屋を作るときに「対戦の形式」で1回勝負・2勝・3勝・4勝先取を選べます（3〜4人なら全3・5・7戦の順位点の合計）。`,
        `対戦が終わると、下位だった人が次の分野を選び、全員が順番の希望を出して、ルーレット台で順番を決めてから次の対戦が始まります。CPUが下位なら、CPUが選びます。`,
        `途中で抜けても、同じ合言葉で入り直せば続きから遊べます。`,
      ],
    },
    {
      id: `2026-12-02b`,
      date: `2026-12-02`,
      title: `先取戦（一人で練習）・ルーレット台`,
      items: [
        `一人で練習に「対戦の形式」を足しました。2人なら2勝・3勝・4勝先取（4勝先取は最大7戦＝7分野すべて）。3〜4人なら全3・5・7戦を戦い、順位点（4人：3・2・1・0点）の合計で優勝を決めます。`,
        `同じ分野は1回だけ。1戦目の分野はルーレット台で決まり、2戦目からは前の対戦で下位だった人が、まだ使っていない分野から選びます。得意な分野で取り返そう！`,
        `「第◯戦」のタイトル、マッチポイントの帯、対戦ごとの星取表、優勝のトロフィーの演出つきです。`,
        `ターンのルーレットも、本物のルーレット台が回るようにしました。`,
      ],
    },
    {
      id: `2026-12-02a`,
      date: `2026-12-02`,
      title: `順番の希望とルーレット・派手な演出`,
      items: [
        `対戦の前に「何番目にターンをしたいか（どこでもいい）」を選べるようになりました。同じ番を希望した人がいたらルーレットで決めます。コンピューターも希望を出します。オンライン対戦でも使えます（15秒で自動的に「どこでもいい」）。`,
        `対戦の始まりに、名前の帯が入ってくる「VS」の演出を足しました。`,
        `攻撃が当たると衝撃の輪と画面のゆれ、大きなダメージの数字。破壊すると「破壊！」のはんこ。`,
        `大発見で画面が光り、光の輪が広がります。研究の成功で火花。勝つと花火が上がり、点数が数え上がります。`,
        `設定の「動きを減らす」をオンにすると、これらの演出は出ません。`,
      ],
    },
    {
      id: `2026-12-01al`,
      date: `2026-12-01`,
      title: `全カードの効果を点検し、動いていなかった効果を直しました`,
      items: [
        `重ね合わせ：自分自身を「最後に使ったカード」にしてしまい、一度も効果が起きていなかったのを直しました。`,
        `量子センサー・SQUIDなど「未確定の粒子があれば」：ターンのはじめに先に確定させていたため発動しなかったのを直しました（【毎ターン】の効果のあとで確定します）。`,
        `光速に近い宇宙船：予約が早まって0になったら、その場で起きるようにしました。`,
        `気体分子・赤色巨星「破壊されたとき+J」：相手のターンに壊されたときも、次の自分のターンにJがもらえるようにしました。`,
        `光電効果は「電子があれば」、ソーラーセイルは「恒星があれば」に変えました（光子は波の分野のカードで、原子・相対論の対戦には出てこないため）。`,
      ],
    },
    {
      id: `2026-12-01ak`,
      date: `2026-12-01`,
      title: `冷蔵庫の効果を直しました`,
      items: [
        `冷蔵庫はターンのはじめに動いていたため、Jがなくて半分以上のターンで発動していませんでした。`,
        `【ターンの終わり】に動くように変え、手札のエントロピーも移せるようにしました（1Jを払って2枚まで）。発動しなかったときは、理由を記録に出します。`,
      ],
    },
    {
      id: `2026-12-01aj`,
      date: `2026-12-01`,
      title: `新しいJの使い道：削る・シールド`,
      items: [
        `削る（2J）：手札のカードをタップして「削る」を押すと、そのカードをデッキから取り除けます（1ターンに1回）。電池や観察を減らして、デッキを強くできます。`,
        `シールド：ターンの終わりに、余ったJで自分の実験台のカード1枚（粒子か装置）の耐久を上げられます（1Jにつき+1、最大+2、相手のターンのあいだだけ）。シールドを張るとJは持ち越せません。持ち越すか守るか、どちらかを選びます。`,
        `シミュレーションでは、接戦が増え、4人対戦では大差の試合が約半分になりました。`,
      ],
    },
    {
      id: `2026-12-01ai`,
      date: `2026-12-01`,
      title: `値段の見直しと、強いコンピューターの研究`,
      items: [
        `「3周目にその値段で買ったら得か損か」で見直し、電磁石7→9J、プラズマ5→6J、粒子加速器6→5J、テスラコイル7→3Jにしました。粒子加速器・テスラコイル・量子コンピューターは、前に下げた耐久を元にもどしました。`,
        `先読みする強いコンピューターが、研究の価値を正しく見積もるようになりました（同じレベルに約57%勝つように）。`,
      ],
    },
    {
      id: `2026-12-01ah`,
      date: `2026-12-01`,
      title: `分野ごとのバランスを調整・コンピューターが大発見を狙うように`,
      items: [
        `2人対戦で後手がもらうJを、分野ごとに決めなおしました（力学1・熱3・電磁気3・波1・原子3・相対論2・量子3）。どの分野でも、先手の勝率が約50%になりました。`,
        `コンピューターが「大発見を作ると、このあとの論文の点が増える」ことを考えるようになり、強くなりました。大発見が1回も出ない対戦は、どの分野でも5%以下になりました。`,
      ],
    },
    {
      id: `2026-12-01ag`,
      date: `2026-12-01`,
      title: `最初のデッキは「電池6・観察3・テーマの材料1」に`,
      items: [
        `分野ごとの「最初の1枚」（ボール・気体分子など）のかわりに、研究テーマの材料（値段3以下）が1枚入るようになりました。全員同じカードです。`,
        `どの対戦でも必ず配られます（全員同じ・値段3以下）。`,
      ],
    },
    {
      id: `2026-12-01af`,
      date: `2026-12-01`,
      title: `論文と大発見のルールを変えました`,
      items: [
        `論文の点：書いてある点が1減るかわりに、自分が作った大発見1つにつき+1点。研究を進めてから論文を書くと得になります。`,
        `出版ラッシュ：同じ対戦で論文が1枚買われるたびに、次の論文が1J高くなります。`,
        `研究テーマの材料：3つのテーマのうち1つは、材料の1枚が値段3以下のカードになり、その1枚が全員の最初のデッキに入ります（全員同じカードなので公平です）。`,
        `シミュレーションでは、点のうち論文の割合が約30〜37%から約20%に下がり、研究・大発見の割合が約18%から約23〜25%に上がりました。`,
      ],
    },
    {
      id: `2026-12-01ae`,
      date: `2026-12-01`,
      title: `装置のカード28枚と、15枚の値段を調整しました`,
      items: [
        `装置のカードを1枚ずつ測り、強すぎるもの（宇宙ステーション・宇宙探査機・トランジスタ・テスラコイルなど）は耐久や生むエネルギーを下げ、弱すぎるもの（マクスウェルの悪魔・ヒートポンプ・放熱板・量子センサーなど）は耐久や引く枚数を上げました。`,
        `値段は「3周目にその値段で買ったら得か損か」をシミュレーションで測り、見合っていない15枚を直しました（例：超伝導の電線7→5、トランジスタ6→5、もつれた光子対4→6、シュレーディンガーの猫3→4）。`,
      ],
    },
    {
      id: `2026-12-01ad`,
      date: `2026-12-01`,
      title: `スマホでも画面に収まるように・予約の効果を選べるように`,
      items: [
        `ホームと対戦の画面が画面に収まらないときは、全体を少し縮めて、スクロールなしで収めるようにしました（小さいスマホや、文字の大きさ「大きい」でも収まります）。`,
        `予約した効果を「今すぐ起こす」効果は、予約が2つ以上あるとき、どれを起こすか選べるようになりました。`,
        `物理学の旅の「発見の実験」の画面の「物理学の旅へ」ボタンが、古い画面に戻ってしまうのを直しました。`,
      ],
    },
    {
      id: `2026-12-01ac`,
      date: `2026-12-01`,
      title: `コンピューターの細かい判断が賢くなりました`,
      items: [
        `効果の対象・攻撃の相手・捨てるカードの選び方を、レベルごとに変えました。下のレベルはときどき見落とし、上のレベルは「選んだあとの盤面」を比べてよい手を選びます。いちばん上のレベルは、頭の中で何手か先まで試して選びます。`,
        `シミュレーションでは、同じレベルどうしで、新しい選び方が今までの選び方に約56〜57%勝ちました。`,
      ],
    },
    {
      id: `2026-12-01ab`,
      date: `2026-12-01`,
      title: `効果で自分のカードを選べるように`,
      items: [
        `自分のカードを使う効果は、候補が2体以上あるとき、どれにするかを選べるようになりました（前は自動で決まっていました）。`,
        `対象：力を使ってダメージを与える効果、力の分だけJを得る効果、E=mc²・超新星爆発（エネルギーに変える粒子）、崩壊を止める効果、もう一度はたらかせる効果、変化させる効果、自分の粒子の観測、手札にもどす効果。`,
        `相手のカードを選ぶ効果（ダメージ・破壊・弱める・観測など）は、もともとすべて選べることを確かめました。`,
      ],
    },
    {
      id: `2026-12-01aa`,
      date: `2026-12-01`,
      title: `5枚の効果を作り直し・25枚の値段を調整`,
      items: [
        `ロケット：【速攻】をなくし【燃料2】に（出した次のターンのはじめに燃料が切れて捨て札へ）。力2から【加速】で強くなる。`,
        `対生成：4J払って、一時的な電子と陽電子を手札に加える（この2枚は使うと消える）。`,
        `電気抵抗：相手の装置に1ダメージ＋相手にエントロピー1（ジュール熱）。`,
        `E=mc²：粒子の力と耐久の合計の「2倍」のJを得る。`,
        `直列回路：効果は同じですが、コンピューターが電池より先に使うように直しました。`,
        `値段：シミュレーションで「強いのに安い」「ほとんど買われない」が両方の測り方で一致した25枚の値段を1ずつ直しました（例：振り子5→6、双子のパラドックス4→5、望遠鏡6→5、赤方偏移2→1）。`,
      ],
    },
    {
      id: `2026-12-01z`,
      date: `2026-12-01`,
      title: `カードの強さを調整しました（29枚）`,
      items: [
        `1枚ずつ「そのカードを持った人がどれだけ勝ちやすくなるか」をシミュレーションで測り、強すぎるカードと弱すぎるカードの力・耐久・効果の数字を直しました。`,
        `弱くしたもの：鉄球・地震波・熱気球・超音波・ガンマ線（力）、人工衛星・隕石・ロケット・マグマ・カルノー機関・量子コンピューターなど（耐久）、衝突実験装置・原子炉・超伝導の電線・エコー・ギターの弦・核融合炉（効果）。`,
        `強くしたもの：ビッグバン（+4J）、観測（2枚引く）、ソーラーセイル（+3J）、量子テレポーテーション（2枚引く）、避雷針・光時計（耐久）。`,
      ],
    },
    {
      id: `2026-12-01y`,
      date: `2026-12-01`,
      title: `研究テーマは3つともその分野のカードで`,
      items: [
        `研究テーマは、3つともその対戦の分野のカードだけで作れる大発見になりました（前は1つ、ほかの分野の材料を使うものがありました）。`,
        `テーマの材料は、必ず市場の山に入ります。`,
      ],
    },
    {
      id: `2026-12-01x`,
      date: `2026-12-01`,
      title: `研究者ごとに戦い方がちがうようになりました`,
      items: [
        `主な7人の研究者に、それぞれの作戦をつけました。ニュートン「力で押す」、ボルツマン「エントロピー戦術」、ファラデー「装置で稼ぐ」、ヤング「波の連鎖」、キュリー「放射線で攻める」、アインシュタイン「研究と大発見」、シュレーディンガー「重ね合わせ」。`,
        `作戦の強さはシミュレーションで調整し、どの研究者も同じLvなら同じくらいの強さになるようにしました。図鑑の「研究者」で作戦を見られます。`,
        `CPUのレベルを、はっきり差のある7段階にまとめ直しました（1つ下のレベルに60%以上勝つ段階だけを残しました）。`,
      ],
    },
    {
      id: `2026-12-01w`,
      date: `2026-12-01`,
      title: `物理学の旅 第8章「未来へ」ができました`,
      items: [
        `第7章をクリアすると開く、最後の章です。レーザー、クォーク、ダークマター、加速する宇宙、ヒッグス粒子、重力波、ブラックホールの撮影、量子コンピューター、そして「まだ解けていないなぞ」をたどります。`,
        `最後は、これまでの章の主役7人との連戦。最終決戦は、ニュートン・アインシュタイン・シュレーディンガーを相手にした4人の勝負です。`,
        `クリアすると、案内役のノートが研究仲間になります。`,
      ],
    },
    {
      id: `2026-12-01v`,
      date: `2026-12-01`,
      title: `物理学の旅 第7章「確率の世界」を作り直しました`,
      items: [
        `第7章（量子）を、会話つきの20ステージにしました。プランク、ボーア、シュテルン、コンプトン、ド・ブロイ、ハイゼンベルク、パウリ、アインシュタインとボーアの論争、ガモフ、ディラック、江崎玲於奈、ジョセフソン、アスペ、外村彰が登場します。最後はシュレーディンガーとの対決です。`,
        `これで第1〜7章がすべて新しい形になりました。第8章「未来へ」は準備中です。`,
      ],
    },
    {
      id: `2026-12-01u`,
      date: `2026-12-01`,
      title: `物理学の旅 第6章「時間と空間の革命」を作り直しました`,
      items: [
        `第6章（相対論・宇宙）を、会話つきの20ステージにしました。ローレンツ、ミンコフスキー、シュヴァルツシルト、エディントン、宇宙の大きさの大論争、ハッブル、チャンドラセカール、ホイルとガモフの論争、ペンジアス、ジョスリン・ベル、ホーキングが登場します。最後はアインシュタインとの対決です。`,
      ],
    },
    {
      id: `2026-12-01t`,
      date: `2026-12-01`,
      title: `物理学の旅 第5章「原子の中へ」を作り直しました`,
      items: [
        `第5章（原子）を、会話つきの20ステージにしました。レントゲン、ベクレル、キュリー夫妻、J.J.トムソン、ラザフォード、ウィルソン、ボーアとパウリの論争、ユーリー、チャドウィック、アンダーソン、湯川秀樹、マイトナー、フェルミが登場します。最後はキュリーとの対決です。`,
      ],
    },
    {
      id: `2026-12-01s`,
      date: `2026-12-01`,
      title: `物理学の旅 第4章「光は波か粒か」を作り直しました`,
      items: [
        `第4章（波）を、会話つきの20ステージにしました。ニュートンとホイヘンスの論争、レーマー、クラドニ、ヤング、フレネルとポアソン、フラウンホーファー、ドップラー、フィゾーとフーコー、レイリー、マイケルソンが登場します。最後はヤングとの対決です。`,
      ],
    },
    {
      id: `2026-12-01r`,
      date: `2026-12-01`,
      title: `物理学の旅 第3章「見えない力の場」を作り直しました`,
      items: [
        `第3章（電磁気）を、会話つきの20ステージにしました。ギルバート、フランクリン、クーロン、ガルヴァーニとボルタ、エルステッド、アンペール、オーム、ファラデー、ヘンリー、ケルビン、マクスウェル、ヘルツ、エジソンとテスラが登場します。`,
        `考える問題・論争・発見の実験・再現実験・対戦があり、最後はファラデーとの対決です。`,
      ],
    },
    {
      id: `2026-12-01q`,
      date: `2026-12-01`,
      title: `基礎粒子を分野のカードに`,
      items: [
        `電子・陽子・中性子は「原子」、光子は「波」の分野のカードになりました。その分野の対戦で、市場に並びます（常設の山の基礎粒子はなくなりました）。`,
        `これに合わせて、大発見を見直しました。8種は同じ分野のカードで作れる組み合わせに変わり、3種（太陽電池・ファラデー効果・ビッグバン元素合成）は、新しい大発見「太陽熱発電」「誘導加熱（IH）」「宇宙の晴れ上がり」に入れかわりました。大発見は全部で100種のままです。`,
        `図鑑の記録は、新しい組み合わせに合わせて自動で直します（なくなった3種の記録は消えます）。`,
      ],
    },
    {
      id: `2026-12-01p`,
      date: `2026-12-01`,
      title: `大差がつきにくくなりました（破壊の点・追い上げ）`,
      items: [
        `相手のカードを壊して入る点は、1ターンに1点までになりました（2体以上壊しても+1点）。`,
        `トップと5点以上離れている人は、ターンのはじめに+1Jもらえます。`,
        `シミュレーションでは、10点以上の大差で終わる試合が、2人対戦で約50%→約32%、4人対戦で約16%→約4%に減りました。`,
      ],
    },
    {
      id: `2026-12-01o`,
      date: `2026-12-01`,
      title: `力を上げるカードの対象を選べるように`,
      items: [
        `自分の粒子の力を上げる効果（てこ・モーターなど）は、粒子が2体以上いるとき、どれに使うかを選べるようになりました（前はいちばん力の強い粒子に自動で決まっていました）。`,
      ],
    },
    {
      id: `2026-12-01n`,
      date: `2026-12-01`,
      title: `持ち越すJは「半分を切り上げ」に`,
      items: [
        `使わずに余ったJは、半分を次のターンに持ち越します。端数は切り上げになりました（たとえば5J余ったら3J。前は切り捨てで2J）。`,
      ],
    },
    {
      id: `2026-12-01m`,
      date: `2026-12-01`,
      title: `基礎粒子だけで作れる研究テーマをなくしました`,
      items: [
        `常設の山（電池などと、陽子・中性子・電子・光子の基礎粒子）と最初のデッキだけで作れる大発見は、研究テーマに選ばれなくなりました。1周目から作れてしまい、序盤の差がつきすぎていたためです。`,
        `研究テーマは、市場かテーマの棚のカードが少なくとも1枚必要なものだけになります。`,
      ],
    },
    {
      id: `2026-12-01l`,
      date: `2026-12-01`,
      title: `スクロールをさらに減らしました・テーマの材料の告知・アプリにする`,
      items: [
        `スマホのブラウザ（アドレスバーのある状態）でも、ホームが1画面に収まるように、タイトルとカードの間をつめました。`,
        `物理学の旅と詰めパズルは、ステージを番号つきの小さなタイルにしました。実績はグループごと、設定は「表示・音・遊び・その他」、オンライン対戦は「部屋を作る・部屋に入る」のタブに分けました。図鑑ははじめに「共通」を表示します（「すべて」は最後のボタン）。`,
        `研究テーマの材料が棚に並んだとき（4周目）、画面いっぱいで知らせます。「テーマ」のタブには、開くまで NEW の印がつきます。`,
        `ホームの右上の「アプリにする」と、設定の「その他」から、いつでもホーム画面にアイコンを追加できます（Androidやパソコンで、ブラウザが追加の案内を出さないときは、手順を表示します）。`,
      ],
    },
    {
      id: `2026-12-01k`,
      date: `2026-12-01`,
      title: `効果音とBGMを作り直し`,
      items: [
        `電子音っぽさを減らしました。弦をはじいた音・木琴のような音、鈴やコインの金属の響き、紙をめくる音・風を切る音などで作り、部屋の響き（残響）もつけています。`,
        `BGMの旋律も、はじいた弦の音に変えました。`,
      ],
    },
    {
      id: `2026-12-01j`,
      date: `2026-12-01`,
      title: `大発見を14種追加（全100種）`,
      items: [
        `新しいカードを材料にする大発見を14種足しました（全部で100種）。フーコーの振り子、人工重力、デュワー瓶、圧力鍋、電気めっき、回生ブレーキ、超音波検査、共鳴の実験、重水炉、人工核変換、ウラシマ効果、流星の電波観測、シュテルン＝ゲルラッハの実験、江崎ダイオード。`,
        `組み合わせは、物理学の旅や図鑑の「惜しい！」の手がかりを頼りに探してみてください。`,
      ],
    },
    {
      id: `2026-12-01i`,
      date: `2026-12-01`,
      title: `スクロールなしの画面・本当の値段の表示`,
      items: [
        `どの端末でも、なるべくスクロールしないで遊べるようにしました。ホームは1画面に収め、「一人で練習」の設定（人数・強さ・相手・分野）は、ボタンを押すと下から出るパネルにまとめました。`,
        `対戦の画面は、小さいスマホや横向きでも、カードの大きさを自動で合わせて画面に収まります。`,
        `図鑑などの一覧は、見出しと「もどる」を固定して、中身だけがスクロールします。`,
        `カードを買うときは、実際に払う値段を表示します。テーマの棚のように安くなるときは緑で、元の値段に線を引いて出します。`,
      ],
    },
    {
      id: `2026-12-01h`,
      date: `2026-12-01`,
      title: `物理学の旅 第2章・図鑑の更新・電池と観察`,
      items: [
        `物理学の旅の第2章「熱とは何か」を、会話つきの20ステージに作りなおしました。ボイル、ブラック、ワット、カルノー、ジュール、クラウジウス、マクスウェル、そしてボルツマンとの対決。`,
        `電池と観察（最初のデッキの基本カード）は、研究に使えなくなりました。毎ターンこれを研究するだけで強くなりすぎていたためです（シミュレーションで勝率61〜66%）。`,
        `それに合わせて、詰めパズル140問を作りなおしました。`,
        `図鑑：今回増えたカードにNEWの印をつけ、分野ごとに法則をまとめました。「研究者」のタブで、旅に出てくる研究者の似顔絵・業績・特技が見られます。`,
        `ホームと設定の画面のいちばん下に、版（いつの版か）を出すようにしました。`,
        `ホームのカードを、7分野から1枚ずつの7枚にしました。`,
      ],
    },
    {
      id: `2026-12-01g`,
      date: `2026-12-01`,
      title: `時代の法則・新しい法則とカード`,
      items: [
        `法則はカードで買うのではなく、「時代の法則」になりました。4周目・7周目・10周目…と3周ごとに、その分野の法則からランダムに1つが全員に効きます（前の法則と入れかわる）。`,
        `次に来る法則は、いつも画面の上に「⏳ 次の法則」として予告します。変わるときは大きく知らせます。`,
        `法則を各分野6つに増やしました（22枚追加：エネルギー保存の法則、フックの法則、熱力学第3法則、オームの法則、スネルの法則、ボーアの量子条件、等価原理 など）。`,
        `法則が研究市場から抜けた分、新しいカードを各分野3枚（21枚）足しました：鉄球、魔法瓶、ヒートポンプ、コイルガン、蓄電池、共鳴箱、エコー、中性子線源、宇宙ステーション、タイムカプセル、量子トンネル、スピン など。`,
        `後手がもらうJを、力学+3・相対論・宇宙+1に合わせ直しました。`,
      ],
    },
    {
      id: `2026-12-01f`,
      date: `2026-12-01`,
      title: `演出を大きく・CPUに Lv.11`,
      items: [
        `コインを投げる演出を大きくしました。画面を暗くして、大きなコインが回りながら落ちてきます。結果と、何のカードのコインかも大きく出します。`,
        `効果の「発動！」「不発」「打ち消し！」も、カードの絵に大きなはんこを押して見せるようにしました。演出は1つずつ順番に出て、タップで次へ進めます。`,
        `CPUの学習で、Lv.10に勝ち越す強さになったCPUを Lv.11 として追加しました。`,
        `強さの名前は、Lvが増えるたびに付けなおします（いちばん上がいつも「伝説の物理学者」）。`,
      ],
    },
    {
      id: `2026-12-01e`,
      date: `2026-12-01`,
      title: `選ぶ場面の案内を大きく・分かりやすく`,
      items: [
        `カードの効果で何かを選ぶとき（捨てる・廃棄する・攻撃する・ダメージを与える相手など）、どのカードの効果か（カードの絵と効果の文）と、何を選べばいいかを、大きな案内で出すようにしました。`,
        `ターンを終えるときの「攻撃できるカードがあります」は、攻撃できる相手がいるときだけ出すようにしました。`,
        `研究でカードを選ぶとき、カードを長押しすると効果が見られます（ふつうにタップすると選びます）。`,
        `効果の吹き出しと、発動・不発の知らせを、前の2倍くらい長く出すようにしました（タップで消せます）。`,
        `コンデンサーと熱力学第1法則は、余ったJを上限なしですべて持ち越せるようにしました。`,
      ],
    },
    {
      id: `2026-12-01d`,
      date: `2026-12-01`,
      title: `コインを投げる演出`,
      items: [
        `コインを投げる効果で、コインが回って表か裏が出る演出を入れました。2回投げるときは、2枚目も続けて見せます（2回のうちどちらかが表なら表）。`,
        `対戦の記録にも「コイン：裏→表（2回目で表）」のように残ります。`,
      ],
    },
    {
      id: `2026-12-01c`,
      date: `2026-12-01`,
      title: `効果の発動・不発が分かるように`,
      items: [
        `条件つきの効果（「実験台に○○があれば」、コイン、共鳴の回数、論文の追加点など）が、発動したら緑、しなかったら灰色で、理由といっしょに画面の上に出るようになりました。対戦の記録にも残ります。`,
        `相手に打ち消されたときは、赤で知らせます。`,
        `このお知らせを追加しました。ホームの「📢 お知らせ」から、いつでも読めます。`,
        `物理学の旅の対戦中、画面の上に「目標・条件・★の目標」と、今達成できているかを表示します。タップすると詳しく見られます。`,
      ],
    },
    {
      id: `2026-12-01b`,
      date: `2026-12-01`,
      title: `物理学の旅 第2版・第1章「巨人の肩の上で」`,
      items: [
        `見習い研究者のあなたと、研究ノートに住む案内役「ノート」の旅になりました。似顔絵と吹き出しの会話で物語が進みます（とばせます）。`,
        `第1章は20ステージ：ガリレオ、ケプラー、ホイヘンス、フック、ハレー、そしてニュートンとの対決。`,
        `新しいステージ：❓考える問題、🧪再現実験（決まった盤面で歴史の実験を再現）、🗣️論争（歴史上の論争を特別ルールの対戦で）。`,
        `旅の対戦では研究テーマを使いません。どの大発見も+2点で、見つけると研究ノートに残ります。`,
        `対戦の前に、研究ノートの大発見を1枚デッキに持ちこめます。章をクリアした研究者は研究仲間になり、特技を1回使えます。`,
        `研究者は得意のカードを1枚持って始めます（旅の中だけ）。第2〜7章は、順に書きなおしていきます。`,
      ],
    },
    {
      id: `2026-12-01a`,
      date: `2026-12-01`,
      title: `ルールの見直しとカードの調整`,
      items: [
        `ふつうの対戦（練習・オンライン）で大発見になるのは研究テーマだけになりました。作り方を覚えているだけで有利にならないようにするためです。大発見を探す楽しみは「物理学の旅」で。`,
        `研究テーマは早い者勝ちをやめ、だれでも1回ずつ作れます。テーマの研究は1J（ふつうは2J）。`,
        `3人・4人の対戦では、攻撃できるのは両隣の人だけになりました。`,
        `使わずに余ったJの半分を、次のターンに持ち越せます（コンデンサー・熱力学第1法則は目減りなし）。`,
        `シミュレーションで、41枚のカードの値段を調整しました。後手がもらうJも分野ごとに合わせ直しました。`,
        `「次にすることの案内」は、はじめは出さない設定にしました（設定で出せます）。`,
      ],
    },
    {
      id: `2026-11-30d`,
      date: `2026-11-30`,
      title: `研究者キャラ・詰めパズル・実績・物理学の旅`,
      items: [
        `研究者キャラ7人（ニュートン、ボルツマン、ファラデー、ヤング、キュリー、アインシュタイン、シュレーディンガー）。似顔絵と、それぞれの戦い方があります。`,
        `コンピューターの強さを Lv.1〜10 から選べます。`,
        `🧩詰めパズル140問（7分野×20問）。必ず解けることをプログラムで確かめています。`,
        `🏅実績と称号（32個）。図鑑を全部埋めると、カードの縁を金色にできます。`,
        `オンライン：ターンの制限時間（なし・60秒・120秒）、読み込み直したときの「対戦にもどる」、コンピューターを入れた対戦。`,
      ],
    },
    {
      id: `2026-11-30c`,
      date: `2026-11-30`,
      title: `遊びやすさ・演出・音`,
      items: [
        `結果の画面を作り直しました（点の内訳のグラフ、この対戦の大発見）。`,
        `ほかの人の大発見はスポットライトで、自分の大発見は「図鑑に登録！」の判子で見せます。`,
        `コンピューターのターンは、盤面の上の細い帯に出すようにしました。`,
        `BGMと効果音をつけました（音量は設定で別々に変えられます）。`,
        `PCではカードにマウスを乗せると大きく見えます。文字の大きさを選べます。記録の書き出し・読み込みで別の端末に移せます。`,
        `チュートリアルを19段階にして、攻撃と研究を実際にやってみるようにしました。図鑑に全部のカードを載せました。`,
        `物理の説明を見直して、19か所を直しました。`,
      ],
    },
    {
      id: `2026-11-30b`,
      date: `2026-11-30`,
      title: `7分野・1分野対戦`,
      items: [
        `分野が7つになりました：力学・熱・電磁気・波・原子・相対論・宇宙・量子。対戦の前に分野を選べます（おまかせ・ミックスも）。`,
        `カードは232種類、大発見は86種類。新しいカードと大発見にも絵をつけました。`,
        `新しい言葉：【予約】（何ターンか後に起きる）、【未確定】（量子：2つの状態のどちらかに確定する）。【半減期】は決まったターンに崩壊するようになりました。`,
        `研究テーマ（対戦の最初に発表される大発見）と、「惜しい！」の手がかりを入れました。`,
      ],
    },
    {
      id: `2026-11-30a`,
      date: `2026-11-30以前`,
      title: `これまでの主な変更`,
      items: [
        `見た目を3種類（重厚な実験室・ポップ・SF研究所）から選べるようにしました。アイコンとカードの絵を描き直しました。`,
        `大発見のイラスト、表示の崩れの修正、スマホの横画面への対応。`,
        `カードの組み合わせ（相互作用）が起きやすくなるよう、カードとコンピューターの考え方を見直しました。`,
        `アプリとしてホーム画面に追加できるようにしました（PWA）。図鑑、遊び方、オンライン対戦を作りました。`,
      ],
    },
  ],
  NEWS_SEEN_KEY = LB.labKey(`pl-news-seen`);
// お知らせのラボ（lab-split2【3】【8】）：lab があればそれ（both は両方）。分野のページがあれば、その分野のラボ。
// ページがなければ、題に化学の分野・ケミストリー・ラボの名前があれば化学、物理の分野の名前があれば物理。どちらでもない物（音・画面・市場など）は両方
function newsLab(n) {
  if (n.lab) return n.lab;
  let ps = n.pages ?? (n.page ? [n.page] : []);
  if (ps.length) return ps.every((p) => LB.labOfField(p) === `chem`) ? `chem` : ps.every((p) => LB.labOfField(p) === `physics`) ? `physics` : `both`;
  let t = n.title ?? ``;
  if (/ケミストリー|化学|有機|高分子|無機|電気化学|反応速度論/.test(t)) return `chem`;
  if (/力学|熱|電気|磁気|波動|原子|相対論|量子|流体|物性/.test(t)) return `physics`;
  return `both`;
}
// お知らせの1行ずつのラボ（lab-sugar2【0】）。物理と化学の話が1つのお知らせにあるときは、1行ずつ分けて、そのラボの行だけを出す。
// 決め方：行の頭の分野の名前（「有機：」「【量子論】」など）→ 行の中の、化学の分野の名前・片方のラボにしかないカードの名前・
// 物理学の旅・詰めパズル → どれもなければ、そのお知らせのラボ（題と page から。newsLab）
var NEWS_NAME_LAB = null;
function newsNameLab() {
  if (NEWS_NAME_LAB) return NEWS_NAME_LAB;
  let m = new Map();
  for (let id of [...activeCardIds(), ...DISCOVERY_IDS_ALL()]) {
    let c = getCard(id),
      f = String(c.field ?? ``).split(`+`)[0];
    if (!c.name || c.name.length < 2 || !FIELD_NAMES_ALL[f]) continue;
    let l = LB.labOfField(f);
    m.set(c.name, m.has(c.name) && m.get(c.name) !== l ? `both` : l);
  }
  // 研究者の名前（物理学の旅の話にも出てくる）
  for (let r of RESEARCHERS) for (let n of [r.name, r.full]) n && !m.has(n) && m.set(n, LB.labOfField(r.field));
  return (NEWS_NAME_LAB = [...m].filter(([, l]) => l !== `both`).sort((a, b) => b[0].length - a[0].length));
}
// 名前が、ほかの言葉の一部でないか（「恒星」は「恒星を」ならよい、「恒星系」はだめ）。2文字の名前だけ、前後を見る
var nameAt = (s, n) => {
  if (n.length > 2) return s.includes(n);
  for (let i = s.indexOf(n); i >= 0; i = s.indexOf(n, i + 1)) {
    let a = s[i - 1] ?? ``,
      b = s[i + n.length] ?? ``;
    if (!/[一-龠ァ-ヶー]/.test(a) && !/[一-龠ァ-ヶー]/.test(b)) return !0;
  }
  return !1;
};
//   def：お知らせのラボ。物理か化学に決まっているお知らせは、行の頭に分野の名前がある行だけ分ける（化学のお知らせの「物性と同じように」などは化学のまま）
function newsLineLab(s, def) {
  let h = /^\s*【?(力学|熱|電気|磁気|波動?|原子|相対論・宇宙|相対論|宇宙|量子論|量子|流体|物性|有機|高分子|無機|電気化学|反応速度論|糖質化学)】?\s*[：:]/.exec(s);
  if (h) return LB.labOfField(FIELD_ID_OF_NAME[h[1]] ?? ``) ?? def;
  if (def !== `both`) return def;
  let ch = /有機|高分子|無機|電気化学|反応速度論|糖質化学|ケミストリー・ラボ/.test(s),
    ph = /物理学の旅|詰めパズル|力学|磁気|相対論|量子|流体|物性/.test(s.replace(/電気化学|量子化学/g, ``));
  if (!ch && !ph)
    for (let [n, l] of newsNameLab())
      if (nameAt(s, n)) {
        l === `chem` ? (ch = !0) : (ph = !0);
        if (ch && ph) break;
      }
  return ch && ph ? `both` : ch ? `chem` : ph ? `physics` : def;
}
// 今のラボで見せる行だけにしたお知らせ（行が残らないお知らせは出さない）
function labNewsItem(n) {
  let d = newsLab(n);
  d === `both` && !n.lab && (d = newsLineLab(n.title ?? ``, `both`));
  let
    items = n.items.filter((s) => [`both`, LB.LAB].includes(newsLineLab(s, d)));
  return items.length ? { ...n, items } : null;
}
var FIELD_NAMES_ALL = FIELD_NAMES,
  FIELD_ID_OF_NAME = { ...Object.fromEntries(Object.entries(FIELD_NAMES).map(([k, v]) => [v, k])), 波動: `wave`, 相対論: `rel`, 宇宙: `rel`, 量子論: `qnt` },
  DISCOVERY_IDS_ALL = () => ALL_DISCOVERY_IDS,
  LAB_NEWS = NEWS.map(labNewsItem).filter(Boolean);
function hasUnreadNews() {
  try {
    return localStorage.getItem(NEWS_SEEN_KEY) !== LAB_NEWS[0].id;
  } catch {
    return !1;
  }
}
function markNewsRead() {
  try {
    localStorage.setItem(NEWS_SEEN_KEY, LAB_NEWS[0].id);
  } catch {}
}
var KEYWORD_HELP = {
    毎ターン: `実験台に置いてある間、自分のターンのはじめに毎回起こる。`,
    速攻: `出したそのターンから攻撃できる（ふつうは出した次のターンから）。そのかわり、出したターンには片づけ（捨て札へ）できない。`,
    加速: `自分のターンのはじめに力+1（最大+3まで）。力がはたらき続けて速くなるイメージ。`,
    慣性: `相手の効果で力を下げられない（運動の状態を保つ）。`,
    共鳴: `【共鳴N】：共鳴カウンターがN以上あれば、N個使って、あとの効果も起こる。共鳴カウンターは、自分のターンに波カードを出すと増え（ふつうは+1）、次のターンにも残る（上限10。自分のターンのはじめに1減る）。波の対戦では、1ターンに4つまで（1枚につき力・耐久それぞれ2まで）、カウンター1つで自分のカードの力+1（このターン）か耐久+1（次の相手のターンの終わりまで）にできる。`,
    半減期: `【半減期N】：出してからN回目の自分のターンのはじめに崩壊し、捨て札へ。原子の対戦では、崩壊すると持ち主に+1点（壊されたら、壊した人の点）。`,
    予約: `【予約N】のあとの効果は、すぐには起きず、N回あとの自分のターンのはじめに起きる。`,
    未確定: `量子の粒子は【未確定】で出る。次の自分のターンのはじめ（または「測定」などで）確定する。未確定でも攻撃できるが、攻撃するときにコインを投げ、表なら当たり。未確定の粒子への攻撃もコインで、表なら当たり。`,
    放出: `【放出】：量子論の粒子の準位を、自分のターンに好きな段数下げると、下げた段数だけ効果が起こる（1体1ターンに1回）。攻撃で準位を使ったときは起きない。`,
    準安定: `【準安定】：自然放出（自分のターンのはじめに準位が1段下がる）が起きない。励起したまま長く残る状態。`,
    準位: `準位：量子論の粒子のエネルギーの段。力＝もとの力（0）＋今の準位。1J・カードの効果・攻撃を受けて生き残ることで上がり（励起）、【放出】・攻撃・自然放出で下がる。上限はカードごとに決まっている。`,
    崩壊: `【半減期】で崩壊したときに起こる効果。`,
    誘導: `相手のターンに、相手が決まった行動（カードを出す・実験を使う・攻撃するなど）をしたときに起こる効果。磁石が変化に反応して電流を生むイメージ。`,
    回路: `回路の装置。「回路1つにつき」と書かれたカードは、自分の実験台の【回路】の数だけ効果が大きくなる。`,
    放射線: `【放射線N】自分のターンのはじめに、相手の粒子と装置すべてにNダメージ（相手の【遮へい】で1減る）。`,
    遮へい: `自分の粒子・装置が受ける放射線のダメージを1減らす。`,
    燃料: `【燃料N】出してからN回目の自分のターンのはじめに燃料が切れて、捨て札へ。`,
    臨界: `【臨界N】物性のカード。自分の実験台の温度がN以下になると「秩序相」になり、あとの効果がはたらく。秩序相の粒子は、力3より小さくても計測できる（冷やす派の特別ルール）。温度がNより高くなると秩序相がこわれ、次の自分のターンまで耐久−2（クエンチ。ダメージはない）。ターンの終わりに室温へ戻ったときは、下がらない。`,
    高温: `【高温N】物性のカード。自分の実験台の温度がN以上になると「導通」し、あとの効果がはたらく。温度がNより低くなると導通が止まり、次の相手のターンまで力−1（キャリア凍結。ダメージはない）。ターンの終わりに室温へ戻ったときは、下がらない。`,
    ターンの終わり: `自分のターンの終わりに起こる効果。`,
    待ちぶせ: `自分のターンに使って捨て札に置く。相手の次のターンの間に条件が起きたら、1回だけ効果が起こる。`,
    電荷攻撃: `【電荷攻撃N】電気の粒子。力は0で、電荷1につき力+1（N個まで）。自分のターンに粒子をタップして電荷をためるか、攻撃するときに使う。ためた力は1回攻撃するまで残り、力3以上ならターンの終わりに計測される。`,
  },
  TERM_HELP = [
    [
      `エントロピー`,
      `何の効果もない「使えないカード」。手札に来ると邪魔になる。捨てる（廃棄する）ことはできず、相手に移すしかない（熱力学第2法則）。`,
    ],
    [
      `温度調整`,
      `自分の実験台だけの温度の足し引き。自分の実験台の温度＝場の温度＋自分の温度調整（0〜10）。冷凍機などは置いてある間ずっとはたらく。`,
    ],
    [`場の温度`, `2人に共通の温度（0〜10、はじめは5）。ターンの終わりごとに、室温の5へ3まで戻る。`],
    [`廃棄`, `カードをゲームから取り除くこと。弱いカードを廃棄すると、強いカードを引きやすくなる。`],
    [`電荷をもつ粒子`, `電子・陽子・イオン・α粒子・ミュー粒子・陽電子。電気・磁気の法則の対象になる。`],
    [`フェルミ粒子`, `電子・陽子・中性子・クォーク・ミュー粒子・陽電子。`],
    [`DP`, `点（発見ポイント）。24点を先にめざす。`],
    [`コインを投げ`, `2回投げて、どちらかが表なら表（表になる確率は3/4）。`],
    [`官能基`, `物質に付けて性質を変える原子のまとまり（ヒドロキシ基・ニトロ基など）。物質ごとに付けられる数（1つか2つ）が決まっていて、同じ官能基は2つ付けられない。付いている間だけはたらく。`],
    [`物質`, `化学の分野の、実験台に残って力と耐久をもつカード。有機では官能基を付けられる。`],
    [`器具`, `化学の分野の、実験台に残って効果を出し続けるカード。`],
    [`タール`, `有機の分野のいらないカード。ニトロ基が付いた物質の持ち主に、毎ターン1枚入る。`],
    [`イオン`, `無機の分野の物質。ビーカーに入れて混ぜる。陽イオン（H⁺など）と陰イオン（Cl⁻など）がある。研究には使えない。`],
    [`反応の進み`, `反応速度論の分野で、物質を出すと始まる反応のマス。出したターンが進み0で、自分のターンのはじめに1ずつ進む。カードで進めたり、止めたり（次のはじめに1回進まない）できる。`],
    [`原料・生成物`, `反応速度論の物質は、はじめは原料（力0）。決まった進みで生成物になり、力と耐久が変わる。生成物は金色のマス。`],
    [`過剰酸化・爆発・安定・振動`, `反応速度論の物質の4つの種類。過剰酸化：生成物のあと弱い物（1/2）に変わる。爆発：生成物のあと、進み4で爆発して相手の物質・器具すべてにダメージ。安定：ずっと生成物。振動：赤→赤→紫→青をくり返す。`],
    [`電池`, `電気化学の分野で、金属の板2枚を組んだもの。力は2つの金属の電位の差の小数を切り上げた数（1.10V→力2）。つなぐまで力0。つないだターンの終わりに負極が1溶ける。`],
    [`負極・正極`, `電池の2枚の金属のうち、イオンになりやすい（電位の低い）ほうが負極、もう一方が正極。溶けるのは負極。`],
    [`つなぐ・充電`, `電池は1ターンに「つなぐ」（力が出る）か「充電」（1Jで負極+1。そのターンは休み）のどちらかだけ。充電は1つの電池に1回だけ（負極を新しくすると、また1回）。ターンのはじめに全部切れる。`],
    // 糖質化学（lab-sugar2）
    [`糖・粒`, `糖質化学の物質。ブドウ糖（六角形）と果糖（五角形）の粒がつながっている。粒1つが単糖、2つが二糖…8つが八糖。力と耐久は粒の数で決まる（二糖2/3・三糖3/4・四糖4/6・五糖4/7・六糖4/8・七糖4/9・八糖4/10）。五糖〜八糖は研究（合成）でだけできる。`],
    [`切る`, `糖質化学で、自分のターンに自分の糖の端からブドウ糖を1つ外すこと。外れたブドウ糖は実験台に出る。1ターンに1枚につき1回（アミロペクチン入りは2回、グリコーゲン入りは3回）。最初に切ると、名前・★・効果は無くなる。実験台がいっぱいのときは、出たブドウ糖をその場で分解する。`],
    [`分解する`, `糖質化学で、自分のブドウ糖を+1J、果糖を+1Jと1枚引くに変えること。分解したカードは無くなる（捨て札にも行かない）。1ターンに全部で3つまで（実験カードで分解した分も数える）。攻撃した糖は、そのターン分解できない。`],
    [`ビーカー`, `無機の分野で、イオンを出すとできる実験台の札（1枚と数える）。3つまで入る。中身で名前・力・耐久・効果が決まる。無機のカードの文の「物質」は、ビーカーのこと。`],
    [`水溶液`, `無機の分野で、陽イオンと陰イオンが溶けているビーカー。塩酸・硫酸銅など23種類。3つ混ぜたもの（有名な液でない）は、中の水溶液1つを選んで耐久+1。`],
    [`沈殿・中和・気体`, `無機の分野で、混ぜると反応する組。沈殿は底にたまって場所を1つとる。中和は2枚とも消えてJをもらう。気体は2枚とも消えて効果が起きる（相手のビーカーなら逃げて1枚引く）。`],
    [`有名な液`, `無機の分野で、決まったイオン3つでできる液（王水・海水など12種類）。カードではない大合成。+1点、研究テーマなら+2点と★の効果（同じ液は1人1回）。`],
    [`ろ過`, `無機の分野で、自分のターンに2Jで、自分のビーカー1つの沈殿を全部取りのぞく（ビーカーをタップ）。`],
    [`単量体`, `高分子の分野の物質。新しく出すか、自分の鎖につなぐ。付加（エチレンなど）と縮合（酸のアジピン酸など・相手のエチレングリコールなど）がある。`],
    [`鎖`, `単量体をつないだもの。実験台では1枚と数え、力と耐久はつないだカードの合計。長さは6まで、長さ5以上は計測+2点。`],
    [`架橋`, `鎖全体を固めること。耐久+1になり、切られなくなる。そのかわり、もうつなげない。`],
    [`水`, `高分子の分野のいらないカード。縮合でつなぐたびに、自分の捨て札に入る（つないだあとの長さ−1枚）。`],
  ]
    .filter(([e]) => !OFF_FIELD_IDS.includes(`solid`) || (e !== `温度調整` && e !== `場の温度`))
    // 有機の言葉は、有機がお休みのときは出さない
    .filter(([e]) => !OFF_FIELD_IDS.includes(`org`) || ![`官能基`, `物質`, `器具`, `タール`].includes(e))
    // 高分子の言葉は、高分子がお休みのときは出さない
    .filter(([e]) => !OFF_FIELD_IDS.includes(`poly`) || ![`単量体`, `鎖`, `架橋`, `水`].includes(e))
    .filter(([e]) => !OFF_FIELD_IDS.includes(`inorg`) || ![`イオン`, `ビーカー`, `水溶液`, `沈殿・中和・気体`, `有名な液`, `ろ過`].includes(e))
    .filter(([e]) => !OFF_FIELD_IDS.includes(`echem`) || ![`電池`, `負極・正極`, `つなぐ・充電`].includes(e))
    .filter(([e]) => !OFF_FIELD_IDS.includes(`sugar`) || ![`糖・粒`, `切る`, `分解する`].includes(e))
    .filter(([e]) => !OFF_FIELD_IDS.includes(`kin`) || ![`反応の進み`, `原料・生成物`, `過剰酸化・爆発・安定・振動`].includes(e)),
  // 化学の言葉 → その分野（遊び方「【 】の言葉」のケミストリー・ラボ版に出す。all は化学の全部の分野）
  CHEM_TERM_FIELD = {
    物質: `all`, 器具: `all`, 官能基: `org`, タール: `org`, 単量体: `poly`, 鎖: `poly`, 架橋: `poly`, 水: `poly`,
    イオン: `inorg`, ビーカー: `inorg`, 水溶液: `inorg`, "沈殿・中和・気体": `inorg`, 有名な液: `inorg`, ろ過: `inorg`,
    電池: `echem`, "負極・正極": `echem`, "つなぐ・充電": `echem`, 反応の進み: `kin`, "原料・生成物": `kin`, "過剰酸化・爆発・安定・振動": `kin`,
    "糖・粒": `sugar`, 切る: `sugar`, 分解する: `sugar`,
  },
  TYPE_HELP = {
    energy: `⚡ エネルギー源：出すとJ（エネルギー）が手に入る。Jはカードを買う・研究するのに使う。使ったら捨て札へ。`,
    particle: `● 粒子：実験台に残る。力（赤）と耐久（青）をもつ。力3以上なら、ターンの終わりに自動で計測されて+1点。攻撃もできる（出した次のターンから）。`,
    device: `⚙ 装置：実験台に残り、【毎ターン】の効果を出し続ける。耐久をもち、攻撃されると壊れることがある。`,
    experiment: `⚗ 実験：1回だけ効果を使って、捨て札へ。`,
    law: `§ 法則：はじめから場にあり、全員のルールを変える。3周ごとに時代が変わって、次の法則に入れかわる。`,
    paper: `✎ 論文：買ったときにすぐ点が入る（1人1枚まで）。デッキに入ったあとは、引いても何も起こらない。`,
    entropy: `∿ エントロピー：何の効果もない。手札をふさぐ。「削る」でも外せない（熱の分野のルール）。`,
    junk: `✖ いらないカード：何の効果もない。手札をふさぐ。2Jの「削る」でデッキから外せる。`,
  };
if (OFF_FIELD_IDS.includes(`solid`)) for (let e of [`臨界`, `高温`]) delete KEYWORD_HELP[e];
function termHelp(word) {
  return TERM_HELP.find(([e]) => e === word)[1];
}
function cardGlossaryHTML(e) {
  let t = getCard(e),
    n = [];
  (TYPE_HELP[t.type] && n.push(TYPE_HELP[t.type]),
    t.power != null &&
      n.push(
        `<span class="gpw">${t.power}</span> 力：攻撃したときのダメージ。粒子は力3以上なら、ターンの終わりに自動で計測されて+1点。`,
      ),
    t.hp != null &&
      n.push(
        `<span class="ghp">${t.hp}</span> 耐久：このターンに受けたダメージの合計がこれ以上になると壊れる。`,
      ));
  let r = t.text ?? ``,
    i = new Set();
  for (let e of r.matchAll(/【([^】]+)】/g)) {
    let t = e[1].replace(/\d+$/, ``);
    KEYWORD_HELP[t] && !i.has(t) && (i.add(t), n.push(`<b>【${escapeHTML(t)}】</b>${KEYWORD_HELP[t]}`));
  }
  let o = String(t.field ?? ``).split(`+`).every((e) => CHEM_FIELD_IDS.includes(e));
  // 糖質化学の糖（物質）は、いつも「糖・粒」「切る」「分解する」を出す（「切れる」などの書き方でも。lab-sugar2）
  let sg = t.field === `sugar` && t.type === `particle`;
  for (let [e, a] of TERM_HELP)
    (r.includes(e) || (sg && [`糖・粒`, `切る`, `分解する`].includes(e))) && ([`官能基`, `物質`, `器具`, `タール`].includes(e) ? o : !0) && n.push(`<b>${escapeHTML(e)}</b>：${a}`);
  return n.length
    ? `<details class="gloss" open><summary>このカードの読み方</summary><ul>${n.map((e) => `<li>${e}</li>`).join(``)}</ul></details>`
    : ``;
}
var guideRow = (e, t) => `<div class="lg"><div class="lk">${e}</div><div>${t}</div></div>`,
  GUIDE_PAGES = [
    {
      title: `どんなゲーム？`,
      body: () => `<p>あなたは研究チームのリーダー。<b>エネルギー（J）</b>を集めてカードを買い、自分のデッキ（カードの山）を少しずつ強くしながら、<b>点（DP）</b>を集めます。</p>
      <div class="gbig">先に <b>24点</b> 以上集めた人が出たら、その周の終わりで一番点の多い人の勝ち</div>
      <p><b>点の取り方は4つ</b></p>
      <ol><li><b>計測</b>：実験台の<b>力3以上の粒子</b>は、自分のターンの終わりに自動で計測されて、1体につき+1点（📏の印）。強化カードで力を上げた分も数える</li>
      <li><b>壊す</b>：相手の粒子・装置を壊すと+1点（何体壊しても、そのたびに+1点）</li>
      <li><b>研究</b>：同じ分野・同じ種類の2枚を組み合わせて<b>◆発見</b>を作ると+1点。<b>研究テーマ</b>の組み合わせなら<b>★大発見</b>で+2点</li>
      <li><b>論文を買う</b>：買った瞬間に点が入る。点は自分が作った大発見の数（2まで）。1人1枚まで。論文は1枚買われるたびに、次の論文が1J高くなる</li></ol>
      <p class="small">分野やカードによっては、ほかにも点が入ります（${LB.LAB === `chem` ? `高分子の長さ5以上の鎖の計測は+2点、無機の有名な液は+1点、「DP+」と書かれたカードなど` : `原子の崩壊、流体の【出口】、「DP+」と書かれたカードなど`}）。</p>`,
    },
    {
      title: `カードの見方`,
      // ケミストリー・ラボは化学の物質のカード（イソプレン）で説明する（lab-sugar2【0】）
      body: () => {
        let ch = LB.LAB === `chem`,
          c = getCard(ch ? `P03` : `M06`);
        return `<div class="gcard">${cardHTML(c.id)}</div>
      ${guideRow(`<span class="gcoin">${c.cost}</span>`, `<b>値段</b>：買うのに必要なJ。カードを<b>出す</b>のはタダ。`)}
      ${guideRow(`<span class="gpw">${c.power}</span>`, `<b>力</b>：攻撃したときのダメージ。3以上ならターンの終わりに計測（+1点）。`)}
      ${guideRow(`<span class="ghp">${c.hp}</span>`, `<b>耐久</b>：受けたダメージの合計がこれ以上になると壊れる。`)}
      ${guideRow(`● 粒子`, `<b>種類</b>（7種類。次のページ）`)}
      ${guideRow(escapeHTML(FIELD_NAMES[c.field]), `<b>分野</b>と枠の色（${FIELD_IDS.length}分野。分野ごとに色がちがう）`)}
      ${guideRow(`【速攻】`, ch ? `<b>効果</b>。イソプレンは、出したとき・つないだときに、その鎖がこのターン【速攻】（すぐ攻撃できる）。【 】の言葉は、カードを開くと下に説明が出ます。` : `<b>効果</b>。【 】の言葉は、カードを開くと下に説明が出ます。`)}
      <p class="small">いちばん下の小さな文字は、そのカードの${ch ? `化学` : `物理`}の説明です。</p>`;
      },
    },
    {
      title: `ターンの流れ`,
      body: () => `<ol class="flow">
      <li><b>手札が5枚</b>ある状態で始まる（1周目の手札は、そのうち<b>4枚が電池</b>）</li>
      <li><b>カードを出す</b>（何枚でも・タダ）。電池などを出してJを集める。粒子・装置は実験台へ</li>
      <li><b>買う</b>：集めたJでカードを買う（何枚でも）。買ったカードは<b>捨て札</b>へ。買う場所は、<b>研究市場</b>（5枚並ぶ）・<b>常設の山</b>（いつでも同じカード）・<b>闇市</b>（市場にない分野のカードが、割高な値段で何枚でも）。<b>ノート</b>は、持てるのが<b>自分のデッキの枚数÷5（切り捨て）</b>枚まで（デッキは山札・手札・捨て札・このターンに使ったカードで数え、実験台のカードといらないカードは数えない）。上限に届いていると買えない</li>
      <li><b>研究</b>（1ターンに1回・2J）</li>
      <li><b>攻撃</b>：実験台の粒子が1体ずつ攻撃できる</li>
      <li><b>ターン終了</b>：力3以上の粒子が<b>計測</b>されて点が入る。残った手札と使ったカードは捨て札へ（手札のカードを長押し〔パソコンはクリック〕して<b>「📌次のターンに残す」</b>を付けた1枚だけは、手札に残る）。手札が5枚になるまで山札から引く。余ったJは消える</li></ol>
      <div class="gbig">山札が足りなくなったら、捨て札を混ぜて<b>山札の下</b>に入れる（1回目だけは山札全体を混ぜる。それ以外で山札は混ぜない）。<br>→ 買ったカードは、そのうち手札に回ってくる</div>
      <p class="small">だから「強いカードを買うほど、デッキ全体が強くなる」のがこのゲームの基本です。</p>
      <p class="small">先に動く人が有利にならないように、後の番の人は最初のターンにJを少し多くもらえます（2人の対戦では分野によって1〜4J。3人・4人では後の番ほど少し多め）。</p>`,
    },
    {
      title: `カードの種類`,
      body: () => {
        let ch = LB.LAB === `chem`,
          e = (e, t, n, i) =>
          `<div class="gtype">${miniCardHTML(e, {})}<div><b>${t}</b><span class="where">${n}</span><br>${i}</div></div>`;
        return (
          e(`N01`, `⚡ エネルギー源`, `使ったら捨て札`, `出すとJが手に入る。デッキの土台。`) +
          e(
            ch ? `O03` : `M06`,
            `● 粒子`,
            `実験台に残る`,
            `力と耐久をもつ。力3以上なら毎ターンの終わりに+1点。攻撃もできる。`,
          ) +
          e(ch ? `P24` : `M11`, `⚙ 装置`, `実験台に残る`, `【毎ターン】の効果を出し続ける。実験台は5枚まで。`) +
          e(ch ? `O11` : `N02`, `⚗ 実験`, `使ったら捨て札`, `1回だけの効果。`) +
          e(ch ? `OL1` : `M20`, `§ 法則`, `全員で共有`, `全員のルールを変える。3周ごとに入れかわる。`) +
          e(
            `N04`,
            `✎ 論文`,
            `デッキに入る`,
            `買った瞬間に点（1人1枚まで）。そのあとは引いても何も起こらない。`,
          ) +
          e(
            ch ? `JO` : `JM`,
            `✖ いらないカード`,
            `デッキに入る`,
            ch
              ? `使えないカード（${FIELDS.filter((f) => f.junk && LB.inLab(f.id)).map((f) => getCard(f.junk).name).join(`・`)}）。2Jの「削る」で外せる。`
              : `使えないカード（摩擦損失・ジュール熱・放射性廃棄物・宇宙ごみ）。2Jの「削る」で外せる。熱のエントロピーだけは削れない。`,
          )
        );
      },
    },
    {
      title: `${FIELD_COUNT_WORD}の分野`,
      body: () => `<div class="gbig">対戦の前に<b>分野を1つ</b>選びます（おまかせも選べる）。市場にはその分野のカードが並び、分野ごとに<b>テーマ</b>と<b>特別ルール</b>がちがいます。はじめて選んだ分野では、その分野のチュートリアルが始まります。</div>
      <div class="gfield" style="--fc:var(--f-mech)"><b>力学</b>　力を高めて、計測と破壊で点にする。<br><small>特別ルール：力5以上の粒子の計測は<b>+2点</b>。</small></div>
      <div class="gfield" style="--fc:var(--f-heat)"><b>熱</b>　<b>エントロピー</b>（使えないカード）の押し付け合い。押し付けた数で強くなるカードも。<br><small>特別ルール：エントロピーは<b>削れない</b>（カードの効果でだけ消せる）。</small></div>
      <div class="gfield" style="--fc:var(--f-elec)"><b>電気</b>　<b>電荷</b>をためて<b>放電</b>する／装置をつないで<b>回路</b>にする。<br><small>特別ルール：電気の粒子は力0。<b>電荷1につき力+1</b>（カードごとの上限まで。放電だけ上限なし）。ためた力は1回攻撃するまで残る。ターンの終わりに、余ったJを電荷にためられる。<b>自分のターンに1回、電荷2ごとに+1J</b>にできる（電荷の丸をタップ）。</small></div>
      <div class="gfield" style="--fc:var(--f-mag)"><b>磁気</b>　磁石の<b>N極・S極</b>と並べ方／相手の動きに反応する<b>【誘導】</b>／反発と入れかえ。<br><small>特別ルール：極は置いたら変わらない（電磁石だけ変えられる）。となりが<b>引き合えば力+1</b>、<b>反発すれば耐久+1</b>。3枚以上つながった列はさらに+1。引き合い・列で上がった力は<b>計測には数えない</b>（攻撃には効く）。シールドはない。</small></div>
      <div class="gfield" style="--fc:var(--f-wave)"><b>波</b>　波カードを続けて出して<b>共鳴カウンター</b>をためて<b>【共鳴N】</b>のおまけを取る／干渉・逆位相で相手のカウンターを減らす。<br><small>特別ルール：共鳴カウンターに上限はない。1ターンに4つまで（1枚につき力・耐久それぞれ2まで）、カウンター1つで自分のカードの<b>力+1（このターン）</b>か<b>耐久+1（次の相手のターンの終わりまで）</b>にできる。</small></div>
      <div class="gfield" style="--fc:var(--f-atom)"><b>原子</b>　<b>【半減期】</b>の粒子の崩壊（壊されても崩壊する）／<b>【放射線】</b>（相手の粒子・装置すべてに毎ターンダメージ）と遮へい。<br><small>特別ルール：崩壊すると持ち主に<b>+1点</b>。</small></div>
      <div class="gfield" style="--fc:var(--f-rel)"><b>相対論・宇宙</b>　<b>【予約】</b>で未来のターンに大きな効果を起こす。<br><small>特別ルール：1ターンに1回、<b>1J</b>で予約を1ターン早められる（時計のボタン。法則「等価原理」で0Jになることも）。</small></div>
      <div class="gfield" style="--fc:var(--f-fluid)"><b>流体</b>　実験台は左→右のパイプ。<b>圧力💧</b>がターンの終わりに1つ右へ流れ、右端から<b>出口</b>へ出て【出口】の効果（水車＝点・ジェット噴射口＝攻撃・タービン＝J）／右端に【出口】がなければ圧力は次のターンに消える／5以上で<b>乱流</b>（5以上のカードは圧力0・実験台すべて耐久−1・ごみ詰まり）／せき止め・渦・サイフォンで相手の流れを邪魔。</div>
      <div class="gfield" style="--fc:var(--f-qnt)"><b>量子論</b>　粒子の力＝今の<b>準位</b>。1J・カード・ぶつかりで<b>励起</b>して計測／<b>【放出】</b>で準位を下げて効果／自然放出で毎ターン1段下がる（【準安定】は下がらない）／消光・光の横取りで相手の準位を下げる。</div>
      ${OFF_FIELD_IDS.includes(`solid`) ? `` : `<div class="gfield" style="--fc:var(--f-solid)"><b>物性</b>（2人対戦だけ）　<b>❄冷やす派</b>と<b>🔥温める派</b>に分かれ、<b>温度</b>（0〜10）を動かして、カードの状態を変える。冷やすと【臨界】のカードが<b>秩序相</b>（超伝導など：かたくなり、力が小さくても計測できる）、温めると【高温】のカードが<b>導通</b>（半導体：力が上がり、速く動く）。<br><small>特別ルール：派は希望を聞き、かぶったらルーレット。市場・闇市・研究テーマは自分の派のカードで別々に持つ。自分の実験台の温度＝場の温度＋自分の温度調整。場の温度はターンの終わりごとに室温（5）へ3まで戻る。状態を失うと、秩序相は次の自分のターンまで耐久−2、導通は次の相手のターンまで力−1（ダメージはない。室温への戻りで失ったときは下がらない）。後手は最初のターンに+3J</small></div>`}
      ${OFF_FIELD_IDS.includes(`org`) ? `` : `<div class="gfield" style="--fc:var(--f-org)"><b>有機</b>（化学）　物質（メタンやベンゼンなどの骨格）に<b>官能基</b>を付けて強くする。官能基が付くと、物質の名前も変わる（エタン＋ヒドロキシ基→エタノール）。<br><small>特別ルール：研究市場の1枚は、いつも官能基。物質ごとに付けられる数（1つか2つ）が決まっていて、同じ官能基は2つ付けられない。いっぱいのときは入れかえる。</small></div>`}
      ${OFF_FIELD_IDS.includes(`poly`) ? `` : `<div class="gfield" style="--fc:var(--f-poly)"><b>高分子</b>（化学）　<b>単量体</b>をつないで<b>鎖</b>にして強くする。鎖の名前は、つないだ単量体で変わる（エチレン＋エチレン→ポリエチレン）。<br><small>特別ルール：研究市場の5枚のうち2枚は単量体。つなげるのは1ターンに2つまで（新しく出すのは数えない）。鎖の力と耐久は、つないだカードの合計。長さは6まで、長さ5以上は計測+2点。<b>付加</b>は付加どうしなら何でもつながる。<b>縮合</b>は酸と相手を交互につなぎ、つなぐたびに捨て札に水が入る（つないだあとの長さ−1枚）。切られて分かれた鎖は、次の持ち主のターンだけ攻撃が半分。ほかの分野とは混ざらない。</small></div>`}${OFF_FIELD_IDS.includes(`inorg`) ? `` : `<div class="gfield" style="--fc:var(--f-inorg)"><b>無機</b>（化学）　<b>イオン</b>をビーカーで混ぜて、水溶液や有名な液を作る。沈殿・中和・気体で、相手のビーカーをくずす。<br><small>特別ルール：2人対戦だけ。研究市場の5枚のうち2枚はイオン。1つのビーカーにイオン3つまで。陽イオンと陰イオンが溶けていると水溶液（水溶液になっていないビーカーは、攻撃もダメージも受けない）。相手のビーカーにも1ターンに1回イオンを入れられる（反応するもの・水溶液になるもの）。有名な液は+1点（テーマなら+2点・★）。気体の実験の材料は、自分のビーカーに溶けているイオンだけ。</small></div>`}${OFF_FIELD_IDS.includes(`echem`) ? `` : `<div class="gfield" style="--fc:var(--f-echem)"><b>電気化学</b>（化学）　<b>金属の板</b>2枚で<b>電池</b>を作り、<b>つないで</b>力を出す。力は、2つの金属の電位の差の小数を切り上げた数（亜鉛＋銅は1.10V→力2、マグネシウム＋銀は3.17V→力4）。<br><small>特別ルール：研究市場の5枚のうち2枚は、ちがう種類の金属。1枚だけの金属は力0・耐久∞（攻撃やダメージの対象にならない）。電池はつなぐまで力0。1ターンに「つなぐ」か「充電」（1Jで負極+1。そのターンは休み。1つの電池に1回だけ）のどちらかだけ。つないだ電池は、ターンの終わり（計測のあと）に負極が1溶け、溶けきると正極だけが残る（点なし）。研究で合金ができる。</small></div>`}
      ${OFF_FIELD_IDS.includes(`sugar`) ? `` : `<div class="gfield" style="--fc:var(--f-sugar)"><b>糖質化学</b>（化学）　糖は<b>ブドウ糖</b>（六角形）と<b>果糖</b>（五角形）の粒がつながったカード。自分のターンに<b>切る</b>と、端のブドウ糖が外れて実験台に出る。ブドウ糖・果糖は<b>分解する</b>とJになる（1ターンに全部で3つまで）。エネルギー源のカードは電池だけ。</div>`}
      ${OFF_FIELD_IDS.includes(`kin`) ? `` : `<div class="gfield" style="--fc:var(--f-kin)"><b>反応速度論</b>（化学）　物質を出すと<b>反応</b>が始まり、自分のターンのはじめに1ずつ進む。決まった進みで<b>生成物</b>になって強くなる。加熱で早め、冷却で止める。<br><small>特別ルール：研究市場の5枚のうち2枚は、ちがう種類の物質。物質の種類は4つ（過剰酸化：生成物のあと弱くなる／爆発：進み4で爆発し、相手の物質・器具すべてにダメージ／安定：ずっと生成物／振動：赤→赤→紫→青）。進める・止める効果は、どれも選ばなくてよい。化学で簡単にした所：反応の速さのちがいは「何ターン目に生成物になるか」だけで表した（0次・1次などの速さの変わり方は写していない）。ヨウ化水素の分解は実際には平衡になるが、「安定」にまとめた。</small></div>`}`,
    },
    {
      title: `【 】の言葉`,
      // ケミストリー・ラボは、化学のカードと決まりで使う言葉だけ（lab-sugar2【0】）
      body: () => {
        if (LB.LAB !== `chem`)
          return `<dl class="gdl">${Object.entries(KEYWORD_HELP)
            .map(([e, t]) => `<dt>【${escapeHTML(e)}】</dt><dd>${t}</dd>`)
            .join(``)}
      <dt>エントロピー</dt><dd>${termHelp(`エントロピー`)}</dd><dt>廃棄</dt><dd>${termHelp(`廃棄`)}</dd></dl>`;
        let txt = activeCardIds()
          .filter((id) => [`neutral`, ...FIELD_IDS].includes(getCard(id).field.split(`+`)[0]))
          .map((id) => getCard(id).text ?? ``)
          .join(` `);
        return `<dl class="gdl">${Object.entries(KEYWORD_HELP)
          .filter(([e]) => txt.includes(`【${e}`))
          .map(([e, t]) => `<dt>【${escapeHTML(e)}】</dt><dd>${t}</dd>`)
          .join(``)}${TERM_HELP.filter(([e]) => CHEM_TERM_FIELD[e] && (CHEM_TERM_FIELD[e] === `all` || LB.inLab(CHEM_TERM_FIELD[e])))
          .map(([e, t]) => `<dt>${escapeHTML(e)}</dt><dd>${t}</dd>`)
          .join(``)}<dt>廃棄</dt><dd>${termHelp(`廃棄`)}</dd></dl>`;
      },
    },
    {
      title: `研究と大発見`,
      body: () => `<p><b>🧪研究</b>：2Jを払い、手札・実験台・捨て札から2枚を選んで組み合わせ、新しいカードを1枚作ります（1ターンに1回）。</p>
      <ul><li>使えるのは<b>同じ分野・同じ種類の2枚</b>だけ（粒子＋粒子、装置＋装置、実験＋実験、エネルギー源＋エネルギー源）。常設の山のカード（ノート・論文など）は使えない</li>
      <li>使った2枚はなくなり、新しいカードが山札の<b>いちばん下</b>に入る</li>
      <li>ふつうは銀の枠の<b>◆発見</b>：2枚の効果を<b>両方とも</b>もつカード（力・耐久は2枚の大きいほう）。その対戦で初めての組み合わせなら<b>+1点</b></li>
      <li>研究テーマの組み合わせなら、キラキラの<b>★大発見</b>（+2点）。発見と同じ効果に、大発見だけの<b>★特別な効果</b>が加わる。大発見のカードには材料が書いてある</li></ul>
      <div class="gbig">点になる大発見は<b>研究テーマだけ</b>。<br>作り方を覚えているだけで有利にならないようにしています</div>
      <p><b>研究テーマ</b>：対戦ごとに<b>3つ</b>の大発見が、材料つきで発表されます（対戦画面の「テーマ」タブ）。作る大変さは、易しいものから難しいものまでそろえてあります。<b>4周目から</b>作れて、<b>だれでも1回ずつ</b>。テーマの研究は<b>1J</b>（ふつうは2J）。4周目より前にテーマの組み合わせを研究すると、ふつうの発見（試作）になります。材料は研究市場や闇市で買えるほか、<b>4周目から</b>テーマのタブの棚に<b>人数分</b>並びます。棚に並んだ周（4周目）は、同じ材料を<b>1人1枚まで</b>しか棚から買えません。次の周からは、残りを何枚でも買えます。</p>
      <p><b>大発見の数</b>：${LB.LAB === `chem` ? labDiscCountText() : DISCOVERY_NOTE ? `各分野${DISCOVERIES_PER_FIELD}種（${DISCOVERY_NOTE}）、全部で${DISCOVERY_TOTAL}種類` : `${FIELD_COUNT}分野×${DISCOVERIES_PER_FIELD}種＝${DISCOVERY_TOTAL}種類`}。研究テーマで作った大発見は<b>図鑑</b>にのり、作り方もわかります。</p>
      <p><b>削る（2J）</b>：手札の<b>いらないカード</b>（${LB.LAB === `chem` ? `タール・さびなど` : `摩擦損失・ジュール熱など`}）をタップして「削る」を押すと、2Jでそのカードをデッキから取り除けます（1ターンに1回）。${LB.LAB === `chem` ? `` : `エントロピーは削れません。`}いらないカードを減らすと、強いカードを引きやすくなります。</p>
      <p><b>シールド</b>：ターンの終わりに、余ったJで自分の実験台のカード1枚（粒子か装置）の耐久を上げられます（1Jにつき+1、最大+2）。効くのは相手のターンのあいだだけです。<b>シールドを張ると、Jは持ち越せません</b>（持ち越すか、シールドか、どちらか一方）。ダメージ以外の効果（直接取り除く効果など）は防げません。</p>
      <p><b>追い上げ</b>：トップと<b>5点以上</b>離れている人は、ターンのはじめに<b>+1J</b>もらえます。</p>
      <p><b>そのほか</b>：使わずに余ったJは、<b>半分（端数は切り上げ。5Jなら3J）</b>を次のターンに持ち越せます。3人・4人の対戦では、攻撃できるのは<b>両隣の人</b>だけです。</p>
      <p class="small">コンピューターも、図鑑の答えは知りません。知っているのは研究テーマと、その対戦で作られた組み合わせだけです。</p>
      <p class="small">法則・論文・いらないカード${LB.LAB === `chem` ? `` : `・エントロピー`}と、研究で作ったカードは、研究には使えません。${LB.inLab(`sugar`) ? `常設カードも研究には使えませんが、<b>糖質化学のブドウ糖と果糖だけは、常設でも研究に使えます</b>（切ってできた糖は使えません）。` : ``}</p>`,
    },
    {
      title: `何を買えばいい？`,
      body: () => `<ol>
      <li><b>はじめはJを増やすカード</b>：その分野のエネルギー源（引くたびにJが増える）など。Jが増えると、強いカードが買えるようになる。</li>
      <li><b>次に粒子と強化</b>：力3以上の粒子は毎ターンの終わりに+1点。弱い粒子も、${LB.LAB === `chem` ? `官能基を付ける（有機）・鎖をつなぐ（高分子）・反応を進める（反応速度論）など` : `てこ・投石機など`}で力を上げれば点になる。分野ごとの作戦は「${FIELD_COUNT_WORD}の分野」のページで。</li>
      <li><b>論文は大発見のあとに</b>：論文は1人1枚まで。大発見を作ってから買うと点が多い。</li>
      <li><b>学会発表で自分のテーマ</b>：常設の山の学会発表（5J、1人2枚まで）を買うと、その瞬間に<b>自分だけの研究テーマ</b>が1つ増える（カードはデッキに入らない）。ほかの人が同じ組み合わせで研究しても「試作」にしかならない。増えるテーマの順番は試合ごとに決まっていて全員同じ。材料は最初に発表されたときにテーマの棚に並ぶ。</li>
      <li><b>研究はこまめに</b>：同じ種類の2枚がそろったら、2Jで+1点。（電池・観察・常設カードは研究に使えない。いらなくなったら「削る」でデッキから外す）</li>
      <li><b>迷ったら</b>：買いたいカードをタップして、効果と「このカードの読み方」を読んでから決めよう。</li></ol>
      <p class="small">これはあくまで目安です。慣れてきたら、相手の動きを見て作戦を変えてみてください。</p>`,
    },
    { title: `分野ごとの勝ち筋`, body: () => winGuideHTML() },
  ],
  WIN_GUIDE_FIELDS = Object.fromEntries(FIELDS.filter((e) => e.inWinGuide || LB.LAB === `chem`).map((e) => [e.id, e.name])),
  WEIGHT_LABELS = {
    econ: `Jを増やす`,
    dp: `点を取る`,
    aggro: `攻撃`,
    research: `研究`,
    unit: `粒子・装置を並べる`,
    synergy: `カードの組み合わせ`,
    buff: `強化`,
    paperLate: `終盤の論文`,
  };
// ケミストリー・ラボの大発見の数（今のラボの分野から計算する。lab-sugar2【0】）
function labDiscCountText() {
  let odd = FIELDS.filter((f) => f.discs && f.discs !== DISCOVERIES_PER_FIELD),
    total = FIELDS.reduce((n, f) => n + (f.discs ?? DISCOVERIES_PER_FIELD), 0);
  return `各分野${DISCOVERIES_PER_FIELD}種${odd.length ? `（${odd.map((f) => `${f.name}は${f.discs}種`).join(`、`)}）` : ``}、全部で${total}種類`;
}
function winGuideHTML() {
  return `<p class="small">コンピューターどうしにたくさん対戦させて調べた、分野ごとの勝ちやすい戦い方です。研究が進むと、ここも自動で新しくなります。デッキ作りの「おすすめにする」と、相手のコンピューターのデッキ・作戦にも使っています。</p>${Object.keys(
    WIN_GUIDE_FIELDS,
  )
    .map((e) => {
      let t = FIELD_WIN_DATA[e],
        n = {};
      for (let t of starterDeck(e)) n[t] = (n[t] ?? 0) + 1;
      let r = Object.entries(n)
        .map(([e, t]) => `${escapeHTML(getCard(e).name)}×${t}`)
        .join(`・`);
      if (!t?.games) return `<h3>${WIN_GUIDE_FIELDS[e]}</h3><p class="small">まだ研究中です。おすすめのデッキ：${r}</p>`;
      let i = t.mul ?? {},
        a = Object.keys(WEIGHT_LABELS)
          .filter((e) => (i[e] ?? 1) >= 1.15)
          .map((e) => WEIGHT_LABELS[e]),
        o = Object.keys(WEIGHT_LABELS)
          .filter((e) => (i[e] ?? 1) <= 0.87)
          .map((e) => WEIGHT_LABELS[e]),
        c =
          a.length || o.length
            ? `${a.length ? `<b>${a.join(`・`)}</b>を大事にする` : ``}${a.length && o.length ? `。` : ``}${o.length ? `${o.join(`・`)}はほどほどに` : ``}`
            : `かたよらず、バランスよく`,
        l = new Set(activeCardIds()),
        u = (t.top ?? [])
          .filter((e) => l.has(e.id))
          .slice(0, 4)
          .map((e) => `${escapeHTML(getCard(e.id).name)}（平均${e.round}周目）`)
          .join(`・`);
      return `<h3>${WIN_GUIDE_FIELDS[e]}</h3><ul>
      <li>最初のデッキ${recommendedDeck(e) ? `（研究で見つけたもの）` : ``}：${r}</li>
      <li>作戦：${c}</li>
      ${u ? `<li>買うとよく勝つカード：${u}</li>` : ``}
      <li>研究の回数：勝った人は平均${t.resWin ?? 0}回、負けた人は平均${t.resLose ?? 0}回</li></ul>`;
    })
    .join(``)}`;
}
// 遊び方の分野の説明は、今のラボの分野だけ（lab-split2【3】）。分野ごとの説明は <div class="gfield" style="--fc:var(--f-分野)"> の1つずつ
function labGuideBody(html) {
  return html.replace(/<div class="gfield" style="--fc:var\(--f-(\w+)\)">[\s\S]*?<\/div>/g, (m, f) => (LB.inLab(f) ? m : ``));
}
function guideHTML(e, t) {
  let n = GUIDE_PAGES.length,
    r = GUIDE_PAGES[e],
    i = GUIDE_PAGES
      .map((t, n) => `<span class="${n === e ? `on` : ``}" data-a="guide" data-v="${n}"></span>`)
      .join(``),
    a =
      e < n - 1
        ? `<button class="btn" data-a="guide" data-v="${e + 1}">次へ →</button>`
        : t
          ? `<button class="btn gold" data-a="tutorial">練習対戦で試す →</button>`
          : `<button class="btn" data-a="close">閉じる</button>`;
  return `<div class="sheet guide"><div class="gstep">遊び方 ${e + 1}/${n}</div><h2>${r.title}</h2><div class="gbody">${labGuideBody(r.body())}</div>
    <div class="gdots">${i}</div><div class="acts">${e > 0 ? `<button class="btn sub" data-a="guide" data-v="${e - 1}">← 前へ</button>` : `<button class="btn sub" data-a="close">閉じる</button>`}${a}</div></div>`;
}
var PLAYER_COLORS = [`#2f6fd0`, `#d1452f`, `#1f9a63`, `#8a4fd0`],
  percentOf = (e) => Math.round(e * 100);
function pointSources(e) {
  let t = e.measureDp ?? 0,
    n = e.destroyDp ?? 0,
    r = e.researchDp ?? 0,
    i = e.themeDp ?? 0,
    a = e.paperDp ?? 0;
  return [
    [`計測`, t],
    [`破壊`, n],
    [`研究`, r],
    [`テーマ`, i],
    [`論文`, a],
    [`効果`, Math.max(0, e.dp - t - n - r - i - a)],
  ];
}
var PLAYSTYLE_TEXT = {
  計測: `粒子・装置を並べて、計測で点をこつこつ積み重ねる作戦`,
  破壊: `相手の粒子・装置を壊して点を取る、攻めの作戦`,
  研究: `カードを組み合わせて研究し、新しいカードや大発見で一気に点を取る作戦`,
  テーマ: `研究テーマの★大発見（+2点）を作って点を取りにいく作戦`,
  論文: `論文で点を稼ぐ作戦`,
  効果: `カードの効果で点を重ねる作戦`,
};
function cardIdsInGame(e) {
  let t = new Map(),
    n = (e) => {
      try {
        let n = getCard(e);
        t.has(n.name) || t.set(n.name, e);
      } catch {}
    };
  for (let t of e.s.players)
    for (let e of [
      ...t.bought,
      ...t.discovered,
      ...t.deck,
      ...t.hand,
      ...t.discard,
      ...t.played,
      ...t.field.map((e) => e.card),
    ])
      n(e);
  for (let e of [...activeCardIds(), ...DISCOVERY_IDS]) n(e);
  return t;
}
function classifyLog(e, t) {
  let n;
  return (n = e.text.match(/^(.+?)を買った/))
    ? { tag: `買った`, id: t.get(n[1]) }
    : (n = e.text.match(/^研究：(.+?)が生まれた/))
      ? { tag: e.kind === `discovery` ? `大発見` : `研究`, id: t.get(n[1]) }
      : (n = e.text.match(/^(.+?)を出した/))
        ? { tag: `出した`, id: t.get(n[1]) }
        : (n = e.text.match(/^(.+?)で(.+?)を攻撃/))
          ? { tag: `攻撃`, id: t.get(n[1]) }
          : (n = e.text.match(/^(.+?)を破壊した/))
            ? { tag: `破壊`, id: t.get(n[1]) }
            : null;
}
function winChanceTimeline(e, t) {
  let n = e.s.players.length,
    r = {
      label: `終わり`,
      p: Array.from({ length: n }, (t, n) => +(n === e.s.winner)),
      logIdx: e.s.log.length,
      round: e.s.round,
      cur: -1,
      dp: e.s.players.map((e) => e.dp),
    };
  return e.s.finished && e.s.winner !== null ? [...t, r] : t;
}
function winChanceChanges(e, t) {
  let n = winChanceTimeline(e, t),
    r = [];
  for (let t = 1; t < n.length; t++) {
    let i = n[t - 1],
      a = n[t],
      o = Math.max(...a.p.map((e, t) => Math.abs(e - i.p[t])));
    r.push({
      k: t,
      start: i.logIdx,
      actor: i.cur,
      round: i.round,
      from: i.p,
      to: a.p,
      logs: e.s.log.slice(i.logIdx, a.logIdx),
      swing: o,
    });
  }
  return r;
}
function comebackText(e, t, n) {
  let r = e.s.winner ?? 0,
    i = (e) => e.indexOf(Math.max(...e)),
    a = 0;
  for (let e = 1; e < t.length; e++) i(t[e].p) !== i(t[e - 1].p) && a++;
  let o = Math.min(...t.map((e) => e.p[r])),
    s = t.find((e) => e.p[r] === o),
    c = t.length;
  for (let e = t.length - 1; e >= 0 && i(t[e].p) === r; e--) c = e;
  let l = c < t.length ? t[c].round + 1 : e.s.round;
  return o < 0.3 && s
    ? `${n(r)}は${s.round + 1}周目に勝率${percentOf(o)}%まで追いこまれましたが、${l}周目から流れを取りもどして逆転しました。`
    : a >= 3
      ? `有利と不利が${a}回入れかわる接戦でした。最後にリードを取ったのは${l}周目の${n(r)}です。`
      : c <= Math.max(2, t.length / 4)
        ? `${n(r)}が早い段階でリードを取り、そのまま押し切りました。`
        : `中盤までは互角でしたが、${l}周目から${n(r)}が前に出て、そのまま逃げ切りました。`;
}
function playstyleSummary(e) {
  let t = pointSources(e)
      .filter((e) => e[1] > 0)
      .sort((e, t) => t[1] - e[1]),
    n = [];
  if (t.length) {
    let [r, i] = t[0],
      a = `${PLAYSTYLE_TEXT[r]}（${r}で${i}点）`;
    (t[1] && t[1][1] >= e.dp * 0.25 && (a += `。${t[1][0]}（${t[1][1]}点）も合わせて使った`),
      n.push(a + `。`));
  }
  let r = e.bought.map((e) => getCard(e)).filter((e) => e.type !== `entropy`);
  if (r.length) {
    let e = r.reduce((e, t) => e + t.cost, 0) / r.length,
      t = [...r].sort((e, t) => t.cost - e.cost)[0];
    e >= 4.5
      ? n.push(
          `買ったカードは${r.length}枚。値段の高いカードを狙って、少ない枚数でデッキを強くしました（いちばんの買い物は「${t.name}」）。`,
        )
      : e <= 2.5
        ? n.push(`買ったカードは${r.length}枚。安いカードを多く買い、できることの数を増やしました。`)
        : n.push(
            `買ったカードは${r.length}枚。安いカードと高いカード（「${t.name}」など）を組み合わせてデッキを育てました。`,
          );
  } else n.push(`カードはほとんど買わず、はじめのデッキで戦いました。`);
  return (
    e.discovered.length &&
      n.push(`大発見「${e.discovered.map((e) => getCard(e).name).join(`」「`)}」を生み出しました。`),
    n.join(``)
  );
}
function describeScene(e, t, n) {
  let r = e.actor;
  if (r < 0) return ``;
  let i = e.logs
      .filter((e) => e.player === r)
      .map((e) => classifyLog(e, t))
      .filter((e) => !!e),
    a = e.logs
      .filter((e) => e.player === r && e.kind === `dp`)
      .reduce((e, t) => e + Number(t.text.match(/\+(\d+)点/)?.[1] ?? 0), 0),
    o = e.to[r] - e.from[r],
    c = [],
    l = i.filter((e) => e.tag === `大発見`),
    u = i.filter((e) => e.tag === `研究`),
    d = i.filter((e) => e.tag === `破壊`),
    f = i.filter((e) => e.tag === `買った` && e.id && getCard(e.id).cost >= 5),
    p = (e) => (e.id ? `「${getCard(e.id).name}」` : ``),
    m = e.logs.some((e) => e.player === r && e.kind === `discovery` && /点）/.test(e.text));
  if (
    (l.length
      ? c.push(
          m
            ? `大発見${l.map(p).join(``)}を生み出して、点が一気に伸びました`
            : `大発見${l.map(p).join(``)}を生み出しました（相手が先に見つけていたので、研究の点は入りませんでした）`,
        )
      : u.length && c.push(`研究で${u.map(p).join(``)}を作り、手札の力を高めました`),
    d.length && c.push(`相手の${d.map(p).join(``)}を壊して、相手の点の取り方をくずしました`),
    f.length && c.push(`${f.map(p).join(``)}を買って、デッキを強くしました（あとで効いてくる投資）`),
    a >= 3 && !l.length && c.push(`この番だけで+${a}点を取りました`),
    !c.length)
  ) {
    let e = i.filter((e) => e.tag === `買った`);
    e.length
      ? c.push(`${e.map(p).join(``)}を買って、次の番への準備を進めました`)
      : i.some((e) => e.tag === `出した`) && c.push(`カードを場に出して、点を取る形を整えました`);
  }
  let h = c.length ? `${n(r)}は${c.join(`。また、`)}。` : `${n(r)}はこの番、大きな動きができませんでした。`;
  o <= -0.08
    ? (h += `ただ、この番は点につながる形を作れず、相手に流れが傾きました。`)
    : o >= 0.15 && (h += `この一手で、勝率が${percentOf(e.from[r])}%から${percentOf(e.to[r])}%まで上がりました。`);
  let g = e.logs.filter((e) => e.player !== r && e.kind === `destroy`).length;
  return (g && (h += `相手の反撃で${g}枚が壊されました。`), h);
}
function chanceBandHTML(e, t) {
  return `<div class="hlband">${e.map((e, t) => `<i style="width:${(e * 100).toFixed(1)}%;background:${PLAYER_COLORS[t % 4]}"></i>`).join(``)}</div>
    <div class="hllab">${e.map((e, n) => `<span><em style="background:${PLAYER_COLORS[n % 4]}"></em>${escapeHTML(t(n))} <b>${percentOf(e)}%</b></span>`).join(``)}</div>`;
}
function chanceGraphHTML(e, t, n, r) {
  let i = (t) =>
      e
        .map((e, r) => `${((300 * r) / Math.max(1, n - 1)).toFixed(1)},${(4 + 52 * (1 - e.p[t])).toFixed(1)}`)
        .join(` `),
    a = e[0]?.p.length ?? 0;
  return `<svg class="hlspark" viewBox="0 0 300 60" role="img" aria-label="勝率の動き">${t ? `<rect x="${((300 * (t.k - 1)) / Math.max(1, n - 1) - 3).toFixed(1)}" y="0" width="${(300 / Math.max(1, n - 1) + 6).toFixed(1)}" height="60" class="hlmark"/>` : ``}<line x1="0" x2="300" y1="30" y2="30" class="wpg mid"/>${Array.from({ length: a }, (e, t) => `<polyline points="${i(t)}" fill="none" stroke="${PLAYER_COLORS[t % 4]}" stroke-width="${t === r ? 2.5 : 1.5}"/>`).join(``)}</svg>`;
}
function findDecider(e, t) {
  let n = (e) => e.indexOf(Math.max(...e)),
    r = -1;
  for (let i = e.length - 1; i >= 0; i--)
    if (n(e[i].from) !== t) {
      r = i;
      break;
    }
  if (r < 0) {
    let n = -1;
    e.forEach((e, i) => {
      let a = e.to[t] - e.from[t];
      e.actor >= 0 && a > n && ((n = a), (r = i));
    });
  }
  let i = e[Math.max(0, r)];
  return {
    decider: i,
    scenes: e
      .filter((e) => e !== i && e.actor >= 0)
      .sort((e, t) => t.swing - e.swing)
      .filter((e, t) => t < 3 || (t < 4 && e.swing >= 0.08))
      .sort((e, t) => e.k - t.k),
  };
}
function highlightScenes(e, t) {
  if (t.length < 2 || e.s.winner === null) return [];
  let { decider: n, scenes: r } = findDecider(winChanceChanges(e, t), e.s.winner),
    i = r.map((e, t) => ({ title: `大きく動いた場面 ${t + 1}（${e.round + 1}周目）`, k: e.k }));
  return (
    n && n.actor >= 0 && i.push({ title: `勝敗の決め手（${n.round + 1}周目）`, k: n.k }),
    i.sort((e, t) => e.k - t.k).map((e) => ({ title: e.title, logIdx: t[e.k - 1].logIdx }))
  );
}
function gameSummaryText(e, t, n, i = new Map()) {
  if (t.length < 2 || e.s.winner === null) return [];
  let a = cardIdsInGame(e),
    o = winChanceChanges(e, t),
    c = e.s.winner,
    l = winChanceTimeline(e, t),
    u = l.length,
    d = [],
    f = (e) =>
      [...new Set(e.bought)]
        .map((e) => getCard(e))
        .filter((e) => e.type !== `entropy`)
        .sort((e, t) => t.cost - e.cost)
        .slice(0, 3);
  d.push({
    title: `試合のまとめ`,
    html: `<p class="hlflow">${escapeHTML(comebackText(e, t, n))}</p>${chanceGraphHTML(l, null, u, c)}
      ${e.s.players
        .map(
          (
            e,
          ) => `<div class="hlplayer"><h3><em style="background:${PLAYER_COLORS[e.idx % 4]}"></em>${escapeHTML(n(e.idx))}${e.idx === c ? ` 👑` : ``}<b>${e.dp}点</b></h3>
        <p>${escapeHTML(playstyleSummary(e))}</p>${
          f(e).length
            ? `<div class="hlcards">${f(e)
                .map((e) => `<div>${miniCardHTML(e.id, {})}<small>主な買い物</small></div>`)
                .join(``)}</div>`
            : ``
        }</div>`,
        )
        .join(``)}`,
  });
  let { decider: p, scenes: m } = findDecider(o, c),
    h = (e, t) => {
      let o = e.logs
          .filter((t) => t.player === e.actor)
          .map((e) => classifyLog(e, a))
          .filter((e) => !!e?.id),
        s = new Set(),
        d = [`大発見`, `研究`, `買った`, `破壊`, `攻撃`, `出した`],
        f = o
          .filter((e) => {
            let t = e.tag + e.id;
            return !s.has(t) && (s.add(t), !0);
          })
          .sort((e, t) => d.indexOf(e.tag) - d.indexOf(t.tag))
          .slice(0, 6),
        p = e.logs
          .filter((e) =>
            [`buy`, `play`, `research`, `discovery`, `destroy`, `attack`, `dp`, `res`, `chain`].includes(
              e.kind ?? ``,
            ),
          )
          .slice(0, 7);
      return {
        title: t,
        html: `<p class="hlwhen">${e.round + 1}周目・${escapeHTML(n(e.actor))}の番</p>
        <div class="hlba"><div><small>この番の前</small>${chanceBandHTML(e.from, n)}</div><div><small>この番のあと</small>${chanceBandHTML(e.to, n)}</div></div>
        ${f.length ? `<div class="hlcards">${f.map((e) => `<div>${miniCardHTML(e.id, {})}<small>${e.tag}</small></div>`).join(``)}</div>` : ``}
        <p class="hltext">${escapeHTML(describeScene(e, a, n))}</p>
        ${i.get(e.start) ? `<div class="rpnote ${i.get(e.start).cls}"><b>${escapeHTML(i.get(e.start).head)}</b><div>${escapeHTML(i.get(e.start).body).replace(/\n/g, `<br>`)}</div></div>` : ``}
        ${p.length ? `<details class="hllog"><summary>この番の記録</summary><ul>${p.map((t) => `<li>${escapeHTML(t.player === e.actor ? `` : `（${n(t.player)}）`)}${escapeHTML(t.text)}</li>`).join(``)}</ul></details>` : ``}
        ${chanceGraphHTML(l, e, u, c)}`,
      };
    };
  return (
    m.forEach((e, t) => d.push(h(e, `大きく動いた場面 ${t + 1}`))),
    p && p.actor >= 0
      ? d.push(h(p, `勝敗の決め手`))
      : p &&
        d.push({
          title: `勝敗の決め手`,
          html: `<p class="hltext">${escapeHTML(n(c))}が${e.s.round}周目に勝ちを決めました。</p>${chanceGraphHTML(l, p, u, c)}`,
        }),
    d
  );
}
function highlightHTML(e, t) {
  let n = e[t],
    r = e.map((e, n) => `<i class="${n === t ? `on` : ``}"></i>`).join(``);
  return `<div class="sheet hlsheet"><div class="hlhead"><span class="hlno">${t + 1} / ${e.length}</span><h2>🎬 ${escapeHTML(n.title)}</h2></div>
    <div class="hlbody">${n.html}</div>
    <div class="hldots">${r}</div>
    <div class="acts"><button class="btn sub" data-a="hlprev"${t === 0 ? ` disabled` : ``}>← 前へ</button>${t < e.length - 1 ? `<button class="btn" data-a="hlnext">次へ →</button>` : `<button class="btn" data-a="hlclose">閉じる</button>`}</div></div>`;
}
var GAME_RECORD_QUEUE_KEY = `pl-gamerec-q`;
function turnFeatures(e) {
  return {
    r: e.s.round,
    cur: e.cur.idx,
    f: e.s.players.map((t) => featureVector(e, t.idx).map((e) => Math.round(e * 1e3) / 1e3)),
  };
}
function buildGameRecord(e, t) {
  return {
    v: RULES_VERSION,
    build: t.build,
    mode: t.mode,
    user: t.user,
    fields: e.s.fields ?? [],
    rounds: e.s.round,
    winner: e.s.winner,
    order: e.s.order,
    target: e.s.params.target,
    seats: e.s.players.map((e) => ({
      name: e.name,
      human: t.humans.includes(e.idx),
      dp: e.dp,
      resigned: !!e.resigned,
      parts: {
        measure: e.measureDp ?? 0,
        destroy: e.destroyDp ?? 0,
        research: e.researchDp ?? 0,
        theme: e.themeDp ?? 0,
        paper: e.paperDp ?? 0,
      },
      bought: e.bought,
      discovered: e.discovered,
      research: e.researchCount,
      deck: [...e.deck, ...e.hand, ...e.discard, ...e.played, ...e.field.map((e) => e.card)],
    })),
    log: e.s.log.filter((e) => e.kind !== `info`).map((e) => [e.round, e.player, e.kind ?? ``, e.text]),
    snaps: t.snaps,
  };
}
function loadRecordQueue() {
  try {
    return JSON.parse(localStorage.getItem(GAME_RECORD_QUEUE_KEY) ?? `[]`);
  } catch {
    return [];
  }
}
function saveRecordQueue(e) {
  try {
    localStorage.setItem(GAME_RECORD_QUEUE_KEY, JSON.stringify(e.slice(-30)));
  } catch {
    try {
      localStorage.setItem(GAME_RECORD_QUEUE_KEY, JSON.stringify(e.slice(-5)));
    } catch {}
  }
}
var sendingRecords = !1;
// 送るのは、同時には1つのタブだけ（2つのタブが同じ記録を2回送らないように）
async function flushRecordQueue() {
  if (navigator.locks?.request && !flushRecordQueue.inLock)
    return navigator.locks.request(`${GAME_RECORD_QUEUE_KEY}-send`, { ifAvailable: !0 }, async (l) => {
      if (!l) return;
      flushRecordQueue.inLock = !0;
      try {
        await flushRecordQueue();
      } finally {
        flushRecordQueue.inLock = !1;
      }
    });
  if (!sendingRecords && navigator.onLine) {
    sendingRecords = !0;
    try {
      let e = loadRecordQueue();
      for (; e.length;) {
        let { error: t } = await supabase.rpc(`submit_game`, { p_rec: e[0] });
        if (t) break;
        // 送った1件だけを外す（その間にほかのタブが足した記録は残す）
        let sent = JSON.stringify(e[0]),
          drop = () => {
            let q = loadRecordQueue(),
              i = q.findIndex((r) => JSON.stringify(r) === sent);
            (i >= 0 && q.splice(i, 1), saveRecordQueue(q), (e = q));
          };
        navigator.locks?.request ? await navigator.locks.request(GAME_RECORD_QUEUE_KEY, drop) : drop();
      }
    } catch {
    } finally {
      sendingRecords = !1;
    }
  }
}
// 2つのラボ・2つのタブから同時に書いても記録がなくならないように、読む・足す・書くをロックの中で1つずつ（lab-split2【9-9】）
function queueGameRecord(e) {
  let add = () => {
    let t = loadRecordQueue();
    (t.push(e), saveRecordQueue(t));
  };
  navigator.locks?.request
    ? navigator.locks.request(GAME_RECORD_QUEUE_KEY, add).then(flushRecordQueue, () => (add(), flushRecordQueue()))
    : (add(), flushRecordQueue());
}
var recordSenderStarted = !1;
function startRecordSender() {
  recordSenderStarted ||
    ((recordSenderStarted = !0),
    window.addEventListener(`online`, () => {
      flushRecordQueue();
    }),
    setTimeout(() => {
      flushRecordQueue();
    }, 5e3));
}
var ICON_PATHS = {
  bolt: `<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/>`,
  flask: `<path d="M9 2h6v2h-1v5l5 9a3 3 0 0 1-2.6 4.5H7.6A3 3 0 0 1 5 18l5-9V4H9z" fill="currentColor" opacity=".22"/><path d="M9 2h6M10 4v5l-5 9a3 3 0 0 0 2.6 4.5h8.8A3 3 0 0 0 19 18l-5-9V4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 15h10" stroke="currentColor" stroke-width="2"/>`,
  check: `<path d="M4 12.5 9.5 18 20 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  book: `<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  scroll: `<path d="M6 3h11a2 2 0 0 1 2 2v13H8a2 2 0 0 0 0 4H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 8h7M8 12h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  close: `<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`,
  star: `<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="currentColor"/>`,
  ruler: `<rect x="2" y="8" width="20" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 8v4M10 8v3M14 8v4M18 8v3" stroke="currentColor" stroke-width="2"/>`,
  cards: `<rect x="7" y="3" width="12" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 6v13a2 2 0 0 0 2 2h9" fill="none" stroke="currentColor" stroke-width="2"/>`,
  cart: `<path d="M3 4h2l2.4 11h10.2L20 7H6.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9" cy="19" r="1.6" fill="currentColor"/><circle cx="17" cy="19" r="1.6" fill="currentColor"/>`,
  swords: `<path d="M4 4l10 10M14 18l4-4M16 16l4 4M20 4 10 14M10 18l-4-4M8 16l-4 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  clock: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 7v5l3 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  undo: `<path d="M9 5 4 10l5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 10h10a6 6 0 0 1 0 12h-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
  law: `<path d="M12 3v18M5 7h14M7 7l-3 7a3.5 3.5 0 0 0 6 0zM17 7l-3 7a3.5 3.5 0 0 0 6 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  atom: `<g fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/></g><circle cx="12" cy="12" r="2" fill="currentColor"/>`,
  globe: `<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
  gear: `<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  cap: `<path d="M12 4 1.5 9 12 14l10.5-5z" fill="currentColor"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M21 9.5v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  play: `<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>`,
  plus: `<path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
  arrow: `<path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  robot: `<rect x="4" y="7" width="16" height="12" rx="3" fill="currentColor"/><circle cx="9" cy="13" r="1.8" fill="#fff"/><circle cx="15" cy="13" r="1.8" fill="#fff"/><path d="M12 3v4" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="3" r="1.5" fill="currentColor"/>`,
  crown: `<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor"/>`,
  target: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>`,
  hand: `<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11V4a1.5 1.5 0 0 1 3 0v7V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 0 1 2.6-1.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`,
  dex: `<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 3v18" stroke="currentColor" stroke-width="2"/><path d="M14 8.5l.9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z" fill="currentColor"/>`,
  pad: `<rect x="2" y="7" width="20" height="11" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 10.5v4M5 12.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.5" cy="11.5" r="1.3" fill="currentColor"/><circle cx="18" cy="14" r="1.3" fill="currentColor"/>`,
  news: `<path d="M3 10v4h3l7 4V6L6 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  medal: `<path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z" fill="currentColor" opacity=".55"/><circle cx="12" cy="15" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 12l1 2h2l-1.6 1.3.6 2.2-2-1.3-2 1.3.6-2.2L9 14h2z" fill="currentColor"/>`,
  phone: `<rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 18.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
};
function iconSVG(e, t = 20) {
  return `<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[e] ?? ``}</svg>`;
}
var EMOJI_TO_ICON = {
    "⚡": `bolt`,
    "🧪": `flask`,
    "✓": `check`,
    "📜": `scroll`,
    "📘": `book`,
    "🛒": `cart`,
    "📚": `cards`,
    "📏": `ruler`,
    "⚔": `swords`,
    "🌐": `globe`,
    "🌍": `globe`,
    "📖": `dex`,
    "🎓": `cap`,
    "🕹": `pad`,
    "👑": `crown`,
    "🎯": `target`,
    "✋": `hand`,
    "📲": `phone`,
    "★": `star`,
  },
  EMOJI_PATTERN = RegExp(`(${Object.keys(EMOJI_TO_ICON).join(`|`)})\uFE0F?`, `g`);
function replaceEmoji(e) {
  return e.replace(EMOJI_PATTERN, (e, t) => iconSVG(EMOJI_TO_ICON[t], 16));
}
var DECKS_KEY = `pl-decks`;
function deckNameFor(e, t, n) {
  let r = t.trim();
  if (!r)
    for (let t = 1; ; t++) {
      let r = `${FIELD_NAMES[e] ?? e}デッキ${t}`;
      if (!n.includes(r)) return r;
    }
  if (!n.includes(r)) return r;
  let i = r.replace(/\d+$/, ``);
  for (let e = 2; ; e++) {
    let t = `${i}${e}`;
    if (!n.includes(t)) return t;
  }
}
// 2026-12-25：最初のデッキに入れられなくなった常設カード（条件つきダメージの6枚）は、保存したデッキの中で電池に置きかえる
var NO_DECK_SINCE_1225 = [`S53`, `S54`, `S60`, `S61`, `S65`, `S66`],
  deckFixNotes = [];
function loadDecks() {
  let e;
  try {
    e = JSON.parse(localStorage.getItem(DECKS_KEY) ?? `{}`);
  } catch {
    return {};
  }
  let fixed = !1;
  for (let [f, n] of Object.entries(e))
    for (let r of n.list ?? []) {
      let gone = (r.cards ?? []).filter((c) => NO_DECK_SINCE_1225.includes(c));
      gone.length &&
        ((r.cards = r.cards.map((c) => (NO_DECK_SINCE_1225.includes(c) ? `N01` : c))),
        (fixed = !0),
        deckFixNotes.push(`${FIELD_NAMES[f] ?? f}の「${r.name}」：${[...new Set(gone)].map((c) => getCard(c).name).join(`・`)}を電池にしました`));
    }
  fixed && saveDecks(e);
  for (let [t, n] of Object.entries(e)) {
    let e = [];
    for (let r of n.list ?? [])
      ((r.name = deckNameFor(
        t,
        /^(.+)のデッキ$/.test(r.name) && FIELD_NAMES[t] && r.name === `${FIELD_NAMES[t]}のデッキ` ? `` : r.name,
        e,
      )),
        e.push(r.name));
  }
  return e;
}
function saveDecks(e) {
  try {
    localStorage.setItem(DECKS_KEY, JSON.stringify(e));
  } catch {}
}
function deckProblem(e, t) {
  if (t.length !== 10) return `10枚にしてください（今${t.length}枚）`;
  let n = starterCardLimits(e),
    r = {};
  for (let e of t) r[e] = (r[e] ?? 0) + 1;
  for (let [e, t] of Object.entries(r)) {
    if (!(e in n)) return `入れられないカードがあります`;
    if (t > n[e]) return `枚数の上限をこえています`;
  }
  return deckComboProblem(e, t);
}
function selectedDeck(e) {
  let t = loadDecks()[e],
    n = t?.list[t.sel] ?? t?.list[0];
  return n && !deckProblem(e, n.cards) ? [...n.cards] : null;
}
function selectedDecks(e) {
  let t = {};
  for (let n of e) {
    let e = selectedDeck(n);
    e && (t[n] = e);
  }
  return t;
}
function saveDeck(e, t, n) {
  let r = loadDecks(),
    i = (r[e] ??= { list: [], sel: 0 }),
    a = i.list.filter((e, n) => n !== t).map((e) => e.name);
  if (((n = { ...n, name: deckNameFor(e, n.name, a) }), t >= 0 && t < i.list.length)) i.list[t] = n;
  else {
    if (i.list.length >= 3) return;
    (i.list.push(n), (i.sel = i.list.length - 1));
  }
  saveDecks(r);
}
function deleteDeck(e, t) {
  let n = loadDecks(),
    r = n[e];
  r && (r.list.splice(t, 1), (r.sel = Math.max(0, Math.min(r.sel, r.list.length - 1))), saveDecks(n));
}
function selectDeck(e, t) {
  let n = loadDecks();
  n[e] && ((n[e].sel = t), saveDecks(n));
}
var LocalDecider = class {
    s;
    player;
    local;
    constructor(e, t, n) {
      ((this.s = e), (this.player = t), (this.local = n));
    }
    async next(e) {
      let t = this.s.decQ.get(this.player) ?? [];
      if (t.length) return t.shift();
      this.s.choosing.add(this.player);
      try {
        if (this.s.controls(this.player)) {
          if (this.s.replaying) {
            (this.s.ownAskDuringReplay(), await this.s.liveReady);
            let e = this.s.decQ.get(this.player) ?? [];
            if (e.length) return e.shift();
          }
          let t = await e();
          await this.s.send({ t: `dec`, p: this.player, v: t });
        }
        return await this.s.waitDecision(this.player);
      } finally {
        this.s.choosing.delete(this.player);
      }
    }
    async chooseTarget(e, t, n, r, i) {
      let a = await this.next(async () => (await this.local.chooseTarget(e, t, n, r, i))?.uid ?? null);
      return a === null ? null : (n.find((e) => e.uid === a) ?? null);
    }
    chooseHand(e, t, n, r) {
      return this.next(() => this.local.chooseHand(e, t, n, r));
    }
    chooseOpponent(e, t, n, r) {
      return this.next(() => this.local.chooseOpponent(e, t, n, r));
    }
    chooseState(e, t, n, r, i) {
      return this.next(() => this.local.chooseState(e, t, n, r, i));
    }
    wantsCancel(e, t, n, r) {
      return this.next(() => this.local.wantsCancel(e, t, n, r));
    }
    wantsCage(e, t, n, r) {
      return this.next(() => this.local.wantsCage(e, t, n, r));
    }
    choosePlacement(e, t, n) {
      return this.next(() =>
        this.local.choosePlacement
          ? this.local.choosePlacement(e, t, n)
          : Promise.resolve({ pole: `N`, pos: e.p(t).field.length }),
      );
    }
    chooseStore(e, t, n, r) {
      return this.next(() =>
        this.local.chooseStore ? this.local.chooseStore(e, t, n, r) : Promise.resolve(!1),
      );
    }
    chooseKeep(e, t, n) {
      return this.next(() =>
        this.local.chooseKeep ? this.local.chooseKeep(e, t, n) : Promise.resolve(null),
      );
    }
    chooseShield(e, t, n, r) {
      return this.next(() =>
        this.local.chooseShield ? this.local.chooseShield(e, t, n, r) : Promise.resolve(null),
      );
    }
    chooseOption(e, t, n, r, i) {
      return this.next(() =>
        this.local.chooseOption ? this.local.chooseOption(e, t, n, r, i) : Promise.resolve(0),
      );
    }
  },
  OnlineRoom = class e {
    code;
    room;
    myIdx = -1;
    away = new Set();
    game = null;
    channel = null;
    rows = new Map();
    routed = new Set();
    applied = 0;
    decQ = new Map();
    decWait = new Map();
    replaying = !1;
    starting = !1;
    processing = !1;
    cpuSeats = new Map();
    cpuDriving = !1;
    cpuRid = new Map();
    cpuFace(e) {
      return this.cpuRid.get(e);
    }
    waiters = [];
    onChange = () => {};
    onRoom = () => {};
    onApplied = () => {};
    series = null;
    gameIdx = 0;
    recorded = new Set();
    deciders = [];
    onNewGame = null;
    holdCpu = !1;
    choosing = new Set();
    get seriesNeed() {
      return Number(/\|series=(\d)/.exec(this.room.seed)?.[1] ?? 1);
    }
    get target() {
      return Number(/\|target=(\d+)/.exec(this.room.seed)?.[1] ?? 24);
    }
    askPref = null;
    showOrder = null;
    constructor(e) {
      ((this.code = e.code),
        (this.room = e),
        (this.liveReady = new Promise((e) => {
          this.markLive = e;
        })));
    }
    present = new Set();
    presentUids = new Set();
    absentSince = new Map();
    myUid = w()?.uid ?? null;
    seatHere(e) {
      return this.present.has(e.cid) || (!!e.uid && this.presentUids.has(e.uid));
    }
    mine(e) {
      return e.cid === clientId() || (!!e.uid && e.uid === this.myUid);
    }
    presenceOk = !1;
    static DROP_SEC = 90;
    isAbsent(e) {
      let t = this.room.players[e];
      if (!t || this.mine(t)) return !1;
      let n = this.absentSince.get(t.cid);
      return n !== void 0 && Date.now() - n > 5e3;
    }
    droppedSeats() {
      if (!this.presenceOk) return [];
      let t = Date.now(),
        n = clientId();
      return this.present.has(n)
        ? this.room.players
            .map((e, t) => ({ pl: e, i: t }))
            .filter(
              ({ pl: n }) =>
                !this.mine(n) &&
                this.absentSince.has(n.cid) &&
                t - this.absentSince.get(n.cid) > e.DROP_SEC * 1e3,
            )
            .map(({ i: e }) => e)
        : [];
    }
    deckMap = new Map();
    ensureDeck = null;
    decksFor(e, t) {
      return Array.from({ length: t }, (t, n) => {
        let r = this.deckMap.get(n)?.[e];
        return r && !deckProblem(e, r) ? r : null;
      });
    }
    async exchangeDecks(e) {
      let t = (e) => e.map((e) => e.payload);
      this.myIdx >= 0 &&
        !t(e).some((e) => e.t === `decks` && e.idx === this.myIdx) &&
        (await this.send({ t: `decks`, idx: this.myIdx, decks: selectedDecks(CARD_FIELD_IDS) }));
      let n = this.room.players.length;
      for (let e = 0; e < 360; e++) {
        let e = await fetchActions(this.code);
        for (let n of t(e)) n.t === `decks` && this.deckMap.set(n.idx, n.decks ?? {});
        if (Array.from({ length: n }, (e, t) => t).every((e) => this.deckMap.has(e))) return;
        await new Promise((e) => setTimeout(e, 500));
      }
    }
    liveReady;
    markLive = () => {};
    ownAsk = null;
    ownAskDuringReplay() {
      this.ownAsk?.();
    }
    get isHost() {
      if (this.room.host === clientId()) return !0;
      let e = this.room.players.find((e) => e.cid === this.room.host);
      if (!e?.uid || e.uid !== this.myUid || !this.presenceOk || this.present.has(e.cid)) return !1;
      let t = clientId();
      return ![...this.present].some(
        (n) =>
          n !== t &&
          n !== e.cid &&
          n < t &&
          this.room.players.every((e) => e.cid !== n) &&
          this.sameUidPresent(n),
      );
    }
    sameUidKeys = new Map();
    sameUidPresent(e) {
      return this.sameUidKeys.get(e) === this.myUid;
    }
    get timeLimit() {
      return Number(/\|time=(\d+)/.exec(this.room.seed)?.[1] ?? 0);
    }
    async catchUp() {
      try {
        for (let e of await fetchActionsAfter(this.code, Math.max(this.applied, ...this.rows.keys(), 0))) this.receive(e);
      } catch {}
    }
    controls(e) {
      return e === this.myIdx || (this.isHost && this.cpuSeats.has(e));
    }
    listen() {
      this.channel = subscribeRoom(
        this.code,
        (e) => {
          ((this.room = e), this.onRoom(e));
        },
        (e) => this.receive(e),
        (e) => {
          let t = Date.now();
          ((this.presenceOk = !0),
            (this.present = new Set(e.map((e) => e.split(`~`)[0]))),
            (this.presentUids = new Set(e.map((e) => e.split(`~`)[1] ?? ``).filter(Boolean))),
            (this.sameUidKeys = new Map(e.map((e) => [e.split(`~`)[0], e.split(`~`)[1] ?? ``]))));
          for (let e of this.room.players)
            this.seatHere(e)
              ? this.absentSince.delete(e.cid)
              : this.absentSince.has(e.cid) || this.absentSince.set(e.cid, t);
        },
      );
    }
    close() {
      (this.channel && this.channel.unsubscribe(), (this.channel = null));
    }
    async refreshRoom() {
      let e = await fetchRoom(this.code);
      e && ((this.room = e), this.onRoom(e));
    }
    async decideOrder(e, t, n) {
      let r = (e) => e.map((e) => e.payload),
        i = (e) => r(e).find((e) => e.t === `order` && e.g === void 0);
      if (i(n)) return i(n).order;
      let a = e.length,
        o = this.room.players.length,
        s = t.fieldsFixed?.length || a !== 2 ? seatStartJ(a, t) : [];
      if (this.myIdx >= 0 && !r(n).some((e) => e.t === `pref` && e.g === void 0 && e.idx === this.myIdx)) {
        let e = this.askPref ? await this.askPref(a, s, 15) : -1;
        await this.send({ t: `pref`, idx: this.myIdx, pos: e });
      }
      let c = (e) => {
        let t = new Map();
        for (let n of r(e)) n.t === `pref` && n.g === void 0 && t.set(n.idx, n.pos);
        return t;
      };
      if (this.isHost) {
        let t = n;
        for (let n = 0; n < 50 && ((t = await fetchActions(this.code)), !i(t)); n++) {
          let n = c(t);
          if (
            e
              .map((e, t) => (t < o || !/（Lv\.\d+）$/.test(e) ? t : -1))
              .filter((e) => e >= 0)
              .every((e) => n.has(e))
          )
            break;
          await new Promise((e) => setTimeout(e, 500));
        }
        if (!i(t)) {
          let n = c(t),
            r = e.map((e, t) => (n.has(t) ? n.get(t) : t < o ? -1 : randomPreference(a))),
            i = resolveTurnOrder(r, Math.random);
          await this.send({ t: `order`, order: i.order, steps: i.steps, prefs: r });
        }
      }
      for (let t = 0; t < 80; t++) {
        let t = i(await fetchActions(this.code));
        if (t)
          return (
            this.showOrder && (await this.showOrder(e, t.prefs, { order: t.order, steps: t.steps })),
            t.order
          );
        await new Promise((e) => setTimeout(e, 500));
      }
    }
    // 物性の2人対戦（オンライン）：派の希望を送り合い、部屋を作った人（host）が決めて送る。CPU の希望はランダム。
    // 決まった派 [席0, 席1] を返す。やりとりできなかったときは null（対戦の種からランダムに決まる）
    async decideFaction(e, n) {
      let r = (e) => e.map((e) => e.payload),
        i = (e) => r(e).find((e) => e.t === `faction` && e.g === void 0);
      if (i(n)) return i(n).fac;
      let o = this.room.players.length;
      if (this.myIdx >= 0 && !r(n).some((e) => e.t === `facpref` && e.g === void 0 && e.idx === this.myIdx)) {
        let e = this.askFac ? await this.askFac(15) : null;
        await this.send({ t: `facpref`, idx: this.myIdx, fac: e });
      }
      let c = (e) => {
        let t = new Map();
        for (let n of r(e)) n.t === `facpref` && n.g === void 0 && t.set(n.idx, n.fac);
        return t;
      };
      if (this.isHost) {
        let t = n;
        for (let n = 0; n < 50 && ((t = await fetchActions(this.code)), !i(t)); n++) {
          let e = c(t);
          if ([0, 1].every((t) => t >= o || e.has(t))) break;
          await new Promise((e) => setTimeout(e, 500));
        }
        if (!i(t)) {
          let e = c(t),
            n = [0, 1].map((t) => (e.has(t) ? e.get(t) : t < o ? null : Math.random() < 0.5 ? `cold` : `hot`)),
            r = resolveFactions(n, Math.random);
          await this.send({ t: `faction`, fac: r.fac, spin: r.spin, prefs: n });
        }
      }
      for (let t = 0; t < 80; t++) {
        let t = i(await fetchActions(this.code));
        if (t) return (this.showFac && (await this.showFac(e, t.prefs, t)), t.fac);
        await new Promise((e) => setTimeout(e, 500));
      }
      return null;
    }
    async startGame(e) {
      let t = await fetchActions(this.code);
      for (let e = 0; e < 40 && !t.some((e) => e.payload.t === `setup`); e++)
        (await new Promise((e) => setTimeout(e, 500)), (t = await fetchActions(this.code)));
      let n = (t.map((e) => e.payload).find((e) => e.t === `setup`)?.cpus ?? []).slice(
          0,
          Math.max(0, 4 - this.room.players.length),
        ),
        r = [...this.room.players.map((e) => e.name), ...n.map((e) => e.name)];
      ((this.myIdx = this.room.players.findIndex((e) => e.cid === clientId())),
        this.myIdx < 0 &&
          this.myUid &&
          (this.myIdx = this.room.players.findIndex((e) => e.uid === this.myUid)),
        n.forEach((e, t) => {
          let n = /\|field=(\w+)/.exec(this.room.seed)?.[1],
            r =
              n && n !== `random` && n !== `mix`
                ? createCpu(e.tier ?? DIFFICULTY_TO_LEVEL[e.level] ?? 2, researcherById(e.rid ?? ``)?.style ?? {}, n)
                : createCpu(e.tier ?? DIFFICULTY_TO_LEVEL[e.level] ?? 4, researcherById(e.rid ?? ``)?.style ?? {});
          (r.setPlan(e.rid, researcherById(e.rid ?? ``)?.style),
            this.cpuSeats.set(this.room.players.length + t, r),
            e.rid && this.cpuRid.set(this.room.players.length + t, e.rid));
        }));
      let i = r.map((t, n) => new LocalDecider(this, n, this.cpuSeats.get(n) ?? e(n)));
      this.deciders = i;
      let a = /\|field=(\w+)/.exec(this.room.seed)?.[1] ?? `random`,
        o = this.seriesNeed > 1 ? hashText(this.room.seed, r.length) : a;
      this.seriesNeed > 1 &&
        (this.series = {
          need: this.seriesNeed,
          n: r.length,
          names: [...r],
          rids: r.map((e, t) => this.cpuRid.get(t) ?? null),
          games: [],
          nextField: o,
          done: !1,
        });
      let s =
          o === `mix`
            ? { fieldsPerGame: 3, subset: 0 }
            : o === `random`
              ? { fieldsPerGame: 1 }
              : { fieldsFixed: [o] },
        c = await this.decideOrder(r, s, t),
        l =
          s.fieldsFixed?.[0] ??
          Game.create(r, this.room.seed, i, { ...s, startOrder: c, target: this.target }).s.fields?.[0] ??
          `mech`;
      t = await fetchActions(this.code);
      let fc = l === `solid` && r.length === 2 && o !== `mix` ? await this.decideFaction(r, t) : null;
      fc && (t = await fetchActions(this.code));
      let u = t.some((e) => e.payload.t === `decks` && e.payload.idx === this.myIdx);
      (this.myIdx >= 0 && !u && this.ensureDeck && o !== `mix` && !selectedDeck(l) && (await this.ensureDeck(l)),
        await this.exchangeDecks(t),
        (t = await fetchActions(this.code)));
      let d = Game.create(r, this.room.seed, i, {
        ...s,
        startOrder: c,
        target: this.target,
        decks: this.decksFor(l, r.length),
        ...(fc ? { factions: fc } : {}),
      });
      this.replaying = !0;
      for (let e of t) this.receive(e, !0);
      (await d.begin(), (this.game = d));
      let f = new Promise((e) => {
          this.ownAsk = e;
        }),
        p = this.process().then(() => {
          ((this.replaying = !1), this.driveCpu());
        });
      return (await Promise.race([p, f]), (this.ownAsk = null), d);
    }
    waitDecision(e) {
      let t = this.decQ.get(e) ?? [];
      return t.length ? Promise.resolve(t.shift()) : new Promise((t) => this.decWait.set(e, t));
    }
    receive(e, t = !1) {
      if (this.rows.has(e.seq)) return;
      this.rows.set(e.seq, e);
      let n = e.payload;
      if (n.t === `dec` && !this.routed.has(e.seq)) {
        this.routed.add(e.seq);
        let t = n.p,
          r = this.decWait.get(t);
        if (r) (this.decWait.delete(t), r(n.v));
        else {
          let e = this.decQ.get(t) ?? [];
          (e.push(n.v), this.decQ.set(t, e));
        }
      }
      t || this.process();
    }
    nextSeq() {
      let e = 0;
      for (let t of this.rows.keys()) e = Math.max(e, t);
      return e + 1;
    }
    async send(e) {
      for (let t = 0; t < 4; t++)
        try {
          let t = this.nextSeq();
          return (await insertAction(this.code, t, e), this.receive({ seq: t, cid: clientId(), payload: e }), t);
        } catch (e) {
          let n = await fetchActions(this.code);
          for (let e of n) this.receive(e, !0);
          if (t === 3) throw e;
        }
      return -1;
    }
    waitApplied(e) {
      return this.applied >= e
        ? Promise.resolve()
        : new Promise((t) => this.waiters.push({ seq: e, res: t }));
    }
    async driveCpu() {
      let e = this.game;
      if (!e || !this.isHost || this.cpuDriving || this.replaying || this.processing || this.holdCpu) return;
      let t = this.cpuSeats.get(e.cur.idx);
      if (!t || e.s.finished) return;
      this.cpuDriving = !0;
      let n = e.cur.idx,
        r = e.s.round,
        i = Promise.resolve(),
        a = (e) =>
          (i = i.then(async () => {
            let t = await this.send({ ...e, cpu: n });
            t > 0 && (await this.waitApplied(t));
          })),
        o = new Proxy(e, {
          get: (e, t, r) => {
            switch (t) {
              case `play`:
                return (e) => a({ t: `play`, i: e });
              case `buy`:
                return (e, t) => a({ t: `buy`, from: e, i: t });
              case `trashFromHand`:
                return (e) => a({ t: `trash`, i: e }).then(() => !0);
              case `research`:
                return async (t, n) => {
                  let r = (t) =>
                    t.zone === `hand`
                      ? e.cur.hand[t.index]
                      : t.zone === `field`
                        ? e.cur.field[t.index]?.card
                        : e.cur.discard[t.index];
                  return (
                    await a({
                      t: `research`,
                      a: { zone: t.zone, index: t.index },
                      b: { zone: n.zone, index: n.index },
                      ia: r(t),
                      ib: r(n),
                    }),
                    e.cur.lastResearched ?? ``
                  );
                };
              case `attack`:
                return (e, t) => a({ t: `attack`, u: e, tgt: t });
              case `measure`:
                return (e) => a({ t: `measure`, u: e });
              case `chargeUnit`:
                return (e, t) => a({ t: `charge`, u: e, k: t });
              case `chargeToJ`:
                return (e) => a({ t: `conv`, k: e }).then(() => !0);
              case `resBoost`:
                return (e, t, n) => a({ t: `resb`, u: e, kind: t, k: n });
              case `exciteJ`:
                return (e) => a({ t: `exc`, u: e });
              case `emit`:
                return (e, t) => a({ t: `emit`, u: e, k: t });
              case `scrapUnit`:
                return (e) => a({ t: `scrap`, u: e });
              case `inFilter`:
                return (e) => a({ t: `inf`, u: e });
              case `inJarRelease`:
                return (e) => a({ t: `inj`, u: e });
              // 電気化学：つなぐ・充電・実験台の1枚の金属どうしで組む
              case `ecConnect`:
                return (e) => a({ t: `ecc`, u: e });
              case `sgCut`:
                return (e, t) => a({ t: `sgc`, u: e, o: t });
              case `sgDecompose`:
                return (e) => a({ t: `sgd`, u: e });
              case `ecCharge`:
                return (e, t) => a({ t: `ecg`, u: e, k: t });
              case `ecJoin`:
                return (e, t) => a({ t: `ecj`, u: e, v: t });
              case `hasten`:
                return () => a({ t: `hasten` }).then(() => !0);
              case `endTurn`:
                return () => a({ t: `end`, who: n });
            }
            let i = Reflect.get(e, t, r);
            return typeof i == `function` ? i.bind(e) : i;
          },
        });
      try {
        (await new Promise((e) => setTimeout(e, 400)),
          e.cur.idx === n &&
            e.s.round === r &&
            !e.s.finished &&
            (await t.takeTurn(o), e.cur.idx === n && !e.s.finished && (await a({ t: `end`, who: n }))));
      } catch (t) {
        (console.error(`cpu turn failed`, t),
          e.cur.idx === n && !e.s.finished && (await a({ t: `end`, who: n }).catch(() => {})));
      } finally {
        this.cpuDriving = !1;
      }
      this.driveCpu();
    }
    async process() {
      if (!this.processing && this.game) {
        this.processing = !0;
        try {
          for (;;) {
            let e = this.rows.get(this.applied + 1);
            if (!e) break;
            this.applied += 1;
            let t = e.payload,
              n = this.room.players.findIndex((t) => t.cid === e.cid);
            if (t.t === `away`) (t.on ? this.away.add(t.idx) : this.away.delete(t.idx), this.onChange());
            else if (
              (n >= 0 && t.cpu === void 0 && this.away.delete(n) && this.onChange(),
              t.t !== `dec` && t.t !== `over`)
            ) {
              if (t.t === `nextgame`) (await this.beginNext(t), this.onApplied(t, e), this.onChange());
              else {
                try {
                  await this.apply(t);
                } catch (e) {
                  console.error(`apply failed`, t, e);
                }
                (this.recordIfDone(), this.onApplied(t, e), this.onChange());
              }
            }
          }
        } finally {
          ((this.processing = !1), this.onChange());
          let e = this.waiters.filter((e) => this.applied >= e.seq);
          ((this.waiters = this.waiters.filter((e) => this.applied < e.seq)),
            e.forEach((e) => e.res()),
            this.replaying || this.driveCpu());
        }
      }
    }
    recordIfDone() {
      let e = this.game,
        t = this.series;
      if (!e || !t || !e.s.finished || e.s.voided || this.recorded.has(this.gameIdx)) return;
      (this.recorded.add(this.gameIdx),
        recordSeriesGame(
          t,
          t.nextField ?? (e.s.fields ?? [`mech`])[0],
          e.s.winner ?? 0,
          e.s.players.map((e) => e.dp),
          e.s.players.filter((e) => e.surrendered).map((e) => e.idx),
        ));
      let n = e.s.players.find((e) => e.resigned);
      n && ((t.forfeit = { loser: n.idx, winner: e.s.winner ?? 0 }), (t.done = !0));
    }
    async beginNext(e) {
      let t = this.series;
      if (!t || !this.game) return;
      this.recordIfDone();
      let n = e.k,
        r = e.field;
      t.nextField = r;
      let i = Game.create(t.names, `${this.room.seed}#g${n}`, this.deciders, {
        ...(e.factions ? { factions: e.factions } : {}),
        fieldsFixed: [r],
        startOrder: e.order,
        target: this.target,
        decks: this.decksFor(r, t.names.length),
      });
      ((this.gameIdx = n),
        this.replaying || (this.holdCpu = !0),
        (this.game = i),
        await i.begin(),
        this.onNewGame?.(i, e));
    }
    async sendPick(e) {
      await this.send({ t: `spick`, k: this.gameIdx + 1, field: e });
    }
    async betweenGames(e, t, n, fp = null) {
      let r = (e) => e.map((e) => e.payload),
        i = await fetchActions(this.code);
      if (
        r(i).some((t) => t.t === `nextgame` && t.k === e) ||
        (n !== null &&
          this.myIdx >= 0 &&
          !r(i).some((t) => t.t === `pref` && t.g === e && t.idx === this.myIdx) &&
          (await this.send({ t: `pref`, g: e, idx: this.myIdx, pos: n, fac: fp })),
        !this.isHost || !this.series)
      )
        return;
      let a = this.room.players.length,
        o = this.series.n;
      for (let n = 0; n < 50; n++) {
        if (((i = await fetchActions(this.code)), r(i).some((t) => t.t === `nextgame` && t.k === e))) return;
        let s = new Map(),
          f = new Map();
        for (let t of r(i)) t.t === `pref` && t.g === e && (s.set(t.idx, t.pos), f.set(t.idx, t.fac ?? null));
        if (Array.from({ length: a }, (e, t) => t).every((e) => s.has(e)) || n === 49) {
          let n = Array.from({ length: o }, (e, t) => (s.has(t) ? s.get(t) : t < a ? -1 : randomPreference(o))),
            r = resolveTurnOrder(n, Math.random);
          // 物性の2人対戦：派も決めて送る（CPU の希望はランダム）
          let c = t === `solid` && o === 2 ? [0, 1].map((e) => (f.has(e) ? f.get(e) : e < a ? null : Math.random() < 0.5 ? `cold` : `hot`)) : null,
            l = c ? resolveFactions(c, Math.random) : null;
          await this.send({ t: `nextgame`, k: e, field: t, order: r.order, steps: r.steps, prefs: n, ...(l ? { factions: l.fac, facPrefs: c, facSpin: l.spin } : {}) });
          return;
        }
        await new Promise((e) => setTimeout(e, 500));
      }
    }
    async apply(e) {
      let t = this.game;
      switch (e.t) {
        case `play`:
          await t.play(e.i);
          break;
        case `buy`:
          await t.buy(e.from, e.i);
          break;
        case `research`:
          await t.research(e.a, e.b);
          break;
        case `attack`:
          await t.attack(e.u, e.tgt);
          break;
        case `measure`:
          await t.measure(e.u);
          break;
        case `charge`:
          t.chargeUnit(e.u, e.k);
          break;
        case `conv`:
          t.chargeToJ(e.k);
          break;
        case `resb`:
          t.resBoost(e.u, e.kind === `hp` ? `hp` : `pow`, e.k);
          break;
        case `exc`:
          t.exciteJ(e.u);
          break;
        case `emit`:
          await t.emit(e.u, e.k);
          break;
        case `scrap`:
          await t.scrapUnit(e.u);
          break;
        case `inf`:
          await t.inFilter(e.u);
          break;
        case `inj`:
          await t.inJarRelease(e.u);
          break;
        case `ecc`:
          await t.ecConnect(e.u);
          break;
        // 糖質化学：切る（o：two・malt・all）・分解する
        case `sgc`:
          await t.sgCut(e.u, e.o ?? void 0);
          break;
        case `sgd`:
          await t.sgDecompose(e.u);
          break;
        case `ecg`:
          await t.ecCharge(e.u, e.k);
          break;
        case `ecj`:
          await t.ecJoin(e.u, e.v);
          break;
        case `hasten`:
          await t.hasten();
          break;
        case `surrender`:
          await t.surrender(e.who);
          break;
        case `resign`:
          t.resign(e.who, e.why === `drop` ? `drop` : `quit`);
          break;
        case `void`:
          t.s.finished ||
            ((t.s.finished = !0),
            (t.s.winner = null),
            (t.s.voided = !0),
            this.series && (this.series.done = !0));
          break;
        case `trash`:
          t.trashFromHand(e.i);
          break;
        case `end`:
          if (e.who !== void 0 && e.who !== t.cur.idx) break;
          await t.endTurn();
          break;
        case `playall`:
          for (let e = 0; e < 30; e++) {
            let e = t.cur.hand.findIndex((e) => e === `N01` || t.defType(e) === `energy`);
            if (e < 0) break;
            await t.play(e);
          }
      }
    }
  };
function putTutorialUnit(e, t, n, r = !0) {
  let i = {
    uid: e.s.uidNext++,
    card: n,
    owner: t.idx,
    dmg: 0,
    accel: 0,
    temp: 0,
    debuff: 0,
    born: r ? e.s.round - 1 : e.s.round,
    zeno: !1,
  };
  return (t.field.push(i), i);
}
function setHand(e, t) {
  e.hand = [...t];
}
var typeOf = (e) => getCard(e).type,
  loggedByMe = (e, t) => e.g.s.log.some((n) => n.player === e.me && t.test(n.text)),
  FIELD_TUTORIALS = {
    // 高分子のチュートリアル（2026-12-25）
    inorg: (e) => [
      {
        text: `<b>⚗無機</b>の分野へようこそ！ 無機は<b>化学</b>の分野です。テーマは<b>「混ぜて、反応させる」</b>。物質のカードは<b>イオン</b>で、ビーカーで混ぜると<b>水溶液</b>になったり、<b>沈殿・中和・気体</b>になったりします。`,
      },
      {
        text: `手札の<b>H⁺</b>を出そう。イオンを出すと、入れる先を選びます。空いている所に置くなら<b>「新しいビーカー」</b>。<b>ビーカー</b>ができます（実験台の1枚と数えます）。イオンだけのビーカーは水溶液になっていないので、攻撃もダメージも受けません。選ぶ前なら<b>「やめる」</b>で出す前に戻せます。`,
        enter: () => {
          (setHand(e.p, [`I01`, `I07`, `I09`, `I05`, `N01`]), (e.p.J = Math.max(e.p.J, 6)), (e.p.field = e.p.field.filter((e) => !e.bk)));
        },
        done: () => e.p.field.some((e) => e.bk),
      },
      {
        text: `次は<b>Cl⁻</b>を出そう。入れられるビーカーが光り、上に結果（→塩酸 2/2）が出ます。光ったビーカーを選んで、入れよう。`,
        done: () => e.p.field.some((e) => e.card === `B:S:H+Cl`),
      },
      {
        text: `陽イオンと陰イオンが溶けて<b>塩酸</b>になりました！ 水溶液は、その力・耐久・効果をもちます（塩酸は器具への攻撃のダメージ+2）。1つのビーカーには<b>3つまで</b>入ります。次は<b>OH⁻</b>を塩酸に入れてみよう。`,
        done: () => e.p.field.some((e) => e.bk && !e.bk.i.some((e) => e.k === `H`)) || !e.p.field.some((e) => e.bk),
      },
      {
        text: `H⁺とOH⁻が<b>中和</b>して、2枚とも消え、<b>+2J</b>もらいました（相手のビーカーなら+1J）。混ぜると反応する組は、<b>沈殿</b>（底にたまり、場所を1つとる）・<b>中和</b>・<b>気体</b>（効果が起きる）になります。候補が2つ以上あれば、決まった順番で1つと反応します。ビーカーから出たイオンは、カードの<b>持ち主</b>の捨て札へ戻ります。`,
      },
      {
        text: `候補が2つの場面です。このビーカーには<b>H⁺とCu²⁺</b>が溶けています。<b>OH⁻</b>を出すと、ビーカーに<b>「反応」「2番目」</b>の札が出ます。酸の中では、先にH⁺と反応します（中和が先、水酸化銅(II)の沈殿は2番目）。OH⁻を入れてみよう。`,
        enter: () => {
          let t = e.p.field.find((e) => e.bk) ?? e.p.field[0];
          e.p.field = e.p.field.filter((e) => !e.bk);
          let n = { uid: e.g.s.uidNext++, card: `B:P`, owner: e.p.idx, dmg: 0, accel: 0, temp: 0, debuff: 0, born: e.g.s.round - 1, zeno: !1, bk: { i: [{ k: `H`, o: e.p.idx, n: e.g.s.uidNext++ }, { k: `Cu`, o: e.p.idx, n: e.g.s.uidNext++ }], p: [], made: [], pick: null } };
          ((n.card = inIdOf(n.bk, e.g.inStars(), null)), e.p.field.push(n), setHand(e.p, [`I09`, `I12`, `N01`]), (e.p.J = Math.max(e.p.J, 6)));
        },
        done: () => loggedByMe(e, /Cu²⁺より先/),
      },
      {
        text: `記録に<b>「OH⁻はH⁺と中和した（Cu²⁺より先）」</b>のように、理由が出ます。Cu²⁺を沈殿にしたいなら、H⁺とは反応しない<b>S²⁻</b>を入れます（Cu²⁺をねらうならS²⁻）。どのイオンを入れると何が起きるかは、上の<b>「🧪 反応表」</b>でいつでも見られます。`,
      },
      {
        text: `<b>相手のビーカー</b>にも、イオンを1ターンに1回、実験を1回使えます。沈殿で場所をふさいだり、水溶液をくずしたりできます。イオン1つのビーカーを<b>水溶液にして</b>、自分の攻撃で壊すこともできます（壊すと+1点。上に「攻撃で壊せる」と出ます）。決まったイオン3つで<b>有名な液</b>（王水・海水など）ができると+1点、研究テーマなら+2点と★の効果。気体を作る実験（亜鉛粒など）の材料は、<b>自分のビーカーに溶けているイオン</b>だけです（手札のイオンは使えません）。沈殿は、ビーカーをタップして<b>ろ過</b>（2J）で取りのぞけます。`,
        final: !0,
      },
    ],
    // 電気化学のチュートリアル（2026-12-25）
    echem: (e) => [
      {
        text: `<b>🔋電気化学</b>の分野へようこそ！ 電気化学は<b>化学</b>の分野です。テーマは<b>「組んで、つなぐ」</b>。物質のカードは<b>金属の板</b>で、2枚組むと<b>電池</b>になります。`,
      },
      {
        text: `手札の<b>亜鉛板</b>を出そう。組む相手がいないので<b>「1枚だけで置く」</b>を選びます。1枚だけの金属は力0・<b>耐久∞</b>（壊されない）です。`,
        enter: () => {
          (setHand(e.p, [`V03`, `V06`, `S68`, `N01`]), (e.p.J = Math.max(e.p.J, 6)), (e.p.field = e.p.field.filter((e) => !e.ec)));
        },
        done: () => e.p.field.some((e) => e.ec?.one),
      },
      {
        text: `次は<b>銅板</b>を出そう。実験台の亜鉛板の上に<b>「電池 2/5」</b>と出ます。押すと電池になります（イオンになりやすい亜鉛が<b>負極</b>、銅が<b>正極</b>。電位の差は1.10Vで、切り上げて力2）。`,
        done: () => e.p.field.some((e) => e.ec && !e.ec.one),
      },
      {
        text: `電池ができました！ 力の丸が<b>灰色</b>なのは、まだつないでいないからです（灰色の数字が、つなぐと出る力）。電池の下の<b>「つなぐ」</b>を押そう。`,
        done: () => e.p.field.some((e) => e.ec?.on),
      },
      {
        text: `つなぐと豆電球が光り、力が出ました。このターン、攻撃や計測（力3以上）ができます。かわりに、ターンの終わりに<b>負極が1溶けます</b>（●が○になる）。溶けきると、正極だけが1枚の金属として残ります。`,
      },
      {
        text: `溶けた負極は<b>充電</b>で戻せます（電池を押す → 1Jで負極+1。そのターンは休み）。充電は<b>1つの電池に1回だけ</b>です。力は、2つの金属の電位の差の<b>小数を切り上げた数</b>（亜鉛＋銅は1.10V → 力2、マグネシウム＋銀は3.17V → 力4）。<b>「🔋 電池の表」</b>のボタンで、組の力が全部見られます（合金も）。`,
        final: !0,
      },
    ],
    // 糖質化学のチュートリアル（lab-sugar2【1】）
    sugar: (e) => [
      {
        text: `<b>⬡糖質化学</b>の分野へようこそ！ 糖質化学は<b>化学</b>の分野です。テーマは<b>「切って、分解して、エネルギーにする」</b>。糖のカードは、<b>ブドウ糖（六角形）</b>と<b>果糖（五角形）</b>の粒がつながっています。`,
      },
      {
        text: `手札の<b>マルトトリオース</b>（三糖）を出そう。エネルギー源のカードは電池だけです。Jは、糖を切って分解して作ります。`,
        enter: () => {
          (setHand(e.p, [`U05`, `N01`, `N01`, `S78`]), (e.p.J = Math.max(e.p.J, 6)));
        },
        done: () => e.p.field.some((t) => t.card === `U05`),
      },
      {
        text: `実験台のマルトトリオースを押して<b>「✂ 切る」</b>を押そう。端のブドウ糖が1つ外れて、別の物質として実験台に出ます。切るのにJはかかりません（1枚につき1ターンに1回）。`,
        done: () => e.p.field.some((t) => t.card === `U01`),
      },
      {
        text: `マルトトリオースが<b>麦芽糖</b>（二糖）になり、ブドウ糖が出ました。出たブドウ糖を押して<b>「⚡ 分解する」</b>を押そう。ブドウ糖は<b>+1J</b>、果糖は<b>+1Jと1枚引く</b>です。`,
        done: () => e.g.sgDecUsed?.(e.p) >= 1,
      },
      {
        text: `分解したカードは無くなります（捨て札にも行きません）。分解は<b>1ターンに全部で3つ</b>まで。上の「分解 残り ●●○」が残りの数です。力3以上の糖は残しておくと、ターンの終わりに計測で点になります。ブドウ糖と果糖は、常設でも研究（合成）に使えます。`,
        final: !0,
      },
    ],
    kin: (e) => [
      {
        text: `<b>⏱反応速度論</b>の分野へようこそ！ 反応速度論は<b>化学</b>の分野です。テーマは<b>「反応の速さをあやつる」</b>。物質を出すと<b>反応</b>が始まり、自分のターンのはじめに1ずつ進んで、<b>生成物</b>になると強くなります。`,
      },
      {
        text: `手札の<b>エタノール</b>を出そう。出したターンは<b>進み0の原料</b>（力0）。カードの下のマスと「次：…」が、これからの予定です。`,
        enter: () => {
          (setHand(e.p, [`K01`, `S73`, `S74`, `N01`]), (e.p.J = Math.max(e.p.J, 8)), (e.p.field = e.p.field.filter((e) => !e.kn)));
        },
        done: () => e.p.field.some((e) => e.card === `K01` && e.kn),
      },
      {
        text: `<b>加熱</b>を使って、エタノールを今すぐ1進めよう。反応の上に「0→1 生成物に」と結果が出ます。`,
        done: () => e.p.field.some((e) => e.kn && e.kn.p >= 1),
      },
      {
        text: `生成物（力3）になりました！ 光っているのが生成物で、このターンの終わりに計測できます。ただしエタノールは、2ターン後に<b>過剰酸化</b>して弱く（1/2）なります。<b>冷却</b>で止めると、次のターンのはじめに進みません。冷却を使おう。`,
        done: () => e.p.field.some((e) => e.kn?.stop),
      },
      {
        text: `止めた物は ⏸ の印が付きます（次のはじめに1回だけ進まない）。爆発する物質は、進み4で<b>相手の物質・器具すべてにダメージ</b>。上の<b>「⏱ 予定表」</b>（反応の予定表）で、自分と相手の反応の5ターン先が見られます。`,
        final: !0,
      },
    ],
    poly: (e) => [
      {
        text: `<b>⛓高分子</b>の分野へようこそ！ 高分子は<b>化学</b>の分野です。テーマは<b>「つないで、鎖にする」</b>。物質のカードは<b>単量体</b>で、つなぐと長い<b>鎖</b>になります。`,
      },
      {
        text: `手札の<b>エチレン</b>を出そう。`,
        enter: () => {
          (setHand(e.p, [`P01`, `P01`, `P01`, `P07`, `N01`]), (e.p.J = Math.max(e.p.J, 8)));
        },
        done: () => e.p.field.some((e) => e.card === `P01`),
      },
      {
        text: `もう1枚の<b>エチレン</b>を選ぶと、つなげる鎖が光ります。光ったエチレンを選んで、<b>つなごう</b>。つなぐのにJはかかりません。つなげるのは1ターンに<b>2つまで</b>です（新しく出すのは数えません）。`,
        done: () => e.p.field.some((t) => t.chain && e.g.polyLen(t) >= 2),
      },
      {
        text: `つながって<b>ポリエチレン</b>になりました！ 鎖の力と耐久は、つないだカードの合計です。鎖は実験台では1枚と数えます。もう1枚つないで、<b>長さ3</b>にしよう。`,
        done: () => e.p.field.some((t) => t.chain && e.g.polyLen(t) >= 3),
      },
      {
        text: `同じ単量体だけで長さ3以上になると<b>そろい</b>のボーナスで、<b>力+1・耐久+2</b>。力3以上の鎖は、ターンの終わりに計測で点になります。長さは6まで、<b>長さ5以上は計測+2点</b>です。`,
      },
      {
        text: `エチレンは<b>付加</b>の単量体で、付加どうしなら何でもつながります。<b>アジピン酸</b>は<b>縮合</b>の単量体で、酸と相手（エチレングリコールなど）を交互につなぎます。縮合でつなぐたびに、捨て札に<b>水</b>（いらないカード）が入ります（つないだあとの長さ−1枚）。相手は<b>熱分解</b>や<b>加水分解</b>で鎖を切ってきます。切られて分かれた鎖は、次の自分のターンだけ<b>攻撃が半分</b>です（計測はもとの力のまま）。<b>加硫</b>などで<b>架橋</b>すると、切られなくなります。研究は<b>合成</b>、大発見は<b>大合成</b>と呼びます。`,
        final: !0,
      },
    ],
    org: (e) => [
      {
        text: `<b>⌬有機</b>の分野へようこそ！ 有機は<b>化学</b>の分野です。テーマは<b>「官能基で、物質を変える」</b>。`,
      },
      {
        text: `手札の<b>エタン</b>を出そう。物質のカードには「官能基を<b>1つまで</b>付けられる」のように、付けられる数が書いてあります。`,
        enter: () => {
          (setHand(e.p, [`O02`, `O09`, `O06`, `O15`, `N01`]), (e.p.J = Math.max(e.p.J, 8)));
        },
        done: () => e.p.field.some((e) => e.card === `O02`),
      },
      {
        text: `<b>ヒドロキシ基</b>を使って、エタンに付けよう。付いている間、<b>耐久+2</b>です。`,
        done: () => e.p.field.some((e) => e.card === `O02` && e.grps?.length),
      },
      {
        text: `エタンが<b>エタノール</b>になりました！ カードの上の札で、付いている官能基と、変わった名前が見られます。官能基のカードは、使うと廃棄されます（デッキに戻りません）。`,
      },
      {
        text: `<b>ベンゼン</b>は官能基を<b>2つまで</b>付けられます。ベンゼンを出して、<b>ニトロ基</b>を付けよう。ニトロ基は<b>力+4</b>。そのかわり耐久−1で、毎ターン自分に<b>タール</b>（いらないカード）が1枚入ります。`,
        done: () => e.p.field.some((e) => e.grps?.some((e) => e.g.includes(`NO2`))),
      },
      {
        text: `ニトロ基が付いて、名前が<b>ニトロ〜</b>に変わり（ベンゼンならニトロベンゼン）、力が5になりました。力3以上の物質は、ターンの終わりに計測で点になります。研究市場の1枚は、いつも官能基なので、毎ターン1つは手に入れやすくなっています。`,
      },
      {
        text: `相手は、<b>脱離反応</b>で官能基を外したり、<b>希塩酸</b>ではたらかなくしたりしてきます。<b>丸底フラスコ</b>や<b>保護基</b>で守れます。研究では、2つの物質から新しい物質ができます（ベンゼン＋メタン→トルエン など）。これで練習はおしまい。`,
        final: !0,
      },
    ],
    solid: (e) => [
      {
        text: `<b>🧊物性</b>の分野へようこそ！ テーマは<b>「温度で、物の性質を変える」</b>。物性は<b>2人対戦だけ</b>で、<b>❄冷やす派</b>と<b>🔥温める派</b>に分かれます。このチュートリアルでは、あなたが<b>冷やす派</b>です。<b>場の温度</b>は0〜10で、はじめは<b>室温の5</b>。実験台の上にある目盛りの▼が場の温度、名札がそれぞれの<b>実験台の温度</b>です。`,
      },
      {
        text: `手札の<b>鉄系超伝導体</b>を出そう。【臨界4】は「自分の実験台の温度が<b>4以下</b>なら<b>秩序相</b>」という意味です。今は5なので、まだふつうの状態です。`,
        enter: () => {
          ((e.p.hand = [`C36`, `C09`, `S38`, `S37`, `N01`]), (e.g.s.temp = 5), (e.p.J = Math.max(e.p.J, 8)));
        },
        done: () => e.p.field.some((e) => e.card === `C36`),
      },
      {
        text: `<b>冷凍機</b>を出そう。自分の<b>温度調整が−1</b>になり、自分の実験台だけが冷えます。`,
        done: () => e.p.field.some((e) => e.card === `C09`),
      },
      {
        text: `実験台の温度が4になり、鉄系超伝導体が<b>秩序相</b>（超伝導）になりました！ 秩序相の粒子は耐久が上がり、<b>力3より小さくてもターンの終わりに計測（+1点）</b>されます（冷やす派の特別ルール）`,
      },
      {
        text: `逆に、温度が上がるとどうなるでしょう。練習のため、<b>使い捨てカイロ</b>を配りました（常設の山で、どちらの派も買えます）。使って場の温度を+1してみよう。使う前に、<b>だれのカードがどう変わるか</b>の予告が出ます。`,
        enter: () => {
          e.p.hand.includes(`S38`) || (e.p.hand[0] = `S38`);
        },
        done: () => e.p.played.includes(`S38`),
      },
      {
        text: `実験台の温度が5になり、鉄系超伝導体の秩序相がこわれて、<b>次の自分のターンまで耐久−2</b>になりました。これが<b>クエンチ</b>です（ダメージはありません）。温める派は、温度を上げてあなたのカードをクエンチさせてきます。冷やす派の<b>保冷剤</b>（場の温度−1）などで冷やし返しましょう。`,
      },
      {
        text: `反対に、温める派の<b>ゲルマニウム</b>などの【高温】のカードは、温度が<b>上がる</b>と<b>導通</b>して力が上がります。温度が下がると<b>キャリア凍結</b>で、次の相手のターンまで力−1。<b>場の温度</b>は2人に効き、<b>ターンの終わりごと</b>に室温（5）へ3まで戻ります（この戻りで状態を失っても、耐久や力は下がりません）。`,
      },
      {
        text: `<b>冷やす派</b>は、かたい粒子で守り、相手の粒子を<b>止めたり手札に戻したり</b>しながら、計測でじっくり点を取ります。<b>温める派</b>は、力と速さで攻め、相手の粒子や装置にダメージを与えます。研究市場・闇市・研究テーマは、<b>自分の派のカード</b>で別々に持ちます。対戦の前に派の希望を選べます（かぶったらルーレット）。物性の<b>大発見</b>は<b>テーマ</b>タブで見られます。これで物性のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    elec: (e) => [
      {
        text: `<b>⚡電気</b>の分野へようこそ！ 電気のテーマは<b>「電荷をためて、一気に使う」</b>。エネルギー（J）とは別に<b>電荷⚡</b>を集めます。電荷は<b>ターンをまたいでもなくならない</b>のが、Jとのちがいです。`,
      },
      {
        text: `下の金色のJの玉の右にある、<b>青い⚡の玉</b>が電荷です（上限10）。手札の<b>帯電した風船</b>を出そう。出したとき<b>電荷+3</b>、カードを1枚引きます。`,
        enter: () => {
          (setHand(e.p, [`E40`, `E17`, `E43`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 3)));
        },
        done: () => (e.p.charge ?? 0) >= 3,
      },
      {
        text: `次は<b>静電気</b>（実験）。<b>電荷+3</b>して、カードを1枚引きます。`,
        done: () => e.p.played.includes(`E17`) || (e.p.charge ?? 0) >= 6,
      },
      {
        text: `電気の<b>特別ルール</b>：電気の粒子は<b>力0</b>。かわりに<b>電荷1につき力+1</b>できます（カードの【電荷攻撃n】のnまで）。手札の<b>球電</b>（【電荷攻撃4】）を出して、<b>タップ</b>し、<b>「⚡電荷を3使って力+3」</b>を選ぼう。`,
        enter: () => {
          (!e.p.hand.includes(`E43`) && !e.p.field.some((e) => e.card === `E43`) && (e.p.hand[0] = `E43`),
            (e.p.J = Math.max(e.p.J, 6)),
            (e.p.charge = Math.max(e.p.charge ?? 0, 3)));
        },
        done: () => e.p.field.some((e) => (e.cboost ?? 0) >= 3),
      },
      {
        text: `球電の力が3になりました。ためた力は<b>1回攻撃するまで残り</b>、<b>力3以上ならターンの終わりに計測</b>（+1点）されます。攻撃するときに、その場で電荷を使って力を上げることもできます。<b>✓ターン終了</b>を押そう（余ったJは、電荷にためる・持ち越す・シールドから1つ選べます）。`,
        done: () => loggedByMe(e, /計測した/) || e.p.turns >= 2,
      },
      {
        text: `相手の実験台に<b>電気うなぎ</b>がいます。手札に<b>放電</b>を配りました。放電は<b>電荷をすべて使い</b>、相手の粒子・装置1つに<b>その数のダメージ</b>（放電だけは上限なし）。使って、破壊しよう！`,
        enter: () => {
          (e.opp.field.some((e) => e.card === `E42`) || putTutorialUnit(e.g, e.opp, `E42`),
            (e.p.charge = Math.max(e.p.charge ?? 0, 5)),
            e.p.hand.includes(`E50`) || (e.p.hand[0] = `E50`),
            (e.p.J = Math.max(e.p.J, 3)));
        },
        done: () => loggedByMe(e, /放電！/),
      },
      {
        text: `ためた電荷が一気にダメージに！ <b>ためる</b>（風船・静電気・抵抗器・バンデグラフ起電機・余ったJ）→<b>使う</b>（粒子の攻撃・放電・稲妻・テスラコイルなど）が電気の基本です。`,
      },
      {
        text: `もう1つのしくみ<b>【回路】</b>：避雷針・アース以外の電気の装置は【回路】。<b>並べるほど強く</b>なります（例：抵抗器は毎ターン電荷+1、【回路】が2つ以上でさらに+1）。手札の<b>抵抗器</b>と<b>電球</b>を出そう。`,
        enter: () => {
          (e.p.hand.includes(`E46`) || (e.p.hand[0] = `E46`),
            e.p.hand.includes(`E47`) || (e.p.hand[1] = `E47`),
            (e.p.J = Math.max(e.p.J, 4)));
        },
        done: () => e.g.circuits(e.p) >= 2,
      },
      {
        text: `相手の電荷にも気をつけよう。<b>落雷</b>や<b>ショート</b>（半分にする。減らすのは5まで）は相手の電荷を減らし、<b>避雷針</b>は放電を防ぎ、<b>アース</b>は攻撃と放電のダメージを1減らします。<b>ファラデーケージ</b>は<b>【待ちぶせ】</b>：自分のターンに使うと、相手の次のターンの間、こわされる攻撃を1回だけ防ぎます。`,
      },
      {
        text: `電気の<b>大発見</b>は、上の棚の<b>テーマ</b>タブで見られます（カードと材料の組み合わせ）。研究は<b>同じ種類のカードどうし</b>で、作ったカードは<b>山札</b>に入ります。これで電気のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    mag: (e) => [
      {
        text: `<b>🧲磁気</b>の分野へようこそ！ 磁気には2つのしくみがあります。<br>① <b>N極とS極</b>：磁気の粒子・装置は、置くときに極を選び、<b>あとから変えられません</b>（電磁石だけ変えられる）。<b>となりと違う極</b>なら引き合って<b>力+1</b>、<b>同じ極</b>なら反発して<b>耐久+1</b>。<br>② <b>【誘導】</b>：相手のターンに、<b>相手の行動に反応</b>して動くカード。`,
      },
      {
        text: `手札に<b>磁石</b>を配りました。出してみよう。磁石を出すときは、<b>N極かS極か</b>と、<b>実験台のどこに置くか</b>を選びます。`,
        enter: () => {
          ((e.p.hand = [`E08`, `E64`, `E65`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 0)));
        },
        done: () => e.p.field.some((e) => e.card === `E08`),
      },
      {
        text: `次は<b>ネオジム磁石</b>を、磁石の<b>となり</b>に、<b>違う極</b>で置こう。置く場所のボタンに<b>「🧲 引き合う」</b>と出るところが正解です。`,
        enter: () => {
          e.p.J = Math.max(e.p.J, 5);
        },
        done: () => e.p.field.some((t) => e.g.attracted(t)),
      },
      {
        text: `2体が<b>引き合って</b>、どちらも<b>力+1</b>（ネオジム磁石はさらに+1）。ただし、引き合いで上がった力は<b>攻撃にだけ効き、計測には数えません</b>。次は<b>砂鉄</b>を、どちらかの<b>となり</b>に<b>同じ極</b>で置いて、<b>反発</b>させよう（耐久+1）。`,
        enter: () => {
          e.p.J = Math.max(e.p.J, 2);
        },
        done: () => e.p.field.some((t) => e.g.repelled(t)),
      },
      {
        text: `極の印にマウスを乗せる（スマホは長押し）と、引き合い・反発がわかります。極をもつカードが<b>3枚以上つながった列</b>は、さらに<b>+1</b>（引き合いなら力、反発なら耐久）。磁気は<b>並べ方</b>が勝負です。`,
      },
      {
        text: `実験台の<b>磁石</b>には<b>【誘導】</b>があります：「相手が粒子・装置を出したとき、その力−1」。相手のターンに<b>自動で反応</b>します（1枚につき相手の1ターンに1回）。<b>✓ターン終了</b>を押して、相手のターンを見てみよう。`,
        done: () => e.p.turns >= 2 && e.g.cur.idx === e.me,
      },
      {
        text: `最後は<b>並べかえ</b>。手札の<b>整列</b>で、自分の実験台の2枚の並びを入れかえられます。相手の並びを入れかえる<b>磁気かく乱</b>、相手の極を入れかえる<b>磁極の反転</b>で、相手の引き合いをこわすこともできます。整列を使ってみよう。`,
        enter: () => {
          if (
            (e.p.hand.includes(`E73`) || (e.p.hand[0] = `E73`),
            (e.p.J = Math.max(e.p.J, 1)),
            e.p.field.length < 2)
          ) {
            let t = putTutorialUnit(e.g, e.p, `E65`);
            t.pole = `S`;
          }
        },
        done: () => loggedByMe(e, /並びを入れかえた/),
      },
      {
        text: `守りの【誘導】：<b>渦電流ブレーキ</b>（攻撃してきたのとは別の相手の粒子の力−2）、<b>磁性流体</b>（攻撃された自分のカードの耐久+1、反発していればさらに+1）。<b>MRI</b>は相手が研究するたびに点になります。磁気の対戦では<b>シールドはありません</b>。`,
      },
      {
        text: `磁気の<b>大発見</b>は、<b>テーマ</b>タブで見られます（オーロラ・リニアモーターカー・回生ブレーキなど）。これで磁気のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    atom: (e) => [
      {
        text: `<b>⚛原子</b>の分野へようこそ！ <b>【半減期n】</b>の粒子は、出してから<b>n回目</b>の自分のターンのはじめに<b>崩壊</b>して捨て札へ行きます。<br>原子の<b>特別ルール</b>：崩壊すると<b>持ち主に+1点</b>。壊されたら<b>壊した人の点</b>（原子では、壊して得る点に<b>上限がありません</b>）。崩壊する前に壊すか、守り切るかの駆け引きです。`,
      },
      {
        text: `手札の<b>三重水素</b>（【半減期3】）と<b>原子核</b>（毎ターン、【半減期】の粒子があれば+1J）を出そう。`,
        enter: () => {
          ((e.p.hand = [`A24`, `A07`, `A19`, `A35`, `N01`]), (e.p.J = Math.max(e.p.J, 8)));
        },
        done: () => e.p.field.some((e) => e.card === `A24`) && e.p.field.some((e) => e.card === `A07`),
      },
      {
        text: `三重水素の<b>⏳</b>の数字は、崩壊までのターン数です。<b>観測</b>を使うと、崩壊までの残りを<b>1ターン減らせます</b>（カードも2枚引く）。使ってみよう。`,
        done: () => loggedByMe(e, /崩壊まで、あと/) || loggedByMe(e, /が崩壊した/),
      },
      {
        text: `待たずに崩壊させることもできます。<b>中性子の吸収</b>で、三重水素をすぐに崩壊させよう。<b>崩壊の+1点</b>が入ります。`,
        enter: () => {
          (e.p.hand.includes(`A35`) || (e.p.hand[0] = `A35`),
            (e.p.J = Math.max(e.p.J, 3)),
            e.p.field.some((e) => isDecayCard(getCard(e.card))) || putTutorialUnit(e.g, e.p, `A24`));
        },
        done: () => loggedByMe(e, /崩壊で\+1点/),
      },
      {
        text: `<b>連鎖反応</b>（実験）は、自分の【半減期】の粒子を<b>すべてまとめて崩壊</b>させ、1体につき+1J（3まで）。点もまとめて入ります。<b>弱い力</b>（法則）が出ていると、全員の半減期が1ターン早くなります。`,
      },
      {
        text: `もう1つのしくみ<b>【放射線】</b>：自分のターンのはじめに、相手の粒子と装置<b>すべて</b>にダメージを与え続けます。実験台に<b>α粒子</b>（【放射線1】）を置きました。<b>✓ターン終了</b>して、次のターンのはじめを見てみよう。`,
        enter: () => {
          (e.p.field.some((e) => e.card === `A06`) || putTutorialUnit(e.g, e.p, `A06`),
            e.opp.field.some((e) => typeOf(e.card) === `particle`) || putTutorialUnit(e.g, e.opp, `E06`));
        },
        done: () => loggedByMe(e, /【放射線】/),
      },
      {
        text: `放射線は<b>鉛の遮へい板</b>で1減らせます（<b>ガンマ線</b>はつきぬける）。<b>写真乾板</b>は自分の放射線を+1。<b>制御棒</b>は、相手の【半減期】の粒子の【崩壊】の効果を止めます。原子炉・核融合炉はJが多いかわりに<b>放射性廃棄物</b>が出ます（2Jの「削る」で外せる）。`,
      },
      {
        text: `原子の<b>大発見</b>は、<b>テーマ</b>タブで見られます（水素原子・ラザフォード散乱・核分裂の連鎖反応など）。これで原子のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    qnt: (e) => [
      {
        text: `<b>ψ量子論</b>の分野へようこそ！ テーマは<b>「準位と光」</b>。量子論の粒子は<b>もとの力が0</b>で、<b>力＝今の準位✨</b>です。準位を上げる（励起）と力が上がり、<b>力3以上</b>ならターンの終わりに計測（+1点）。準位を下げて光を出す（<b>【放出】</b>）と、下げた段数だけ効果が起こります。`,
      },
      {
        text: `手札の<b>量子ドット</b>を出そう。出したときに<b>準位1</b>で出ます（左上の✨1/2が「今の準位／上限」）。`,
        enter: () => {
          ((e.p.hand = [`Q12`, `A03`, `N01`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 6)));
        },
        done: () => e.p.field.some((e) => e.card === `Q12`),
      },
      {
        text: `次は<b>量子ゆらぎ</b>を使おう。自分の粒子1体を<b>1段励起</b>（準位を上げる）して、カードを1枚引きます。`,
        done: () => loggedByMe(e, /段励起した/),
      },
      {
        text: `粒子をタップすると、<b>1Jで励起</b>（1段上げる）や<b>【放出】</b>ができます。量子ドットは上限2なので、今は【放出】してみよう。<b>粒子をタップ →「💡1段【放出】する」</b>。量子ドットは1段につきカードを1枚引きます。`,
        enter: () => {
          e.p.field.some((e) => e.card === `Q12`) || putTutorialUnit(e.g, e.p, `Q12`);
        },
        done: () => loggedByMe(e, /【放出】した/),
      },
      {
        text: `覚えておこう：<br>・<b>攻撃</b>すると、準位をすべて使って攻撃する（準位0にもどる。【放出】の効果は起きない）<br>・<b>自然放出</b>：自分のターンのはじめに、励起した粒子は1段下がる（<b>【準安定】</b>のルビー結晶・スピンは下がらない）<br>・攻撃を受けて生き残った粒子は1段上がる（ぶつかって励起）<br>・相手の準位は<b>消光</b>・<b>光の横取り</b>で下げられる`,
      },
      {
        text: `量子論の<b>大発見</b>は、<b>テーマ</b>タブで見られます（ルビーレーザー・ネオンサイン・ボース＝アインシュタイン凝縮など）。これで量子論のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    fluid: (e) => [
      {
        text: `<b>💧流体</b>の分野へようこそ！ テーマは<b>「流れを作って、出口で使う」</b>。実験台は<b>左（上流）から右（下流）へのパイプ</b>です。カードは<b>圧力💧</b>をためられ、<b>ターンの終わりに1つ右へ流れます</b>。右端から出た圧力は<b>出口</b>へ行き、右端のカードの【出口】の効果になります。`,
      },
      {
        text: `まず<b>ポンプ</b>を出そう。【毎ターン】自分に<b>圧力+2</b>する、流れのみなもとです。`,
        enter: () => {
          ((e.p.hand = [`F01`, `F07`, `S33`, `F23`, `N01`]), (e.p.J = Math.max(e.p.J, 12)));
        },
        done: () => e.p.field.some((e) => e.card === `F01`),
      },
      {
        text: `次は<b>水車</b>。【出口】<b>圧力2につきDP+1</b>です。出すときに<b>置く場所</b>を選べるので、<b>右端（出口の前）</b>に入れよう。`,
        done: () => e.p.field.some((e) => e.card === `F07`),
      },
      {
        text: `<b>バケツ</b>（常設）を使おう。<b>左端のカードに圧力+1</b>。カードの左上の<b>💧の数字</b>が圧力です。`,
        done: () => e.p.played.includes(`S33`),
      },
      {
        text: `ふつうは1ターンに1つずつ右へ流れますが、<b>放水</b>を使うと<b>右端のカードの圧力をすべて、すぐ出口へ</b>出せます。右端の水車に圧力をためておきました。<b>放水</b>を使って、水車からDPを出そう！`,
        enter: () => {
          // 水車を右端に置き、圧力2をためておく（放水は右端のカードの圧力だけを出す）
          let t = e.p.field.findIndex((e) => e.card === `F07`);
          t >= 0 && e.p.field.push(...e.p.field.splice(t, 1));
          let n = e.p.field[e.p.field.length - 1];
          (n && (n.pr = Math.max(n.pr ?? 0, 2)),
            e.p.hand.includes(`F23`) || (e.p.hand[0] = `F23`),
            (e.p.J = Math.max(e.p.J, 3)));
        },
        done: () => loggedByMe(e, /^出口：/),
      },
      {
        text: `覚えておこう：<br>・どれか1枚の圧力が<b>5以上</b>になると<b>乱流</b>：5以上のカードは圧力0、実験台のカードすべての耐久−1、<b>ごみ詰まり</b>（手札にあると出口の圧力−1）が1枚入る。<b>貯水タンク</b>があると、自分の実験台は6までだいじょうぶ<br>・右端のカードに【出口】がないと、そこの圧力は次の自分のターンのはじめに消える<br>・<b>ノズル</b>：そこから右へ流れる圧力が2倍<br>・<b>弁</b>：流すか止めるかを選べる<br>・粒子の<b>力＝もとの力＋圧力</b>（力3以上で計測）`,
      },
      {
        text: `相手のパイプにも手を出せます：<b>せき止め</b>（流れを止める）、<b>渦を起こす</b>（圧力+3で乱流をさそう）、<b>サイフォン</b>（圧力を吸い取る）。流体の<b>大発見</b>は<b>テーマ</b>タブで見られます。これで流体のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    wave: (e) => [
      {
        text: `<b>〰波</b>の分野へようこそ！ 波のテーマは<b>「共鳴と打ち消し」</b>。自分のターンに波のカードを出すと<b>共鳴カウンター🎵</b>が増えます（ふつうは+1、次のターンにも残る。上限10、自分のターンのはじめに1減る）。<b>【共鳴N】</b>は、カウンターが<b>N以上</b>あれば<b>N個使って</b>おまけが起こります。`,
      },
      {
        text: `まず<b>笛</b>を出そう。今はカウンターが0なので共鳴は起きませんが、カウンターが<b>1</b>になります。`,
        enter: () => {
          ((e.p.hand = [`W23`, `W06`, `W17`, `W15`, `N01`]),
            (e.p.J = Math.max(e.p.J, 6)),
            (e.p.resCounter = 0));
        },
        done: () => (e.p.resCounter ?? 0) >= 1,
      },
      {
        text: `画面の<b>🎵共鳴</b>の数字が増えました。次は<b>音波</b>（【共鳴1】出したとき1枚引く）を出そう。カウンターを1使って<b>共鳴</b>します！`,
        done: () => loggedByMe(e, /共鳴！/),
      },
      {
        text: `共鳴しました！ カウンターを増やすカード：<b>共振</b>（+2）、<b>スピーカー</b>（毎ターン+1）、<b>定常波</b>（出したとき+2）。強いおまけほど、たくさんのカウンターを使います（例：海の波は【共鳴3】）。`,
      },
      {
        text: `次は<b>打ち消し</b>。相手の共鳴カウンターを減らせます。相手のカウンターを4にしておきました。<b>干渉</b>を使って、相手のカウンターを2減らそう。`,
        enter: () => {
          ((e.opp.resCounter = 4),
            e.p.hand.includes(`W15`) || (e.p.hand[0] = `W15`),
            (e.p.J = Math.max(e.p.J, 2)));
        },
        done: () => loggedByMe(e, /共鳴カウンター−/),
      },
      {
        text: `ほかの打ち消し：<b>逆位相</b>（相手のカウンターを半分に）、<b>ノイズキャンセラー</b>（毎ターン相手のカウンター−1）。<b>反射鏡</b>は波の粒子の攻撃をはね返します。`,
      },
      {
        text: `波の<b>大発見</b>は、<b>テーマ</b>タブで見られます（二重スリットの実験・弦の固有振動・マイケルソン・モーリーの実験など）。カウンターをためて、大きなおまけを取ろう！`,
        final: !0,
      },
    ],
    mech: (e) => [
      {
        text: `<b>⚙力学</b>の分野へようこそ！ 力学のテーマは<b>「力を高めて、計測と破壊で点にする」</b>。力学には<b>特別ルール</b>があります：<b>力5以上</b>の粒子の計測は、1点ではなく<b>2点</b>！`,
      },
      {
        text: `手札の<b>剛体</b>（力2）を出して、<b>てこ</b>で力を上げよう（このターン、粒子1体の力+2）。`,
        enter: () => {
          ((e.p.hand = [`M08`, `M03`, `M01`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 4)));
        },
        done: () => e.p.field.some((t) => t.card === `M08` && e.g.power(t) >= 4),
      },
      {
        text: `てこは剛体によく効くので、力5になりました！ <b>✓ターン終了</b>を押すと、ターンの終わりの<b>計測</b>で<b>+2点</b>（力学のルール）。力3〜4なら1点です。`,
        done: () => loggedByMe(e, /力学のルール/),
      },
      {
        text: `力は攻撃にも使えます。相手の実験台に<b>ボール</b>がいます。実験台の粒子で<b>攻撃</b>して、破壊しよう（破壊すると+1点）。`,
        enter: () => {
          e.opp.field.some((e) => e.card === `M05`) || putTutorialUnit(e.g, e.opp, `M05`);
          let t = e.p.field.find((e) => typeOf(e.card) === `particle`);
          ((t ||= putTutorialUnit(e.g, e.p, `M08`)),
            (t.born = e.g.s.round - 1),
            (e.g.t.acted = e.g.t.acted.filter((e) => e !== t.uid)));
        },
        done: () => e.g.s.log.some((t) => t.player === e.me && t.kind === `destroy`),
      },
      {
        text: `力を上げる方法はほかにも：<b>【加速】</b>（台車・隕石・ロケットは、自分のターンのはじめに力+1ずつ増える）、<b>投石機・斜面</b>（毎ターン力を上げる装置）。相手の力を下げる<b>摩擦・ダンパー</b>には、<b>【慣性】</b>（剛体・鉄球・こまは、相手の効果で力が下がらない）で守れます。`,
      },
      {
        text: `<b>非弾性衝突</b>は相手の粒子を確実に破壊できますが、<b>摩擦損失</b>（いらないカード）がたまります。手札に来たら<b>「削る」（2J）</b>で外そう。`,
      },
      {
        text: `力学の<b>大発見</b>は、<b>テーマ</b>タブで見られます（単振動・てこの原理・ニュートンのゆりかごなど）。これで力学のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    heat: (e) => [
      {
        text: `<b>🔥熱</b>の分野へようこそ！ 熱のテーマは<b>「エントロピーの押し付け合い」</b>。熱のカードは、強いかわりに<b>エントロピー</b>（何もできないカード）を自分のデッキに入れることがあります。<br>熱の<b>特別ルール</b>：エントロピーは<b>「削る」で外せません</b>。`,
      },
      {
        text: `まず<b>石炭</b>を使おう。+3Jと大きいけれど、<b>エントロピー1</b>が自分の捨て札に入ります。`,
        enter: () => {
          ((e.p.hand = [`H02`, `H18`, `H39`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 2)));
        },
        done: () => e.p.discard.includes(`ENT`),
      },
      {
        text: `捨て札にエントロピーが入りました。このままだと、いつか手札にまざって邪魔になります。<b>熱伝導</b>を使って、エントロピーを<b>相手の捨て札に移そう</b>！`,
        done: () => e.opp.discard.includes(`ENT`),
      },
      {
        text: `押し付けました！ 相手のデッキが重くなります。ほかの押し付け方：<b>冷蔵庫</b>（ターンの終わりに1Jで2枚まで）、<b>放熱板</b>（毎ターン1枚）、<b>拡散</b>（手札のエントロピーをまとめて）。`,
      },
      {
        text: `押し付けたエントロピーは<b>武器</b>にもなります。<b>熱的死</b>は相手のエントロピーの数だけダメージ。自分のエントロピーは、<b>超流動ヘリウム</b>（毎ターン1枚引いて2枚を廃棄）でも減らせます。`,
      },
      {
        text: `自分のエントロピーを消したいときは、<b>ヒートポンプ</b>（毎ターン1枚を廃棄）・<b>マクスウェルの悪魔</b>（毎ターン手札1枚と引きかえに2枚を廃棄）や<b>断熱材</b>（押し付けを受けない）を使おう。`,
      },
      {
        text: `熱の<b>大発見</b>は、<b>テーマ</b>タブで見られます（蒸気機関・ブラウン運動・火力発電など）。これで熱のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
    rel: (e) => [
      {
        text: `<b>🌌相対論・宇宙</b>の分野へようこそ！ テーマは<b>「予約」</b>。<b>【予約n】</b>の効果は、すぐには起きず、<b>nターンあと</b>の自分のターンのはじめに起きます。そのかわり、効果が大きめです。`,
      },
      {
        text: `手札の<b>遠い星の光</b>を使おう。今すぐ+1J、そして【予約4】で<b>4ターンあとに+3J</b>。（遠い星の光は、何年もかけて届く）`,
        enter: () => {
          ((e.p.hand = [`R01`, `R24`, `R36`, `N01`, `N01`]), (e.p.J = Math.max(e.p.J, 3)), (e.p.pend = []));
        },
        done: () => (e.p.pend?.length ?? 0) > 0,
      },
      {
        text: `予約が入りました（「今はたらいている効果」に出ます）。相対論の<b>特別ルール</b>：1ターンに1回、<b>1J</b>を払うと、予約を<b>1ターン早められます</b>。下の<b>時計のボタン（🕒1J）</b>を押そう。`,
        enter: () => {
          e.p.J = Math.max(e.p.J, 2);
        },
        done: () => loggedByMe(e, /相対論のルール/),
      },
      {
        text: `あと3ターンになりました。<b>ワームホール</b>は、予約を1つ<b>1ターン早めて</b>、カードを1枚引きます。使ってみよう。`,
        enter: () => {
          ((e.p.J = Math.max(e.p.J, 2)), e.p.hand.includes(`R24`) || e.p.hand.push(`R24`));
        },
        done: () => loggedByMe(e, /予約を1ターン早めた/) || (e.p.pend?.length ?? 0) === 0,
      },
      {
        text: `あと2ターンになりました！ 2ターンあとの自分のターンのはじめに+3Jが入ります。予約を助けるカード：<b>光速に近い宇宙船</b>（毎ターン予約をすべて早める）、<b>光時計</b>（【予約3】で2枚引く）、<b>パルサー</b>（予約が起きるたび+1J）、<b>GPS衛星</b>（予約があれば+1J）。法則の<b>等価原理</b>が出ていると、重い天体がある人は予約を0Jで早められます。`,
      },
      {
        text: `相対論の<b>大発見</b>は、<b>テーマ</b>タブで見られます（重力波の検出・宇宙の晴れ上がりなど）。これで相対論のチュートリアルはおしまい！`,
        final: !0,
      },
    ],
  },
  isTouchOnly =
    typeof matchMedia < `u` &&
    matchMedia(`(pointer: coarse)`).matches &&
    !matchMedia(`(pointer: fine)`).matches,
  EXTRA_BASIC_IDS = new Set(Array.from({ length: 17 }, (e, t) => `S${16 + t}`));
function loadSettings() {
  let e = {
    theme: `A`,
    sound: !0,
    motion: !0,
    nickname: ``,
    aiSpeed: `slow`,
    hints: !1,
    bgmVol: 50,
    sfxVol: 80,
    soundStyle: DEFAULT_SOUND_STYLE,
    font: `m`,
  };
  try {
    let base = JSON.parse(localStorage.getItem(`pl-settings`) ?? `{}`),
      t = LB.IS_CHEM ? JSON.parse(localStorage.getItem(LB.labKey(`pl-settings`)) ?? `null`) ?? { ...base } : base;
    // ユーザー名は2つのラボで共通（pl-settings の物を使う）
    t.nickname = base.nickname ?? t.nickname ?? ``;
    return ((t.hintsV2 ||= ((t.hints = !1), 1)), { ...e, ...t });
  } catch {
    return e;
  }
}
function clearSavedGame() {
  try {
    localStorage.removeItem(LB.labKey(`pl-save`));
  } catch {}
}
// 版が変わると、途中の練習は続けられない。2つのラボとも同じ扱いで、消したら true（そのラボを開いたときに知らせる。lab-split2【9-8】）
function checkSavedGameVersion() {
  try {
    let e = JSON.parse(localStorage.getItem(LB.labKey(`pl-save`)) ?? `null`);
    if (e && e.rv !== RULES_VERSION) return (clearSavedGame(), !0);
  } catch {
    return (clearSavedGame(), !0);
  }
  return !1;
}
function savedGameOff(e) {
  return (e?.s?.fields ?? []).some((f) => OFF_FIELD_IDS.includes(f));
}
function savedGameInfo() {
  try {
    let e = JSON.parse(localStorage.getItem(LB.labKey(`pl-save`)) ?? `null`);
    // お休みの分野の途中の対戦は、消さずに隠す（「続きから」に出さない）
    return e && e.s && !savedGameOff(e) ? { round: e.s.round + 1, players: e.players } : null;
  } catch {
    return null;
  }
}
function tutorialDone() {
  try {
    return localStorage.getItem(LB.labKey(`pl-tut`)) === `1`;
  } catch {
    return !1;
  }
}
function fieldTutorialDone(e) {
  try {
    return localStorage.getItem(`pl-ftut-${e}`) === `1`;
  } catch {
    return !0;
  }
}
function markReformSeen() {
  try {
    localStorage.setItem(LB.labKey(`pl-reform2`), `1`);
  } catch {}
}
function markFieldTutorialDone(e) {
  try {
    localStorage.setItem(`pl-ftut-${e}`, `1`);
  } catch {}
}
function markTutorialDone() {
  try {
    localStorage.setItem(LB.labKey(`pl-tut`), `1`);
  } catch {}
}
// 設定はラボごと（pl-settings／pl-chem-settings）。ユーザー名だけは2つのラボで共通なので、いつも pl-settings にも書く
function saveSettings(e) {
  try {
    if (LB.IS_CHEM) {
      localStorage.setItem(LB.labKey(`pl-settings`), JSON.stringify(e));
      let base = JSON.parse(localStorage.getItem(`pl-settings`) ?? `{}`);
      base.nickname !== e.nickname && ((base.nickname = e.nickname), localStorage.setItem(`pl-settings`, JSON.stringify(base)));
    } else localStorage.setItem(`pl-settings`, JSON.stringify(e));
  } catch {}
}
// 画面を作り直すとき、前と違う所だけを差し替える（全部入れかえると、配置の計算と描き直しが重い）
// ダメージの動き（hit・dmgnum）は、文が同じでも毎回はじめから見せるので、必ず差し替える
function patchHTML(root, html) {
  let box = document.createElement(`template`);
  box.innerHTML = html;
  let same = (a, b) =>
      a.isEqualNode(b) && !(b.nodeType === 1 && (b.matches(`.hit,.dmgnum`) || b.querySelector(`.hit,.dmgnum`))),
    shell = (a, b) => a.nodeType === 1 && b.nodeType === 1 && a.cloneNode(!1).isEqualNode(b.cloneNode(!1)),
    patch = (old, now) => {
      let a = [...old.childNodes],
        b = [...now.childNodes],
        i = 0,
        x = a.length,
        y = b.length;
      for (; i < x && i < y && same(a[i], b[i]);) i++;
      for (; x > i && y > i && same(a[x - 1], b[y - 1]);) (x--, y--);
      if (x - i === y - i)
        for (; i < x; i++)
          same(a[i], b[i]) ||
            (shell(a[i], b[i]) && !b[i].matches(`svg,.hit`) ? patch(a[i], b[i]) : a[i].replaceWith(b[i]));
      else {
        let next = a[x] ?? null;
        for (let k = i; k < x; k++) a[k].remove();
        for (let k = i; k < y; k++) old.insertBefore(b[k], next);
      }
    };
  patch(root, box.content);
}
// 設定「カードの見た目」の色の候補（空は標準）
var CARD_FRAME_COLORS = [
    [``, `標準`], [`#b91c1c`, `赤`], [`#ea580c`, `オレンジ`], [`#15803d`, `緑`], [`#1d4ed8`, `青`],
    [`#7e22ce`, `紫`], [`#db2777`, `ピンク`], [`#94a3b8`, `銀`], [`#1f2937`, `黒`],
  ],
  CARD_PAPER_COLORS = [
    [``, `標準`], [`#ffffff`, `白`], [`#fdf3d8`, `クリーム`], [`#dbeafe`, `水色`], [`#dcfce7`, `若草`],
    [`#fce7f3`, `桜`], [`#e5e7eb`, `灰色`], [`#1e293b`, `夜`], [`#111111`, `黒`],
  ];
var HAND_TYPE_ORDER = { energy: 0, particle: 1, device: 2, experiment: 3, paper: 4, law: 5, junk: 6, entropy: 7 },
  waitMs = (e) => new Promise((t) => setTimeout(t, e)),
  FIELD_CHOICES = [[`random`, `おまかせ`], ...FIELDS.map((e) => [e.id, e.name])];
function fieldParams(e) {
  return e === `random` || !e ? { fieldsPerGame: 1 } : { fieldsFixed: [e] };
}
var CPU_SPEED_MS = { step: 0, slow: 1500, normal: 800, fast: 0 },
  CPU_SPEED_LABELS = { step: `1手ずつ（次へを押す）`, slow: `ゆっくり`, normal: `ふつう`, fast: `速い` };
var HumanDecider = class {
  app;
  constructor(e) {
    this.app = e;
  }
  chooseTarget(e, t, n, r, i) {
    // 無機の反応表：選んだ入れ方・使い方で、選ぶ先が決まっているとき
    let au = this.app.inAuto;
    if (au?.kind === `target`) {
      let u = n.find((x) => x.uid === au.uid);
      if (u) return ((this.app.inAuto = null), Promise.resolve(u));
    }
    return new Promise((e, x) => {
      ((this.app.pending = { kind: `target`, cands: n, purpose: r, resolve: e, amount: i, preview: r?.startsWith?.(`ec_`) ? this.app.ecPreview(r, n, i) : r?.startsWith?.(`kn_`) ? KU.knPreview(this.app.game, r, n, i) : void 0, cancel: this.app.rt && this.app.canCancelNow() ? () => x(Error(`__cancel`)) : null }),
        this.app.render());
    });
  }
  chooseHand(e, t, n, r) {
    let i = this.app.preDiscard;
    return (
      (this.app.preDiscard = null),
      r === `discard` && i !== null && n.includes(i)
        ? Promise.resolve(i)
        : new Promise((e) => {
            ((this.app.pending = { kind: `hand`, cands: n, purpose: r, resolve: e }), this.app.render());
          })
    );
  }
  chooseOpponent(e, t, n, r) {
    return n.length === 1
      ? Promise.resolve(n[0])
      : new Promise((e) => {
          ((this.app.pending = { kind: `opp`, cands: n, resolve: e, purpose: r }), this.app.render());
        });
  }
  wantsCancel(e, t, n, r) {
    return this.app.askTimed(`${escapeHTML(e.p(n).name)}が「${escapeHTML(getCard(r).name)}」を使いました。打ち消しますか？`, r);
  }
  choosePlacement(e, t, n) {
    let r = this.app.prePlace;
    return ((this.app.prePlace = null), r ? Promise.resolve(r) : this.app.pickPlacement(e, t, n, !1));
  }
  pickPlacementUI(e, t, n, i) {
    let a = e.p(t);
    return e.fieldRule() === `fluid`
      ? this.pickPipeUI(e, t, n, i)
      : new Promise((e) => {
          let t = `N`,
            o = () => {
              let s = [];
              for (let e = 0; e <= a.field.length; e++) {
                let n = a.field.map((e) => e.pole ?? null);
                n.splice(e, 0, t);
                let i = (n[e - 1] && n[e - 1] !== t) || (n[e + 1] && n[e + 1] !== t);
                if (
                  (s.push(
                    `<button class="slotbtn${i ? ` att` : ``}" data-a="pl-${e}">${i ? `🧲 引き合う` : `ここ`}</button>`,
                  ),
                  e < a.field.length)
                ) {
                  let t = a.field[e];
                  s.push(
                    `<div class="slotcard">${miniCardHTML(t.card, { cost: !1, style: `--w:52px` })}${t.pole ? `<b class="pole ${t.pole}">${t.pole}</b>` : ``}</div>`,
                  );
                }
              }
              let c = {
                "pl-N": () => {
                  ((t = `N`), o());
                },
                "pl-S": () => {
                  ((t = `S`), o());
                },
                "pl-cancel": () => {
                  (this.app.closeModal(), e(null));
                },
              };
              for (let n = 0; n <= a.field.length; n++)
                c[`pl-${n}`] = () => {
                  (this.app.closeModal(), e({ pole: t, pos: n }));
                };
              this.app.openModal(
                `<div class="sheet placesheet" data-nodismiss><h2>🧲 磁石をどう置く？</h2>
          <div class="placehead">${miniCardHTML(n, { cost: !1, style: `--w:64px` })}<p class="small">磁気の粒子・装置は<b>N極かS極</b>をもちます。となりが<b>違う極</b>なら引き合って、2体とも<b>力+1</b>。同じ極の相手の磁石を攻撃すると、<b>はじき返せます</b>。</p></div>
          <div class="polepick"><button class="btn ${t === `N` ? `gold` : `sub`}" data-a="pl-N"><b class="pole N">N</b> N極</button><button class="btn ${t === `S` ? `gold` : `sub`}" data-a="pl-S"><b class="pole S">S</b> S極</button></div>
          <p class="small">置く場所を選んでください（実験台の並び）：</p><div class="slotrow">${s.join(``)}</div>${i ? `<div class="acts"><button class="btn sub" data-a="pl-cancel" data-back>やめる（出さない）</button></div>` : ``}</div>`,
                c,
              );
            };
          o();
        });
  }
  pickPipeUI(e, t, n, i) {
    let a = e.p(t);
    return a.field.length
      ? new Promise((e) => {
          let t = [];
          for (let e = 0; e <= a.field.length; e++)
            if (
              (t.push(
                `<button class="slotbtn" data-a="pl-${e}">${e === a.field.length ? `ここ（右端＝出口の前）` : `ここ`}</button>`,
              ),
              e < a.field.length)
            ) {
              let n = a.field[e];
              t.push(
                `<div class="slotcard">${miniCardHTML(n.card, { cost: !1, style: `--w:52px` })}<b class="pole pr">💧${n.pr ?? 0}</b></div>`,
              );
            }
          let o = {
            "pl-cancel": () => {
              (this.app.closeModal(), e(null));
            },
          };
          for (let t = 0; t <= a.field.length; t++)
            o[`pl-${t}`] = () => {
              (this.app.closeModal(), e({ pole: `N`, pos: t }));
            };
          this.app.openModal(
            `<div class="sheet placesheet" data-nodismiss><h2>💧 パイプのどこに入れる？</h2>
        <div class="placehead">${miniCardHTML(n, { cost: !1, style: `--w:64px` })}<p class="small">実験台は<b>左（上流）→右（下流）</b>のパイプです。圧力は<b>ターンの終わりに1つ右へ</b>流れ、<b>右端のカード</b>から出口へ出て、その【出口】の効果になります。</p></div>
        <p class="small">入れる場所を選んでください：</p><div class="slotrow">${t.join(``)}</div>${i ? `<div class="acts"><button class="btn sub" data-a="pl-cancel" data-back>やめる（出さない）</button></div>` : ``}</div>`,
            o,
          );
        })
      : Promise.resolve({ pole: `N`, pos: 0 });
  }
  chooseStore(e, t, n, r) {
    let i = e.p(t),
      a = this.app.preEnd;
    if (a) return a.kind === `store` ? ((this.app.preEnd = null), Promise.resolve(!0)) : Promise.resolve(!1);
    let o = e.chargeCap(i) - (i.charge ?? 0),
      s = Math.min(o, n + +(e.lawKey() === `kirchhoff`));
    return new Promise((n) => {
      this.app.openModal(
        `<div class="sheet storesheet" data-nodismiss><h2>⚡ 余ったJをどうする？</h2>
        <p class="small">電気の対戦では、余ったJを<b>電荷</b>にためられます（1J＝電荷1）。電荷はターンをまたいでも<b>なくならず</b>、放電などのカードで一気に使えます。<b>電荷・持ち越し・シールドのどれか1つ</b>です。</p>
        <div class="storeopts"><button class="btn gold" data-a="store-yes"><b>⚡ 電荷にためる</b><small>電荷 ${i.charge ?? 0} → ${(i.charge ?? 0) + s}（上限${e.chargeCap(i)}）</small></button>
        <button class="btn sub" data-a="store-carry" data-back><b>💰 持ち越す</b><small>次のターンに ${r}J</small></button>
        ${this.canShield(e, t) ? `<button class="btn sub" data-a="store-shield"><b>🛡 シールドを張る</b><small>カード1枚の耐久+${Math.min(2, i.J)}（相手のターンのあいだ）</small></button>` : ``}</div></div>`,
        {
          "store-yes": () => {
            (this.app.closeModal(), n(!0));
          },
          "store-carry": () => {
            (this.app.closeModal(), (this.endPick = `carry`), n(!1));
          },
          "store-shield": () => {
            (this.app.closeModal(), (this.endPick = `shield`), n(!1));
          },
        },
      );
    });
  }
  chooseKeep(e, t, n) {
    let r = this.app.keepId;
    this.app.keepId = null;
    let i = e.p(t),
      a = r ? n.find((e) => i.hand[e] === r) : void 0;
    return Promise.resolve(a ?? null);
  }
  endPick = null;
  canShield(e, t) {
    return (
      e.s.params.shield !== !1 &&
      e.fieldRule() !== `mag` &&
      e
        .p(t)
        .field.some(
          (t) => getCard(t.card).type === `particle` || (!!e.s.params.shieldDevice && getCard(t.card).type === `device`),
        )
    );
  }
  async chooseShield(e, t, n, i) {
    let a = e.p(t),
      o = a.field.filter(
        (t) => getCard(t.card).type === `particle` || (!!e.s.params.shieldDevice && getCard(t.card).type === `device`),
      );
    if (!o.length) return null;
    let c = this.app.preEnd;
    if (((this.app.preEnd = null), c?.kind === `carry` || c?.kind === `store`)) return null;
    if (c?.kind === `shield` && c.uid !== void 0 && o.some((e) => e.uid === c.uid)) return { uid: c.uid, n };
    let l = this.endPick;
    if (((this.endPick = null), l === `carry`)) return null;
    for (;;) {
      if (
        l !== `shield` &&
        !(await new Promise((e) => {
          this.app.openModal(
            `<div class="sheet storesheet" data-nodismiss><h2>余った${a.J}Jをどうする？</h2>
          <p class="small">持ち越すか、シールドを張るかの<b>どちらか1つ</b>です。</p>
          <div class="storeopts"><button class="btn gold" data-a="end-carry" data-back><b>💰 持ち越す</b><small>次のターンに ${i}J</small></button>
          <button class="btn sub" data-a="end-shield"><b>🛡 シールドを張る</b><small>カード1枚の耐久+${n}（相手のターンのあいだ。Jは持ち越さない）</small></button></div></div>`,
            {
              "end-carry": () => {
                (this.app.closeModal(), e(!1));
              },
              "end-shield": () => {
                (this.app.closeModal(), e(!0));
              },
            },
          );
        }))
      )
        return null;
      l = null;
      let t = await new Promise((t) => {
        let s = {
            "sh-none": () => {
              (this.app.closeModal(), t(null));
            },
            "sh-back": () => {
              (this.app.closeModal(), t(`back`));
            },
          },
          c = o
            .map((i) => {
              let a = [n]
                .map(
                  (e) => (
                    (s[`sh-${i.uid}-${e}`] = () => {
                      (this.app.closeModal(), t({ uid: i.uid, n: e }));
                    }),
                    `<button class="btn sub" data-a="sh-${i.uid}-${e}">🛡 耐久+${e}（${e}J）</button>`
                  ),
                )
                .join(``);
              return `<div class="shrow">${miniCardHTML(i.card, { cost: !1, power: e.power(i), hp: e.hp(i), dmg: 0 })}<div class="opts">${a}</div></div>`;
            })
            .join(``);
        this.app.openModal(
          `<div class="sheet shieldsheet" data-nodismiss><h2>🛡 どのカードにシールドを張る？</h2>
        <p class="small">余ったJ（${a.J}J）で、実験台のカード1枚（粒子か装置）の<b>耐久</b>を上げられます（1Jにつき+1、最大+2なので、今は<b>+${n}</b>）。効くのは<b>相手のターンのあいだ</b>だけです。<br><b>シールドを張ると、Jは持ち越せません。</b>張らなければ${i}J持ち越します。</p>
        <div class="shlist">${c}</div>
        <div class="acts"><button class="btn sub" data-a="sh-back" data-back>← 戻る</button><button class="btn sub" data-a="sh-none">やめて${i}J持ち越す</button></div></div>`,
          s,
        );
      });
      if (t !== `back`) return t;
    }
  }
  chooseOption(e, t, n, i, a) {
    // 高分子：つなぐ先は、光った自分の鎖をタップして選ぶ（新しく出すときは「新しく出す」）。新しく出せないときは一覧で選ぶ
    // 無機：イオンの入れ先は、光ったビーカー（自分・相手）をタップして選ぶ（新しいビーカーは「新しいビーカー」）
    // 無機の反応表：選んだ入れ方・使い方で、答えが決まっているとき
    let au = this.app.inAuto;
    if (au && au.kind === i) {
      this.app.inAuto = null;
      let j = au.pick(n, a);
      if (j >= 0) return Promise.resolve(j);
    }
    // 電気化学：手札の金属を出すとき。組める実験台の金属の上に「電池 2/5」を出して押す。手札の金属と組むのは下のボタン、「1枚だけで置く」も選べる
    if (i === `ec_metal` && a?.length) {
      let cands = a.map((x) => (typeof x == `number` ? e.findUnit(x) : null)),
        pv = {},
        hand = [];
      a.forEach((x, k) => {
        let m = n[k].match(/電池 (\d+)\/(\d+)/);
        typeof x == `number` ? (pv[x] = `電池 ${m?.[1]}/${m?.[2]}${m?.[1] === `0` ? `（つなげない）` : ``}`) : String(x).startsWith(`h:`) && hand.push({ k, t: n[k].replace(/^手札の/, ``) });
      });
      return new Promise((res, x) => {
        ((this.app.pending = {
          kind: `target`,
          cands: cands.filter(Boolean),
          purpose: `ec_metal`,
          src: e.ecPlayCard,
          preview: pv,
          ecHand: hand,
          noNew: !a.includes(`one`),
          resolve: (u) => res(u ? cands.indexOf(u) : a.indexOf(`one`)),
          ecPick: (k) => ((this.app.pending = null), res(k), this.app.render()),
          cancel: this.app.online ? null : () => x(Error(`__cancel`)),
        }),
          this.app.render());
      });
    }
    // 直列接続・ボルタの電堆：2つをつないだ絵と「2＋1＝3」の式を出して、どちらで使うかを選ぶ
    if (i === `ec_series_use` && a?.length === 2 && a.every((x) => x?.ec)) {
      let sum = +(n[0].match(/^力(\d+)/)?.[1] ?? 0),
        bs = a.map((u) => e.ecBase(u)),
        up = sum - bs[0] - bs[1],
        pic = (u) => EU.ecBatterySVG(u.card, u.ec.pos, e.ecNegLeft(u), e.ecNegMax(u), !0, u.ec.chg, e.ecBase(u)),
        c = {};
      return new Promise((res) => {
        a.forEach((u, k) => (c[`ser-${k}`] = () => (this.app.closeModal(), res(k))));
        this.app.openModal(
          `<div class="sheet" data-nodismiss><h2>直列接続</h2><div class="ecser2">${a.map((u) => `<div>${pic(u)}<b>${escapeHTML(e.ecName(u))}</b></div>`).join(`<span class="ecwire"></span>`)}</div>
          <p class="ecform">${bs.join(`＋`)}${up ? `＋${up}` : ``}＝<b>${sum}</b></p><p>力${sum}を、どちらの電池で使いますか？（このターンだけ。もう1つの力はそのまま）</p>
          <div class="opts wrap">${a.map((u, k) => `<button class="btn" data-a="ser-${k}">${escapeHTML(e.ecName(u))}で使う：力${e.power(u)}→${n[k].match(/→(\d+)/)?.[1] ?? sum}${+(n[k].match(/→(\d+)/)?.[1] ?? 0) >= 3 && !u.ec.chg ? `（計測できる）` : ``}</button>`).join(``)}</div></div>`,
          c,
        );
      });
    }
    i?.startsWith?.(`ec_`) && a && (a = a.map((x) => (typeof x == `number` ? (e.findUnit(x)?.card ?? null) : x && typeof x == `object` ? x.card : x)));
    // 無機：入れ先が1つでも、光ったビーカーを選ぶ画面を出す。「やめる」で出す前に戻す（オンライン対戦では出さない）
    if (i === `in_ion` && a?.length) {
      let o = a.map((t) => (t === null ? null : e.findUnit(t))),
        c = {};
      // 理由（「酸の中では…」）は札から外して、下の案内に1行で出す（札がビーカーの中身を隠さないように）
      let why = new Set();
      a.forEach((e, t) => e !== null && (c[e] = n[t].replace(/^.*?入れる：/, ``).replace(/（([^（）]*(先に|溶けにくい)[^（）]*)）$/, (m, w) => (why.add(w), ``)).replace(/ビーカー（([^（）]*)）/g, `$1だけ`)));
      return new Promise((e, x) => {
        ((this.app.pending = { kind: `target`, cands: o.filter(Boolean), purpose: `in_ion`, preview: c, whys: this.app.st.inWhyOff ? [] : [...why], noNew: !a.includes(null), resolve: (t) => e(t ? o.indexOf(t) : a.indexOf(null)), cancel: this.app.online ? null : () => x(Error(`__cancel`)) }), this.app.render());
      });
    }
    // 無機：気体の実験も、使えるビーカー（自分・相手）を光らせ、上に結果を先に出す（設計の10の5）。同じビーカーに2通りあるときは一覧
    if (i === `in_gas` && a?.length && a.every((x) => x !== null) && new Set(a).size === a.length) {
      let o = a.map((t) => e.findUnit(t)),
        c = {};
      a.forEach((e, t) => (c[e] = n[t].replace(/^.*?を使い、/, ``)));
      return new Promise((e, x) => {
        ((this.app.pending = { kind: `target`, cands: o, purpose: `in_gas`, preview: c, noNew: !0, resolve: (t) => e(Math.max(0, o.indexOf(t))), cancel: this.app.online ? null : () => x(Error(`__cancel`)) }), this.app.render());
      });
    }
    // 無機：有名な液でない3つ混ぜ（量子の「【未確定】の確定」と同じ形。耐久+1を入れた数字、おすすめに印）
    if (i === `in_mix` && a?.length > 1)
      return new Promise((t) => {
        let c = {};
        a.forEach((e, n) => (c[`mx-${n}`] = () => (this.app.closeModal(), t(n))));
        this.app.openModal(
          `<div class="sheet" data-nodismiss><h2>3つ混ぜた液：どちらの水溶液にする？</h2><p class="small">耐久+1。あとから変えられません。</p>
        <div class="statepick inmixpick">${a.map((e, t) => `<div><span class="inrec${t ? ` no` : ``}">おすすめ</span>${cardHTML(`B:X:${e}`)}<button class="btn" data-a="mx-${t}">こちらにする</button></div>`).join(``)}</div></div>`,
          c,
        );
      });
    if (i === `poly_link` && a?.includes(null)) {
      let r = e.p(t),
        o = a.map((e) => (e === null ? null : r.field.find((t) => t.uid === e))),
        c = {};
      a.forEach((e, t) => e !== null && (c[e] = n[t].replace(/^.*?（/, ``).replace(/）$/, ``)));
      return new Promise((e) => {
        ((this.app.pending = { kind: `target`, cands: o.filter(Boolean), purpose: `poly_link`, preview: c, resolve: (t) => e(t ? o.indexOf(t) : a.indexOf(null)) }), this.app.render());
      });
    }
    return new Promise((e) => {
      let t =
          i === `valve`
            ? `弁：ターンの終わりの流れで、この弁の圧力を流しますか？`
            : i === `pending`
              ? `どの予約を今すぐ起こしますか？`
              : i === `hasten`
                ? `どの予約を早めますか？`
                : i === `tutor`
                  ? `観察：山札か捨て札から、手札に加えるカードを選んでください`
                  : i === `poly_cut`
                    ? `どこで切りますか？`
                  : i === `poly_sift` || i === `poly_reclaim`
                    ? `手札に加える単量体を選んでください`
                  : i === `poly_water_j`
                    ? `手札の水を何枚廃棄しますか？`
                  : i === `poly_cut_more`
                    ? `もう1か所切りますか？`
                  : i === `poly_link`
                    ? `新しく出しますか？ どの鎖につなぎますか？`
                  : i === `in_ion`
                    ? `どのビーカーに入れますか？`
                  : i === `ec_series_use`
                    ? `直列接続：合わせた力を、どちらの電池で使いますか？`
                  : i === `ec_bridge`
                    ? `塩橋：ターンの終わりに溶かさない電池を1つ選んでください`
                  : i === `ec_lead`
                    ? `鉛蓄電池：充電したこの電池を、このターン攻撃できるようにしますか？（計測はできない）`
                  : i === `ec_swap_hand`
                    ? `正極の交換：新しい正極にする手札の金属を選んでください`
                  : i === `ec_reclaim` || i === `ec_sift`
                    ? `手札に加える金属を選んでください`
                  : i === `kn_reclaim` || i === `kn_sift`
                    ? `手札に加える物質を選んでください`
                  : i === `kn_amt`
                    ? `いくつ進めますか？`
                  : i === `kn_kmno4`
                    ? `過マンガン酸カリウム：この反応をどうしますか？`
                  : i === `kn_heatx`
                    ? `熱の出入り：この反応をどうしますか？`
                  : i === `kn_runaway`
                    ? `暴走：さらに進めますか？`
                  : i === `in_mix`
                    ? `3つ混ぜた液：どの水溶液にしますか？（耐久+1。あとから変えられません）`
                  : i === `in_gas`
                    ? `どのイオンを使いますか？`
                  : i === `in_jar`
                    ? `できた気体を、今使いますか？ 集気びんにためますか？`
                  : i === `in_peek` || i === `in_flame` || i === `in_reclaim`
                    ? `手札に加えるカードを選んでください`
                  : i === `in_pay`
                    ? `1Jを払って1枚引きますか？`
                    : i === `grp_keep`
                      ? `付けられる数を超えました。どの官能基を残しますか？（残らなかったものは消えます）`
                      : i === `trash_water`
                        ? `手札の水を廃棄しますか？`
                        : `どれにしますか？`,
        o = {};
      (n.forEach((t, n) => {
        o[`opt-${n}`] = () => {
          (this.app.closeModal(), e(n));
        };
      }),
        this.app.openModal(
          `<div class="sheet" data-nodismiss><h2>${t}</h2><div class="opts wrap">${n
            .map((e, t) => {
              let n = e.indexOf(`：`),
                i =
                  n > 0
                    ? `<b>${escapeHTML(e.slice(0, n))}</b><span style="font-weight:400">${escapeHTML(e.slice(n + 1))}</span>`
                    : escapeHTML(e);
              return a?.[t]
                ? `<button class="btn sub optcard" data-a="opt-${t}">${miniCardHTML(a[t], { cost: !1, style: `--w:54px;pointer-events:none` })}<span class="optx">${i}</span></button>`
                : `<button class="btn sub" style="width:100%;flex-direction:column;align-items:flex-start;text-align:left;height:auto;padding:8px 12px" data-a="opt-${t}">${i}</button>`;
            })
            .join(``)}</div></div>`,
          o,
        ));
    });
  }
  wantsCage(e, t, n, r) {
    return this.app.askTimed(
      `${escapeHTML(getCard(r.card).name)}が${escapeHTML(getCard(n.card).name)}を壊そうとしています。ファラデーケージで防ぎますか？`,
      n.card,
      e,
    );
  }
  chooseState(e, t, n, r, i) {
    return new Promise((t) => {
      let a = i ? `あなたの` : `${escapeHTML(e.p(n.owner).name)}の`,
        o = [`st-a`, `st-b`, `st-c`, `st-d`],
        c = {};
      (r.forEach((e, n) => {
        c[o[n]] = () => {
          (this.app.closeModal(), t(e));
        };
      }),
        this.app.openModal(
          `<div class="sheet" data-nodismiss><h2>【未確定】の確定</h2><p>${a}「${escapeHTML(getCard(n.card).name)}」が確定します。${i ? `どの状態にしますか？` : `相手の粒子をどの状態にしますか？`}</p>
        <div class="statepick">${r.map((e, t) => `<div>${cardHTML(e)}<button class="btn" data-a="${o[t]}">こちらにする</button></div>`).join(``)}</div></div>`,
          c,
        ));
    });
  }
};
function lastRoomCode() {
  try {
    return localStorage.getItem(LB.labKey(`pl-lastroom`));
  } catch {
    return null;
  }
}
function rememberRoom(e) {
  try {
    localStorage.setItem(LB.labKey(`pl-lastroom`), e);
  } catch {}
}
function forgetRoom() {
  try {
    localStorage.removeItem(LB.labKey(`pl-lastroom`));
  } catch {}
}
var PhysicsApp = class {
  root;
  st = loadSettings();
  screen = `home`;
  game = null;
  me = 0;
  ais = new Map();
  busy = !1;
  pending = null;
  modal = null;
  modalHandlers = {};
  tab = `market`;
  oppClosed = new Set(); // 実験台をたたんだ相手。はじめは全員ひらいて見せる（名前をタップするとたたむ）
  undoSnap = null;
  research = null;
  setup = { players: 2, level: `normal`, field: `random`, tier: 4, opp: `auto`, series: 1 };
  series = null;
  cpuFace = new Map();
  onlineCpus = [];
  cpuTier = 4;
  timeLimitSel = 0;
  onlineSeriesSel = 1;
  pickSent = new Set();
  turnClock = null;
  netTimer = null;
  autoAll = !1;
  giveUp = !1;
  spectate = !1;
  wpHist = [];
  recSnaps = [];
  recGame = null;
  recKey = ``;
  rpFrames = [];
  rpGame = null;
  rpKey = ``;
  lastRpId = null;
  rpShared = !1;
  rematch = null;
  rmSetup = null;
  rmGames = [];
  lastRp = null;
  rpList = [];
  otherRooms = [];
  otherAt = 0;
  otherAsked = new Set();
  rp = null;
  hlSrc = null;
  hlWait = null;
  wpGame = null;
  wpKey = ``;
  specTier = [99, 99];
  specOpen = !1;
  dexTab = `cards`;
  dexField = `neutral`;
  achGroup = ``;
  setTab = `look`;
  deckField = `mech`;
  deckEdit = null;
  lobbyTab = `make`;
  lastDmg = new Map();
  attackFrom = null;
  blackType = ``; // 闇市でしぼりこむカードの種類（空なら全部）
  attackPow = 0;
  newAch = [];
  practiceOpen = !1;
  // デッキは1つの保存（pl-decks）のまま、今のラボの分野だけを見せる（lab-split2【6-5】）
  deckListHTML() {
    LB.inLab(this.deckField) || (this.deckField = CARD_FIELD_IDS.find(LB.inLab));
    let e = this.deckField,
      t = loadDecks()[e];
    return `<h2>最初のデッキ</h2><p class="small">対戦は、この分野で「★使う」にしたデッキ（10枚）で始まります。1周目の手札5枚のうち4枚は電池です（電池が4枚未満ならあるだけ）。作っていない分野は、はじめて遊ぶ前に作ります。</p>
      <div class="fieldpick">${CARD_FIELD_IDS.filter(LB.inLab).map((t) => `<button class="${t === e ? `on` : ``}" data-a="deckfield" data-v="${t}" style="--fc:var(--f-${t})">${escapeHTML(FIELD_NAMES[t] ?? t)}</button>`).join(``)}</div>${(t?.list ?? []).map((e, n) => `<div class="deckrow${t.sel === n ? ` on` : ``}"><button class="btn sub" data-a="decksel" data-v="${n}">${t.sel === n ? `★ 使う` : `☆ これを使う`}</button><b>${escapeHTML(e.name)}</b><span class="small">${e.cards.length}枚</span><button class="btn sub" data-a="deckedit" data-v="${n}">直す</button><button class="btn sub" data-a="deckdel" data-v="${n}">消す</button></div>`).join(``) || `<p class="small">まだありません。</p>`}
      ${(t?.list.length ?? 0) >= 3 ? `<p class="small">1つの分野に保存できるのは3つまでです（新しく作るときは、どれかを消すか直してください）。</p>` : `<button class="btn" data-a="decknew">＋ 新しいデッキを作る（${t?.list.length ?? 0}/3）</button>`}`;
  }
  openDeckEditor() {
    let e = this.deckEdit;
    if (!e) return;
    let t = starterCardLimits(e.field),
      n = Object.keys(t),
      i = (t) => e.cards.filter((e) => e === t).length,
      a = deckProblem(e.field, e.cards),
      o = n
        .map(
          (n) =>
            `<div class="deckcard">${miniCardHTML(n, { cls: `peekable`, style: `--w:58px` })}<div class="dcnt"><button class="btn sub" data-a="dk-${n}-m" ${i(n) ? `` : `disabled`}>−</button><b>${i(n)}</b><button class="btn sub" data-a="dk-${n}-p" ${i(n) < t[n] && e.cards.length < 10 && !deckComboProblem(e.field, [...e.cards, n]) ? `` : `disabled`}>＋</button></div><small>上限${t[n]}${e.field === `sugar` && (n === `S78` || n === `S79`) ? `<br>（${n === `S78` ? `果糖` : `ブドウ糖`}と合わせて）` : ``}</small></div>`,
        )
        .join(``),
      s = {
        "dk-cancel": () => {
          let t = e.done;
          ((this.deckEdit = null), this.closeModal(), this.render(), t?.(!1));
        },
        "dk-default": () => {
          ((e.cards = starterDeck(e.field)), this.openDeckEditor());
        },
        "dk-save": () => {
          if (deckProblem(e.field, e.cards)) return;
          let t = (document.getElementById(`deckname`)?.value ?? ``).trim();
          saveDeck(e.field, e.idx, { name: t, cards: [...e.cards] });
          let n = e.done;
          ((this.deckEdit = null), this.closeModal(), this.render(), n?.(!0));
        },
      };
    for (let t of n)
      ((s[`dk-${t}-p`] = () => {
        let n = document.getElementById(`deckname`)?.value;
        // 糖質化学：ブドウ糖と果糖は合わせて1枚まで（入れられないときは何もしない）
        if (deckComboProblem(e.field, [...e.cards, t])) return;
        (n !== void 0 && (e.name = n), e.cards.push(t), this.openDeckEditor());
      }),
        (s[`dk-${t}-m`] = () => {
          let n = document.getElementById(`deckname`)?.value;
          n !== void 0 && (e.name = n);
          let r = e.cards.lastIndexOf(t);
          (r >= 0 && e.cards.splice(r, 1), this.openDeckEditor());
        }));
    this.openModal(
      `<div class="sheet decksheet" data-nodismiss><h2>🃏 ${escapeHTML(FIELD_NAMES[e.field] ?? e.field)}の最初のデッキ</h2>
      <p class="small">ちょうど<b>10枚</b>にします。1周目の手札5枚のうち4枚は電池です。論文など点が入るカードは入れられません。</p>
      <input id="deckname" class="deckname" maxlength="20" placeholder="デッキの名前（空なら「${escapeHTML(FIELD_NAMES[e.field] ?? e.field)}デッキ1」など）" value="${escapeHTML(e.name)}">
      <div class="decktotal ${e.cards.length === 10 ? `ok` : ``}">${e.cards.length} / 10枚</div>
      <div class="deckgrid">${o}</div>
      ${a && e.cards.length === 10 ? `<p class="small warn">${escapeHTML(a)}</p>` : ``}
      <div class="acts"><button class="btn sub" data-a="dk-default">おすすめにする</button><button class="btn sub" data-a="dk-cancel" data-back>やめる</button><button class="btn" data-a="dk-save" ${a ? `disabled` : ``}>保存する</button></div></div>`,
      s,
    );
  }
  async ensureDeck(e) {
    return (
      selectedDeck(e) ||
      (((await new Promise((t) => {
        let n = loadDecks()[e],
          r = n && n.list.length >= 3 ? n.sel : -1;
        ((this.deckEdit = { field: e, idx: r, name: r >= 0 ? n.list[r].name : ``, cards: starterDeck(e), done: t }),
          this.openDeckEditor(),
          this.toast(
            `${FIELD_NAMES[e] ?? e}ではじめて遊ぶので、最初のデッキを作りましょう（おすすめのままでも保存できます）`,
            !0,
          ));
      }))
        ? selectedDeck(e)
        : null) ??
        starterDeck(e))
    );
  }
  keepId = null;
  toggleKeep(e) {
    ((this.keepId = this.keepId === e ? null : e),
      this.toast(this.keepId ? `📌「${getCard(e).name}」を次のターンに残します` : `📌 残すのをやめました`),
      this.render());
  }
  prePlace = null;
  preDiscard = null;
  pickPlacement(e, t, n, r) {
    return new HumanDecider(this).pickPlacementUI(e, t, n, r);
  }
  goBack() {
    let e = document.getElementById(`modal-root`);
    if (this.modal) {
      let t = e?.querySelector(`[data-back]`);
      return t
        ? (t.click(), !0)
        : (e?.querySelector(`[data-nodismiss]`) ||
            ((this.practiceOpen &&= !1), (this.specOpen = !1), this.closeModal(), this.render()),
          !0);
    }
    let t = document.querySelector(`[data-a="skip"]`);
    return t
      ? (t.click(), !0)
      : this.screen === `battle` && this.rp
        ? (this.exitReplay(), !0)
        : this.screen === `battle`
          ? (document.querySelector(`[data-a="quit"]`)?.click(), !0)
          : this.screen !== `home` && ((this.screen = `home`), this.render(), window.scrollTo(0, 0), !0);
  }
  endSent = !1;
  tut = null;
  online = null;
  guideFromHome = !1;
  fxQ = [];
  fxBusy = !1;
  fxFeed = [];
  confettiFor = new WeakSet();
  fxRects = [];
  curRects = new Map();
  lastRects = new Map();
  installEvt = null;
  codeInput = ``;
  friends = [];
  friendsLoaded = !1;
  friendName = ``;
  roomMode = `code`;
  friendSel = new Set();
  invites = [];
  invAt = 0;
  seenUids = new Set();
  liftHand = -1;
  banner = null;
  bannerNext = null;
  constructor(e) {
    ((this.root = e),
      e.addEventListener(`click`, (e) => this.onClick(e)),
      e.addEventListener(`change`, (e) => {
        let t = e.target;
        (t.id === `importfile` && t.files?.[0] && this.importSave(t.files[0]),
          t.id === `rpjump` && t.value !== `` && (this.rpStop(), this.showFrame(Number(t.value))));
      }),
      e.addEventListener(`input`, (e) => {
        let t = e.target;
        if (
          (t.id === `nick` && ((this.st.nickname = t.value), saveSettings(this.st)),
          t.id === `spectier0` || t.id === `spectier1`)
        ) {
          let e = t.id === `spectier0` ? 0 : 1;
          this.specTier[e] = Number(t.value);
          let n = document.getElementById(`${t.id}-v`);
          n &&
            (n.textContent = `Lv.${t.value} ${levelTitles(levelCount(this.setup.field === `random` ? null : this.setup.field), this.setup.field)[Number(t.value) - 1]}`);
        }
        if (t.id === `tier`) {
          this.setup.tier = Number(t.value);
          let e = document.getElementById(`tier-v`);
          e && (e.textContent = `Lv.${t.value} ${levelTitles(levelCount(this.setup.field), this.setup.field)[Number(t.value) - 1]}`);
        }
        if (t.id === `cputier`) {
          this.cpuTier = Number(t.value);
          let e = document.getElementById(`cputier-v`);
          e && (e.textContent = `Lv.${t.value} ${GENERAL_LEVEL_TITLES[Number(t.value) - 1]}`);
        }
        if (t.id === `bgmvol` || t.id === `sfxvol`) {
          (t.id === `bgmvol` ? (this.st.bgmVol = Number(t.value)) : (this.st.sfxVol = Number(t.value)),
            setVolumes(this.st.bgmVol / 100, this.st.sfxVol / 100),
            saveSettings(this.st));
          let e = document.getElementById(t.id + `-v`);
          (e && (e.textContent = t.value), t.id === `sfxvol` && playSound(`buy`));
        }
        // 「好きな色」：選んでいる間は色だけ変え、決めたら（change）設定画面を描き直す
        if (t.dataset.look) {
          ((this.st[t.dataset.look] = t.value), applyCardLook(this.st), saveSettings(this.st));
          return;
        }
        (t.id === `code` && (this.codeInput = t.value.replace(/\D/g, ``).slice(0, 4)),
          t.id === `friendname` && (this.friendName = t.value.slice(0, 12)));
      }),
      e.addEventListener(`change`, (e) => {
        e.target.dataset?.look && this.render();
      }),
      e.addEventListener(`dragstart`, (e) => {
        let t = e.target.closest(`[data-hand]`);
        t && e.dataTransfer && e.dataTransfer.setData(`text/plain`, t.dataset.hand);
      }),
      e.addEventListener(`dragover`, (e) => {
        let t = e.target.closest(`.field.mine`);
        t && (e.preventDefault(), t.classList.add(`drop`));
      }),
      e.addEventListener(`drop`, (e) => {
        if (!e.target.closest(`.field.mine`)) return;
        e.preventDefault();
        let t = Number(e.dataTransfer?.getData(`text/plain`));
        Number.isNaN(t) || this.playCard(t);
      }),
      this.applyTheme(),
      setSoundOn(this.st.sound),
      setSoundStyle(this.st.soundStyle),
      this.applyFont(),
      checkSavedGameVersion() && setTimeout(() => this.toast(`アプリが新しくなったので、${LB.THIS_LAB.name}の途中の練習の対戦は終わりました`), 800),
      setVolumes(this.st.bgmVol / 100, this.st.sfxVol / 100),
      unlockAudioOnTouch(),
      this.render());
    let t = location.hash.match(/^#battle-(\d)/);
    t && ((this.setup.players = Number(t[1])), (this.st.motion = !1), this.startPractice());
    let n = 0;
    window.addEventListener(`resize`, () => {
      (clearTimeout(n), (n = window.setTimeout(() => this.fitScreen(), 120)), this.inLines());
    });
    // 無機の線は、画面や実験台を動かしたら引き直す
    document.addEventListener(`scroll`, () => this.pending?.purpose === `in_ion` && this.inLines(), { capture: !0, passive: !0 });
    try {
      history.pushState({ pl: 1 }, ``);
    } catch {}
    if (
      (window.addEventListener(`popstate`, () => {
        if (this.goBack())
          try {
            history.pushState({ pl: 1 }, ``);
          } catch {}
        else history.back();
      }),
      window.addEventListener(`beforeinstallprompt`, (e) => {
        (e.preventDefault(), (this.installEvt = e), this.screen === `home` && this.render());
      }),
      window.addEventListener(`appinstalled`, () => {
        ((this.installEvt = null), this.render());
      }),
      location.hash === `#dex` && ((this.screen = `dex`), this.render()),
      !location.hash &&
        hasUnreadNews() &&
        tutorialDone() &&
        setTimeout(() => {
          this.screen === `home` && !this.modalOpen() && this.showNews();
        }, 1500),
      location.hash === `#tutorial` && this.startTutorial(),
      startRecordSender(),
      location.hash === `#gallery`)
    ) {
      this.root.innerHTML = `<div class="page" style="max-width:none"><div style="display:flex;flex-wrap:wrap;gap:14px">${[
        ...activeCardIds(),
        ...DISCOVERY_IDS,
      ]
        .filter((e) => {
          let t = new URLSearchParams(location.search),
            n = t.get(`ids`),
            r = t.get(`pre`);
          return n
            ? n.split(`,`).includes(e)
            : r
              ? r.split(`,`).some((t) => e.startsWith(t))
              : !location.search.includes(`disc`) || e.startsWith(`D`);
        })
        .map((e) => miniCardHTML(e, { style: `--w:120px` }))
        .join(``)}</div></div>`;
      return;
    }
    let i = location.hash.match(/^#guide-(\d)$/);
    i && this.openModal(guideHTML(Number(i[1]), !0));
    let o = location.hash.match(/^#r=([A-Za-z0-9]{6})$/);
    o && (history.replaceState(null, ``, location.pathname), this.openShared(o[1]));
    let s = location.hash.match(/^#card-(\w+)$/);
    s && this.openModal(`<div class="sheet">${cardHTML(s[1])}${cardGlossaryHTML(s[1])}</div>`);
    let c = location.hash.match(/^#auto-(\d)/);
    c &&
      ((this.setup.players = Number(c[1])),
      (this.st.motion = !1),
      (this.st.sound = !1),
      setSoundOn(!1),
      (this.autoAll = !0),
      this.startPractice());
  }
  applyTheme() {
    document.body.className = `theme-${this.st.theme} lab-${LB.LAB}`; // ラボの印（ロゴの色）を消さない（lab-sugar2【0】）
    this.applyMotion();
    applyCardLook(this.st);
  }
  // 「動きを減らす」のとき、くり返す飾りも止める（view.css の data-motion）
  applyMotion() {
    document.documentElement.dataset.motion = this.st.motion === !1 ? `off` : `on`;
  }
  stageBusy() {
    return this.bigBusy || !!document.querySelector(`.fxp-myturn, .fxp-vs, .turnbar`);
  }
  whenStageFree(e, t = 0) {
    !this.stageBusy() || t >= 8e3 ? e() : setTimeout(() => this.whenStageFree(e, t + 250), 250);
  }
  toast(e, t = !1) {
    let n = () => {
      let n = document.createElement(`div`),
        r = document.querySelectorAll(`.toast`).length;
      ((n.className = `toast` + (t ? ` gold` : ``)),
        n.style.setProperty(`--ti`, String(r)),
        (n.innerHTML = replaceEmoji(e)),
        document.body.appendChild(n),
        setTimeout(() => n.remove(), t ? 2600 : 1900));
    };
    t ? this.whenStageFree(n) : n();
  }
  onClick(e) {
    let t = e.target.closest(`[data-a]`);
    if (!t) {
      e.target.classList.contains(`modal`) &&
        !this.pending &&
        this.modal &&
        !this.modal.includes(`data-nodismiss`) &&
        this.closeModal();
      return;
    }
    let n = t.dataset.a,
      r = t.dataset.v ?? ``,
      i = this.modalHandlers[n];
    playSound(/close|cancel|back$|no$/.test(n) || (n === `goto` && r === `home`) ? `close` : `tap`);
    if (i) {
      i();
      return;
    }
    let a = Number(r);
    switch (n) {
      case `goto`:
        ((this.screen = r),
          r === `reform` && markReformSeen(),
          (r === `friends` || r === `lobby`) && this.loadFriends(!0),
          this.render(),
          (r === `reform` || r === `solid` || r === `org` || r === `poly` || r === `home`) && window.scrollTo(0, 0));
        break;
      case `rjump`:
        document.getElementById(r)?.scrollIntoView({ behavior: `smooth`, block: `start` });
        break;
      case `theme`:
        ((this.st.theme = r), saveSettings(this.st), this.applyTheme(), this.render());
        break;
      case `settitle`:
        (setTitle(r || null), this.render());
        break;
      case `gold`:
        (setGoldFrame(r === `on`), document.body.classList.toggle(`goldframe`, r === `on`), this.render());
        break;
      case `board`:
        (setBoardSkin(r), applyCosmetics(), this.render());
        break;
      case `back`:
        (setCardBack(r), applyCosmetics(), this.render());
        break;
      case `tlimit`:
        ((this.timeLimitSel = Number(r)), this.render());
        break;
      case `oseries`:
        ((this.onlineSeriesSel = Number(r)), this.render());
        break;
      case `away`: {
        let e = this.online;
        if (!e || e.myIdx < 0) break;
        let t = !e.away.has(e.myIdx);
        e.send({ t: `away`, idx: e.myIdx, on: t })
          .then(() => this.toast(t ? `相手に「移動中」と表示しました` : `移動中の表示を消しました`))
          .catch((e) => this.toast(escapeHTML(e.message)));
        break;
      }
      case `opick`: {
        let e = this.online,
          t = e?.series;
        if (!e || !t || this.pickSent.has(e.gameIdx)) break;
        (this.pickSent.add(e.gameIdx), askSeriesField(t, `あなた`, !0, null).then((t) => e.sendPick(t)));
        break;
      }
      case `rejoin`: {
        let e = lastRoomCode();
        e && this.enterRoom(e);
        break;
      }
      case `rejoinx`:
        (this.closeModal(), this.enterRoom(r));
        break;
      // もう片方のラボへ（lab-split2【2】）。対戦の途中でも移れる。途中の対戦はラボごとに残る
      case `labswitch`:
        this.goOtherLab(r);
        break;
      // もう片方のラボの部屋に入る（合言葉・招待。lab-split2【7】）
      case `labjoin`:
        (this.closeModal(), LB.setLabIntent({ join: r }), LB.switchLab(LB.OTHER_LAB));
        break;
      case `news`:
        this.showNews();
        break;
      case `lawnext`: {
        let e = this.game;
        e?.s.lawNext &&
          this.openModal(
            `<div class="sheet"><h2>⏳ 次の法則（${(e.s.lawAt ?? 0) + 1}周目から）</h2>${cardHTML(e.s.lawNext)}<p class="small">${e.s.params.lawEvery}周ごとに、この分野の法則からランダムに1つが「時代の法則」として全員に効きます。次に来る法則は、いつも先に分かります。</p><div class="acts"><button class="btn" data-a="close">とじる</button></div></div>`,
          );
        break;
      }
      case `practice`:
        ((this.practiceOpen = !0), this.render());
        break;
      case `spectate`:
        ((this.specOpen = !0), this.render());
        break;
      case `wpinfo`:
        this.openModal(
          `<div class="sheet"><h2>🔮 勝率</h2><p>今の盤面（点・J・デッキ・実験台・研究テーマなど）から、AIが「それぞれが最後に勝つ確率」を見こんだものです。ターンが終わるたびに変わります。</p><p class="small">その分野のコンピューターどうしの対戦をたくさん見て学んだ見こみなので、外れることもあります。</p><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
        );
        break;
      case `specclose`:
        ((this.specOpen = !1), this.closeModal(), this.render());
        break;
      case `specgo`:
        this.startSpectate();
        break;
      case `practiceclose`:
        ((this.practiceOpen = !1), this.closeModal(), this.render());
        break;
      case `soundStyle`:
        ((this.st.soundStyle = r), setSoundStyle(r), saveSettings(this.st), this.render());
        (playSound(`dp`), soundOn && prepareSounds());
        break;
      case `cardDesign`:
      case `cardFrame`:
      case `cardPaper`:
        ((this.st[n] = r), applyCardLook(this.st), saveSettings(this.st), this.render());
        break;
      case `cardreset`:
        ((this.st.cardDesign = `std`), (this.st.cardFrame = this.st.cardPaper = ``));
        (applyCardLook(this.st), saveSettings(this.st), this.render());
        break;
      case `font`:
        ((this.st.font = r), this.applyFont(), saveSettings(this.st), this.render());
        break;
      case `export`:
        this.exportSave();
        break;
      case `import`:
        document.getElementById(`importfile`)?.click();
        break;
      case `sound`:
        ((this.st.sound = r === `on`), setSoundOn(this.st.sound), saveSettings(this.st), this.render());
        break;
      case `motion`:
        ((this.st.motion = r === `on`), this.applyMotion(), saveSettings(this.st), this.render());
        break;
      case `speed`:
        ((this.st.aiSpeed = r), saveSettings(this.st), this.render());
        break;
      case `motion`:
        ((this.st.motion = r === `on`), this.applyMotion(), saveSettings(this.st), this.render());
        break;
      case `hints`:
        ((this.st.hints = r === `on`), saveSettings(this.st), this.render());
        break;
      case `gloss`:
        ((this.st.gloss = r === `on`), saveSettings(this.st), this.render());
        break;
      case `pcancel`:
        this.pending?.cancel?.();
        break;
      case `inshow`:
        this.inShowCard(r);
        break;
      case `dexrt`:
        this.dexRtOpen();
        break;
      case `rtopen`:
        this.game && this.rtOpen();
        break;
      // 電気化学：つなぐ・手札の金属と組む・電池の表
      case `econ`:
        this.ecConnectUI(+r);
        break;
      case `ecpick`:
        this.pending?.ecPick?.(+r);
        break;
      case `ectbl`:
        this.ecTableOpen(r || `now`);
        break;
      case `ecpv`:
        this.ecPairView(r);
        break;
      case `ect`:
        this.ecTableAct(r);
        break;
      // 反応速度論：反応の予定表
      case `knsch`:
        this.game && this.openModal(KU.knScheduleHTML(this.game, this.me));
        break;
      case `rt`:
        this.rtAct(r);
        break;
      case `inwhy`:
        ((this.st.inWhyOff = r !== `on`), saveSettings(this.st), this.render());
        break;
      case `next`:
        if (this.bannerNext) {
          let e = this.bannerNext;
          ((this.bannerNext = null), e());
        }
        break;
      case `status`:
        this.showStatus();
        break;
      case `players`:
        ((this.setup.players = a),
          // 2人対戦だけの分野（物性）を選んでいて人数を変えたら、おまかせに戻す
          this.setup.field && this.setup.field !== `random` && !fieldsForPlayers(a).includes(this.setup.field) && (this.setup.field = `random`),
          this.render());
        break;
      case `series`:
        ((this.setup.series = a), this.render());
        break;
      case `seriesnext`:
        (this.closeModal(), (this.practiceOpen = !1), this.nextSeriesGame());
        break;
      case `level`:
        ((this.setup.level = r), this.render());
        break;
      case `field`:
        ((this.setup.field = r), this.render());
        break;
      case `fieldtab`:
        ((this.fieldTab = r), this.render());
        break;
      case `oppr`:
        ((this.setup.opp = r), this.render());
        break;
      case `start`: {
        let e = this.setup.field;
        if (FIELD_TUTORIALS[e] && !fieldTutorialDone(e) && this.setup.series <= 1) {
          (this
            .openModal(`<div class="sheet"><h2>${escapeHTML(FIELD_NAMES[e])}の分野は初めてです</h2><p>${escapeHTML(FIELD_NAMES[e])}には、ほかの分野とちがう<b>特別なしくみ</b>があります。実際に動かしながら覚える<b>チュートリアル</b>（数分）をやってみますか？</p>
            <div class="acts"><button class="btn gold" data-a="ftut" data-v="${e}">チュートリアルをやる</button><button class="btn sub" data-a="startskip">やらずに対戦する</button></div></div>`),
            markFieldTutorialDone(e));
          break;
        }
        (clearSavedGame(), (this.series = null), this.startPractice());
        break;
      }
      case `startskip`:
        (this.closeModal(), clearSavedGame(), (this.series = null), this.startPractice());
        break;
      case `resume`:
        this.resumePractice();
        break;
      case `install`:
        this.doInstall();
        break;
      case `tochem`:
        break;
      case `noinstall`:
        try {
          localStorage.setItem(`pl-noinstall`, `1`);
        } catch {}
        this.render();
        break;
      case `close`:
        this.closeModal();
        break;
      case `hand`:
        this.clickHand(a);
        break;
      case `unit`:
        this.clickUnit(a);
        break;
      case `market`:
        this.clickMarket(`market`, a);
        break;
      case `supplybuy`:
        this.clickMarket(`supply`, a);
        break;
      case `tab`:
        ((this.tab = r), r === `theme` && (this.shelfNew = !1), this.render());
        break;
      case `blacktype`:
        ((this.blackType = r), this.render(), document.querySelector(`.shelf .cardrow`)?.scrollTo(0, 0));
        break;
      case `shelfgo`:
        ((this.tab = `theme`),
          (this.shelfNew = !1),
          document.getElementById(`bigfx`)?.click(),
          this.render());
        break;
      case `shelfbuy`:
        this.clickMarket(`shelf`, a);
        break;
      case `basebuy`:
        this.clickMarket(`base`, a);
        break;
      case `blackbuy`:
        this.clickMarket(`black`, a);
        break;
      case `opp`:
        (this.oppClosed.has(a) ? this.oppClosed.delete(a) : this.oppClosed.add(a), this.render());
        break;
      case `playall`:
        this.playAllEnergy();
        break;
      case `undo`:
        this.undo();
        break;
      case `end`:
        this.confirmEnd();
        break;
      case `hasten`: {
        let e = this.game;
        this.doOrSend({ t: `hasten` }, async () => {
          await e.hasten();
        });
        break;
      }
      case `research`:
        this.openResearch();
        break;
      case `rzone`:
        this.research && ((this.research.zone = r), this.showResearch());
        break;
      case `rpick`:
        this.pickResearch(t.dataset.z, a);
        break;
      case `rgo`:
        this.doResearch();
        break;
      case `discard`:
        this.showDiscard();
        break;
      case `chargeinfo`:
        if (this.game) {
          let e = this.game.p(this.me);
          this.isMyTurn() && !this.pending && this.game.chargeToJLeft(e) > 0
            ? this.showConvert()
            : this.toast(
                `⚡ 電荷 ${e.charge ?? 0}／${this.game.chargeCap(e)}<br>ターンをまたいでも残る、電気の力。<br>放電などのカードで使います。<br>自分のターンに1回、電荷2ごとに+1Jにできます。`,
              );
        }
        break;
      case `decktab`:
        ((this.deckTab = r), this.showDiscard());
        break;
      case `oppdeck`:
      case `finaldeck`:
        this.showDiscard(a);
        break;
      case `highlight`:
        this.showHighlights(0, this.resultHl());
        break;
      case `rphl`:
        this.rp?.hl && (this.rpStop(), this.showHighlights(0, this.rp.hl));
        break;
      case `replays`:
        this.openReplays();
        break;
      case `rpopen`:
        this.openReplay(r);
        break;
      case `rpshare`:
        this.doShare(r);
        break;
      case `rematch`:
        this.startRematch();
        break;
      case `rmquit`:
        ((this.rematch = null),
          (this.rmGames = []),
          (this.screen = `home`),
          (this.game = null),
          this.render(),
          window.scrollTo(0, 0));
        break;
      case `rpcopy`:
        navigator.clipboard?.writeText(r).then(
          () => this.toast(`コピーしました`),
          () => this.toast(`コピーできませんでした。長押しで選んでください`),
        );
        break;
      case `rpcode`: {
        let e = document.getElementById(`rpcodein`)?.value ?? ``;
        this.openShared(e);
        break;
      }
      case `rpdel`: {
        let e = this.rpList.find((e) => e.id === r);
        e &&
          this.openModal(
            `<div class="sheet"><h2>🗑 記録を消す</h2><p>${escapeHTML(replayTitle(e))}の記録を消します。ログインしていれば、同じアカウントのほかの端末からも消えます。もとに戻せません。</p>
          <div class="acts"><button class="btn" data-a="rpdelok">消す</button><button class="btn sub" data-a="close">やめる</button></div></div>`,
            {
              rpdelok: () => {
                (this.closeModal(),
                  deleteReplay(e).then(async () => {
                    ((this.rpList = this.rpList.filter((t) => t.id !== e.id)),
                      this.lastRpId === e.id && (this.lastRpId = null),
                      this.render(),
                      this.toast(`記録を消しました`));
                  }));
              },
            },
          );
        break;
      }
      case `rplast`:
        if (this.lastRpId) {
          let e = this.lastRpId;
          setTimeout(() => void this.openReplay(e), 300);
        }
        break;
      case `rpfav`: {
        let e = this.rpList.find((e) => e.id === r);
        e && ((e.fav = !e.fav), setReplayFav(e, e.fav), this.render());
        break;
      }
      case `rpprev`:
        (this.rpStop(), this.showFrame((this.rp?.i ?? 0) - 1));
        break;
      case `rpnext`:
        (this.rpStop(), this.showFrame((this.rp?.i ?? 0) + 1));
        break;
      case `rpplay`:
        this.rp &&
          (this.rp.timer
            ? this.rpStop()
            : (this.rp.timer = window.setInterval(() => {
                this.rp &&
                  (this.rp.i >= this.rp.data.frames.length - 1
                    ? (this.rpStop(), this.render())
                    : this.showFrame(this.rp.i + 1));
              }, 1300)),
          this.render());
        break;
      case `rpexit`:
        this.exitReplay();
        break;
      case `log`:
        this.showLog();
        break;
      case `fieldsinfo`:
        this.game?.s.fields &&
          this.toast(`この対戦の分野は<br><b>${this.game.s.fields.map((e) => FIELD_NAMES[e] ?? e).join(`・`)}</b>です`);
        break;
      case `activefx`:
        this.openModal(
          `<div class="sheet"><h2>⚡ 今はたらいている効果</h2><div class="actfx">${this.activeHTML()}</div><div class="acts"><button class="btn" data-a="close">閉じる</button></div></div>`,
        );
        break;
      case `lawcard`:
        if (this.game?.s.law) {
          let e = this.game.s.law;
          this.openModal(
            `<div class="sheet"><p class="small">法則は全員で共有する場所に1枚だけ置かれ、<b>全員</b>に効きます。だれかが新しい法則を出すと入れかわります。</p>${cardHTML(e)}${cardGlossaryHTML(e)}<div class="acts"><button class="btn" data-a="close">閉じる</button></div></div>`,
          );
        }
        break;
      case `pickopp`:
        if (this.pending?.kind === `opp`) {
          let e = this.pending.resolve;
          ((this.pending = null), this.closeModal(), e(a));
        }
        break;
      case `skip`:
        if (this.pending?.kind === `target`) {
          let e = this.pending.resolve;
          ((this.pending = null), e(null));
        } else if (this.pending?.kind === `hand`) {
          let e = this.pending.resolve;
          ((this.pending = null), e(null));
        }
        this.render();
        break;
      case `goback`:
        this.goBack();
        break;
      case `renameuser`:
        if (this.online) {
          this.toast(`オンライン対戦の部屋にいるあいだは変えられません`);
          break;
        }
        this.openModal(
          `<div class="sheet"><h2>ユーザー名を変える</h2><p class="small">2〜12文字（ひらがな・カタカナ・漢字・英数字・「ー」「_」）。ほかの人と同じ名前は使えません。ログインにも新しい名前を使います。</p>
          <input class="field-input" id="newname" maxlength="12" value="${escapeHTML(this.st.nickname)}"><p class="small warn" id="renmsg"></p>
          <div class="acts"><button class="btn sub" data-a="close" data-back>やめる</button><button class="btn" data-a="dorename">変える</button></div></div>`,
          {
            dorename: () => {
              let e = (document.getElementById(`newname`)?.value ?? ``).trim(),
                t = document.getElementById(`renmsg`);
              ne(e)
                .then(() => {
                  ((this.st.nickname = e),
                    saveSettings(this.st),
                    re(e),
                    this.closeModal(),
                    this.toast(`ユーザー名を「${escapeHTML(e)}」にしました`),
                    this.render());
                })
                .catch((e) => {
                  t && (t.textContent = e.message);
                });
            },
          },
        );
        break;
      case `logout`:
        this.openModal(
          `<div class="sheet"><h2>ログアウトしますか？</h2><p>この端末の記録は、クラウドに保存されています。もう一度ログインすると、続きから遊べます。</p>
          <div class="acts"><button class="btn sub" data-a="close" data-back>やめる</button><button class="btn" data-a="dologout">ログアウト</button></div></div>`,
          {
            dologout: () => {
              // 次のログインで、ラボを選ぶ画面をまた出す（lab-split2【2】）
              (LB.markLabChosen(!1), ie(), te(), ee().finally(() => location.reload()));
            },
          },
        );
        break;
      case `deckfield`:
        ((this.deckField = r), this.render());
        break;
      case `decksel`:
        (selectDeck(this.deckField, a), this.render());
        break;
      case `deckdel`:
        (deleteDeck(this.deckField, a), this.render());
        break;
      case `deckedit`: {
        let e = loadDecks()[this.deckField]?.list[a];
        e &&
          ((this.deckEdit = { field: this.deckField, idx: a, name: e.name, cards: [...e.cards] }),
          this.openDeckEditor());
        break;
      }
      case `decknew`:
        if ((loadDecks()[this.deckField]?.list.length ?? 0) >= 3) break;
        ((this.deckEdit = { field: this.deckField, idx: -1, name: ``, cards: starterDeck(this.deckField) }),
          this.openDeckEditor());
        break;
      case `newsreform`:
        (this.closeModal(), (this.screen = `reform`), this.render(), window.scrollTo(0, 0));
        break;
      case `tempinfo`:
        this.game?.s.temp !== void 0 && this.openTempInfo();
        break;
      case `newssolid`:
        (this.closeModal(), (this.screen = `solid`), this.render(), window.scrollTo(0, 0));
        break;
      case `neworg`:
        (this.closeModal(), (this.screen = `org`), this.render(), window.scrollTo(0, 0));
        break;
      case `newpoly`:
        (this.closeModal(), (this.screen = `poly`), this.render(), window.scrollTo(0, 0));
        break;
      case `newinorg`:
        (this.closeModal(), (this.screen = `inorg`), this.render(), window.scrollTo(0, 0));
        break;
      case `newechem`:
        (this.closeModal(), (this.screen = `echem`), this.render(), window.scrollTo(0, 0));
        break;
      case `newkin`:
        (this.closeModal(), (this.screen = `kin`), this.render(), window.scrollTo(0, 0));
        break;
      case `newsugar`:
        (this.closeModal(), (this.screen = `sugar`), this.render(), window.scrollTo(0, 0));
        break;
      case `rules`: {
        let e = this.game;
        e &&
          this.openModal(
            `<div class="sheet"><h2>⚠ この対戦の特別ルール</h2><ul class="rulelist">${this.specialRules(e)
              .map((e) => `<li>${e}</li>`)
              .join(
                ``,
              )}</ul><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
          );
        break;
      }
      case `quit`: {
        if (this.rp) {
          this.exitReplay();
          break;
        }
        let e = this.online
            ? this.game && !this.game.s.finished
              ? `オンライン対戦からぬけますか？<br>ぬけても<b>負けにはなりません</b>。ホームの「オンライン対戦にもどる」で続きから戻れます（どちらかが新しいオンライン対戦を始めると、この対戦は勝ち負けなしで終わります）。`
              : `オンライン対戦の部屋から出ますか？`
            : this.tut
              ? `練習をやめてホームにもどりますか？`
              : `ホームにもどりますか？<br>あとで「続きから」で再開できます。`,
          t = this.canSurrender();
        this.openModal(
          `<div class="sheet"><h2>確認</h2><p>${e}</p><div class="acts"><button class="btn sub" data-a="close" data-back>続ける</button><button class="btn" data-a="doquit">もどる</button>${t ? `<button class="btn sub danger" data-a="surrender">🏳 降参する</button>` : ``}</div></div>`,
        );
        break;
      }
      case `surrender`: {
        let e = this.game;
        if (!e || !this.canSurrender()) break;
        let t = e.s.players.filter((e) => !e.surrendered).length > 2;
        this.openModal(
          `<div class="sheet"><h2>🏳 降参しますか？</h2><p>降参すると、この対戦は<b>あなたの負け（最下位）</b>になり、結果の画面に進みます。${t ? `ほかの人は、あなたをぬいて対戦を続けます。` : ``}${this.series ? `<br>先取戦は、この1戦だけ負けになります。` : ``}</p><div class="acts"><button class="btn sub" data-a="close" data-back>やめる</button><button class="btn danger" data-a="dosurrender">降参する</button></div></div>`,
        );
        break;
      }
      case `dosurrender`:
        (this.closeModal(), this.doSurrender());
        break;
      case `doquit`:
        (document.querySelectorAll(`.turnbar, #absentbar`).forEach((e) => e.remove()),
          this.clearReplayView(),
          this.saveGame(),
          this.leaveOnline(),
          (this.game = null),
          (this.tut = null),
          (this.screen = `home`),
          this.closeModal(),
          this.render());
        break;
      case `again`:
        this.startPractice();
        break;
      case `tutorial`:
        (this.closeModal(), this.startTutorial());
        break;
      case `guide`:
        (t.dataset.home ? (this.guideFromHome = !0) : this.modal === null && (this.guideFromHome = !1),
          this.openModal(guideHTML(Number(r), this.guideFromHome)));
        break;
      case `mkroom`:
        this.makeRoom();
        break;
      case `joinroom`:
        this.enterRoom(this.codeInput);
        break;
      case `startroom`: {
        let e = this.online;
        if (!e) break;
        t.setAttribute(`disabled`, ``);
        let n = this.onlineCpus.slice(0, 4 - e.room.players.length),
          f = e.room.seed.match(/\|field=(\w+)/)?.[1];
        // 物性は2人対戦だけ
        if (f && f !== `random` && f !== `mix` && !fieldsForPlayers(e.room.players.length + n.length).includes(f)) {
          (this.toast(`${escapeHTML(FIELD_NAMES[f] ?? f)}は2人対戦だけです。人数を2人にしてください`), t.removeAttribute(`disabled`));
          break;
        }
        startRoom(e.code)
          .then(() => e.send({ t: `setup`, cpus: n }))
          .then(() => e.refreshRoom())
          .catch((e) => {
            (this.toast(escapeHTML(e.message)), this.render());
          });
        break;
      }
      case `addcpu`:
        if (this.online && this.online.room.players.length + this.onlineCpus.length < 4) {
          let e = this.online.room.seed.match(/\|field=(\w+)/)?.[1],
            t = e && e !== `random` ? researcherOfField(e) : labResearchers()[Math.floor(Math.random() * labResearchers().length)];
          (this.onlineCpus.push({
            name: `${t.name}（Lv.${this.cpuTier}）`,
            level: `normal`,
            tier: this.cpuTier,
            rid: t.id,
          }),
            this.render());
        }
        break;
      case `delcpu`:
        (this.onlineCpus.splice(a, 1), this.render());
        break;
      case `leaveroom`:
        (this.leaveOnline(), (this.screen = `lobby`), this.render());
        break;
      case `tutnext`:
        this.tut && ((this.tut.step += 1), this.render());
        break;
      case `tutend`:
        (this.tut?.field ? markFieldTutorialDone(this.tut.field) : markTutorialDone(),
          (this.tut = null),
          this.render(),
          this.announceAch(checkAchievements()));
        break;
      case `ftut`:
        (this.closeModal(), this.startFieldTutorial(r));
        break;
      case `dextab`:
        ((this.dexTab = r), this.render(), r === `rank` && this.loadRanking());
        break;
      case `dexfield`:
        ((this.dexField = r), this.render());
        break;
      case `achgroup`:
        ((this.achGroup = r), this.render());
        break;
      case `settab`:
        ((this.setTab = r), this.render());
        break;
      case `lobbytab`:
        ((this.lobbyTab = r), this.render());
        break;
      case `roommode`:
        ((this.roomMode = r === `friends` ? `friends` : `code`),
          this.roomMode === `friends` && this.loadFriends(),
          this.render());
        break;
      case `fsel`:
        (this.friendSel.has(r) ? this.friendSel.delete(r) : this.friendSel.add(r), this.render());
        break;
      case `freq`:
        this.doFriendRequest();
        break;
      case `fyes`:
      case `fno`:
        respondToFriend(r, n === `fyes`)
          .then(() => this.loadFriends(!0))
          .catch((e) => this.toast(escapeHTML(e.message)));
        break;
      case `fdel`:
        this.openModal(
          `<div class="sheet"><h2>確認</h2><p>「${escapeHTML(this.friends.find((e) => e.uid === r)?.name ?? ``)}」を友達から外しますか？</p><div class="acts"><button class="btn sub" data-a="close" data-back>やめる</button><button class="btn danger" data-a="fdelok" data-v="${escapeHTML(r)}">外す</button></div></div>`,
        );
        break;
      case `fdelok`:
        (this.closeModal(),
          this.friendSel.delete(r),
          removeFriend(r)
            .then(() => this.loadFriends(!0))
            .catch((e) => this.toast(escapeHTML(e.message))));
        break;
      case `invmore`: {
        let e = this.online;
        if (!e) break;
        inviteFriends(e.room.code, [r])
          .then((e) => this.toast(e ? `招待しました` : `招待できませんでした`))
          .catch((e) => this.toast(escapeHTML(e.message)));
        break;
      }
      case `invjoin`:
        this.enterRoom(r)
          .then(() => deleteInvite(r))
          .finally(() => {
            this.invites = this.invites.filter((e) => e.code !== r);
          });
        break;
      case `invno`:
        (deleteInvite(r), (this.invites = this.invites.filter((e) => e.code !== r)), this.render());
        break;
      case `dexcard`:
        this.showDexCard(r);
    }
  }
  openModal(e, t = {}) {
    SU.installSgNav((id, from) => this.sgShowCard(id, from));
    ((this.modal = e), (this.modalHandlers = t), this.renderModal());
  }
  // 糖質化学：「切ると」の名前から、そのカードを開く。from：前に見ていたカード（「もどる」で戻る）
  sgShowCard(id, from) {
    from && (this.sgBack ??= []).push(from);
    let b = this.sgBack?.at(-1);
    this.openModal(
      `<div class="sheet">${cardHTML(id)}${SU.sgCardExtra(id)}<div class="acts">${b ? `<button class="btn sub" data-a="sgback">← ${escapeHTML(getCard(b).name)}にもどる</button>` : ``}<button class="btn sub" data-a="close">閉じる</button></div></div>`,
      { sgback: () => this.sgShowCard(this.sgBack.pop()), close: () => ((this.sgBack = []), this.closeModal()) },
    );
  }
  closeModal() {
    this.sgBack = [];
    ((this.hlWait = null),
      (this.modal = null),
      (this.modalHandlers = {}),
      (this.research = null),
      this.renderModal());
  }
  renderModal() {
    let e = document.getElementById(`modal-root`);
    e || ((e = document.createElement(`div`)), (e.id = `modal-root`), this.root.appendChild(e));
    let t = this.modal ? `<div class="modal">${replaceEmoji(this.modal)}</div>` : ``;
    (t !== this.lastModalHtml || e.dataset.r !== `1`) &&
      ((e.innerHTML = t), (this.lastModalHtml = t), (e.dataset.r = `1`));
  }
  lastHtml = ``;
  lastModalHtml = null;
  askTimed(e, t, n) {
    return new Promise((n) => {
      let r = !1,
        i = (e) => {
          r || ((r = !0), this.closeModal(), n(e));
        };
      (this.openModal(
        `<div class="sheet" data-nodismiss><h2>相手のターン</h2><p>${e}</p>${cardHTML(t)}<div class="timer"><div></div></div>
        <div class="acts"><button class="btn" data-a="yes">使う</button><button class="btn sub" data-a="no">使わない</button></div></div>`,
        { yes: () => i(!0), no: () => i(!1) },
      ),
        setTimeout(() => i(!1), 1e4));
    });
  }
  recordSeries(e) {
    let t = this.series;
    !t ||
      this.tut ||
      t.games.length >= seriesMaxGames(t) ||
      t.done ||
      recordSeriesGame(
        t,
        t.nextField ?? (e.s.fields ?? [`mech`])[0],
        e.s.winner ?? 0,
        e.s.players.map((e) => e.dp),
        e.s.players.filter((e) => e.surrendered).map((e) => e.idx),
      );
  }
  async nextSeriesGame() {
    let e = this.series;
    if (!e || e.done) return;
    let t = lastPlaceOf(e),
      n = t === 0 ? null : (researcherById(e.rids[t] ?? ``)?.field ?? null);
    ((e.nextField = await askSeriesField(e, e.names[t], t === 0, t === 0 ? null : pickSeriesField(e, n))),
      (this.screen = `home`),
      await this.startPractice());
  }
  async playVs() {
    let e = this.game;
    if (!e || !this.st.motion) return;
    let t = (t) => (t === this.me && e.p(t).name !== `あなた` ? `${e.p(t).name}（あなた）` : e.p(t).name);
    ((window.__fxp = {
      impactAt: fxRing,
      stampAt: fxStamp,
      bigNumberAt: fxNumber,
      screenShake: shakeScreen,
      whiteFlash: fxFlash,
      shockwave: fxWaves,
      sparks: fxBurst,
      fireworks: fxFireworks,
      myTurnBig: showMyTurn,
    }),
      await showVersus(e.s.order.map((n) => t(n) + (e.p(n).fac ? `（${factionLabel(e.p(n).fac)}）` : ``)), (e.s.fields ?? []).map((e) => FIELD_NAMES[e] ?? e).join(`・`), t(e.s.order[0])));
  }
  async decideOrder(e, t) {
    let n = e.length,
      r = [await askTurnPreference(n, seatStartJ(n, t)), ...Array.from({ length: n - 1 }, () => randomPreference(n))],
      i = resolveTurnOrder(r, Math.random);
    return (await showOrderRoulette(e, r, i), i.order);
  }
  // 物性の2人対戦：自分の派の希望を聞き、CPU はランダムに希望して、派を決める
  async decideFaction(e) {
    let t = [await askFactionPreference(), Math.random() < 0.5 ? `cold` : `hot`],
      n = resolveFactions(t);
    return (await showFactionRoulette(e, t, n), n.fac);
  }
  async startPractice(e = !1) {
    ((this.practiceOpen = !1),
      (this.spectate = !1),
      (this.rematch = null),
      (this.rmSetup = null),
      (this.rmGames = []));
    // 分野のチュートリアルで、その分野が今の人数で遊べないとき（物性は2人だけ）は2人にする
    let n = typeof e == `string` && !fieldsForPlayers(this.setup.players).includes(e) ? 2 : this.setup.players,
      r = this.st.nickname.trim() || `あなた`,
      i = [r],
      a = [new HumanDecider(this)];
    (this.ais.clear(), (this.newAch = []));
    let o =
        typeof e == `string`
          ? {
              fieldsFixed: [e],
              dealMaterial: !1,
              themeAdd: 0,
              paperEscalate: !1,
              themeFrom: 0,
              marketMode: void 0,
              lawEvery: 0,
            }
          : e
            ? {
                fieldsFixed: [`mech`],
                themeGuest: !0,
                dealMaterial: !1,
                paperDisc: !1,
                paperEscalate: !1,
                trashBuy: !1,
                shield: !1,
                keepOne: !1,
                themeAdd: 0,
                themeFrom: 0,
                marketMode: void 0,
                lawEvery: 0,
                marketSize: 7,
              }
            : { ...fieldParams(this.setup.field), target: 24 },
      s = !e && this.setup.series > 1;
    if ((s || (this.series = null), s)) {
      if (!this.series || this.series.done || this.series.n !== n) {
        let e = this.pickResearchers(n - 1, void 0);
        this.series = {
          need: this.setup.series,
          n,
          names: [r, ...e.map((e, t) => `コンピューター${n > 2 ? t + 1 : ``}（Lv.${this.setup.tier}）`)],
          rids: [null, ...e.map((e) => e.id)],
          games: [],
          nextField: null,
          done: !1,
        };
        let w = fieldsForPlayers(n),
          t = w[Math.floor(Math.random() * w.length)];
        (await showFieldRoulette(t, n === 2 ? `${this.series.need}勝先取 スタート！` : `全${seriesMaxGames(this.series)}戦 スタート！`, w),
          (this.series.nextField = t));
      }
      o.fieldsFixed = [this.series.nextField];
    }
    !e &&
      !o.fieldsFixed?.length &&
      (o.fieldsPerGame ?? 1) === 1 &&
      (o.fieldsFixed = [fieldsForPlayers(n, CARD_FIELD_IDS)[Math.floor(Math.random() * fieldsForPlayers(n, CARD_FIELD_IDS).length)]]);
    let c = this.pickResearchers(n - 1, o.fieldsFixed?.[0]);
    this.cpuFace.clear();
    for (let r = 1; r < n; r++) {
      let n = c[r - 1],
        s = e ? 2 : this.setup.tier,
        l = e ? createCpu(s, n.style) : createCpu(Math.min(s, levelCount(o.fieldsFixed?.[0])), n.style, o.fieldsFixed?.[0]);
      l.setPlan(n.id, n.style);
      let u = profileById(n.id)?.fav;
      (u && (l.fav = new Set(u)),
        this.ais.set(r, l),
        this.cpuFace.set(r, n.id),
        a.push(l),
        i.push(`${n.name}（Lv.${s}）`));
    }
    let l = `${Date.now()}-${Math.random()}`;
    if (
      (s && (await showSeriesScore(this.series, o.fieldsFixed[0])),
      e ||
        o.fieldsFixed?.length !== 1 ||
        this.autoAll ||
        (o.decks = [await this.ensureDeck(o.fieldsFixed[0])]),
      !e && !this.autoAll && (o.startOrder = await this.decideOrder(i, o)),
      !e && !this.autoAll && n === 2 && o.fieldsFixed?.length === 1 && o.fieldsFixed[0] === `solid` && (o.factions = await this.decideFaction(i)),
      this.autoAll)
    ) {
      let e = new CpuPlayer(`hard`);
      (this.ais.set(0, e), (a[0] = e));
    }
    if (
      ((this.giveUp = !1),
      e === `solid` && (o.factions = [`cold`, `hot`]),
      (this.game = Game.create(i, typeof e == `string` ? `tutorial-${e}` : e ? `tutorial-1` : l, a, o)),
      e)
    ) {
      let t = this.game.s;
      ((t.order = [0, ...t.order.filter((e) => e !== 0)]), (t.curPos = 0));
      let n = t.players[0];
      for (let e of t.players) ((e.J = 0), (e.nextJ = 0));
      ((t.players[t.order[1]].nextJ = 2),
        (t.log = t.log.filter((e) => !e.text.startsWith(`後の番なので`))),
        typeof e != `string` &&
          ((n.hand = [`N01`, `N01`, `N01`, `N01`, `N02`]),
          (n.deck = [`N02`, `N02`, `M05`, `N01`, `N01`, `M06`])));
    }
    (e || (this.tut = null),
      (this.game.onEvent = (e) => this.onGameEvent(e)),
      (this.game.stepHook = (e, t) => this.showStep(e, t)),
      (this.game.onLiq = (e, t) => this.liqFound(e, t)),
      (this.game.onFx = (e) => this.queueFx(e)),
      (this.me = 0),
      this.oppClosed.clear(),
      this.seenUids.clear(),
      (this.undoSnap = null),
      (this.fxFeed = []),
      (this.screen = `battle`),
      this.closeModal(),
      this.render(),
      !e && !this.autoAll && (await this.playVs(), await this.announceThemes()),
      await this.game.begin(),
      await this.loop());
  }
  async startRematch() {
    let e = this.rematch?.setup ?? this.rmSetup,
      t = this.lastRp;
    if (!e || !t || this.rematch?.over) return;
    this.openModal(
      `<div class="sheet" data-nodismiss><h2>🔁 再戦の準備</h2><p>コンピューターがさっきの試合を見直しています…</p></div>`,
    );
    let n = e.names.map((e, t) => t).filter((t) => t !== e.me),
      r = [{ log: t.data.log, who: e.me, weight: 3 }];
    try {
      let t = (await listReplays())
        .filter((t) => t.fields.length === 1 && t.fields[0] === e.field && t.id !== this.lastRpId)
        .slice(0, 10);
      for (let e of t) {
        let t = await loadReplay(e.id);
        t && r.push({ log: t.data.log, who: t.meta.me, weight: 1 });
      }
    } catch {}
    for (let t of this.rmGames) r.push({ log: t, who: e.me, weight: 2 });
    let i = [];
    try {
      i = buildReviewList(t.data, n);
    } catch {
      i = [];
    }
    let a = this.rematch?.plan?.focus ?? [];
    for (let e of a) i.some((t) => t.actor === e.actor && t.round === e.round) || i.push(e);
    let o = {
      profile: purchaseBias(
        r,
        (await fetchMyPurchases(e.field)).map((e) => ({ bought: e, weight: 0.5 })),
      ),
      focus: i.slice(0, 6),
    };
    (this.rmGames.push(t.data.log),
      this.rematch ||
        ((this.rematch = { setup: e, n: 0, you: 0, cpu: 0, plan: null, over: !1 }), (this.rmSetup = null)));
    let s = this.rematch;
    (s.n++,
      (s.plan = o),
      (this.practiceOpen = !1),
      (this.spectate = !1),
      (this.series = null),
      (this.tut = null),
      this.clearReplayView());
    let c = [];
    (this.ais.clear(), (this.newAch = []), this.cpuFace.clear());
    for (let t = 0; t < e.names.length; t++) {
      if (t === e.me) {
        c.push(new HumanDecider(this));
        continue;
      }
      let n = researcherById(e.rids[t] ?? ``),
        r = createCpu(Math.min(e.tiers[t], levelCount(e.field)), n?.style ?? {}, e.field);
      if (n) {
        r.setPlan(n.id, n.style);
        let e = profileById(n.id)?.fav;
        (e && (r.fav = new Set(e)), this.cpuFace.set(t, n.id));
      }
      (evaluateOptions(r, e.field, [e.me], o), this.ais.set(t, r), c.push(r));
    }
    ((this.giveUp = !1),
      (this.game = Game.create(e.names, e.seed, c, structuredClone(e.params))),
      (this.game.onEvent = (e) => this.onGameEvent(e)),
      (this.game.stepHook = (e, t) => this.showStep(e, t)),
      (this.game.onLiq = (e, t) => this.liqFound(e, t)),
      (this.game.onFx = (e) => this.queueFx(e)),
      (this.me = e.me),
      this.oppClosed.clear(),
      this.seenUids.clear(),
      (this.undoSnap = null),
      (this.fxFeed = []),
      (this.screen = `battle`),
      this.closeModal(),
      this.render(),
      this.toast(`🔁 再戦 ${s.n}戦目（同じ条件）`),
      await this.announceThemes(),
      await this.game.begin(),
      await this.loop());
  }
  rematchHTML(e) {
    let t = this.rematch;
    return t
      ? `<div class="box rmbox"><b>🔁 再戦 ${t.n}戦目：あなた ${t.you}勝・コンピューター ${t.cpu}勝（戦績には数えません）</b>${t.over ? `` : `<p>同じ条件で、もう一度戦えます。コンピューターは今の試合も見直してきます。</p><div class="row"><button class="btn gold" data-a="rematch">🔁 もう一度（同じ条件）</button><button class="btn sub" data-a="rmquit">再戦をやめる</button></div>`}</div>`
      : this.rmSetup && this.rmSetup.seed === e.s.seed && this.lastRp?.g === e
        ? `<div class="box rmbox"><b>🏆 いちばん強いコンピューターに勝ちました！</b><p>まったく同じ条件（分野・順番・研究者・山札の並び）で再戦できます。コンピューターはこの試合とあなたの今までの対戦を見直して挑んできます。戦績には数えません。</p><button class="btn gold" data-a="rematch">🔁 同じ条件で再戦</button></div>`
        : ``;
  }
  specialRules(e) {
    let t = {
        mech: `力5以上の粒子の計測は<b>+2点</b>。`,
        heat: `エントロピーは「削る」で<b>外せない</b>（カードの効果でだけ消せる）。`,
        elec: `電気の粒子は<b>力0</b>。<b>電荷1につき力+1</b>（カードの【電荷攻撃n】まで。放電だけ上限なし）。ためた力は1回攻撃するまで残る。ターンの終わりに、余ったJを<b>電荷</b>にためられる。自分のターンに1回、電荷2ごとに+1Jにもできる。`,
        mag: `極は置いたら変わらない（電磁石だけ変えられる）。となりが<b>引き合えば力+1</b>、<b>反発すれば耐久+1</b>。3枚以上の列はさらに+1。引き合い・列で上がった力は<b>計測に数えない</b>。<b>シールドなし</b>。`,
        atom: `【半減期】の粒子が<b>崩壊すると持ち主に+1点</b>。`,
        rel: `1ターンに1回、<b>1J</b>で自分の予約を1ターン早められる（時計のボタン）。`,
        qnt: `量子論の粒子は<b>もとの力0</b>で、<b>力＝今の準位✨</b>（力3以上で計測）。準位は<b>1Jで励起</b>（1ターンに何回でも）やカードの効果、攻撃を受けて生き残ると上がる。<b>【放出】</b>で準位を下げると、下げた段数だけ効果。自分のターンのはじめに<b>自然放出</b>で1段下がる（【準安定】は下がらない）。`,
        fluid: `実験台は<b>左（上流）から右（下流）へのパイプ</b>。出すときに<b>置く場所</b>を選ぶ。カードは<b>圧力💧</b>をためられ、<b>ターンの終わりに1つ右へ流れる</b>。右端から出た圧力は<b>出口</b>へ行き、右端のカードの【出口】の効果になる。右端のカードに【出口】がなければ、そこにたまった圧力は次の自分のターンのはじめに消える。どれか1枚の圧力が<b>5以上で乱流</b>：5以上のカードは圧力0、実験台のカードすべての耐久−1、<b>ごみ詰まり</b>1枚（手札にあると出口の圧力−1）。粒子の<b>力＝もとの力＋圧力</b>。`,
        org: `物質に<b>官能基</b>を付けて強くする。研究市場の1枚は、いつも官能基。物質ごとに付けられる数（1つか2つ）が決まっていて、同じ官能基は2つ付けられない。いっぱいのときは、どれか1つと入れかえる。付いている官能基は、カードの上の札で見られる。実験台の、官能基が付いた物質を合成の材料にすると、付いていた官能基は、できたカードに付いたまま山札に入る（付けられる数を超えるときは、残すものを選ぶ）。壊されたり片づけたりすると、官能基は消える。`,
        kin: `物質を出すと<b>反応</b>が始まる（進み0の<b>原料</b>、力0）。自分のターンの<b>はじめに1ずつ進み</b>、決まった進みで<b>生成物</b>になる（小さいカードの下のマス。金色が生成物）。種類は4つ：<b>過剰酸化</b>（生成物のあと弱い物になる）・<b>爆発</b>（進み4で爆発。相手の物質・器具すべてにダメージ）・<b>安定</b>（ずっと生成物）・<b>振動</b>（赤→赤→紫→青）。<b>加熱</b>で今すぐ1進め、<b>冷却</b>で止める（次のはじめに1回進まない）。進める・止める効果は、どれも選ばなくてよい。「⏱ 予定表」（反応の予定表）で、全員の反応の5ターン先が見られる。研究市場の5枚のうち2枚は、ちがう種類の物質。`,
        echem: `金属の板2枚で<b>電池</b>を作る（手札の金属を出すと、組む相手を選ぶ。1枚だけでも置ける：力0・耐久∞）。電池は<b>つなぐまで力0</b>（灰色の数字が、つなぐと出る力）。力は電位の差の<b>小数を切り上げた数</b>（1.10V→力2）。1ターンに「つなぐ」か「<b>充電</b>」（1Jで負極+1。そのターンは休み。<b>1つの電池に1回だけ</b>）のどちらかだけ。つないだ電池は、ターンの終わり（計測のあと）に<b>負極が1溶ける</b>。溶けきると正極だけが残る（点なし）。`,
        inorg: `イオンを<b>ビーカーで混ぜる</b>。手札のイオンは、空いている所に出すと<b>ビーカー</b>になる（実験台の1枚と数える）。1つのビーカーに<b>3つまで</b>（沈殿も1つと数える）。陽イオンと陰イオンが溶けていると<b>水溶液</b>になり、その力・耐久・効果をもつ（水溶液になっていないビーカー＝イオンだけ・同じ符号だけ・沈殿だけは、攻撃もダメージも受けない。水溶液になったら受ける）。混ぜて<b>沈殿・中和・気体</b>になる組は反応する（候補が2つ以上なら、決まった順番）。<b>相手のビーカー</b>にも、1ターンに1回イオンを入れられる（反応するイオンか、水溶液ができる・別の水溶液に変わるイオン。場所をふさぐだけのものは入れられない）。相手のビーカーを水溶液にして、自分の攻撃で壊せば+1点（相手に入れられてできたときは「できたとき」と有名な液の点はない）。気体を作る実験も1ターンに1回使える。イオン3つで<b>有名な液</b>ができると+1点（研究テーマなら+2点・★）。気体を作る実験（亜鉛粒・銅片・酸化マンガン(IV)）の材料は、<b>自分のビーカーに溶けているイオンだけ</b>（手札のイオンは使えない。2枚いるものは同じビーカーに2枚とも）。ビーカーから出たイオンは、カードの持ち主の捨て札へ。沈殿は<b>ろ過</b>（ビーカーをタップ、2J）で取りのぞける。`,
        poly: `単量体を<b>つないで鎖</b>にする。手札の単量体は、新しく出すか、自分の鎖につなぐかを選ぶ（つなぐのは1ターンに<b>2つまで</b>。新しく出すのは数えない。Jはかからない）。研究市場の5枚のうち2枚は単量体。鎖の力と耐久は、つないだカードの合計で、実験台では1枚と数える。長さは6まで、<b>長さ5以上は計測+2点</b>。<b>付加</b>は付加どうしなら何でもつながる。<b>縮合</b>は酸と相手を交互につなぎ、つなぐたびに捨て札に<b>水</b>（いらないカード）が入る（つないだあとの長さ−1枚：長さ2で1枚、3で2枚…）。切られて分かれた鎖（単量体1枚も）は、<b>次の持ち主のターンだけ攻撃が半分</b>（切り捨て。計測はもとの力）。壊れた鎖は、つながったまま捨て札へ行き、引いたら1枚の鎖として出せる。`,
        solid: `${e.p(this.me)?.fac ? `あなたは<b>${factionLabel(e.p(this.me).fac)}</b>。` : ``}<b>場の温度</b>は0〜10（はじめは${e.s.params.solidStart ?? 5}）。自分の実験台の温度＝場の温度＋自分の<b>温度調整</b>（冷凍機・電気炉など）。実験台の温度がN以下で【臨界N】のカードが<b>秩序相</b>、N以上で【高温N】のカードが<b>導通</b>する。秩序相の粒子は<b>力3より小さくても計測</b>できる。状態を失うと、秩序相は<b>次の自分のターンまで耐久−2</b>（クエンチ）、導通は<b>次の相手のターンまで力−1</b>（キャリア凍結）。ダメージはない。${e.s.params.solidReturnEach ? `ターンの終わりごと` : `周の終わり`}に、場の温度が室温（${e.s.params.solidRoom ?? 5}）へ${(e.s.params.solidReturn ?? 1) + +(e.lawKey?.() === `newtoncool`)}まで戻る（この戻りで状態を失っても、ダメージは受けない）。`,
        wave: `波カードを出すと<b>共鳴カウンター</b>が増え、【共鳴N】でN個使う（次のターンに残る・上限10・自分のターンのはじめに1減る）。1ターンに4つまで（1枚につき力・耐久それぞれ2まで）、カウンター1つで自分のカードの<b>力+1（このターン）</b>か<b>耐久+1（次の相手のターンの終わりまで）</b>にできる（カードをタップ）。共鳴で上げた力も計測に数える。`,
      },
      n = [],
      r = e.fieldRule();
    return (
      r && t[r] && n.push(`<b>${escapeHTML(FIELD_NAMES[r] ?? r)}のルール</b>：${t[r]}`),
      e.s.params.target !== 24 && n.push(`勝つための点が<b>${e.s.params.target}点</b>（ふつうは24点）。`),
      this.online?.timeLimit && n.push(`ターンの持ち時間は<b>${this.online.timeLimit}秒</b>。`),
      n
    );
  }
  announceRules() {
    let e = this.game,
      t = e ? this.specialRules(e) : [];
    return t.length
      ? new Promise((e) => {
          (this.openModal(
            `<div class="sheet rulesann"><h2>⚠ この対戦の特別ルール</h2><ul class="rulelist">${t.map((e) => `<li>${e}</li>`).join(``)}</ul>
        <p class="small">対戦中は、上の「⚠特別ルール」からいつでも見られます。</p>
        <div class="acts"><button class="btn gold" data-a="ruleok" data-back>わかった！</button></div></div>`,
            {
              ruleok: () => {
                (this.closeModal(), e());
              },
            },
          ),
            playSound(`dex`));
        })
      : Promise.resolve();
  }
  announceThemes() {
    (playSound(`start`), soundOn && this.game?.s.fields?.length === 1 && prepareSounds(this.game.s.fields[0]));
    let e = this.game;
    if (!e?.s.themes?.length) return Promise.resolve();
    let t = (e.s.fields ?? []).map((e) => FIELD_NAMES[e] ?? e).join(`・`),
      n = e.sv(this.me).themes
        .map(
          (e) =>
            `<div class="themecard ann"><b>研究テーマ</b><div class="tmat">${miniCardHTML(e.d, { cost: !1, cls: `peekable` })}</div><span>材料：${escapeHTML(themeRecipeText(e))}${e.ions ? `（ビーカーで混ぜる）` : ``}</span></div>`,
        )
        .join(``);
    return new Promise((r) => {
      this.openModal(
        `<div class="sheet themeann"><h2>${iconSVG(`flask`)} この対戦の研究テーマ</h2>
        <p class="small">分野：<b>${escapeHTML(t)}</b>。${e.s.params.discMode === `themes` ? `この対戦で大発見（+${e.s.params.discoveryDp}点）になるのは、<b>この研究テーマだけ</b>。<b>だれでも1回ずつ</b>作れて、テーマの研究は<b>${e.s.params.themeResearchCost ?? e.s.params.researchCost}J</b>。` : `次の組み合わせで研究すると大発見。`}材料は研究市場に出たときに買えます。${e.s.params.shelfRound ?? 4}周目からは「テーマ」タブの棚にも並びます。</p>
        <div class="annrow">${n}</div>
        ${e.s.dealt ? `<div class="info dealt">🎁 全員の最初のデッキに<b>「${escapeHTML(getCard(e.s.dealt).name)}」</b>が1枚入っています（研究テーマの材料）。</div>` : ``}
        ${e.s.params.paperDisc ? `<p class="small">論文は買ったとき<b>自分が作った大発見の数（2まで）</b>の点。1人1枚まで。1枚買われるたびに、次の論文が<b>1J高く</b>なります。</p>` : ``}
        <div class="acts"><button class="btn" data-a="thok">対戦をはじめる</button></div></div>`,
        {
          thok: () => {
            (this.closeModal(), this.announceRules().then(r));
          },
        },
      );
    });
  }
  queueFx(e) {
    let t = this.game;
    if (!t || this.autoAll || (this.online && this.online.replaying)) return;
    let n = `${getCard(e.src).name}${e.tag}`,
      r = e.player === this.me ? `` : `${t.p(e.player).name}の`;
    for (let i of e.items) {
      let a = i.card
        ? getCard(i.card).name
        : i.player !== void 0 && i.player !== e.player
          ? t.p(i.player).name
          : ``;
      this.fxFeed.unshift({ text: `${r}${n} → ${a ? a + `：` : ``}${i.text}`, good: i.good });
    }
    this.fxFeed.length = Math.min(this.fxFeed.length, 16);
    let i = new Map();
    for (let t of [e.srcUid, ...e.items.map((e) => e.uid)]) {
      if (t == null) continue;
      let e = document.querySelector(`[data-a="unit"][data-v="${t}"]`);
      e && e.getBoundingClientRect().width > 0
        ? i.set(t, e.getBoundingClientRect())
        : this.lastRects.has(t) && i.set(t, this.lastRects.get(t));
    }
    this.fxRects.push(i);
    let a = this.fxQ[this.fxQ.length - 1];
    if (a && a.src === e.src && a.tag === e.tag && a.player === e.player && a.srcUid === e.srcUid) {
      (a.items.push(...e.items), this.fxRects.pop());
      for (let [e, t] of i) this.fxRects[this.fxRects.length - 1]?.set(e, t);
    } else this.fxQ.push({ ...e, items: [...e.items] });
    this.fxBusy || this.drainFx();
  }
  async drainFx() {
    for (this.fxBusy = !0; this.fxQ.length;)
      (await waitMs(40),
        (this.curRects = this.fxRects.shift() ?? new Map()),
        this.showFxNow(this.fxQ.shift()),
        await waitMs(this.st.motion ? 520 : 200));
    this.fxBusy = !1;
    let e = document.querySelector(`.actfx`);
    e && this.game && (e.innerHTML = this.activeHTML());
  }
  mergeFx(e) {
    let t = [];
    for (let n of e) {
      let e = n.text.match(/^([+−])(\d+)J$/),
        r = e
          ? t.find((e) => e.player === n.player && e.uid === void 0 && /^[+−]\d+J$/.test(e.text))
          : void 0;
      if (e && r) {
        let t = r.text.match(/^([+−])(\d+)J$/),
          n = (t[1] === `+` ? 1 : -1) * Number(t[2]) + (e[1] === `+` ? 1 : -1) * Number(e[2]);
        ((r.text = `${n >= 0 ? `+` : `−`}${Math.abs(n)}J`), (r.good = n >= 0));
      } else t.push({ ...n });
    }
    return t;
  }
  fxAnchor(e, t) {
    let n = (e) => (e && e.getBoundingClientRect().width > 0 ? e : null);
    if (e.uid !== void 0) {
      let t = n(document.querySelector(`[data-a="unit"][data-v="${e.uid}"]`));
      if (t) return t;
      let r = this.curRects.get(e.uid);
      if (r) return { getBoundingClientRect: () => r };
    }
    let r = e.player ?? t;
    return r === this.me
      ? /J$/.test(e.text)
        ? document.querySelector(`.orb`)
        : /点$/.test(e.text)
          ? document.querySelector(`.ring`)
          : document.querySelector(`.piles`)
      : n(document.querySelector(`.pchip[data-v="${r}"]`));
  }
  showFxNow(e) {
    if (!e?.src) return;
    let t = `<b>${escapeHTML(getCard(e.src).name)}</b>${e.tag ? `<i>${escapeHTML(e.tag)}</i>` : ``}`;
    if (e.srcUid !== null) {
      let t = document.querySelector(`[data-a="unit"][data-v="${e.srcUid}"]`);
      t && (t.classList.add(`fxsrc`), setTimeout(() => t.classList.remove(`fxsrc`), 1e3));
    }
    this.fxMotion(e);
    let n = new Map();
    for (let r of this.mergeFx(e.items)) {
      let i = this.fxAnchor(r, e.player),
        a = n.get(i) ?? 0;
      n.set(i, a + 1);
      let o = i?.getBoundingClientRect() ?? { left: innerWidth / 2 - 1, width: 2, top: innerHeight / 2 },
        s = document.createElement(`div`);
      ((s.className = `fxpop ${r.good ? `good` : `bad`}${this.st.motion ? `` : ` still`}`),
        (s.innerHTML = `<div class="fh">${t}</div><div class="ft">${escapeHTML(r.text)}</div>`),
        (s.style.left = `${Math.min(innerWidth - 80, Math.max(80, o.left + o.width / 2))}px`));
      let c = (document.querySelector(`.battle .hud`)?.getBoundingClientRect().bottom ?? 50) + 44;
      // 相手の効果は、名前の下に出す（上の法則の文字に重ならないように）
      let chip = i?.classList?.contains(`pchip`);
      ((s.style.top = `${Math.max(c, chip ? o.bottom + 54 + a * 34 : o.top + 6 + a * 34)}px`),
        document.body.appendChild(s),
        setTimeout(() => s.remove(), 4200));
    }
  }
  buzz(e) {
    if (this.st.motion)
      try {
        navigator.vibrate?.(e);
      } catch {}
  }
  fxMotion(e) {
    let t = (e) => (e === void 0 ? null : document.querySelector(`[data-a="unit"][data-v="${e}"]`)),
      n = e.items.filter((e) => e.uid !== void 0 && /ダメージ|破壊/.test(e.text)).map((e) => e.uid);
    if (e.tag === `攻撃` && this.st.motion) {
      let r = t(e.srcUid ?? void 0),
        i = t(n[0])?.getBoundingClientRect() ?? this.curRects.get(n[0]);
      if (r && i) {
        let e = r.getBoundingClientRect(),
          t = (i.left + i.width / 2 - e.left - e.width / 2) * 0.45,
          a = (i.top + i.height / 2 - e.top - e.height / 2) * 0.45;
        (r.animate(
          [
            { transform: `translate(0,0)` },
            { transform: `translate(${t}px,${a}px) scale(1.08)`, offset: 0.4 },
            { transform: `translate(0,0)` },
          ],
          { duration: 420, easing: `cubic-bezier(.3,.7,.4,1)` },
        ),
          setTimeout(() => {
            (fxRing(i, `#ffd66b`), shakeScreen(n.length > 1 ? 10 : 7));
          }, 170));
      }
    }
    n.length && this.buzz(e.items.some((e) => e.text === `破壊`) ? [40, 30, 60] : 30);
    // 糖質化学：切る（はさみの線が走る）・分解（金色に光って溶ける）
    for (let n of e.items) {
      if (!this.st.motion || n.uid === void 0 || !(n.sgCut || n.sgDec)) continue;
      let r = t(n.uid)?.getBoundingClientRect() ?? this.curRects.get(n.uid);
      r && (n.sgCut ? (fxSugarCut(r), this.buzz(20)) : (fxRing(r, `#facc15`, 0.8), fxSugarMelt(r)));
    }
    for (let n of e.items) {
      if (!this.st.motion || n.uid === void 0) continue;
      let e = t(n.uid);
      if (n.text === `破壊`) {
        let t = e?.getBoundingClientRect() ?? this.curRects.get(n.uid);
        t &&
          (this.shatter(t), this.shatter(t), fxRing(t, `#ef4444`, 1.4), fxStamp(t), shakeScreen(12, 450), fxFlash(220, `#fee2e2`));
      } else if (e) {
        if (/ダメージ/.test(n.text)) {
          let t = /(\d+)\s*ダメージ/.exec(n.text);
          fxNumber(e.getBoundingClientRect(), `−${t?.[1] ?? ``}`);
        }
        /ダメージ/.test(n.text) &&
          e.animate(
            [
              { transform: `translateX(0)` },
              { transform: `translateX(-6px) rotate(-3deg)` },
              { transform: `translateX(6px) rotate(3deg)` },
              { transform: `translateX(-3px)` },
              { transform: `translateX(0)` },
            ],
            { duration: 360, delay: 160 },
          );
      }
    }
    e.items.some((e) => e.player === this.me && /点$/.test(e.text)) &&
      document.querySelector(`.ring`)?.animate(
        [
          { transform: `scale(1)`, filter: `brightness(1)` },
          { transform: `scale(1.22)`, filter: `brightness(1.4)` },
          { transform: `scale(1)`, filter: `brightness(1)` },
        ],
        { duration: 600, delay: 200 },
      );
  }
  shatter(e) {
    let t = e.left + e.width / 2,
      n = e.top + e.height / 2;
    for (let e = 0; e < 12; e++) {
      let r = document.createElement(`div`);
      ((r.className = `shard`),
        (r.style.left = `${t}px`),
        (r.style.top = `${n}px`),
        document.body.appendChild(r));
      let i = (Math.PI * 2 * e) / 12 + Math.random() * 0.4,
        a = 50 + Math.random() * 50;
      r.animate(
        [
          { transform: `translate(-50%,-50%) rotate(0deg)`, opacity: 1 },
          {
            transform: `translate(calc(-50% + ${Math.cos(i) * a}px), calc(-50% + ${Math.sin(i) * a + 30}px)) rotate(${Math.random() * 540}deg)`,
            opacity: 0,
          },
        ],
        { duration: 750, easing: `cubic-bezier(.2,.7,.3,1)` },
      ).onfinish = () => r.remove();
    }
  }
  confetti() {
    if (!this.st.motion) return;
    let e = [`#f59e0b`, `#3b82f6`, `#ef4444`, `#10b981`, `#a855f7`, `#facc15`];
    for (let t = 0; t < 80; t++) {
      let n = document.createElement(`div`);
      ((n.className = `confetti`),
        (n.style.left = `${Math.random() * 100}vw`),
        (n.style.background = e[t % e.length]),
        document.body.appendChild(n),
        (n.animate(
          [
            { transform: `translateY(-20px) rotate(0deg)`, opacity: 1 },
            {
              transform: `translateY(${innerHeight + 40}px) translateX(${(Math.random() - 0.5) * 160}px) rotate(${Math.random() * 900}deg)`,
              opacity: 0.9,
            },
          ],
          {
            duration: 2200 + Math.random() * 1800,
            delay: Math.random() * 600,
            easing: `cubic-bezier(.3,.1,.6,1)`,
          },
        ).onfinish = () => n.remove()));
    }
  }
  spotlight(e, t) {
    let n = document.createElement(`div`);
    ((n.className = `spot` + (this.st.motion ? `` : ` still`)),
      (n.innerHTML = `<div class="rays"></div><div class="spot-in"><div class="spot-t">★ ${discWord(getCard(e), !0)}！</div><div class="spot-who">${escapeHTML(t)}</div>${cardHTML(e)}<div class="small">タップで閉じる</div></div>`),
      document.body.appendChild(n),
      this.st.motion && (fxFlash(500), fxWaves()));
    let r = () => {
      (n.classList.add(`out`), setTimeout(() => n.remove(), 300));
    };
    (n.addEventListener(`click`, r), setTimeout(r, 4200));
  }
  showResearchResult(e, t, n, i) {
    let o = n.startsWith(`D`),
      s = this.st.motion ? `` : ` still`;
    (this.openModal(`<div class="sheet research-result${o ? ` disc` : ``}${s}">
      ${o ? `<div class="rays"></div>` : ``}
      <h2>${o ? `★ ${discWord(getCard(n), !0)}！` : `研究の結果`}</h2>
      <div class="fuse"><div class="fa">${miniCardHTML(e, { cost: !1 })}</div><div class="fplus">＋</div><div class="fb">${miniCardHTML(t, { cost: !1 })}</div><div class="flash"></div></div>
      <div class="fres">${cardHTML(n)}</div>
      <p class="small">山札の<b>いちばん下</b>に入りました。</p>${i && o ? `<div class="dexstamp">図鑑に登録！<small>${DISCOVERY_IDS.filter((e) => loadDex().disc[e]).length} / ${DISCOVERY_IDS.length}</small></div>` : i ? `<p class="small"><b>図鑑に新しく載りました！</b></p>` : ``}
      <div class="acts"><button class="btn" data-a="close">OK</button></div></div>`),
      this.buzz(o ? [60, 40, 60, 40, 200] : 40),
      o &&
        this.st.motion &&
        (setTimeout(() => {
          (fxFlash(600), fxWaves(), this.confetti());
        }, 900),
        setTimeout(() => this.confetti(), 1500)),
      !o &&
        this.st.motion &&
        setTimeout(() => {
          let e = document.querySelector(`.research-result .fres`)?.getBoundingClientRect();
          e && fxBurst(e, 24);
        }, 700),
      i && o && setTimeout(() => playSound(`dex`), 1300));
  }
  hintHTML(e) {
    let t = this.game,
      r = t.p(this.me),
      i = Math.min(...t.buyOptions().map((e) => e.price)),
      a = r.hand.some((e) => getCard(e).type === `energy`),
      o = r.hand.some((e) => {
        let i = getCard(e);
        return (
          ![`entropy`, `junk`, `paper`, `energy`].includes(i.type) &&
          !(isUnitCard(i) && r.field.length >= t.fieldCap() && !(t.ecOn?.() && ecIsMetal(i.id) && t.ecPlayOpts(r, i.id, -1).length))
        );
      }),
      c = r.field.filter((e) => t.canAct(e) && t.attackTargets(e).length).length,
      l = t.researchAvailable() && r.J >= t.minResearchCost() && t.researchCandidates(r).length >= 2,
      u = t.measurable(r).length,
      d;
    return (
      (d = a
        ? `⚡ まず<b>まとめて出す</b>で、エネルギーを集めよう`
        : o
          ? `🃏 光っている手札を出そう（タップ）`
          : r.J >= i
            ? `🛒 ${r.J}Jあります。光っているカードを買おう${l ? `／🧪研究もできる` : ``}`
            : l
              ? `🧪 研究ができます（${t.minResearchCost()}J〜）`
              : c
                ? `⚔ 光っている実験台のカードで攻撃できます（${c}枚）`
                : `✓ <b>ターン終了</b>を押そう${u ? `（📏 +${u}点）` : ``}`),
      `<div class="hint ${e}">${d}</div>`
    );
  }
  flyFromHand(e) {
    if (!this.st.motion) return;
    let t = this.game;
    if (!t) return;
    let r = t.p(this.me),
      i = (e) => {
        let t = getCard(e),
          r = isUnitCard(t) ? `.bench` : t.type === `energy` ? `.orb` : `.pile.discard`,
          i = document.querySelector(r);
        return i ? i.getBoundingClientRect() : null;
      };
    e.forEach((e, t) => {
      let o = r.hand[e],
        a =
          document.querySelector(`[data-hand="${e}"]`) ??
          // ×表示でまとめたカードは、まとめた1枚の場所から飛ばす
          document.querySelector(`[data-hand="${r.hand.lastIndexOf(o)}"]`);
      if (!a || !o) return;
      let c = a.getBoundingClientRect(),
        l = i(o);
      if (!l) return;
      let u = a.cloneNode(!0);
      ((u.className += ` ghost`),
        (u.style.cssText = `position:fixed;left:${c.left}px;top:${c.top}px;width:${c.width}px;height:${c.height}px;margin:0;z-index:35;pointer-events:none;transform:none`),
        document.body.appendChild(u));
      let d = isUnitCard(getCard(o))
          ? l.left + 16 + Math.min(r.field.length, 4) * (c.width * 0.95)
          : l.left + l.width / 2 - c.width / 2,
        f = isUnitCard(getCard(o)) ? l.top + 18 : l.top + l.height / 2 - c.height / 2,
        p = isUnitCard(getCard(o)) ? 0.85 : 0.35;
      u.animate(
        [
          { transform: `translate(0,0) scale(1)`, opacity: 1 },
          {
            transform: `translate(${(d - c.left) * 0.45}px,${(f - c.top) * 0.6 - 26}px) scale(1.12) rotate(-3deg)`,
            opacity: 1,
            offset: 0.45,
          },
          {
            transform: `translate(${d - c.left}px,${f - c.top}px) scale(${p})`,
            opacity: isUnitCard(getCard(o)) ? 0.9 : 0.2,
          },
        ],
        { duration: 380, delay: t * 70, easing: `cubic-bezier(.4,.1,.3,1)`, fill: `forwards` },
      ).onfinish = () => {
        (u.remove(), isUnitCard(getCard(o)) && fxRing({ left: d, top: f, width: c.width * 0.85, height: c.height * 0.85 }, `#ffd66b`, 0.7));
      };
    });
  }
  // ---- 物性の画面 ----
  // 温度の目盛り：0〜10。▼が場の温度、下の名札が各自の実験台の温度
  tempBarHTML() {
    let e = this.game,
      t = e?.s.temp;
    if (t === void 0) return ``;
    let n = e.p(this.me),
      r = (t) => (t.idx === this.me && !this.spectate ? `あなた` : t.name.replace(/（Lv\.\d+）$/, ``).slice(0, 6)),
      i = this.tempMove,
      a = i && this.st.motion ? performance.now() - i.at : 1 / 0,
      o = i && a < i.dur && i.to === t;
    // 物性の2人対戦：だれがどの派かを上に出す
    let s = e.s.players.some((e) => e.fac)
      ? `<div class="tb-fac">${e.s.players.map((e) => `<span style="color:${FACTION_INFO[e.fac]?.color}"><b>${escapeHTML(r(e))}</b>：${factionLabel(e.fac)}</span>`).join(`　`)}</div>`
      : ``;
    return `<div class="tempbar" data-a="tempinfo" title="温度のくわしい内訳を見る">${s}<div class="tb-grid">${Array.from(
      { length: 11 },
      (n, i) =>
        `<div class="tb-c t${i}${i === t ? ` now` : ``}"><i>${i}</i>${e.s.players
          .filter((t) => e.benchTemp(t) === i)
          .map((e) => `<em class="${e.idx === this.me ? `me` : ``}"${e.fac ? ` style="color:${FACTION_INFO[e.fac].color}"` : ``}>${e.fac ? FACTION_INFO[e.fac].mark : ``}${escapeHTML(r(e))}</em>`)
          .join(``)}</div>`,
    ).join(
      ``,
    )}<b class="tb-needle${o ? ` mv` : ``}" style="--t:${t};${o ? `--from:${i.from};animation-duration:${i.dur}ms;animation-delay:-${Math.round(a)}ms` : ``}">場${t}</b></div>
      <div class="tb-sum">${this.tempSumHTML(n)}</div></div>`;
  }
  // 自分の実験台の温度の内訳（例：場5、冷凍機×2で−2、合計3）
  tempSumHTML(e) {
    let t = this.game,
      n = new Map();
    for (let t of e.field) {
      let e = getCard(t.card);
      if (!e.fx.tadj) continue;
      let r = n.get(e.name) ?? [0, 0];
      n.set(e.name, [r[0] + 1, r[1] + e.fx.tadj]);
    }
    let r = (e) => (e < 0 ? `−${-e}` : `+${e}`),
      i = [...n].map(([e, [t, n]]) => `${escapeHTML(e)}${t > 1 ? `×${t}` : ``}で${r(n)}`);
    for (let t of e.tmods ?? []) i.push(`${t < 0 ? `急冷` : `クエンチ`}で${r(t)}`);
    let a = t.s.temp + t.benchAdj(e),
      o = t.benchTemp(e);
    return `場${t.s.temp}${i.map((e) => `、${e}`).join(``)} → <b>${e.idx === this.me && !this.spectate ? `あなたの` : ``}実験台の温度 ${o}</b>${a === o ? `` : `（0〜10まで）`}`;
  }
  openTempInfo() {
    let e = this.game;
    this.openModal(
      `<div class="sheet"><h2>🌡 温度</h2>${e.s.players
        .map(
          (t) =>
            `<div class="info"><b>${escapeHTML(t.idx === this.me && !this.spectate ? `あなた` : t.name)}</b>${t.fac ? `（${factionLabel(t.fac)}）` : ``}<br>${this.tempSumHTML(t)}</div>`,
        )
        .join(
          ``,
        )}<p class="small">実験台の温度がN以下で【臨界N】のカードが秩序相、N以上で【高温N】のカードが導通します。場の温度は、${e.s.params.solidReturnEach ? `ターンの終わりごと` : `周の終わり`}に、室温（${e.s.params.solidRoom ?? 5}）へ${(e.s.params.solidReturn ?? 1) + +(e.lawKey() === `newtoncool`)}まで戻ります。</p><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
    );
  }
  // 無機：自分のビーカーで有名な液ができたら、図鑑の大合成に記録する（観戦・リプレイは記録しない）
  liqFound(e, t) {
    if (e !== this.me || this.online?.replaying || this.spectate) return;
    let [a, b] = getCard(t).parents;
    (recordFind(a, b, t), this.announceAch(checkAchievements()));
  }
  // 無機：ビーカーの中のイオン（陽・陰で色を分ける）・沈殿・集気びんの気体・効果が消えている印
  inBadgeHTML(e) {
    // 中のイオン・沈殿は、ビーカーの絵の所に出す（IU.inMiniGlass）
    let t = ``;
    return (
      t +
      (e.inJar ? `<span class="ubadge injar" title="集気びんの気体：${IN_GAS[e.inJar].name}">🫙${IN_GAS[e.inJar].name}</span>` : ``) +
      ((e.inOffT ?? 0) > 0 ? `<span class="ubadge inoff" title="二酸化硫黄：効果が消えている">⊘</span>` : ``) +
      ((e.inHpT ?? 0) > 0 && e.inHp ? `<span class="ubadge shield" title="耐久+${e.inHp}（次の相手のターンの終わりまで）">🛡+${e.inHp}</span>` : ``)
    );
  }
  // 無機：ビーカーをタップしたときの中身と「このビーカーに入れると起きること」（自分の手札のイオン）
  inInfoHTML(e) {
    let t = this.game;
    if (!e.bk) return e.inJar ? `<div class="info">🫙 集気びんの中：${IN_GAS[e.inJar].name}（${escapeHTML(IN_GAS[e.inJar].text)}）</div>` : ``;
    let n = t.p(this.me),
      op = e.owner !== this.me,
      pp = e.bk.p.length ? `<div class="info">▼ 片づけ方：${e.bk.p.map((q) => `${IN_PPT[q.k].name}は${[IN_PPT[q.k].h && `H⁺`, IN_PPT[q.k].am && `アンモニア水`, `ろ過`].filter(Boolean).join(`・`)}`).join(`、`)}</div>` : ``,
      none = !getCard(e.card).sol && !getCard(e.card).liq ? `<div class="info">${e.bk.i.length ? `水溶液になっていないので、攻撃もダメージも受けない（水溶液になったら受ける）。` : `沈殿だけで水溶液になっていないので、攻撃もダメージも受けない。`}</div>` : ``,
      rows = [...new Set(n.hand.map((e) => getCard(e).fx?.ion).filter(Boolean))]
        .map((k) => {
          let y = IU.inTry(t, n, e, k),
            ev = y.ev[0];
          if (op && !ev) return ``;
          if (!t.inCanInsert(n, e, k) && !op && !ev) return `<div class="inli"><span>${IU.inIonPill(k)}</span><span>いっぱいで入らない</span><span></span></div>`;
          let id = ev ? (ev.t === `p` ? `R:P:${ev.key}` : ev.t === `n` ? `R:N` : ev.t === `g` ? `R:G:${ev.gas}` : y.id) : y.id,
            nm = ev && ev.t !== `h` ? (ev.t === `p` ? `${IN_PPT[ev.key].name}の沈殿` : ev.t === `n` ? `中和` : IN_GAS[ev.gas].name) : IU.inBkName(y.id, y.r.bk),
            right = ev && ev.t !== `h` ? `<span class="intag ${ev.t === `n` ? `nn` : ev.t}">${ev.t === `n` ? (op ? `+1J` : `+2J`) : ev.t === `p` ? `沈殿` : `気体`}</span>` : y.card?.power != null && !y.card.noStat ? `${IU.inMini(y.card.power, y.card.hp)}${y.liqPt ? ` <span class="intag pt">+${y.liqPt}点</span>` : ``}` : ``,
            left = ev && ev.t !== `h` ? `<br><small>残り：${escapeHTML(IU.inBkName(y.id, y.r.bk))}</small>` : ``;
          return `<button class="inli" ${id && !id.startsWith(`B:0`) && id !== `B:P` ? `data-a="inshow" data-v="${escapeHTML(id.startsWith(`B:`) ? (y.card?.liq ?? `R:S:${y.card?.sol}`) : id)}"` : ``}><span>${IU.inIonPill(k)}</span><span>→ <b class="lk">${escapeHTML(nm)}</b>${left}</span><span>${right}</span></button>`;
        })
        .join(``);
    return `${pp}${none}<div class="info inadd"><b>手札のイオンを入れると</b>${rows || `<div>反応するイオンがない</div>`}</div>`;
  }
  // ---- 無機の反応表（対戦中）。指示 C の 7。開いたときの状態を覚えて「はじめから」で戻す ----
  // 新しい情報（山札・相手の手札）を見たか：開いたとき（や出す前）の状態とくらべる
  // 新しい情報を見たか：自分の山札が変わった（カードを引いた・上を見た）か、研究市場に新しいカードが出たか。
  //   相手の手札は見えないので、くらべない
  inInfoSeen(snap) {
    if (!snap || !this.game) return !0;
    let a = JSON.parse(snap),
      s = this.game.s;
    return JSON.stringify(s.players[this.me].deck) !== JSON.stringify(a.players[this.me].deck) || JSON.stringify(s.market) !== JSON.stringify(a.market);
  }
  canCancelNow() {
    return !this.online && !this.inInfoSeen(this.actSnap);
  }
  rtCanAct() {
    return this.isMyTurn() && !this.spectate && !this.rp && !this.pending;
  }
  rtOpen() {
    let e = this.game,
      p = e.p(this.me),
      h = p.hand.map((c) => getCard(c).fx?.ion).filter(Boolean),
      x = p.hand.some((c) => IU.inIsExp(getCard(c))),
      q = p.field.some((u) => u.bk?.p.length);
    ((this.rt = { g: e, tab: `now`, sub: h.length ? `ion` : x ? `ex` : q ? `pp` : `ion`, isub: `liq`, sel: h[0] ?? `H`, snap: this.isMyTurn() && !this.online ? JSON.stringify(e.s) : null, msg: `` }), this.render());
  }
  rtResetOk() {
    let r = this.rt;
    return !!r?.snap && !this.online && this.isMyTurn() && !this.pending && r.snap !== JSON.stringify(this.game.s) && !this.inInfoSeen(r.snap);
  }
  rtHTML(f) {
    let e = this.game,
      r = this.rt,
      p = e.p(this.me),
      act = this.rtCanAct(),
      opp = e.opponents(p),
      left = IU.inOppLeft(e, p),
      hand = p.hand.map((c) => getCard(c).fx?.ion).filter(Boolean),
      o = this.pending,
      sc = ``;
    if (r.tab === `now`) {
      let ih = hand.length ? (hand.includes(r.sel) ? IU.inNowIonRows(e, p, r.sel) : []) : null,
        xr = IU.inNowExpRows(e, p),
        pr = IU.inNowPptRows(e, p),
        cnt = { ion: ih?.length ?? 0, ex: xr.length, pp: pr.length };
      sc = `<div class="rtsb">${[[`ion`, `イオン`], [`ex`, `実験`], [`pp`, `沈殿`]].map(([k, t]) => `<button data-a="rt" data-v="sub|${k}" aria-pressed="${r.sub === k}">${t} <b>${cnt[k]}</b></button>`).join(``)}</div><div class="rtcp">${
        r.sub === `ion`
          ? ih === null
            ? `<p class="small">手札にイオンがない</p>`
            : ih.join(``) || `<p class="small">手札の${IU.inS(r.sel)}を入れられる所がない</p>`
          : r.sub === `ex`
            ? xr.join(``) || `<p class="small">使える実験が手札にない</p>`
            : pr.join(``) || `<p class="small">自分のビーカーに沈殿はない</p>`
      }</div>`;
    } else if (r.tab === `ion`) {
      let n = IU.inByIonCounts(e, p, r.sel);
      sc = `${IU.inIonChips(e, p, r.sel)}<div class="rtsb">${[[`liq`, `有名な液`], [`sol`, `水溶液`], [`rx`, `反応`]].map(([k, t]) => `<button data-a="rt" data-v="isub|${k}" aria-pressed="${r.isub === k}">${t} <b>${n[k][0]}/${n[k][1]}</b></button>`).join(``)}</div><div class="rtcp rtci">${IU.inByIon(e, p, r.sel, r.isub).join(``) || `<p class="small">なし</p>`}</div>`;
    } else sc = `${IU.inGridHTML(p)}<p class="small rtnote">金色は手札にあるイオン。押すとカードが出る。</p>`;
    let mid = o && o.kind === `target` ? this.bigPromptHTML(o) : r.msg ? `<div class="rtmsg">${escapeHTML(r.msg)}</div>` : !act ? `<div class="rtmsg dim">${this.spectate ? `観戦中（見るだけ）` : this.isMyTurn() ? `` : `相手のターン（見るだけ）`}</div>` : ``,
      hh = p.hand
        .map((c, i) => {
          let k = getCard(c).fx?.ion;
          return k
            ? miniCardHTML(c, { cls: `rth${k === r.sel ? ` rtsel` : ``}`, attrs: `data-a="rt" data-v="sel|${k}"` }).replace(/<\/div>$/, `${IU.inIonDots(k)}</div>`)
            : miniCardHTML(c, { cls: `rth`, attrs: `data-a="hand" data-v="${i}" data-hand="${i}"` });
        })
        .join(``);
    return `<div class="rtov" id="rtov"><div class="rttop"><b>🧪 反応表</b><span class="rtst">${p.J}J・${p.dp}点</span><span class="rtbtns"><button class="btn sub" data-a="rt" data-v="reset" ${this.rtResetOk() ? `` : `disabled`}>↺ はじめから</button><button class="btn gold" data-a="rt" data-v="close">✕ 閉じる</button></span></div>
      <div class="rtfl"><div class="rtlab">相手の実験台</div><div class="rtrow">${e.cur === p ? `<div class="rtct"><span>イオン<b>あと${left.ion}回</b></span><span>実験<b>あと${left.exp}回</b></span></div>` : ``}${opp.flatMap((q) => q.field.map(f)).join(``) || `<span class="small">（空）</span>`}</div>
      <div class="rtlab">自分の実験台</div><div class="rtrow">${p.field.map(f).join(``) || `<span class="small">（空）</span>`}</div></div>
      <div class="rtmid">${mid}</div>
      <div class="rtsh"><div class="rttabs">${[[`now`, `今できる`], [`ion`, `イオンから`], [`all`, `表`]].map(([k, t]) => `<button data-a="rt" data-v="tab|${k}" aria-selected="${r.tab === k}">${t}</button>`).join(``)}</div><div class="rtsc${r.tab === `ion` ? ` fx` : ``}">${sc}</div></div>
      <div class="rthand"><span class="rtlab">手札</span><div class="rthh">${hh || `<span class="small">（なし）</span>`}</div></div></div>`;
  }
  // カードを出して、閉じたら前の画面に戻す
  inShowCard(id, acts = ``, hs = {}) {
    let prev = this.modal ? { m: this.modal, h: this.modalHandlers } : null,
      back = () => (prev ? this.openModal(prev.m, prev.h) : this.closeModal()),
      c = getCard(id);
    this.openModal(
      `<div class="sheet incardsheet">${cardHTML(id)}${c.fx?.ion ? this.inIonFace(c.fx.ion) : ``}${acts}<div class="acts"><button class="btn sub" data-a="inback">閉じる</button></div></div>`,
      { ...hs, inback: back },
    );
  }
  // 反応表の行・マス・ボタン
  rtAct(v) {
    let e = this.game,
      r = this.rt,
      p = e?.p(this.me),
      [k, a, b] = v.split(`|`);
    if (this.dexRt && !(this.screen === `battle` && r)) {
      let x = this.dexRt;
      if (k === `show`) {
        let id = IU.inKeyCard(a + (b ? `:${b}` : ``));
        return id && this.inShowCard(id);
      }
      k === `tab` ? (x.tab = a) : k === `ion` ? (x.sel = a) : k === `isub` && (x.isub = a);
      return this.dexRtOpen();
    }
    if (!r) return;
    let draw = (s0) => (s0 && document.querySelector(`.rtsc`) && (document.querySelector(`.rtsc`).scrollTop = 0), this.render());
    if (k === `close`) return ((this.rt = null), this.render());
    if (k === `reset`) return this.rtResetOk() && ((e.s = JSON.parse(r.snap)), (this.undoSnap = null), (r.msg = `開いたときの状態に戻した`), this.render());
    if (k === `tab`) return ((r.tab = a), draw(1));
    if (k === `sub`) return ((r.sub = a), draw(1));
    if (k === `isub`) return ((r.isub = a), draw(1));
    if (k === `ion`) return ((r.sel = a), draw(1));
    if (k === `sel`) {
      let h = p.hand.some((c) => getCard(c).fx?.ion === a);
      return ((r.sel = a), (r.sub = `ion`), r.tab === `all` && (r.tab = h ? `now` : `ion`), h || (r.tab = `ion`), draw(1));
    }
    let can = this.rtCanAct();
    if (k === `show`) {
      let RT = can ? IU.inReach(e, p) : {},
        w = RT[a + (b ? `:${b}` : ``)] ?? [],
        key = a + (b ? `:${b}` : ``),
        id = IU.inKeyCard(key);
      if (!id) return;
      if (key.startsWith(`G:`) && !(e.inOn() && can)) return this.inShowCard(id);
      let mn = w.length ? w[0].seq.length : 0,
        ws = w.filter((x) => x.seq.length === mn).slice(0, 3);
      if (!can) return this.inShowCard(id);
      if (!ws.length) {
        let st = IU.inStatus(e, p, RT, key, IU.inKeyIons(key));
        return this.inShowCard(id, `<p class="rtno">出せない：${escapeHTML(st.t)}</p>`);
      }
      return this.rtWays(id, ws.map((x) => ({ t: IU.inWayText(e, p, x), go: () => this.rtPlace(x) })), `出す`);
    }
    if (!can) return;
    if (k === `put`) {
      let u = e.findUnit(Number(a)),
        t = IU.inTry(e, p, u, b),
        ev = t.ev[0],
        id = ev ? (ev.t === `p` ? `R:P:${ev.key}` : ev.t === `n` ? `R:N` : ev.t === `g` ? `R:G:${ev.gas}` : t.id) : t.id;
      return this.rtWays(id ?? IN_ION[b].id, [{ t: IU.inWayText(e, p, { tg: u.uid, seq: [b] }), go: () => this.rtPlace({ tg: u.uid, seq: [b] }) }], `出す`);
    }
    if (k === `pair`) {
      let [c, n] = IN_ION[a].sign > 0 ? [a, b] : [b, a];
      return this.rtWays(`R:S:${c}+${n}`, [{ t: IU.inWayText(e, p, { tg: `new`, seq: [a, b] }), go: () => this.rtPlace({ tg: `new`, seq: [a, b] }) }], `出す`);
    }
    if (k === `exp`) {
      let ci = Number(a),
        ws = IU.inExpWays(e, p, ci);
      return this.rtWays(
        p.hand[ci],
        ws.map((x) => ({ t: x.t, s: x.s, no: x.no, go: () => this.rtExp(p.hand[ci], x) })),
        `出す`,
        ws.length ? `` : `<p class="rtno">今は使える所がない（使うと、材料がなければ1枚引くだけ）</p>`,
      );
    }
    if (k === `ppt`) {
      let u = e.findUnit(Number(a)),
        ws = IU.inPptWays(e, p, u);
      return this.rtWays(
        `R:P:${u.bk.p[0].k}`,
        ws.map((x) => ({ t: x.t, s: x.s, no: x.no, go: () => this.rtPpt(u, x.k) })),
        `片づける`,
        u.bk.p.length > 1 ? `<div class="rtppts">${u.bk.p.slice(1).map((q) => miniCardHTML(q.k === `lime` ? `I21` : `R:P:${q.k}`, { cost: !1 })).join(``)}</div>` : ``,
      );
    }
  }
  // カードと、入れ方（使い方）の選択肢と「出す」
  rtWays(id, ws, go, extra = ``) {
    let ok = ws.filter((x) => !x.no),
      first = ws.indexOf(ok[0]);
    this.rtGo = ws;
    this.inShowCard(
      id,
      `${extra}${ws.length ? `<div class="rtway">${ws.length > 1 ? `${go === `片づける` ? `片づけ方` : `入れ方・使い方`}を選ぶ` : `入れ方・使い方`}${ws.map((x, i) => `<label class="${x.no ? `no` : ``}"><input type="radio" name="rtw" value="${i}" ${x.no ? `disabled` : ``} ${i === first ? `checked` : ``}><span><b>${escapeHTML(x.t)}</b>${x.s ? `<br><small>${x.s}</small>` : ``}${x.no ? `<br><small>${escapeHTML(x.no)}</small>` : ``}</span></label>`).join(``)}</div>` : ``}${ok.length ? `<button class="btn gold rtgo" data-a="rtgo">${go}</button>` : ``}`,
      {
        rtgo: () => {
          let i = Number(document.querySelector(`[name=rtw]:checked`)?.value ?? first);
          let w = this.rtGo?.[i];
          w && !w.no && (this.closeModal(), w.go());
        },
      },
    );
  }
  // 起きたことを短く出す（自分の記録の新しい分）
  async rtRun(fn) {
    let e = this.game,
      n = e.s.log.length;
    this.rt && (this.rt.msg = ``);
    try {
      await fn();
    } finally {
      this.inAuto = null;
    }
    let t = e.s.log.slice(n).filter((x) => x.player === this.me).map((x) => x.text);
    this.rt && ((this.rt.msg = t.slice(-3).join(`。`)), this.render());
  }
  // 手札のイオンを順に入れる（1枚ずつ。新しいビーカーなら2枚目からはそのビーカーへ）
  rtPlace(w) {
    return this.rtRun(async () => {
      let e = this.game,
        p = e.p(this.me),
        tg = w.tg;
      for (let k of w.seq) {
        let hi = p.hand.findIndex((c) => getCard(c).fx?.ion === k);
        if (hi < 0) break;
        let before = new Set(p.field.map((u) => u.uid)),
          want = tg === `new` ? null : tg;
        this.inAuto = { kind: `in_ion`, pick: (l, ids) => ids.indexOf(want) };
        await this.playCard(hi);
        if (tg === `new`) {
          let nu = p.field.find((u) => !before.has(u.uid));
          if (!nu) break;
          tg = nu.uid;
        }
      }
    });
  }
  rtExp(cid, x) {
    return this.rtRun(async () => {
      let e = this.game,
        p = e.p(this.me),
        hi = p.hand.indexOf(cid);
      if (hi < 0) return;
      x.lime !== void 0 ? (this.inAuto = { kind: `target`, uid: x.lime }) : (this.inAuto = { kind: `in_gas`, pick: (l) => l.indexOf(e.inGasLabel(x.o)) });
      await this.playCard(hi);
    });
  }
  rtPpt(u, k) {
    if (k === `h`) return this.rtPlace({ tg: u.uid, seq: [`H`] });
    if (k === `f`) return this.rtRun(() => this.doOrSend({ t: `inf`, u: u.uid }, async () => this.game.inFilter(u.uid)));
    return this.rtRun(async () => {
      let p = this.game.p(this.me),
        hi = p.hand.findIndex((c) => (getCard(c).fx?.play ?? []).some((a) => a[0] === `in_ammonia`));
      hi >= 0 && ((this.inAuto = { kind: `target`, uid: u.uid }), await this.playCard(hi));
    });
  }
  // ---- 電気化学（2026-12-25）----
  // 実験台の金属を押したとき：負極の残り・ターンの終わり・つなぐ・充電（結果を先に出す）・1枚の金属どうしで組む
  ecInfoHTML(n, mine, btns, acts) {
    let t = this.game,
      my = mine && this.isMyTurn() && !this.pending;
    if (t.ecOne(n)) {
      let others = t.p(n.owner).field.filter((u) => u !== n && t.ecOne(u));
      my &&
        others.forEach((v) => {
          let pw = { pow: EU.ecPairPow(n.card, v.card), hp: (getCard(n.card).hp ?? 1) + (getCard(v.card).hp ?? 1) };
          btns.push(`<button class="btn sub" data-a="ecj${v.uid}">${escapeHTML(getCard(v.card).name)}と組む：電池 ${pw.pow}/${pw.hp}${pw.pow ? `` : `（力0：つなげない）`}</button>`);
          acts[`ecj${v.uid}`] = () => (this.closeModal(), this.doOrSend({ t: `ecj`, u: n.uid, v: v.uid }, async () => t.ecJoin(n.uid, v.uid)));
        });
      return `<div class="info">🔩 1枚だけの金属：力0。壊されない（耐久∞）。攻撃やダメージの対象にならず、「3つ以上」の数にも入らない。手札の金属を付けるか、実験台のほかの1枚と組むと電池になる。</div>${EU.ecPairBoxHTML(n.card)}`;
    }
    let left = t.ecNegLeft(n),
      mx = t.ecNegMax(n),
      on = n.ec.on,
      pw = on ? t.power(n) : t.ecGray(n),
      st = on ? `つないだ（力${pw}）${n.ec.chg ? `。充電したので攻撃だけ（計測はできない）` : t.ecNoMeasure(n) ? `` : pw >= 3 ? `。ターンの終わりに計測（+1点）` : ``}` : n.ec.chg ? `充電した。このターンは休み` : `切っている（つなぐと力${pw}）`,
      end = on ? (left <= 1 ? `ターンの終わりに負極が溶けきって、${escapeHTML(getCard(n.ec.pos).name)}だけが残る` : `ターンの終わりに負極が1溶ける（${left}→${left - 1}）`) : `つながなければ溶けない`;
    if (my) {
      let w = t.ecConnectWhy(n);
      w ? btns.push(`<p class="small">つなげない：${escapeHTML(w)}</p>`) : (btns.push(`<button class="btn" data-a="ecc">つなぐ（力${pw}）</button>`), (acts.ecc = () => (this.closeModal(), this.ecConnectUI(n.uid))));
      // 充電は1つの電池に1回だけ（2026-12-25 lab-echem-fix2【3】）。1回で+1（鉛・リチウムイオン★は+2）
      let cw = t.ecChargeWhy(n);
      if (cw) on || n.ec.chg || n.ec.cd || btns.push(`<p class="small">充電できない：${escapeHTML(cw)}</p>`);
      else {
        let k = t.ecChargeGain(n),
          j = t.ecChargeCost(n, k);
        btns.push(`<button class="btn sub" data-a="ecg">🔋 ${j}J払って充電する：負極 ${EU.ecDots(left, mx)} → ${EU.ecDots(left + k, mx)}。このターンは休み（充電は1つの電池に1回だけ）</button>`);
        acts.ecg = () => (this.closeModal(), this.doOrSend({ t: `ecg`, u: n.uid, k }, async () => t.ecCharge(n.uid, k)));
      }
    }
    return `<div class="info">🔋 負極の残り <b class="ecdotsb">${EU.ecDots(left, mx)}</b>（${left}/${mx}）　${escapeHTML(getCard(n.card).name)}が負極、${escapeHTML(getCard(n.ec.pos).name)}が正極<br>今：${st}<br>${end}<br>${n.ec.cd ? `<b class="eccd">充電ずみ</b>：この電池は、もう1回充電した。負極を新しい金属にすると、また充電できる` : `充電：まだしていない（1つの電池に1回だけ。1Jで負極+${t.ecHas(n, `ec_pb`) ? 2 : 1}、最初の${mx}まで）`}</div>`;
  }
  // 実験で電池を選ぶとき、選ぶ前に結果を出す（正極の交換・急速充電・短絡・接触腐食など）。計算は対戦と同じ
  ecPreview(r, cands, k) {
    let t = this.game,
      o = {};
    for (let u of cands) {
      if (!t.ecBat?.(u)) continue;
      let l = t.ecNegLeft(u),
        mx = t.ecNegMax(u),
        n = k || 1;
      if (r === `ec_melt` || r === `ec_selfmelt`) {
        r === `ec_melt` && t.ecHas(u, `ec_noble`) ? (o[u.uid] = `金：溶けない`) : (t.lawKey() === `ec_tend` && [`Mg`, `Al`].includes(t.ecPairOf(u).negM) && (n += 1), (o[u.uid] = l <= n ? `負極が溶けきる` : `負極${l}→${l - n}`));
      } else if (r === `ec_qcharge` || r === `ec_refill`) o[u.uid] = `負極${l}→${Math.min(mx, l + n)}${r === `ec_qcharge` ? `・攻撃できる` : ``}`;
      else if (r === `ec_swap_pos`) {
        let b = Math.max(...t.p(u.owner).hand.filter(ecIsMetal).map((h) => EU.ecPairPow(u.card, h)));
        o[u.uid] = `力${t.ecBase(u)}→最大${b}`;
      } else if (r === `ec_boost`) o[u.uid] = `力${t.power(u)}→${t.power(u) + n}`;
      else if (r === `ec_series1` || r === `ec_series2`) o[u.uid] = `力${t.ecBase(u)}`;
      else if (r === `ec_cut`) o[u.uid] = t.ecHas(u, `ec_noble`) ? `金：防がれる` : `次はつなげない`;
    }
    return o;
  }
  ecConnectUI(uid) {
    let t = this.game;
    this.doOrSend({ t: `ecc`, u: uid }, async () => t.ecConnect(uid));
  }
  // 電池の表：今できる・表・調べる（2026-12-25 lab-echem-fix2【1】：見本のとおり。中身は echem-ui.js の ecTableSheetHTML）
  //   対戦中は、対戦の研究テーマで★と試作が自動で変わる。図鑑からは「表」「調べる」だけ（合金は★つき）
  ecTableOpen(tab = `now`) {
    let g = this.game && !this.game.s.finished && this.game.ecOn?.() ? this.game : null;
    this.ect = { sa: [`V01`], sb: [`V07`], ...(this.ect ?? {}), tab: g ? tab : tab === `now` ? `tbl` : tab, view: null };
    this.ecTableShow();
  }
  ecTableShow() {
    let g = this.game && !this.game.s.finished && this.game.ecOn?.() ? this.game : null,
      p = g && this.me >= 0 ? g.p(this.me) : null,
      can = !!(g && p && this.isMyTurn() && !this.pending),
      y = document.querySelector(`#modal-root .ecsheet`)?.scrollTop ?? 0,
      keep = this.ectKeep;
    this.ectKeep = !1;
    this.openModal(EU.ecTableSheetHTML(g, p, this.ect, can, this.me), {});
    let s = document.querySelector(`#modal-root .ecsheet`);
    s && (s.scrollTop = keep ? y : 0);
  }
  ecTableAct(v) {
    let [k, x, y] = String(v).split(`|`),
      r = this.ect ?? (this.ect = { tab: `tbl`, sa: [], sb: [] });
    if (k === `tab`) ((r.tab = x), (r.view = null));
    else if (k === `back`) r.view = r.view?.prev ?? null;
    else if (k === `card`) r.view = { k: `card`, id: x };
    else if (k === `pair`) r.view = { k: `pair`, a: x, b: y };
    else if (k === `mk`) {
      let g = this.game,
        q = EU.ecNowPairs(g, g.p(this.me))[+x];
      q && (r.view = { k: `pair`, a: q.x.k, b: q.y.k, mk: +x });
    } else if (k === `sk`) {
      // 左右の箱：押すと選ぶ・外す。2つまで（3つ目を押すと、古いほうが外れる）
      let s = x === `a` ? (r.sa ?? []) : (r.sb ?? []),
        n = s.includes(y) ? s.filter((m) => m !== y) : [...s.slice(-1), y];
      x === `a` ? (r.sa = n) : (r.sb = n);
      this.ectKeep = !0;
    } else if (k === `do`) return this.ecTableMake(+x);
    this.ecTableShow();
  }
  // 「組むと」の行を押したとき：その電池のカードを電池の表の中に出す。「戻る」で、もとの金属のカード（と「組むと」）にもどる
  ecPairView(v) {
    let [a, b] = String(v).split(`|`);
    if (!getCard(a) || !getCard(b)) return;
    let r = this.ect ?? (this.ect = { tab: `tbl`, sa: [`V01`], sb: [`V07`] });
    r.view = { k: `pair`, a, b, prev: { k: `card`, id: a } };
    this.ecTableShow();
  }
  // 「今できる」から電池を作る：実験台の1枚どうしは「組む」、手札の金属は出して、組む相手を自動で選ぶ
  async ecTableMake(i) {
    let g = this.game,
      p = g?.p(this.me),
      q = p && EU.ecNowPairs(g, p)[i];
    if (!q || !this.isMyTurn() || this.pending) return;
    this.closeModal();
    let { x, y } = q;
    if (x.o != null && y.o != null) return this.doOrSend({ t: `ecj`, u: x.o, v: y.o }, async () => g.ecJoin(x.o, y.o));
    let [h, o] = x.h != null ? [x, y] : [y, x],
      want = o.o != null ? o.o : `h:${o.k}`;
    this.inAuto = { kind: `ec_metal`, pick: (l, ids) => ids.indexOf(want) };
    await this.playCard(h.h);
  }
  // 図鑑：無機の「反応でできるもの」（カードではない。数えない）と、見るだけの反応表
  inDexHTML() {
    return `<h3 class="dexsub" style="--fc:var(--f-inorg)">反応でできるもの（カードではないので、数には入りません）</h3><button class="btn" style="width:100%;margin:2px 0 8px" data-a="dexrt">🧪 反応表を開く</button>${IU.inDexGroups()
      .map(([t, a]) => `<h3 class="dexsub">${t}（${a.length}）</h3><div class="listgrid">${a.map((id) => `<div class="dexwrap">${miniCardHTML(id, { cost: !1, attrs: `data-a="inshow" data-v="${id}"` })}</div>`).join(``)}</div>`)
      .join(``)}`;
  }
  dexRtHTML() {
    let r = this.dexRt,
      n = IU.inByIonCounts(null, null, r.sel);
    return `<div class="sheet dexrt"><h2>🧪 反応表</h2><div class="rttabs">${[[`all`, `表`], [`ion`, `イオンから`]].map(([k, t]) => `<button data-a="rt" data-v="tab|${k}" aria-selected="${r.tab === k}">${t}</button>`).join(``)}</div><div class="rtsc">${
      r.tab === `all`
        ? `${IU.inLegend()}<div style="overflow-x:auto">${IU.inGridHTML(null, !0)}</div><p class="small">マスを押すとカードが出ます。</p>`
        : `${IU.inIonChips(null, null, r.sel)}<div class="rtsb">${[[`liq`, `有名な液`], [`sol`, `水溶液`], [`rx`, `反応`]].map(([k, t]) => `<button data-a="rt" data-v="isub|${k}" aria-pressed="${r.isub === k}">${t} <b>${n[k][1]}</b></button>`).join(``)}</div>${IU.inByIon(null, null, r.sel, r.isub).join(``)}`
    }</div><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`;
  }
  dexRtOpen() {
    ((this.dexRt ??= { tab: `all`, sel: `H`, isub: `liq` }), this.openModal(this.dexRtHTML(), { close: () => ((this.dexRt = null), this.closeModal()) }));
  }
  // 入れ先を選んでいるときの、理由のひとこと（設定で消せる）と、練習対戦だけのひとこと（「Cu²⁺をねらうならS²⁻」）
  inPendNote(n) {
    let e = this.game;
    if (n.purpose !== `in_ion` || !e) return ``;
    let why = (n.whys ?? []).map((w) => `<div class="small inwhy1">ⓘ ${escapeHTML(w)}</div>`).join(``);
    let k = e.inIonCard,
      p = e.p(this.me),
      hand = [...new Set(p.hand.map((c) => getCard(c).fx?.ion).filter(Boolean))],
      out = ``;
    if (this.tut)
      for (let u of n.cands) {
        let cs = inCands(u.bk, k);
        if (cs.length < 2 || !cs[1].x) continue;
        let want = cs[1].x.k,
          alt = hand.find((h) => h !== k && inCands(u.bk, h)[0]?.x?.k === want);
        alt && (out = `<div class="small inhint2">💡 ${IN_ION[want].sym}をねらうなら${IN_ION[alt].sym}</div>`);
      }
    return why + out;
  }
  // 無機：入れ先を選んでいるとき、選んだイオンのカード（下の案内）から、各ビーカーの「反応」のイオンへ線を引く（設計の10の2）
  inLines() {
    document.getElementById(`inlines`)?.remove();
    if (this.pending?.purpose !== `in_ion`) return;
    let s = document.querySelector(`.bigprompt .bpcard`),
      ts = [...document.querySelectorAll(`[data-a=unit] .inio.mk.go, [data-a=unit] .inpp.mk.go`)];
    if (!s || !ts.length) return;
    let a = s.getBoundingClientRect(),
      x0 = a.left + a.width / 2,
      y0 = a.top,
      ns = `http://www.w3.org/2000/svg`,
      v = document.createElementNS(ns, `svg`);
    ((v.id = `inlines`), v.setAttribute(`width`, innerWidth), v.setAttribute(`height`, innerHeight));
    for (let t of ts) {
      let b = t.getBoundingClientRect(),
        x1 = b.left + b.width / 2,
        y1 = b.top + b.height / 2;
      if (y1 < 0 || y1 > innerHeight) continue;
      let l = document.createElementNS(ns, `line`);
      let d = Math.hypot(x1 - x0, y1 - y0) || 1,
        rr = Math.max(b.width, b.height) / 2 + 5;
      (l.setAttribute(`x1`, x0), l.setAttribute(`y1`, y0), l.setAttribute(`x2`, x1 - ((x1 - x0) * rr) / d), l.setAttribute(`y2`, y1 - ((y1 - y0) * rr) / d), v.appendChild(l));
      let c = document.createElementNS(ns, `circle`);
      (c.setAttribute(`cx`, x1), c.setAttribute(`cy`, y1), c.setAttribute(`r`, Math.max(b.width, b.height) / 2 + 5), v.appendChild(c));
    }
    document.body.appendChild(v);
  }
  // 無機：イオンのカードの下の説明の欄（「水溶液にすると」「反応」など。手札にあるイオンとの組を先に）
  inIonFace(k, live = !0) {
    let g = this.game,
      h = g && g.p(this.me) ? g.p(this.me).hand.map((c) => getCard(c).fx?.ion).filter(Boolean) : [];
    return `<div class="inionx">${IU.inIonFaceHTML(k, h, live)}</div>`;
  }
  // 長押し・マウスを乗せたときの大きいカード（ビーカーは今の中身、イオンは反応の一覧つき）
  bigFor(el) {
    let e = this.game;
    if (e && el.dataset.a === `unit`) {
      let u = e.findUnit(Number(el.dataset.v));
      if (u?.bk) return IU.inLiveCardHTML(e, u, cardHTML);
    }
    let c = el.dataset.id && getCard(el.dataset.id);
    return c?.fx?.ion ? cardHTML(c.id) + this.inIonFace(c.fx.ion, !1) : null;
  }
  // 高分子：実験台の鎖の丸・長さの札・そろい・架橋。つなぐ先を選んでいるときは、つないだあとの長さと力/耐久も出す
  polyBadgeHTML(e) {
    let t = this.game,
      n = e.chain,
      r = this.pending?.purpose === `poly_link` || this.pending?.purpose === `in_ion` || this.pending?.purpose === `in_gas` || this.pending?.purpose?.startsWith(`ec_`) || this.pending?.purpose?.startsWith(`kn_`) ? this.pending.preview?.[e.uid] : null;
    return (
      (n ? polyDotsHTML(n, { xl: e.xl, block: e.block, matched: t.polyMatchedNow(e), long: t.polyLongLen(e) }) : ``) +
      (r ? `<span class="polyprev${e.bk || e.kn ? ` inprev` : ``}">${escapeHTML(r)}</span>` : ``) +
      (e.noLink ? `<span class="ubadge pstop" title="連鎖停止：次のターン、つなげない">⛔</span>` : ``) +
      (e.cf ? `<span class="ubadge pcf" title="炭素繊維：切られない・受けるダメージ−1">炭</span>` : ``) +
      ((e.polyRedT ?? 0) > 0 ? `<span class="ubadge pplast" title="可塑剤：受けるダメージ−1">柔</span>` : ``) +
      this.polyHalfBadge(e) +
      (e.cutE?.l ? `<span class="pcut l" title="切れた端"></span>` : ``) +
      (e.cutE?.r ? `<span class="pcut r" title="切れた端"></span>` : ``)
    );
  }
  // 高分子：切られて分かれた鎖の「攻撃2」の札（力の丸のすぐ上。次の持ち主のターンの終わりまで）
  polyHalfLeft(e) {
    let t = this.game;
    return e.polyHalf !== void 0 && (t.p(e.owner).turns < e.polyHalf || t.polyHalfOn(e));
  }
  polyHalfBadge(e) {
    if (!this.polyHalfLeft(e)) return ``;
    let v = Math.floor(this.game.power(e) / 2);
    return `<span class="phalf" title="切られたので、次の自分のターンは攻撃が半分">${v > 0 ? `攻撃${v}` : `攻撃できない`}</span>`;
  }
  polyHalfNote(e) {
    if (!this.polyHalfLeft(e)) return ``;
    let t = this.game,
      w = t.polyHalfOn(e) ? `このターン` : `次の自分のターン`;
    return `<p class="small phalfnote">切られたので、${w}は攻撃が半分（${Math.floor(t.power(e) / 2)}）。計測は力${t.power(e)}のまま入る</p>`;
  }
  // 高分子：タップした鎖の、つながっているカード（順番）と、力・耐久の内わけ
  polyDetailHTML(e) {
    let t = this.game,
      n = e.chain;
    if (!n) return ``;
    let r = (r) => {
        let i = n.map((e) => getCard(e)[r] ?? 0),
          o = t.polyMatchedNow(e) ? (r === `power` ? 1 : 2) : 0,
          a = r === `power` ? t.power(e) : t.hp(e),
          l = a - i.reduce((e, t) => e + t, 0) - o;
        return `${i.join(`＋`)}${o ? `＋そろい${o}` : ``}${l ? `${l > 0 ? `＋` : `−`}${Math.abs(l)}（架橋・法則・カードなど）` : ``}＝${a}`;
      },
      i = t.polyLen(e);
    return (
      `<div class="polydetail"><div class="cardrow">${n.map((e, t) => `${t ? `<b class="pdlink">－</b>` : ``}${miniCardHTML(e, { cost: !1, style: `--w:56px` })}`).join(``)}</div>` +
      `<p class="small">長さ${i}${i >= t.polyLongLen(e) ? `（長い鎖：計測で+1点多い）` : ``}${e.xl ? `・架橋ずみ（耐久+1${e.xl === `T` ? `・外れない` : ``}）` : ``}${e.block ? `・ブロック共重合（もうつなげない）` : ``}</p>` +
      `<p class="small">力：${r(`power`)}　耐久：${r(`hp`)}</p></div>`
    );
  }
  // 有機：付いている官能基の札と、変わった名前（エタノールなど）。はたらかない（希塩酸）・守られている（保護基）も出す
  grpBadgeHTML(e) {
    if (!e.grps?.length && !this.game.grpSlots?.(e)) return ``;
    let t = this.game,
      n = { OH: `OH`, NH2: `NH₂`, CHO: `CHO`, Cl: `Cl`, COOH: `COOH`, SO3H: `SO₃H`, NO2: `NO₂` },
      r = (e.grps ?? []).flatMap((e) => e.g),
      i = orgUnitName(e.card, r),
      a = `${e.grps?.length ?? 0}/${t.grpSlots(e)}`;
    return (
      `<span class="grpbox${e.grpOff !== void 0 ? ` off` : ``}${e.grpProt !== void 0 ? ` prot` : ``}" title="官能基 ${a}${e.grpOff !== void 0 ? `（希塩酸ではたらかない）` : ``}${e.grpProt !== void 0 ? `（保護基で守られている）` : ``}">` +
      (e.grps ?? []).map((e) => `<b class="grp">${e.g.map((e) => n[e] ?? e).join(`+`)}</b>`).join(``) +
      ((e.grps?.length ?? 0) < t.grpSlots(e) ? `<b class="grp free">＋</b>` : ``) +
      `</span>` +
      ``
    );
  }
  phaseBadgeHTML(e) {
    let t = this.game;
    if (t.s.temp === void 0) return ``;
    let n = t.critNum(e),
      r = t.hotNum(e),
      i = getCard(e.card).fx.tadj;
    return (
      (n === null
        ? ``
        : `<span class="ubadge crit${e.ord ? ` on` : ``}" title="【臨界${n}】${e.ord ? `秩序相` : `秩序相ではない`}">❄${n}</span>`) +
      (r === null
        ? ``
        : `<span class="ubadge hotn${n === null ? `` : ` two`}${e.cond ? ` on` : ``}" title="【高温${r}】${e.cond ? `導通中` : `導通していない`}">♨${r}</span>`) +
      (i ? `<span class="ubadge tadj ${i < 0 ? `cold` : `warm`}" title="自分の温度調整">${i < 0 ? `−${-i}` : `+${i}`}°</span>` : ``)
    );
  }
  phaseInfoHTML(e, t) {
    let n = this.game;
    if (n.s.temp === void 0) return ``;
    let r = n.critNum(e),
      i = n.hotNum(e);
    if (r === null && i === null) return ``;
    let a = n.benchTemp(n.p(e.owner)),
      o = getCard(e.card).type === `particle`;
    return `<div class="info">🌡 ${escapeHTML(t)}の実験台の温度は<b>${a}</b>。${
      r === null
        ? ``
        : e.ord
          ? `${r}以下なので<b>秩序相</b>です。${o ? `力に関係なく、ターンの終わりに自動で計測（+1点）されます。` : ``}`
          : `${r}以下になると<b>秩序相</b>になります。`
    }${i === null ? `` : e.cond ? `${i}以上なので<b>導通</b>しています。` : `${i}以上になると<b>導通</b>します。`}</div>`;
  }
  // 温度を動かすカードを使う前の予告
  previewListHTML(e) {
    let t = {
      order: [`が秩序相になる`, `good`],
      conduct: [`が導通する`, `good`],
      quench: [`の秩序相がこわれる（クエンチ・耐久−2）`, `bad`],
      freeze: [`の導通が止まる（キャリア凍結・力−1）`, `bad`],
    };
    return e.length
      ? `<ul class="phprev">${e
          .map(
            ({ u: e, p: n, kind: r }) =>
              `<li class="${r}">${n.idx === this.me ? `あなた` : escapeHTML(n.name)}の<b>${escapeHTML(getCard(e.card).name)}</b>${t[r][0]}</li>`,
          )
          .join(``)}</ul>`
      : `<p class="small">状態が変わるカードはありません。</p>`;
  }
  tempCardPreviewHTML(e) {
    let t = this.game;
    if (t.s.temp === void 0) return ``;
    let n = t.p(this.me),
      r = t.s.temp,
      i = null;
    for (let t of e.fx.play ?? [])
      t[0] === `temp`
        ? (r = Math.max(0, Math.min(10, r + t[1])))
        : t[0] === `temp_set`
          ? (r = t[1])
          : t[0] === `tmod_opp` && (i = t[1]);
    let a = e.fx.tadj ?? 0;
    if (i !== null)
      return `<div class="info"><b>使うとこうなる</b>${t
        .opponents(n)
        .map(
          (e) =>
            `<p class="small">${escapeHTML(e.name)}を選ぶと（実験台の温度 ${t.benchTemp(e)}→${Math.max(0, Math.min(10, t.s.temp + t.benchAdj(e) + i))}）</p>${this.previewListHTML(t.phasePreview(t.s.temp, e, i))}`,
        )
        .join(``)}</div>`;
    if (r === t.s.temp && !a) return ``;
    return `<div class="info"><b>使うとこうなる</b><p class="small">${r === t.s.temp ? `` : `場の温度 ${t.s.temp}→${r}。`}あなたの実験台の温度 ${t.benchTemp(n)}→${Math.max(0, Math.min(10, r + t.benchAdj(n) + a))}</p>${this.previewListHTML(t.phasePreview(r, n, a))}</div>`;
  }
  // 演出：秩序相・導通・クエンチ・キャリア凍結・場の温度。CPU のターンが「速い」なら省き、観戦では短くする
  tempMove = null;
  phaseFx(e, t) {
    if (this.game !== e || this.autoAll || this.online?.replaying || this.screen !== `battle` || !this.st.motion) return;
    if (!this.spectate && e.cur.idx !== this.me && this.st.aiSpeed === `fast`) return;
    let n = this.spectate ? 450 : 900;
    if (t.kind === `temp`) {
      this.tempMove = { from: t.from, to: t.to, at: performance.now(), dur: n };
      let r = document.createElement(`div`),
        i = t.src && getCard(t.src).fx.play?.some((e) => e[0] === `temp_set`);
      ((r.className = `phwash ${t.to < t.from ? `cold` : `hot`}${i ? ` big` : t.src ? `` : ` soft`}`),
        (r.style.animationDuration = `${n}ms`),
        document.body.append(r),
        setTimeout(() => r.remove(), n));
      return;
    }
    setTimeout(() => {
      let e = document.querySelector(`[data-a="unit"][data-v="${t.uid}"]`)?.getBoundingClientRect();
      if ((!e || !e.width) && !(e = this.lastRects.get(t.uid))) return;
      let r = document.createElement(`div`);
      ((r.className = `phfx ${t.kind}`),
        (r.style.cssText = `left:${e.left}px;top:${e.top}px;width:${e.width}px;height:${e.height}px;--d:${n}ms`),
        (r.innerHTML = PHASE_FX_SVG[t.kind]),
        document.body.append(r),
        setTimeout(() => r.remove(), n));
    }, 50);
  }
  activeEffects() {
    let e = this.game,
      t = [],
      n = [],
      r = [],
      i = e.cur,
      a = e.t,
      o = (t) => (t === this.me && !this.spectate ? `あなた` : e.p(t).name);
    (a.resonateAll
      ? t.push(`<b>共振</b>：${escapeHTML(o(i.idx))}がこのあと出す波カードは必ず【共鳴】し、得るJ+1`)
      : a.waves >= 1 &&
        t.push(`<b>【共鳴】の準備</b>：${escapeHTML(o(i.idx))}は波カードを出したので、次の波カードは【共鳴】する`),
      a.waveDisc && t.push(`<b>定常波</b>：${escapeHTML(o(i.idx))}が波カードを買うとき−${a.waveDisc}J`),
      a.noent && t.push(`<b>超伝導の電線</b>：${escapeHTML(o(i.idx))}はこのターン、エントロピーを得ない`));
    for (let i of e.s.players)
      for (let a of i.field) {
        let c = getCard(a.card);
        if (c.power === null && !c.fx.flags?.length) continue;
        let l = `${escapeHTML(c.name)}（${escapeHTML(o(i.idx))}）`;
        (a.tempSrc?.length && t.push(`<b>${l}</b>：力 ${a.tempSrc.map(escapeHTML).join(`、`)}`),
          a.debuff && e.debuffImmune(a)
            ? n.push(`<b>${l}</b>：弱める効果（${escapeHTML(a.debuffSrc ?? ``)}）を受けたが、【慣性】で力は下がらない`)
            : a.debuff &&
              n.push(
                `<b>${l}</b>：力 −${a.debuff}（${escapeHTML(a.debuffSrc ?? ``)}・${escapeHTML(o(i.idx))}の次のターンの終わりまで）`,
              ),
          a.accel && n.push(`<b>${l}</b>：【加速】で力 +${a.accel}`));
        let u = e.p(i.idx);
        (c.base.includes(`E05`) &&
          u.field.some((e) => e !== a && getCard(e.card).base.includes(`E06`)) &&
          n.push(`<b>${l}</b>：陽子がいるので力 +2`),
          c.base.includes(`E06`) &&
            u.field.some((e) => e !== a && getCard(e.card).base.includes(`E05`)) &&
            n.push(`<b>${l}</b>：電子がいるので耐久 +2`),
          c.base.includes(`E09`) &&
            u.field.some(
              (e) =>
                getCard(e.card).type === `device` &&
                (getCard(e.card).field.includes(`elec`) || getCard(e.card).field.includes(`mag`)),
            ) &&
            n.push(`<b>${l}</b>：電磁気の装置があるので力 +1`),
          c.base.includes(`M14`) &&
            e.lawKey() === `reaction` &&
            n.push(`<b>${l}</b>：作用反作用の法則で力 +2`),
          c.base.includes(`W09`) &&
            u.field.some((e) => e !== a && getCard(e.card).base.includes(`W08`)) &&
            n.push(`<b>${l}</b>：地震波があるので力 +2`));
        let d = [
          `protect_exp`,
          `no_ent_from_opp`,
          `antenna`,
          `antenna_all`,
          `speaker`,
          `nc`,
          `cloud`,
          `cloud_all`,
          `geiger`,
          `gyro`,
          `dmg_reduce`,
          `pierce`,
        ];
        (c.fx.flags ?? []).some((e) => d.includes(e)) && r.push(`<b>${l}</b>：${escapeHTML(c.text)}`);
      }
    for (let r of e.s.players) {
      for (let e of r.pend ?? [])
        n.push(`<b>【予約】${escapeHTML(getCard(e.src).name)}（${escapeHTML(o(r.idx))}）</b>：あと${e.left}ターンで起きる`);
      for (let e of r.field)
        (e.sp &&
          n.push(
            `<b>${escapeHTML(getCard(e.card).name)}（${escapeHTML(o(r.idx))}）</b>：【未確定】次の${escapeHTML(o(r.idx))}のターンのはじめに確定する`,
          ),
          isDecayCard(getCard(e.card)) &&
            n.push(
              `<b>${escapeHTML(getCard(e.card).name)}（${escapeHTML(o(r.idx))}）</b>：【半減期】あと${Math.max(1, (getCard(e.card).fx.life ?? 2) - (e.age ?? 0))}ターンで崩壊`,
            ));
      (r.nextJ && n.push(`<b>${escapeHTML(o(r.idx))}</b>：次のターンのはじめに +${r.nextJ}J`),
        r.carryCap && r === i && t.push(`<b>コンデンサー</b>：余ったJをすべて次のターンに持ち越せる`));
    }
    return (
      e.s.law && r.unshift(`<b>§ ${escapeHTML(getCard(e.s.law).name)}</b>（全員）：${escapeHTML(getCard(e.s.law).text)}`),
      { now: t, cont: n, always: r }
    );
  }
  activeHTML() {
    let e = this.activeEffects(),
      t = (e, t) =>
        t.length
          ? `<div class="act-sec"><div class="act-t">${e}</div>${t.map((e) => `<div class="act-i">${e}</div>`).join(``)}</div>`
          : ``;
    return (
      t(`このターンだけ`, e.now) + t(`続いている`, e.cont) + t(`いつもはたらいている`, e.always) ||
      `<div class="small">今はたらいている効果はありません。</div>`
    );
  }
  activeCount() {
    let e = this.activeEffects();
    return e.now.length + e.cont.length + e.always.length;
  }
  fxFeedHTML() {
    return this.fxFeed.length
      ? this.fxFeed.map((e) => `<div class="${e.good ? `g` : `b`}">${escapeHTML(e.text)}</div>`).join(``)
      : `<div class="small">カードの効果が起きると、ここに出ます。</div>`;
  }
  // 対戦とホームの画面を、はみ出さない大きさに縮める。縮尺を変えると文字の組み直しが重いので、
  // 今の縮尺で測った高さの並びが前と同じなら、前に求めた縮尺を使う（たいていは縮尺に触らずに終わる）
  fitScreen() {
    let e = document.getElementById(`app`);
    if (!e) return;
    let t = { s: 0.9, l: 1.15 }[document.documentElement.dataset.font ?? ``] ?? 1,
      now = this.fitNow ?? 1,
      apply = (r) => {
        ((this.fitNow = now = r),
          (this.fitHeight = t * r),
          (e.style.zoom = r === 1 ? `` : String(r)),
          (e.style.height = t * r === 1 ? `` : `calc(100dvh / ${t * r})`));
      };
    if (this.screen !== `home` && this.screen !== `battle`) return apply(1);
    // はみ出している高さ。key：今の縮尺と、画面の部品の高さの並び
    let key,
      over = () => {
        let i = e.scrollHeight - e.clientHeight,
          sizes = [this.screen, innerWidth, innerHeight, t, now, e.scrollHeight, e.clientHeight];
        for (let n of e.querySelectorAll(`:scope > *, .home, .battle, .board, .hand`)) {
          /(auto|scroll)/.test(getComputedStyle(n).overflowY) && (i = Math.max(i, n.scrollHeight - n.clientHeight));
          sizes.push(n.scrollHeight, n.clientHeight);
          for (let c of n.children) sizes.push(c.offsetHeight);
        }
        return ((key = sizes.join()), i);
      },
      memo = (this.fitMemo ??= new Map());
    // 同じ値の書きこみでも配置の計算がやり直しになるので、変わるときだけ書く
    let heightKey = t * now;
    heightKey !== this.fitHeight && (e.style.height = heightKey === 1 ? `` : `calc(100dvh / ${heightKey})`);
    this.fitHeight = heightKey;
    let turn = this.screen === `battle` && [innerWidth, innerHeight, t, this.game?.s.round].join(),
      spill = over(),
      before = now,
      place = this.screen === `battle` ? [innerWidth, innerHeight, t].join() : ``,
      same = place && this.fitPlace === place && this.fitGame === this.game,
      // 同じ対戦の間は、少し余裕ができただけなら大きくしない（周が変わるたびに大きさが変わらないように）
      settle = () => {
        same && now > before && now < before * 1.15 && (apply(before), (this.fitLeft = over()));
      };
    ((this.fitPlace = place), (this.fitGame = this.game));
    // 対戦のターンの途中は、はみ出しが前より増えたときだけ測り直す（大きさが細かく変わらず、計算も減る）。
    // 傾けた手札は、いちばん縮めても少しはみ出すので、合わせ終わったときのはみ出し（fitLeft）と比べる
    if (turn && turn === this.fitTurn && spill <= Math.max(2, this.fitLeft + 1)) return;
    ((this.fitTurn = turn), (this.fitLeft = spill));
    let first = key,
      known = memo.get(key);
    if (known === now) return;
    if (known) {
      (apply(known), (this.fitLeft = over()));
      if (known <= 0.6 || this.fitLeft <= 2) return settle();
    }
    apply(1);
    let i = over(),
      r = 1;
    for (let k = 0; k < 8 && i > 2 && r > 0.6; k++)
      ((r = Math.max(0.6, r * Math.min(0.97, e.clientHeight / (e.clientHeight + i)))), apply(r), (i = over()));
    ((this.fitLeft = i), memo.size > 400 && memo.clear(), memo.set(first, r), memo.set(key, r));
    settle();
  }
  isStandalone() {
    try {
      return matchMedia(`(display-mode: standalone)`).matches || navigator.standalone === !0;
    } catch {
      return !1;
    }
  }
  installHTML() {
    let e = this.isStandalone(),
      t = !1;
    try {
      t = localStorage.getItem(`pl-noinstall`) === `1`;
    } catch {}
    return e ||
      t ||
      (!(
        /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.userAgent.includes(`Macintosh`) && navigator.maxTouchPoints > 1)
      ) &&
        !this.installEvt)
      ? ``
      : `<div class="install"><span style="font-size:26px">📲</span><div class="t"><b>ホーム画面に追加</b>すると、アプリとして全画面で遊べます。</div>
      <button class="btn" data-a="install">追加</button><button class="x" data-a="noinstall" title="今後表示しない">✕</button></div>`;
  }
  async doInstall() {
    if (this.installEvt) {
      let e = this.installEvt;
      ((this.installEvt = null), await e.prompt(), await e.userChoice.catch(() => null), this.render());
    } else
      /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.userAgent.includes(`Macintosh`) && navigator.maxTouchPoints > 1)
        ? this.openModal(`<div class="sheet iosguide"><h2>📲 ホーム画面に追加（iPhone・iPad）</h2><ol>
      <li><b>Safari</b> でこのページを開く</li>
      <li>画面の下（iPadは上）の <span class="shr">共有 ⬆</span> を押す</li>
      <li>「<b>ホーム画面に追加</b>」を選ぶ（見つからなければ下にスクロール）</li>
      <li>右上の「<b>追加</b>」を押す</li></ol>
      <p class="small">ホーム画面のアイコンから開くと、アドレスバーのない全画面で遊べます。</p>
      <div class="acts"><button class="btn" data-a="close">OK</button></div></div>`)
        : this.openModal(`<div class="sheet iosguide"><h2>📲 ホーム画面に追加（Android・パソコン）</h2><ol>
      <li><b>Chrome</b>（または Edge）でこのページを開く</li>
      <li>右上の <span class="shr">︙</span>（メニュー）を押す</li>
      <li>「<b>ホーム画面に追加</b>」または「<b>アプリをインストール</b>」を選ぶ</li>
      <li>「<b>インストール</b>」（または「追加」）を押す</li></ol>
      <p class="small">ホーム画面のアイコンから開くと、アドレスバーのない全画面で遊べます。すでに追加してあるときは、ホーム画面のアイコンから開いてください。</p>
      <div class="acts"><button class="btn" data-a="close">OK</button></div></div>`);
  }
  saveGame() {
    let e = this.game;
    if (!(!e || this.online || this.autoAll || this.tut || e.s.finished || this.pending))
      try {
        localStorage.setItem(
          LB.labKey(`pl-save`),
          JSON.stringify({
            v: 2,
            rv: RULES_VERSION,
            s: e.s,
            level: this.setup.level,
            tier: this.setup.tier,
            faces: [...this.cpuFace],
            players: e.s.players.length,
            me: this.me,
            rematch: this.rmSaveData(),
          }),
        );
      } catch {}
  }
  rmSaveData() {
    let e = this.rematch;
    return !e || !e.plan
      ? null
      : { ...e, plan: { focus: e.plan.focus, profile: { ...e.plan.profile, fav: [...e.plan.profile.fav] } } };
  }
  async resumePractice() {
    let e = null;
    try {
      e = JSON.parse(localStorage.getItem(LB.labKey(`pl-save`)) ?? `null`);
    } catch {
      e = null;
    }
    if (!e || !e.s) {
      (clearSavedGame(), this.render());
      return;
    }
    if (savedGameOff(e)) {
      this.render();
      return;
    }
    let t = e.tier ?? DIFFICULTY_TO_LEVEL[e.level] ?? 4;
    ((this.setup = { ...this.setup, players: e.players, level: e.level, tier: t }),
      (this.cpuFace = new Map(e.faces ?? [])));
    let n = [new HumanDecider(this)];
    (this.ais.clear(), (this.newAch = []));
    let r = [{}, { research: 1.8 }, { aggro: 1.8, unit: 1.3 }, { econ: 1.4, dp: 0.8 }],
      i = e.rematch ?? null;
    ((this.rematch = i
      ? {
          ...i,
          plan: { focus: i.plan.focus, profile: { ...i.plan.profile, fav: new Set(i.plan.profile.fav) } },
        }
      : null),
      (this.rmSetup = null));
    let a = e.s.fields?.length === 1 ? e.s.fields[0] : null;
    for (let i = 1; i < e.players; i++) {
      let e = researcherById(this.cpuFace.get(i) ?? ``),
        o = a ? createCpu(Math.min(t, levelCount(a)), e?.style ?? r[i % r.length], a) : createCpu(t, e?.style ?? r[i % r.length]);
      if (e) {
        o.setPlan(e.id, e.style);
        let t = profileById(e.id)?.fav;
        t && (o.fav = new Set(t));
      }
      if (this.rematch?.plan && a) {
        let t = this.rematch.setup.tiers[i];
        if (t) {
          let r = createCpu(Math.min(t, levelCount(a)), e?.style ?? {}, a);
          if (e) {
            r.setPlan(e.id, e.style);
            let t = profileById(e.id)?.fav;
            t && (r.fav = new Set(t));
          }
          (evaluateOptions(r, a, [this.rematch.setup.me], this.rematch.plan), this.ais.set(i, r), n.push(r));
          continue;
        }
      }
      (this.ais.set(i, o), n.push(o));
    }
    let o = new Game(e.s, n);
    ((o.onEvent = (e) => this.onGameEvent(e)),
      (o.stepHook = (e, t) => this.showStep(e, t)),
      (o.onLiq = (e, t) => this.liqFound(e, t)),
      (o.onFx = (e) => this.queueFx(e)),
      (this.game = o),
      (this.me = 0),
      (this.tut = null),
      this.oppClosed.clear(),
      this.seenUids.clear(),
      (this.undoSnap = null),
      (this.fxFeed = []),
      (this.screen = `battle`),
      this.closeModal(),
      this.render(),
      await this.loop());
  }
  async startFieldTutorial(e) {
    ((this.setup = { ...this.setup, players: 2, level: `easy`, field: e }),
      (this.tut = { step: 0, field: e }),
      await this.startPractice(e));
  }
  async startTutorial() {
    // ケミストリー・ラボの「練習対戦（案内つき）」は、力学ではなく、ラボの最初の分野の案内（lab-split2【3】）
    if (LB.IS_CHEM) {
      let f = FIELD_IDS.find((f) => FIELD_TUTORIALS[f]);
      if (f) return this.startFieldTutorial(f);
    }
    ((this.setup = { ...this.setup, players: 2, level: `easy`, field: `mech` }),
      (this.tut = { step: 0 }),
      await this.startPractice(!0));
  }
  tutSteps() {
    let e = this.game,
      t = e.p(this.me),
      n = e.p(e.s.order.find((e) => e !== this.me) ?? 1);
    return this.tut?.field && FIELD_TUTORIALS[this.tut.field]
      ? FIELD_TUTORIALS[this.tut.field]({ g: e, p: t, opp: n, me: this.me })
      : [
          {
            text: `ようこそ！ <b>${APP_NAME}</b>は、<b>エネルギー（J）</b>を集めてカードを買い、デッキを強くしながら<b>点（★）</b>を集めるゲームです。先に<b>24点</b>を取った人の勝ち。ここでは、実際に動かしながら遊び方を覚えます。`,
          },
          {
            text: `画面の見方：いちばん上は<b>周回</b>と、今はたらいている<b>法則</b>。その下が<b>相手</b>（点・手札の枚数）。まん中の上が<b>カードを買う棚</b>、その下が<b>あなたの実験台</b>。下の金色の丸が<b>今のエネルギー（J）</b>、★の輪が<b>あなたの点</b>、いちばん下が<b>手札</b>です。`,
          },
          {
            text: `カードをタップすると、効果と物理の説明、その下に<b>「このカードの読み方」</b>が出ます。左上の数字が<b>値段（J）</b>、赤い丸が<b>力</b>、青い盾が<b>耐久</b>です。手札の電池を1枚タップして見てみよう（見たら「閉じる」→「次へ」）。`,
          },
          {
            text: `まず <b>⚡まとめて出す</b> を押して、電池を全部出し、エネルギーを集めよう。電池1枚で+1J です。`,
            done: () => t.played.includes(`N01`) || t.bought.length > 0,
          },
          {
            text: `カードを買う棚には3つのタブがあります。<br><b>研究市場</b>：この対戦の分野のカードが5枚並ぶ（粒子・装置・実験・エネルギー源が、いつも1枚ずつはある）。買われると山から補充され、顔ぶれが変わる。<br><b>常設の山</b>：ノート・論文・共同研究など、いつでも買えるカード。研究市場にないカードは<b>闇市</b>で、割高な値段でいつでも買えます。<br><b>テーマ</b>：この対戦の<b>研究テーマ</b>（あとで説明）。`,
            low: !0,
          },
          {
            text: `<b>常設の山</b>のタブを開いて、<b>共同研究</b>（2J）を買ってみよう。使うとカードを1枚引き、そのターンの研究が1J安くなる。`,
            done: () => t.bought.length > 0,
            low: !0,
          },
          {
            text: `買ったカードは<b>捨て札</b>に入ります。使ったカードも、ターンの終わりに捨て札へ。山札が足りなくなると、捨て札を混ぜて山札の下に入れます。<b>カードは何度も回ってくる</b>ので、良いカードを買うほどデッキが強くなります（デッキ構築）。`,
          },
          {
            text: `<b>✓ターン終了</b> を押して、ターンを終えよう。ターンの終わりに、手札は全部捨て札へ行き、新しく5枚引きます。相手（コンピューター）のターンが終わると、またあなたのターンです。`,
            done: () => t.turns >= 2 && e.cur.idx === this.me,
          },
          {
            text: `手札の<b>弾丸</b>を実験台に出そう（タップして「出す」、または実験台へドラッグ）。<b>粒子と装置</b>は、出すと実験台に残り、毎回はたらきます（実験台は5枚まで）。`,
            done: () => t.field.some((e) => e.card === `M06`) || t.dp > 0,
          },
          {
            text: `弾丸の力は3。<b>力3以上の粒子</b>が実験台にあると、<b>ターンの終わりに自動で「計測」</b>されて、1体につき+1点。📏の印がついたカードが点になります。これが点の基本の取り方です。<b>✓ターン終了</b>を押してみよう。`,
            done: () => t.dp > 0,
          },
          {
            text: `相手の実験台にボールが置かれました。あなたの<b>弾丸をタップ →「攻撃」→ 相手のボール</b>を選んで攻撃しよう。力の分だけダメージを与え、耐久が0になると<b>破壊</b>（+1点）。攻撃は1体につき1ターンに1回です。`,
            enter: () => {
              (n.field.some((e) => e.card === `M05`) ||
                n.field.push({
                  uid: e.s.uidNext++,
                  card: `M05`,
                  owner: n.idx,
                  dmg: 0,
                  accel: 0,
                  temp: 0,
                  debuff: 0,
                  born: e.s.round - 1,
                  zeno: !1,
                }),
                t.field.some((e) => e.card === `M06`) ||
                  t.field.push({
                    uid: e.s.uidNext++,
                    card: `M06`,
                    owner: t.idx,
                    dmg: 0,
                    accel: 0,
                    temp: 0,
                    debuff: 0,
                    born: e.s.round - 1,
                    zeno: !1,
                  }));
              for (let n of t.field)
                n.card === `M06` &&
                  ((n.born = e.s.round - 1), (e.t.acted = e.t.acted.filter((e) => e !== n.uid)));
            },
            done: () => e.s.log.some((e) => e.player === this.me && e.kind === `attack`),
            hand: !0,
          },
          {
            text: `<b>【速攻】</b>や<b>【加速】</b>のように<b>【 】</b>で書かれた言葉は、カードの特別な力です。カードをタップすると「このカードの読み方」に意味が出ます。例：【速攻】＝出したそのターンに攻撃できる、【毎ターン】＝自分のターンのはじめに毎回はたらく。`,
          },
          {
            text: `<b>🧪研究</b>：2Jで、手札・実験台・捨て札から<b>同じ分野・同じ種類の2枚</b>（粒子＋粒子、装置＋装置、実験＋実験、エネルギー源＋エネルギー源）を組み合わせて新しいカードを作ります（1ターンに1回。共通の山のカードは使えません）。ふつうは銀の枠の<b>◆発見</b>（2枚の効果を両方もつカード）が生まれ、その対戦で初めての組み合わせなら<b>+1点</b>。研究テーマの組み合わせなら、発見に<b>★特別な効果</b>が加わったキラキラの<b>★大発見</b>（+2点）になります。`,
          },
          {
            text: `この練習の<b>研究テーマ</b>は「ばね ＋ 振り子」（どちらもエネルギー源）。手札にばねと振り子を配りました。下の<b>🧪研究</b>を押して、<b>ばね</b>と<b>振り子</b>を選び、研究してみよう。`,
            enter: () => {
              e.s.themes = [
                { d: `D01`, a: `M01`, b: `M02`, by: null },
                ...(e.s.themes ?? []).filter((e) => e.d !== `D01`).slice(0, 1),
              ];
              {
                let e = t.hand.filter((e) => e !== `M01` && e !== `M02`);
                t.hand = [`M01`, `M02`, ...e].slice(0, Math.max(2, t.hand.length));
              }
              ((t.J = Math.max(t.J, e.s.params.researchCost)), (e.t.researched = !1));
            },
            done: () => t.researchCount > 0,
            low: !0,
          },
          {
            text: `大発見「単振動」が生まれました（+${e.s.params.discoveryDp}点）！ <b>研究テーマ</b>は、対戦のはじめに材料つきで発表される大発見。ふつうの対戦では、<b>点になる大発見はこのテーマだけ</b>で、<b>だれでも1回ずつ</b>作れます。テーマの研究は<b>1J</b>（ふつうの研究は2J）。材料は研究市場に出たときに買えるほか、<b>4周目から「テーマ」タブの棚</b>にも並びます。`,
          },
          {
            text: `テーマでない組み合わせでも、<b>◆発見</b>（銀の枠）が生まれます。発見は材料2枚の効果を両方もつので、2枚を別々にもつより強いカードです。<b>★大発見</b>は${FIELD_COUNT}分野×${DISCOVERIES_PER_FIELD}種＝${DISCOVERY_TOTAL}種類。研究テーマに出た大発見を作ると<b>図鑑</b>にのり、作り方もわかります。`,
          },
          {
            text: `ほかのカードの種類：<b>法則</b>（§）ははじめから場にあり、全員に効くルール。3周ごとに時代が変わって、次の法則に入れかわる。<b>論文</b>は買ったときに点が入る（1人1枚まで）。<b>いらないカード</b>（摩擦損失・ジュール熱など）は使えないカードで、2Jで「削る」とデッキから外せます。熱の分野の<b>エントロピー</b>だけは削れず、相手に押し付けるのが作戦になります。`,
          },
          {
            text: `分野は${FIELD_COUNT_WORD}（${FIELDS.map((e) => e.name).join(`／`)}）。対戦の前に<b>分野を1つ</b>選びます（おまかせも選べる）。分野ごとにテーマと<b>特別ルール</b>がちがい、はじめて選んだ分野では<b>その分野のチュートリアル</b>が始まります。くわしくは右上の<b>📘遊び方</b>の「${FIELD_COUNT_WORD}の分野」で。`,
          },
          {
            text: `点の取り方は4つ：<b>計測</b>（力3以上の粒子）、相手のカードを<b>壊す</b>、<b>研究</b>（◆発見+1、研究テーマの★大発見+2）、<b>論文</b>。分野やカードによっては、ほかにも点が入ります。あとは自由に遊んでみよう！ 困ったら右上の<b>📘</b>で遊び方、📜で対戦の記録、★の輪で自分の状況、⚡効果で今はたらいている効果が見られます。`,
            final: !0,
          },
        ];
  }
  tutHTML() {
    if (!this.tut || !this.game) return ``;
    let e = this.tutSteps(),
      t = e[this.tut.step];
    for (; t && t.done && t.done() && this.tut.step < e.length - 1;)
      ((this.tut.step += 1), (t = e[this.tut.step]));
    if (
      (t?.enter &&
        this.tut.entered !== this.tut.step &&
        this.game &&
        this.game.cur.idx === this.me &&
        ((this.tut.entered = this.tut.step), t.enter(), queueMicrotask(() => this.render())),
      !t || (this.pending && (this.pending.kind === `target` || this.pending.kind === `hand`)))
    )
      return ``;
    let n = t.final
      ? `<button class="btn" data-a="tutend">はじめる！</button>`
      : t.done
        ? ``
        : `<button class="btn" data-a="tutnext">次へ</button>`;
    return `<div class="coach${t.low ? ` low` : ``}${t.hand ? ` overhand` : ``}"><div class="cstep">${this.tut.field ? `${escapeHTML(FIELD_NAMES[this.tut.field] ?? ``)}のチュートリアル` : `遊び方`} ${this.tut.step + 1}/${e.length}</div><div class="ctext">${t.text}</div>${n}</div>`;
  }
  onGameEvent(e) {
    e.kind === `dp` && !this.autoAll && bigPoints(e.text) && showJackpot(bigPoints(e.text), this.game?.s.players[e.player]?.name ?? ``);
    if (e.kind === `discovery`) {
      playSound(`discovery`);
      let t = this.game,
        n = t?.p(e.player).discovered.at(-1);
      t && n && e.player !== this.me && !this.autoAll
        ? this.spotlight(n, t.p(e.player).name)
        : e.player !== this.me && this.toast(`★ 大発見！<br>${escapeHTML(e.text.replace(/^研究：/, ``))}`, !0);
    } else
      e.kind === `newtheme`
        ? ((this.shelfNew = !0),
          this.bigFx({
            type: `newtheme`,
            text: e.text,
            src: this.game?.s.themes?.at(-1)?.d ?? null,
            who: e.player,
          }))
        : e.kind === `shelf`
          ? ((this.shelfNew = !0), this.bigFx({ type: `shelf`, text: e.text, src: null, who: e.player }))
          : e.kind === `law`
            ? this.bigFx({ type: `law`, text: e.text, src: this.game?.s.law ?? null, who: e.player })
            : e.kind === `coin`
              ? this.bigFx({ type: `coin`, text: e.text, src: this.game?.curSrc ?? null, who: e.player })
              : e.kind === `fire` || e.kind === `miss` || e.kind === `cancel`
                ? this.bigFx({ type: e.kind, text: e.text, src: this.game?.curSrc ?? null, who: e.player })
                : e.kind === `induce`
                  ? this.bigFx({ type: `fire`, text: e.text, src: this.game?.curSrc ?? null, who: e.player })
                  : e.kind && [`play`, `buy`, `attack`, `destroy`, `dp`, `res`, `research`].includes(e.kind)
                    ? playSound(e.kind === `dp` && bigPoints(e.text) ? `jackpot` : e.kind, soundFieldOf(e.text))
                    : e.kind === `charge` || e.kind === `chain` || e.kind === `phase`
                      ? playSound(`power`)
                      : /コイン/.test(e.text) && playSound(`coin`);
  }
  recordTurnFrame(e) {
    if (this.rp || this.spectate || this.tut || this.autoAll || e.s.finished) return;
    this.rpGame !== e && ((this.rpGame = e), (this.rpFrames = []), (this.rpKey = ``));
    let t = `${e.s.round}:${e.s.curPos}`;
    if (t !== this.rpKey) {
      this.rpKey = t;
      try {
        this.rpFrames.push(takeSnapshot(e, !0));
      } catch {}
    }
  }
  trackWin(e) {
    if (this.rp) return estimateWinChances(e);
    if (
      (this.recordTurnFrame(e),
      (e.onTurnStart ||= (e) => {
        this.game === e && this.recordTurnFrame(e);
      }),
      !this.spectate && !this.tut && !e.s.finished)
    ) {
      this.recGame !== e && ((this.recGame = e), (this.recSnaps = []), (this.recKey = ``));
      let t = `${e.s.round}:${e.s.curPos}`;
      if (t !== this.recKey) {
        this.recKey = t;
        try {
          this.recSnaps.push(turnFeatures(e));
        } catch {}
      }
    }
    this.wpGame !== e && ((this.wpGame = e), (this.wpHist = []), (this.wpKey = ``));
    let t = `${e.s.round}:${e.s.curPos}`,
      n = estimateWinChances(e);
    return (
      n &&
        t !== this.wpKey &&
        ((this.wpKey = t),
        this.wpHist.push({
          label: `${e.s.round + 1}周目・${e.cur.name.replace(/（Lv\.\d+）$/, ``)}の番`,
          p: n,
          logIdx: e.s.log.length,
          round: e.s.round,
          cur: e.cur.idx,
          dp: e.s.players.map((e) => e.dp),
        })),
      n
    );
  }
  winBandHTML(e, t) {
    let n = this.trackWin(e);
    if (!n) return ``;
    let r = (t) =>
        escapeHTML((t === this.me && !this.spectate ? `あなた` : e.p(t).name).replace(/（Lv\.\d+）$/, ``).slice(0, 8)),
      i = (e) => Math.round(e * 100),
      a = n
        .map(
          (e, n) =>
            `<i style="width:${(e * 100).toFixed(1)}%;background:${t[n % 4]}" title="${r(n)} ${i(e)}%"></i>`,
        )
        .join(``);
    return `<div class="wpband" data-a="wpinfo" title="AIの見こみ：この盤面から最後に勝つ確率"><div class="wpl">🔮 勝率${n.map((e, n) => `<span><em style="background:${t[n % 4]}"></em>${r(n)} <b>${i(e)}%</b></span>`).join(``)}</div><div class="wpbar">${a}</div></div>`;
  }
  winChartHTML(e) {
    let t = this.wpGame === e ? this.wpHist : [];
    if (t.length < 2) return ``;
    let n = [`#2f6fd0`, `#d1452f`, `#1f9a63`, `#8a4fd0`],
      r = (e) => 34 + (234 * e) / (t.length - 1),
      i = (e) => 10 + 138 * (1 - e),
      a = (t) =>
        escapeHTML((t === this.me && !this.spectate ? `あなた` : e.p(t).name).replace(/（Lv\.\d+）$/, ``).slice(0, 8)),
      o = t[0].p.length,
      s = [0, 0.5, 1]
        .map(
          (e) =>
            `<line x1="34" x2="268" y1="${i(e)}" y2="${i(e)}" class="wpg${e === 0.5 ? ` mid` : ``}"/><text x="30" y="${i(e) + 4}" class="wpax" text-anchor="end">${e * 100}%</text>`,
        )
        .join(``),
      c = Array.from({ length: o }, (e, o) => {
        let s = t.map((e, t) => `${r(t).toFixed(1)},${i(e.p[o]).toFixed(1)}`).join(` `),
          c = t[t.length - 1].p[o];
        return `<polyline points="${s}" fill="none" stroke="${n[o % 4]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        <text x="274" y="${i(c) + 4}" class="wplab">${a(o)}</text>`;
      }).join(``),
      l = t
        .map(
          (e, n) =>
            `<rect x="${(r(n) - 234 / (t.length - 1) / 2).toFixed(1)}" y="10" width="${(234 / (t.length - 1)).toFixed(1)}" height="138" class="wphit"><title>${escapeHTML(e.label)}&#10;${e.p.map((e, t) => `${a(t)} ${Math.round(e * 100)}%`).join(`&#10;`)}</title></rect>`,
        )
        .join(``);
    return `<div class="box"><h2>🔮 勝率の動き</h2><div class="wplegend">${Array.from({ length: o }, (e, t) => `<span><em style="background:${n[t % 4]}"></em>${a(t)}</span>`).join(``)}</div>
      <svg class="wpchart" viewBox="0 0 360 170" role="img" aria-label="ターンごとの勝率の動き">${s}${c}${l}
        <text x="34" y="164" class="wpax">はじめ</text><text x="268" y="164" class="wpax" text-anchor="end">終わり</text></svg>
      <p class="small">AIが盤面から見こんだ「最後に勝つ確率」です。グラフにさわる（マウスをのせる）と、その時点の数字が出ます。</p></div>`;
  }
  sendRecord(e, t) {
    try {
      if (this.tut || this.spectate || this.autoAll) return;
      let n = [this.me];
      if (t === `online`) {
        let t = this.online;
        if (!t || t.myIdx !== 0) return;
        n = e.s.players.map((e) => e.idx).filter((e) => e < t.room.players.length);
      }
      let r = this.recGame === e ? this.recSnaps : [],
        i = buildGameRecord(e, {
          mode: t,
          humans: n,
          user: w()?.name ?? this.st.nickname,
          snaps: r,
          build: `2026-12-26 12:44`,
        }),
        a = e.s.fields?.length === 1 ? e.s.fields[0] : null,
        o = e.s.players.filter((e) => !n.includes(e.idx)),
        s = (e) => Number(/（Lv\.(\d+)）$/.exec(e)?.[1] ?? 0);
      ((i.vsStrongest =
        !!a &&
        o.length > 0 &&
        o.every((e) => s(e.name) >= levelCount(a)) &&
        e.s.winner !== null &&
        n.includes(e.s.winner)),
        this.rematch && t === `cpu` && (i.rematch = this.rematch.n));
      let c = this.lastRp?.g === e ? this.lastRp : null;
      if (c && typeof CompressionStream < `u`) {
        (async () => {
          try {
            let e = await new Response(
                new Blob([JSON.stringify(c.data)]).stream().pipeThrough(new CompressionStream(`gzip`)),
              ).arrayBuffer(),
              t = ``,
              n = new Uint8Array(e);
            for (let e = 0; e < n.length; e += 32768) t += String.fromCharCode(...n.subarray(e, e + 32768));
            i.replay = btoa(t);
          } catch {}
          queueGameRecord(i);
        })();
        return;
      }
      queueGameRecord(i);
    } catch {}
  }
  markOver() {
    let e = this.online;
    if (!e || (e.series && !e.series.done)) return;
    let t = this.game,
      n = e.room.players.findIndex((e, n) => !t?.s.players[n]?.surrendered);
    e.myIdx === (n < 0 ? 0 : n) && e.send({ t: `over` }).catch(() => {});
  }
  checkOtherRooms() {
    !navigator.onLine ||
      !w() ||
      Date.now() - this.otherAt < 3e4 ||
      ((this.otherAt = Date.now()),
      fetchMyRooms().then((e) => {
        let t = this.online?.code,
          n = e.filter((e) => e.code !== t && (/\|ver=([^|]+)/.exec(e.seed)?.[1] ?? ``) === RULES_VERSION && LB.labOfSeed(e.seed) === LB.LAB),
          r = n.map((e) => e.code).join() !== this.otherRooms.map((e) => e.code).join();
        this.otherRooms = n;
        let i = n.find((e) => !this.otherAsked.has(e.code) && e.code !== lastRoomCode());
        if (i && this.screen === `home` && !this.modalOpen()) {
          this.otherAsked.add(i.code);
          let e =
            i.players
              .filter((e) => e.uid !== w()?.uid)
              .map((e) => escapeHTML(e.name))
              .join(`・`) || `相手`;
          this
            .openModal(`<div class="sheet"><h2>🌐 対戦中の試合があります</h2><p>${e}との<b>${LB.THIS_LAB.icon} ${escapeHTML(LB.THIS_LAB.name)}</b>${FIELD_NAMES[/\|field=([^|]+)/.exec(i.seed)?.[1]] ? `（${escapeHTML(FIELD_NAMES[/\|field=([^|]+)/.exec(i.seed)[1]])}）` : ``}のオンライン対戦（合言葉 ${escapeHTML(i.code)}）が、別の端末で続いています。この端末で入り直しますか？</p>
          <p class="small">入り直しても、前の端末からも続けて操作できます。</p>
          <div class="acts"><button class="btn" data-a="rejoinx" data-v="${escapeHTML(i.code)}">入り直す</button><button class="btn sub" data-a="close">あとで</button></div></div>`);
        } else r && this.screen === `home` && this.render();
      }));
  }
  storeReplay(e, t) {
    if (!(
      this.rpGame !== e ||
      this.rpFrames.length < 2 ||
      this.tut ||
      this.spectate ||
      this.autoAll
    ))
      try {
        this.rpFrames.push(takeSnapshot(e, !1));
        let n =
            t === `online` && this.online
              ? e.s.players.map((e) => e.idx).filter((e) => e < this.online.room.players.length)
              : [this.me],
          r = new Date(),
          i = new Date(r.getTime() - r.getTimezoneOffset() * 6e4).toISOString().slice(0, 19),
          a = {
            id: `${i}-${Math.random().toString(36).slice(2, 7)}`,
            date: i,
            mode: t,
            fields: e.s.fields ?? [],
            names: e.s.players.map((e) => e.name),
            dp: e.s.players.map((e) => e.dp),
            winner: e.s.winner,
            me: this.me,
            humans: n,
            rounds: e.s.round,
            fav: !1,
          },
          o = { frames: this.rpFrames, log: e.s.log };
        ((this.rpFrames = []),
          (this.rpGame = null),
          (this.lastRpId = a.id),
          (this.lastRp = { g: e, data: o, humans: n, notes: null }),
          saveReplay(a, o).catch(() => {
            this.lastRpId = null;
          }));
      } catch {}
  }
  async openReplays() {
    ((this.rpList = await listReplays()), (this.screen = `replays`), this.render(), window.scrollTo(0, 0));
  }
  replaysHTML() {
    return `<div class="page rppage"><h1>📼 対戦の記録（リプレイ）</h1>
      <p class="small">CPU戦とオンライン対戦を、あとから1手ずつ見返せます。新しい順に20試合と、☆を押した試合（お気に入り）が残ります。ログインしていれば、同じアカウントのスマホ・iPad・PCであわせて見られます。🔗で友だちに共有できます。</p>
      <div class="box rplist">${
        this.rpList
          .map((e) => {
            let t = (t) => escapeHTML((t === e.me ? `あなた` : e.names[t]).replace(/（Lv\.\d+）$/, ``)),
              n = e.names.map((n, r) => `${t(r)} ${e.dp[r]}点`).join(`　`);
            return `<div class="rprow${e.winner === e.me ? ` win` : ``}"><div class="rpinfo"><b>${escapeHTML(replayTitle(e))}</b><small>${n}・${e.rounds}周</small></div>
        <button class="btn sub rpfav${e.fav ? ` on` : ``}" data-a="rpfav" data-v="${e.id}" title="${e.fav ? `お気に入りから外す` : `お気に入りにして、ずっと残す`}">${e.fav ? `⭐` : `☆`}</button>
        ${e.cloud ? `` : `<button class="btn sub" data-a="rpshare" data-v="${e.id}" title="コードで友だちに見せる">🔗</button>`}
        <button class="btn" data-a="rpopen" data-v="${e.id}">▶ 見る</button>
        <button class="btn sub" data-a="rpdel" data-v="${e.id}" title="この記録を消す">🗑</button></div>`;
          })
          .join(``) || `<p class="small">まだ記録がありません。対戦が終わると、ここに残ります。</p>`
      }</div>
      <div class="box"><b>共有されたリプレイを見る</b><div class="row"><input id="rpcodein" maxlength="6" placeholder="6文字のコード" autocapitalize="characters"><button class="btn" data-a="rpcode">見る</button></div></div>
      <button class="btn" data-a="goto" data-v="home">もどる</button></div>`;
  }
  async openReplay(e) {
    let t = await loadReplay(e);
    !t || t.data.frames.length < 2
      ? this.toast(`この記録は開けませんでした`)
      : ((this.rpShared = !1), this.playReplay(t.meta, t.data));
  }
  async openShared(e) {
    this.toast(`共有されたリプレイを読みこんでいます…`);
    let t = null;
    try {
      t = await openSharedReplay(e);
    } catch {
      t = null;
    }
    if (t && t.data.frames.length >= 2 && !replayInLab(t.meta)) {
      // 共有されたリプレイは、その分野のラボで開く（lab-split2【7】）
      (LB.setLabIntent({ replay: e }), LB.switchLab(LB.OTHER_LAB));
      return;
    }
    !t || t.data.frames.length < 2
      ? this.toast(`そのコードのリプレイは見つかりませんでした（30日で消えます）`)
      : ((this.rpShared = !0), this.playReplay(t.meta, t.data));
  }
  async doShare(e) {
    this.toast(`共有の準備をしています…`);
    let t = null;
    try {
      t = await shareReplay(e);
    } catch {
      t = null;
    }
    if (!t) {
      this.toast(`共有できませんでした。通信を確かめてください`);
      return;
    }
    let n = `${location.origin}${location.pathname}#r=${t}`;
    this.openModal(`<div class="sheet"><h2>🔗 リプレイを共有</h2>
      <p>このコードかリンクを送ると、受け取った人はログインなしで同じ試合を見返せます（30日で消えます）。</p>
      <p class="rpcode">${t}</p>
      <p class="small rpurl">${escapeHTML(n)}</p>
      <div class="row"><button class="btn" data-a="rpcopy" data-v="${escapeHTML(n)}">リンクをコピー</button><button class="btn sub" data-a="close">とじる</button></div></div>`);
  }
  playReplay(e, t) {
    (this.closeModal(), (this.hlWait = null), (this.fxQ = []));
    let n = t.frames.map((e, t) => (e.t ? t : -1)).filter((e) => e >= 0),
      r = [];
    for (let e of n) {
      let n = restoreSnapshot(t.frames, t.log, e),
        i = estimateWinChances(n);
      i &&
        r.push({
          label: ``,
          p: i,
          logIdx: t.frames[e].n,
          round: n.s.round,
          cur: n.cur.idx,
          dp: n.s.players.map((e) => e.dp),
        });
    }
    let i = restoreSnapshot(t.frames, t.log, t.frames.length - 1),
      a = highlightScenes(i, r)
        .map((e) => ({ title: e.title, frame: t.frames.findIndex((t) => t.t && t.n === e.logIdx) }))
        .filter((e) => e.frame >= 0),
      o =
        r.length >= 2 && i.s.winner !== null
          ? { g: i, hist: r, data: t, humans: e.humans, me: e.me, you: !this.rpShared, notes: null }
          : null;
    ((this.rp = { meta: e, data: t, i: 0, timer: null, notes: new Map(), jumps: a, hl: o }),
      (this.spectate = !0),
      (this.me = e.me),
      this.oppClosed.clear(),
      (this.online = null),
      (this.screen = `battle`),
      this.showFrame(0),
      (async () => {
        let r = this.rp;
        for (let i of n) {
          if (this.rp !== r) return;
          let n = restoreSnapshot(t.frames, t.log, i);
          if (!e.humans.includes(n.cur.idx)) continue;
          await new Promise((e) => setTimeout(e, 30));
          let a = null;
          try {
            a = await reviewTurn(t.frames, t.log, i);
          } catch {
            a = null;
          }
          if (this.rp !== r) return;
          (r.notes.set(i, a), this.screen === `battle` && !this.modal && this.render());
        }
      })());
  }
  showFrame(e) {
    let t = this.rp;
    if (!t) return;
    let n = t.data.frames;
    t.i = Math.max(0, Math.min(n.length - 1, e));
    let r = n[t.i];
    this.game = restoreSnapshot(n, t.data.log, t.i);
    let i = this.game,
      a = t.data.log[r.n - 1],
      o = (e) => i.p(e).name;
    ((this.banner =
      r.t && !i.s.finished
        ? { text: `${i.s.round + 1}周目・${o(i.cur.idx)}の番`, cards: [], step: !1 }
        : t.i === n.length - 1
          ? { text: `対戦終了：${i.s.winner === null ? `` : `${o(i.s.winner)}の勝ち`}`, cards: [], step: !1 }
          : a
            ? { text: `${o(a.player)}：${a.text}`, cards: r.c ?? [], step: !1 }
            : null),
      this.render());
  }
  clearReplayView() {
    this.rp &&
      (this.rpStop(), (this.rp = null), (this.banner = null), (this.spectate = !1), (this.rpShared = !1));
  }
  rpStop() {
    this.rp?.timer && (clearInterval(this.rp.timer), (this.rp.timer = null));
  }
  exitReplay() {
    (this.rpStop(),
      (this.rp = null),
      (this.spectate = !1),
      (this.banner = null),
      (this.game = null),
      this.rpShared
        ? ((this.rpShared = !1), (this.screen = `home`), this.render(), window.scrollTo(0, 0))
        : this.openReplays());
  }
  replayBarHTML() {
    let e = this.rp,
      t = e.data.frames,
      n = e.i;
    for (; n > 0 && !t[n].t;) n--;
    let r = e.notes.get(n),
      i = this.game,
      a = restoreSnapshot(t, e.data.log, n).cur.idx,
      o = ``;
    if (e.meta.humans.includes(a) && t[n].t) {
      if (r === void 0) o = `<div class="rpnote wait">🔎 この番を見立てています…</div>`;
      else if (r) {
        let e = reviewComment(r);
        o = `<div class="rpnote ${e.cls}"><b>${escapeHTML(e.head)}</b><div>${escapeHTML(e.body).replace(/\n/g, `<br>`)}</div></div>`;
      }
    }
    let s = [
        ...new Set(
          t
            .map((e, t) => (e.t ? t : -1))
            .filter((e) => e >= 0)
            .map((e) => JSON.parse(t[e].s).round),
        ),
      ],
      c = (e) => t.findIndex((t) => t.t && JSON.parse(t.s).round === e),
      l = [...e.notes.entries()]
        .filter(([, e]) => e && e.best - e.actual >= 0.05)
        .map(([e, t]) => ({
          title: `⚠ 惜しい手（${t.round + 1}周目・${i.p(t.actor).name.replace(/（Lv\.\d+）$/, ``)}）`,
          frame: e,
        })),
      u = [
        `<option value="">場面へ飛ぶ…</option>`,
        `<optgroup label="見どころ">${e.jumps.map((e) => `<option value="${e.frame}">${escapeHTML(e.title)}</option>`).join(``)}</optgroup>`,
        l.length
          ? `<optgroup label="惜しい手">${l.map((e) => `<option value="${e.frame}">${escapeHTML(e.title)}</option>`).join(``)}</optgroup>`
          : ``,
        `<optgroup label="周">${s.map((e) => `<option value="${c(e)}">${e + 1}周目</option>`).join(``)}</optgroup>`,
      ].join(``);
    return `<div class="actions rpbar">${o}
      <div class="rpctl"><button class="btn sub" data-a="rpprev"${e.i === 0 ? ` disabled` : ``} title="前の手">◀</button>
        <button class="btn" data-a="rpplay">${e.timer ? `⏸ 止める` : `▶ 自動`}</button>
        <button class="btn sub" data-a="rpnext"${e.i >= t.length - 1 ? ` disabled` : ``} title="次の手">▶</button>
        <span class="rppos">${e.i + 1} / ${t.length}</span>
        <select id="rpjump">${u}</select>
        ${e.hl ? `<button class="btn gold" data-a="rphl">🎬 ハイライト</button>` : ``}
        <button class="btn sub" data-a="rpexit">終わる</button></div></div>`;
  }
  resultHl() {
    let e = this.game;
    if (!e || this.wpGame !== e || this.wpHist.length < 2 || e.s.winner === null) return null;
    if (this.hlSrc?.g === e) return this.hlSrc;
    let t = this.lastRp?.g === e ? this.lastRp : null;
    return {
      g: e,
      hist: this.wpHist,
      data: t?.data ?? null,
      humans: t?.humans ?? [],
      me: this.me,
      you: !this.spectate,
      notes: null,
    };
  }
  showHighlights(e = 0, t = this.hlSrc) {
    if (!t) return;
    this.hlSrc = t;
    let { g: n, hist: r } = t;
    if (t.data && t.humans.length && !t.notes) {
      t.notes = new Map();
      let i = t.data;
      (this.openModal(
        `<div class="sheet"><h2>🎬 ハイライト</h2><p>場面ごとに、いちばん強いCPUならどうしたかを計算しています…</p></div>`,
      ),
        (this.hlWait = t),
        (async () => {
          for (let e of highlightScenes(n, r)) {
            let n = i.frames.findIndex((t) => t.t && t.n === e.logIdx);
            if (n < 0) continue;
            let r = restoreSnapshot(i.frames, i.log, n).cur.idx;
            if (t.humans.includes(r))
              try {
                let r = await reviewTurn(i.frames, i.log, n);
                r && t.notes.set(e.logIdx, reviewComment(r));
              } catch {}
          }
          this.hlSrc === t &&
            this.hlWait === t &&
            this.modalOpen() &&
            ((this.hlWait = null), this.showHighlights(e, t));
        })());
      return;
    }
    let i = gameSummaryText(
      n,
      r,
      (e) => (e === t.me && t.you ? `あなた` : n.p(e).name.replace(/（Lv\.\d+）$/, ``)),
      t.notes ?? new Map(),
    );
    if (!i.length) return;
    let a = Math.max(0, Math.min(e, i.length - 1));
    this.openModal(highlightHTML(i, a), {
      hlprev: () => this.showHighlights(a - 1, t),
      hlnext: () => this.showHighlights(a + 1, t),
      hlclose: () => {
        (this.closeModal(), this.rp && this.render());
      },
    });
  }
  async startSpectate() {
    ((this.specOpen = !1),
      this.closeModal(),
      (this.series = null),
      (this.tut = null),
      (this.newAch = []),
      this.clearReplayView());
    let e =
        this.setup.field === `random` || !this.setup.field
          ? CARD_FIELD_IDS[Math.floor(Math.random() * CARD_FIELD_IDS.length)]
          : this.setup.field,
      t = levelCount(e),
      n = this.specTier.map((e) => Math.max(1, Math.min(t, e))),
      r = this.pickResearchers(2, e);
    (this.ais.clear(), this.cpuFace.clear());
    let i = [],
      a = [];
    (n.forEach((t, n) => {
      let o = r[n],
        s = createCpu(t, o.style, e);
      (s.setPlan(o.id, o.style),
        this.ais.set(n, s),
        this.cpuFace.set(n, o.id),
        a.push(s),
        i.push(`${o.name}${`AB`[n]}（Lv.${t}）`));
    }),
      (this.spectate = !0),
      (this.game = Game.create(i, `spec-${Date.now()}-${Math.random()}`, a, { ...fieldParams(e), fieldsFixed: [e] })),
      (this.game.onEvent = (e) => this.onGameEvent(e)),
      (this.game.stepHook = (e, t) => this.showStep(e, t)),
      (this.game.onLiq = (e, t) => this.liqFound(e, t)),
      (this.game.onFx = (e) => this.queueFx(e)),
      (this.me = 0),
      this.oppClosed.clear(),
      this.seenUids.clear(),
      (this.undoSnap = null),
      (this.fxFeed = []),
      (this.screen = `battle`),
      this.render(),
      await this.announceThemes(),
      await this.game.begin(),
      await this.loop());
  }
  // 分野のボタン。化学の分野が選べるときは「物理」「化学」のタブに分ける（おまかせは、どちらのタブにも出す）
  fieldPickHTML(e, t) {
    let n = ([t, n]) =>
      `<button class="${e === t ? `on` : ``}" data-a="field" data-v="${t}" style="--fc:var(--f-${t})">${n}</button>`;
    // 2つのラボに分けてからは、分野は今のラボの物だけなので、「物理」「化学」のタブは出さない（lab-split2）
    if (!CHEM_ON || !0) return `<div class="fieldpick">${t.filter(([e]) => e === `random` || LB.inLab(e)).map(n).join(``)}</div>`;
    let r = (e) => CHEM_FIELD_IDS.includes(e),
      i = this.fieldTab ?? (r(e) ? `chem` : `phys`);
    return (
      `<div class="fieldtabs">${[[`phys`, `⚛ 物理`], [`chem`, `⚗ 化学`]].map(([e, t]) => `<button class="${i === e ? `on` : ``}" data-a="fieldtab" data-v="${e}">${t}</button>`).join(``)}</div>` +
      `<div class="fieldpick">${t.filter(([e]) => e === `random` || r(e) === (i === `chem`)).map(n).join(``)}</div>`
    );
  }
  spectateSheetHTML() {
    let e = this.setup,
      t = ((e) => levelCount(e === `random` ? null : e))(e.field),
      n = (e) => {
        let n = Math.min(t, this.specTier[e]);
        return `<div class="tier"><input type="range" id="spectier${e}" min="1" max="${t}" step="1" value="${n}"><b id="spectier${e}-v">Lv.${n} ${levelTitles(t, e.field)[n - 1]}</b></div>`;
      };
    return `<div class="sheet practicesheet"><h2>👀 CPU同士の観戦</h2>
      <p class="small">コンピューターどうしの対戦を見ます。「次へ」を押すたびに、コンピューターが1つずつ行動します。両方の手札も見えます。</p>
      <div class="small">対戦の分野</div>${this.fieldPickHTML(e.field, FIELD_CHOICES)}
      <div class="small">1人目のコンピューターの強さ</div>${n(0)}
      <div class="small">2人目のコンピューターの強さ</div>${n(1)}
      <div class="acts"><button class="btn sub" data-a="specclose">やめる</button><button class="btn gold" data-a="specgo">観戦を始める</button></div></div>`;
  }
  canSurrender() {
    let e = this.game;
    return !e ||
      e.s.finished ||
      this.tut ||
      this.spectate ||
      this.autoAll ||
      this.pending
      ? !1
      : this.online
        ? this.online.myIdx >= 0 && !e.p(this.online.myIdx).surrendered
        : !e.p(this.me).surrendered;
  }
  async doSurrender() {
    let e = this.game;
    if (!e || !this.canSurrender()) return;
    if ((document.querySelectorAll(`.turnbar`).forEach((e) => e.remove()), this.online)) {
      let t = this.online;
      try {
        await t.send({ t: `surrender`, who: t.myIdx });
      } catch (e) {
        this.toast(escapeHTML(e.message));
        return;
      }
      if (e.s.finished) return;
      (playSound(`lose`),
        recordGame(!1, `online`),
        this.storeReplay(e, `online`),
        this.leaveOnline(),
        (this.screen = `result`),
        this.render());
      return;
    }
    this.giveUp = !0;
    let t = e.cur.idx === this.me;
    (await e.surrender(this.me),
      this.rematch || recordGame(!1, `cpu`),
      playSound(`lose`),
      (this.screen = `result`),
      this.render(),
      (e.s.finished || t) && (await this.loop()));
  }
  async loop() {
    let e = this.game;
    for (; !e.s.finished && this.ais.has(e.cur.idx);) {
      if (
        ((this.busy = !0),
        this.giveUp || this.render(),
        await waitMs(this.autoAll || this.giveUp ? 0 : 300),
        await this.ais.get(e.cur.idx).takeTurn(e),
        this.giveUp || this.render(),
        await waitMs(this.autoAll || this.giveUp ? 0 : 300),
        await e.endTurn(),
        this.game !== e)
      )
        return;
      this.spectate || this.saveGame();
    }
    if (((this.busy = !1), e.s.finished && this.spectate)) (playSound(`win`), (this.screen = `result`));
    else if (e.s.finished) {
      let t = this.rematch;
      (t || this.recordSeries(e),
        this.giveUp || (playSound(e.s.winner === this.me ? `win` : `lose`), (this.screen = `result`)),
        clearSavedGame(),
        this.autoAll ||
          (t
            ? e.s.winner === this.me
              ? t.you++
              : t.cpu++
            : e.p(this.me).surrendered || recordGame(e.s.winner === this.me, `cpu`),
          this.storeReplay(e, `cpu`),
          this.sendRecord(e, `cpu`),
          t ||
            (this.afterGame(!1),
            (this.rmSetup =
              this.series || this.tut
                ? null
                : makeRivalPlan(
                    e,
                    this.me,
                    e.s.players.map((e) => (e.idx === this.me ? null : (this.cpuFace.get(e.idx) ?? null))),
                    levelCount,
                  )))));
    } else
      (playSound(`turn`),
        (this.undoSnap = null),
        this.autoAll ||
          this.whenStageFree(() => {
            let e = document.createElement(`div`);
            ((e.className = `turnbar`),
              (e.textContent = `あなたのターン`),
              document.body.appendChild(e),
              setTimeout(() => e.remove(), 1500));
          }));
    this.render();
  }
  async act(e, t = !1) {
    if (this.rp) return;
    let n = this.game;
    if (this.busy || this.pending) return;
    let r = JSON.stringify(n.s);
    this.busy = !0;
    this.actSnap = r;
    try {
      (await e(), (this.undoSnap = t && n.t.buys === 0 && !n.t.researched ? r : null));
    } catch (e) {
      e.message === `__cancel` ? ((n.s = JSON.parse(r)), (this.pending = null), (this.inAuto = null)) : this.toast(escapeHTML(e.message));
    } finally {
      ((this.busy = !1), this.saveGame(), this.render());
    }
  }
  async showStep(e, t) {
    let n = this.game;
    if (n && this.rpGame === n && !this.rp)
      try {
        this.rpFrames.push(takeSnapshot(n, !1, t));
      } catch {}
    if (!n || this.autoAll) return;
    if (this.online) {
      if (this.online.replaying || n.cur.idx === this.me) return;
    } else if (!this.ais.has(n.cur.idx)) return;
    let r = this.spectate ? `step` : this.st.aiSpeed;
    if (r === `fast`) {
      this.render();
      return;
    }
    let i = !this.spectate && t.length === 1 && [`N01`, `N02`].includes(t[0]);
    ((this.banner = { text: `${n.p(e.player).name}：${e.text}`, cards: t, step: r === `step` && !i }),
      this.render(),
      i
        ? await waitMs(400)
        : r === `step`
          ? await new Promise((e) => {
              this.bannerNext = e;
            })
          : await waitMs(CPU_SPEED_MS[r]),
      (this.banner = null),
      this.render());
  }
  showStatus() {
    let e = this.game;
    if (!e) return;
    let t = e.p(this.me),
      n = e.ranked(),
      r = n.findIndex((e) => e.idx === this.me) + 1,
      i = (e) => e.filter((e) => e === `ENT`).length,
      a = e.s.law ? `${escapeHTML(getCard(e.s.law).name)}：${escapeHTML(getCard(e.s.law).text)}` : `なし`,
      o =
        t.field
          .map(
            (t) =>
              `<div>・${escapeHTML(getCard(t.card).name)}　力${getCard(t.card).power === null || getCard(t.card).noStat ? `－` : e.power(t)}／耐久${getCard(t.card).noStat ? `－` : e.hp(t)}${t.dmg ? `（ダメージ${t.dmg}）` : ``}${e.canAct(t) ? `　<b>攻撃・計測できる</b>` : ``}</div>`,
          )
          .join(``) || `（なし）`;
    this.openModal(`<div class="sheet"><h2>あなたの状況</h2>
      <div class="box"><b>点数</b>　${t.dp}点（${e.s.players.length}人中${r}位）　勝つまであと${Math.max(0, e.s.params.target - t.dp)}点
        <div class="small">だれかが${e.s.params.target}点に届いたら、その周の終わりで最も点の多い人の勝ち（同点ならターンの早い人）。</div></div>
      <div class="box"><b>エネルギー</b>　今 ${t.J}J${t.nextJ ? `、次のターンの最初に +${t.nextJ}J` : ``}
        <div class="small">使わずに余ったエネルギーは、ふつうはターンの終わりに消えます。</div></div>
      <div class="box"><b>カード</b>　山札${t.deck.length}枚・手札${t.hand.length}枚・捨て札${t.discard.length}枚（デッキ全体${t.deck.length + t.hand.length + t.discard.length + t.played.length}枚、うちエントロピー${i(t.deck) + i(t.hand) + i(t.discard)}枚）</div>
      <div class="box"><b>このターン</b>　研究：${e.researchAvailable() ? `できる（` + e.normalResearchCost() + `J）` : `済み`}　ターンの終わりの計測：+${e.measurable(t).length}点</div>
      <div class="box"><b>実験台（${t.field.length}/${e.fieldCap()}）</b>${o}</div>
      <div class="box"><b>今の法則</b>　${a}</div>
      <div class="box"><b>順位</b>${n.map((e, t) => `<div>${t + 1}位　${escapeHTML(e.name)}　${e.dp}点</div>`).join(``)}</div>
      <div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`);
  }
  undo() {
    this.undoSnap &&
      this.game &&
      ((this.game.s = JSON.parse(this.undoSnap)),
      (this.undoSnap = null),
      this.toast(`1つ前にもどしました`),
      this.render());
  }
  isMyTurn() {
    return (
      !this.rp &&
      !!this.game &&
      !this.game.s.finished &&
      this.game.cur.idx === this.me &&
      !this.busy &&
      !(this.online && (this.online.processing || this.online.replaying))
    );
  }
  async doOrSend(e, t, n = !1) {
    if (this.online) {
      if (!this.isMyTurn() || this.pending) return;
      ((this.busy = !0), this.render());
      try {
        await this.online.send(e);
      } catch (e) {
        this.toast(escapeHTML(e.message));
      } finally {
        ((this.busy = !1), this.render());
      }
    } else await this.act(t, n);
  }
  clickHand(e) {
    let t = this.game,
      n = t.p(this.me);
    if (this.pending?.kind === `hand`) {
      if (!this.pending.cands.includes(e)) return;
      let t = this.pending.resolve;
      ((this.pending = null), t(e), this.render());
      return;
    }
    let r = n.hand[e];
    if (!r) return;
    let i = getCard(r),
      a =
        this.isMyTurn() &&
        !this.pending &&
        ![`entropy`, `junk`, `paper`].includes(i.type) &&
        !(i.fx.play?.[0]?.[0] === `discard` && n.hand.length <= 1) &&
        !t.usedOnceAlready(n, r) &&
        !t.playBlock(n, r),
      o = t.usedOnceAlready(n, r)
        ? `1試合に1回までのカードです。この試合ではもう使いました。`
        : t.playBlock(n, r)
        ? `今は出せません：${t.playBlock(n, r)}。`
        : i.type === `junk`
          ? `いらないカードは出せません。「削る」（2J）で外せます。`
          : i.type === `entropy`
            ? `エントロピーは出せません（削れません。カードの効果でだけ消せます）。`
            : i.fx.react
              ? `【待ちぶせ】のカードです。自分のターンに使うと、相手の次のターンの間はたらきます。`
              : i.type === `paper`
                ? `論文は点数になったカードです。`
                : ``,
      c = t.t,
      l =
        this.isMyTurn() &&
        !this.pending &&
        !!t.s.params.trashBuy &&
        !c.trashed &&
        n.J >= 2 &&
        getCard(r).type === `junk`,
      u =
        r === `ENT`
          ? `<p class="small">エントロピーは「削る」で外せません（熱の決まり）。冷蔵庫などのカードの効果でだけ消せます。</p>`
          : getCard(r).type === `junk` && t.s.params.trashBuy && this.isMyTurn()
            ? `<p class="small">✂ <b>削る（2J）</b>：このいらないカードをデッキから取り除けます（1ターンに1回）。</p>`
            : ``;
    this.openModal(
      `<div class="sheet">${cardHTML(r)}${i.fx?.ion ? this.inIonFace(i.fx.ion) : ``}${ecIsMetal(r) ? EU.ecPairBoxHTML(r) : ``}${KU.knCardExtra(r)}${SU.sgCardExtra(r)}${this.st.gloss ? cardGlossaryHTML(r) : ``}${a ? this.tempCardPreviewHTML(i) : ``}<p class="small">${o}</p>${u}<div class="acts">${a ? `<button class="btn" data-a="doplay">出す</button>` : ``}${this.isMyTurn() && t.s.params.keepOne && r !== `ENT` && getCard(r).type !== `junk` ? `<button class="btn sub" data-a="dokeep">📌 ${this.keepId === r ? `残すのをやめる` : `次のターンに残す`}</button>` : ``}${l ? `<button class="btn sub" data-a="dotrash">✂ 削る（2J）</button>` : ``}
      <button class="btn sub" data-a="close">閉じる</button></div></div>`,
      {
        doplay: () => {
          (this.closeModal(), this.playCard(e));
        },
        dokeep: () => {
          (this.closeModal(), this.toggleKeep(r));
        },
        dotrash: () => {
          (this.closeModal(),
            this.doOrSend({ t: `trash`, i: e }, async () => {
              t.trashFromHand(e);
            }));
        },
      },
    );
  }
  canResearchNow() {
    let e = this.game;
    if (!e || !this.isMyTurn() || !e.researchAvailable()) return !1;
    let t = e.p(this.me),
      n = t.J + e.chargeToJLeft(t),
      r = e.researchCandidates(t);
    for (let t = 0; t < r.length; t++)
      for (let i = t + 1; i < r.length; i++) {
        let a = getCard(r[t].id),
          o = getCard(r[i].id);
        if (a.type === o.type && a.name !== o.name && e.researchCostFor(a.id, o.id) <= n) return !0;
      }
    return !1;
  }
  showConvert() {
    let e = this.game,
      t = e.p(this.me),
      n = e.chargeToJLeft(t),
      r = e.s.params.elecConvert ?? 2,
      i = [],
      a = {};
    for (let t = 1; t <= n; t++)
      (i.push(`<button class="btn sub" data-a="cv${t}">⚡電荷${r * t} → +${t}J</button>`),
        (a[`cv${t}`] = () => {
          (this.closeModal(),
            this.doOrSend({ t: `conv`, k: t }, async () => {
              e.chargeToJ(t);
            }));
        }));
    this.openModal(
      `<div class="sheet"><h3>⚡ 電荷をJに変える</h3><p class="small">電荷 ${t.charge ?? 0}。<b>1ターンに1回</b>、電荷${r}ごとに+1Jにできます。</p><div class="acts">${i.join(``)}<button class="btn sub" data-a="close">やめる</button></div></div>`,
      a,
    );
  }
  async playCard(e) {
    let t = this.game;
    if (!this.isMyTurn()) return;
    let r = t.p(this.me),
      i = getCard(r.hand[e]);
    if (isUnitCard(i) && r.field.length >= t.fieldCap() && !(t.ecOn?.() && ecIsMetal(i.id) && t.ecPlayOpts(r, i.id, -1).length))
      this.toast(`実験台がいっぱいです。先に実験台のカードを1枚片づけてください（カードをタップ）`);
    else {
      if ((t.isMagnet(i) || (t.fieldRule() === `fluid` && isUnitCard(i) && r.field.length > 0)) && !this.tut) {
        let e = await this.pickPlacement(t, this.me, i.id, !0);
        if (!e) return;
        this.prePlace = e;
      }
      if (i.fx.play?.[0]?.[0] === `discard` && !this.tut) {
        let t = r.hand.map((e, t) => t).filter((t) => t !== e),
          n = await new Promise((e) => {
            ((this.pending = { kind: `hand`, cands: t, purpose: `discard_pre`, resolve: e }), this.render());
          });
        if (n === null) {
          this.render();
          return;
        }
        this.preDiscard = n > e ? n - 1 : n;
      }
      (this.flyFromHand([e]), await this.doOrSend({ t: `play`, i: e }, () => t.play(e), !0));
    }
  }
  async playAllEnergy() {
    let e = this.game;
    if (!this.isMyTurn()) return;
    let t = e
      .p(this.me)
      .hand.map((e, t) => (getCard(e).type === `energy` ? t : -1))
      .filter((e) => e >= 0);
    (this.flyFromHand(t),
      this.online
        ? await this.doOrSend({ t: `playall` }, async () => {})
        : await this.act(async () => {
            for (let t = 0; t < 30; t++) {
              let t = e.p(this.me).hand.findIndex((e) => getCard(e).type === `energy`);
              if (t < 0) break;
              await e.play(t);
            }
          }, !0));
  }
  clickUnit(e) {
    let t = this.game,
      n = t.findUnit(e);
    if (!n) return;
    if (this.pending?.kind === `target`) {
      if (!this.pending.cands.includes(n)) return;
      let e = this.pending.resolve;
      ((this.pending = null), e(n), this.render());
      return;
    }
    let r = n.owner === this.me,
      i = [],
      a = {};
    if (
      (r &&
        this.isMyTurn() &&
        t.canAct(n) &&
        (t.attackTargets(n).length &&
          (i.push(`<button class="btn" data-a="atk">攻撃（力${t.power(n)}）</button>`),
          (a.atk = () => {
            (this.closeModal(), this.chooseAttack(n));
          })),
        t.canMeasure(n) &&
          !t.s.params.autoMeasure &&
          (i.push(`<button class="btn" data-a="mes">計測（+1点）</button>`),
          (a.mes = () => {
            (this.closeModal(), this.doOrSend({ t: `measure`, u: n.uid }, () => t.measure(n.uid)));
          }))),
      r && this.isMyTurn() && !this.pending && t.chargeBoostMax(n) > 0)
    ) {
      let e = t.chargeBoostMax(n);
      for (let r = 1; r <= e; r++)
        (i.push(`<button class="btn sub" data-a="chg${r}">⚡電荷を${r}使って力+${r}</button>`),
          (a[`chg${r}`] = () => {
            (this.closeModal(),
              this.doOrSend({ t: `charge`, u: n.uid, k: r }, async () => t.chargeUnit(n.uid, r)));
          }));
    }
    if (r && this.isMyTurn() && !this.pending && t.resSpendLeft(t.p(this.me)) > 0) {
      let e = t.resSpendLeft(t.p(this.me));
      for (let r = 1; r <= e; r++)
        (getCard(n.card).power !== null &&
          r <= t.resUnitLeft(n, `pow`) &&
          (i.push(
            `<button class="btn sub" data-a="rsp${r}">🌊共鳴を${r}使って力+${r}（このターン）</button>`,
          ),
          (a[`rsp${r}`] = () => {
            (this.closeModal(),
              this.doOrSend({ t: `resb`, u: n.uid, kind: `pow`, k: r }, async () =>
                t.resBoost(n.uid, `pow`, r),
              ));
          })),
          r <= t.resUnitLeft(n, `hp`) &&
            i.push(
              `<button class="btn sub" data-a="rsh${r}">🌊共鳴を${r}使って耐久+${r}（次の相手のターンまで）</button>`,
            ),
          (a[`rsh${r}`] = () => {
            (this.closeModal(),
              this.doOrSend({ t: `resb`, u: n.uid, kind: `hp`, k: r }, async () =>
                t.resBoost(n.uid, `hp`, r),
              ));
          }));
    }
    if (r && this.isMyTurn() && !this.pending && n.lv !== void 0) {
      let e = getCard(n.card).fx.lvMax ?? 0;
      if (
        (t.exciteLeft(t.p(this.me)) > 0 &&
          n.lv < e &&
          (i.push(`<button class="btn sub" data-a="exc">✨1Jで励起する（準位${n.lv}→${n.lv + 1}）</button>`),
          (a.exc = () => {
            (this.closeModal(), this.doOrSend({ t: `exc`, u: n.uid }, async () => t.exciteJ(n.uid)));
          })),
        t.canEmit(n))
      )
        for (let e = 1; e <= (t.lawKey() === `selection` ? Math.min(1, n.lv) : n.lv); e++)
          (i.push(
            `<button class="btn sub" data-a="emit${e}">💡${e}段【放出】する（準位${n.lv}→${n.lv - e}）</button>`,
          ),
            (a[`emit${e}`] = () => {
              (this.closeModal(), this.doOrSend({ t: `emit`, u: n.uid, k: e }, async () => t.emit(n.uid, e)));
            }));
    }
    (r && this.isMyTurn() && t.inCanFilter?.(n) &&
      (i.push(`<button class="btn sub" data-a="infilter">ろ過する（2J：沈殿を全部取りのぞく）</button>`),
      (a.infilter = () => {
        (this.closeModal(), this.doOrSend({ t: `inf`, u: n.uid }, async () => t.inFilter(n.uid)));
      })),
      r && this.isMyTurn() && n.inJar &&
      (i.push(`<button class="btn sub" data-a="injar">集気びんの${IN_GAS[n.inJar].name}を放つ</button>`),
      (a.injar = () => {
        (this.closeModal(), this.doOrSend({ t: `inj`, u: n.uid }, async () => t.inJarRelease(n.uid)));
      })));
    (r &&
      this.isMyTurn() &&
      !t.canScrap(n) &&
      i.push(`<p class="small">【速攻】のカードは、出したターンには片づけられません。</p>`),
      r &&
        this.isMyTurn() &&
        t.canScrap(n) &&
        (i.push(`<button class="btn sub" data-a="scrap">片づける（捨て札へ）</button>`),
        (a.scrap = () => {
          (this.closeModal(), this.doOrSend({ t: `scrap`, u: n.uid }, async () => t.scrapUnit(n.uid)));
        })));
    let o = t.p(n.owner).name,
      c =
        t.s.params.autoMeasure &&
        !n.ord &&
        getCard(n.card).power !== null &&
        !getCard(n.card).noStat &&
        (getCard(n.card).type === `particle` || getCard(n.card).base.includes(`M14`))
          ? t.power(n) >= 3
            ? `<div class="info">📏 力${t.power(n)}なので、${r ? `あなた` : escapeHTML(o)}のターンの終わりに<b>自動で計測（+1点）</b>されます。</div>`
            : `<div class="info">📏 力があと<b>${3 - t.power(n)}</b>上がれば、ターンの終わりに計測（+1点）されます。</div>`
          : ``;
    c = this.phaseInfoHTML(n, o) + this.inInfoHTML(n) + (n.ec ? this.ecInfoHTML(n, r, i, a) : c) + (t.sgOn?.() ? SU.sgInfoHTML(this, t, n, r, i, a) : ``);
    this.openModal(
      `<div class="sheet"><p class="small">${escapeHTML(o)}の実験台${n.dmg ? `（このターンのダメージ ${n.dmg}）` : ``}</p>${t.ecBat?.(n) ? EU.ecBigBattery(t, n, cardHTML) : n.kn ? KU.knBigCard(t, n, cardHTML) : n.bk ? IU.inLiveCardHTML(t, n, cardHTML) : cardHTML(n.chain ? polyChainId(n.chain) : withGroups(n.card, n.grps), { power: t.power(n), hp: t.hp(n) })}${this.polyDetailHTML(n)}${this.polyHalfNote(n)}${c}${this.st.gloss ? cardGlossaryHTML(n.card) : ``}
      <div class="acts">${i.join(``)}${n.bk || t.inOn?.() ? `<button class="btn sub" data-a="rtfrom">🧪 反応表で見る</button>` : ``}<button class="btn sub" data-a="close">閉じる</button></div></div>`,
      { ...a, rtfrom: () => (this.closeModal(), this.rtOpen()) },
    );
  }
  async chooseAttack(e) {
    let t = this.game;
    ((this.attackFrom = e.card), (this.attackPow = t.power(e)));
    let n = t.attackTargets(e);
    for (let e of n) this.oppClosed.delete(e.owner);
    let r = await new Promise((e) => {
      ((this.pending = { kind: `target`, cands: n, purpose: `attack`, resolve: e }), this.render());
    });
    r && (await this.doOrSend({ t: `attack`, u: e.uid, tgt: r.uid }, () => t.attack(e.uid, r.uid)));
  }
  clickMarket(e, n) {
    let r = this.game,
      i =
        e === `market`
          ? r.sv(this.me).market[n]
          : e === `shelf`
            ? r.sv(this.me).shelf?.[n]
            : e === `base`
              ? r.sv(this.me).base?.[n]
              : e === `black`
                ? r.sv(this.me).black?.[n]
                : SUPPLY_IDS[n];
    if (!i) return;
    let a = r.buyOptions().find((t) => t.from === e && t.index === n)?.price ?? r.price(getCard(i)),
      lim = e === `shelf` && r.shelfLimitHit(r.p(this.me), i),
      o = this.isMyTurn() && !this.pending && r.p(this.me).J >= a && !lim,
      c = lim
        ? `<div class="info">棚に材料が並んだ周は、同じ材料を<b>1人1枚まで</b>しか買えません。次の周から、残りを買えます。</div>`
        : getCard(i).type === `paper`
          ? `<div class="info">✎ 論文は<b>1人1枚まで</b>買えます。買うと、自分が作った大発見の数（2まで）の点が入ります。</div>`
          : i === `N10` && r.s.params.confTheme
            ? (() => {
                let e = r.nextConfTheme(r.p(this.me));
                return `<div class="info">🎤 買うと、<b>自分だけの研究テーマ</b>が1つ増えます${e ? `（次は「${escapeHTML(getCard(e).name)}」＝${escapeHTML(getCard(getCard(e).parents[0]).name)}＋${escapeHTML(getCard(getCard(e).parents[1]).name)}）` : ``}。カードはデッキに入りません。1人2枚まで。</div>`;
              })()
            : ``;
    this.openModal(
      `<div class="sheet">${cardHTML(i)}${ecIsMetal(i) ? EU.ecPairBoxHTML(i) : ``}${KU.knCardExtra(i)}${SU.sgCardExtra(i)}${c}${this.st.gloss ? cardGlossaryHTML(i) : ``}<div class="acts">${this.isMyTurn() ? `<button class="btn" data-a="dobuy" ${o ? `` : `disabled`}>買う（${a}J）</button>` : ``}
      <button class="btn sub" data-a="close">閉じる</button></div></div>`,
      {
        dobuy: () => {
          (this.closeModal(), this.doOrSend({ t: `buy`, from: e, i: n }, () => r.buy(e, n)));
        },
      },
    );
  }
  preEnd = null;
  async choosePreEnd() {
    let e = this.game,
      t = e.p(this.me),
      n = e.s.params,
      i = t.J;
    for (let e of t.field)
      hasFlag(getCard(e.card), `fridge_end`) && i >= 1 && (t.hand.includes(`ENT`) || t.discard.includes(`ENT`)) && --i;
    if (i <= 0) return !0;
    let a = new HumanDecider(this),
      o = e.fieldRule() === `elec` && (t.charge ?? 0) < e.chargeCap(t),
      c = !!n.shield && a.canShield(e, this.me);
    if (!o && !c) return !0;
    let u =
        t.carryCap > 0 || e.lawKey() === `carry3`
          ? i
          : n.carryHalf
            ? n.carryCeil
              ? Math.ceil(i / 2)
              : Math.floor(i / 2)
            : 0,
      d = Math.min(2, i);
    for (;;) {
      let a = await new Promise((n) => {
        this.openModal(
          `<div class="sheet storesheet" data-nodismiss><h2>余った${i}Jをどうする？</h2>
          <p class="small"><b>どれか1つ</b>を選ぶと、ターンが終わります。</p>
          <div class="storeopts">${o ? `<button class="btn gold" data-a="pe-store"><b>⚡ 電荷にためる</b><small>電荷 ${t.charge ?? 0} → ${Math.min(e.chargeCap(t), (t.charge ?? 0) + i + +(e.lawKey() === `kirchhoff`))}</small></button>` : ``}
          <button class="btn ${o ? `sub` : `gold`}" data-a="pe-carry"><b>💰 持ち越す</b><small>次のターンに ${u}J</small></button>
          ${c ? `<button class="btn sub" data-a="pe-shield"><b>🛡 シールドを張る</b><small>カード1枚の耐久+${d}（相手のターンのあいだ。Jは持ち越さない）</small></button>` : ``}</div>
          <div class="acts"><button class="btn sub" data-a="pe-back" data-back>← 戻る（ターンを続ける）</button></div></div>`,
          {
            "pe-store": () => {
              (this.closeModal(), n(`store`));
            },
            "pe-carry": () => {
              (this.closeModal(), n(`carry`));
            },
            "pe-shield": () => {
              (this.closeModal(), n(`shield`));
            },
            "pe-back": () => {
              (this.closeModal(), n(`back`));
            },
          },
        );
      });
      if (a === `back`) return !1;
      if (a !== `shield`) return ((this.preEnd = { kind: a }), !0);
      let l = t.field.filter(
          (e) => getCard(e.card).type === `particle` || (!!n.shieldDevice && getCard(e.card).type === `device`),
        ),
        f = await new Promise((t) => {
          let n = {
              "pe-sback": () => {
                (this.closeModal(), t(null));
              },
            },
            i = l
              .map(
                (i) => (
                  (n[`pe-u${i.uid}`] = () => {
                    (this.closeModal(), t(i.uid));
                  }),
                  `<div class="shrow">${miniCardHTML(i.card, { cost: !1, power: e.power(i), hp: e.hp(i), dmg: 0 })}<div class="opts"><button class="btn sub" data-a="pe-u${i.uid}">🛡 耐久+${d}（${d}J）</button></div></div>`
                ),
              )
              .join(``);
          this.openModal(
            `<div class="sheet shieldsheet" data-nodismiss><h2>🛡 どのカードにシールドを張る？</h2>
          <p class="small">効くのは<b>相手のターンのあいだ</b>だけです。Jは持ち越しません。</p><div class="shlist">${i}</div>
          <div class="acts"><button class="btn sub" data-a="pe-sback" data-back>← 戻る</button></div></div>`,
            n,
          );
        });
      if (f !== null) return ((this.preEnd = { kind: `shield`, uid: f }), !0);
    }
  }
  confirmEnd() {
    let e = this.game;
    if (!this.isMyTurn() || this.pending) return;
    this.preEnd = null;
    let t = e.p(this.me),
      n = t.field.filter((t) => e.canAct(t) && e.attackTargets(t).length > 0).length,
      r = [];
    (t.J > 0 &&
      !(e.fieldRule() === `elec` || (e.s.params.shield && new HumanDecider(this).canShield(e, this.me))) &&
      r.push(`エネルギーが${t.J}J余っています。`),
      n && r.push(`相手を攻撃できるカードが${n}枚あります。`));
    let i = async () => {
      (this.closeModal(),
        (await this.choosePreEnd())
          ? this.online
            ? await this.doOrSend({ t: `end`, who: this.game?.cur.idx }, async () => {})
            : ((this.busy = !0),
              this.render(),
              await e.endTurn(),
              (this.busy = !1),
              this.saveGame(),
              await this.loop())
          : ((this.preEnd = null), this.render()));
    };
    r.length
      ? this.openModal(
          `<div class="sheet"><h2>ターンを終えますか？</h2><p>${r.join(`<br>`)}</p><div class="acts">
      <button class="btn" data-a="yesend">終える</button><button class="btn sub" data-a="close">もどる</button></div></div>`,
          { yesend: () => void i() },
        )
      : i();
  }
  openResearch() {
    let e = this.game;
    this.isMyTurn() &&
      (e.researchAvailable()
        ? ((this.research = { zone: `hand`, sel: [] }), this.showResearch())
        : this.toast(`研究は1ターンに1回までです（共同研究を使うと、もう1回）`));
  }
  showResearch() {
    let e = this.game,
      t = this.research,
      n = e.p(this.me),
      i = e.researchCandidates(n).filter((e) => e.zone === t.zone),
      a = (e, n) => t.sel.some((t) => t.zone === e && t.index === n),
      o = t.sel.length
        ? getCard(
            ((e) =>
              e.zone === `hand`
                ? n.hand[e.index]
                : e.zone === `field`
                  ? n.field[e.index].card
                  : n.discard[e.index])(t.sel[0]),
          ).type
        : null,
      c =
        i
          .map((e) =>
            miniCardHTML(e.id, {
              cls:
                (a(e.zone, e.index) ? `chosen ` : ``) +
                (o && getCard(e.id).type !== o && !a(e.zone, e.index) ? `dim ` : ``) +
                `peekable`,
              attrs: `data-a="rpick" data-z="${e.zone}" data-v="${e.index}"`,
            }),
          )
          .join(``) || `<p class="small">使えるカードがありません。</p>`,
      l =
        t.sel
          .map(
            (e) =>
              getCard(
                e.zone === `hand`
                  ? n.hand[e.index]
                  : e.zone === `field`
                    ? n.field[e.index].card
                    : n.discard[e.index],
              ).name,
          )
          .join(` ＋ `) || `（2枚選ぶ）`,
      u = (e) =>
        e.zone === `hand` ? n.hand[e.index] : e.zone === `field` ? n.field[e.index].card : n.discard[e.index],
      d = t.sel.length === 2 ? e.researchCostFor(u(t.sel[0]), u(t.sel[1])) : e.normalResearchCost(),
      f = t.sel.length === 2 && n.J >= d,
      p = (e, n) => `<button class="${t.zone === e ? `on` : ``}" data-a="rzone" data-v="${e}">${n}</button>`;
    ((this.modal = `<div class="sheet"><h2>研究</h2><p class="small">手札・実験台・捨て札から、<b>同じ種類</b>（粒子どうし・装置どうし・実験どうし・エネルギー源どうし）で名前の違うカードを2枚選びます。結果は研究したあとに分かります。研究で生まれたカードは研究に使えません。${e.sgOn?.() ? `糖質化学では、ブドウ糖と果糖は常設でも使えます（切ってできた糖は使えません）。糖どうしは、できる糖を先に見せます。` : ``}</p>
      <div class="tabs">${p(`hand`, `手札`)}${p(`field`, `実験台`)}${p(`discard`, `捨て札`)}</div>
      <div class="listgrid">${c}</div><p><b>${escapeHTML(l)}</b></p>${t.sel.length === 2 && getCard(mergedIdOf(u(t.sel[0]), u(t.sel[1]))).fx?.polyMix ? `<p class="info">反応しません。つなげないカードになります（混合試料）。</p>` : ``}${t.sel.length === 2 && knIsSub(u(t.sel[0])) && knIsSub(u(t.sel[1])) ? KU.knMergePreviewHTML(mergedIdOf(u(t.sel[0]), u(t.sel[1]))) : ``}${t.sel.length === 2 && getCard(u(t.sel[0])).fx?.sugar && getCard(u(t.sel[1])).fx?.sugar ? SU.sgResearchPreview(mergedIdOf(u(t.sel[0]), u(t.sel[1]))) : ``}
      <div class="acts"><button class="btn" data-a="rgo" ${f ? `` : `disabled`}>研究する（${d}J）</button><button class="btn sub" data-a="close">やめる</button></div>
      ${n.J < d ? `<p class="small">エネルギーが足りません（${n.J}J）。</p>` : ``}</div>`),
      (this.modalHandlers = {}),
      this.renderModal());
  }
  pickResearch(e, t) {
    let n = this.research;
    if (!n) return;
    let r = n.sel.findIndex((n) => n.zone === e && n.index === t);
    if (r >= 0) n.sel.splice(r, 1);
    else {
      let r = this.game.p(this.me),
        i = (e) =>
          e.zone === `hand`
            ? r.hand[e.index]
            : e.zone === `field`
              ? r.field[e.index].card
              : r.discard[e.index],
        a = i({ zone: e, index: t });
      if (n.sel.some((e) => getCard(i(e)).name === getCard(a).name)) {
        this.toast(`同じ名前のカードは組み合わせられません`);
        return;
      }
      if (n.sel.length === 1 && getCard(i(n.sel[0])).type !== getCard(a).type) {
        this.toast(`研究は同じ種類のカードどうしだけです`);
        return;
      }
      (n.sel.length >= 2 && n.sel.shift(), n.sel.push({ zone: e, index: t }));
    }
    this.showResearch();
  }
  async doResearch() {
    let e = this.game,
      t = this.research;
    if (!t || t.sel.length !== 2) return;
    let [n, r] = t.sel,
      i = e.p(this.me),
      a = (e) =>
        e.zone === `hand` ? i.hand[e.index] : e.zone === `field` ? i.field[e.index].card : i.discard[e.index],
      o = a(n),
      s = a(r);
    if ((this.closeModal(), this.online)) {
      await this.doOrSend({ t: `research`, a: n, b: r, ia: o, ib: s }, async () => {});
      return;
    }
    let c = ``;
    if (
      (await this.act(async () => {
        c = await e.research(n, r);
      }),
      c)
    ) {
      let e = recordFind(o, s, c);
      (this.showResearchResult(o, s, c, e), this.announceAch(checkAchievements()));
    }
  }
  deckTab = `all`;
  showDiscard(e) {
    let t = this.game,
      n = e === void 0 || e === this.me,
      i = t.p(e ?? this.me),
      a = (e, t) =>
        (HAND_TYPE_ORDER[getCard(e).type] ?? 9) - (HAND_TYPE_ORDER[getCard(t).type] ?? 9) ||
        (getCard(e).cost ?? 0) - (getCard(t).cost ?? 0) ||
        e.localeCompare(t),
      o = (e) => {
        let t = new Map();
        for (let n of e) t.set(n, (t.get(n) ?? 0) + 1);
        return (
          [...t]
            .sort((e, t) => a(e[0], t[0]))
            .map(
              ([e, t]) =>
                `<div class="dkitem">${miniCardHTML(e, { cost: !1, cls: `peekable` })}${t > 1 ? `<b>×${t}</b>` : ``}</div>`,
            )
            .join(``) || `<p class="small">ありません。</p>`
        );
      },
      c = i.field.map((e) => e.orig ?? e.card),
      l = ``,
      u = ``,
      d = ``;
    if (t.s.finished) {
      let e = [...i.hand, ...i.deck, ...i.discard, ...i.played, ...c];
      ((d = `${escapeHTML(i.name)}の最終デッキ（${e.length}枚）`),
        (u = `<p class="small">対戦が終わったときに持っていたカードのすべて（手札・山札・捨て札・実験台）。</p>${o(e)}`));
    } else if (n) {
      let e = [...i.hand, ...i.deck, ...i.discard, ...i.played, ...c],
        t = (e, t) =>
          `<button class="${this.deckTab === e ? `on` : ``}" data-a="decktab" data-v="${e}">${t}</button>`;
      ((l = `<div class="tabs">${t(`all`, `デッキ全体 ${e.length}`)}${t(`draw`, `山札の残り ${i.deck.length}`)}${t(`disc`, `捨て札 ${i.discard.length}`)}</div>`),
        (d = `自分のデッキ`),
        (u =
          this.deckTab === `all`
            ? `<p class="small">手札・山札・捨て札・実験台をまとめた、持っているカードのすべて。</p>${o(e)}`
            : this.deckTab === `draw`
              ? `<p class="small">山札に残っているカード（引く順番は分かりません。種類ごとに並べています）。なくなると、捨て札を切って山札にします。</p>${o(i.deck)}`
              : o(i.discard)));
    } else {
      let e = i.hand.length + i.deck.length;
      ((d = `${escapeHTML(i.name)}のデッキ`),
        (u = `<p class="small">買ったカードや実験台・捨て札から分かる、${escapeHTML(i.name)}の持っているカード。手札と山札（あわせて${e}枚）の中身の順番は分かりません。</p><div class="small"><b>山札と手札（${e}枚）</b></div>${o([...i.hand, ...i.deck])}<div class="small"><b>捨て札（${i.discard.length}枚）</b></div>${o([...i.discard, ...i.played])}<div class="small"><b>実験台（${c.length}枚）</b></div>${o(c)}`));
    }
    this.openModal(
      `<div class="sheet decksheet"><h2>${d}</h2>${l}<div class="listgrid dk">${u}</div><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
    );
  }
  showLog() {
    let e = this.game,
      t = [...e.s.log]
        .reverse()
        .slice(0, 120)
        .map((t) => `<div class="${t.kind ?? ``}">${escapeHTML(e.p(t.player).name)}：${escapeHTML(t.text)}</div>`)
        .join(``);
    this.openModal(
      `<div class="sheet"><h2>対戦の記録</h2><div class="loglist">${t}</div><div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
    );
  }
  applyFont() {
    document.documentElement.dataset.font = this.st.font ?? `m`;
  }
  exportSave() {
    let e = {};
    try {
      for (let t = 0; t < localStorage.length; t++) {
        let n = localStorage.key(t);
        n.startsWith(`pl-`) && n !== `pl-cid` && (e[n] = localStorage.getItem(n) ?? ``);
      }
    } catch {}
    let t = new Blob(
        [
          JSON.stringify(
            { app: `physics-lab`, v: 1, date: new Date().toISOString().slice(0, 10), data: e },
            null,
            1,
          ),
        ],
        { type: `application/json` },
      ),
      n = document.createElement(`a`);
    ((n.href = URL.createObjectURL(t)),
      (n.download = `physics-lab-${new Date().toISOString().slice(0, 10)}.json`),
      document.body.appendChild(n),
      n.click(),
      n.remove(),
      setTimeout(() => URL.revokeObjectURL(n.href), 2e3),
      this.toast(`記録を書き出しました`));
  }
  async importSave(e) {
    try {
      let t = JSON.parse(await e.text());
      if (t.app !== `physics-lab` || !t.data) throw Error(`bad`);
      for (let [e, n] of Object.entries(t.data))
        e.startsWith(`pl-`) && e !== `pl-cid` && localStorage.setItem(e, n);
      (this.toast(`記録を読み込みました。画面を読み込み直します`), setTimeout(() => location.reload(), 1200));
    } catch {
      this.toast(`このファイルは読み込めませんでした`);
    }
  }
  pickResearchers(e, t) {
    let n = t ? researcherOfField(t) : labResearchers()[Math.floor(Math.random() * labResearchers().length)];
    return Array.from({ length: e }, () => n);
  }
  faceOf(e) {
    let t = this.online ? this.online.cpuFace(e) : this.cpuFace.get(e),
      n = t ? profileById(t) : void 0;
    return n ? `<span class="rface">${n.face}</span>` : null;
  }
  afterGame(e) {
    let t = this.game;
    if (!t || this.tut) return;
    let n = t.p(this.me),
      r = e ? null : this.setup.tier;
    this.newAch = checkAchievements({
      win: t.s.winner === this.me,
      tier: r,
      fields: t.s.fields ?? [],
      players: t.s.players.length,
      myDp: n.dp,
      rounds: t.s.round,
      themes: (t.sv(this.me).themes ?? []).filter((e) => e.by === this.me).length,
      destroys: t.s.log.filter((e) => e.player === this.me && e.kind === `destroy`).length,
      online: e,
      myLog: t.s.log.filter((e) => e.player === this.me).map((e) => e.text),
      rivals: e ? [] : [...this.cpuFace.values()],
    });
  }
  announceAch(e) {
    e.forEach((e, t) =>
      setTimeout(
        () => {
          (this.toast(`🏅 実績達成！<br><b>${escapeHTML(e.name)}</b><br><small>称号「${escapeHTML(e.title)}」</small>`, !0),
            playSound(`dex`));
        },
        1600 + t * 1800,
      ),
    );
  }
  achHTML() {
    let e = loadAchievements(),
      t = [...new Set(ACHIEVEMENTS.map((e) => e.group))],
      n = ACHIEVEMENTS.filter((t) => e.got[t.id]).length,
      r = t.includes(this.achGroup) || this.achGroup === `__cos` ? this.achGroup : t[0],
      i = t
        .map((t) => {
          let n = ACHIEVEMENTS.filter((e) => e.group === t),
            i = n.filter((t) => e.got[t.id]).length;
          return `<button class="${t === r ? `on` : ``}" data-a="achgroup" data-v="${escapeHTML(t)}">${escapeHTML(t)} ${i}/${n.length}</button>`;
        })
        .join(``),
      a =
        r === `__cos`
          ? this.cosHTML(e)
          : [r]
              .map((t) =>
                ACHIEVEMENTS
                  .filter((e) => e.group === t)
                  .map((t) => {
                    let n = e.got[t.id];
                    return `<div class="achrow${n ? ` got` : ``}"><span class="achicon">${n ? `🏅` : `🔒`}</span><div class="achtxt"><b>${escapeHTML(t.name)}</b><small>${escapeHTML(t.how)}</small>${n ? `<small>称号「${escapeHTML(t.title)}」・${n}</small>` : ``}</div>

        ${n ? `<button class="opt${e.title === t.id ? ` on` : ``}" data-a="settitle" data-v="${t.id}">${e.title === t.id ? `表示中` : `称号にする`}</button>` : ``}</div>`;
                  })
                  .join(``),
              )
              .join(``);
    return `<div class="page"><h1>🏅 実績</h1><div class="info">達成 <b>${n} / ${ACHIEVEMENTS.length}</b>　${currentTitle() ? `称号：<b>${escapeHTML(currentTitle())}</b>` : `称号はまだ選んでいません`}</div>
      ${e.title ? `<button class="btn sub" data-a="settitle" data-v="">称号を表示しない</button>` : ``}
      <div class="tabs">${i}</div><div class="achlist">${a}</div><button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`;
  }
  cosHTML(e) {
    let t = (t, n, r) =>
      n
        .map((n) => {
          let i = isUnlocked(n, e),
            a = n.need ? ACHIEVEMENTS.find((e) => e.id === n.need) : null;
          return `<button class="cos ${t}-sw sw-${n.id}${r === n.id ? ` on` : ``}${i ? `` : ` lock`}" ${i ? `data-a="${t}" data-v="${n.id}"` : `disabled`} title="${escapeHTML(i ? n.name : `実績「${a?.name ?? ``}」で解放`)}">
        <span class="swatch"></span><small>${i ? `` : `🔒`}${escapeHTML(n.name)}</small></button>`;
        })
        .join(``);
    return `<div class="box"><h2>ごほうび：見た目</h2><p class="small">実績を取ると解放されます（対戦の強さには関係ありません）。</p>
      <h3 class="small">盤面の背景</h3><div class="cosrow">${t(`board`, BOARD_SKINS, e.board)}</div>
      <h3 class="small">カードの裏面</h3><div class="cosrow">${t(`back`, CARD_BACKS, e.back)}</div>
      <h3 class="small">カードの縁</h3>${e.got[`disc_${DISCOVERY_IDS.length}`] ? `<div class="opts">${this.opt(`gold`, `on`, `金の縁にする`, e.gold)}${this.opt(`gold`, `off`, `ふつう`, !e.gold)}</div>` : `<p class="small">🔒 金の縁：実績「図鑑の完成」で解放</p>`}</div>`;
  }
  showAbsent(e) {
    let t = e.room.players
        .map((e, t) => ({ pl: e, i: t }))
        .filter(({ i: t }) => t !== this.me && e.isAbsent(t))
        .map(({ pl: e }) => e.name),
      n = e.room.players
        .map((e, t) => ({ pl: e, i: t }))
        .filter(({ i: t }) => t !== this.me && e.away.has(t) && !e.isAbsent(t))
        .map(({ pl: e }) => e.name),
      r = document.getElementById(`absentbar`);
    !t.length && !n.length
      ? r?.remove()
      : (r || ((r = document.createElement(`div`)), (r.id = `absentbar`), document.body.appendChild(r)),
        (r.textContent = [
          t.length
            ? `${t.join(`・`)}がぬけています。もどるまで待ちます（あなたもぬけて、あとで戻れます）`
            : ``,
          n.length ? `🚶 ${n.join(`・`)}は移動中です。少し待ってください` : ``,
        ]
          .filter(Boolean)
          .join(`　`)));
  }
  netTick(e, t) {
    let n = e.game;
    if (this.online !== e || !n) {
      this.netTimer !== null && (clearInterval(this.netTimer), (this.netTimer = null));
      return;
    }
    if (n.s.finished) {
      forgetRoom();
      return;
    }
    (t % 2 == 0 && e.catchUp(), this.showAbsent(e));
    let r = e.timeLimit;
    if (!r) return;
    let i = n.cur.idx;
    ((this.turnClock && this.turnClock.idx === i && this.turnClock.round === n.s.round) ||
      (this.turnClock = { idx: i, round: n.s.round, start: Date.now(), from: Date.now() }),
      [...e.choosing].some((e) => e !== i) && (this.turnClock.start += 1e3));
    // 持ち時間が短いときは、ターンの始めの演出が終わってから数える（長くても8秒まで待つ）
    r <= 10 &&
      !this.turnClock.go &&
      (document.querySelector(`.fxp-myturn, #bigfx`) && Date.now() - this.turnClock.from < 8e3
        ? (this.turnClock.start = Date.now())
        : (this.turnClock.go = !0));
    let low = r <= 10 ? 3 : 10; // 残りがこの秒数になったら警告する
    let a = Math.ceil(r - (Date.now() - this.turnClock.start) / 1e3),
      o = document.getElementById(`tlimit`);
    o && ((o.textContent = `⏱ ${Math.max(0, a)}秒`), o.classList.toggle(`warn`, a <= low));
    let s = i === this.me;
    if (
      (document.body.classList.toggle(`tlow`, s && a <= low && a > 0),
      s && a === 30 && r > 30 && this.toast(`⏱ 残り30秒です`),
      s && a <= low && a > 0)
    ) {
      playSound(`coin`);
      try {
        navigator.vibrate?.(60);
      } catch {}
    }
    let c = e.processing || !!this.pending;
    (a <= 0 && i === this.me && !c && !this.endSent
      ? ((this.endSent = !0), this.toast(`時間切れ：ターンを終えます`), e.send({ t: `end`, who: i }))
      : a <= -15 &&
        e.isHost &&
        i !== this.me &&
        !e.cpuSeats.has(i) &&
        !c &&
        !this.endSent &&
        !e.isAbsent(i) &&
        ((this.endSent = !0), e.send({ t: `end`, who: i })),
      a > 0 && (this.endSent = !1));
  }
  modalOpen() {
    return !!document.querySelector(`#modal-root .sheet`);
  }
  showNews() {
    (markNewsRead(),
      this
        .openModal(`<div class="sheet newssheet"><h2>📢 お知らせ</h2>${LAB_NEWS.map((e) => `<div class="newsitem"><div class="small">${escapeHTML(e.date)}</div><h3>${LB.keepWords(escapeHTML(e.title))}</h3><ul>${e.items.map((e) => `<li>${LB.keepWords(escapeHTML(e))}</li>`).join(``)}</ul>${e.page === `solid` ? `<button class="btn sub" data-a="newssolid">🧊 物性の説明を見る</button>` : ``}${e.page === `org` ? `<button class="btn sub" data-a="neworg">⌬ 有機の説明を見る</button>` : ``}${e.page === `poly` ? `<button class="btn sub" data-a="newpoly">⛓ 高分子の説明を見る</button>` : ``}${e.page === `inorg` ? `<button class="btn sub" data-a="newinorg">⚗ 無機の説明を見る</button>` : ``}${e.page === `echem` || e.pages?.includes(`echem`) ? `<button class="btn sub" data-a="newechem">🔋 電気化学の説明を見る</button>` : ``}${e.page === `kin` || e.pages?.includes(`kin`) ? `<button class="btn sub" data-a="newkin">⏱ 反応速度論の説明を見る</button>` : ``}${e.page === `sugar` ? `<button class="btn sub" data-a="newsugar">⬡ 糖質化学の説明を見る</button>` : ``}</div>`).join(``)}
      <div class="acts"><button class="btn sub" data-a="newsreform">🆕 大改革の説明を見る</button><button class="btn" data-a="close">とじる</button></div></div>`),
      this.screen === `home` && setTimeout(() => this.render(), 0));
  }
  bigQ = [];
  bigBusy = !1;
  shelfNew = !1;
  bigFx(e) {
    this.autoAll ||
      this.online?.replaying ||
      (this.bigQ.push(e),
      this.bigQ.length > 4 && this.bigQ.splice(0, this.bigQ.length - 4),
      this.bigBusy || this.nextBigFx());
  }
  nextBigFx() {
    if (document.querySelector(`.fxp-myturn, .fxp-vs`)) {
      ((this.bigBusy = !0), setTimeout(() => this.nextBigFx(), 300));
      return;
    }
    let e = this.bigQ.shift();
    if ((document.getElementById(`bigfx`)?.remove(), !e)) {
      this.bigBusy = !1;
      return;
    }
    this.bigBusy = !0;
    let t = e.src ? getCard(e.src) : null,
      n = this.game,
      i = n ? (e.who === this.me && !this.spectate ? `あなた` : n.p(e.who).name) : ``,
      a = document.createElement(`div`);
    ((a.id = `bigfx`), (a.className = `bigfx ${e.type}${this.st.motion ? `` : ` still`}`));
    let o = 2300;
    if (e.type === `coin`) {
      let n = (/コイン：([表裏→]+)/.exec(e.text)?.[1] ?? `表`).split(`→`),
        r = n.at(-1) === `表`;
      ((o = 1200 + n.length * 1100),
        (a.innerHTML = `<div class="bfhead">${t ? `「${escapeHTML(t.name)}」` : ``}コインを投げる<small>${escapeHTML(i)}・表なら成功</small></div>
        <div class="bfcoins">${n.map((e, t) => `<div class="bigcoin ${e === `表` ? `h` : `t`}" style="--d:${(t * 1.1).toFixed(1)}s"><span>${e}</span></div>`).join(``)}</div>
        <div class="bfres ${r ? `ok` : `ng`}" style="--d:${(n.length * 1.1).toFixed(1)}s">${r ? `表！` : `裏…`}<small>${r ? `成功` : `失敗`}</small></div>
        ${t ? `<div class="bffx" style="--d:${(n.length * 1.1).toFixed(1)}s">${escapeHTML(t.text)}</div>` : ``}`),
        playSound(`coin`),
        n.forEach((e, t) => t && setTimeout(() => playSound(`coin`), t * 1100)),
        setTimeout(() => playSound(r ? `dp` : `miss`), n.length * 1100));
    } else {
      if (e.type === `newtheme` && n) {
        let t = n.s.themes?.find((t) => (e.text ?? ``).includes(`「${getCard(t.d).name}」`)) ?? n.s.themes?.at(-1);
        if (t) {
          ((a.innerHTML = `<div class="bfhead">${t.owners ? `🎤 学会発表！` : `新しい研究テーマ！`}</div>
            <div class="bftheme"><div class="bft-m">${miniCardHTML(t.a, { cost: !1, style: `--w:70px` })}</div><div class="bft-p">＋</div><div class="bft-m">${miniCardHTML(t.b, { cost: !1, style: `--w:70px` })}</div><div class="bft-p">→</div><div class="bft-d">${miniCardHTML(t.d, { cost: !1, style: `--w:84px` })}</div></div>
            <div class="bfreason">${t.owners ? `${escapeHTML(i)}だけの研究テーマが1つ増えました。ほかの人がこの組み合わせで研究すると「試作」になります。材料はテーマの棚に並びます。` : `${escapeHTML(i)}がテーマを作ったので、テーマが1つ増えました（全部で${n.s.themes.length}つ、最大${n.s.themeMax ?? n.s.params.themeAdd}つ）。材料はテーマの棚にも並びます。`}</div>
            <button class="btn gold" data-a="shelfgo">テーマを見る</button>`),
            playSound(`theme`),
            document.body.appendChild(a),
            this.st.motion &&
              (fxFlash(450),
              fxWaves(`#a78bfa`),
              setTimeout(() => {
                let e = a.querySelector(`.bft-d`)?.getBoundingClientRect();
                e && fxBurst(e, 26);
              }, 500)));
          let e = !1,
            o = () => {
              e || ((e = !0), a.classList.add(`out`), setTimeout(() => this.nextBigFx(), 250));
            };
          (a.addEventListener(`click`, (e) => {
            e.target.closest(`[data-a="shelfgo"]`) || o();
          }),
            a.querySelector(`[data-a="shelfgo"]`)?.addEventListener(`click`, (e) => {
              (e.stopPropagation(), (this.tab = `theme`), (this.shelfNew = !1), o(), this.render());
            }),
            setTimeout(o, 5200));
          return;
        }
      }
      if (e.type === `shelf`) {
        let e = n?.sv(this.me).shelf ?? [],
          t = e.length,
          i = e.slice(0, 9);
        ((a.innerHTML = `<div class="bfhead">研究テーマの材料が<br>棚に並んだ！</div><div class="bfshelf">${i
          .map((e, t) => {
            let n = t - (i.length - 1) / 2;
            return miniCardHTML(e, {
              style: `--w:74px;--k:${t};transform:translateX(${n * 34}px) rotate(${n * 6}deg) translateY(${Math.abs(n) * 5}px);z-index:${10 - Math.round(Math.abs(n))}`,
            });
          })
          .join(``)}</div>
          <div class="bfreason">「テーマ」から ${t} 枚を${n?.s.params.shelfDiscount ? `${n.s.params.shelfDiscount}J安く` : ``}買えます。研究テーマの大発見を作ろう！</div>
          <button class="btn gold" data-a="shelfgo">テーマの棚を見る</button>`),
          playSound(`theme`),
          document.body.appendChild(a));
        let o = !1,
          s = () => {
            o || ((o = !0), a.classList.add(`out`), setTimeout(() => this.nextBigFx(), 250));
          };
        (a.addEventListener(`click`, (e) => {
          e.target.closest(`[data-a="shelfgo"]`) || s();
        }),
          a.querySelector(`[data-a="shelfgo"]`)?.addEventListener(`click`, (e) => {
            (e.stopPropagation(), (this.tab = `theme`), (this.shelfNew = !1), s(), this.render());
          }),
          setTimeout(s, 5200));
        return;
      }
      if (e.type === `law`) {
        ((a.innerHTML = `<div class="bfhead">時代が変わった！</div><div class="bfcard">${t ? cardHTML(t.id) : ``}</div><div class="bfreason">この法則が全員に効きます${n?.s.lawNext ? `（次は「${escapeHTML(getCard(n.s.lawNext).name)}」が${(n.s.lawAt ?? 0) + 1}周目から）` : ``}</div>`),
          playSound(`law`),
          document.body.appendChild(a));
        let e = !1,
          r = () => {
            e || ((e = !0), a.classList.add(`out`), setTimeout(() => this.nextBigFx(), 250));
          };
        (a.addEventListener(`click`, r), setTimeout(r, 4200));
        return;
      }
      let o = e.type === `fire` ? `発動！` : e.type === `miss` ? `不発` : `打ち消し！`,
        c = e.type === `cancel` ? e.text : e.text.split(`：`).slice(1).join(`：`) || e.text;
      ((a.innerHTML = `<div class="bfcard">${t ? miniCardHTML(t.id, { cost: !1 }) : ``}<div class="stamp">${o}</div></div>
        <div class="bfname">${t ? `「${escapeHTML(t.name)}」` : ``}<small>${escapeHTML(i)}</small></div><div class="bfreason">${e.type === `fire` ? `✓` : `✗`} ${escapeHTML(c)}</div>`),
        playSound(e.type === `fire` ? `res` : e.type === `cancel` ? `cancel` : `miss`));
    }
    document.body.appendChild(a);
    let c = !1,
      l = () => {
        c || ((c = !0), a.classList.add(`out`), setTimeout(() => this.nextBigFx(), 250));
      };
    (a.addEventListener(`click`, l), setTimeout(l, o));
  }
  coinAnim(e) {
    if (this.autoAll || this.online?.replaying) return;
    let t = (/コイン：([表裏→]+)/.exec(e)?.[1] ?? `表`).split(`→`),
      n = t.at(-1) === `表`;
    document.getElementById(`coinfx`)?.remove();
    let r = document.createElement(`div`);
    ((r.id = `coinfx`),
      (r.className = this.st.motion ? `` : `still`),
      (r.innerHTML = `<div class="coins">${t.map((e, t) => `<div class="coin3d" style="--d:${(t * 0.8).toFixed(1)}s"><div class="cface ${e === `表` ? `front` : `back`}">${e}</div></div>`).join(``)}</div>
      <div class="coinres ${n ? `ok` : `ng`}" style="--d:${(t.length * 0.8).toFixed(1)}s">${n ? `表！` : `裏…`}</div>`),
      document.body.appendChild(r),
      playSound(`coin`),
      t.length > 1 && setTimeout(() => playSound(`coin`), 800),
      setTimeout(
        () => {
          (r.classList.add(`out`), setTimeout(() => r.remove(), 350));
        },
        900 + t.length * 800,
      ));
  }
  bigPromptHTML(e) {
    let t = this.game,
      n = e,
      i = n.kind === `target` && n.purpose === `attack`,
      a = i ? this.attackFrom : n.src ? n.src : n.purpose === `poly_link` ? t.polyCard : n.purpose === `in_ion` ? IN_ION[t.inIonCard]?.id : t.curSrc,
      o = a ? getCard(a) : null,
      c = n.amount ?? 0,
      l =
        n.kind === `hand`
          ? n.purpose === `trash_opt`
            ? `手札の<b>いらないカード</b>（エントロピー以外）を1枚タップすると<b>破棄</b>します。破棄しないときは「選ばない」を押してください。`
            : n.purpose === `trash`
              ? `手札から<b>廃棄する</b>カードを1枚タップしてください。廃棄したカードはデッキから取り除かれ、もう使えません。`
              : n.purpose === `discard_pre`
                ? `手札から<b>捨て札にする</b>カードを1枚タップしてください。やめるときは「← 戻る」。`
                : `手札から<b>捨て札にする</b>カードを1枚タップしてください。`
          : i
            ? `攻撃する<b>相手のカード</b>をタップしてください（力${this.attackPow}）。`
            : n.purpose === `radiation`
              ? `【放射線】で<b>${c}ダメージ</b>を与える<b>相手の粒子</b>をタップしてください。`
              : n.purpose === `damage`
                ? `<b>${c}ダメージ</b>を与える相手のカードをタップしてください。`
                : n.purpose === `destroy`
                  ? `<b>破壊する</b>相手のカードをタップしてください。`
                  : n.purpose === `weaken`
                    ? `<b>効果をかける</b>相手のカードをタップしてください。`
                    : n.purpose === `buff`
                      ? `<b>力を+${c}する</b>自分のカードをタップしてください。`
                      : n.purpose === `source`
                        ? `<b>力を使う</b>自分の粒子をタップしてください（その力だけダメージ）。`
                        : n.purpose === `sourceJ`
                          ? `<b>力の分だけJを得る</b>自分の粒子をタップしてください。`
                          : n.purpose === `mass`
                            ? `<b>エネルギーに変える</b>自分の粒子をタップしてください（廃棄されます）。`
                            : n.purpose === `nova`
                              ? `<b>爆発させる</b>自分の粒子をタップしてください（廃棄されます）。`
                              : n.purpose === `zeno`
                                ? `<b>崩壊を止める</b>自分の粒子をタップしてください。`
                                : n.purpose === `decay`
                                  ? `<b>崩壊を早める</b>自分の【半減期】の粒子をタップしてください。`
                                  : n.purpose === `crit_up`
                                  ? `【臨界】の数字を<b>+${c}する</b>自分のカードをタップしてください（4まで）。`
                                  : n.purpose === `hot_down`
                                  ? `【高温】の数字を<b>−${c}する</b>自分のカードをタップしてください（6まで）。`
                                  : n.purpose === `bounce_opp`
                                  ? `<b>手札に戻す</b>相手の粒子をタップしてください。`
                                  : n.purpose === `in_ion`
                                  ? `<b>入れる</b>ビーカーをタップ（光っているものだけ）。新しく置くときは「新しいビーカー」。`
                                  : n.purpose === `in_gas`
                                  ? `<b>材料を使う</b>ビーカーをタップ（光っているものだけ）。自分のビーカーなら気体ができ、相手のビーカーなら材料が消えて1枚引く。`
                                  : n.purpose === `in_shield`
                                  ? `<b>耐久を+${c}する</b>自分のカードをタップしてください。`
                                  : n.purpose === `tmp_hp_grp`
                                  ? `<b>耐久を+1する</b>、官能基の付いた自分の物質をタップしてください（次の相手のターンの終わりまで）。`
                                  : n.purpose === `tmp_hp_chain`
                                  ? `<b>耐久を+する</b>自分の鎖をタップしてください（長さ2〜3は+1、長さ4以上は+2。次の相手のターンの終わりまで）。`
                                  : n.purpose === `in_rm`
                                  ? `<b>沈殿を取りのぞく</b>自分のビーカーをタップしてください。`
                                  : n.purpose === `in_lime`
                                  ? `<b>石灰石の粉を入れる</b>相手のビーカーをタップしてください。`
                                  : n.purpose === `poly_link`
                                  ? `<b>つなぐ</b>自分の鎖をタップしてください（光っているものだけ）。つながずに出すときは「新しく出す」。`
                                  : n.purpose === `poly_cut`
                                  ? `<b>切る</b>相手の鎖をタップしてください。`
                                  : n.purpose === `poly_heat`
                                  ? `<b>1ダメージを与える</b>相手のカードをタップしてください。`
                                  : n.purpose === `poly_stop`
                                  ? `<b>次のターンつなげなくする</b>相手の鎖をタップしてください。`
                                  : n.purpose === `poly_dexl`
                                  ? `<b>架橋を外す</b>相手の鎖をタップしてください。`
                                  : n.purpose === `poly_xl`
                                  ? `<b>架橋する</b>自分の鎖をタップしてください。`
                                  : n.purpose === `poly_block`
                                  ? `<b>つなぐ1本目</b>の自分の鎖をタップしてください。`
                                  : n.purpose === `poly_block2`
                                  ? `<b>つなぐ2本目</b>の自分の鎖をタップしてください。`
                                  : n.purpose === `poly_plast`
                                  ? `<b>受けるダメージを−1する</b>自分の鎖をタップしてください。`
                                  : n.purpose === `poly_stretch`
                                  ? `<b>力を+2する</b>自分の鎖をタップしてください。`
                                  : n.purpose === `poly_cf`
                                  ? `<b>炭素繊維にする</b>自分の鎖をタップしてください。`
                                  : n.purpose === `poly_over`
                                  ? `実験台が上限を超えました。<b>捨て札に送る</b>自分のカードをタップしてください。`
                                  : n.purpose === `retrigger`
                                    ? `<b>もう一度はたらかせる</b>自分のカードをタップしてください。`
                                    : n.purpose === `transform`
                                      ? `<b>変化させる</b>自分のカードをタップしてください。`
                                      : n.purpose === `observe`
                                        ? `<b>観測して確定させる</b>自分の粒子をタップしてください。`
                                        : n.purpose === `bounce`
                                          ? `<b>手札にもどす</b>自分のカードをタップしてください。`
                                          : n.purpose === `double`
                                            ? `<b>力を2倍にする</b>自分のカードをタップしてください。`
                                            : n.purpose === `flipown`
                                              ? `<b>極（N極・S極）を入れかえる</b>自分の磁石をタップしてください。`
                                              : n.purpose === `weaken`
                                                ? t.curActKey === `halve`
                                                  ? `<b>力を半分にする</b>相手のカードをタップしてください。`
                                                  : t.curActKey === `observe_opp`
                                                    ? `<b>観測して確定させる</b>相手の粒子をタップしてください。`
                                                    : `<b>力を−${c || 1}する</b>相手のカードをタップしてください。`
                                                : n.purpose === `pr_own`
                                                  ? `<b>圧力を+${c}する</b>自分のカードをタップしてください。`
                                                  : n.purpose === `pr_opp`
                                                    ? `<b>圧力を+${c}する</b>相手のカードをタップしてください。`
                                                    : n.purpose === `siphon`
                                                      ? `<b>圧力を${c}吸い取る</b>相手のカードをタップしてください（吸い取った圧力は自分の左端へ）。`
                                                      : n.purpose === `dam`
                                                        ? `<b>せき止める</b>相手のカードをタップしてください（次の流れで圧力が流れません）。`
                                                        : n.purpose === `depress`
                                                          ? `<b>圧力を抜いてJにする</b>自分のカードをタップしてください。`
                                                          : n.purpose === `shield`
                                                            ? `<b>シールドを+${c}する</b>自分のカードをタップしてください。`
                                                            : n.purpose === `lvup`
                                                              ? `<b>${c}段励起させる</b>自分の粒子をタップしてください。`
                                                              : n.purpose === `lvfrom`
                                                                ? `<b>準位を移す元</b>になる自分の粒子をタップしてください。`
                                                                : n.purpose === `lvupopp`
                                                                  ? `<b>${c}段励起させる</b>相手の粒子をタップしてください。`
                                                                  : n.purpose === `lvdown`
                                                                    ? `<b>準位を${c}段下げる</b>相手の粒子をタップしてください。`
                                                                    : n.purpose === `lvzero`
                                                                      ? `<b>基底状態（準位0）にもどす</b>相手の粒子をタップしてください。`
                                                                      : n.purpose === `discharge`
                                                                        ? `<b>放電で${c}ダメージ</b>を与える相手のカードをタップしてください。`
                                                                        : n.purpose === `swap`
                                                                          ? `<b>並びを入れかえる</b>カードの1枚目をタップしてください。`
                                                                          : n.purpose === `swap2`
                                                                            ? `<b>1枚目と入れかえる</b>カードをタップしてください。`
                                                                            : n.purpose === `flip`
                                                                              ? `<b>極（N極・S極）を入れかえる</b>相手の磁石をタップしてください。`
                                                                              : n.purpose === `entangle`
                                                                                ? `<b>もつれさせる</b>自分の【未確定】の粒子をタップしてください。`
                                                                                : `効果の対象にするカードをタップしてください。`,
      u = i ? `やめる` : n.purpose === `poly_link` ? `新しく出す` : n.purpose === `in_ion` ? `新しいビーカー` : n.purpose === `ec_metal` ? `1枚だけで置く` : `選ばない`;
    EC_PROMPT[n.purpose] && (l = EC_PROMPT[n.purpose].replace(`%`, c));
    return `<div class="bigprompt ${n.kind === `hand` ? `top` : `bottom`}">${o ? `<div class="bpcard">${miniCardHTML(o.id, { cost: !1 })}</div>` : ``}<div class="bptext"><div class="bptitle">${o ? `「${escapeHTML(o.name)}」${n.purpose === `poly_link` ? `をつなぐ` : n.purpose === `in_ion` ? `を入れる` : n.purpose === `ec_metal` ? `を出す` : `の${i ? `攻撃` : `効果`}`}` : `選んでください`}</div>
      ${o && !i ? `<div class="bpfx">${escapeHTML(o.text)}</div>` : ``}<div class="bpwhat">👉 ${l}${n.purpose === `in_ion` || this.rt ? this.inPendNote(n) : ``}</div></div><div class="bpbtns">${(n.ecHand ?? []).map((h) => `<button class="btn sub" data-a="ecpick" data-v="${h.k}">${escapeHTML(h.t)}</button>`).join(``)}${(n.kind === `hand` && n.purpose === `discard`) || n.noNew ? `` : `<button class="btn sub" data-a="skip">${n.kind === `hand` && n.purpose === `discard_pre` ? `← 戻る` : u}</button>`}${n.cancel ? `<button class="btn sub" data-a="pcancel">やめる</button>` : ``}</div></div>`;
  }
  firePop(e, t) {
    if (this.autoAll || this.online?.replaying) return;
    let n = document.getElementById(`firebox`);
    n || ((n = document.createElement(`div`)), (n.id = `firebox`), document.body.appendChild(n));
    let r = document.createElement(`div`);
    for (
      r.className = `firepop ${t}`,
        r.textContent = t === `cancel` ? `✗ 打ち消された　${e}` : e,
        n.appendChild(r);
      n.children.length > 3;
    )
      n.firstElementChild?.remove();
    (playSound(t === `fire` ? `res` : t === `cancel` ? `cancel` : `miss`),
      r.addEventListener(`click`, () => r.remove()),
      setTimeout(() => {
        (r.classList.add(`out`), setTimeout(() => r.remove(), 400));
      }, 5200));
  }
  bgmScene() {
    let e = this.game;
    return this.screen === `result` && e
      ? e.s.winner === this.me
        ? `win`
        : `lose`
      : this.screen === `battle` && e
        ? e.s.players.some((t) => t.dp >= e.s.params.target * 0.75)
          ? `late`
          : `battle`
        : `home`;
  }
  // 対戦画面などで、もう片方のラボの自分の番を小さい印で知らせる（押すと、そのラボの対戦にもどる）
  labMark() {
    let m = document.getElementById(`labturnmark`),
      on = this.screen !== `home` && this.otherLabState() === `turn`;
    if (!on) return void m?.remove();
    if (m) return;
    ((m = document.createElement(`button`)),
      (m.id = `labturnmark`),
      (m.className = `labturnmark`),
      (m.textContent = `${LB.LAB_INFO[LB.OTHER_LAB].icon} あなたの番`),
      (m.title = `${LB.LAB_INFO[LB.OTHER_LAB].name}で、あなたの番です`),
      m.addEventListener(`click`, () => this.goOtherLab(LB.OTHER_LAB, !0)),
      document.body.appendChild(m));
  }
  render() {
    keepNames([this.st?.nickname, ...(this.game?.s.players ?? []).map((p) => p.name), ...(this.room?.players ?? []).map((p) => p.name), ...(this.rpList ?? []).flatMap((r) => r.names ?? [])]);
    (this.screen === `home` && (this.checkOtherRooms(), this.checkInvites(), this.watchOtherLab()), this.labMark());
    let e =
        this.screen === `friends`
          ? this.friendsHTML()
          : this.screen === `replays`
            ? this.replaysHTML()
            : this.screen === `lobby`
              ? this.lobbyHTML()
              : this.screen === `room`
                ? this.roomHTML()
                : this.screen === `home`
                  ? this.homeHTML()
                  : this.screen === `settings`
                    ? this.settingsHTML()
                    : this.screen === `dex`
                      ? this.dexHTML()
                      : this.screen === `result`
                        ? this.resultHTML()
                        : this.screen === `ach`
                          ? this.achHTML()
                          : this.screen === `reform`
                            ? reformPageHTML()
                            : this.screen === `solid`
                            ? solidPageHTML()
                            : this.screen === `org`
                            ? orgPageHTML()
                            : this.screen === `poly`
                            ? polyPageHTML()
                            : this.screen === `inorg`
                            ? inorgPageHTML()
                            : this.screen === `echem`
                            ? echemPageHTML()
                            : this.screen === `kin`
                            ? kinPageHTML()
                            : this.screen === `sugar`
                            ? sugarPageHTML()
                            : this.battleHTML(),
      t =
        this.screen !== `home` && this.screen !== `battle`
          ? `<button class="backfab" data-a="goback" aria-label="もどる">← もどる</button>`
          : ``,
      n = replaceEmoji(e) + t + `<div id="modal-root"></div>`;
    if (n !== this.lastHtml || !this.root.firstChild) {
      let e = [];
      (this.root.querySelectorAll(`*`).forEach((t) => {
        if (t.scrollLeft || t.scrollTop) {
          let n = t.className,
            r = Array.from(this.root.querySelectorAll(`*`))
              .filter((e) => e.className === n)
              .indexOf(t);
          e.push([n, r, t.scrollLeft, t.scrollTop]);
        }
      }),
        this.screen === `battle` && this.lastDrawn === `battle` ? patchHTML(this.root, n) : (this.root.innerHTML = n),
        (this.lastDrawn = this.screen),
        (this.lastHtml = n),
        (this.lastModalHtml = null));
      for (let [t, n, r, i] of e) {
        let e = Array.from(this.root.querySelectorAll(`*`)).filter((e) => e.className === t)[n];
        e && ((e.scrollLeft = r), (e.scrollTop = i));
      }
    } else this.root.querySelectorAll(`.drop`).forEach((e) => e.classList.remove(`drop`));
    if (
      (this.practiceOpen && this.screen === `home`
        ? ((this.modal = this.practiceHTML()), this.renderModal())
        : (this.practiceOpen &&= !1),
      this.specOpen && this.screen === `home`
        ? ((this.modal = this.spectateSheetHTML()), this.renderModal())
        : (this.specOpen &&= !1),
      this.fitScreen(),
      playBgm(this.bgmScene()),
      this.screen !== `battle` &&
        ((this.fxQ.length = 0),
        (this.fxRects.length = 0),
        document.querySelectorAll(`.fxpop,.card.ghost`).forEach((e) => e.remove())),
      this.screen === `battle` &&
        requestAnimationFrame(() => {
          document.querySelectorAll(`[data-a="unit"]`).forEach((e) => {
            let t = e.getBoundingClientRect();
            t.width > 0 && this.lastRects.set(Number(e.dataset.v), t);
          });
        }),
      this.screen === `result` && this.game?.s.finished && !this.confettiFor.has(this.game))
    ) {
      if ((this.confettiFor.add(this.game), this.series?.done && !this.series.shown)) {
        this.series.shown = !0;
        let e = this.series;
        setTimeout(() => void showSeriesChampion(e, this.me), 1600);
      }
      (this.game.s.winner === this.me &&
        (this.confetti(),
        this.buzz([60, 40, 60, 40, 160]),
        this.st.motion && (fxFireworks(8), setTimeout(() => this.confetti(), 1800))),
        this.st.motion &&
          document
            .querySelectorAll(`.result .rp`)
            .forEach((e) => countUp(e, Number(e.textContent?.replace(/\D/g, ``) || 0))));
    }
    if ((this.renderModal(), this.pending?.kind === `opp`)) {
      let e = this.game,
        t = this.pending.cands
          .map((t) => `<button class="btn" data-a="pickopp" data-v="${t}">${escapeHTML(e.p(t).name)}</button>`)
          .join(``),
        n = e.curSrc ? getCard(e.curSrc) : null;
      ((this.modal = `<div class="sheet" data-nodismiss>${n ? `<div class="bpcard" style="display:flex;justify-content:center">${miniCardHTML(n.id, { cost: !1 })}</div><h2>「${escapeHTML(n.name)}」の効果</h2><p class="small">${escapeHTML(n.text)}</p>` : `<h2>相手を選ぶ</h2>`}<p>👉 <b>${this.pending.purpose === `junk` ? `いらないカードを渡す相手` : this.pending.purpose === `ent` || this.pending.purpose === `entropy` ? `エントロピーを移す相手` : this.pending.purpose === `cool` ? `冷やす相手` : this.pending.purpose === `heat` ? `温める相手` : `効果の相手`}</b>を選んでください。</p>${this.pending.purpose === `cool` || this.pending.purpose === `heat` ? this.pending.cands.map((t) => `<p class="small"><b>${escapeHTML(e.p(t).name)}</b></p>` + this.previewListHTML(e.phasePreview(e.s.temp, e.p(t), this.pending.purpose === `cool` ? -3 : 3))).join(``) : ``}<div class="acts">${t}</div></div>`),
        this.renderModal());
    }
    // 無機：入れ先を選んでいるときの線（描き終わってから、場所を測る）
    requestAnimationFrame(() => this.inLines());
  }
  opt(e, t, n, r) {
    return `<button class="${r ? `on` : ``}" data-a="${e}" data-v="${t}">${n}</button>`;
  }
  practiceHTML() {
    let e = this.setup,
      t = (e, t, n) =>
        `<div class="seg">${t.map(([t, r]) => `<button class="${n === t ? `on` : ``}" data-a="${e}" data-v="${t}">${r}</button>`).join(``)}</div>`,
      n = savedGameInfo();
    return `<div class="sheet practicesheet"><h2><span class="ico">${iconSVG(`flask`)}</span>一人で練習</h2>
        <div class="small">人数</div>${t(
          `players`,
          [
            [`2`, `2人`],
            [`3`, `3人`],
            [`4`, `4人`],
          ],
          String(e.players),
        )}
        <div class="small">対戦の形式</div>${t(
          `series`,
          e.players === 2
            ? [
                [`1`, `1回勝負`],
                [`2`, `2勝先取`],
                [`3`, `3勝先取`],
              ]
            : [
                [`1`, `1回勝負`],
                [`2`, `全3戦`],
                [`3`, `全5戦`],
              ],
          String(e.series),
        )}
        ${e.series > 1 ? `<p class="small">${e.players === 2 ? `先に${e.series}勝したほうが優勝（最大${2 * e.series - 1}戦）。` : `${2 * e.series - 1}戦すべて戦い、順位点の合計で優勝を決めます。`}同じ分野は1回だけ。1戦目の分野はルーレット、2戦目からは前の対戦で下位だった人が選びます。</p>` : ``}
        ${this.series && !this.series.done ? `<button class="btn gold" style="width:100%;margin-bottom:8px" data-a="seriesnext">🏆 先取戦の続き（第${this.series.games.length + 1}戦）</button>` : ``}
        <div class="small">コンピューターの強さ</div>
        <div class="tier"><input type="range" id="tier" min="1" max="${levelCount(e.field)}" step="1" value="${Math.min(e.tier, levelCount(e.field))}"><b id="tier-v">Lv.${Math.min(e.tier, levelCount(e.field))} ${levelTitles(levelCount(e.field), e.field)[Math.min(e.tier, levelCount(e.field)) - 1]}</b></div>
        <p class="small">強さの段階の数は分野ごとにちがいます（学習が進んだ分野から増えます）。</p>
        <p class="small">相手のコンピューターは、その分野の研究者です。</p>
        <div class="small">対戦の分野</div>${this.fieldPickHTML(e.field, FIELD_CHOICES.filter(([t]) => t === `random` || fieldsForPlayers(e.players).includes(t)))}${FIELDS.some((t) => t.players && t.players !== e.players) ? `<p class="small">${FIELDS.filter((t) => t.players).map((e) => e.name).join(`・`)}は${FIELDS.find((e) => e.players).players}人対戦だけで選べます。</p>` : ``}
        ${FIELD_TUTORIALS[e.field] ? `<button class="btn sub mini-btn" data-a="ftut" data-v="${e.field}">📘 ${escapeHTML(FIELD_NAMES[e.field])}のチュートリアル</button>` : ``}
        ${n ? `<button class="btn gold" style="width:100%;margin-bottom:8px" data-a="resume"><span class="ico">${iconSVG(`play`)}</span>続きから（${n.round}周目・${n.players}人）</button>` : ``}
        <button class="btn${n ? ` sub` : ``}" style="width:100%" data-a="start"><span class="ico">${iconSVG(`play`)}</span>${n ? `新しくはじめる` : `はじめる`}</button>
      <button class="btn sub" style="width:100%;margin-top:8px" data-a="practiceclose">とじる</button></div>
`;
  }
  homeHTML() {
    // 扇のカード：ラボごとの大発見（大合成）を名前で探す（分野ごとに1枚。lab-split2【2】）。枚数が多いときは間をつめて、幅に収める
    let fan = LB.THIS_LAB.fan.map((nm) => ALL_DISCOVERY_IDS.find((id) => getCard(id)?.name === nm)).filter(Boolean),
      mid = (fan.length - 1) / 2,
      gap = fan.length > 7 ? 22 : 34,
      rot = fan.length > 7 ? 4.5 : 7;
    let e = this.setup,
      t = fan
        .map((e, t) =>
          miniCardHTML(e, {
            recipe: !1,
            style: `--w:74px;transform:translateX(${((t - mid) * gap).toFixed(1)}px) rotate(${((t - mid) * rot).toFixed(1)}deg) translateY(${(Math.abs(t - mid) * 5).toFixed(1)}px);z-index:${20 - Math.round(Math.abs(t - mid) * 2)}`,
          }),
        )
        .join(``),
      n = !tutorialDone(),
      i = savedGameInfo(),
      a = currentTitle();
    return `<div class="home"><div class="logo">${APP_NAME}</div><p class="tag">${APP_TAG}</p>${a ? `<p class="hometitle">🏅 ${escapeHTML(this.st.nickname.trim() || `あなた`)}　<b>${escapeHTML(a)}</b></p>` : ``}

      ${this.isStandalone() ? `` : `<button class="homeinstall" data-a="install" title="ホーム画面に追加">${iconSVG(`phone`, 14)}<span>アプリにする</span></button>`}
      <div class="fan-deco${fan.length > 7 ? ` many` : ``}">${t}</div>
      ${n ? `<button class="btn gold first-guide" data-a="guide" data-v="0" data-home="1"><span class="ico">${iconSVG(`cap`)}</span>はじめての方は「遊び方」から</button>` : ``}
      <div class="practice"><button class="btn bigplay" data-a="${i ? `resume` : `start`}"><span class="ico">${iconSVG(`play`)}</span>${i ? `続きから（${i.round}周目）` : `一人で練習`}</button>
        <button class="btn sub setupbtn" data-a="practice"><span>${e.players}人・Lv.${e.tier}・${escapeHTML(FIELD_CHOICES.find((t) => t[0] === e.field)?.[1] ?? `おまかせ`)}${e.opp === `auto` ? `` : `・${escapeHTML(researcherById(e.opp)?.name ?? ``)}`}</span><small>設定を変える ▾</small></button></div>
      ${this.otherRooms
        .filter((e) => e.code !== lastRoomCode())
        .map(
          (e) =>
            `<button class="btn gold" style="width:100%;margin:6px 0" data-a="rejoinx" data-v="${escapeHTML(e.code)}"><span class="ico">${iconSVG(`globe`)}</span>オンライン対戦にもどる（${escapeHTML(LB.THIS_LAB.name)}・別の端末で対戦中・合言葉 ${escapeHTML(e.code)}）</button>`,
        )
        .join(``)}
      ${this.invites.map((e) => `<div class="invrow"><button class="btn gold" data-a="invjoin" data-v="${escapeHTML(e.code)}"><span class="ico">${iconSVG(`globe`)}</span>${escapeHTML(e.fromName)}さんの部屋に入る（招待・${e.lab === LB.LAB ? `` : `${LB.LAB_INFO[e.lab].icon} `}${escapeHTML(LB.LAB_INFO[e.lab ?? LB.LAB].name)}${FIELD_NAMES[e.field] ? `・${escapeHTML(FIELD_NAMES[e.field])}` : ``}）</button><button class="btn sub" data-a="invno" data-v="${escapeHTML(e.code)}" title="招待を消す">×</button></div>`).join(``)}
      ${lastRoomCode() ? `<button class="btn gold" style="width:100%;margin:6px 0" data-a="rejoin"><span class="ico">${iconSVG(`globe`)}</span>オンライン対戦にもどる（合言葉 ${escapeHTML(lastRoomCode())}）</button>` : ``}
      <div class="menu"><button class="btn sub" data-a="goto" data-v="lobby"><span class="ico">${iconSVG(`globe`)}</span>オンライン対戦</button>
        <button class="btn sub newsbtn" data-a="goto" data-v="friends"><span class="ico">${iconSVG(`globe`)}</span>友達${this.friends.some((e) => e.incoming) ? `<span class="dot"></span>` : ``}</button>
        <button class="btn sub" data-a="goto" data-v="dex"><span class="ico">${iconSVG(`dex`)}</span>図鑑</button>
        <button class="btn sub newsbtn" data-a="news"><span class="ico">${iconSVG(`news`)}</span>お知らせ${hasUnreadNews() ? `<span class="dot"></span>` : ``}</button>
        <button class="btn sub" data-a="goto" data-v="ach"><span class="ico">${iconSVG(`medal`)}</span>実績・称号</button>
        <button class="btn sub" data-a="guide" data-v="0" data-home="1"><span class="ico">${iconSVG(`cap`)}</span>遊び方</button>
        <button class="btn sub" data-a="tutorial"><span class="ico">${iconSVG(`pad`)}</span>練習対戦（案内つき）</button>
        <button class="btn sub" data-a="spectate"><span class="ico">${iconSVG(`robot`)}</span>CPU同士の観戦</button>
        <button class="btn sub" data-a="replays"><span class="ico">${iconSVG(`news`)}</span>対戦の記録（リプレイ）</button>
        <button class="btn sub" data-a="goto" data-v="settings"><span class="ico">${iconSVG(`gear`)}</span>設定</button></div>
      ${this.labSwitchHTML()}
      <p class="small verline">版：2026-12-26 12:44</p></div>`;
  }
  // もう片方のラボへ移る。練習の途中なら保存し、オンラインの途中なら、番を見守るための情報を端末に残す
  //   resume：対戦画面の「あなたの番」の印から移ったときだけ、すぐ続きの対戦へ（ほかは、いつも移った先のメニュー。lab-sugar2【0】）
  goOtherLab(lab = LB.OTHER_LAB, resume = !1) {
    try {
      this.game && !this.online && !this.tut && !this.spectate && this.saveGame();
      let o = this.online,
        g = this.game;
      if (o && g && !g.s.finished && o.myIdx !== void 0)
        LB.saveRoomWatch(LB.LAB, {
          code: o.code,
          me: o.myIdx,
          order: [...g.s.order],
          out: g.s.players.filter((p) => p.surrendered).map((p) => p.idx),
          cur: g.cur.idx,
          seq: o.applied ?? 0,
        });
      else if (!lastRoomCode()) LB.saveRoomWatch(LB.LAB, null);
    } catch {}
    resume && LB.otherLabBusy(lab, RULES_VERSION) && LB.setLabIntent({ resume: 1 });
    LB.switchLab(lab);
  }
  // もう片方のラボの状態：null（なし）・busy（対戦中）・turn（オンラインで自分の番）
  otherLabState() {
    let w = LB.loadRoomWatch(LB.OTHER_LAB);
    if (w && w.cur === w.me && !w.over) return `turn`;
    return LB.otherLabBusy(LB.OTHER_LAB, RULES_VERSION) ? `busy` : null;
  }
  // もう片方のラボの部屋を見守る：前に読んだ所から後の記録だけを読み、だれの番かを進める（30秒に1回まで。部屋の一覧の確認と同じくらい）
  async watchOtherLab() {
    let w = LB.loadRoomWatch(LB.OTHER_LAB);
    if (!w || w.over || !navigator.onLine || Date.now() - (this.watchAt ?? 0) < 3e4) return;
    this.watchAt = Date.now();
    try {
      let before = this.otherLabState(),
        rows = await fetchActionsAfter(w.code, w.seq ?? 0);
      for (let r of rows) {
        let p = r.payload ?? {};
        ((w.seq = Math.max(w.seq ?? 0, r.seq)),
          p.t === `void` || p.t === `over` ? (w.over = !0) : p.t === `surrender` && p.who !== void 0 ? w.out.includes(p.who) || w.out.push(p.who) : p.t === `end` && p.who !== void 0 && (w.cur = LB.nextTurn(w.order, w.out, p.who)));
      }
      (LB.saveRoomWatch(LB.OTHER_LAB, w), this.otherLabState() !== before && (this.screen === `home` ? this.render() : this.labMark()));
    } catch {}
  }
  // メニューのいちばん下：もう片方のラボへ（lab-split2【2】【2の2】）。もう片方に途中の対戦があれば「対戦中」、オンラインで自分の番なら「あなたの番」
  labSwitchHTML() {
    let o = LB.LAB_INFO[LB.OTHER_LAB],
      st = this.otherLabState?.() ?? null;
    return `<button class="btn sub labswitch" data-a="labswitch" data-v="${o.id}"><span class="ico labico">${o.icon}</span>${o.name}へ${st ? `<span class="labst${st === `turn` ? ` turn` : ``}">${st === `turn` ? `あなたの番` : `対戦中`}</span>` : ``}</button>`;
  }
  needName() {
    return !this.st.nickname.trim() && (this.toast(`先に設定でユーザー名を決めてください`), !0);
  }
  async makeRoom() {
    if (!this.needName())
      try {
        let e =
          this.roomMode === `friends`
            ? [...this.friendSel].filter((e) =>
                this.friends.some((t) => t.uid === e && t.status === `accepted`),
              )
            : [];
        if (this.roomMode === `friends` && !e.length) {
          this.toast(`招待する友達を選んでください`);
          return;
        }
        if (e.length > 3) {
          this.toast(`招待できるのは3人までです（部屋は4人まで）`);
          return;
        }
        let t = await createRoom(
          this.st.nickname.trim(),
          `${Date.now()}-${Math.random()}|field=${this.setup.field}|time=${this.timeLimitSel}|series=${this.onlineSeriesSel}|ver=${RULES_VERSION}|lab=${LB.LAB}`,
        );
        if ((await this.enterRoom(t), e.length))
          try {
            let n = await inviteFriends(t, e);
            this.toast(`${n}人の友達を招待しました。友達のメニューにこの部屋が出ます`);
          } catch (e) {
            this.toast(escapeHTML(e.message));
          }
      } catch (e) {
        this.toast(escapeHTML(e.message));
      }
  }
  async enterRoom(e) {
    if (!this.needName()) {
      if (!/^\d{4}$/.test(e)) this.toast(`合言葉は4けたの数字です`);
      else
        try {
          // もう片方のラボの部屋なら、移って入るかを聞く（lab-split2【7】）
          let pre = await fetchRoom(e).catch(() => null),
            pl = pre ? LB.labOfSeed(pre.seed) : LB.LAB;
          if (pre && pl !== LB.LAB) {
            let f = /\|field=([^|]+)/.exec(pre.seed)?.[1],
              fn = FIELD_NAMES[f] ?? ``;
            this.openModal(
              `<div class="sheet"><h2>${LB.LAB_INFO[pl].icon} ${escapeHTML(LB.LAB_INFO[pl].name)}の部屋です</h2><p>この部屋は${fn ? `${escapeHTML(fn)}（${escapeHTML(LB.LAB_INFO[pl].name)}）` : escapeHTML(LB.LAB_INFO[pl].name)}です。${escapeHTML(LB.LAB_INFO[pl].name)}に移って入りますか？</p><p class="small">今のラボの途中の対戦は、そのまま残ります。</p><div class="acts"><button class="btn sub" data-a="close">やめる</button><button class="btn" data-a="labjoin" data-v="${escapeHTML(e)}">移って入る</button></div></div>`,
            );
            return;
          }
          let t = await joinRoom(e, this.st.nickname.trim());
          if ((/\|ver=([^|]+)/.exec(t.seed)?.[1] ?? ``) !== RULES_VERSION) {
            this.toast(
              `この部屋は、ちがう版のアプリで作られています。全員がアプリを読み込み直して、新しい部屋を作ってください。`,
              !0,
            );
            return;
          }
          let n = lastRoomCode();
          (n && n !== e && voidRoom(n, clientId()).catch(() => {}), this.leaveOnline(), rememberRoom(e));
          let r = new OnlineRoom(t);
          ((r.ensureDeck = (e) => this.ensureDeck(e)),
            (this.online = r),
            (r.onRoom = (e) => {
              e.status === `playing` ? this.beginOnline(r) : this.screen === `room` && this.render();
            }),
            (r.onChange = () => this.onOnlineChange()),
            (r.onApplied = (e, t) => this.onOnlineApplied(e, t.cid)),
            r.listen(),
            this.startRoomPoll(r),
            (this.screen = `room`),
            this.render(),
            t.status === `playing` && (await this.beginOnline(r)));
        } catch (e) {
          this.toast(escapeHTML(e.message));
        }
    }
  }
  async beginOnline(e) {
    if (e.starting || e.game || this.online !== e) return;
    ((e.starting = !0),
      this.stopRoomPoll(),
      this.ais.clear(),
      (this.newAch = []),
      (this.tut = null),
      (this.undoSnap = null),
      this.seenUids.clear(),
      this.oppClosed.clear());
    let t;
    ((e.askPref = async (t, n, r) => (
      e.series &&
        e.series.games.length === 0 &&
        (await showFieldRoulette(
          e.series.nextField,
          `${e.series.n === 2 ? `${e.series.need}勝先取` : `全${seriesMaxGames(e.series)}戦`} スタート！`,
          fieldsForPlayers(e.series.n),
        )),
      askTurnPreference(t, n, r)
    )),
      (e.showOrder = async (t, n, r) => {
        (await showOrderRoulette(t, n, r), e.series && (await showSeriesScore(e.series, e.series.nextField)));
      }),
      (e.askFac = (e) => askFactionPreference(e)),
      (e.showFac = (e, t, n) => showFactionRoulette(e, t, n)),
      (e.onNewGame = (t, n) => this.onNextOnlineGame(e, t, n)));
    try {
      t = await e.startGame(() => new HumanDecider(this));
    } catch (t) {
      ((e.starting = !1), this.toast(escapeHTML(t.message)), this.startRoomPoll(e));
      return;
    }
    ((t.onEvent = (t) => {
      e.replaying || this.onGameEvent(t);
    }),
      (t.stepHook = (e, t) => this.showStep(e, t)),
      (t.onFx = (e) => this.queueFx(e)),
      (this.game = e.game ?? t),
      (this.series = e.series),
      (this.me = e.myIdx),
      (this.fxFeed = []),
      (this.screen = this.game.s.finished ? `result` : `battle`),
      this.render(),
      e.markLive(),
      !e.replaying &&
        this.game === t &&
        t.s.round === 0 &&
        t.s.curPos === 0 &&
        this.playVs()
          .then(() => this.announceThemes())
          .then(() => {
            this.game === t && t.cur.idx === this.me && !t.s.finished && this.myTurnAlert();
          }),
      this.resumeBetween(e),
      this.netTimer !== null && clearInterval(this.netTimer));
    let n = 0;
    this.netTimer = window.setInterval(() => this.netTick(e, ++n), 1e3);
  }
  onNextOnlineGame(e, t, n) {
    ((t.onEvent = (t) => {
      e.replaying || this.onGameEvent(t);
    }),
      (t.stepHook = (e, t) => this.showStep(e, t)),
      (t.onFx = (e) => this.queueFx(e)));
    let r = () => {
      (this.clearReplayView(),
        (this.game = t),
        this.seenUids.clear(),
        this.oppClosed.clear(),
        (this.undoSnap = null),
        (this.fxFeed = []));
    };
    e.replaying
      ? (r(), (this.screen = `battle`))
      : (async () => {
          let i = e.series;
          (await showOrderRoulette(i.names, n.prefs, { order: n.order, steps: n.steps }),
            n.factions && (await showFactionRoulette(i.names, n.facPrefs, { fac: n.factions, spin: n.facSpin })),
            await showSeriesScore(i, n.field),
            r(),
            (this.screen = `battle`),
            this.render(),
            await this.playVs(),
            await this.announceThemes(),
            this.game === t && t.cur.idx === this.me && !t.s.finished && this.myTurnAlert(),
            (e.holdCpu = !1),
            e.driveCpu());
        })();
  }
  async betweenOnline(e, t, n, r) {
    let i = e.series;
    if (!i) return;
    let a = i.games[i.games.length - 1]?.ranking[i.n - 1] ?? 0;
    (r || (await askSeriesField(i, i.names[a], !1, n)), (i.nextField = n));
    let o = e.myIdx >= 0 ? await askTurnPreference(i.n, seatStartJ(i.n, { fieldsFixed: [n] }), 15) : null,
      fp = e.myIdx >= 0 && n === `solid` && i.n === 2 ? await askFactionPreference(15) : null;
    await e.betweenGames(t, n, o, fp);
  }
  resumeBetween(e) {
    let t = e.series;
    if (!t || t.done || !e.game?.s.finished) return;
    let n = [...e.rows.values()].map((e) => e.payload).find((t) => t.t === `spick` && t.k === e.gameIdx + 1);
    n && this.betweenOnline(e, n.k, n.field, !0);
  }
  onOnlineChange() {
    let e = this.game;
    if (e?.s.voided && this.screen === `battle`) {
      (forgetRoom(),
        document.getElementById(`absentbar`)?.remove(),
        this.leaveOnline(),
        (this.game = null),
        (this.screen = `home`),
        this.render(),
        this.openModal(
          `<div class="sheet"><h2>この対戦は終わりました</h2><p>どちらかが新しいオンライン対戦を始めたので、この対戦は<b>勝ち負けなし</b>で終わりました。</p><div class="acts"><button class="btn" data-a="close">OK</button></div></div>`,
        ));
      return;
    }
    e &&
      e.s.finished &&
      this.screen === `battle` &&
      (playSound(e.s.winner === this.me ? `win` : `lose`),
      (this.screen = `result`),
      recordGame(e.s.winner === this.me, `online`),
      this.storeReplay(e, `online`),
      this.sendRecord(e, `online`),
      this.markOver(),
      this.afterGame(!0));
    let t = this.online,
      n = t?.series;
    if (t && n && e?.s.finished && !n.done && t.isHost && !t.replaying && !this.pickSent.has(t.gameIdx)) {
      let e = lastPlaceOf(n);
      e >= t.room.players.length &&
        (this.pickSent.add(t.gameIdx),
        setTimeout(
          () =>
            void t.send({
              t: `spick`,
              k: t.gameIdx + 1,
              field: pickSeriesField(n, researcherById(n.rids[e] ?? ``)?.field ?? null),
              cpu: e,
            }),
          2500,
        ));
    }
    this.render();
  }
  onOnlineApplied(e, t) {
    if (
      (e.t === `spick` &&
        this.online &&
        !this.online.replaying &&
        this.betweenOnline(this.online, e.k, e.field, t === clientId() && e.cpu === void 0),
      e.t === `research` && t === clientId() && e.cpu === void 0 && this.online && !this.online.replaying)
    ) {
      let t = e.ia,
        n = e.ib,
        r = mergedIdOf(t, n),
        i = recordFind(t, n, r);
      (this.showResearchResult(t, n, r, i), this.announceAch(checkAchievements()));
    }
    e.t === `end` &&
      this.game &&
      this.game.cur.idx === this.me &&
      !this.game.s.finished &&
      !this.online?.replaying &&
      this.myTurnAlert();
  }
  titleBlink = null;
  missedTurn = !1;
  myTurnAlert() {
    if ((playSound(`myturn`), this.buzz([160, 80, 160]), document.hidden)) {
      if (((this.missedTurn = !0), this.titleBlink === null)) {
        let e = document.title,
          t = !1;
        this.titleBlink = window.setInterval(() => {
          ((t = !t), (document.title = t ? `🔔 あなたのターンです！` : e));
        }, 900);
        let n = () => {
          document.hidden ||
            (document.removeEventListener(`visibilitychange`, n),
            this.titleBlink !== null && (clearInterval(this.titleBlink), (this.titleBlink = null)),
            (document.title = e),
            this.missedTurn &&
              this.game &&
              this.online &&
              this.game.cur.idx === this.me &&
              !this.game.s.finished &&
              this.whenStageFree(() => {
                (playSound(`myturn`), showMyTurn(this.st.motion, void 0, !0));
              }),
            (this.missedTurn = !1));
        };
        document.addEventListener(`visibilitychange`, n);
      }
    } else this.whenStageFree(() => void showMyTurn(this.st.motion, void 0, !!this.online));
  }
  roomPoll = null;
  startRoomPoll(e) {
    (this.stopRoomPoll(),
      (this.roomPoll = window.setInterval(() => {
        this.online === e && !e.game ? e.refreshRoom().catch(() => {}) : this.stopRoomPoll();
      }, 2e3)));
  }
  stopRoomPoll() {
    this.roomPoll !== null && (clearInterval(this.roomPoll), (this.roomPoll = null));
  }
  leaveOnline() {
    (this.stopRoomPoll(),
      this.netTimer !== null && (clearInterval(this.netTimer), (this.netTimer = null)),
      (this.online &&= (this.online.close(), null)));
  }
  async loadFriends(e = !1) {
    if (!this.friendsLoaded || e) {
      try {
        ((this.friends = await fetchFriends()), (this.friendsLoaded = !0));
      } catch (e) {
        this.toast(escapeHTML(e.message));
      }
      for (let e of [...this.friendSel])
        this.friends.some((t) => t.uid === e && t.status === `accepted`) || this.friendSel.delete(e);
      this.render();
    }
  }
  async doFriendRequest() {
    try {
      let e = await requestFriend(this.friendName);
      (this.toast(
        e === `accepted`
          ? `友達になりました`
          : e === `already`
            ? `もう友達です`
            : `申請を送りました。相手が承認すると友達になります`,
      ),
        (this.friendName = ``),
        await this.loadFriends(!0));
    } catch (e) {
      this.toast(escapeHTML(e.message));
    }
  }
  checkInvites() {
    !navigator.onLine ||
      !w() ||
      Date.now() - this.invAt < 2e4 ||
      ((this.invAt = Date.now()),
      (async () => {
        let e = await fetchInvites(),
          t = [];
        for (let n of e) {
          if (t.some((e) => e.code === n.code)) continue;
          let e = null;
          try {
            e = await fetchRoom(n.code);
          } catch {
            continue;
          }
          e && e.status === `waiting` && e.players.length < 4
            ? t.push({ code: n.code, fromName: n.fromName, lab: LB.labOfSeed(e.seed), field: /\|field=([^|]+)/.exec(e.seed)?.[1] })
            : deleteInvite(n.code);
        }
        let n = t.map((e) => e.code).join() !== this.invites.map((e) => e.code).join();
        this.invites = t;
        let r = !1;
        try {
          let e = await fetchFriends(),
            t = (e) => e.map((e) => e.uid + e.status + +!!e.incoming).join();
          ((r = t(e) !== t(this.friends)), (this.friends = e), (this.friendsLoaded = !0));
        } catch {}
        (n || r) && this.screen === `home` && this.render();
      })());
  }
  friendPickHTML() {
    let e = this.friends.filter((e) => e.status === `accepted`);
    return w()
      ? e.length
        ? `<p class="small">招待する友達を選んでください（3人まで）。選んだ友達のメニューに部屋が出て、合言葉を打たずに入れます。</p>
      <div class="opts">${e.map((e) => this.opt(`fsel`, e.uid, `${this.friendSel.has(e.uid) ? `✓ ` : ``}${escapeHTML(e.name)}`, this.friendSel.has(e.uid))).join(``)}</div>`
        : `<p class="small">まだ友達がいません。メニューの「友達」から、ユーザー名で申請してください。</p><button class="btn sub" data-a="goto" data-v="friends">友達の画面へ</button>`
      : `<p class="small">友達を招待するには、ログインしてください。</p>`;
  }
  friendsHTML() {
    let e = this.friends.filter((e) => e.incoming),
      t = this.friends.filter((e) => e.status === `accepted`),
      n = this.friends.filter((e) => e.status === `pending` && !e.incoming);
    return w()
      ? `<div class="page"><h1>👥 友達</h1>
      <div class="panel"><h2>友達を追加</h2><p class="small">相手のユーザー名を入れて申請します。相手が承認すると友達になります。</p>
        <input class="field-input" id="friendname" maxlength="12" placeholder="相手のユーザー名" value="${escapeHTML(this.friendName)}"><div style="height:8px"></div>
        <button class="btn" style="width:100%" data-a="freq">申請する</button></div>
      ${e.length ? `<div class="panel"><h2>届いた申請（${e.length}）</h2>${e.map((e) => `<div class="info cpurow">${escapeHTML(e.name)}<span><button class="btn" data-a="fyes" data-v="${escapeHTML(e.uid)}">承認</button> <button class="btn sub" data-a="fno" data-v="${escapeHTML(e.uid)}">断る</button></span></div>`).join(``)}</div>` : ``}
      <div class="panel"><h2>友達（${t.length}）</h2>${t.length ? t.map((e) => `<div class="info cpurow">${escapeHTML(e.name)}<button class="btn sub" data-a="fdel" data-v="${escapeHTML(e.uid)}">外す</button></div>`).join(``) : `<p class="small">まだいません。</p>`}</div>
      ${n.length ? `<div class="panel"><h2>送った申請（承認待ち）</h2>${n.map((e) => `<div class="info cpurow">${escapeHTML(e.name)}<button class="btn sub" data-a="fdelok" data-v="${escapeHTML(e.uid)}">取り消す</button></div>`).join(``)}</div>` : ``}
      <p class="small">部屋を作るとき「友達を招待して作る」を選ぶと、選んだ友達のメニューに部屋が出ます。</p>
      <button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`
      : `<div class="page"><h1>👥 友達</h1><p>友達のしくみを使うには、ログインしてください。</p><button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`;
  }
  lobbyHTML() {
    return `<div class="page"><h1>🌐 オンライン対戦</h1>
      <div class="nickrow"><span>あなたの名前：<b>${escapeHTML(this.st.nickname || `（未設定）`)}</b></span><button class="btn sub" data-a="renameuser">変える</button></div>
      <p class="small">本名は使わないでください。対戦相手と図鑑に表示されます。</p>
      <div class="tabs"><button class="${this.lobbyTab === `make` ? `on` : ``}" data-a="lobbytab" data-v="make">部屋を作る</button><button class="${this.lobbyTab === `join` ? `on` : ``}" data-a="lobbytab" data-v="join">部屋に入る</button></div>
      ${
        this.lobbyTab === `make`
          ? `<div class="panel"><div class="small">部屋の作り方</div><div class="opts">${this.opt(`roommode`, `code`, `合言葉で作る`, this.roomMode === `code`)}${this.opt(`roommode`, `friends`, `友達を招待して作る`, this.roomMode === `friends`)}</div>
        ${this.roomMode === `code` ? `<p class="small">4けたの合言葉が出ます。友人に伝えて入ってもらおう（2〜4人）。</p>` : this.friendPickHTML()}
        <div class="small">対戦の分野</div>${this.fieldPickHTML(this.setup.field, FIELD_CHOICES)}${FIELDS.some((e) => e.players) ? `<p class="small">${FIELDS.filter((e) => e.players).map((e) => e.name).join(`・`)}は2人対戦だけです。</p>` : ``}
        <div class="small">対戦の形式</div><div class="opts">${[
          [`1`, `1回勝負`],
          [`2`, `2勝先取`],
          [`3`, `3勝先取`],
        ]
          .map(([e, t]) => this.opt(`oseries`, e, t, String(this.onlineSeriesSel) === e))
          .join(``)}</div>
        ${this.onlineSeriesSel > 1 ? `<p class="small">2人なら先に${this.onlineSeriesSel}勝で優勝。3〜4人なら全${2 * this.onlineSeriesSel - 1}戦の順位点の合計。同じ分野は1回だけ、下位の人が次の分野を選びます。</p>` : ``}
        <div class="small">ターンの制限時間</div><div class="opts">${[
          [`0`, `なし`],
          [`120`, `120秒`],
          [`180`, `180秒`],
        ]
          .map(([e, t]) => this.opt(`tlimit`, e, t, String(this.timeLimitSel) === e))
          .join(``)}</div>
        <button class="btn" style="width:100%" data-a="mkroom"><span class="ico">${iconSVG(`plus`)}</span>部屋を作る</button></div>`
          : `<div class="panel"><input class="field-input" id="code" inputmode="numeric" maxlength="4" placeholder="合言葉（4けた）" value="${escapeHTML(this.codeInput)}">
        <div style="height:10px"></div><button class="btn" style="width:100%" data-a="joinroom"><span class="ico">${iconSVG(`arrow`)}</span>入る</button></div>`
      }
      <button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`;
  }
  roomHTML() {
    let e = this.online;
    if (!e) return this.lobbyHTML();
    let t = e.room,
      n = this.onlineCpus.slice(0, 4 - t.players.length),
      r = t.players
        .map(
          (e, n) =>
            `<div class="info">${n + 1}. ${escapeHTML(e.name)}${e.cid === t.host ? `　👑部屋を作った人` : ``}${e.cid === clientId() ? `（あなた）` : ``}</div>`,
        )
        .join(``);
    return `<div class="page"><h1>部屋</h1><div class="panel" style="text-align:center"><div class="small">合言葉</div>
        <div style="font:900 48px var(--num);letter-spacing:.2em;color:var(--accent)">${escapeHTML(t.code)}</div><div class="small">この数字を友人に伝えてください</div></div>
      <div class="panel"><h2>集まった人（${t.players.length + (e.isHost ? n.length : 0)}/4）</h2>${r}
        ${e.isHost ? n.map((e, n) => `<div class="info cpurow">${t.players.length + n + 1}. ${e.rid && researcherById(e.rid) ? `<span class="rface sm">${researcherById(e.rid).face}</span>` : `🤖`} ${escapeHTML(e.name)}<button class="btn sub" data-a="delcpu" data-v="${n}">外す</button></div>`).join(``) : ``}
        ${e.isHost && t.players.length + n.length < 4 ? `<div class="small" style="margin-top:8px">コンピューター（研究者）を入れる</div><div class="tier"><input type="range" id="cputier" min="1" max="${GENERAL_LEVELS.length}" step="1" value="${this.cpuTier}"><b id="cputier-v">Lv.${this.cpuTier} ${GENERAL_LEVEL_TITLES[this.cpuTier - 1]}</b></div><button class="opt" data-a="addcpu">＋ 入れる</button>` : ``}
        ${e.isHost && n.length ? `<p class="small">コンピューターは、あなた（部屋を作った人）の端末で考えます。対戦中はこの画面を閉じないでください。</p>` : ``}</div>
      ${
        e.isHost
          ? `<button class="btn gold" style="width:100%" data-a="startroom" ${t.players.length + n.length >= 2 ? `` : `disabled`}><span class="ico">${iconSVG(`play`)}</span>対戦をはじめる</button>
        ${t.players.length + n.length < 2 ? `<p class="small">2人以上（コンピューターをふくむ）そろうと始められます。</p>` : ``}`
          : `<p class="small">部屋を作った人が始めるのを待っています…</p>`
      }
      ${
        e.isHost && t.players.length < 4 && this.friends.some((e) => e.status === `accepted`)
          ? `<div class="panel"><h2>友達を招待</h2><p class="small">押すと、その友達のメニューにこの部屋が出ます（合言葉なしで入れます）。</p>${this.friends
              .filter((e) => e.status === `accepted`)
              .map(
                (e) =>
                  `<div class="info cpurow">${escapeHTML(e.name)}<button class="btn sub" data-a="invmore" data-v="${escapeHTML(e.uid)}">招待</button></div>`,
              )
              .join(``)}</div>`
          : ``
      }
      <div style="height:10px"></div><button class="btn sub" data-a="leaveroom">部屋を出る</button></div>`;
  }
  async loadRanking() {
    if (this.rankLoading || (this.rank && !this.rank.error && this.rank.day === tokyoDay())) return;
    this.rankLoading = !0;
    try {
      this.rank = await fetchRanking();
    } catch {
      this.rank = { error: NETWORK_ERROR_TEXT };
    }
    ((this.rankLoading = !1), this.screen === `dex` && this.dexTab === `rank` && this.render());
  }
  rankingHTML() {
    let d = this.rank,
      row = (r) =>
        `<tr class="${r.me ? `me` : ``}${r.rank <= 3 ? ` r${r.rank}` : ``}"><td class="no">${Number(r.rank)}</td><td class="nm2"><b>${escapeHTML(r.name)}</b><small>${Number(r.games)}戦${Number(r.wins)}勝・オンライン${Number(r.on_wins)}勝・大発見${Number(r.discs)}</small></td><td class="pt">${Number(r.score).toLocaleString()}</td></tr>`,
      body = !d
        ? `<p class="small">読み込み中…</p>`
        : d.error
          ? `<div class="info">${escapeHTML(d.error)}</div>`
          : `${
              d.me
                ? `<div class="info">あなたは <b>${Number(d.total)}人中 ${Number(d.me.rank)}位</b>（${Number(d.me.score).toLocaleString()}点）</div>`
                : `<div class="info">あなたはまだ載っていません。5回対戦すると、次の更新で載ります。</div>`
            }<table class="ranktable">${d.top.map(row).join(``)}${d.me && !d.top.some((r) => r.me) ? row(d.me) : ``}</table>`;
    return `<h2>世界最強ランキング（${escapeHTML(LB.THIS_LAB.name)}）</h2>
      <p class="small">${escapeHTML(LB.THIS_LAB.name)}の分野の対戦だけで決まります（もう片方のラボとは別の順位）。1日に1回、日本時間の0時を過ぎると新しくなります${d?.day ? `（${escapeHTML(String(d.day).replaceAll(`-`, `/`))} の順位）` : ``}。上位100人を表示します。</p>
      ${body}
      <h3>点数のつけ方</h3>
      <p class="small">勝率：1000点まで（対戦が少ないうちは500点に近くなる）<br>オンライン対戦の勝ち：1回30点<br>CPU戦の勝ち：1回3点（300勝まで）<br>勝ったことのあるいちばん強いCPU：50〜500点<br>勝ったことのある分野：1つ30点<br>大発見：1種類3点</p>`;
  }
  dexHTML() {
    let e = dexForView(),
      t = DISCOVERY_IDS.filter((t) => e.disc[t]).length,
      n = (e, t) =>
        `<button class="${this.dexTab === e ? `on` : ``}" data-a="dextab" data-v="${e}">${t}</button>`,
      o = ``;
    if (this.dexTab === `cards`) {
      let e = [`neutral`, ...FIELD_IDS],
        t = [...activeCardIds(), `ENT`],
        n = (e) => /^S\d/.test(e) && getCard(e).cost !== 100,
        e2 = (f) => e.includes(f),
        i = (e) => (n(e) ? `neutral` : e === `ENT` ? `heat` : getCard(e).field === `hidden` ? `qnt` : getCard(e).field),
        a = [...e.map((e) => [e, e === `neutral` ? `常設` : FIELD_NAMES[e]]), [`all`, `すべて`]]
          .map(
            ([e, t]) =>
              `<button class="${this.dexField === e ? `on` : ``}" data-a="dexfield" data-v="${e}" style="--fc:var(--f-${e === `all` ? `random` : e})">${t}</button>`,
          )
          .join(``),
        c = e
          .filter((e) => this.dexField === `all` || this.dexField === e)
          .map((a) => {
            // 常設は、共通と今のラボの分野の物だけを数える（ほかのラボの分野の常設カードは並ばない。lab-sugar2【0】）
            let o = t.filter((e) => i(e) === a && (a !== `neutral` || !FIELD_NAMES[getCard(e).field] || e2(getCard(e).field))),
              c = o.filter((e) => getCard(e).type === `law`),
              l = o.filter((e) => n(e)),
              // 値段100のカード（〇〇の完成）は、いちばん後ろ（2026-12-25 ユーザーの決定）
              u = o.filter((e) => getCard(e).type !== `law` && !n(e)).sort((e, t) => (getCard(e).cost === 100) - (getCard(t).cost === 100)),
              d = (e) =>
                `<div class="dexwrap">${EXTRA_BASIC_IDS.has(e) ? `<span class="newtag">NEW</span>` : ``}${miniCardHTML(e, { attrs: `data-a="dexcard" data-v="${e}"` })}</div>`;
            return o.length
              ? `<h2 class="dexgroup" style="--fc:var(--f-${a})">${a === `neutral` ? `常設` : FIELD_NAMES[a]}（${o.length}）</h2>${l.length ? `<h3 class="dexsub">共通（${u.length}）</h3>` : ``}${dexByFaction(a, u, d)}${
                  l.length
                    ? `<p class="small">各分野の常設カード：その分野の対戦で常設の山に並び、最初のデッキに入れられます。</p>` +
                      e
                        .filter((e) => e !== `neutral`)
                        .map((e) => {
                          let t = l.filter((t) => getCard(t).field === e);
                          return t.length
                            ? `<h3 class="dexsub" style="--fc:var(--f-${e})">${FIELD_NAMES[e]}（${t.length}）</h3><div class="listgrid">${t.map(d).join(``)}</div>`
                            : ``;
                        })
                        .join(``)
                    : ``
                }${c.length ? `<h3 class="dexsub">§ 法則（${c.length}）：時代の法則の候補</h3><div class="listgrid">${c.map(d).join(``)}</div>` : ``}${a === `inorg` ? this.inDexHTML() : ``}${a === `sugar` ? `<h3 class="dexsub" style="--fc:var(--f-sugar)">切ってできる糖（買えない・研究に使えない）</h3><div class="listgrid">${SG_DEX_FORMS.map(d).join(``)}</div>` : ``}${a === `echem` ? `<button class="btn" style="width:100%;margin:8px 0" data-a="ectbl" data-v="tbl">🔋 電池の表を開く</button>` : ``}`
              : ``;
          })
          .join(``);
      o = `<a class="btn gold" style="width:100%;margin:4px 0 10px;text-decoration:none" href="./cards.html?lab=${LB.LAB}#cards-${this.dexField === `all` || e.includes(this.dexField) ? this.dexField : `neutral`}" target="_blank" rel="noopener"><span class="ico">${iconSVG(`dex`)}</span>カード一覧（効果つき）を開く</a><p class="small lead">タップすると効果と物理の説明が読めます${LB.inLab(`qnt`) ? `（量子の確定したあとの状態もふくむ）` : ``}。</p><div class="fieldpick">${a}</div>${c}`;
    } else if (this.dexTab === `disc`) {
      let t = FIELD_TITLES.map(([e]) => e),
        n = [...t.map((e) => [e, FIELD_NAMES[e]]), [`all`, `すべて`]]
          .map(([t, n]) => {
            let r = t === `all` ? DISCOVERY_IDS : discoveriesOfField(t),
              i = r.filter((t) => e.disc[t]).length;
            return `<button class="${this.dexField === t ? `on` : ``}" data-a="dexfield" data-v="${t}" style="--fc:var(--f-${t === `all` ? `random` : t})">${n} ${i}/${r.length}</button>`;
          })
          .join(``),
        i = t.filter(
          (e) => this.dexField === `all` || this.dexField === e || (!t.includes(this.dexField) && e === t[0]),
        );
      o =
        `<p class="small">研究で、同じ分野・同じ種類の2枚を組み合わせると生まれる特別なカード（各分野12種${DISCOVERY_NOTE ? `。${DISCOVERY_NOTE}` : ``}）。どの2枚かは、自分で作るまで「？＋？」のまま。</p><div class="fieldpick">${n}</div>` +
        i
          .map(
            (t) =>
              `<h2 class="dexgroup" style="--fc:var(--f-${t})">${FIELD_NAMES[t]}（${discoveriesOfField(t).filter((t) => e.disc[t]).length}/${discoveriesOfField(t).length}）</h2>` +
              dexByFaction(t, discoveriesOfField(t), (t) =>
                miniCardHTML(t, {
                  cost: !1,
                  recipe: !!e.disc[t],
                  cls: e.disc[t] ? `` : `dim locked`,
                  attrs: `data-a="dexcard" data-v="${t}"`,
                }),
              ),
          )
          .join(``);
    } else if (this.dexTab === `rank`) {
      o = this.rankingHTML();
    } else if (this.dexTab === `merge`) {
      let t = FIELD_TITLES.map(([e]) => e),
        n = t.includes(this.dexField) ? this.dexField : t[0],
        i = t
          .map((t) => {
            let r = namedFindPairs(t),
              i = r.filter((t) => e.merge[t]).length;
            return `<button class="${n === t ? `on` : ``}" data-a="dexfield" data-v="${t}" style="--fc:var(--f-${t})">${FIELD_NAMES[t]} ${i}/${r.length}</button>`;
          })
          .join(``),
        a = namedFindPairs(n);
      o =
        `<p class="small">研究で、同じ分野・同じ種類の2枚を組み合わせると生まれるカード（研究テーマでないもの）。作ると明るくなり、タップすると作り方が読めます。</p><div class="fieldpick">${i}</div>
        <h2 class="dexgroup" style="--fc:var(--f-${n})">${FIELD_NAMES[n]}（${a.filter((t) => e.merge[t]).length}/${a.length}）</h2>` +
        dexByFaction(n, a, (t) => {
          let [n, i] = t.split(`|`),
            a = e.merge[t],
            o = a?.id ?? `G:${n}+${i}`;
          return miniCardHTML(o, {
            cost: !1,
            recipe: !!a,
            cls: a ? `` : `dim locked`,
            attrs: `data-a="dexcard" data-v="${o}"`,
          });
        });
    } else
      ((e = { ...e, ...loadLabStats(), disc: e.disc, merge: e.merge }),
      (o = `<div class="info">大発見　<b>${t}／${DISCOVERY_IDS.length}</b></div><div class="info">発見　<b>${labMergeCount(e)}</b> 種類</div>
        <div class="info">対戦　<b>${e.games}</b> 回（勝ち ${e.wins} 回）<br><span class="small">CPU戦 ${e.cpuGames ?? 0} 回（勝ち ${e.cpuWins ?? 0} 回）／オンライン戦 ${e.onGames ?? 0} 回（勝ち ${e.onWins ?? 0} 回）${e.games > (e.cpuGames ?? 0) + (e.onGames ?? 0) ? `／内訳を記録する前の対戦 ${e.games - (e.cpuGames ?? 0) - (e.onGames ?? 0)} 回` : ``}</span></div><p class="small">この記録はこの端末に保存されます（ログインしていれば、ほかの端末とも同期します）。</p>`));
    return `<div class="page"><h1>📖 図鑑</h1><div class="tabs">${n(`cards`, `カード ${labDexCardCount()}`)}${n(`disc`, `★ 大発見 ${t}/${DISCOVERY_IDS.length}`)}${n(`merge`, `◆ 発見 ${labFindPairs().filter((t) => e.merge[t]).length}/${labFindPairs().length}`)}${n(`stats`, `記録`)}${n(`rank`, `世界ランキング`)}</div>
      ${o}<button class="btn sub" data-a="goto" data-v="home">もどる</button></div>`;
  }
  showDexCard(e) {
    let t = dexForView();
    // 糖質化学：切ってできる糖（限界デキストリンなど）。図鑑から「切ると」をたどれる
    if (getCard(e).sgForm) {
      this.openModal(
        `<div class="sheet">${cardHTML(e)}<div class="info">切るとできる糖です。市場では買えず、研究にも使えません。名前・★・効果はありません。</div>${SU.sgCardExtra(e)}<div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
      );
      return;
    }
    if (!e.startsWith(`D`) && !e.includes(`+`) && !getCard(e).gen) {
      this.openModal(
        `<div class="sheet">${cardHTML(e)}${ecIsMetal(e) ? EU.ecPairBoxHTML(e) : ``}${KU.knCardExtra(e)}${SU.sgCardExtra(e)}${cardGlossaryHTML(e)}<div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
      );
      return;
    }
    let n = e.startsWith(`D`)
        ? t.disc[e]
        : (Object.values(t.merge).find((t) => t.id === e) ??
          (getCard(e).parents ? t.merge[pairKey(getCard(e).parents[0], getCard(e).parents[1])] : void 0)),
      r = n
        ? `<div class="info">作り方：<b>${escapeHTML(themeRecipeText(n))}</b><br><span class="small">${n.count ? `はじめて作った日 ${n.date}・作った回数 ${n.count}` : `まだ作っていません`}</span></div>`
        : `<div class="info">作り方：<b>？ ＋ ？</b><br><span class="small">まだ見つけていません。物理の説明を手がかりに、同じ分野・同じ種類の2枚を研究で組み合わせてみよう。</span></div>`;
    this.openModal(
      `<div class="sheet">${cardHTML(e, { recipe: !!n })}${ecIsMetal(e) ? EU.ecPairBoxHTML(e) : ``}${KU.knCardExtra(e)}${SU.sgCardExtra(e)}${cardGlossaryHTML(e)}${r}<div class="acts"><button class="btn sub" data-a="close">閉じる</button></div></div>`,
    );
  }
  // 設定の「カードの見た目」
  cardLookHTML() {
    let e = this.st,
      row = (key, title, list) => {
        let now = e[key] ?? ``,
          own = now && !list.some(([c]) => c === now);
        return `<h3>${title}</h3><div class="opts cardcolors">${list
          .map(
            ([c, name]) =>
              `<button class="${now === c ? `on` : ``}" data-a="${key}" data-v="${c}">${c ? `<i style="background:${c}"></i>` : ``}${name}</button>`,
          )
          .join(``)}<label class="${own ? `on` : ``}"><input type="color" data-look="${key}" value="${now || `#888888`}">好きな色</label></div>`;
      };
    return `<h2>カードの見た目</h2>
        <div class="cardsample">${(LB.LAB === `chem` ? [`N01`, `O03`, `P24`, `V07`] : [`N01`, `M06`, `E01`, `W05`]).map((e) => miniCardHTML(e)).join(``)}</div>
        <h3>デザイン</h3><div class="opts">${CARD_DESIGNS.map(([t, n]) => this.opt(`cardDesign`, t, n, (e.cardDesign ?? `std`) === t)).join(``)}</div>
        ${row(`cardFrame`, `枠の色`, CARD_FRAME_COLORS)}${row(`cardPaper`, `地の色`, CARD_PAPER_COLORS)}
        <p class="small">自分の画面のカードだけが変わります。大発見（金）と発見（銀）は変わりません。</p>
        <div class="opts"><button data-a="cardreset">カードの見た目を標準に戻す</button></div>`;
  }
  settingsHTML() {
    let e = this.st;
    return `<div class="page"><h1>設定</h1>
      <p class="small labnote">${LB.THIS_LAB.icon} 表示・音・遊び・デッキは、<b>${escapeHTML(LB.THIS_LAB.name)}</b>だけの設定です。ユーザー名・ログイン・アプリ・記録の引っ越しは<b>2つのラボで共通</b>です。</p>
      <div class="tabs">${[
        [`look`, `表示`],
        [`sound`, `音`],
        [`play`, `遊び`],
        [`deck`, `デッキ`],
        [`other`, `その他`],
      ]
        .map(
          ([e, t]) =>
            `<button class="${this.setTab === e ? `on` : ``}" data-a="settab" data-v="${e}">${t}</button>`,
        )
        .join(``)}</div>
      <div class="box">${
        this.setTab === `look`
          ? `<h2>見た目</h2><div class="opts">${this.opt(`theme`, `A`, `重厚な実験室`, e.theme === `A`)}${this.opt(`theme`, `B`, `ポップ`, e.theme === `B`)}${this.opt(`theme`, `C`, `SF研究所`, e.theme === `C`)}</div>
        <h2>文字の大きさ</h2><div class="opts">${this.opt(`font`, `s`, `小さい`, e.font === `s`)}${this.opt(`font`, `m`, `ふつう`, e.font === `m`)}${this.opt(`font`, `l`, `大きい`, e.font === `l`)}</div>
        <h2>動き（演出）</h2><div class="opts">${this.opt(`motion`, `on`, `ふつう`, e.motion)}${this.opt(`motion`, `off`, `動きを減らす`, !e.motion)}</div>${this.cardLookHTML()}`
          : this.setTab === `sound`
            ? `<h2>音</h2><div class="opts">${this.opt(`sound`, `on`, `鳴らす`, e.sound)}${this.opt(`sound`, `off`, `鳴らさない`, !e.sound)}</div>
        <div class="vol"><label for="bgmvol">BGM</label><input type="range" id="bgmvol" min="0" max="100" step="5" value="${e.bgmVol}"><b id="bgmvol-v">${e.bgmVol}</b></div>
        <div class="vol"><label for="sfxvol">効果音</label><input type="range" id="sfxvol" min="0" max="100" step="5" value="${e.sfxVol}"><b id="sfxvol-v">${e.sfxVol}</b></div>
        <h2>効果音の種類</h2><div class="opts">${Object.entries(SOUND_STYLES).map(([t, n]) => this.opt(`soundStyle`, t, n.name, (SOUND_STYLES[e.soundStyle] ? e.soundStyle : DEFAULT_SOUND_STYLE) === t)).join(``)}</div>
        <p class="small">${(SOUND_STYLES[e.soundStyle] ?? SOUND_STYLES[DEFAULT_SOUND_STYLE]).about}。押すと見本の音が鳴ります。</p>`
            : this.setTab === `deck`
              ? this.deckListHTML()
              : this.setTab === `play`
                ? `<h2>次にすることの案内</h2><div class="opts">${this.opt(`hints`, `on`, `出す`, e.hints)}${this.opt(`hints`, `off`, `出さない`, !e.hints)}</div>
        <h2>対戦中にカードを開いたときの「読み方」</h2><div class="opts">${this.opt(`gloss`, `on`, `出す`, !!e.gloss)}${this.opt(`gloss`, `off`, `出さない`, !e.gloss)}</div>${OFF_FIELD_IDS.includes(`inorg`) || !LB.inLab(`inorg`) ? `` : `
        <h2>無機：イオンを入れる前の「反応の理由」のひとこと</h2><div class="opts">${this.opt(`inwhy`, `on`, `出す`, !e.inWhyOff)}${this.opt(`inwhy`, `off`, `出さない`, !!e.inWhyOff)}</div>`}
        <h2>コンピューターのターンの見せ方</h2><div class="opts">${[`step`, `slow`, `normal`, `fast`].map((t) => this.opt(`speed`, t, CPU_SPEED_LABELS[t], e.aiSpeed === t)).join(``)}</div>
        <h2>ユーザー名（オンライン対戦の名前）<span class="labshared">2つのラボで共通</span></h2><div class="nickrow"><b>${escapeHTML(e.nickname || `（未設定）`)}</b><button class="btn sub" data-a="renameuser">変える</button><button class="btn sub" data-a="logout">ログアウト</button></div>
        <p class="small">ほかの端末でも、同じユーザー名とパスワードでログインすると、記録が同じになります。</p>
        <p class="small">本名は使わないでください（オンラインでは図鑑にも表示されます）。</p>`
                : `<h2>アプリとして使う<span class="labshared">2つのラボで共通</span></h2><p class="small">${this.isStandalone() ? `いまはアプリとして開いています。` : `ホーム画面にアイコンを追加すると、アドレスバーのない全画面で遊べます。`}</p>
        ${this.isStandalone() ? `` : `<div class="opts"><button class="opt" data-a="install">📲 ホーム画面に追加</button></div>`}
        <h2>記録の引っ越し<span class="labshared">2つのラボで共通</span></h2><p class="small">2つのラボの図鑑・対戦の成績・設定は、この端末の中だけに保存されています。ファイルに書き出して、別の端末で読み込めます。</p>
        <div class="opts"><button class="opt" data-a="export">書き出す</button><button class="opt" data-a="import">読み込む</button></div><input type="file" id="importfile" accept=".json,application/json" hidden>`
      }</div>
      <p class="small verline">版：2026-12-26 12:44（2つのラボで共通。新しい版があると、画面の下に「読み込み直す」が出ます）</p>
      <button class="btn" data-a="goto" data-v="home">もどる</button></div>`;
  }
  resultHTML() {
    let e = this.game,
      t = e.ranked(),
      n = e.s.winner === this.me,
      i = e.p(this.me),
      a = (e) => {
        let t = e.measureDp ?? 0,
          n = e.destroyDp ?? 0,
          r = e.researchDp ?? 0,
          i = e.themeDp ?? 0,
          a = e.paperDp ?? 0;
        return [
          [`計測`, t, `var(--c-measure)`],
          [`破壊`, n, `var(--c-destroy)`],
          [`研究`, r, `var(--c-research)`],
          [`テーマ`, i, `var(--c-theme)`],
          [`論文`, a, `var(--c-paper)`],
          [`効果`, Math.max(0, e.dp - t - n - r - i - a), `var(--c-other)`],
        ];
      },
      o = Math.max(e.s.params.target, ...e.s.players.map((e) => e.dp)),
      c = t
        .map((t, n) => {
          let r = a(t).filter((e) => e[1] > 0),
            i = r
              .map(
                ([e, t, n]) =>
                  `<i style="width:${((100 * t) / o).toFixed(1)}%;background:${n}" title="${e} ${t}点"></i>`,
              )
              .join(``);
          return `<div class="rrow${t.idx === this.me ? ` me` : ``}${t.idx === e.s.winner ? ` win` : ``}" style="--d:${(n * 0.15).toFixed(2)}s">
        <div class="rhead"><span class="rk">${n + 1}位</span><span class="rn">${escapeHTML(t.name)}${t.idx === e.s.winner ? ` 👑` : ``}${t.surrendered ? ` 🏳降参` : ``}</span><b class="rp">${t.dp}点</b></div>
        <div class="rbar">${i}</div>
        <div class="rparts">${r.map(([e, t, n]) => `<span><em style="background:${n}"></em>${e} ${t}</span>`).join(``)}</div></div>`;
        })
        .join(``),
      l = e.s.players.flatMap((e) => e.discovered.map((t) => ({ id: t, q: e }))),
      u = (e.sv(this.me).themes ?? [])
        .map(
          (t) =>
            `<span class="rtheme${t.by === null ? `` : ` got`}">${escapeHTML(getCard(t.d).name)}：${t.by === null ? `だれも作らなかった` : escapeHTML(e.p(t.by).name)}</span>`,
        )
        .join(``),
      d = e.p(e.s.winner ?? t[0].idx);
    return `<div class="page result ${n ? `is-win` : `is-lose`}">
      <div class="rtitle"><div class="big">${!e.s.finished && i.surrendered ? `降参しました` : n && !this.spectate ? `勝利！` : `${escapeHTML(d.name)}の勝ち`}</div>${i.surrendered ? `<div class="small">${e.s.finished ? `あなたは降参しました` : `ほかの人は対戦を続けています（降参したときの順位）`}</div>` : ``}
        ${currentTitle() ? `<div class="small">🏅 ${escapeHTML(currentTitle())}</div>` : ``}<div class="small">${e.s.round}周・分野：${escapeHTML((e.s.fields ?? []).map((e) => FIELD_NAMES[e] ?? e).join(`・`))}${this.spectate ? `　（観戦）` : `　あなたは ${t.findIndex((e) => e.idx === this.me) + 1}位（${i.dp}点）`}</div></div>
      ${this.series ? seriesBoardHTML(this.series, this.me) : ``}
      <div class="box result-box">${c}</div>
      ${this.rematchHTML(e)}
      ${this.resultHl() || (this.lastRpId && !this.spectate) ? `<div class="menu hlgo">${this.resultHl() ? `<button class="btn gold" data-a="highlight">🎬 ハイライトを見る</button>` : ``}${this.lastRpId && !this.spectate ? `<button class="btn sub" data-a="rplast">📼 この試合を見返す</button>` : ``}</div>` : ``}
      ${this.winChartHTML(e)}
      ${l.length ? `<div class="box"><h2>★ この対戦の大発見</h2><div class="listgrid">${l.map(({ id: e, q: t }) => `<div class="rdisc">${miniCardHTML(e, { cost: !1, attrs: `data-a="dexcard" data-v="${e}"` })}<small>${escapeHTML(t.name)}</small></div>`).join(``)}</div></div>` : `<div class="box"><p class="small">この対戦では大発見は生まれませんでした。</p></div>`}
      ${u ? `<div class="box"><h2>研究テーマ</h2><div class="rthemes">${u}</div></div>` : ``}
      <div class="box"><h2>🂠 最終デッキ</h2><div class="rdecks">${t.map((e) => `<button class="btn sub" data-a="finaldeck" data-v="${e.idx}">${escapeHTML(e.name)}${e.idx === this.me && !this.spectate ? `（あなた）` : ``}</button>`).join(``)}</div></div>
      ${this.newAch.length ? `<div class="box newach"><h2>🏅 新しい実績</h2>${this.newAch.map((e) => `<div class="achrow got"><span class="achicon">🏅</span><div class="achtxt"><b>${escapeHTML(e.name)}</b><small>称号「${escapeHTML(e.title)}」</small></div></div>`).join(``)}<button class="btn sub" data-a="goto" data-v="ach">実績を見る</button></div>` : ``}
      <div class="menu">${this.online && this.series ? (this.series.done ? `` : lastPlaceOf(this.series) === this.me ? `<button class="btn gold" data-a="opick">次の分野を選ぶ（第${this.series.games.length + 1}戦）</button>` : `<p class="small">${escapeHTML(this.series.names[lastPlaceOf(this.series)])} が次の分野を選んでいます…</p>`) : this.series ? (this.series.done ? `<button class="btn gold" data-a="again">🏆 新しい先取戦</button>` : `<button class="btn gold" data-a="seriesnext">次の対戦へ（第${this.series.games.length + 1}戦）</button>`) : this.spectate ? `<button class="btn" data-a="specgo">もう一度観戦</button>` : `<button class="btn" data-a="again">もう一度</button>`}<button class="btn sub" data-a="goto" data-v="home">ホームへ</button></div></div>`;
  }
  battleHTML() {
    let e = this.game;
    e.onPhase ||= (t) => this.phaseFx(e, t);
    let
      i = e.p(this.me),
      a = this.isMyTurn(),
      o = this.pending,
      c = new Set(o?.kind === `target` ? o.cands.map((e) => e.uid) : []),
      l = [`#2f6fd0`, `#d1452f`, `#1f9a63`, `#8a4fd0`],
      u = e.ranked(),
      d = (e) => u.findIndex((t) => t.idx === e) + 1,
      f = (t) => {
        let n = this.lastDmg.get(t.uid) ?? 0,
          i = t.dmg > n ? t.dmg - n : 0;
        this.lastDmg.set(t.uid, t.dmg);
        let l = !this.seenUids.has(t.uid);
        this.seenUids.add(t.uid);
        let u = e.s.params.autoMeasure && e.measurable(e.p(t.owner)).includes(t),
          d = getCard(t.card).power,
          f = [
            t.ec ? (t.ec.on && e.power(t) > e.ecBase(t) ? `buffed` : t.ec.on && e.power(t) < e.ecBase(t) ? `nerfed` : ``) : d === null ? `` : e.power(t) > d ? `buffed` : e.power(t) < d ? `nerfed` : ``,
            c.has(t.uid) ? `pick` : ``,
            a && t.owner === this.me && !o && e.canAct(t) ? `ready` : ``,
            l ? `enter` : ``,
            u ? `scoring` : ``,
          ].join(` `),
          p = getCard(t.card).fx,
          m = p.decay
            ? Math.max(1, (p.life ?? 2) - (t.age ?? 0))
            : p.fuel
              ? Math.max(1, p.fuel - (t.age ?? 0))
              : 0,
          h =
            (i && this.st.motion ? `<span class="dmgnum">−${i}</span>` : ``) +
            (t.sp ? `<span class="ubadge sp" title="未確定">?</span>` : ``) +
            ((t.pr ?? 0) > 0 || (e.fieldRule() === `fluid` && getCard(t.card).type !== `experiment`)
              ? `<span class="ubadge pr${(t.pr ?? 0) >= e.turbAt(t) - 1 ? ` hot` : ``}${t.dam ? ` dam` : ``}" title="圧力（${e.turbAt(t) === 1 / 0 ? `乱流にならない` : `${e.turbAt(t)}で乱流`}）${t.dam ? `・せき止め中` : ``}">💧${t.pr ?? 0}</span>`
              : ``) +
            (t.lv === void 0
              ? ``
              : `<span class="ubadge lv" title="準位（上限${getCard(t.card).fx.lvMax ?? 0}）">✨${t.lv}/${getCard(t.card).fx.lvMax ?? 0}</span>`) +
            this.phaseBadgeHTML(t) +
            this.grpBadgeHTML(t) +
            this.polyBadgeHTML(t) +
            this.inBadgeHTML(t) +
            (t.shield
              ? `<span class="ubadge shield" title="シールド（次の自分のターンのはじめまで）">🛡+${t.shield}</span>`
              : ``) +
            (m ? `<span class="ubadge life" title="崩壊まで">⏳${m}</span>` : ``) +
            (t.pole
              ? `<span class="ubadge pole ${t.pole}${e.attracted(t) ? ` att` : ``}" title="${t.pole}極${e.attracted(t) ? `（引き合っている：力+1）` : ``}${e.repelled(t) ? `（反発している：耐久+1）` : ``}${e.inPoleChain(t) ? `（3枚以上の列：さらに+1）` : ``}">${t.pole}</span>`
              : ``) +
            (e.lawAttackBonus(t) > 0
              ? `<span class="ubadge lawatk" title="法則で攻撃のダメージ+${e.lawAttackBonus(t)}">⚔+${e.lawAttackBonus(t)}</span>`
              : ``),
          g = e.magPow(t),
          _ = e.magHp(t),
          v =
            (g ? `<span class="magtag mpw" title="引き合いで力+${g}">+${g}</span>` : ``) +
            (_ ? `<span class="magtag mhp" title="反発で耐久+${_}">+${_}</span>` : ``);
        // 有機：官能基が付いていれば、名前は付いた名前だけ（エタノールなど）
        let mc = miniCardHTML(t.chain ? polyChainId(t.chain) : withGroups(t.card, t.grps), {
          cost: !1,
          power: getCard(t.card).power === null ? null : e.power(t),
          hp: e.hp(t),
          dmg: t.dmg,
          cls:
            f +
            (g ? ` magpw` : ``) +
            (_ ? ` maghp` : ``) +
            (t.sp ? ` superpos` : ``) +
            (t.ord ? ` ordered` : ``) +
            (t.cond ? ` conducting` : ``) +
            (t.chain ? ` chain${t.xl ? ` xl` : ``}` : ``) +
            (this.pending?.purpose === `poly_link` && t.owner === this.me && getCard(t.card).fx?.poly && !c.has(t.uid) ? ` nolink` : ``) +
            (i && this.st.motion ? ` hit` : ``),
          attrs: `data-a="unit" data-v="${t.uid}"`,
        }).replace(/<\/div>$/, `${h}${v}</div>`);
        // 無機：ビーカーの絵の所に、溶けているイオン・沈殿・空きをいつも出す（入れる先を選んでいるときは「反応」「2番目」の札）
        if (t.bk) {
          let mk = {};
          if (o?.purpose === `in_ion` && c.has(t.uid)) {
            let cs = inCands(t.bk, e.inIonCard);
            cs.length > 1 && cs.slice(0, 2).forEach((x, j) => (mk[x.t === `h` ? `p` + x.j : x.j] = j ? `2番目` : `反応`));
            // 反応しないで入るときは、入る空きを点線で光らせる（設計の10の6）
            cs.length || (mk.fill = e.inIonCard);
          }
          mc = IU.inMiniGlass(e, t, mc, this.me, mk);
        }
        // 電気化学：電池の絵・●○・灰色の力・耐久∞・「つなぐ」
        t.ec && (mc = EU.ecMiniUnit(e, t, mc, this.me));
        // 反応速度論：段階の絵・種類の印・進みのマス・「次：…」
        t.kn && (mc = KU.knMiniUnit(e, t, mc));
        // 糖質化学：粒の絵・「✂ あと2回」などの札
        e.sgOn?.() && (mc = SU.sgMiniUnit(e, t, mc));
        return mc;
      },
      m = e.s.players.filter((e) => e.idx !== this.me),
      h = (e) => e.field.some((e) => c.has(e.uid)),
      _ = m
        .map(
          (
            t,
          ) => `<div class="pwrap ${!this.oppClosed.has(t.idx) || h(t) ? `open` : ``}"><div class="pchip ${e.cur.idx === t.idx ? `cur` : ``}" data-a="opp" data-v="${t.idx}">
        <div class="avatar" style="background:${l[t.idx % 4]}">${this.faceOf(t.idx) ?? (this.ais.has(t.idx) ? iconSVG(`robot`, 20) : escapeHTML(t.name.slice(0, 1)))}<small style="position:absolute;margin:24px 0 0 24px;font-size:10px;background:#0006;border-radius:6px;padding:0 3px">${t.idx}</small></div>
        <div class="who"><b>${escapeHTML(t.name.replace(/（Lv\.\d+）$/, ``))}</b><span>${/（Lv\.(\d+)）$/.exec(t.name) ? `Lv.${/（Lv\.(\d+)）$/.exec(t.name)[1]}・` : ``}${d(t.idx)}位・${t.J}J・手札${t.hand.length}・実験台${t.field.length}${e.fieldRule() === `elec` || (t.charge ?? 0) > 0 ? `・⚡${t.charge ?? 0}` : ``}${t.ambush?.length ? `・🪤待ちぶせ${t.ambush.length}` : ``}${e.fieldRule() === `wave` ? `・🎵${t.resCounter ?? 0}` : ``}${e.s.temp === void 0 ? `` : `・温度${e.benchTemp(t)}`}${t.fac ? `・<b style="color:${FACTION_INFO[t.fac].color}">${factionLabel(t.fac)}</b>` : ``}</span></div>
        <div class="score">${iconSVG(`star`, 16)}${t.dp}</div></div>
        <div class="ofield cardrow">${t.field.map(f).join(``) || `<span class="small">（実験台は空）</span>`}<button class="btn sub mini-btn" data-a="oppdeck" data-v="${t.idx}">🂠 デッキを見る</button></div></div>`,
        )
        .join(``),
      v = m.filter((e) => !this.oppClosed.has(e.idx) || h(e)),
      y = v.length
        ? `<div class="oppfield">${v.map((e) => `<div class="lbl">${escapeHTML(e.name.slice(0, 6))}</div>${e.field.map(f).join(``) || `<span class="small">（空）</span>`}<button class="btn sub mini-btn" data-a="oppdeck" data-v="${e.idx}">🂠 デッキを見る</button>`).join(``)}</div>`
        : ``,
      b = e.buyOptions(),
      x = (t, n, r) => b.find((e) => e.from === t && e.index === n)?.price ?? e.price(getCard(r)),
      S = (t, n = `market`, r = -1) =>
        a &&
        !o &&
        (r < 0 || b.some((e) => e.from === n && e.index === r)) &&
        (r < 0 ? e.price(getCard(t)) : x(n, r, t)) <= i.J,
      blackType = (e.sv(this.me).black ?? []).some((e) => getCard(e).type === this.blackType) ? this.blackType : ``,
      blackKinds = [``, ...Object.keys(TYPE_NAMES)]
        .map((t) => [t, (e.sv(this.me).black ?? []).filter((e) => !t || getCard(e).type === t).length])
        .filter(([, n]) => n)
        .map(([t, n]) => this.opt(`blacktype`, t, `${t ? TYPE_NAMES[t] : `全部`} ${n}`, t === blackType))
        .join(``),
      C =
        this.tab === `market`
          ? e.sv(this.me).market
              .map((e, t) =>
                miniCardHTML(e, {
                  price: x(`market`, t, e),
                  cls: S(e, `market`, t) ? `can` : `dim`,
                  attrs: `data-a="market" data-v="${t}"`,
                }),
              )
              .join(``)
          : this.tab === `black`
            ? `<div class="themecard"><b>闇市</b><span>この分野のカードがいつでも買える（何枚でも）。値段は約<b>1.5倍</b>（最低+2J）</span></div>` +
              (e.sv(this.me).black ?? [])
                .map((e, t) =>
                  blackType && getCard(e).type !== blackType
                    ? ``
                    : miniCardHTML(e, {
                    price: x(`black`, t, e),
                    priceCls: x(`black`, t, e) === getCard(e).cost ? `` : `black`,
                    cls: S(e, `black`, t) ? `can` : `dim`,
                    attrs: `data-a="blackbuy" data-v="${t}"`,
                  }),
                )
                .join(``)
            : this.tab === `supply`
              ? SUPPLY_IDS
                  .map((t, n) => {
                    let i = BUY_LIMITS[t],
                      a = e.p(this.me).bought.filter((e) => e === t).length,
                      o = miniCardHTML(t, {
                        price: x(`supply`, n, t),
                        cls: S(t, `supply`, n) ? `can` : `dim`,
                        attrs: `data-a="supplybuy" data-v="${n}"`,
                      });
                    // ノート：今の数と上限（デッキの枚数÷5）。買えないときは理由も
                    if (t === `N03` && e.noteInfo) {
                      let n = e.noteInfo(e.p(this.me));
                      return `<div class="suplim">${o}<small>ノート ${n.have}/${n.max}枚${n.ok ? `` : `<br>上限なので買えない（デッキ${n.deck}枚÷5）`}</small></div>`;
                    }
                    return getCard(t).type === `paper`
                      ? `<div class="suplim">${o}<small>1人1枚まで${a ? `（買った）` : ``}</small></div>`
                      : i
                        ? `<div class="suplim">${o}<small>1人${i}枚まで（あと${Math.max(0, i - a)}）</small></div>`
                        : o;
                  })
                  .join(``) +
                (e.sv(this.me).base ?? [])
                  .map((e, t) =>
                    miniCardHTML(e, {
                      price: x(`base`, t, e),
                      cls: S(e, `base`, t) ? `can` : `dim`,
                      attrs: `data-a="basebuy" data-v="${t}"`,
                    }),
                  )
                  .join(``)
              : (e.sv(this.me).themes ?? [])
                  .map(
                    (t) =>
                      `<div class="themecard${(t.all ?? []).includes(this.me) ? ` mine` : ``}"><b>${(t.all ?? []).includes(this.me) ? `<span class="mychk" title="あなたは作った">✓</span>` : t.owners ? (t.owners.includes(this.me) ? `🎤 あなたのテーマ` : `🎤 ${escapeHTML(t.owners.map((t) => e.p(t).name).join(`・`))}のテーマ`) : `研究テーマ${e.themesOpen() ? `` : `（${(e.s.params.themeFrom ?? 0) + 1}周目から）`}`}</b>${miniCardHTML(t.d, { cost: !1, cls: `peekable`, style: `--w:64px` })}<span>${escapeHTML(themeRecipeText(t))}</span><small>${t.owners && !t.owners.includes(this.me) ? `あなたが作ると試作` : (e.s.params.themeClaimMax ?? 1) > 1 ? `${t.owners ? `1回` : `だれでも1回ずつ`}・研究${e.s.params.themeResearchCost ?? e.s.params.researchCost}J` : `最初に作ると +${e.s.params.themeBonus ?? 0}点`}</small></div>`,
                  )
                  .join(``) +
                (e.sv(this.me).shelfLater?.length
                  ? `<div class="themecard"><b>材料の棚</b><span>${e.s.params.shelfRound ?? 4}周目から、テーマの材料が人数分ここに並ぶ</span></div>`
                  : ``) +
                (e.sv(this.me).shelf ?? [])
                  .map((e, t) =>
                    miniCardHTML(e, {
                      price: x(`shelf`, t, e),
                      cls: S(e, `shelf`, t) ? `can` : `dim`,
                      attrs: `data-a="shelfbuy" data-v="${t}"`,
                    }),
                  )
                  .join(``),
      // 手札で「×3」のようにまとめるカード：エントロピー・いらないカード・効果が「+〇J」だけのカード・説明文のないカード
      ee = (e) => {
        let t = getCard(e);
        return (
          t.type === `entropy` ||
          t.type === `junk` ||
          !t.text ||
          (t.type === `energy` && Object.keys(t.fx).join() === `play` && t.fx.play.every(([e]) => e === `J`))
        );
      },
      w = [];
    i.hand.forEach((e, t) => {
      if (ee(e)) {
        let n = w.find((t) => t.id === e);
        if (n) {
          // 押したときは後ろの1枚を使う（前の1枚が残るので、まとまりの場所が動かない）
          (n.n++, (o?.kind !== `hand` || o.cands.includes(t)) && (n.i = t));
          return;
        }
      }
      w.push({ id: e, i: t, n: 1 });
    });
    // 手札の置き場所の数（少なくとも5）。ターンの間は、1枚減っただけならそのままにして、間隔が細かく変わらないようにする
    let te = w.length,
      slotKey = [e.s.round, e.cur.idx, this.me].join(),
      slots = (this.handSlots = { key: slotKey, n: Math.max(5, te, this.handSlots?.key === slotKey ? Math.min(this.handSlots.n, te + 1) : 0) }).n,
      re = w
        .map(({ id: t, i: c, n: l }) => {
          let d = o?.kind === `hand` && o.cands.includes(c),
            m = getCard(t),
            h =
              ![`entropy`, `junk`, `paper`].includes(m.type) &&
              !(isUnitCard(m) && i.field.length >= e.fieldCap() && !(e.ecOn?.() && ecIsMetal(m.id) && e.ecPlayOpts(i, m.id, -1).length)) &&
              !e.usedOnceAlready(i, t) &&
              !e.playBlock(i, t),
            g = a && !o ? (h ? ` can` : ` dim`) : ``,
            _ = this.keepId === t && (l > 1 || i.hand.indexOf(t) === c),
            v = miniCardHTML(t, {
              cls: (d ? `pick ` : ``) + (this.liftHand === c ? `lift` : ``) + g + (_ ? ` kept` : ``),
              attrs: `data-a="hand" data-v="${c}" data-hand="${c}" draggable="${a && !o && !isTouchOnly}"`,
            });
          // 無機：手札のイオンは、沈殿・中和・気体の印と数
          m.fx?.ion && (v = v.replace(/<\/div>$/, `${IU.inIonDots(m.fx.ion)}</div>`));
          return l > 1 ? v.replace(/<\/div>$/, `<div class="stackn">×${l}</div></div>`) : v;
        })
        .join(``),
      T = e.s.law ? `§ ${escapeHTML(getCard(e.s.law).name)}` : `§ 法則なし`,
      ie = e.s.params.target,
      ae = Math.min(1, i.dp / ie),
      oe = 2 * Math.PI * 22,
      se = `<button class="ring" data-a="status" title="あなたの状況"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="var(--line)" stroke-width="5"/>
      <circle cx="26" cy="26" r="22" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(oe * ae).toFixed(1)} ${oe.toFixed(1)}"/></svg>
      <div class="v">${i.dp}<small>/${ie}点</small></div></button>`,
      ce = i.field.filter((t) => e.canAct(t)).length,
      le = a
        ? (e.fieldRule() === `wave`
            ? `<span class="chip ok" title="共鳴カウンター（波のカードを出すと増え、【共鳴N】でN個使う。上限10・自分のターンのはじめに1減る。1ターンに4つまで、1枚につき力・耐久それぞれ2まで使える）">🎵共鳴${i.resCounter ?? 0}/${e.s.params.resCap ?? 10}</span>${e.cur === i && e.t.resTrail?.length ? `<span class="chip restrail" title="このターンの共鳴カウンターの動き">${escapeHTML(e.t.resTrail.slice(-3).join(`、`))}</span>` : ``}`
            : ``) +
          `<span class="chip hide-chip ${e.t.researched ? `no` : `ok`}">${iconSVG(`flask`, 14)}研究${e.t.researched ? `済` : `できる`}</span>
      <span class="chip ${e.measurable(i).length ? `ok` : `no`}">${iconSVG(`ruler`, 14)}終わりに+${e.measurable(i).length}点</span>${e.ecOn?.() ? EU.ecEndChipHTML(e, i) : ``}${e.knOn?.() ? KU.knEndChipHTML(e, i) : ``}${e.sgOn?.() ? SU.sgEndChipHTML(e, i) : ``}
      <button class="chip actchip ${this.activeCount() ? `ok` : `no`}" data-a="activefx">${iconSVG(`bolt`, 14)}効果 ${this.activeCount()}</button>
      <span class="chip hide-chip ${ce ? `ok` : `no`}">${iconSVG(`swords`, 14)}動けるカード${ce}</span>${i.nextJ ? `<span class="chip">次のターン +${i.nextJ}J</span>` : ``}`
        : `<span class="chip">${escapeHTML(e.cur.name)}のターン</span>`,
      ue =
        o && (o.kind === `target` || o.kind === `hand`)
          ? this.bigPromptHTML(o)
          : !a && !e.s.finished
            ? `<div class="waiting">${escapeHTML(e.cur.name)}が考えています…</div>`
            : a && this.st.hints && !this.tut
              ? this.hintHTML(`inboard`)
              : ``,
      de = !o && a && this.st.hints && !this.tut && !e.s.finished ? this.hintHTML(`outboard`) : ``,
      fe = [...e.s.log]
        .reverse()
        .slice(0, 40)
        .map(
          (t) =>
            `<div class="${t.kind ?? ``}${/点）|点\)/.test(t.text) ? ` scored` : ``}">${escapeHTML(e.p(t.player).name)}：${escapeHTML(t.text)}</div>`,
        )
        .join(``),
      pe = this.banner
        ? `<div class="cpustrip"><div class="bc">${this.banner.cards
            .slice(0, 3)
            .map((e, t) => (t ? `<span class="arrow">→</span>` : ``) + miniCardHTML(e, { cost: !1 }))
            .join(``)}</div><div class="bt">${escapeHTML(this.banner.text)}</div>
      ${this.banner.step ? `<button class="btn" data-a="next">次へ ▶</button>` : ``}</div>`
        : ``,
      me = a && !o ? `` : `disabled`;
    return (
      pe +
      this.tutHTML() +
      `<div class="battle">
      <div class="hud"><span class="pill">${e.s.round + 1}周目</span>${e.inOn?.() ? `<button class="pill rtbtn" data-a="rtopen">🧪 反応表</button>` : ``}${e.ecOn?.() ? `<button class="pill rtbtn" data-a="ectbl">🔋 電池の表</button>` : ``}${e.knOn?.() ? `<button class="pill rtbtn" data-a="knsch" title="反応の予定表">⏱ 予定表</button>` : ``}${this.online?.timeLimit ? `<span class="pill tlimit" id="tlimit">⏱</span>` : ``}${this.online && this.online.myIdx >= 0 ? `<button class="pill awaybtn${this.online.away.has(this.online.myIdx) ? ` on` : ``}" data-a="away" title="${this.online.away.has(this.online.myIdx) ? `もどったら押す（移動中の表示を消す）` : `相手に「移動中」と知らせる`}">${this.online.away.has(this.online.myIdx) ? `🚶移動中` : `🚶`}</button>` : ``}<span class="pill law" data-a="${e.s.law ? `lawcard` : `status`}">${T}</span>${this.specialRules(e).length ? `<button class="pill rulepill" data-a="rules">⚠特別ルール</button>` : ``}
        <button class="iconbtn" data-a="guide" data-v="0" title="遊び方">${iconSVG(`book`)}</button><button class="iconbtn" data-a="log" title="対戦の記録">${iconSVG(`scroll`)}</button><button class="iconbtn" data-a="quit" title="やめる">${iconSVG(`close`)}</button></div>
      ${e.s.lawNext && e.s.lawAt !== void 0 && !e.s.finished ? `<div class="lawnext" data-a="lawnext">⏳ 次の法則：<b>${escapeHTML(getCard(e.s.lawNext).name)}</b>（${e.s.lawAt + 1}周目から）</div>` : ``}
      ${e.s.law && e.s.lawOwner === null ? `<div class="lawbar" data-a="lawcard"><b>§ 時代の法則：${escapeHTML(getCard(e.s.law).name)}</b><span>${escapeHTML(getCard(e.s.law).text)}</span><small>（全員に効く）</small></div>` : e.s.law ? `<div class="lawbar" data-a="lawcard"><b>§ 今の法則：${escapeHTML(getCard(e.s.law).name)}</b><span>${escapeHTML(getCard(e.s.law).text)}</span><small>（${escapeHTML(e.p(e.s.lawOwner ?? 0).name)}が出した・全員に効く）</small></div>` : ``}
      ${this.winBandHTML(e, l)}<div class="players">${_}</div>${y}
      <div class="board">
        <div class="shelf"><div class="tabs">${this.opt(`tab`, `market`, `${iconSVG(`cart`, 16)}研究市場`, this.tab === `market`)}${this.opt(`tab`, `supply`, `${iconSVG(`cards`, 16)}常設の山`, this.tab === `supply`)}${e.s.black?.length ? this.opt(`tab`, `black`, `${iconSVG(`cart`, 16)}闇市`, this.tab === `black`) : ``}${e.s.themes?.length ? this.opt(`tab`, `theme`, `${iconSVG(`flask`, 16)}テーマ ${e.s.themes.filter((e) => e.by === null).length}${this.shelfNew ? `<span class="newtag tabnew">NEW</span>` : ``}`, this.tab === `theme`) : ``}
          ${e.s.fields && e.s.fields.length < 7 ? `<span class="fieldtag" data-a="fieldsinfo">${e.s.fields.map((e) => `<i style="--fc:var(--f-${e})">${FIELD_NAMES[e] ?? e}</i>`).join(``)}</span>` : ``}</div>
          ${this.tab === `black` ? `<div class="tabs kinds">${blackKinds}</div>` : ``}<div class="cardrow">${C}</div></div>${this.tempBarHTML()}
        <div class="bench mine field"><span class="lbl">${this.spectate ? `${escapeHTML(i.name.replace(/（Lv\.\d+）$/, ``))}の実験台` : `あなたの実験台`} ${i.field.length}/${e.fieldCap()}${e.fieldRule() === `poly` && e.cur.idx === i.idx ? `<b class="plinks">⛓ つなぐ 残り${e.polyLinksLeftText(i)}</b>` : ``}</span><div class="cardrow" style="--n:${i.field.length}">${i.field.map(f).join(``) || `<div class="card ph"></div>`}</div></div>
        ${ue}<div class="spacer"></div>
      </div>
      <div class="sidelog loglist"><b>⚡ 今はたらいている効果</b><div class="actfx">${this.activeHTML()}</div><b>📜 対戦の記録</b>${fe}</div>
      ${de}<div class="mybar"><div class="orb">${i.J}<small>J</small></div>${e.fieldRule() === `elec` || (i.charge ?? 0) > 0 ? `<button class="corb${this.isMyTurn() && e.chargeToJLeft(i) > 0 ? ` canconv` : ``}" data-a="chargeinfo"><b>${i.charge ?? 0}</b><small>⚡/${e.chargeCap(i)}</small></button>` : ``}${se}<div class="chips">${le}</div>
        <div class="piles">${pileHTML(i.deck.length, `山札`, `data-a="discard"`)}<div class="pile discard" data-a="discard"><div class="back">捨</div><div class="cnt">${i.discard.length}</div><div class="pl">捨て札</div></div></div></div>
      <div class="hand" style="--n:${slots}">${re || `<div class="card ph"></div>`}</div>
      ${this.rp ? this.replayBarHTML() : this.spectate ? `<div class="actions specbar"><span class="small">👀 観戦中：下の手札は ${escapeHTML(i.name)} のもの。「次へ」で1手ずつ進みます</span></div>` : ``}<div class="actions${this.spectate ? ` hidden` : ``}"><button class="btn sub" data-a="playall" ${me}><span class="ico">${iconSVG(`bolt`)}</span>まとめて出す</button>
        ${a && !this.online ? `<button class="btn sub icon-only" data-a="undo" title="1つもどす" ${this.undoSnap && !o ? `` : `disabled`}>${iconSVG(`undo`)}</button>` : ``}
        ${a && !o && e.canHasten() ? `<button class="btn sub icon-only hasten" data-a="hasten" title="予約を早める（相対論のルール：1ターンに1回、1Jで自分の予約を1ターン早める）" aria-label="予約を早める（${e.hastenCost(i)}J）">${iconSVG(`clock`, 18)}<small>${e.hastenCost(i)}J</small></button>` : ``}
        <button class="btn${a && !o && this.canResearchNow() ? ` resready` : ``}" data-a="research" ${me}><span class="ico">${iconSVG(`flask`)}</span>研究</button>
        <button class="btn gold" data-a="end" ${me}><span class="ico">${iconSVG(`check`)}</span>ターン終了</button></div></div>` +
      (this.rt && this.rt.g === e ? this.rtHTML(f) : ``)
    );
  }
};
// ログインのあとの、ラボを選ぶ画面（lab-split2【2】）。「ラボ」のロゴの下に大きいボタンを2つ。選んだラボの ID を返す
function showLabPicker(root) {
  ensureArtDefs();
  return new Promise((done) => {
    let box = (lab) => {
      let L = LB.LAB_INFO[lab],
        fs = LB.fieldsOfLab(lab),
        ids = L.fan.map((nm) => ALL_DISCOVERY_IDS.find((id) => getCard(id)?.name === nm)).filter(Boolean),
        pick = ids.length > 5 ? [0, 2, 4, 6, 9].map((i) => ids[i]).filter(Boolean) : ids,
        mid = (pick.length - 1) / 2;
      return `<button class="labpick ${lab}" data-lab="${lab}"><span class="lpname">${L.icon} ${L.name}</span><span class="lptag">${L.tag}</span><span class="lpfields">${fs.map((f) => `<i style="--fc:var(--f-${f.id})">${f.icon ?? ``}${escapeHTML(f.name)}</i>`).join(``)}</span><span class="lpfan">${pick
        .map((id, i) => miniCardHTML(id, { recipe: !1, style: `--w:58px;transform:translateX(${((i - mid) * 30).toFixed(0)}px) rotate(${((i - mid) * 7).toFixed(0)}deg) translateY(${(Math.abs(i - mid) * 4).toFixed(0)}px);z-index:${10 - Math.round(Math.abs(i - mid) * 2)}` }))
        .join(``)}</span></button>`;
    };
    root.innerHTML = `<div class="home labpickpage"><div class="logo">ラボ</div><p class="tag">どちらのラボで遊びますか？</p>${box(`physics`)}${box(`chem`)}<p class="small" style="text-align:center">あとから、メニューのいちばん下でいつでも切りかえられます。</p></div>`;
    root.querySelectorAll(`[data-lab]`).forEach((b) => b.addEventListener(`click`, () => done(b.dataset.lab)));
  });
}
function startPhysics(e) {
  // ケミストリー・ラボの呼び名（lab-split2【5】）：カードの名前に入っている物理の言葉は置きかえない
  if (LB.IS_CHEM) {
    let re = /発見|粒子|装置|物理/,
      names = [...activeCardIds(), ...ALL_DISCOVERY_IDS].map((id) => getCard(id)).filter((c) => c && re.test(c.name) && (LB.inLab(String(c.field).split(`+`)[0]) || /^S\d/.test(c.id))).map((c) => c.name);
    for (let f of FIELD_IDS) for (let k of namedFindPairs(f)) {
      let [a, b] = k.split(`|`),
        m = getCard(mergedIdOf(a, b));
      m && re.test(m.name) && names.push(m.name);
    }
    // 自動の名前（「熱分析装置の精留塔」など）は、もとのカードの名前を守れば守られる
    (LB.addChemKeep(names), LB.installChemWords());
  }
  // 今いるラボはタブごと。端末には、最後に使ったタブのラボを残す（開いたとき・前に出たとき。【2の2】）
  (LB.rememberLab(LB.LAB), document.addEventListener(`visibilitychange`, () => document.hidden || LB.rememberLab(LB.LAB)));
  // ケミストリー・ラボには熱の分野がないので、ノートの文の「（エントロピー以外）」は出さない（効果は同じ。lab-sugar2【0】）
  LB.IS_CHEM && (getCard(`N03`).text = getCard(`N03`).text.replace(`（エントロピー以外）`, ``));
  (document.body.classList.add(`lab-${LB.LAB}`), ensureArtDefs(), (window.__app = new PhysicsApp(e)));
  // ラボを移ったあと（lab-split2）：続きにもどる・もう片方のラボの部屋に入る
  {
    let x = LB.takeLabIntent(),
      a = window.__app;
    x?.replay ? setTimeout(() => a.openShared(String(x.replay)), 300) : x?.join ? setTimeout(() => a.enterRoom(String(x.join)), 300) : x?.resume && setTimeout(() => (lastRoomCode() ? a.enterRoom(lastRoomCode()) : savedGameInfo() && a.resumePractice()), 300);
    // もう片方のラボの部屋の番を見守る（メニューにいないときも。対戦画面では小さい印）
    setInterval(() => a.watchOtherLab(), 3e4);
  }
  // 保存したデッキを置きかえたら、本人に知らせる（1回だけ）
  loadDecks();
  deckFixNotes.length &&
    setTimeout(() => window.__app?.toast?.(`保存したデッキを直しました（突沸などの6枚は、最初のデッキに入れられなくなりました）。${deckFixNotes.join(`／`)}`, !0), 1500);
}
if (
  ((window.__view = { mini: miniCardHTML, big: cardHTML }),
  (window.__galleryIds = (e) => {
    let t = activeCardIds().filter((t) => getCard(t).field === e),
      n = DISCOVERY_IDS.filter((t) => getCard(t).field === e),
      r = [];
    for (let e of [`energy`, `particle`, `device`, `experiment`]) {
      let n = t.filter((t) => getCard(t).type === e);
      for (let e = 0; e < n.length; e++)
        for (let t = e + 1; t < n.length; t++) {
          let i = mergedIdOf(n[e], n[t]);
          i.startsWith(`D`) || r.push(i);
        }
    }
    return { a: t.slice(0, 20), b: t.slice(20), c: n, d: r.slice(0, 20), e: r.slice(20, 40) };
  }),
  matchMedia(`(hover: hover) and (pointer: fine)`).matches)
) {
  let e = null;
  (document.addEventListener(`mouseover`, (t) => {
    let n = t.target.closest(`.card.mini`);
    if (!n || n.closest(`.hoverbig`) || n.closest(`#peek`)) {
      (e?.remove(), (e = null));
      return;
    }
    if (e && e.dataset.src === n.outerHTML.length + n.className) return;
    (e?.remove(),
      (e = document.createElement(`div`)),
      (e.className = `hoverbig`),
      (e.dataset.src = n.outerHTML.length + n.className));
    let r = n.dataset.id;
    if (!r) {
      (e.remove(), (e = null));
      return;
    }
    ((e.innerHTML = window.__app?.bigFor?.(n) ?? cardHTML(r, n.classList.contains(`locked`) ? { recipe: !1 } : {})),
      document.body.appendChild(e));
    let i = n.getBoundingClientRect(),
      a = e.offsetWidth,
      o = e.offsetHeight,
      s = i.right + 12 + a < window.innerWidth ? i.right + 12 : Math.max(8, i.left - 12 - a),
      c = Math.min(Math.max(8, i.top + i.height / 2 - o / 2), window.innerHeight - o - 8);
    ((e.style.left = `${s}px`), (e.style.top = `${c}px`));
  }),
    document.addEventListener(`mouseleave`, () => {
      (e?.remove(), (e = null));
    }),
    document.addEventListener(`pointerdown`, () => {
      (e?.remove(), (e = null));
    }));
}
{
  let e = null,
    t = !1,
    n = () => document.getElementById(`peek`)?.remove();
  document.addEventListener(`pointerdown`, (r) => {
    if (r.pointerType === `mouse`) return;
    let i = r.target.closest(`.card.mini, .card.peekable`);
    i?.dataset.id &&
      !i.closest(`#peek`) &&
      ((t = !1),
      (e = window.setTimeout(() => {
        ((t = !0), n());
        let e = document.createElement(`div`);
        e.id = `peek`;
        let r = i.dataset.hand !== void 0,
          a = window.__app,
          o =
            r && a?.isMyTurn()
              ? `<button class="btn sub peekkeep">📌 ${a.keepId === i.dataset.id ? `残すのをやめる` : `次のターンに残す`}</button>`
              : ``;
        ((e.innerHTML = `<div class="peekin">${a?.bigFor?.(i) ?? cardHTML(i.dataset.id, i.classList.contains(`locked`) ? { recipe: !1 } : {})}${o}<small>タップでとじる</small></div>`),
          e.querySelector(`.peekkeep`)?.addEventListener(`click`, (e) => {
            (e.stopPropagation(), n(), a?.toggleKeep(i.dataset.id));
          }),
          e.addEventListener(`click`, (e) => {
            (e.stopPropagation(), n());
          }),
          document.body.appendChild(e));
      }, 450)));
  });
  let r = () => {
    e !== null && (clearTimeout(e), (e = null));
  };
  (document.addEventListener(`pointerup`, r),
    document.addEventListener(`pointercancel`, r),
    document.addEventListener(`pointermove`, (t) => {
      e !== null && Math.abs(t.movementX) + Math.abs(t.movementY) > 6 && r();
    }),
    document.addEventListener(
      `click`,
      (e) => {
        t && ((t = !1), e.stopPropagation(), e.preventDefault());
      },
      !0,
    ),
    document.addEventListener(`contextmenu`, (e) => {
      e.target.closest(`.card.mini, .card.peekable`) && e.preventDefault();
    }));
}
export {
  startPhysics,
  showLabPicker,
};
