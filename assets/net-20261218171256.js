import { d as e, i as t, l as n, s as r, u as i } from "./main-20261218171256.js";
var a = e(i, n, { auth: { persistSession: !1 } });
function o() {
  try {
    let e = localStorage.getItem(`pl-cid`);
    return (e || ((e = crypto.randomUUID()), localStorage.setItem(`pl-cid`, e)), e);
  } catch {
    return crypto.randomUUID();
  }
}
function s(e) {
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
async function c(e, t) {
  try {
    let n = await r.rpc(e, t);
    if (!n.error) return n;
  } catch {}
  return await a.rpc(e, t);
}
async function l() {
  try {
    let { data: e, error: t } = await r.rpc(`my_rooms`);
    return t ? [] : (e ?? []);
  } catch {
    return [];
  }
}
async function u(e, t) {
  let { data: n, error: r } = await c(`create_room`, { p_cid: o(), p_name: e, p_seed: t });
  if (r) throw Error(s(r));
  return n;
}
async function d(e, t) {
  let { data: n, error: r } = await c(`join_room`, { p_code: e, p_cid: o(), p_name: t });
  if (r) throw Error(s(r));
  return n;
}
async function f(e) {
  let { error: t } = await a.rpc(`start_room`, { p_code: e, p_cid: o() });
  if (t) throw Error(s(t));
}
async function p(e) {
  let { data: t, error: n } = await a.from(`rooms`).select(`*`).eq(`code`, e).maybeSingle();
  if (n) throw Error(s(n));
  return t;
}
async function m(e) {
  let { data: t, error: n } = await a.from(`actions`).select(`seq,cid,payload`).eq(`room`, e).order(`seq`);
  if (n) throw Error(s(n));
  return t ?? [];
}
async function h(e, t) {
  let { data: n, error: r } = await a
    .from(`actions`)
    .select(`seq,cid,payload`)
    .eq(`room`, e)
    .gt(`seq`, t)
    .order(`seq`);
  if (r) throw Error(s(r));
  return n ?? [];
}
async function g(e, t) {
  for (let n = 0; n < 4; n++)
    try {
      let n = await m(e);
      if (n.some((e) => e.payload.t === `void`)) return;
      await _(e, n.reduce((e, t) => Math.max(e, t.seq), 0) + 1, { t: `void`, who: t });
      return;
    } catch {
      await new Promise((e) => setTimeout(e, 300));
    }
}
async function _(e, t, n) {
  let { error: r } = await a.from(`actions`).insert({ room: e, seq: t, cid: o(), payload: n });
  if (r) throw Error(s(r));
}
function v(e, n, r, i) {
  let s = a.channel(`room-${e}`, { config: { presence: { key: `${o()}~${t()?.uid ?? ``}` } } });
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
        e === `SUBSCRIBED` && s.track({ cid: o() });
      }),
    s
  );
}
export { p as a, a as c, v as d, g as f, h as i, _ as l, u as n, d as o, m as r, l as s, o as t, f as u };
