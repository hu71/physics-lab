import {
  SUPABASE_KEY,
  SUPABASE_URL,
  createSupabaseClient,
  i as t,
  supabase,
} from "./main-20261220035300.js";
var anonClient = createSupabaseClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: !1 } });
function clientId() {
  try {
    let e = localStorage.getItem(`pl-cid`);
    return (e || ((e = crypto.randomUUID()), localStorage.setItem(`pl-cid`, e)), e);
  } catch {
    return crypto.randomUUID();
  }
}
function networkErrorText(e) {
  let t = e?.message ?? String(e);
  return t.includes(`room not found`)
    ? `その合言葉の部屋は見つかりませんでした。`
    : t.includes(`already started`)
      ? `その部屋はもう対戦が始まっています。`
      : t.includes(`room full`)
        ? `その部屋はもう4人そろっています。`
        : t.includes(`Failed to fetch`) || t.includes(`NetworkError`)
          ? `インターネットにつながりません。`
          : `通信でエラーが起きました：` + t;
}
async function rpcWithFallback(e, t) {
  try {
    let n = await supabase.rpc(e, t);
    if (!n.error) return n;
  } catch {}
  return await anonClient.rpc(e, t);
}
async function fetchMyRooms() {
  try {
    let { data: e, error: t } = await supabase.rpc(`my_rooms`);
    return t ? [] : (e ?? []);
  } catch {
    return [];
  }
}
async function createRoom(e, t) {
  let { data: n, error: r } = await rpcWithFallback(`create_room`, { p_cid: clientId(), p_name: e, p_seed: t });
  if (r) throw Error(networkErrorText(r));
  return n;
}
async function joinRoom(e, t) {
  let { data: n, error: r } = await rpcWithFallback(`join_room`, { p_code: e, p_cid: clientId(), p_name: t });
  if (r) throw Error(networkErrorText(r));
  return n;
}
async function startRoom(e) {
  let { error: t } = await anonClient.rpc(`start_room`, { p_code: e, p_cid: clientId() });
  if (t) throw Error(networkErrorText(t));
}
async function fetchRoom(e) {
  let { data: t, error: n } = await anonClient.from(`rooms`).select(`*`).eq(`code`, e).maybeSingle();
  if (n) throw Error(networkErrorText(n));
  return t;
}
async function fetchActions(e) {
  let { data: t, error: n } = await anonClient.from(`actions`).select(`seq,cid,payload`).eq(`room`, e).order(`seq`);
  if (n) throw Error(networkErrorText(n));
  return t ?? [];
}
async function fetchActionsAfter(e, t) {
  let { data: n, error: r } = await anonClient
    .from(`actions`)
    .select(`seq,cid,payload`)
    .eq(`room`, e)
    .gt(`seq`, t)
    .order(`seq`);
  if (r) throw Error(networkErrorText(r));
  return n ?? [];
}
async function voidRoom(e, t) {
  for (let n = 0; n < 4; n++)
    try {
      let n = await fetchActions(e);
      if (n.some((e) => e.payload.t === `void`)) return;
      await insertAction(e, n.reduce((e, t) => Math.max(e, t.seq), 0) + 1, { t: `void`, who: t });
      return;
    } catch {
      await new Promise((e) => setTimeout(e, 300));
    }
}
async function insertAction(e, t, n) {
  let { error: r } = await anonClient.from(`actions`).insert({ room: e, seq: t, cid: clientId(), payload: n });
  if (r) throw Error(networkErrorText(r));
}
function subscribeRoom(e, n, r, i) {
  let s = anonClient.channel(`room-${e}`, { config: { presence: { key: `${clientId()}~${t()?.uid ?? ``}` } } });
  return (
    s
      .on(`postgres_changes`, { event: `*`, schema: `public`, table: `rooms`, filter: `code=eq.${e}` }, (e) =>
        n(e.new),
      )
      .on(
        `postgres_changes`,
        { event: `INSERT`, schema: `public`, table: `actions`, filter: `room=eq.${e}` },
        (e) => r(e.new),
      )
      .on(`presence`, { event: `sync` }, () => i?.(Object.keys(s.presenceState())))
      .subscribe((e) => {
        e === `SUBSCRIBED` && s.track({ cid: clientId() });
      }),
    s
  );
}
export {
  anonClient,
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
};
